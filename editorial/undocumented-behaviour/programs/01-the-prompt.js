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
})();
