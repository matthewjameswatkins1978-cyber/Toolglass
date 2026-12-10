// The Tortoise — verification suite.
//
// Usage: node scripts/tortoise-verify.ts
// Run scripts/tortoise-prerender.ts first so plate parity can be checked.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectSegments } from '../lib/tortoise/collect.ts';
import { INKS, segmentsToSvg } from '../lib/tortoise/core.ts';
import { EXAMPLES } from '../lib/tortoise/examples.ts';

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
    background: true,
    title: `The Tortoise — ${example.title}`,
    size: 1200,
  }) + '\n';
  check(`${example.slug} plate matches regenerated SVG`, readFileSync(plate, 'utf8') === expected);
}

console.log(`\n${checks - failures}/${checks} checks passed`);
process.exit(failures ? 1 : 0);
