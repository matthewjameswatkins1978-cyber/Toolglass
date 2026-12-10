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
line(-72, -81.2, 72, -81.2);
