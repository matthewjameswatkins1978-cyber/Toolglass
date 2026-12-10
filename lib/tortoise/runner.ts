// The Tortoise — host-side runner.
//
// Spawns a fresh drawing worker per run, enforces the wall-clock limit
// by terminating it, and returns the collected segments as a
// Float32Array. Nothing here evaluates reader code in the page: the
// code string is only ever posted to the worker.
//
// The worker module (and therefore the upstream turtletoy interpreter)
// is a separate chunk that the browser fetches on first Run — a static
// Tortoise illustration on a page loads no interpreter at all.

import { LIMITS, type SegmentBuffer } from './core.ts';

export interface RunOutcome {
  segments: SegmentBuffer;
  truncated: boolean;
  truncatedBy: 'segments' | 'steps' | null;
  /** Reader-program error message, if it threw. Segments drawn before
   *  the error are still returned. */
  error: string | null;
  elapsedMs: number;
}

export class TortoiseRunError extends Error {
  readonly code: 'timeout' | 'stopped' | 'worker' | 'too-large';

  constructor(code: TortoiseRunError['code'], message: string) {
    super(message);
    this.name = 'TortoiseRunError';
    this.code = code;
  }
}

export interface RunHandle {
  promise: Promise<RunOutcome>;
  /** Terminate the worker immediately (interruption). */
  stop: () => void;
}

let nextId = 1;

export function runTortoise(
  code: string,
  opts: { timeoutMs?: number; maxSteps?: number; maxSegments?: number } = {},
): RunHandle {
  const timeoutMs = opts.timeoutMs ?? LIMITS.timeoutMs;
  let worker: Worker | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let settled = false;
  const started = Date.now();
  const id = nextId++;

  let resolveRun!: (o: RunOutcome) => void;
  let rejectRun!: (e: unknown) => void;
  const promise = new Promise<RunOutcome>((resolve, reject) => {
    resolveRun = resolve;
    rejectRun = reject;
  });

  const finish = (fn: () => void) => {
    if (settled) return;
    settled = true;
    if (timer) clearTimeout(timer);
    try {
      worker?.terminate();
    } catch {
      /* already gone */
    }
    worker = null;
    fn();
  };

  try {
    worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
  } catch (e) {
    finish(() =>
      rejectRun(
        new TortoiseRunError(
          'worker',
          `The drawing worker could not start (${e instanceof Error ? e.message : String(e)}).`,
        ),
      ),
    );
    return { promise, stop: () => finish(() => rejectRun(new TortoiseRunError('stopped', 'Stopped.'))) };
  }

  timer = setTimeout(() => {
    finish(() =>
      rejectRun(
        new TortoiseRunError(
          'timeout',
          `Stopped after ${Math.round(timeoutMs / 1000)}s — the program did not finish. ` +
            'Check for a loop that never returns false from walk(i).',
        ),
      ),
    );
  }, timeoutMs);

  worker.onmessage = (ev: MessageEvent) => {
    const msg = ev.data as {
      id?: number;
      type?: string;
      segments?: ArrayBuffer;
      truncated?: boolean;
      truncatedBy?: 'segments' | 'steps' | null;
      error?: string | null;
      message?: string;
    };
    if (!msg || msg.id !== id) return;
    if (msg.type === 'error') {
      finish(() => rejectRun(new TortoiseRunError('too-large', msg.message ?? 'Program rejected.')));
      return;
    }
    const segments = new Float32Array(msg.segments ?? new ArrayBuffer(0));
    finish(() =>
      resolveRun({
        segments,
        truncated: Boolean(msg.truncated),
        truncatedBy: msg.truncatedBy ?? null,
        error: msg.error ?? null,
        elapsedMs: Date.now() - started,
      }),
    );
  };
  worker.onerror = (ev) => {
    finish(() =>
      rejectRun(new TortoiseRunError('worker', `Drawing worker failed (${ev.message || 'unknown error'}).`)),
    );
  };

  worker.postMessage({
    id,
    code,
    maxSteps: opts.maxSteps ?? LIMITS.maxSteps,
    maxSegments: opts.maxSegments ?? LIMITS.maxSegments,
  });

  return {
    promise,
    stop: () =>
      finish(() => rejectRun(new TortoiseRunError('stopped', 'Drawing stopped.'))),
  };
}
