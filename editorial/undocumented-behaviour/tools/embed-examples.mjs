// Embeds the Undocumented Behaviour programs into lib/tortoise/examples.ts.
// Reads ../programs/*.js verbatim and regenerates the EXAMPLES array.
// Usage: node embed-examples.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { EXAMPLES } from '../../../lib/tortoise/examples.ts';

const root = new URL('../', import.meta.url); // editorial/undocumented-behaviour/
const read = (p) => readFileSync(new URL(p, root), 'utf8').replace(/\r\n/g, '\n').trimEnd();

const ENTRIES = [
  { file: 'programs/01-the-prompt.js',    slug: 'the-prompt',      title: 'The Prompt',             inkId: 'ink', weight: 1 },
  { file: 'programs/02-the-countess.js',  slug: 'the-countess',    title: 'The Countess, Engraved', inkId: 'ink', weight: 0.5 },
  { file: 'programs/03-syntax-railway.js',slug: 'syntax-railway',  title: 'The Syntax Railway',     inkId: 'ink', weight: 0.5 },
  { file: 'programs/04-patent-plate.js',  slug: 'patent-plate',    title: 'Patent Plate No. 7',     inkId: 'ink', weight: 0.5 },
  { file: 'programs/05-over-the-wire.js', slug: 'over-the-wire',   title: 'Over the Wire',          inkId: 'ink', weight: 1 },
  { file: 'programs/06-the-first-bug.js', slug: 'the-first-bug',   title: 'The First Bug',          inkId: 'ink', weight: 0.5 },
];

const SEED_SLUGS = ['star-polygon', 'rosette', 'spiral-field']; // engine verify.ts references them
const kept = EXAMPLES.filter((e) => SEED_SLUGS.includes(e.slug));
const mine = ENTRIES.map(({ file, ...rest }) => ({ ...rest, code: read(file) }));

for (const e of mine) {
  if (e.code.includes('`') || e.code.includes('${')) throw new Error(`backtick in ${e.slug}`);
  if (e.code.length > 32000) throw new Error(`over 32k chars: ${e.slug}`);
}

const entry = (e, indent) =>
  `${indent}{\n` +
  `${indent}  slug: '${e.slug}',\n` +
  `${indent}  title: '${e.title}',\n` +
  `${indent}  inkId: '${e.inkId}',\n` +
  `${indent}  background: '#eee9dc',\n` +
  `${indent}  weight: ${e.weight},\n` +
  `${indent}  code: \`\n${e.code}\`,\n` +
  `${indent}},`;

const header = `// The Tortoise — example programs.
//
// OWNERSHIP: illustration development (TG-TORTOISE-ART-001) owns this file
// and the static plates generated from it. The engine
// (TG-TORTOISE-ENGINE-001) owns core.ts, collect.ts, frame.ts,
// frame-glue.ts, runner.ts and the studio component. Agreed interface:
//
//   - Programs are Turtletoy.net-style JavaScript: \`Canvas\` and
//     \`Turtle\` are in scope; define \`function walk(i) { ... }\` to draw
//     iteratively — return false when finished. Plain top-level code
//     draws once. (The bundled-package style \`return (i) => {...}\`
//     does not apply to reader programmes.)
//   - Coordinates run -100..100 on both axes. Ink colour and line
//     weight are chosen on the host; the entries below fix one weight
//     each for their plate.
//   - Limits: 32,000 characters, 100,000 walk steps, 250,000 segments,
//     10 seconds wall clock (see core.ts LIMITS).
//   - No DOM, storage or network: programmes run in an opaque-origin
//     sandboxed frame under a restrictive CSP; fetch/XHR/WebSocket throw.
//   - Determinism: no Math.random — the entries use a seeded mulberry32
//     PRNG (see INTERFACE.md "Recommended patterns").
//   - Each entry needs a unique slug (the prerendered plate file is
//     public/tortoise/<slug>.svg) and a short title.
//   - All six plates use the house paper #eee9dc and single-ink 'ink'
//     (approved treatment, editorial/approved/2026-10-26).
//
// To regenerate a plate after editing a programme:
//   node scripts/tortoise-prerender.ts <slug>   then   node scripts/tortoise-verify.ts
`;

const entryKept = (e, indent) =>
  `${indent}{\n` +
  `${indent}  slug: '${e.slug}',\n` +
  `${indent}  title: '${e.title}',\n` +
  `${indent}  inkId: '${e.inkId}',\n` +
  `${indent}  weight: ${e.weight},\n` +
  `${indent}  code: \`\n${e.code}\`,\n` +
  `${indent}},`;

const ts = `${header}
export interface TortoiseExample {
  slug: string;
  title: string;
  /** Ink id from core.ts INKS, used for the static plate. */
  inkId: string;
  /** Optional plate background fill (defaults to magazine paper #f7f7f2;
   *  house plates may set e.g. #eee9dc so the rect seams into the page). */
  background?: string;
  weight: number;
  code: string;
}

export const EXAMPLES: readonly TortoiseExample[] = [
${[...mine.map((e) => entry(e, '  ')), ...kept.map((e) => entryKept(e, '  '))].join('\n')}
];

export function exampleBySlug(slug: string): TortoiseExample | undefined {
  return EXAMPLES.find((e) => e.slug === slug);
}
`;

writeFileSync(new URL('../../lib/tortoise/examples.ts', root), ts);
console.log('examples.ts written:', mine.map((e) => e.slug).join(', '), '+ kept:', kept?.slug);
