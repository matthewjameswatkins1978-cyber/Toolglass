# The Tortoise — drawing interface contract

Agreed between the engine (TG-TORTOISE-ENGINE-001) and illustration
development (TG-TORTOISE-ART-001). Engine files and artwork files are
owned separately; neither side edits the other's files.

## Ownership

| Owner | Files |
| --- | --- |
| Engine | `lib/tortoise/core.ts`, `collect.ts`, `worker.ts`, `runner.ts`, `components/TortoiseStudio.*`, `app/tortoise/page.tsx`, `scripts/tortoise-*.ts` |
| Illustrations | `lib/tortoise/examples.ts` (programmes), `public/tortoise/*.svg` (generated plates — regenerate, don't hand-edit) |

## Programme shape

Reader/illustration programmes are Turtletoy.net-style JavaScript:

- `Canvas` and `Turtle` are in scope (upstream `turtletoy` package, MIT).
- Top-level code runs once. Define `function walk(i) { ... }` for
  step-by-step drawing; return `false` (falsy) to stop. `i` starts at 0.
- Coordinates: −100…100 on both axes. Heading 0 points along +x;
  `right()` turns clockwise in the package's rendering (y grows downward,
  matching its canvas and our SVG `viewBox="-100 -100 200 200"`).
- Do **not** use the bundled-package style `return (i) => {...}` in
  reader programmes — string programmes use `function walk`.
- Ink and line weight are host choices (see `INKS` / `LINE_WEIGHTS` in
  `core.ts`), never set by the programme. `Canvas.setpenopacity()` is
  accepted for Turtletoy.syntax compatibility but has no effect on SVG
  output (upstream reports geometry only).
- Determinism: output must be reproducible from the source alone.
  Avoid `Math.random()` and dates; derive variation from `i` and
  trigonometry. Same code + same ink/weight ⇒ byte-identical SVG.

## Limits (enforced, `LIMITS` in `core.ts`)

- Code ≤ 32,000 characters; walk steps ≤ 100,000; segments ≤ 250,000;
  wall clock ≤ 10 s (host terminates the worker).
- Hitting a limit keeps the partial drawing and says so in the status line.

## Isolation

Programmes run only in a dedicated Web Worker. No DOM, cookies or web
storage are reachable. During a run, `fetch`, `XMLHttpRequest`,
`WebSocket`, `EventSource`, `Worker` and `importScripts` are replaced
with throwing stubs. This is containment for a magazine page, not a
hardened security sandbox — treat all programme text as untrusted.

## Adding an illustration

1. Add an entry to `EXAMPLES` in `examples.ts` (slug, title, inkId,
   weight, code). Ink ids: `ink`, `blue`, `grey`, `rust`.
2. Run `node scripts/tortoise-prerender.ts <slug>` to generate
   `public/tortoise/<slug>.svg`.
3. Run `node scripts/tortoise-verify.ts` — it checks the programme
   collects cleanly within limits and that the plate matches.
4. Plates appear on `/tortoise` automatically (the page lists EXAMPLES).

Keep plates light: `circle(radius, 360, steps)` takes an explicit step
count — the upstream default produces ~70k segments for a full circle.
Aim for a few thousand segments per plate.
