# Software Finds

Put each new Find in its own `<slug>.json` using the existing `Review` shape in
`../reviews.ts`. Do not edit the legacy array to add a new Find. The filename
must match its stable lowercase kebab-case slug; it must not duplicate any older
entry, including the weekly scouts. No import or other catalogue edit is needed.

Use a real `reviewedDate` such as `15 December 2026`, a clear public
`evidenceStatus`, `evidenceBoundary` and a primary source. A desk-only entry
must state plainly that it wasn't tested. The new files appear newest first
(with a slug tie-break for the same day), followed by the original collection in
its original order. The existing weekly scouts keep their historical index
placement and discovery exclusion. Build with `npm run build` to check the
catalogue and generate the same discovery metadata consumed by publishing.

Own a slug in its one editorial PR. Before opening or merging one, check `main`
and open PRs for the slug; after an intervening update, reconcile with current
`main` and rerun the validation. Never publish another copy of an existing Find.
