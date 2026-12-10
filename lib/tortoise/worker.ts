// The Tortoise — drawing worker.
//
// Reader programs run only here, never in the magazine page. A dedicated
// worker has no DOM, no cookies and no web storage, and collect.ts
// additionally replaces fetch/XHR/WebSocket/Worker/importScripts with
// throwing stubs while a program runs. The host (runner.ts) terminates
// this worker if a program does not finish within the time limit, which
// is also how a Runaway loop in setup (non-walk) code is interrupted:
// the worker is destroyed and respawned for the next run.

import { collectSegments } from './collect.ts';
import { LIMITS } from './core.ts';

interface RunRequest {
  id: number;
  code: string;
  maxSteps?: number;
  maxSegments?: number;
}

const scope = self as unknown as {
  onmessage: ((ev: MessageEvent<RunRequest>) => void) | null;
  postMessage(message: unknown, transfer?: Transferable[]): void;
};

scope.onmessage = (ev) => {
  const { id, code, maxSteps, maxSegments } = ev.data ?? ({} as RunRequest);
  if (typeof code !== 'string' || code.length > LIMITS.maxCodeChars) {
    scope.postMessage({
      id,
      type: 'error',
      message: `Program is empty or longer than ${LIMITS.maxCodeChars} characters.`,
    });
    return;
  }
  const result = collectSegments(code, { maxSteps, maxSegments });
  const buffer = result.segments.buffer.slice(0) as ArrayBuffer;
  scope.postMessage(
    {
      id,
      type: 'done',
      segments: buffer,
      truncated: result.truncated,
      truncatedBy: result.truncatedBy,
      error: result.error,
    },
    [buffer],
  );
};
