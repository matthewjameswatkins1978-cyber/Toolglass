// Builds the editorial contact sheet: all six plates in a 3x2 grid on the
// house paper, with titles and slugs. Deterministic; no dates.
// Usage: node contact-sheet.mjs  ->  ../art/contact-sheet.svg
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const platesDir = path.join(here, '..', '..', '..', 'public', 'tortoise');
const out = path.join(here, '..', 'art', 'contact-sheet.svg');

const SHEETS = [
  ['the-prompt', 'The Prompt', 'Programming', 'w 1.0'],
  ['the-countess', 'The Countess, Engraved', 'Portrait', 'w 0.5'],
  ['syntax-railway', 'The Syntax Railway', 'Language', 'w 0.5'],
  ['patent-plate', 'Patent Plate No. 7', 'Machinery', 'w 0.5'],
  ['over-the-wire', 'Over the Wire', 'Communication', 'w 1.0'],
  ['the-first-bug', 'The First Bug', 'Wildcard', 'w 0.5'],
];

const INK = '#151715', PAPER = '#eee9dc';

const inner = {};
for (const [slug] of SHEETS) {
  const svg = fs.readFileSync(path.join(platesDir, `${slug}.svg`), 'utf8');
  inner[slug] = svg.slice(svg.indexOf('>') + 1, svg.lastIndexOf('</svg>'));
}

const M = 46, GUT = 34, HEAD = 92, CELL = 420, CAP = 64;
const cols = 3, rows = 2;
const W = M * 2 + cols * CELL + (cols - 1) * GUT;
const H = HEAD + rows * (CELL + CAP) + (rows - 1) * GUT + M;
const scale = CELL / 200;

let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`;
s += `<rect x="0" y="0" width="${W}" height="${H}" fill="${PAPER}"/>`;
s += `<text x="${M}" y="${M + 26}" font-family="Georgia, serif" font-size="30" fill="${INK}">Undocumented Behaviour &#8212; contact sheet</text>`;
s += `<text x="${M}" y="${M + 56}" font-family="Georgia, serif" font-size="17" fill="${INK}" opacity="0.75">six plates &#183; single ink on house paper ${PAPER} &#183; executable Turtletoy programmes, prerendered by the Tortoise engine</text>`;
s += `<line x1="${M}" y1="${HEAD - 18}" x2="${W - M}" y2="${HEAD - 18}" stroke="${INK}" stroke-width="1"/>`;

SHEETS.forEach(([slug, title, lane, w], i) => {
  const c = i % cols, r = Math.floor(i / cols);
  const x = M + c * (CELL + GUT), y = HEAD + r * (CELL + CAP + GUT);
  s += `<g transform="translate(${x},${y}) scale(${scale})">${inner[slug]}</g>`;
  s += `<text x="${x + 2}" y="${y + CELL + 30}" font-family="Georgia, serif" font-size="22" fill="${INK}">${i + 1}. ${title}</text>`;
  s += `<text x="${x + 2}" y="${y + CELL + 52}" font-family="Georgia, serif" font-size="15" fill="${INK}" opacity="0.7">${lane} &#183; slug "${slug}" &#183; ${w}</text>`;
});
s += '</svg>\n';

fs.writeFileSync(out, s);
console.log(`contact sheet -> ${out} (${W}x${H})`);
