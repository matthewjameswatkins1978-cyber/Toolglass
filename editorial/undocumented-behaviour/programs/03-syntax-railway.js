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
centerText('EVERYTHING ELSE IS UNDOCUMENTED.', 0, -68, 0.85);
