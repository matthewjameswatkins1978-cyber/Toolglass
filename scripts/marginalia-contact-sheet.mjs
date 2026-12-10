// Machine Marginalia — contact sheet over existing magazine texts.
// Usage: node scripts/marginalia-contact-sheet.mjs
// Generates one plate per article (plus Software Finds reviews, adapted
// to the same stats shape, until at least 20 sources), prints
// per-source cost measurements, and writes
// editorial/marginalia/contact-sheet.svg. No curation: every source
// gets its default-seed plate exactly as the generator produces it.

import { register } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

register('./marginalia-loader.mjs', import.meta.url);

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { articles } = await import('../content/articles-all.ts');
const reviewsMod = await import('../content/reviews.ts');
const { extractStats } = await import('../lib/marginalia/stats.ts');
const { generatePlate } = await import('../lib/marginalia/generator.ts');

function reviewToArticleLike(review, i) {
  const paragraphs = [];
  const walk = (v, depth) => {
    if (depth > 4) return;
    if (typeof v === 'string') {
      if (v.length > 40 && !v.startsWith('http')) paragraphs.push(v);
      return;
    }
    if (Array.isArray(v)) {
      for (const item of v) walk(item, depth + 1);
      return;
    }
    if (v && typeof v === 'object') {
      for (const val of Object.values(v)) walk(val, depth + 1);
    }
  };
  walk(review, 0);
  return {
    slug: review.slug ?? `review-${i}`,
    title: review.name ?? review.title ?? review.slug ?? `review-${i}`,
    intro: paragraphs.slice(0, 3),
    sections: [{ heading: review.name ?? review.title ?? 'Review', paragraphs: paragraphs.slice(3, 24) }],
  };
}

const reviewList = reviewsMod.softwareFinds ?? reviewsMod.reviews ?? reviewsMod.default ?? [];
const sources = [];
for (const article of articles) {
  sources.push({ label: article.slug, stats: extractStats(article), kind: 'article', bespoke: !!article.heroImage });
}
let ri = 0;
for (const review of reviewList) {
  if (sources.length >= 24) break;
  const like = reviewToArticleLike(review, ri++);
  if (like.intro.length + like.sections[0].paragraphs.length < 4) continue;
  sources.push({ label: like.slug, stats: extractStats(like), kind: 'review', bespoke: false });
}

console.log(`sources: ${sources.length} (${sources.filter((s) => s.kind === 'article').length} articles, ${sources.filter((s) => s.kind === 'review').length} reviews)`);
console.log('slug | kind | bespoke-hero | family | elements | bytes | ms');

const cols = 5;
const tileW = 268;
const tileH = 335;
const labelH = 26;
const rows = Math.ceil(sources.length / cols);
const sheetW = cols * tileW + 24;
const sheetH = rows * (tileH + labelH) + 24;
const tiles = [];
let totalMs = 0;
let totalBytes = 0;

sources.forEach((source, idx) => {
  const t0 = performance.now();
  const plate = generatePlate(source.stats);
  const ms = performance.now() - t0;
  totalMs += ms;
  totalBytes += plate.svg.length;
  console.log(`${source.label} | ${source.kind} | ${source.bespoke ? 'yes (plate suppressed on page)' : 'no'} | ${plate.family} | ${plate.elementCount} | ${plate.svg.length} | ${ms.toFixed(2)}`);
  const col = idx % cols;
  const row = Math.floor(idx / cols);
  const x = 12 + col * tileW;
  const y = 12 + row * (tileH + labelH);
  const inner = plate.svg
    .replace(/^<svg[^>]*>/, '')
    .replace(/<\/svg>$/, '');
  tiles.push(
    `<g transform="translate(${x} ${y})">` +
      `<svg width="${tileW - 8}" height="${tileH - 8}" viewBox="0 0 480 600">${inner}</svg>` +
      `<text x="2" y="${tileH + 14}" font-family="'IBM Plex Mono', monospace" font-size="13" fill="#151715">${escapeXml(truncate(source.label, 20))} · ${plate.family}</text>` +
      '</g>',
  );
});

function truncate(s, n) {
  return s.length > n ? s.slice(0, n - 1) + '…' : s;
}

function escapeXml(s) {
  return s.replace(/[<>&"']/g, (c) => (c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c === '"' ? '&quot;' : '&apos;'));
}

const sheet =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sheetW} ${sheetH}" width="${sheetW}" height="${sheetH}">` +
  '<rect x="0" y="0" width="100%" height="100%" fill="#ebe9e1"/>' +
  tiles.join('') +
  '</svg>';

const outDir = join(root, 'editorial', 'marginalia');
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, 'contact-sheet.svg');
writeFileSync(outFile, sheet, 'utf8');
console.log(`\ncontact sheet: editorial/marginalia/contact-sheet.svg (${sheet.length} B, ${sheetW}x${sheetH})`);
console.log(`generation: ${sources.length} plates, ${totalMs.toFixed(1)} ms total, avg ${(totalMs / sources.length).toFixed(2)} ms/plate, ${totalBytes} B total plate SVG`);
