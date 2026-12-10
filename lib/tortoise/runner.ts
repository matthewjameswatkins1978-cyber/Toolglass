// The Tortoise — host-side runner.
//
// Each run creates a disposable sandboxed iframe (opaque origin,
// restrictive CSP — see frame-glue.ts), posts the programme to it, and
// destroys it when the run settles for any reason: result, timeout or
// Stop. Reader code therefore never executes in the magazine origin at
// all, and a runaway synchronous loop dies with its frame when the host
// removes it after the timeout.
//
// Results are validated before anything enters the page (review
// delta #2): messages must come from this run's frame, carry this run's
// unguessable token and the expected type, and the segment/style
// buffers must be aligned, within budget and finite (core.ts
// validateSegmentBuffers). Only the first valid terminal message
// settles a run; forged or malformed messages are ignored or rejected.
// The token lives only in this closure and the frame glue's closure —
// programme code (Function-created, global scope only) cannot read it.

import { LIMITS, isTrustedPresetCode, validateSegmentBuffers, type SegmentBuffer } from './core.ts';
import { EXAMPLES } from './examples.ts';
import { FRAME_HTML } from './frame.ts';

/**
 * Release gate (ENGINE-002, Lucy's re-review at c2643416): a public
 * build executes only immutable trusted presets. Arbitrary editable
 * programme execution exists only in local experimental builds, enabled
 * explicitly with NEXT_PUBLIC_TORTOISE_ALLOW_EDITABLE=1 (e.g. a local
 * .env.local for `npm run dev`). The gate is enforced here in the
 * runner, not just in the UI: in public mode any code that is not
 * byte-identical to a shipped preset is rejected before a frame exists.
 */
export const ALLOW_ARBITRARY_CODE: boolean =
  process.env.NEXT_PUBLIC_TORTOISE_ALLOW_EDITABLE === '1';

export interface RunOutcome {
  segments: SegmentBuffer;
  /** Per-segment styles, or null when the programme used no setInk/setWeight. */
  styles: SegmentBuffer | null;
  truncated: boolean;
  truncatedBy: 'segments' | 'steps' | null;
  /** Reader-programme error message, if it threw. Segments drawn before
   *  the error are still returned. */
  error: string | null;
  elapsedMs: number;
}

export class TortoiseRunError extends Error {
  readonly code: 'timeout' | 'stopped' | 'worker' | 'too-large' | 'malformed' | 'untrusted';

  constructor(code: TortoiseRunError['code'], message: string) {
    super(message);
    this.name = 'TortoiseRunError';
    this.code = code;
  }
}

export interface RunHandle {
  promise: Promise<RunOutcome>;
  /** Destroy the frame immediately (interruption). */
  stop: () => void;
}

function newToken(): string {
  const c = globalThis.crypto as Crypto | undefined;
  if (c && typeof c.randomUUID === 'function') return c.randomUUID();
  return `tortoise-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}-${Math.random().toString(36).slice(2)}`;
}

const RESULT_TYPE = 'tortoise:result';

