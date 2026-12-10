// Undocumented Behaviour — Turtletoy program renderer.
//
// Executes a genuine turtletoy.net program (upstream `turtletoy` npm package,
// string path so native `function walk(i)` syntax works) and captures every
// drawn segment via onDrawLine. Emits an SVG plate in the Toolglass house
// palette: paper #eee9dc, ink #202522.
//
// Usage:
//   node render.mjs <program.js> <out.svg> [--stroke 0.22] [--margin 4]
//
// The medium on turtletoy.net is a single ink: Canvas.setpenopacity(-1)
// switches the site to white-on-black; we honour that by inverting the plate.
import { turtleDraw, Canvas as RuntimeCanvas } from 'turtletoy';
import fs from 'node:fs';

const PAPER = '#eee9dc';
const INK = '#202522';

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 2; i < argv.length; i++) {
    if (argv[i].startsWith('--')) args[argv[i].slice(2)] = argv[++i];
    else args._.push(argv[i]);
  }
  return args;
}

const args = parseArgs(process.argv);
const [programPath, outPath] = args._;
if (!programPath || !outPath) {
  console.error('usage: node render.mjs <program.js> <out.svg> [--stroke w] [--margin m]');
  process.exit(1);
}

const code = fs.readFileSync(programPath, 'utf8');

// Shim: record negative (white-on-black) mode if the program requests it.
let negative = false;
const originalSetPenOpacity = RuntimeCanvas.setpenopacity.bind(RuntimeCanvas);
RuntimeCanvas.setpenopacity = (op) => {
  if (op < 0) negative = true;
  originalSetPenOpacity(op); // no-op in onDrawLine mode; keeps behaviour identical
};

const segments = [];
const result = turtleDraw(code, {
  maxSteps: 5_000_000,
  onDrawLine: (x1, y1, x2, y2) => segments.push([x1, y1, x2, y2]),
  onStepError: (e, step) => console.error(`step error at ${step}:`, e?.message ?? e),
});

if (segments.length === 0) {
  console.error(`NO SEGMENTS DRAWN by ${programPath}`);
  process.exit(2);
}

const bg = negative ? INK : PAPER;
const fg = negative ? PAPER : INK;
const margin = parseFloat(args.margin ?? '4');
const stroke = parseFloat(args.stroke ?? '0.22');

// Expand slightly to keep any off-canvas strokes visible; turtletoy clips at
// the 200x200 world edge on the website, so clip identically here.
const clipPath = `<clipPath id="canvas"><rect x="-100" y="-100" width="200" height="200"/></clipPath>`;
const body = segments
  .map(([x1, y1, x2, y2]) =>
    `<line x1="${x1.toFixed(3)}" y1="${y1.toFixed(3)}" x2="${x2.toFixed(3)}" y2="${y2.toFixed(3)}"/>`)
  .join('\n');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-100 - margin} ${-100 - margin} ${200 + 2 * margin} ${200 + 2 * margin}" width="1600" height="1600">
<defs>${clipPath}</defs>
<rect x="${-100 - margin}" y="${-100 - margin}" width="${200 + 2 * margin}" height="${200 + 2 * margin}" fill="${bg}"/>
<g clip-path="url(#canvas)" stroke="${fg}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none">
${body}
</g>
</svg>
`;

fs.writeFileSync(outPath, svg);
console.log(`${programPath} -> ${outPath} : ${segments.length} segments, negative=${negative}`);
