// Machine Marginalia — verification suite.
// Usage: node scripts/marginalia-verify.mjs
// Checks: generation for every article, determinism, text-dependence,
// palette compliance against the magazine's own sources, bounded
// complexity, no external references, staged construction animation,
// family variety, regenerate variation, and generation cost.

import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

register('./marginalia-loader.mjs', import.meta.url);

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { articles } = await import('../content/articles-all.ts');
const { extractStats } = await import('../lib/marginalia/stats.ts');
const { generatePlate, baseSeed, baseFamilyIndex } = await import('../lib/marginalia/generator.ts');

let failures = 0;
let checks = 0;
function check(name, ok, detail = '') {
  checks++;
  console.log(`${ok ? 'ok   ' : 'FAIL '} ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures++;
}

function hexUnion() {
  const files = [
    join(root, 'app', 'globals.css'),
    join(root, 'editorial', 'approved', '2026-10-26', 'EDITORIAL-AND-ART-DIRECTION.md'),
  ];
  const set = new Set();
  for (const f of files) {
    const text = readFileSync(f, 'utf8');
    for (const m of text.matchAll(/#([0-9a-fA-F]{3,8})\b/g)) {
      let h = m[1].toLowerCase();
      if (h.length === 3) h = [...h].map((c) => c + c).join('');
      if (h.length === 6) set.add('#' + h);
      if (h.length === 8) set.add('#' + h.slice(0, 6));
    }
  }
  return set;
}

const palette = hexUnion();
check('house palette extracted from magazine sources', palette.size >= 12, `${palette.size} colours`);

const families = new Set();
const svgs = new Map();
let maxMs = 0;
let totalMs = 0;
let totalBytes = 0;

for (const article of articles) {
  const stats = extractStats(article);
  const t0 = performance.now();
  const plate = generatePlate(stats);
  const ms = performance.now() - t0;
  maxMs = Math.max(maxMs, ms);
  totalMs += ms;
  totalBytes += plate.svg.length;
  families.add(plate.family);
  svgs.set(article.slug, plate.svg);

  check(`${article.slug}: generates bounded plate`, plate.elementCount >= 3 && plate.elementCount <= 650,
    `${plate.family}, ${plate.elementCount} elements, ${plate.svg.length} B, ${ms.toFixed(2)} ms`);

  const colours = [...plate.svg.matchAll(/(?:fill|stroke)="(#[0-9a-fA-F]{6})"/g)].map((m) => m[1].toLowerCase());
  const offPalette = [...new Set(colours.filter((c) => !palette.has(c)))];
  check(`${article.slug}: palette compliant`, offPalette.length === 0, offPalette.join(',') || `${new Set(colours).size} colours used`);

  check(`${article.slug}: no external references`,
    !/<image|href=|url\(/.test(plate.svg) && !plate.svg.replace('http://www.w3.org/2000/svg', '').includes('http'));
  check(`${article.slug}: staged construction animation present`,
    plate.svg.includes('mp-s') && plate.svg.includes('animation-delay:'));
}

check('all articles generated', svgs.size === articles.length, `${svgs.size}/${articles.length}`);
check('distinct plates per article', new Set(svgs.values()).size >= Math.floor(articles.length * 0.8),
  `${new Set(svgs.values()).size} distinct of ${articles.length}`);
check('family variety across articles', families.size >= 4, [...families].join(', '));

// Determinism + text dependence + regenerate variation, on one article.
const sample = articles.find((a) => !a.heroImage) ?? articles[0];
const sampleStats = extractStats(sample);
const a1 = generatePlate(sampleStats);
const a2 = generatePlate(sampleStats);
check('generation is deterministic', a1.svg === a2.svg);
const mutated = structuredClone(sampleStats);
mutated.paragraphs = [...mutated.paragraphs].reverse();
mutated.sentenceWordCounts = [...mutated.sentenceWordCounts].reverse();
mutated.sentenceEnders = [...mutated.sentenceEnders].reverse();
if (mutated.charFreqTop.length > 1) {
  const [first, ...rest] = mutated.charFreqTop;
  mutated.charFreqTop = [...rest, first];
}
const everyFamilyDiffers = [0, 1, 2, 3, 4, 5].every(
  (f) =>
    generatePlate(mutated, { familyIndex: f }).svg !==
    generatePlate(sampleStats, { familyIndex: f }).svg,
);
check('output depends on article text stats (all six families)', everyFamilyDiffers);
const variant = generatePlate(sampleStats, {
  seed: baseSeed(sampleStats.slug) + 1013,
  familyIndex: baseFamilyIndex(sampleStats.slug) + 1,
});
check('regenerate variation differs (new family/seed)', variant.svg !== a1.svg && variant.family !== a1.family,
  `${a1.family} -> ${variant.family}`);
check('generation is inexpensive', maxMs < 100, `max ${maxMs.toFixed(2)} ms, avg ${(totalMs / articles.length).toFixed(2)} ms over ${articles.length} articles, ${totalBytes} B total SVG`);

console.log(`\n${checks - failures}/${checks} checks passed`);
process.exit(failures ? 1 : 0);
