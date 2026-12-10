// The Tortoise — example programs.
//
// OWNERSHIP: illustration development (TG-TORTOISE-ART-001, GLM Flash)
// owns this file and the static plates generated from it. The engine
// (TG-TORTOISE-ENGINE-001) owns core.ts, collect.ts, frame.ts,
// frame-glue.ts, runner.ts and the studio component. Agreed interface:
//
//   - Programs are Turtletoy.net-style JavaScript: `Canvas` and
//     `Turtle` are in scope; define `function walk(i) { ... }` to draw
//     iteratively — return false when finished. Plain top-level code
//     draws once. (The bundled-package style `return (i) => {...}`
//     does not apply to reader programs.)
//   - Coordinates run -100..100 on both axes. Ink colour and line
//     weight are chosen by the reader/host, never by the program.
//   - Limits: 32,000 characters, 100,000 walk steps, 250,000 segments,
//     10 seconds wall clock (see core.ts LIMITS).
//   - No DOM, storage or network: programmes run in an opaque-origin
//     sandboxed frame under a restrictive CSP; fetch/XHR/WebSocket throw.
//   - Determinism: avoid Math.random (output must be reproducible);
//     vary shape with i and trigonometry instead.
//   - Each entry needs a unique slug (the prerendered plate file is
//     public/tortoise/<slug>.svg) and a short title.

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
    slug: 'star-polygon',
    title: 'Star polygon',
    inkId: 'ink',
    weight: 1.5,
    code: `// A five-pointed star, drawn one edge per walk step.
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
    code: `// Overlapping circles whose radius breathes with the step index.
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
    code: `// A field of small square spirals, one per walk step, on a 5 x 5 grid.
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
