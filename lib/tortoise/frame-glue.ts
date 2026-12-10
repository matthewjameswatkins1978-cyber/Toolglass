// The Tortoise — sandboxed frame document.
//
// The browser runner (runner.ts) executes reader programmes inside a
// disposable, opaque-origin <iframe sandbox="allow-scripts"> whose
// document is built here. Opaque origin is the real isolation boundary:
// no host IndexedDB/CacheStorage/localStorage/cookies are accessible,
// and the restrictive CSP below denies network, dynamic imports and
// worker creation. The inline glue mirrors collect.ts (step-counted
// walk wrapper, segment cap, setInk/setWeight tagging, global stubs as
// a second layer); turtleDraw itself is upstream's UMD build inlined
// as text (frame.ts supplies it in the browser; the Node verify script
// supplies the same file from node_modules).
//
// This module is pure string building — importable in Node for tests.

import { INKS, LIMITS } from './core.ts';

/** Restrictive CSP for the frame document. 'unsafe-inline'/'unsafe-eval'
 *  are required because the engine and reader programmes are inline
 *  scripts / Function-compiled in this realm; everything else is
 *  denied: no network (connect-src), no external scripts or imports
 *  (script-src has no host/blob/data sources), no workers, no objects,
 *  no base-tag or form hijacking. */
export const FRAME_CSP =
  "default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval'; " +
  "worker-src 'none'; child-src 'none'; connect-src 'none'; " +
  "img-src 'none'; media-src 'none'; font-src 'none'; object-src 'none'; " +
  "style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; navigate-to 'none'";

