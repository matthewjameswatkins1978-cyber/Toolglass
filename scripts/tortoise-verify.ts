// The Tortoise — verification suite.
//
// Usage: node scripts/tortoise-verify.ts
// Run scripts/tortoise-prerender.ts first so plate parity can be checked.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectSegments } from '../lib/tortoise/collect.ts';
import { INKS, buildPaths, segmentsToSvg, isTrustedPresetCode, validateSegmentBuffers } from '../lib/tortoise/core.ts';
import { EXAMPLES } from '../lib/tortoise/examples.ts';
import { buildFrameHtml, FRAME_CSP } from '../lib/tortoise/frame-glue.ts';
import { readFileSync as readFile } from 'node:fs';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
let failures = 0;
let checks = 0;

function check(name: string, ok: boolean, detail = ''): void {
  checks += 1;
  if (ok) {
    console.log(`ok   ${name}${detail ? ` — ${detail}` : ''}`);
  } else {
    failures += 1;
    console.log(`FAIL ${name}${detail ? ` — ${detail}` : ''}`);
  }
}

function sameSegments(a: Float32Array, b: Float32Array): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

// 1. Basic collection + determinism (same code twice -> identical output).
const star = EXAMPLES.find((e) => e.slug === 'star-polygon')!;
const run1 = collectSegments(star.code);
const run2 = collectSegments(star.code);
check('star example collects segments', run1.segments.length === 20, `${run1.segments.length / 4} segments (5 edges expected)`);
check('collection is deterministic', sameSegments(run1.segments, run2.segments) && !run1.error && !run1.truncated);
check('no error on valid program', run1.error === null);

