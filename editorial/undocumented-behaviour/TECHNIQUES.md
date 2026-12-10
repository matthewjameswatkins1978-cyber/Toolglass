# Undocumented Behaviour — techniques discovered

Notes from developing the six illustration programmes for Lucy's column.
Everything here was learned by rendering, binning the output and looking at
it again (tools: `render.mjs`, `density.mjs`, Inkscape + pixel scans).

## The six plates

| # | Slug | Lane | Device | Segments |
|---|------|------|--------|----------|
| 01 | `the-prompt` | Programming | terminal window, syntax as mark families | 397 |
| 02 | `the-countess` | Portrait | Ada Lovelace, engraved vignette; punched ribbon escapes the oval | 1512 |
| 03 | `syntax-railway` | Language | Wirth railroad diagram; the loop is labelled "SEE FIG. 3" | 917 |
| 04 | `patent-plate` | Machinery | exploded patent plate, hatched chassis, callout balloons | 1018 |
| 05 | `over-the-wire` | Communication | telegraph line; SELL arrives as TELL EVERYTHING | 768 |
| 06 | `the-first-bug` | Wildcard | the 1947 Mark II moth, pinned on its own logbook page | 721 |

All: single ink `ink` on house paper `#eee9dc`, per-example background field.

## Techniques that earned their keep

**1. The frame lies about Y.** The turtletoy package renders +y downward
(verified by rasterising a stem-above-baseline test and pixel-scanning the
PNG). Rather than rewrite every coordinate, one seam flips the frame:
`const _goto = t.goto.bind(t); t.goto = (x, y) => _goto(x, -y);` — provided
*all* ink flows through `goto`. Programmes stay authored y-up, the way
engravers think.

**2. Never trust `t.circle`.** Its centre-left-of-heading convention plus
hidden heading state made domes and corner radii land anywhere. The
replacement is an absolute `arc(cx, cy, R, a0, a1, steps)` helper: heading
independent, explicit subdivision, and it composes into rounded rectangles,
stadiums and ellipses (`sx`/`sy` scaling gives the ellipses for pinheads and
moth segments for free).

**3. Tone without colour = families of marks.** Four mark families carry all
six plates: solid multi-stroke bars (keywords, chassis), outlined shapes
(identifiers, stadiums), dotted/dashed rules (comments, error paths,
shadows), and single ticks (operators, fur, fringe). Assigning one family to
one semantic role gives "syntax highlighting" in a single ink.

**4. Escape the frame, exactly once.** The recurring editorial device: one
element violates its container — the comment escapes the terminal window,
the punched ribbon escapes the vignette oval, the corrupted word escapes the
telegram's accuracy, the derailed token leaves the rails. One escape reads as
wit; two read as mess.

**5. Self-reference is cheap and strong.** The syntax diagram's repetition
loop points at itself ("SEE FIG. 3", with a magnified DETAIL A inset). No
extra geometry beyond one label and one leader line.

**6. Lettering is drawing.** A 5×7 vector stroke font (inlined per programme
so each runs standalone on turtletoy.net) at cap heights of 3–7 units,
centre-aligned via `textWidth`. Titles set slightly larger, captions smaller;
text blocks do double duty as composition anchors top and bottom.

**7. Iterate through a density bin, not the eye alone.** `density.mjs` bins
segment length into an ASCII grid; crops zoom to label size. It caught the
Y-mirror, misplaced arcs, a sparse-array hole in `examples.ts` (blank plate),
and the dead vein in the moth's wing. Segment counts per plate (397–1512)
double as a complexity budget: fine engraving hatching costs ~4× a line
drawing, so spend it only in the focal region.

**8. Deterministic wobble.** `mulberry32` with a fixed seed (see
INTERFACE.md) for fur ticks, dashes and shadow offsets — reproducible
plates, organic edges.

**9. Borrow honest vernaculars.** Patent plates, telegraph forms, logbook
pages and Wirth diagrams each carry their own furniture (borders, stamps,
tape, buffer stops, rail ties). Dressing the subject in a *real* document's
conventions — rather than abstract decoration — is what makes a plate feel
found rather than generated.

## Process

`cd tools && node render.mjs ../programs/NN-name.js ../art/NN-name.svg`,
inspect with `node density.mjs ../art/NN-name.svg 96 [crop]`. To embed into
the site engine: `node embed-examples.mjs`, then
`node scripts/tortoise-prerender.ts <slug>` and
`node scripts/tortoise-verify.ts` (56/56).
