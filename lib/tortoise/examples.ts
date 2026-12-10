// The Tortoise — example programs.
//
// OWNERSHIP: illustration development (TG-TORTOISE-ART-001) owns this file
// and the static plates generated from it. The engine
// (TG-TORTOISE-ENGINE-001) owns core.ts, collect.ts, frame.ts,
// frame-glue.ts, runner.ts and the studio component. Agreed interface:
//
//   - Programs are Turtletoy.net-style JavaScript: `Canvas` and
//     `Turtle` are in scope; define `function walk(i) { ... }` to draw
//     iteratively — return false when finished. Plain top-level code
//     draws once. (The bundled-package style `return (i) => {...}`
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
  {
    slug: 'the-prompt',
    title: 'The Prompt',
    inkId: 'ink',
    background: '#eee9dc',
    weight: 1,
    code: `
// UNDOCUMENTED BEHAVIOUR — 01 · Programming · "The Prompt"
//
// A terminal window drawn in the language of plotter marks. Syntax
// highlighting without colour: keywords are solid bars, identifiers are
// outlined bars, comments are dotted rules, operators are ticks. The only
// living thing in the picture is the prompt — a solid block cursor radiating
// a quiet halo of hatch lines, waiting for input.
//
// Single ink, as the medium demands. Turtletoy canvas is -100..100.
Canvas.setpenopacity(1);

// ---- deterministic randomness -------------------------------------------
let seed = 0x5eed1234;
function rnd() {           // mulberry32
  seed |= 0; seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function rrange(a, b) { return a + (b - a) * rnd(); }

const t = new Turtle();
// The package frame renders +y downward (verified by rasterised pixel test);
// this program is authored y-up. All ink flows through t.goto, so one seam
// flips the frame at output.
const _goto = t.goto.bind(t);
t.goto = (x, y) => _goto(x, -y);
t.pu();

// ---- mark vocabulary -----------------------------------------------------
const BAR_H = 3.4;         // height of a code token bar

function jump(x, y) { t.pu(); t.goto(x, y); }

// Solid token bar: five tightly packed strokes read as a filled strip.
function solidBar(x, len, y) {
  const n = 5, h = BAR_H - 0.8;
  for (let i = 0; i < n; i++) {
    const yy = y - h / 2 + h * i / (n - 1);
    jump(x, yy); t.pd(); t.goto(x + len, yy); t.pu();
  }
}

// Outlined token bar with clipped corners.
function outlineBar(x, len, y) {
  const h = BAR_H, c = 0.9;
  jump(x + c, y - h / 2); t.pd();
  t.goto(x + len - c, y - h / 2);
  t.goto(x + len, y - h / 2 + c);
  t.goto(x + len, y + h / 2 - c);
  t.goto(x + len - c, y + h / 2);
  t.goto(x + c, y + h / 2);
  t.goto(x, y + h / 2 - c);
  t.goto(x, y - h / 2 + c);
  t.goto(x + c, y - h / 2);
  t.pu();
}

// Dotted comment rule.
function dottedLine(x, len, y) {
  const step = 2.2;
  for (let px = x; px < x + len; px += step) {
    jump(px, y); t.pd(); t.goto(Math.min(px + 0.9, x + len), y); t.pu();
  }
}

// Tiny operator tick.
function tick(x, y) { jump(x, y - 1); t.pd(); t.goto(x + 2, y + 1); t.pu(); }

// ---- the terminal window --------------------------------------------------
const W = 60, Wt = 46;             // half width, top y of window
const Wb = -48;                    // bottom y
const titleTop = 46, titleBot = 34;

function arc(cx, cy, R, a0deg, a1deg, steps = 24) {
  const a0 = a0deg * Math.PI / 180, a1 = a1deg * Math.PI / 180;
  t.pu();
  t.goto(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
  t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = a0 + (a1 - a0) * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}

function rect(x0, y0, x1, y1, r) {
  jump(x0 + r, y0); t.pd();
  t.goto(x1 - r, y0);
  arc(x1 - r, y0 + r, r, -90, 0, 8);
  t.pd(); t.goto(x1, y1 - r);
  arc(x1 - r, y1 - r, r, 0, 90, 8);
  t.pd(); t.goto(x0 + r, y1);
  arc(x0 + r, y1 - r, r, 90, 180, 8);
  t.pd(); t.goto(x0, y0 + r);
  arc(x0 + r, y0 + r, r, 180, 270, 8);
  t.pu();
}

// dotted drop shadow, offset down-right
(function shadow() {
  const ox = 2.6, oy = -2.6, step = 3.4;
  const edge = (x0, y0, x1, y1) => {
    const d = Math.hypot(x1 - x0, y1 - y0), n = Math.floor(d / step);
    for (let i = 0; i <= n; i++) {
      const px = x0 + (x1 - x0) * i / n, py = y0 + (y1 - y0) * i / n;
      jump(px, py); t.pd(); t.goto(px + 0.9, py); t.pu();
    }
  };
  edge(-W + ox, Wt + oy, W + ox, Wt + oy);
  edge(W + ox, Wt + oy, W + ox, Wb + oy);
  edge(-W + ox, Wb + oy, W + ox, Wb + oy);
})();

// window frame + title bar
rect(-W, Wb, W, titleTop, 3);
jump(-W, titleBot); t.pd(); t.goto(W, titleBot); t.pu();

// title-bar ruling: classic horizontal lines
(function titleHatch() {
  const y0 = titleBot + 1.4, y1 = titleTop - 1.4;
  for (let y = y0; y <= y1; y += 1.9) {
    jump(-W + 1.4, y); t.pd(); t.goto(W - 1.4, y); t.pu();
  }
})();

 
// ---- the code listing ------------------------------------------------------
// [type, indent, tokens...] where type k=solid, i=outline, c=comment
// line y positions descend from 27 to -31, spacing 7.25
const lines = [
  ['k', 0, 11, 'i', 17, 't', 'i', 13],
  ['i', 1, 9, 'i', 15, 't', 'i', 11, 't', 'i', 7],
  ['c', 1, 38],
  ['i', 2, 13, 't', 'i', 9, 't', 'i', 9],
  ['k', 2, 7, 'i', 11, 't', 'i', 15],
  ['c', 2, 30],
  ['i', 1, 15, 't', 'i', 6],
  ['k', 0, 9, 'i', 13, 't', 'i', 8],
  // the last comment refuses to fit on the screen: it escapes the window
  ['c', 1, 122],
];

let ly = 27;
const IND = 5.5;
for (const [kind, indent, ...toks] of lines) {
  let x = -W + 8 + indent * IND;
  for (const tok of toks) {
    if (typeof tok === 'string') {           // operator tick
      tick(x + 0.5, ly); x += 3.5;
      continue;
    }
    if (kind === 'c') dottedLine(x, tok, ly);
    else if (kind === 'k') solidBar(x, tok, ly);
    else outlineBar(x, tok, ly);
    x += tok + 3.2;
  }
  ly -= 7.25;
}

// ---- the prompt -------------------------------------------------------------
const py = -41;                 // prompt baseline row
// ">" chevron
jump(-W + 9, py - 3); t.pd(); t.goto(-W + 13, py); t.goto(-W + 9, py + 3); t.pu();
// "_" underscore
jump(-W + 16, py - 3.4); t.pd(); t.goto(-W + 25, py - 3.4); t.pu();

// the cursor, mid-blink: one solid frame, one dotted ghost a little to the right
const CW = 5.5, CH = 7;
function cursor(x, dotted) {
  const h = CH - 0.6;
  if (dotted) {                                  // dashed perimeter ghost
    const x0 = x, x1 = x + CW, y0 = py - h / 2 + 0.3, y1 = py + h / 2 - 0.3;
    const dash = (ax, ay, bx, by) => {
      const d = Math.hypot(bx - ax, by - ay), n2 = Math.floor(d / 2.6);
      for (let i = 0; i <= n2; i++) {
        const px = ax + (bx - ax) * i / n2, pyy = ay + (by - ay) * i / n2;
        jump(px, pyy); t.pd(); t.goto(px + 1.1, pyy); t.pu();
      }
    };
    dash(x0, y0, x1, y0); dash(x1, y0, x1, y1); dash(x1, y1, x0, y1); dash(x0, y1, x0, y0);
    return;
  }
  const n = 9;
  for (let i = 0; i < n; i++) {
    const yy = py - h / 2 + 0.3 + h * i / (n - 1);
    jump(x, yy); t.pd(); t.goto(x + CW, yy); t.pu();
  }
}
cursor(-W + 29, false);
cursor(-W + 29 + CW + 4, true);

// focus brackets around the pair, like a specimen annotation
(function brackets() {
  const y0 = py - 5, y1 = py + 5;
  for (const [bx, dir] of [[-W + 26, 1], [-W + 29 + 2 * CW + 7, -1]]) {
    jump(bx, y1); t.pd(); t.goto(bx + dir * 2, y1); t.goto(bx + dir * 2, y0); t.goto(bx, y0); t.pu();
  }
})();`,
  },
  {
    slug: 'the-countess',
    title: 'The Countess, Engraved',
    inkId: 'ink',
    background: '#eee9dc',
    weight: 0.5,
    code: `
// UNDOCUMENTED BEHAVIOUR — 02 · Portrait · "The Countess, Engraved"
//
// A line-engraving style bust of Ada Lovelace in a vignette oval — the kind
// of frontispiece a Victorian magazine would print. Draped over her shoulder
// is a punched program ribbon that escapes the oval frame; one punch on the
// ribbon is a stray, marked and captioned like an engraver's error.
//
// Single ink. Turtletoy canvas is -100..100.
Canvas.setpenopacity(1);

// ---- vector stroke font (5x7 grid, y-up, unit advance 6) --------------------
const GLYPHS = {
  A: [[[0,0],[2,6],[4,0]], [[1,2],[3,2]]],
  B: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[3,3],[4,2],[4,1],[3,0],[0,0]]],
  C: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1]]],
  D: [[[0,0],[0,6],[2,6],[4,4],[4,2],[2,0],[0,0]]],
  E: [[[4,6],[0,6],[0,0],[4,0]], [[0,3],[3,3]]],
  F: [[[4,6],[0,6],[0,0]], [[0,3],[3,3]]],
  G: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,3],[2,3]]],
  H: [[[0,0],[0,6]], [[4,0],[4,6]], [[0,3],[4,3]]],
  I: [[[1,0],[3,0]], [[2,0],[2,6]], [[1,6],[3,6]]],
  J: [[[3,0],[3,5],[2,6],[1,6],[0,5]]],
  K: [[[0,0],[0,6]], [[4,6],[0,2]], [[1,3],[4,0]]],
  L: [[[0,6],[0,0],[4,0]]],
  M: [[[0,0],[0,6],[2,3],[4,6],[4,0]]],
  N: [[[0,0],[0,6],[4,0],[4,6]]],
  O: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]]],
  P: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]]],
  Q: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[2,2],[4,0]]],
  R: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[2,3],[4,0]]],
  S: [[[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  T: [[[0,6],[4,6]], [[2,6],[2,0]]],
  U: [[[0,6],[0,1],[1,0],[3,0],[4,1],[4,6]]],
  V: [[[0,6],[2,0],[4,6]]],
  W: [[[0,6],[1,0],[2,3],[3,0],[4,6]]],
  X: [[[0,0],[4,6]], [[0,6],[4,0]]],
  Y: [[[0,6],[2,3],[4,6]], [[2,3],[2,0]]],
  Z: [[[0,6],[4,6],[0,0],[4,0]]],
  0: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[0,1],[4,5]]],
  1: [[[2,0],[2,6]], [[1,5],[2,6]], [[0,0],[4,0]]],
  2: [[[0,5],[1,6],[3,6],[4,5],[4,4],[0,0],[4,0]]],
  3: [[[0,6],[4,6],[4,4],[2,3],[4,2],[4,0],[0,0]]],
  4: [[[3,0],[3,6],[0,2],[4,2]]],
  5: [[[4,6],[0,6],[0,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  6: [[[4,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,2],[3,3],[0,3]]],
  7: [[[0,6],[4,6],[1,0]]],
  8: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[0,3],[4,3]]],
  9: [[[0,0],[3,0],[4,1],[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[4,3]]],
  '.': [[[2,0],[2.3,0.3]]],
  ',': [[[2,1],[1,0]]],
  '!': [[[2,0],[2,1]], [[2,3],[2,6]]],
  '?': [[[0,5],[1,6],[3,6],[4,5],[4,4],[2,3],[2,2]], [[2,0],[2,1]]],
  '-': [[[1,3],[3,3]]],
  '(': [[[3,6],[1,4],[1,2],[3,0]]],
  ')': [[[1,6],[3,4],[3,2],[1,0]]],
  ':': [[[2,0],[2.3,0.3]], [[2,4],[2.3,4.3]]],
  "'": [[[2,4],[2,6]]],
  '/': [[[0,0],[4,6]]],
  ' ': [],
};

function drawText(turtle, text, x, y, s = 1) {
  let pen = 0;
  for (const ch of text) {
    const g = GLYPHS[ch] || GLYPHS['?'];
    for (const poly of g) {
      for (let i = 0; i < poly.length - 1; i++) {
        const [ax, ay] = poly[i], [bx, by] = poly[i + 1];
        turtle.pu(); turtle.goto(x + pen + ax * s, y + ay * s);
        turtle.pd(); turtle.goto(x + pen + bx * s, y + by * s);
      }
    }
    pen += 6 * s;
  }
  return pen;
}

// ---- helpers -----------------------------------------------------------------
const t = new Turtle();
// The package frame renders +y downward (verified by rasterised pixel test);
// this program is authored y-up. All ink flows through t.goto, so one seam
// flips the frame at output.
const _goto = t.goto.bind(t);
t.goto = (x, y) => _goto(x, -y);
t.pu();
function jump(x, y) { t.pu(); t.goto(x, y); }
function line(x1, y1, x2, y2) { jump(x1, y1); t.pd(); t.goto(x2, y2); t.pu(); }

function circleAt(cx, cy, R, steps = 28) {
  t.pu(); t.goto(cx, cy - R); t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = -Math.PI / 2 + Math.PI * 2 * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}

function arc(cx, cy, R, a0deg, a1deg, steps = 24) {
  const a0 = a0deg * Math.PI / 180, a1 = a1deg * Math.PI / 180;
  t.pu();
  t.goto(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
  t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = a0 + (a1 - a0) * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}

// Catmull-Rom spline through points, drawn as short strokes
function spline(pts, steps = 8) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)], p1 = pts[i], p2 = pts[i + 1],
          p3 = pts[Math.min(i + 2, pts.length - 1)];
    for (let s = 0; s < steps; s++) {
      const u = s / steps, u2 = u * u, u3 = u2 * u;
      out.push([
        0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
        0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3),
      ]);
    }
  }
  out.push(pts[pts.length - 1].slice());
  for (let i = 0; i < out.length - 1; i++) {
    line(out[i][0], out[i][1], out[i + 1][0], out[i + 1][1]);
  }
  return out;
}

// ---- the vignette oval --------------------------------------------------------
const OX = 0, OY = 14, ORX = 30, ORY = 42;
function ovalX(y) {
  const k = 1 - ((y - OY) / ORY) ** 2;
  return k <= 0 ? null : ORX * Math.sqrt(k);
}
function drawOval() {
  const pts = [];
  for (let i = 0; i <= 90; i++) {
    const a = -Math.PI / 2 + Math.PI * 2 * i / 90;
    pts.push([OX + Math.cos(a) * ORX, OY + Math.sin(a) * ORY]);
  }
  for (let i = 0; i < pts.length; i++) {
    line(pts[i][0], pts[i][1], pts[(i + 1) % pts.length][0], pts[(i + 1) % pts.length][1]);
  }
  // inner second rule
  for (let i = 0; i <= 90; i++) {
    const a = -Math.PI / 2 + Math.PI * 2 * i / 90;
    const x1 = OX + Math.cos(a) * (ORX - 1.2), y1 = OY + Math.sin(a) * (ORY - 1.2);
    const x2 = OX + Math.cos(a + 2 * Math.PI / 90) * (ORX - 1.2),
          y2 = OY + Math.sin(a + 2 * Math.PI / 90) * (ORY - 1.2);
    line(x1, y1, x2, y2);
  }
}

// ---- the profile (facing left, nose tip forwardmost) ----------------------------
const PROFILE = [                       // crown -> throat -> collar
  [-2, 52], [-8, 49], [-13, 43], [-15, 38.5], [-15.6, 35], [-17, 31.5],
  [-19, 27.8], [-16.8, 25.8], [-16.2, 23.9], [-16.6, 22.7], [-15.4, 21.5],
  [-15.9, 19.9], [-14.9, 18.3], [-15.4, 15.8], [-13.2, 14.0],
  [-10, 12.5], [-8, 9], [-7, 4], [-6.5, 0],
];
const BACKSIL = [                       // crown -> bun -> ringlet -> neck back
  [-2, 52], [4, 51], [10, 47.5], [14.5, 42], [16, 36], [15.5, 32],
  [13, 27.5], [14.8, 22.5], [12.6, 17], [14.3, 11.5], [12.2, 6.5],
  [10, 4], [9.5, 0], [12, -6], [15.5, -9.5],
];

function drawBust() {
  spline(PROFILE, 9);
  spline(BACKSIL, 9);
  // jaw line back toward the ear (fades under the hair)
  spline([[-13.2, 14], [-5, 15.6], [2, 17.2]], 6);

  // eye
  spline([[-11.3, 31.2], [-8.4, 32.0], [-5.6, 30.9]], 5);
  spline([[-11.3, 31.2], [-8.4, 30.35], [-5.6, 30.9]], 5);
  circleAt(-8.2, 31.0, 0.6, 8);
  // brow
  spline([[-12.6, 33.7], [-9, 34.3], [-5.2, 33.5]], 5);
  // nostril
  arc(-17.11, 26.18, 0.9, -102, 48, 10);
  // lips seam
  line(-15.9, 21.5, -13.1, 21.3);
  // hairline sweep at the front
  spline([[-11.5, 46], [-6, 48.5], [0, 49]], 5);

  // updo hatch strokes
  spline([[-8, 47], [0, 49.2], [8, 46.5]], 5);
  spline([[-6, 44], [2, 46], [11, 42.5]], 5);
  spline([[-4, 41], [4, 43], [13, 38.5]], 5);
  spline([[-2, 38], [6, 39.5], [14.5, 34.5]], 5);
  spline([[0, 35], [8, 36], [15, 31]], 5);

  // bun at the back
  circleAt(10, 37, 6, 20);
  arc(10, 33.6, 2.6, -90, 110, 14);
  arc(14.27, 33.56, 4.4, -166, -6, 12);

  // ringlet curls down the nape
  const loops = [[11.5, 26.5], [13, 21.5], [11.5, 16.5], [13, 11.5], [11.5, 6.5]];
  for (const [lx, ly] of loops) circleAt(lx, ly, 2.4, 12);

  // shoulders / dress
  spline([[-6.5, 0], [-9.5, -3], [-16, -7.5], [-22, -13.6]], 6);
  spline([[9.5, 0], [13, -3.5], [18.5, -8.5], [22, -13.6]], 6);
  // neckline + brooch
  spline([[-6, 1.2], [-2.5, -2.2], [3, 0.8]], 5);
  circleAt(-2.2, -1.2, 1.0, 8);
  // bodice cut at the oval floor
  line(-21.6, -16.2, 21.6, -16.2);
  // dress shading strokes
  for (let i = 0; i < 10; i++) {
    const x0 = -15 + i * 3.6;
    if (Math.abs(x0) > 19) continue;
    line(x0, -4.5 - Math.abs(x0) * 0.12, x0 - 1.8, -16);
  }
}

// ---- engraved ground inside the oval -------------------------------------------
function drawGround() {
  const sil = PROFILE.concat(BACKSIL);
  for (let y = -19; y <= 50; y += 2.5) {
    const ov = ovalX(y);
    if (ov === null) continue;
    // figure boundary: min/max x over silhouette polylines at this y
    let mn = null, mx = null;
    for (let i = 0; i < sil.length - 1; i++) {
      const [x1, y1] = sil[i], [x2, y2] = sil[i + 1];
      if ((y1 <= y && y2 >= y) || (y2 <= y && y1 >= y)) {
        if (Math.abs(y2 - y1) < 1e-9) continue;
        const x = x1 + (y - y1) / (y2 - y1) * (x2 - x1);
        if (mn === null || x < mn) mn = x;
        if (mx === null || x > mx) mx = x;
      }
    }
    if (mn !== null) {
      if (OX - ov + 1.5 < mn - 1.4) line(OX - ov + 1.5, y, mn - 1.4, y);
      if (mx + 1.4 < OX + ov - 1.5) line(mx + 1.4, y, OX + ov - 1.5, y);
    } else {
      line(OX - ov + 1.5, y, OX + ov - 1.5, y);
    }
  }
}

// ---- the punched ribbon that escapes the oval -----------------------------------
const RIBBON = [[14, -3], [24, -9], [36, -13], [48, -13.5], [60, -16], [68, -21],
                [74, -26], [72, -33], [66, -34], [61, -30]];

function drawRibbon() {
  const c = spline(RIBBON, 10);
  // offset edges
  for (const side of [-1.7, 1.7]) {
    for (let i = 1; i < c.length - 1; i++) {
      const dx = c[i + 1][0] - c[i - 1][0], dy = c[i + 1][1] - c[i - 1][1];
      const d = Math.hypot(dx, dy) || 1;
      line(c[i][0] - dy / d * side, c[i][1] + dx / d * side,
           c[i + 1][0] - dy / d * side, c[i + 1][1] + dx / d * side);
    }
  }
  // punch holes along the ribbon, in card groups
  let acc = 0, group = 0;
  for (let i = 2; i < c.length - 2; i += 1) {
    const dx = c[i + 1][0] - c[i - 1][0], dy = c[i + 1][1] - c[i - 1][1];
    const d = Math.hypot(dx, dy);
    acc += d;
    if (acc < 4) continue;
    acc = 0;
    group++;
    if (group % 7 === 0) continue;          // gap between groups
    circleAt(c[i][0], c[i][1], 0.72, 8);
    if (group === 21) {
      // the stray punch: offset outward, ringed, captioned
      const px = c[i][0] + dy / d * 2.6, py = c[i][1] - dx / d * 2.6;
      circleAt(px, py, 0.72, 8);
      circleAt(c[i][0], c[i][1] - 1.3, 2.4, 16);
      line(c[i][0] - 2.2, c[i][1] - 2.6, c[i][0] - 12, c[i][1] - 5.5);
      drawText(t, 'a. STRAY PUNCH', c[i][0] - 36, c[i][1] - 8.5, 0.55);
    }
  }
}

// ---- compose ---------------------------------------------------------------------
drawGround();
drawBust();
drawOval();
drawRibbon();

// name cartouche
line(-46, -37, 46, -37);
const w1 = drawText(t, 'ADA LOVELACE', -37.8, -43, 1.05);
drawText(t, 'COUNTESS OF LOVELACE', -37.2, -51, 0.62);
drawText(t, '1815 - 1852', -20.6, -58, 0.62);
line(-46, -63, 46, -63);`,
  },
  {
    slug: 'syntax-railway',
    title: 'The Syntax Railway',
    inkId: 'ink',
    background: '#eee9dc',
    weight: 0.5,
    code: `
// UNDOCUMENTED BEHAVIOUR — 03 · Language · "The Syntax Railway"
//
// A grammar drawn as a railway diagram, in the manner of the old Wirth
// plates. Terminals ride in stadiums, the non-terminal waits in a box,
// the repetition loops back over itself, and the error siding — dashed,
// as befits a path the spec never mentions — holds one derailed token.
// The loop's destination is this very figure.
//
// Single ink, as the medium demands. Turtletoy canvas is -100..100.
Canvas.setpenopacity(1);

const t = new Turtle();
// The package frame renders +y downward (verified by rasterised pixel test);
// this program is authored y-up. All ink flows through t.goto, so one seam
// flips the frame at output.
const _goto = t.goto.bind(t);
t.goto = (x, y) => _goto(x, -y);
t.pu();

function jump(x, y) { t.pu(); t.goto(x, y); }

function line(x0, y0, x1, y1) {
  jump(x0, y0); t.pd(); t.goto(x1, y1); t.pu();
}

function dash(x0, y0, x1, y1, on = 1.6, off = 1.4) {
  const d = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.max(1, Math.floor(d / (on + off)));
  const ux = (x1 - x0) / d, uy = (y1 - y0) / d;
  let s = 0;
  for (let i = 0; i < n; i++) {
    const a = s, b = Math.min(s + on, d);
    line(x0 + ux * a, y0 + uy * a, x0 + ux * b, y0 + uy * b);
    s += on + off;
  }
  if (s < d) line(x0 + ux * s, y0 + uy * s, x1, y1);
}

function arc(cx, cy, R, a0deg, a1deg, steps = 20) {
  const a0 = a0deg * Math.PI / 180, a1 = a1deg * Math.PI / 180;
  jump(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R); t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = a0 + (a1 - a0) * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}

// Rounded rectangle; r = half height gives a full stadium.
function rect(x0, y0, x1, y1, r) {
  jump(x0 + r, y0); t.pd();
  t.goto(x1 - r, y0);
  arc(x1 - r, y0 + r, r, -90, 0, 8);
  t.pd(); t.goto(x1, y1 - r);
  arc(x1 - r, y1 - r, r, 0, 90, 8);
  t.pd(); t.goto(x0 + r, y1);
  arc(x0 + r, y1 - r, r, 90, 180, 8);
  t.pd(); t.goto(x0, y0 + r);
  arc(x0 + r, y0 + r, r, 180, 270, 8);
  t.pu();
}

function dot(x, y, r) { arc(x, y, r, 0, 360, 14); }

function chevron(x, y, size, dir = 1) {   // arrowhead pointing along +x*dir
  line(x, y, x - dir * size, y + size * 0.6);
  line(x, y, x - dir * size, y - size * 0.6);
}

function chevronDown(x, y, size) {        // arrowhead pointing along -y (authored)
  line(x, y, x - size * 0.6, y + size);
  line(x, y, x + size * 0.6, y + size);
}

// ---- vector stroke font (5x7, y-up, unit advance 6) -----------------------
const GLYPHS = {
  A: [[[0,0],[2,6],[4,0]], [[1,2],[3,2]]],
  B: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[3,3],[4,2],[4,1],[3,0],[0,0]]],
  C: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1]]],
  D: [[[0,0],[0,6],[2,6],[4,4],[4,2],[2,0],[0,0]]],
  E: [[[4,6],[0,6],[0,0],[4,0]], [[0,3],[3,3]]],
  F: [[[4,6],[0,6],[0,0]], [[0,3],[3,3]]],
  G: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,3],[2,3]]],
  H: [[[0,0],[0,6]], [[4,0],[4,6]], [[0,3],[4,3]]],
  I: [[[1,0],[3,0]], [[2,0],[2,6]], [[1,6],[3,6]]],
  K: [[[0,0],[0,6]], [[4,6],[0,2]], [[1,3],[4,0]]],
  L: [[[0,6],[0,0],[4,0]]],
  M: [[[0,0],[0,6],[2,3],[4,6],[4,0]]],
  N: [[[0,0],[0,6],[4,0],[4,6]]],
  O: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]]],
  P: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]]],
  R: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[2,3],[4,0]]],
  S: [[[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  T: [[[0,6],[4,6]], [[2,6],[2,0]]],
  U: [[[0,6],[0,1],[1,0],[3,0],[4,1],[4,6]]],
  V: [[[0,6],[2,0],[4,6]]],
  W: [[[0,6],[1,0],[2,3],[3,0],[4,6]]],
  X: [[[0,0],[4,6]], [[0,6],[4,0]]],
  Y: [[[0,6],[2,3],[4,6]], [[2,3],[2,0]]],
  '.': [[[2,0],[2.3,0.3]]],
  ',': [[[2,1],[1,0]]],
  '-': [[[1,3],[3,3]]],
  ';': [[[2,2],[2,4.5]], [[2,0],[2.1,0.3]]],
  '3': [[[0,6],[4,6],[4,4],[2,3],[4,2],[4,0],[0,0]]],
  ' ': [],
};

function drawText(text, x, y, s = 1) {
  for (const ch of text) {
    const g = GLYPHS[ch] || GLYPHS[' '];
    for (const poly of g) {
      for (let i = 0; i < poly.length - 1; i++) {
        line(x + poly[i][0] * s, y + poly[i][1] * s,
             x + poly[i + 1][0] * s, y + poly[i + 1][1] * s);
      }
    }
    x += 6 * s;
  }
}

function textWidth(text, s = 1) { return text.length * 6 * s - 2 * s; }

function centerText(text, cx, y, s = 1) {
  drawText(text, cx - textWidth(text, s) / 2, y, s);
}

// ---- header ----------------------------------------------------------------
drawText('FIG. 3', -85, 76, 0.9);
centerText('A GRAMMAR, IN FULL', 0, 76, 1.05);
line(-85, 71.5, 85, 71.5);

// ---- the main line ----------------------------------------------------------
const Y = 30;

dot(-84, Y, 2.4);                          // entry node
line(-81.6, Y, -73, Y);

// terminal: IDENT
rect(-73, Y - 7, -43, Y + 7, 7);
centerText('IDENT', -58, Y - 2.6, 0.9);

line(-43, Y, -36, Y);
dot(-36, Y, 1.2);                          // split node

// alternation: LET over VAR
line(-36, Y, -26, Y + 10);                 // rise to upper branch
line(-26, Y + 10, -26 + 2, Y + 10);
line(-26 + 2, Y + 10, -8, Y + 10);
line(-8, Y + 10, 2, Y);                    // fall back to the line
rect(-26, Y + 4, -8, Y + 16, 6);           // LET stadium
centerText('LET', -17, Y + 7.4, 0.9);

line(-36, Y, -26, Y - 10);                 // drop to lower branch
line(-26, Y - 10, -8, Y - 10);
line(-8, Y - 10, 2, Y);
rect(-26, Y - 16, -8, Y - 4, 6);           // VAR stadium
centerText('VAR', -17, Y - 12.6, 0.9);

dot(2, Y, 1.2);                            // merge node

// non-terminal: <expr>
line(2, Y, 10, Y);
rect(10, Y - 8, 36, Y + 8, 0);             // box
centerText('EXPR', 23, Y - 2.6, 0.9);
chevron(13.2, Y - 2.6, 2.2, 1);            // <
chevron(32.8, Y - 2.6, 2.2, -1);           // >

// repetition loop: expr may repeat; its destination is this figure
line(36, Y, 40, Y);
line(40, Y, 40, 52);
line(40, 52, 4, 52);
line(4, 52, 4, 33.5);
chevronDown(4, 31.8, 2.6);                 // arrowhead returns downward
centerText('SEE FIG. 3', 22, 44, 0.65);

// terminal: the statement ender
line(40, Y, 44, Y);
rect(44, Y - 6, 54, Y + 6, 6);
centerText(';', 49, Y - 2.6, 1);

line(54, Y, 72, Y);

// rail ties on the long run out
for (let x = 56; x <= 70; x += 3.5) line(x, Y, x, Y - 3.2);

dot(76, Y, 2.4);                           // exit node
chevron(84, Y, 3.4, 1);
line(78.6, Y, 84, Y);

// ---- the error siding -------------------------------------------------------
// dashed, because the specification never mentions it
dash(40, Y, 52, 14);
dash(52, 14, 66, 14);
line(66, 11, 66, 17);                      // buffer stop
line(62.5, 12, 62.5, 16);
drawText('ERR', 53, 18.5, 0.8);

// one derailed token, still warm
dot(58, 9.2, 2);
arc(53.6, 10.2, 3.2, -50, 40, 10);          // motion arcs behind it
arc(52.4, 10.4, 4.6, -40, 30, 10);

// ---- caption ----------------------------------------------------------------
// ---- detail A: the loop's return, enlarged ---------------------------------
dot(5.5, 32, 3.4);                                  // detail circle on the plate
drawText('A', 9.4, 34.4, 0.8);
line(8.8, 29.4, -26, -14);                          // leader to the inset

drawText('A', -24, -12, 0.8);
line(-38, -10, -38, -22);                           // the leg, 4x
line(-44, -10, -32, -10);                           // rail stub above
chevronDown(-38, -25.5, 4.6);                       // the arrowhead, 4x
dash(-44, -30, -32, -30, 2.2, 1.8);                 // where it is going
drawText('DETAIL A', -38, -37, 0.8);

// ---- caption ----------------------------------------------------------------
centerText('TERMINALS RIDE IN STADIUMS.', 0, -52, 0.85);
centerText('NON-TERMINALS WAIT IN BOXES.', 0, -60, 0.85);
centerText('EVERYTHING ELSE IS UNDOCUMENTED.', 0, -68, 0.85);`,
  },
  {
    slug: 'patent-plate',
    title: 'Patent Plate No. 7',
    inkId: 'ink',
    background: '#eee9dc',
    weight: 0.5,
    code: `
// UNDOCUMENTED BEHAVIOUR — 04 · Machinery · "Patent Plate No. 7: The Turtle"
//
// An exploded technical plate of the medium's own draughtsman: the turtle,
// drawn as a mechanical plotting animal with its shell lifted off, feet
// dropped below, plotter-pen assembly pulled out to the side, and numbered
// callout balloons in the manner of a vintage patent drawing.
//
// Single ink. Turtletoy canvas is -100..100.
Canvas.setpenopacity(1);

// ---- vector stroke font (5x7 grid, y-up, unit advance 6) --------------------
const GLYPHS = {
  A: [[[0,0],[2,6],[4,0]], [[1,2],[3,2]]],
  B: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[3,3],[4,2],[4,1],[3,0],[0,0]]],
  C: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1]]],
  D: [[[0,0],[0,6],[2,6],[4,4],[4,2],[2,0],[0,0]]],
  E: [[[4,6],[0,6],[0,0],[4,0]], [[0,3],[3,3]]],
  F: [[[4,6],[0,6],[0,0]], [[0,3],[3,3]]],
  G: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,3],[2,3]]],
  H: [[[0,0],[0,6]], [[4,0],[4,6]], [[0,3],[4,3]]],
  I: [[[1,0],[3,0]], [[2,0],[2,6]], [[1,6],[3,6]]],
  J: [[[3,0],[3,5],[2,6],[1,6],[0,5]]],
  K: [[[0,0],[0,6]], [[4,6],[0,2]], [[1,3],[4,0]]],
  L: [[[0,6],[0,0],[4,0]]],
  M: [[[0,0],[0,6],[2,3],[4,6],[4,0]]],
  N: [[[0,0],[0,6],[4,0],[4,6]]],
  O: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]]],
  P: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]]],
  Q: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[2,2],[4,0]]],
  R: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[2,3],[4,0]]],
  S: [[[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  T: [[[0,6],[4,6]], [[2,6],[2,0]]],
  U: [[[0,6],[0,1],[1,0],[3,0],[4,1],[4,6]]],
  V: [[[0,6],[2,0],[4,6]]],
  W: [[[0,6],[1,0],[2,3],[3,0],[4,6]]],
  X: [[[0,0],[4,6]], [[0,6],[4,0]]],
  Y: [[[0,6],[2,3],[4,6]], [[2,3],[2,0]]],
  Z: [[[0,6],[4,6],[0,0],[4,0]]],
  0: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[0,1],[4,5]]],
  1: [[[2,0],[2,6]], [[1,5],[2,6]], [[0,0],[4,0]]],
  2: [[[0,5],[1,6],[3,6],[4,5],[4,4],[0,0],[4,0]]],
  3: [[[0,6],[4,6],[4,4],[2,3],[4,2],[4,0],[0,0]]],
  4: [[[3,0],[3,6],[0,2],[4,2]]],
  5: [[[4,6],[0,6],[0,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  6: [[[4,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,2],[3,3],[0,3]]],
  7: [[[0,6],[4,6],[1,0]]],
  8: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[0,3],[4,3]]],
  9: [[[0,0],[3,0],[4,1],[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[4,3]]],
  '.': [[[2,0],[2.3,0.3]]],
  ',': [[[2,1],[1,0]]],
  '!': [[[2,0],[2,1]], [[2,3],[2,6]]],
  '?': [[[0,5],[1,6],[3,6],[4,5],[4,4],[2,3],[2,2]], [[2,0],[2,1]]],
  '-': [[[1,3],[3,3]]],
  '(': [[[3,6],[1,4],[1,2],[3,0]]],
  ')': [[[1,6],[3,4],[3,2],[1,0]]],
  ':': [[[2,0],[2.3,0.3]], [[2,4],[2.3,4.3]]],
  "'": [[[2,4],[2,6]]],
  '/': [[[0,0],[4,6]]],
  ' ': [],
};

function drawText(turtle, text, x, y, s = 1) {
  let pen = 0;
  for (const ch of text) {
    const g = GLYPHS[ch] || GLYPHS['?'];
    for (const poly of g) {
      for (let i = 0; i < poly.length - 1; i++) {
        const [ax, ay] = poly[i], [bx, by] = poly[i + 1];
        const p = (px, py) => [x + (pen + px * s), y + py * s];
        const [x1, y1] = p(ax, ay), [x2, y2] = p(bx, by);
        turtle.pu(); turtle.goto(x1, y1); turtle.pd(); turtle.goto(x2, y2);
      }
    }
    pen += 6 * s;
  }
  return pen;
}

// ---- helpers -----------------------------------------------------------------
let seed = 0xC0FFEE;
function rnd() {
  seed |= 0; seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}

const t = new Turtle();
// The package frame renders +y downward (verified by rasterised pixel test);
// this program is authored y-up. All ink flows through t.goto, so one seam
// flips the frame at output.
const _goto = t.goto.bind(t);
t.goto = (x, y) => _goto(x, -y);
t.pu();
function jump(x, y) { t.pu(); t.goto(x, y); }
function line(x1, y1, x2, y2) { jump(x1, y1); t.pd(); t.goto(x2, y2); t.pu(); }

function dashed(x1, y1, x2, y2, on = 1.3, off = 2.4) {
  const d = Math.hypot(x2 - x1, y2 - y1);
  const n = Math.max(1, Math.floor(d / (on + off)));
  for (let i = 0; i <= n; i++) {
    const f0 = Math.min(1, i * (on + off) / d);
    const f1 = Math.min(1, (i * (on + off) + on) / d);
    line(x1 + (x2 - x1) * f0, y1 + (y2 - y1) * f0,
         x1 + (x2 - x1) * f1, y1 + (y2 - y1) * f1);
  }
}

function circleAt(cx, cy, R, steps = 28) {
  t.pu(); t.goto(cx, cy - R); t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = -Math.PI / 2 + Math.PI * 2 * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}

function arc(cx, cy, R, a0deg, a1deg, steps = 24) {
  const a0 = a0deg * Math.PI / 180, a1 = a1deg * Math.PI / 180;
  t.pu();
  t.goto(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
  t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = a0 + (a1 - a0) * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}
// ---- plate frame + patent header -----------------------------------------------
(function frame() {
  // single-line plate border
  line(-94, -94, 94, -94); line(94, -94, 94, 94);
  line(94, 94, -94, 94); line(-94, 94, -94, -94);
  // header, as on a vintage patent plate
  drawText(t, 'No. 384,207', -88, 88.5, 0.72);
  drawText(t, 'PATENTED OCT. 22, 1985', 4, 88.5, 0.72);
  line(-88, 86, 88, 86);
})();

// ---- the plate -----------------------------------------------------------------
// ground line + hatching
line(-93, -64, 93, -64);
for (let x = -91; x < 91; x += 3.0) line(x, -64, x - 1.8, -66.2);

const SHELL_Y = 24, CHASSIS_Y = -34;

// ---- 1 · carapace (dome shell), lifted -----------------------------------------
(function shell() {
  const cx = 0, cy = SHELL_Y, R = 30;
  // outer dome: semicircle above base line
  arc(cx, cy, R, 0, 180, 40);
  line(cx - R, cy, cx + R, cy);
  // inner rim arc
  arc(cx, cy, R - 3, 0, 180, 40);
  // radial scute lines
  const n = 9;
  for (let i = 1; i < n; i++) {
    const a = Math.PI * i / n;
    line(cx + Math.cos(a) * (R - 3), cy + Math.sin(a) * (R - 3),
         cx + Math.cos(a) * (R * 0.45), cy + Math.sin(a) * (R * 0.45));
  }
  // inner scute ring: short arcs
  for (let i = 0; i < n; i++) {
    const a0 = Math.PI * (i + 0.15) / n, a1 = Math.PI * (i + 0.85) / n;
    const rr = R * 0.45, steps = 6;
    for (let s = 0; s < steps; s++) {
      const b0 = a0 + (a1 - a0) * s / steps, b1 = a0 + (a1 - a0) * (s + 1) / steps;
      line(cx + Math.cos(b0) * rr, cy + Math.sin(b0) * rr,
           cx + Math.cos(b1) * rr, cy + Math.sin(b1) * rr);
    }
  }
  // shading ticks along the outer band
  for (let i = 0; i < 24; i++) {
    const a = Math.PI * (0.14 + 0.72 * i / 23);
    const r0 = R - 2.4 - 5.5 * rnd(), r1 = R - 3.6;
    line(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0,
         cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
  }
})();

// shell-to-chassis lifting dashes
dashed(-12, SHELL_Y - 1, -12, CHASSIS_Y + 6);
dashed(12, SHELL_Y - 1, 12, CHASSIS_Y + 6);

// ---- 2 · chassis plate, hatched section ----------------------------------------
(function chassis() {
  const cx = 0, cy = CHASSIS_Y, w = 56, h = 7, r = 2.5;
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
  jump(x0 + r, y0); t.pd();
  t.goto(x1 - r, y0);
  arc(x1 - r, y0 + r, r, -90, 0, 8);
  t.pd(); t.goto(x1, y1 - r);
  arc(x1 - r, y1 - r, r, 0, 90, 8);
  t.pd(); t.goto(x0 + r, y1);
  arc(x0 + r, y1 - r, r, 90, 180, 8);
  t.pd(); t.goto(x0, y0 + r);
  arc(x0 + r, y0 + r, r, 180, 270, 8);
  t.pu();
  // 45-degree section hatching, clipped by sampling
  for (let o = -w; o <= w; o += 2.0) {
    let p0 = null, p1 = null;
    for (let s = -w; s <= w; s += 0.5) {
      const x = cx + o + s * 0.7071, y = cy + s * 0.7071;
      if (x >= x0 + 1 && x <= x1 - 1 && y >= y0 + 1 && y <= y1 - 1) {
        if (p0 === null) p0 = s;
        p1 = s;
      }
    }
    if (p0 !== null) line(cx + o + p0 * 0.7071, cy + p0 * 0.7071,
                          cx + o + p1 * 0.7071, cy + p1 * 0.7071);
  }
  // pen port on the right flank
  circleAt(x1 - 6, cy, 2.2, 14);
})();

// ---- 3 · four feet, dropped below ----------------------------------------------
(function feet() {
  const xs = [-40, -14, 14, 40];
  for (const fx of xs) {
    const fy = -52, R = 5;
    circleAt(fx, fy, R, 22);
    // hub + spokes
    for (let k = 0; k < 4; k++) {
      const a = Math.PI / 4 + k * Math.PI / 2;
      line(fx + Math.cos(a) * 1.5, fy + Math.sin(a) * 1.5,
           fx + Math.cos(a) * (R - 1), fy + Math.sin(a) * (R - 1));
    }
    dashed(fx, CHASSIS_Y - 5, fx, fy + R + 1);
  }
})();

// ---- 4 · head unit with neck ----------------------------------------------------
(function head() {
  const hx = -52, hy = 2;
  // neck: two parallel lines reaching from the chassis flank
  line(-28, CHASSIS_Y + 2.6, hx + 7, hy + 4);
  line(-28, CHASSIS_Y - 0.9, hx + 7, hy - 0.5);
  // head: dome over a flat base
  arc(hx, hy, 5, 0, 180, 16);
  line(hx - 5, hy, hx + 5, hy);
  // eye + smile
  circleAt(hx - 1.2, hy - 1.6, 0.9, 10);
  arc(hx + 0.4, hy - 1.4, 2.4, 200, 340, 10);
  dashed(-42, CHASSIS_Y - 5, hx + 3, hy + 6);
})();

// ---- 5 · pen assembly, pulled out to the right ----------------------------------
(function pen() {
  const px = 58, py = CHASSIS_Y, w = 3, L = 24;
  line(px, py - w, px + L, py - w);
  line(px, py + w, px + L, py + w);
  line(px + L, py - w, px + L, py + w);
  // nib cone
  line(px, py - w, px - 9, py);
  line(px, py + w, px - 9, py);
  line(px - 9, py, px - 10.2, py);
  // grip rings
  for (let gx = px + 4; gx < px + 15; gx += 4) line(gx, py - w, gx, py + w);
  dashed(px - 12, py, 30, CHASSIS_Y);
})();

// ---- 6 · screws, floating --------------------------------------------------------
(function screws() {
  const pts = [[-30, 56], [30, 56], [-74, -18], [74, 34]];
  for (const [sx, sy] of pts) {
    circleAt(sx, sy, 2.6, 16);
    line(sx - 1.8, sy + 1.8, sx + 1.8, sy - 1.8);
  }
  dashed(-30, 53.4, -20, 44);
  dashed(30, 53.4, 20, 44);
})();

// ---- callout balloons -------------------------------------------------------------
function balloon(n, bx, by, tx, ty) {
  circleAt(bx, by, 4.2, 20);
  line(bx, by - 4.2, tx, ty);
  drawText(t, String(n), bx - 0.9, by - 2.1, 0.62);
}

balloon(1, -66, 46, -24, 38);            // shell
balloon(2, -74, -26, -29, CHASSIS_Y - 1); // chassis
balloon(3, -78, -48, -46, -53);          // front foot
balloon(4, -70, 20, -55, 6);             // head
balloon(5, 80, -14, 74, CHASSIS_Y);      // pen
balloon(6, 76, 52, 33, 57);              // screws

// plate caption
drawText(t, 'FIG. 7 - PLOTTING ANIMAL, EXPLODED VIEW', -72, -78, 0.62);
line(-72, -81.2, 72, -81.2);`,
  },
  {
    slug: 'over-the-wire',
    title: 'Over the Wire',
    inkId: 'ink',
    background: '#eee9dc',
    weight: 1,
    code: `
// UNDOCUMENTED BEHAVIOUR — 05 · Communication · "Over the Wire"
//
// A telegraph line carrying the Morse code for SELL EVERYTHING — except one
// dot on the wire arrives as a dash, and the message reads TELL EVERYTHING.
// The corruption is marked with a specimen ring; anyone who reads Morse can
// audit the failure at the fifth symbol.
//
// Single ink. Turtletoy canvas is -100..100.
Canvas.setpenopacity(1);

// ---- vector stroke font (5x7 grid, y-up, unit advance 6) --------------------
const GLYPHS = {
  A: [[[0,0],[2,6],[4,0]], [[1,2],[3,2]]],
  B: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[3,3],[4,2],[4,1],[3,0],[0,0]]],
  C: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1]]],
  D: [[[0,0],[0,6],[2,6],[4,4],[4,2],[2,0],[0,0]]],
  E: [[[4,6],[0,6],[0,0],[4,0]], [[0,3],[3,3]]],
  F: [[[4,6],[0,6],[0,0]], [[0,3],[3,3]]],
  G: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,3],[2,3]]],
  H: [[[0,0],[0,6]], [[4,0],[4,6]], [[0,3],[4,3]]],
  I: [[[1,0],[3,0]], [[2,0],[2,6]], [[1,6],[3,6]]],
  J: [[[3,0],[3,5],[2,6],[1,6],[0,5]]],
  K: [[[0,0],[0,6]], [[4,6],[0,2]], [[1,3],[4,0]]],
  L: [[[0,6],[0,0],[4,0]]],
  M: [[[0,0],[0,6],[2,3],[4,6],[4,0]]],
  N: [[[0,0],[0,6],[4,0],[4,6]]],
  O: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]]],
  P: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]]],
  Q: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[2,2],[4,0]]],
  R: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[2,3],[4,0]]],
  S: [[[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  T: [[[0,6],[4,6]], [[2,6],[2,0]]],
  U: [[[0,6],[0,1],[1,0],[3,0],[4,1],[4,6]]],
  V: [[[0,6],[2,0],[4,6]]],
  W: [[[0,6],[1,0],[2,3],[3,0],[4,6]]],
  X: [[[0,0],[4,6]], [[0,6],[4,0]]],
  Y: [[[0,6],[2,3],[4,6]], [[2,3],[2,0]]],
  Z: [[[0,6],[4,6],[0,0],[4,0]]],
  0: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[0,1],[4,5]]],
  1: [[[2,0],[2,6]], [[1,5],[2,6]], [[0,0],[4,0]]],
  2: [[[0,5],[1,6],[3,6],[4,5],[4,4],[0,0],[4,0]]],
  3: [[[0,6],[4,6],[4,4],[2,3],[4,2],[4,0],[0,0]]],
  4: [[[3,0],[3,6],[0,2],[4,2]]],
  5: [[[4,6],[0,6],[0,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  6: [[[4,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,2],[3,3],[0,3]]],
  7: [[[0,6],[4,6],[1,0]]],
  8: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]], [[0,3],[4,3]]],
  9: [[[0,0],[3,0],[4,1],[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[4,3]]],
  '.': [[[2,0],[2.3,0.3]]],
  ',': [[[2,1],[1,0]]],
  '!': [[[2,0],[2,1]], [[2,3],[2,6]]],
  '?': [[[0,5],[1,6],[3,6],[4,5],[4,4],[2,3],[2,2]], [[2,0],[2,1]]],
  '-': [[[1,3],[3,3]]],
  '(': [[[3,6],[1,4],[1,2],[3,0]]],
  ')': [[[1,6],[3,4],[3,2],[1,0]]],
  ':': [[[2,0],[2.3,0.3]], [[2,4],[2.3,4.3]]],
  "'": [[[2,4],[2,6]]],
  '/': [[[0,0],[4,6]]],
  ' ': [],
};

function drawText(turtle, text, x, y, s = 1) {
  let pen = 0;
  for (const ch of text) {
    const g = GLYPHS[ch] || GLYPHS['?'];
    for (const poly of g) {
      for (let i = 0; i < poly.length - 1; i++) {
        const [ax, ay] = poly[i], [bx, by] = poly[i + 1];
        turtle.pu(); turtle.goto(x + pen + ax * s, y + ay * s);
        turtle.pd(); turtle.goto(x + pen + bx * s, y + by * s);
      }
    }
    pen += 6 * s;
  }
  return pen;
}

// ---- helpers -----------------------------------------------------------------
const t = new Turtle();
// The package frame renders +y downward (verified by rasterised pixel test);
// this program is authored y-up. All ink flows through t.goto, so one seam
// flips the frame at output.
const _goto = t.goto.bind(t);
t.goto = (x, y) => _goto(x, -y);
t.pu();
function jump(x, y) { t.pu(); t.goto(x, y); }
function line(x1, y1, x2, y2) { jump(x1, y1); t.pd(); t.goto(x2, y2); t.pu(); }

function circleAt(cx, cy, R, steps = 28) {
  t.pu(); t.goto(cx, cy - R); t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = -Math.PI / 2 + Math.PI * 2 * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}

function arc(cx, cy, R, a0deg, a1deg, steps = 24) {
  const a0 = a0deg * Math.PI / 180, a1 = a1deg * Math.PI / 180;
  t.pu();
  t.goto(cx + Math.cos(a0) * R, cy + Math.sin(a0) * R);
  t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = a0 + (a1 - a0) * i / steps;
    t.goto(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
  }
  t.pu();
}

// ---- the wire: hanging parabola with arc-length lookup -------------------------
const WX0 = -70, WX1 = 70, WY = 22, SAG = 7;
function wirePoint(u) {           // u in 0..1
  const x = WX0 + (WX1 - WX0) * u;
  const y = WY - SAG * 4 * u * (1 - u);
  return [x, y];
}
// cumulative length table
const WT = [];
(function buildWire() {
  let cum = 0, prev = wirePoint(0);
  for (let i = 0; i <= 400; i++) {
    const p = wirePoint(i / 400);
    cum += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
    WT.push({ s: cum, u: i / 400, x: p[0], y: p[1] });
    prev = p;
  }
})();
const WLEN = WT[WT.length - 1].s;
function wireAtArc(s) {           // point + tangent at arc length s
  s = Math.max(0, Math.min(WLEN, s));
  let lo = 0, hi = WT.length - 1;
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; (WT[mid].s < s) ? lo = mid : hi = mid; }
  const a = WT[lo], b = WT[hi];
  const f = (b.s - a.s) < 1e-9 ? 0 : (s - a.s) / (b.s - a.s);
  const x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
  return { x, y, tx: dx / d, ty: dy / d };
}

// ---- poles ----------------------------------------------------------------------
function pole(px) {
  // tapered mast
  line(px - 1.1, -52, px - 0.5, 32);
  line(px + 1.1, -52, px + 0.5, 32);
  // cross-arms with braces
  for (const [ay, half] of [[22, 10], [13, 7]]) {
    line(px - half, ay, px + half, ay);
    line(px - 0.8, ay - 4, px - half + 1, ay);
    line(px + 0.8, ay - 4, px + half - 1, ay);
    // insulators
    circleAt(px - half, ay + 0.9, 0.8, 8);
    circleAt(px + half, ay + 0.9, 0.8, 8);
  }
  // pole-top insulator
  circleAt(px, 32.9, 0.8, 8);
}
pole(-72); pole(72);

// quiet wires (lower arms + pole tops)
function span(x0, y0, x1, y1, sag) {
  t.pu(); t.goto(x0, y0); t.pd();
  for (let i = 1; i <= 60; i++) {
    const u = i / 60;
    t.goto(x0 + (x1 - x0) * u, y0 - sag * 4 * u * (1 - u));
  }
  t.pu();
}
span(-57, 12.9, 57, 12.9, 6);
span(-72, 31.9, 72, 31.9, 5);

// ---- Morse on the main wire ------------------------------------------------------
const MORSE = { S: '...', E: '.', L: '.-..', V: '...-', R: '.-.', Y: '-.--',
                T: '-', H: '....', I: '..', N: '-.', G: '--.' };
const WORDS = ['SELL', 'EVERYTHING'];
const CORRUPT = { word: 0, symbol: 3 };   // E of SELL: dot arrives as dash

// symbol timeline in morse units
const symbols = [];
let cursor = 0;
for (let w = 0; w < WORDS.length; w++) {
  for (const ch of WORDS[w]) {
    for (const sym of MORSE[ch]) {
      symbols.push({ w, ch, sym, at: cursor + 0.5 });
      cursor += 1;
    }
    cursor += 3;                          // letter gap
  }
  cursor += 4;                            // word gap
}
const total = cursor;
const UNIT = (WLEN - 6) / total;          // keep clear of the insulators

t.pu();
for (let i = 0; i < symbols.length; i++) {
  const sm = symbols[i];
  const isDash = sm.sym === '-' || (i === 3 && sm.w === 0 && sm.ch === 'E' && sm.sym === '.');
  const p = wireAtArc(3 + sm.at * UNIT);
  if (sm.sym === '.') {
    circleAt(p.x, p.y, 0.42, 8);
  } else {
    const h = 0.9;                        // dash along wire tangent
    line(p.x - p.tx * h, p.y - p.ty * h, p.x + p.tx * h, p.y + p.ty * h);
  }
  if (i === CORRUPT.symbol && sm.w === CORRUPT.word) {
    // specimen ring around the corruption
    circleAt(p.x, p.y, 1.8, 16);
    // two tiny leader ticks
    line(p.x - 1.7, p.y + 1.1, p.x - 2.6, p.y + 1.9);
    line(p.x + 1.7, p.y + 1.1, p.x + 2.6, p.y + 1.9);
  }
}

// direction arrow near the right end of the main wire
(function arrow() {
  const p = wireAtArc(WLEN - 6);
  line(p.x - 3 * p.tx - 1.4 * p.ty, p.y - 3 * p.ty + 1.4 * p.tx, p.x, p.y);
  line(p.x - 3 * p.tx + 1.4 * p.ty, p.y - 3 * p.ty - 1.4 * p.tx, p.x, p.y);
})();

// ---- signal arcs at the sending pole ---------------------------------------------
arc(-72, 34.5, 3.5, -20, 130, 12);
arc(-72, 34.5, 6.5, -10, 120, 14);
arc(-72, 34.5, 9.5, 0, 110, 16);

// ---- a small bird, unbothered, on the lower wire ----------------------------------
(function bird() {
  const bx = 33, by = 8.9;               // feet on the lower wire (y ≈ 8.9 at x=33)
  // legs
  line(bx - 0.1, by, bx - 0.1, by + 1.7);
  line(bx + 1.1, by, bx + 1.1, by + 1.6);
  // body
  arc(bx, by + 3.5, 2.9, -40, 180, 18);
  // head
  circleAt(bx + 3.7, by + 5.7, 1.4, 12);
  // beak
  line(bx + 5.0, by + 5.7, bx + 6.2, by + 5.4);
  line(bx + 5.0, by + 5.3, bx + 6.2, by + 5.4);
  // tail
  line(bx - 2.7, by + 4.6, bx - 4.5, by + 5.8);
  line(bx - 2.6, by + 3.9, bx - 4.6, by + 5.0);
})();

// ---- ground ------------------------------------------------------------------------
line(-93, -52, 93, -52);
for (let x = -91; x < 91; x += 3.0) line(x, -52, x - 1.8, -54.2);

// ---- the verdict --------------------------------------------------------------------
const S1 = drawText(t, 'TYPED: SELL EVERYTHING', -41, -70, 0.62);
const S2 = drawText(t, 'RECEIVED: TELL EVERYTHING', -46.5, -78, 0.62);
line(-41, -73, -41 + S1, -73);
line(-46.5, -81, -46.5 + S2, -81);`,
  },
  {
    slug: 'the-first-bug',
    title: 'The First Bug',
    inkId: 'ink',
    background: '#eee9dc',
    weight: 0.5,
    code: `
// UNDOCUMENTED BEHAVIOUR — 06 · Wildcard · "The First Bug"
//
// 15 September 1947: a noctuid moth, dead between the relays of the
// Harvard Mark II, taped into the logbook. "First actual case of bug
// being found." Here it is pinned and plated like any other specimen:
// ruled page, margin, tape corners, date stamp. The venation is drawn
// honestly — except one vein that stops in the middle of nowhere, and
// a wing that has seen things.
//
// Single ink, as the medium demands. Turtletoy canvas is -100..100.
Canvas.setpenopacity(1);

const t = new Turtle();
// The package frame renders +y downward (verified by rasterised pixel test);
// this program is authored y-up. All ink flows through t.goto, so one seam
// flips the frame at output.
const _goto = t.goto.bind(t);
t.goto = (x, y) => _goto(x, -y);
t.pu();

function jump(x, y) { t.pu(); t.goto(x, y); }

function line(x0, y0, x1, y1) {
  jump(x0, y0); t.pd(); t.goto(x1, y1); t.pu();
}

function poly(pts, close) {
  jump(pts[0][0], pts[0][1]); t.pd();
  for (let i = 1; i < pts.length; i++) t.goto(pts[i][0], pts[i][1]);
  if (close) t.goto(pts[0][0], pts[0][1]);
  t.pu();
}

function dash(x0, y0, x1, y1, on = 1.6, off = 1.6) {
  const d = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.max(1, Math.floor(d / (on + off)));
  const ux = (x1 - x0) / d, uy = (y1 - y0) / d;
  let s = 0;
  for (let i = 0; i < n; i++) {
    const b = Math.min(s + on, d);
    line(x0 + ux * s, y0 + uy * s, x0 + ux * b, y0 + uy * b);
    s += on + off;
  }
  if (s < d) line(x0 + ux * s, y0 + uy * s, x1, y1);
}

function arc(cx, cy, R, a0deg, a1deg, steps = 20, sx = 1, sy = 1) {
  const a0 = a0deg * Math.PI / 180, a1 = a1deg * Math.PI / 180;
  jump(cx + Math.cos(a0) * R * sx, cy + Math.sin(a0) * R * sy); t.pd();
  for (let i = 1; i <= steps; i++) {
    const a = a0 + (a1 - a0) * i / steps;
    t.goto(cx + Math.cos(a) * R * sx, cy + Math.sin(a) * R * sy);
  }
  t.pu();
}

function rect(x0, y0, x1, y1, r) {
  jump(x0 + r, y0); t.pd();
  t.goto(x1 - r, y0);
  arc(x1 - r, y0 + r, r, -90, 0, 6);
  t.pd(); t.goto(x1, y1 - r);
  arc(x1 - r, y1 - r, r, 0, 90, 6);
  t.pd(); t.goto(x0 + r, y1);
  arc(x0 + r, y1 - r, r, 90, 180, 6);
  t.pd(); t.goto(x0, y0 + r);
  arc(x0 + r, y0 + r, r, 180, 270, 6);
  t.pu();
}

// ---- vector stroke font (5x7, y-up, unit advance 6) -----------------------
const GLYPHS = {
  A: [[[0,0],[2,6],[4,0]], [[1,2],[3,2]]],
  B: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[3,3],[4,2],[4,1],[3,0],[0,0]]],
  C: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1]]],
  D: [[[0,0],[0,6],[2,6],[4,4],[4,2],[2,0],[0,0]]],
  E: [[[4,6],[0,6],[0,0],[4,0]], [[0,3],[3,3]]],
  F: [[[4,6],[0,6],[0,0]], [[0,3],[3,3]]],
  G: [[[4,5],[3,6],[1,6],[0,5],[0,1],[1,0],[3,0],[4,1],[4,3],[2,3]]],
  H: [[[0,0],[0,6]], [[4,0],[4,6]], [[0,3],[4,3]]],
  I: [[[1,0],[3,0]], [[2,0],[2,6]], [[1,6],[3,6]]],
  L: [[[0,6],[0,0],[4,0]]],
  M: [[[0,0],[0,6],[2,3],[4,6],[4,0]]],
  N: [[[0,0],[0,6],[4,0],[4,6]]],
  O: [[[1,0],[0,1],[0,5],[1,6],[3,6],[4,5],[4,1],[3,0],[1,0]]],
  P: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]]],
  R: [[[0,0],[0,6],[3,6],[4,5],[4,4],[3,3],[0,3]], [[2,3],[4,0]]],
  S: [[[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  T: [[[0,6],[4,6]], [[2,6],[2,0]]],
  U: [[[0,6],[0,1],[1,0],[3,0],[4,1],[4,6]]],
  '#': [[[1,0],[1,6]], [[3,0],[3,6]], [[0,2],[4,2]], [[0,4],[4,4]]],
  '.': [[[2,0],[2.3,0.3]]],
  '-': [[[1,3],[3,3]]],
  '1': [[[2,0],[2,6]], [[1,5],[2,6]], [[0,0],[4,0]]],
  '4': [[[3,0],[3,6],[0,2],[4,2]]],
  '5': [[[4,6],[0,6],[0,3],[3,3],[4,2],[4,1],[3,0],[1,0],[0,1]]],
  '7': [[[0,6],[4,6],[1,0]]],
  '9': [[[0,0],[3,0],[4,1],[4,5],[3,6],[1,6],[0,5],[0,4],[1,3],[4,3]]],
  '?': [[[0,5],[1,6],[3,6],[4,5],[4,4],[2,3],[2,2]], [[2,0],[2,1]]],
  ' ': [],
};

function drawText(text, x, y, s = 1) {
  for (const ch of text) {
    const g = GLYPHS[ch] || GLYPHS[' '];
    for (const poly of g) {
      for (let i = 0; i < poly.length - 1; i++) {
        line(x + poly[i][0] * s, y + poly[i][1] * s,
             x + poly[i + 1][0] * s, y + poly[i + 1][1] * s);
      }
    }
    x += 6 * s;
  }
}

function textWidth(text, s = 1) { return text.length * 6 * s - 2 * s; }
function centerText(text, cx, y, s = 1) { drawText(text, cx - textWidth(text, s) / 2, y, s); }

// ---- the logbook page ------------------------------------------------------
rect(-58, -78, 58, 84, 1);
line(-58, 68, 58, 68);                       // header rule
line(-42.5, -78, -42.5, 84);                 // margin, double rule
line(-44.5, -78, -44.5, 84);

// faint ruling, above and below the specimen
for (const y of [61, 54, 47, -30, -37, -44]) dash(-40, y, 55, y, 3.2, 2.6);

drawText('RELAY #70 - PANEL F', -53, 71, 0.85);
drawText('9-45', 38, 71, 0.85);

// the date stamp
rect(18, -77, 56, -69, 1);
centerText('15 SEP 1947', 37, -74.6, 0.6);

// tape corners holding the page in the log
for (const s of [-1, 1]) {
  poly([[s * 72, 70], [s * 50, 92]], false);
  poly([[s * 64, 62], [s * 42, 84]], false);
  line(s * 72, 70, s * 64, 62);
  line(s * 50, 92, s * 42, 84);
  line(s * 66, 72, s * 60, 78);              // tape crinkle
}

// ---- the specimen -----------------------------------------------------------
// forewing and hindwing, one side at a time; the left hindwing has history
function forewing(s) {
  poly([[4 * s, 12], [18 * s, 18.5], [40 * s, 20]], false);      // costa
  poly([[40 * s, 20], [37 * s, 11], [34 * s, 2]], false);        // outer margin
  poly([[34 * s, 2], [30 * s, -1], [26 * s, -4]], false);        // tornus
  poly([[26 * s, -4], [16 * s, -4.5], [5 * s, -2]], false);      // trailing edge
  poly([[5 * s, -2], [4 * s, 4], [4 * s, 12]], false);           // base
  // fringe
  for (let i = 0; i < 5; i++) {
    const f = i / 4;
    const x = 40 * s - 6 * s * f * f, y = 20 - 18 * f;
    line(x, y, x + s * 1.4, y - 0.7);
  }
  // venation, fanning from the discal point
  for (const [tx, ty] of [[39, 18.6], [36.5, 10], [33.5, 1.5], [26, -3.4], [12, -1.5]]) {
    poly([[13 * s, 8], [10 * s, 9], [(4 + (tx - 4) * 0.35) * s, (12 + (ty - 12) * 0.35)], [tx * s, ty]], false);
  }
  poly([[13 * s, 8], [8 * s, 9.5], [5.5 * s, 10.5]], false);     // basal vein
  // the spots a moth is known by
  arc(12 * s, 9, 1.7, 0, 360, 12);                                // orbicular
  arc(18.5 * s, 6, 2.6, -70, 215, 14);                            // reniform
  line(9 * s, 4, 10.5 * s, 6.5);                                  // claviform
  if (s > 0) {
    // one vein stops in the middle of nowhere
    poly([[13, 8], [18, 4.5], [23.5, 1.5]], false);
    drawText('?', 25.5, 0.5, 0.55);
  }
}

function hindwing(s) {
  if (s > 0) {
    poly([[4, -4], [14, -7], [26, -8.5]], false);
    poly([[26, -8.5], [23, -14], [18, -22]], false);
    poly([[18, -22], [12, -20.5], [8, -16.5], [5, -14]], false);
    poly([[5, -14], [4, -9], [4, -4]], false);
    for (const [tx, ty] of [[24.5, -9], [21, -15], [12, -19.5]]) {
      poly([[8, -8], [(4 + (tx - 4) * 0.4), (-4 + (ty + 4) * 0.4)], [tx, ty]], false);
    }
  } else {
    poly([[4, -4], [-14, -7], [-26, -8.5]], false);
    poly([[-26, -8.5], [-23, -14], [-18, -22]], false);
    // the bitten trailing edge
    poly([[-18, -22], [-14.5, -20], [-15.5, -17.8], [-11.5, -16.4], [-8, -16.5], [-5, -14]], false);
    poly([[-5, -14], [-4, -9], [4, -4]], false);
    for (const [tx, ty] of [[-24.5, -9], [-20, -18]]) {
      poly([[8, -8], [(4 + (tx - 4) * 0.4), (-4 + (ty + 4) * 0.4)], [tx, ty]], false);
    }
  }
}

forewing(1); forewing(-1);
hindwing(1); hindwing(-1);

// thorax: fuzzy, hatched
arc(0, 8, 5, -90, 90, 14, 1, 1.9);
for (let i = -1; i <= 1; i++) line(i * 2.2, 1.5 + Math.abs(i), i * 2.2, 14 - Math.abs(i) * 1.5);
for (let i = 0; i < 9; i++) {                  // fur ticks along the edge
  const a = Math.PI * (0.15 + 0.7 * i / 8);
  const x = Math.cos(a) * 5, y = 8 + Math.sin(a) * 9.5;
  line(x, y, x * 1.22, 8 + (y - 8) * 1.22);
}

// abdomen: tapering, segmented
poly([[-3.2, -2], [-2.2, -11], [-1.6, -20]], false);
poly([[3.2, -2], [2.2, -11], [1.6, -20]], false);
for (let i = 0; i < 4; i++) {
  const y = -2 - i * 4.5, w = 3.1 - i * 0.5;
  arc(0, y + 2.2, w, 180, 360, 10, 1, 0.55);
}
line(-1.1, -20, -0.9, -23.5);                  // terminal tuft
line(1.1, -20, 0.9, -23.5);
line(0, -20.5, 0, -23);

// antennae: combed
for (const s of [-1, 1]) {
  poly([[1.5 * s, 15], [5 * s, 20], [9 * s, 24.5], [14 * s, 28]], false);
  for (let i = 0; i < 6; i++) {
    const f = i / 5;
    const x = 1.5 * s + (14 * s - 1.5 * s) * f;
    const y = 15 + 13 * f * f;
    line(x, y, x + s * 0.8, y + 1.4);
  }
}

// the pin, with head
line(0, 17, 0, 54);
arc(0, 56, 2.4, 0, 360, 12, 1, 0.55);

// specimen shadow: dotted, offset down-right
dash(6.5, -0.5, 27.5, -6.5, 0.9, 3.2);
dash(-27.5, -6.5, -6.5, -0.5, 0.9, 3.2);

// ---- the log line -----------------------------------------------------------
centerText('FIRST ACTUAL CASE', 0, -56, 1);
centerText('OF BUG BEING FOUND.', 0, -65, 1);`,
  },
  {
    slug: 'star-polygon',
    title: 'Star polygon',
    inkId: 'ink',
    weight: 1.5,
    code: `


// A five-pointed star, drawn one edge per walk step.
Canvas.setpenopacity(1);

const turtle = new Turtle();
turtle.penup();
turtle.goto(-50, -20);
turtle.pendown();

function walk(i) {
  turtle.forward(100);
  turtle.right(144);
  return i < 4;
}`,
  },
  {
    slug: 'rosette',
    title: 'Rosette',
    inkId: 'blue',
    weight: 1,
    code: `


// Overlapping circles whose radius breathes with the step index.
Canvas.setpenopacity(1);

const turtle = new Turtle();
turtle.penup();
turtle.goto(0, -55);
turtle.pendown();

function walk(i) {
  const radius = 55 + 18 * Math.sin(i * 0.35);
  turtle.penup();
  turtle.goto(0, -radius);
  turtle.pendown();
  turtle.seth(0);
  turtle.circle(radius, 360, 72);
  return i < 23;
}`,
  },
  {
    slug: 'spiral-field',
    title: 'Spiral field',
    inkId: 'rust',
    weight: 1,
    code: `


// A field of small square spirals, one per walk step, on a 5 x 5 grid.
Canvas.setpenopacity(1);

const turtle = new Turtle();

function walk(i) {
  const col = i % 5;
  const row = Math.floor(i / 5);
  const cx = -64 + col * 32;
  const cy = -64 + row * 32;

  turtle.penup();
  turtle.goto(cx - 12, cy - 12);
  turtle.pendown();
  turtle.seth(0);

  const lengths = [2, 4, 6, 8, 10, 8, 6, 4, 2];
  for (const d of lengths) {
    turtle.forward(d);
    turtle.right(90);
  }
  return i < 24;
}`,
  },
];

export function exampleBySlug(slug: string): TortoiseExample | undefined {
  return EXAMPLES.find((e) => e.slug === slug);
}
