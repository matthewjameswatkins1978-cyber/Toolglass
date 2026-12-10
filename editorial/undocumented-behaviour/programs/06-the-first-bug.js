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
centerText('OF BUG BEING FOUND.', 0, -65, 1);
