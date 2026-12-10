# The Tortoise — drawing interface contract

Agreed between the engine (TG-TORTOISE-ENGINE-001) and illustration
development (TG-TORTOISE-ART-001). Engine files and artwork files are
owned separately; neither side edits the other's files.

## Ownership

| Owner | Files |
| --- | --- |
| Engine | `lib/tortoise/core.ts`, `collect.ts`, `frame.ts`, `frame-glue.ts`, `runner.ts`, `components/TortoiseStudio.*`, `app/tortoise/page.tsx`, `scripts/tortoise-*.ts` |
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
- Ink and line weight default to the reader's host choices (see `INKS` /
  `LINE_WEIGHTS` in `core.ts`). `Canvas.setpenopacity()` is accepted for
  turtletoy.net compatibility but has no effect on SVG output (upstream
  reports geometry only).
- **Optional Tortoise extension — multiple inks/weights in one drawing:**
  programmes may call `setInk(id)` (one of `ink`, `blue`, `grey`, `rust`,
  or a numeric index) and `setWeight(w)` (0.1-10); subsequent segments
  carry that style, and the SVG groups them into per-style paths.
  Unknown inks and out-of-range weights are programme errors. This is
  additive: programmes that never call the helpers behave exactly as
  before (single host ink), and collected output stays byte-identical.
  Note these helpers are Tortoise-only — such programmes will not run
  unchanged on turtletoy.net.
- Determinism: output must be reproducible from the source alone.
  Avoid `Math.random()` and dates; derive variation from `i` and
  trigonometry. Same code + same ink/weight ⇒ byte-identical SVG.

## Limits (enforced, `LIMITS` in `core.ts`)

- Code ≤ 32,000 characters; walk steps ≤ 100,000; segments ≤ 250,000;
  wall clock ≤ 10 s (host destroys the frame).
- Hitting a limit keeps the partial drawing and says so in the status
  line. Step-limit exhaustion is detected by the walk wrapper and
  reported as such (it was previously silent upstream behaviour).

## Isolation

Programmes run only inside a disposable sandboxed iframe with an
opaque origin and a restrictive CSP (`default-src 'none'`,
`connect-src 'none'`, no external scripts/imports, no workers). The
frame therefore has no access to the host page, DOM, cookies,
`localStorage`, IndexedDB or CacheStorage, and cannot load dynamic
imports. As a second layer, `fetch`, `XMLHttpRequest`, `WebSocket`,
`EventSource`, `Worker` and `importScripts` are replaced with throwing
stubs during a run. The host validates every result (token, type,
buffer alignment, segment budget, finiteness) before display and
destroys the frame after each run. Treat all programme text as
untrusted; this is magazine-grade isolation, not a formal sandbox proof.

## Release gating (ENGINE-002 — Lucy re-review at c2643416)

- **Public builds execute only immutable trusted presets.** The runner
  rejects any programme that is not byte-identical to a shipped
  `EXAMPLES` entry (`isTrustedPresetCode` in core.ts) — enforced in
  `runner.ts`, not just the UI; the studio editor is read-only in
  public mode and Run always sends the selected preset code.
- **Experimental editable execution** is local-development only:
  build/dev with `NEXT_PUBLIC_TORTOISE_ALLOW_EDITABLE=1` (e.g. in
  `.env.local`). That relaxes the allowlist; the sandbox frame, CSP,
  validation and limits are unchanged.
- **Send-once:** the frame run message (programme + token) posts
  exactly once, on first frame load. A second load means the frame
  document navigated (sandboxed frames may navigate themselves; CSP
  `connect-src` does not constrain navigation) — the host then fails
  the run and destroys the frame instead of reposting anything. The
  frame CSP also carries `navigate-to 'none'` where supported.
- **Preemption honesty:** the 10 s timeout destroys the frame, but
  that is not a guaranteed preemption boundary for synchronous JS in
  a shared renderer process. That residual risk is why arbitrary
  code stays gated to local experimental builds; public execution
  is presets-only regardless of timeout behaviour.

## Adding an illustration

1. Add an entry to `EXAMPLES` in `examples.ts` (slug, title, inkId, optional `background` plate fill — defaults to magazine paper `#f7f7f2`; house plates set `#eee9dc`),
   weight, code). Ink ids: `ink`, `blue`, `grey`, `rust`.
2. Run `node scripts/tortoise-prerender.ts <slug>` to generate
   `public/tortoise/<slug>.svg`.
3. Run `node scripts/tortoise-verify.ts` — it checks the programme
   collects cleanly within limits and that the plate matches.
4. Plates appear on `/tortoise` automatically (the page lists EXAMPLES).

Keep plates light: `circle(radius, 360, steps)` takes an explicit step
count — the upstream default produces ~70k segments for a full circle.
Aim for a few thousand segments per plate.

## Recommended patterns (from TG-TORTOISE-ART-001, GLM Flash)

House treatment for the current compositions is single-ink `ink` on
paper; the `setInk`/`setWeight` extension exists but is unused there.

**Deterministic PRNG** (mulberry32, fixed seed per composition —
same seed must always produce the same drawing):

```js
let seed = 0x5eed1234;               // per-composition constant
function rnd() {                     // mulberry32
  seed |= 0; seed = seed + 0x6D2B79F5 | 0;
  let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
}
function rrange(a, b) { return a + (b - a) * rnd(); }
```

**Partial arcs without `t.circle`** — `t.circle`'s centre is
left-of-heading and its heading state makes domes/corner arcs land
wrong. Compute absolute points instead (angles in degrees, authored
y-up: 0° = +x, 90° = +y). Pass explicit steps; upstream defaults
balloon plate size (~30% in GLM's first plates):

```js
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
```

**Y-up authoring seam** — the package frame is y-DOWN (verified by
rasterising a stem-above-baseline test and pixel-scanning the PNG).
Programmes authored y-up flip at one seam right after turtle creation:

```js
const _goto = t.goto.bind(t);
t.goto = (x, y) => _goto(x, -y);
```

All ink must flow through `goto` for this to be complete —
`forward`/`circle` otherwise compute in the package frame directly —
which is why GLM eliminated every `t.circle` in favour of `arc()`.
