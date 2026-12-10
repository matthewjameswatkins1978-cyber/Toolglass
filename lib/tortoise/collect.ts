// The Tortoise — segment collection.
//
// Runs a Turtletoy reader program against upstream `turtletoy` in
// "onDrawLine" mode: no canvas is created, every pen stroke is reported
// as a world-space segment (-100..100). This module is used inside the
// sandboxed drawing frame (reader code) and in Node (prerender/verify
// scripts, trusted example programmes). Reader code must never be
// collected on the magazine page itself — see runner.ts.
//
// Programme interface (the contract shared with illustration authors):
//   - `Canvas` and `Turtle` are in scope, as on turtletoy.net.
//   - Optional Tortoise extension helpers `setInk(id)` / `setWeight(w)`
//     tag subsequent segments with an ink/line weight (see core.ts).
//     Programmes that don't call them draw in the host's chosen ink.
//   - A `walk(i)` function may be defined; it is called with the step
//     index and must return false (or a falsy value) to stop.
//   - No DOM, storage or network is available; see frame-glue.ts for
//     the opaque-origin frame and CSP that enforce this in the browser.

import { turtleDraw, Canvas, Turtle } from 'turtletoy';
import { INKS, LIMITS, inkById, type SegmentBuffer } from './core.ts';

export interface CollectOptions {
  maxSteps?: number;
  maxSegments?: number;
}

export interface CollectResult {
  segments: SegmentBuffer;
  /** Per-segment styles [inkIndex, weight] × segments, or null when the
   *  programme never used setInk/setWeight (host defaults apply). */
  styles: SegmentBuffer | null;
  /** True when the segment or step limit stopped the drawing early. */
  truncated: boolean;
  truncatedBy: 'segments' | 'steps' | null;
  /** First error thrown by the programme, if any. Segments drawn before
   *  the error are kept so partial drawings remain visible. */
  error: string | null;
}

class SegmentLimitError extends Error {
  constructor() {
    super('segment-limit');
    this.name = 'SegmentLimitError';
  }
}

function errorMessage(e: unknown): string {
  if (e instanceof Error) return e.message || e.name;
  return String(e);
}

/** Reader programmes run with the network and worker-spawning globals
 *  replaced by throwing stubs for the duration of the run. This is a
 *  second layer behind the opaque-origin frame + CSP (frame-glue.ts),
 *  which is what actually denies storage and network in the browser. */
function neuterNetworkGlobals(): () => void {
  const g = globalThis as Record<string, unknown>;
  const names = ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'Worker', 'importScripts'];
  const saved = new Map<string, unknown>();
  for (const name of names) {
    if (!(name in g)) continue;
    saved.set(name, g[name]);
    const stub = function () {
      throw new Error('Network and worker APIs are disabled in The Tortoise (' + name + ').');
    };
    try {
      g[name] = stub;
    } catch {
      // Non-writable global: leave it; the frame has no DOM access to the host.
    }
  }
  return () => {
    for (const [name, value] of saved) {
      try {
        g[name] = value;
      } catch {
        /* ignore */
      }
    }
  };
}

/** Execute `code` and collect its segments. Never throws for reader
 *  errors: syntax errors, runtime errors and limit hits are reported in
 *  the result. Throws only if called with a non-string program. */
export function collectSegments(code: string, opts: CollectOptions = {}): CollectResult {
  if (typeof code !== 'string') throw new TypeError('Tortoise programmes must be strings.');
  const maxSegments = Math.min(opts.maxSegments ?? LIMITS.maxSegments, LIMITS.maxSegments);
  const maxSteps = Math.min(opts.maxSteps ?? LIMITS.maxSteps, LIMITS.maxSteps);

  const data: number[] = [];
  const styleData: number[] = [];
  let hasStyles = false;
  let curInk = -1;
  let curWeight = 0;
  let truncatedBy: CollectResult['truncatedBy'] = null;
  let error: string | null = null;
  let stepError: string | null = null;
  let steps = 0;

  const helpers = {
    setInk(id: string | number) {
      let index = -1;
      if (typeof id === 'number') {
        if (Number.isInteger(id) && id >= 0 && id < INKS.length) index = id;
      } else {
        const ink = inkById(String(id));
        if (ink) index = INKS.indexOf(ink);
      }
      if (index < 0) {
        throw new Error(
          `Unknown Tortoise ink "${String(id)}". Use one of: ${INKS.map((i) => i.id).join(', ')}.`,
        );
      }
      curInk = index;
    },
    setWeight(w: number) {
      if (!Number.isFinite(w) || w < 0.1 || w > 10) {
        throw new Error(`Tortoise line weight must be between 0.1 and 10 (got ${String(w)}).`);
      }
      curWeight = w;
    },
  };

  const onDrawLine = (x1: number, y1: number, x2: number, y2: number) => {
    if (data.length / 4 >= maxSegments) {
      truncatedBy = 'segments';
      throw new SegmentLimitError();
    }
    data.push(x1, y1, x2, y2);
    styleData.push(curInk, curWeight);
    if (curInk >= 0 || curWeight > 0) hasStyles = true;
  };

  // Compile the programme the way upstream's string path does, but wrap
  // walk() ourselves: upstream stops silently at its own maxSteps, which
  // made step-limit exhaustion invisible. Here the wrapper counts calls
  // and reports truncation honestly (review delta #3).
  type Factory = (
    $Canvas: unknown,
    $Turtle: unknown,
    $helpers: typeof helpers,
  ) => { walk?: ((i: number, t: number) => boolean) } | undefined;
  let factory: Factory;
  try {
    // eslint-disable-next-line typescript/no-implied-eval -- deliberate: mirrors upstream string-programme compilation inside the sandbox frame.
    factory = new Function(
      '$Canvas',
      '$Turtle',
      '$helpers',
      `
const Canvas = $Canvas;
const Turtle = $Turtle;
const setInk = $helpers.setInk;
const setWeight = $helpers.setWeight;
${code}
return { walk: (typeof walk === "function") ? walk : undefined };`,
    ) as Factory;
  } catch (e) {
    return {
      segments: new Float32Array(0),
      styles: null,
      truncated: false,
      truncatedBy: null,
      error: errorMessage(e),
    };
  }

  const userFactory = () => {
    const result = factory(Canvas, Turtle, helpers);
    const walk = result?.walk;
    if (typeof walk !== 'function') return undefined;
    return (i: number, t: number): boolean => {
      steps += 1;
      if (steps > maxSteps) {
        truncatedBy = 'steps';
        return false;
      }
      return walk(i, t);
    };
  };

  const restore = neuterNetworkGlobals();
  try {
    turtleDraw(userFactory, {
      onDrawLine,
      // Our wrapper is the step authority; upstream's budget is a backstop.
      maxSteps: Math.max(maxSteps + 1, 1_000_000),
      onStepError: (e) => {
        if (e instanceof SegmentLimitError) truncatedBy = 'segments';
        else stepError = errorMessage(e);
      },
    });
  } catch (e) {
    if (e instanceof SegmentLimitError) truncatedBy = 'segments';
    else error = errorMessage(e);
  } finally {
    restore();
  }

  if (!error) error = stepError;

  return {
    segments: Float32Array.from(data),
    styles: hasStyles ? Float32Array.from(styleData) : null,
    truncated: truncatedBy !== null,
    truncatedBy,
    error,
  };
}