export function runTortoise(
  code: string,
  opts: { timeoutMs?: number; maxSteps?: number; maxSegments?: number } = {},
): RunHandle {
  const timeoutMs = opts.timeoutMs ?? LIMITS.timeoutMs;
  const maxSegments = Math.min(opts.maxSegments ?? LIMITS.maxSegments, LIMITS.maxSegments);
  const maxSteps = Math.min(opts.maxSteps ?? LIMITS.maxSteps, LIMITS.maxSteps);
  const token = newToken();
  const started = Date.now();

  let settled = false;
  let timer: ReturnType<typeof setTimeout> | null = null;
  let iframe: HTMLIFrameElement | null = null;

  let resolveRun!: (o: RunOutcome) => void;
  let rejectRun!: (e: unknown) => void;
  const promise = new Promise<RunOutcome>((resolve, reject) => {
    resolveRun = resolve;
    rejectRun = reject;
  });

  const destroyFrame = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
    window.removeEventListener('message', onMessage);
    iframe?.removeEventListener('load', onFrameLoad);
    if (iframe) {
      iframe.remove();
      iframe = null;
    }
  };

  const settle = (fn: () => void) => {
    if (settled) return;
    settled = true;
    destroyFrame();
    fn();
  };

  const fail = (codeErr: TortoiseRunError['code'], message: string) =>
    settle(() => rejectRun(new TortoiseRunError(codeErr, message)));

  // Send-once guard (ENGINE-002): the run message — programme and token —
  // is posted exactly once, on the frame's first load. Any later load
  // means the frame document navigated (a sandboxed frame may navigate
  // itself; CSP connect-src does not constrain navigation), so the run
  // is failed and the frame destroyed rather than reposting anything.
  let frameSent = false;
  let frameLoads = 0;
  function onFrameLoad() {
    if (settled) return;
    frameLoads += 1;
    if (frameLoads > 1) {
      fail('worker', 'Drawing frame navigated unexpectedly; the run was stopped.');
      return;
    }
    if (frameSent || !iframe?.contentWindow) return;
    frameSent = true;
    iframe.contentWindow.postMessage(
      { type: 'tortoise:run', token, code, maxSteps, maxSegments },
      '*',
    );
  }

  function onMessage(ev: MessageEvent) {
    if (settled || !iframe) return;
    // Only this run's frame may settle this run.
    if (ev.source !== iframe.contentWindow) return;
    const data = ev.data as {
      type?: unknown;
      token?: unknown;
      segments?: unknown;
      styles?: unknown;
      truncated?: unknown;
      truncatedBy?: unknown;
      error?: unknown;
    } | null;
    if (!data || data.type !== RESULT_TYPE || data.token !== token) return;
    const validation = validateSegmentBuffers(data.segments, data.styles ?? null, maxSegments);
    if (!validation.ok) {
      fail('malformed', `Drawing rejected: ${validation.error}`);
      return;
    }
    settle(() =>
      resolveRun({
        segments: validation.segments,
        styles: validation.styles,
        truncated: data.truncated === true,
        truncatedBy:
          data.truncatedBy === 'segments' || data.truncatedBy === 'steps' ? data.truncatedBy : null,
        error: typeof data.error === 'string' ? data.error : null,
        elapsedMs: Date.now() - started,
      }),
    );
  }

  const stop = () => fail('stopped', 'Drawing stopped.');

  if (typeof code !== 'string' || code.length === 0 || code.length > LIMITS.maxCodeChars) {
    fail(
      'too-large',
      `Program is empty or longer than ${LIMITS.maxCodeChars.toLocaleString()} characters.`,
    );
    return { promise, stop };
  }

  // Public-release gate: only immutable trusted presets may execute.
  // Editing the textarea cannot widen this — the check is on the exact
  // code string about to run, against the shipped EXAMPLES programmes.
  if (!ALLOW_ARBITRARY_CODE && !isTrustedPresetCode(code, EXAMPLES.map((e) => e.code))) {
    fail(
      'untrusted',
      'This public build runs only the built-in trusted presets. ' +
        'Arbitrary programme execution is available only in local experimental builds.',
    );
    return { promise, stop };
  }

  try {
    iframe = document.createElement('iframe');
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.tabIndex = -1;
    iframe.style.cssText =
      'position:absolute;width:1px;height:1px;opacity:0;pointer-events:none;border:0;';
    iframe.srcdoc = FRAME_HTML;
    window.addEventListener('message', onMessage);
    iframe.addEventListener('load', onFrameLoad);
    document.body.appendChild(iframe);
  } catch (e) {
    fail(
      'worker',
      `The drawing frame could not start (${e instanceof Error ? e.message : String(e)}).`,
    );
    return { promise, stop };
  }

  timer = setTimeout(() => {
    fail(
      'timeout',
      `Stopped after ${Math.round(timeoutMs / 1000)}s — the program did not finish. ` +
        'Check for a loop that never returns false from walk(i), or long-running setup code.',
    );
  }, timeoutMs);

  return { promise, stop };
}