// 2. SVG shape and determinism.
const svg1 = segmentsToSvg(run1.segments, { ink: INKS[0], weight: 1.5, background: true, title: 'Star polygon' });
const svg2 = segmentsToSvg(run2.segments, { ink: INKS[0], weight: 1.5, background: true, title: 'Star polygon' });
check('SVG is byte-identical across runs', svg1 === svg2);
check('SVG has editorial viewBox', svg1.includes('viewBox="-100 -100 200 200"'));
check('SVG carries chosen ink', svg1.includes(`stroke="${INKS[0].hex}"`));
check('SVG path starts a polyline run', /<path d="M/.test(svg1));

// 3. Segment limit truncates an endless walk instead of running forever.
const endless = collectSegments(
  'const t = new Turtle(); function walk(i) { t.forward(1); t.right(10); return true; }',
  { maxSegments: 40, maxSteps: 100000 },
);
check('endless walk is truncated by segment limit', endless.truncated && endless.truncatedBy === 'segments', `${endless.segments.length / 4} segments`);
check('endless walk reports no error', endless.error === null);

// 4. Step limit bounds a walk that draws nothing.
const silent = collectSegments('function walk(i) { return true; }', { maxSteps: 25, maxSegments: 10 });
check('empty endless walk terminates at step limit', silent.segments.length === 0 && silent.error === null);
check('step-limit exhaustion is detected and reported', silent.truncated && silent.truncatedBy === 'steps');

// 5. Reader errors are captured, partial drawings kept.
const broken = collectSegments('const t = new Turtle(); t.forward(10); throw new Error("boom");');
check('runtime error captured', broken.error === 'boom');
check('segments before the error are kept', broken.segments.length === 4);
const syntax = collectSegments('const t = new Turtle( superiority');
check('syntax error captured, not thrown', syntax.error !== null && syntax.segments.length === 0);

// 6. Network globals are neutered during a run and restored afterwards.
const fetchBefore = globalThis.fetch;
const net = collectSegments("fetch('https://example.invalid/')");
check('fetch is disabled inside a program', net.error !== null && net.error.includes('disabled'), net.error ?? '');
check('fetch is restored after the run', globalThis.fetch === fetchBefore);

// 7. Zero-length strokes produce no path.
const dot = collectSegments('const t = new Turtle(); t.penup(); t.goto(5, 5); t.pendown(); t.goto(5, 5);');
const dotSvg = segmentsToSvg(dot.segments);
check('zero-length segments are dropped', !dotSvg.includes('<path'));

// 8. Every example collects cleanly and matches its prerendered plate.
for (const example of EXAMPLES) {
  const result = collectSegments(example.code);
  check(`${example.slug} collects cleanly`, !result.error && !result.truncated && result.segments.length > 0,
    result.error ?? `${result.segments.length / 4} segments`);
  const plate = join(root, 'public', 'tortoise', `${example.slug}.svg`);
  if (!existsSync(plate)) {
    check(`${example.slug} plate exists`, false, 'run: node scripts/tortoise-prerender.ts');
    continue;
  }
  const ink = INKS.find((i) => i.id === example.inkId) ?? INKS[0];
  const expected = segmentsToSvg(result.segments, {
    ink,
    weight: example.weight,
    background: example.background ?? true,
    title: `The Tortoise — ${example.title}`,
    size: 1200,
  }) + '\n';
  check(`${example.slug} plate matches regenerated SVG`, readFileSync(plate, 'utf8') === expected);
}

// 9. Per-segment styles (setInk/setWeight extension).
const styled = collectSegments(`
const t = new Turtle();
t.penup(); t.goto(-40, 0); t.pendown();
setInk('blue'); setWeight(2.5);
t.forward(20);
setInk('rust'); setWeight(0.5);
t.forward(20);
`);
check('styled programme collects style stream', styled.styles !== null && styled.styles.length === 4, styled.error ?? '');
const styledSvg = segmentsToSvg(styled.segments, { styles: styled.styles });
check('styled SVG uses both inks and weights',
  styledSvg.includes('stroke="#244de8"') && styledSvg.includes('stroke="#a83c0e"') &&
  styledSvg.includes('stroke-width="2.5"') && styledSvg.includes('stroke-width="0.5"'));
const badInk = collectSegments("setInk('purple'); const t = new Turtle(); t.forward(1);");
check('unknown ink is a programme error', badInk.error !== null && badInk.error.includes('Unknown Tortoise ink'));
const badWeight = collectSegments("setWeight(99); const t = new Turtle(); t.forward(1);");
check('out-of-range weight is a programme error', badWeight.error !== null && badWeight.error.includes('line weight'));

// 10. Host-side buffer validation (review delta #2).
const goodSegs = new Float32Array([0, 0, 10, 0]).buffer;
check('validator accepts a well-formed buffer', validateSegmentBuffers(goodSegs, null, 10).ok === true);
check('validator rejects a misaligned buffer', validateSegmentBuffers(new ArrayBuffer(15), null, 10).ok === false);
check('validator rejects over-budget output', validateSegmentBuffers(new Float32Array(44).buffer, null, 10).ok === false);
const nanBuf = new Float32Array([0, 0, Number.NaN, 0]).buffer;
check('validator rejects non-finite coordinates', validateSegmentBuffers(nanBuf, null, 10).ok === false);
check('validator rejects a mismatched style stream',
  validateSegmentBuffers(goodSegs, new Float32Array(4).buffer, 10).ok === false);
check('validator rejects an out-of-range ink index',
  validateSegmentBuffers(goodSegs, new Float32Array([99, 1]).buffer, 10).ok === false);
check('validator rejects non-buffers', validateSegmentBuffers([0, 0, 1, 1], null, 10).ok === false);

// 11. Frame glue VM test: run the actual inline scripts from buildFrameHtml.
const umd = readFile(join(root, 'node_modules', 'turtletoy', 'turtletoy.umd.cjs'), 'utf8');
const html = buildFrameHtml(umd);
check('frame HTML carries the restrictive CSP', html.includes(FRAME_CSP) && FRAME_CSP.includes("connect-src 'none'"));
check('frame HTML refuses external script sources', !/script-src[^;]*https?:/.test(FRAME_CSP) && !FRAME_CSP.includes('blob:'));

function runFrame(code: string, extra: Record<string, unknown> = {}) {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const sandbox: Record<string, unknown> = {
    console,
    // Browsers expose fetch; the glue must replace it during runs.
    fetch: () => Promise.reject(new Error('sandbox fetch')),
  };
  const listeners: ((ev: never) => void)[] = [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let reply: any = null;
  const fakeParent = {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    postMessage(msg: any) {
      reply = msg;
    },
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  sandbox.parent = fakeParent;
  sandbox.addEventListener = (_type: string, fn: (ev: never) => void) => {
    listeners.push(fn);
  };
  sandbox.removeEventListener = () => undefined;
  vm.createContext(sandbox);
  for (const script of scripts) vm.runInContext(script, sandbox);
  const ev = { source: fakeParent, data: { type: 'tortoise:run', token: 'tok-1', code, ...extra } };
  for (const fn of listeners) fn(ev as never);
  return reply;
}

const frameStar = runFrame(star.code);
check('frame runs a programme and replies with token', !!frameStar && frameStar.type === 'tortoise:result' && frameStar.token === 'tok-1');
check('frame star has 5 segments', !!frameStar && (frameStar.segments as ArrayBuffer).byteLength === 80);
const frameNet = runFrame("fetch('https://example.invalid/')");
check('frame refuses network calls', !!frameNet && typeof frameNet.error === 'string' && (frameNet.error as string).includes('disabled'));
const frameSteps = runFrame('function walk(i) { return true; }', { maxSteps: 12 });
check('frame reports step truncation', !!frameSteps && frameSteps.truncated === true && frameSteps.truncatedBy === 'steps');
const frameBig = runFrame('x'.repeat(40000));
check('frame rejects oversized programmes', !!frameBig && typeof frameBig.error === 'string' && (frameBig.error as string).includes('32000'));

// 12. Long single-run rendering stays linear (O(n^2) regression guard).
const longSegs = new Float32Array(250000 * 4);
for (let i = 0; i < 250000; i++) {
  longSegs[i * 4] = i % 200 - 100;
  longSegs[i * 4 + 1] = (i % 199) - 99;
  longSegs[i * 4 + 2] = longSegs[i * 4] + 1;
  longSegs[i * 4 + 3] = longSegs[i * 4 + 1];
}
const t0 = Date.now();
const longPaths = buildPaths(longSegs, null, INKS[0], 1.5);
const longMs = Date.now() - t0;
check('250k-segment path building is fast', longMs < 2000, `${longMs} ms, ${longPaths.length} path(s)`);

check('custom plate background lands verbatim in SVG',
  segmentsToSvg(new Float32Array([0, 0, 1, 1]), { background: '#eee9dc' }).includes('fill="#eee9dc"'));
check('default plate background stays magazine paper',
  segmentsToSvg(new Float32Array([0, 0, 1, 1]), { background: true }).includes('fill="#f7f7f2"'));

// 13. Public-release preset gate (ENGINE-002): only byte-identical preset code is trusted.
const presetCodes = EXAMPLES.map((e) => e.code);
check('exact preset code is trusted', EXAMPLES.every((e) => isTrustedPresetCode(e.code, presetCodes)));
check('tampered preset code is not trusted', !isTrustedPresetCode(EXAMPLES[0].code + ' ', presetCodes));
check('arbitrary reader code is not trusted', !isTrustedPresetCode("fetch('https://example.invalid/')", presetCodes));

console.log(`\n${checks - failures}/${checks} checks passed`);
process.exit(failures ? 1 : 0);
