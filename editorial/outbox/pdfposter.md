# A poster bigger than your printer

Status: READY FOR FINISHING
Owner: Editorial Press
Slug: pdfposter
Evidence: PREVIEW / NOT TESTED
Remaining: Run the digital tiling test below, capture one informative picture if useful, integrate using current main catalogue format, inspect rendered desktop and phone candidate and complete publication checklist. No physical printing claim.

Hartmut Goebel's pdfposter has a pleasingly narrow job: turn one PDF page into a poster that an ordinary printer can manage, one sheet at a time.

Give it a target poster size and it works out how to scale the original and distribute it across sheets. Alternatively, specify the enlargement yourself and let it calculate the number of pages. The interesting detail is that the output pages share the scaled page's data stream rather than each carrying a separate copy of the whole drawing.

That makes it a useful candidate for a community noticeboard, a rehearsal-room chart or a drawing that has outgrown the office printer. It isn't a page-layout application, and a PDF that looks right on screen does not establish that a printer will preserve its dimensions.

**What we'd try:** Take a Toolglass-owned vector plate with a measured reference line, tile it from A4 to A2, then inspect the output page count, boundaries and scale. Print at actual size rather than fit-to-page if a physical test is later authorised. Check the seams and the printer's unprintable margins separately. Until then, even a successful digital test says nothing about the assembled paper poster.

**Facts:** pdfposter 0.9.1 (released 3 August 2025), Python 3.8–3.13 documented, GPL-3.0-or-later. Command-line utility; Windows and GNU/Linux installation documented. No successful installation or runtime test performed by the desk.

Sources checked 19 December 2026:
- [Project documentation](https://pdfposter.readthedocs.io/en/stable/)
- [Usage and scaling options](https://pdfposter.readthedocs.io/en/stable/Usage.html)
- [Release and licence metadata](https://pypi.org/project/pdfposter/)


## Finishing evidence — 20 December 2026

Primary documentation rechecked. The default input boundary is TrimBox (ArtBox optional), and the target-size mode may rotate and scale automatically. This matters for PDFs with bleed or differing page boxes. For a controlled digital fixture use a single synthetic A4 page with a 100 mm reference line and four labelled quadrants. Run `pdfposter -m A4 -p 2x2A4 fixture.pdf tiled.pdf` and inspect four A4 page boxes, reconstructed quadrant order and a nominal 200 mm reference line (allow rounding of media dimensions). Record actual output, not predicted results. A separate A2 target may differ slightly because nominal ISO dimensions are rounded. Do not infer physical margins or printer scale from the PDF.

Attempted isolated installation of pinned 0.9.1 on Python 3.13; package resolver returned “No matching distribution found” in this environment. No runtime result or screenshot. Keep preview label; next action is a supported local installation or publish as source-only preview after rendered candidate checks. Afternoon candidate only; no early release.

## Pip finishing — 28 December 2026

Qualified digital test: official v0.9.1 PyPI wheel SHA-256 690e50739f9dd6415ec927415d87ee8d2e96abcedc892a75bd3f7db44ff5b27a; isolated venv, Python 3.13, pypdf 6.21.4. Four A4 pages (595 x 842 pt), column-first NW SW NE SE, transform scale 1.99907404, nominal 100 mm line 199.91 mm. Actual Poppler render four tiles assembled in evidence plate. No printer test. Reconciled from PR #129 against current main without importing its stale arrays.
