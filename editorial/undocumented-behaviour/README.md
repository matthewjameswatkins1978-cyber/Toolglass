# Undocumented Behaviour

Six editorial illustration programmes for Lucy's programming column, drawn
as executable Turtletoy-style code and prerendered by the Tortoise engine.

## What is here

- `programs/` — the six standalone programmes (run on turtletoy.net as-is;
  single ink, authored y-up, deterministic)
- `art/` — plates rendered by the local pipeline, plus `contact-sheet.svg`
  (all six, for editorial review)
- `tools/` — the working toolkit (see below)
- `../lib/tortoise/examples.ts` — all six embedded as Tortoise engine
  examples, plates prerendered to `public/tortoise/<slug>.svg`

| Slug | Lane | Title |
|------|------|-------|
| `the-prompt` | Programming | The Prompt |
| `the-countess` | Portrait | The Countess, Engraved |
| `syntax-railway` | Language | The Syntax Railway |
| `patent-plate` | Machinery | Patent Plate No. 7 |
| `over-the-wire` | Communication | Over the Wire |
| `the-first-bug` | Wildcard | The First Bug |

## Reproduction

From the repository root (`node_modules` installed via `npm install`):

```sh
# 1. embed the programmes into lib/tortoise/examples.ts
node editorial/undocumented-behaviour/tools/embed-examples.mjs

# 2. prerender every plate (or one slug each)
node scripts/tortoise-prerender.ts the-prompt the-countess syntax-railway \
     patent-plate over-the-wire the-first-bug

# 3. verify (56 checks: limits, determinism, plate parity, seeds)
node scripts/tortoise-verify.ts

# 4. contact sheet for editorial review
node editorial/undocumented-behaviour/tools/contact-sheet.mjs
```

Standalone local render of one programme (bypasses the engine):

```sh
cd editorial/undocumented-behaviour/tools
node render.mjs ../programs/01-the-prompt.js ../art/01-the-prompt.svg
node density.mjs ../art/01-the-prompt.svg 96          # ASCII inspection
node density.mjs ../art/01-the-prompt.svg 120 "x0,y0,x1,y1"   # y-down crop
```

PNG for the eye: `inkscape ../art/01-the-prompt.svg -o out.png -w 900`.

Techniques discovered while drawing these: see `TECHNIQUES.md`.
