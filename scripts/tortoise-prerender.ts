// The Tortoise — prerender static editorial plates.
//
// Usage: node scripts/tortoise-prerender.ts [slug ...]
//
// Runs each example program through the same collection path as the
// live studio (lib/tortoise/collect.ts) and writes a standalone SVG to
// public/tortoise/<slug>.svg. Plates display with no interpreter loaded.
// Regenerate after editing lib/tortoise/examples.ts.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { collectSegments } from '../lib/tortoise/collect.ts';
import { INKS, segmentsToSvg } from '../lib/tortoise/core.ts';
import { EXAMPLES } from '../lib/tortoise/examples.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'public', 'tortoise');
mkdirSync(outDir, { recursive: true });

const wanted = process.argv.slice(2);
const selected = wanted.length
  ? EXAMPLES.filter((e) => wanted.includes(e.slug))
  : [...EXAMPLES];
if (wanted.length && selected.length !== wanted.length) {
  console.error(`Unknown slug(s): ${wanted.filter((s) => !selected.some((e) => e.slug === s)).join(', ')}`);
  process.exit(1);
}

let failed = false;
for (const example of selected) {
  const ink = INKS.find((i) => i.id === example.inkId) ?? INKS[0];
  const result = collectSegments(example.code);
  if (result.error) {
    console.error(`${example.slug}: ERROR ${result.error}`);
    failed = true;
    continue;
  }
  const svg = segmentsToSvg(result.segments, {
    ink,
    weight: example.weight,
    background: example.background ?? true,
    title: `The Tortoise — ${example.title}`,
    size: 1200,
  });
  const file = join(outDir, `${example.slug}.svg`);
  writeFileSync(file, svg + '\n', 'utf8');
  console.log(
    `${example.slug}: ${result.segments.length / 4} segments${result.truncated ? ' (TRUNCATED ' + result.truncatedBy + ')' : ''} -> public/tortoise/${example.slug}.svg (${svg.length} bytes)`,
  );
}

process.exit(failed ? 1 : 0);
