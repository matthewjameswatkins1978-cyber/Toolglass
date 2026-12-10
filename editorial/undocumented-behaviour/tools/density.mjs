// ASCII density preview from a rendered SVG plate (segments are what matter).
// Usage: node density.mjs <file.svg> [cols]
// Bins segment length into an NxN grid so composition and tonal balance can
// be judged without rasterising.
import fs from 'node:fs';

const [file, crop] = process.argv.slice(2);
const cols = parseInt(process.argv[3] ?? '96', 10);
// optional crop: 'x0,y0,x1,y1' in world coords to zoom into detail
let CROP = null;
if (process.argv[4]) CROP = process.argv[4].split(',').map(Number);
const svg = fs.readFileSync(file, 'utf8');

const segs = [...svg.matchAll(/<line x1="(-?[\d.]+)" y1="(-?[\d.]+)" x2="(-?[\d.]+)" y2="(-?[\d.]+)"\/>/g)]
  .map(m => [parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]), parseFloat(m[4])]);
if (segs.length === 0) { console.error('no segments'); process.exit(1); }

const rows = Math.round(cols / 2);
const grid = Array.from({ length: rows }, () => new Float64Array(cols));
const ramp = ' .:-=+*#%@';
let total = 0;

function plot(x, y, len) {
  const c = Math.floor((x + 100) / 200 * cols);
  const r = Math.floor((y + 100) / 200 * rows); // engine frame: +y renders downward, so top row = y = -100
  if (c >= 0 && c < cols && r >= 0 && r < rows) { grid[r][c] += len; total += len; }
}

function zoom(p) {
  if (!CROP) return p;
  const [x0, y0, x1, y1] = CROP;
  return [(p[0] - x0) / (x1 - x0) * 200 - 100, (p[1] - y0) / (y1 - y0) * 200 - 100];
}
for (const [ax1, ay1, ax2, ay2] of segs) {
  const [x1, y1] = zoom([ax1, ay1]);
  const [x2, y2] = zoom([ax2, ay2]);
  const dx = x2 - x1, dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  const steps = Math.max(1, Math.ceil(dist / 1.0)); // sample every ~1 world unit
  for (let s = 0; s <= steps; s++) plot(x1 + dx * s / steps, y1 + dy * s / steps, dist / steps);
}

let max = 0;
for (const row of grid) for (const v of row) if (v > max) max = v;
console.log(`segments=${segs.length} total-ink=${total.toFixed(0)} max-cell=${max.toFixed(0)}`);
for (let r = 0; r < rows; r++) {
  let line = '';
  for (let c = 0; c < cols; c++) {
    const v = grid[r][c] / max;
    line += ramp[Math.min(ramp.length - 1, Math.floor(v * ramp.length))];
  }
  console.log(line);
}
