// The Tortoise — segment collection.
//
// Runs a Turtletoy reader program against upstream `turtletoy` in
// "onDrawLine" mode: no canvas is created, every pen stroke is reported
// as a world-space segment (-100..100). This module is used inside the
// drawing worker (reader code) and in Node (prerender/verify scripts,
// trusted example programs). Reader code must never be collected on the
// magazine page itself — see runner.ts.
//
// Program interface (the contract shared with illustration authors):
//   - `Canvas` and `Turtle` are in scope, as on turtletoy.net.
//   - A `walk(i)` function may be defined; it is called with the step
//     index and must return false (or a falsy value) to stop.
//   - No DOM, storage or network is available; see worker.ts for the
//     globals the worker removes before running reader code.

import { turtleDraw } from 'turtletoy';
import { LIMITS, type SegmentBuffer } from './core.ts';

export interface CollectOptions {
  maxSteps?: number;
  maxSegments?: number;
}

export interface CollectResult {
  segments: SegmentBuffer;
  /** True when the segment or step limit stopped the drawing early. */
  truncated: boolean;
  truncatedBy: 'segments' | 'steps' | null;
  /** First error thrown by the program, if any. Segments drawn before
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

/** Reader programs run with the network and worker-spawning globals
 *  replaced by throwing stubs for the duration of the run. This is an
 *  isolation aid, not a hardened security boundary: a dedicated worker
 *  still shares the origin, so The Tortoise treats reader code as
 *  untrusted-but-contained (no page DOM, cookies, storage or magazine
 *  JS are reachable from a worker) and bounds it with step/segment/
 *  code-size limits plus a host-side timeout that terminates it. */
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
      // Non-writable global: leave it; the worker still has no DOM.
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
  if (typeof code !== 'string') throw new TypeError('Tortoise programs must be strings.');
  const maxSegments = Math.min(opts.maxSegments ?? LIMITS.maxSegments, LIMITS.maxSegments);
  const maxSteps = Math.min(opts.maxSteps ?? LIMITS.maxSteps, LIMITS.maxSteps);

  const data: number[] = [];
  let truncatedBy: CollectResult['truncatedBy'] = null;
  let error: string | null = null;
  let stepError: string | null = null;

  const onDrawLine = (x1: number, y1: number, x2: number, y2: number) => {
    if (data.length / 4 >= maxSegments) {
      truncatedBy = 'segments';
      throw new SegmentLimitError();
    }
    data.push(x1, y1, x2, y2);
  };

  const restore = neuterNetworkGlobals();
  try {
    turtleDraw(code, {
      onDrawLine,
      maxSteps,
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

  // Upstream stops silently at maxSteps; if the walk was still active we
  // cannot distinguish "finished exactly at the cap" from "cut off", so a
  // full segment/step budget is reported conservatively by count only.
  if (!error) error = stepError;

  return {
    segments: Float32Array.from(data),
    truncated: truncatedBy !== null,
    truncatedBy,
    error,
  };
}
