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
line(-46, -63, 46, -63);
