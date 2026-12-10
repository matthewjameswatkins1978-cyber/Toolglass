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
line(-46.5, -81, -46.5 + S2, -81);