// Plain-JS glue, deliberately free of backticks/${} so it can live in a
// template literal. It mirrors collect.ts semantics; keep them in step.
const GLUE = `
(function () {
  'use strict';
  var T = window.turtletoy;
  var LIMITS = __LIMITS__;
  var INK_IDS = __INK_IDS__;

  function neuter() {
    var names = ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'Worker', 'importScripts'];
    var saved = [];
    names.forEach(function (name) {
      if (name in window) {
        saved.push([name, window[name]]);
        try {
          window[name] = function () {
            throw new Error('Network and worker APIs are disabled in The Tortoise (' + name + ').');
          };
        } catch (e) { /* non-writable: CSP still applies */ }
      }
    });
    return function () {
      saved.forEach(function (pair) {
        try { window[pair[0]] = pair[1]; } catch (e) { /* ignore */ }
      });
    };
  }

  function messageOf(e) {
    return e instanceof Error ? e.message || e.name : String(e);
  }

  function collect(code, maxSteps, maxSegments) {
    var data = [];
    var styleData = [];
    var hasStyles = false;
    var curInk = -1;
    var curWeight = 0;
    var truncatedBy = null;
    var error = null;
    var stepError = null;
    var steps = 0;

    var helpers = {
      setInk: function (id) {
        var index = -1;
        if (typeof id === 'number') {
          if (Number.isInteger(id) && id >= 0 && id < INK_IDS.length) index = id;
        } else {
          var at = INK_IDS.indexOf(String(id));
          if (at >= 0) index = at;
        }
        if (index < 0) {
          throw new Error('Unknown Tortoise ink "' + String(id) + '". Use one of: ' + INK_IDS.join(', ') + '.');
        }
        curInk = index;
      },
      setWeight: function (w) {
        if (!Number.isFinite(w) || w < 0.1 || w > 10) {
          throw new Error('Tortoise line weight must be between 0.1 and 10 (got ' + String(w) + ').');
        }
        curWeight = w;
      }
    };

    function onLine(x1, y1, x2, y2) {
      if (data.length / 4 >= maxSegments) {
        truncatedBy = 'segments';
        var e = new Error('segment-limit');
        e.name = 'SegmentLimitError';
        throw e;
      }
      data.push(x1, y1, x2, y2);
      styleData.push(curInk, curWeight);
      if (curInk >= 0 || curWeight > 0) hasStyles = true;
    }

    var factory;
    try {
      factory = new Function(
        '$Canvas', '$Turtle', '$helpers',
        'const Canvas = $Canvas;\\n' +
        'const Turtle = $Turtle;\\n' +
        'const setInk = $helpers.setInk;\\n' +
        'const setWeight = $helpers.setWeight;\\n' +
        code +
        '\\n;return { walk: (typeof walk === "function") ? walk : undefined };'
      );
    } catch (e) {
      return { segments: new Float32Array(0), styles: null, truncated: false, truncatedBy: null, error: messageOf(e) };
    }

    var userFactory = function () {
      var result = factory(T.Canvas, T.Turtle, helpers);
      var walk = result && result.walk;
      if (typeof walk !== 'function') return undefined;
      return function (i, t) {
        steps += 1;
        if (steps > maxSteps) {
          truncatedBy = 'steps';
          return false;
        }
        return walk(i, t);
      };
    };

    var restore = neuter();
    try {
      T.turtleDraw(userFactory, {
        onDrawLine: onLine,
        maxSteps: Math.max(maxSteps + 1, 1000000),
        onStepError: function (e) {
          if (e && e.name === 'SegmentLimitError') truncatedBy = 'segments';
          else stepError = messageOf(e);
        }
      });
    } catch (e) {
      if (e && e.name === 'SegmentLimitError') truncatedBy = 'segments';
      else error = messageOf(e);
    } finally {
      restore();
    }
    if (!error) error = stepError;
    return {
      segments: Float32Array.from(data),
      styles: hasStyles ? Float32Array.from(styleData) : null,
      truncated: truncatedBy !== null,
      truncatedBy: truncatedBy,
      error: error
    };
  }

  window.addEventListener('message', function (ev) {
    if (ev.source !== window.parent) return;
    var m = ev.data;
    if (!m || m.type !== 'tortoise:run') return;
    var token = m.token;
    var result;
    if (typeof m.code !== 'string' || m.code.length > LIMITS.maxCodeChars) {
      result = {
        segments: new Float32Array(0), styles: null, truncated: false, truncatedBy: null,
        error: 'Program is empty or longer than ' + LIMITS.maxCodeChars + ' characters.'
      };
    } else {
      var maxSteps = Math.min(typeof m.maxSteps === 'number' ? m.maxSteps : LIMITS.maxSteps, LIMITS.maxSteps);
      var maxSegments = Math.min(typeof m.maxSegments === 'number' ? m.maxSegments : LIMITS.maxSegments, LIMITS.maxSegments);
      result = collect(m.code, maxSteps, maxSegments);
    }
    var segBuffer = result.segments.buffer;
    var transfer = [segBuffer];
    var styleBuffer = null;
    if (result.styles) {
      styleBuffer = result.styles.buffer;
      transfer.push(styleBuffer);
    }
    window.parent.postMessage({
      type: 'tortoise:result',
      token: token,
      segments: segBuffer,
      styles: styleBuffer,
      truncated: result.truncated,
      truncatedBy: result.truncatedBy,
      error: result.error
    }, '*', transfer);
  });
})();
`;

/** Build the complete srcdoc HTML for one disposable drawing frame.
 *  `turtletoyUmdCode` is upstream's bundled UMD build as text; it must
 *  not contain a closing script tag (verified by tests). */
export function buildFrameHtml(turtletoyUmdCode: string): string {
  if (turtletoyUmdCode.includes('</script')) {
    throw new Error('Refusing to inline turtletoy: UMD text contains a closing script tag.');
  }
  const glue = GLUE.replace('__LIMITS__', JSON.stringify(LIMITS)).replace(
    '__INK_IDS__',
    JSON.stringify(INKS.map((i) => i.id)),
  );
  return [
    '<!doctype html>',
    '<html><head><meta charset="utf-8">',
    `<meta http-equiv="Content-Security-Policy" content="${FRAME_CSP}">`,
    '<title>The Tortoise (sandboxed)</title></head><body>',
    '<script>',
    turtletoyUmdCode,
    '\n</script><script>',
    glue,
    '</script></body></html>',
  ].join('');
}
