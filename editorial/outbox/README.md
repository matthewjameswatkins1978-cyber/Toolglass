# The Toolglass Outbox

A shared finishing desk for Matthew, Lucy and Pip. This is for substantially written pieces that need final editorial work, artwork, layout, fact-checking or other production touches before publication.

## How to use it

Use the [Toolglass story rule](../ARTICLE-STORY-STANDARD.md) for the final read on articles and features.

- Put one Markdown file per piece here, with a title, slug, byline, complete draft, sources and a short finishing note. Link supporting assets if available.
- Use a short handoff header: `Status: READY FOR FINISHING`, `Owner: unclaimed`, and `Remaining: ...`. No elaborate tickets or mandatory templates.
- Pip checks this directory at the beginning of each editorial production session, picks a suitable unclaimed piece, records `Owner: Pip` and `Status: FINISHING` in a commit, then completes it. If a competing claim appears, reconcile before continuing.
- Prefer nearly finished work over commissioning new material. Keep the writer's voice and the magazine's house style. Verify factual claims and sources; never invent interviews, tests or evidence. Use Toolglass's existing illustration tools where suitable, and add alt text and asset credits where needed.
- A piece in the outbox is not automatically approved or published. Use existing editorial approval and publishing authority (including Pip's delegated authority where applicable), move finished copy into `editorial/approved/`, update `editorial/EDITORIAL-QUEUE.md` and integrate through the usual site verification workflow. Remove the outbox copy once the approved version and destination are recorded. Git history preserves the draft.
- If blocked, leave a short note explaining what is missing and release the claim so other work can proceed. Do not silently discard a piece.

The inbox remains for raw leads and early drafts; the outbox is for finishing; approved is for publication-ready copy. No new CMS, scheduler, or service is needed.

**Public repository:** drafts in this directory are visible on GitHub, even if not on the magazine website. Do not put confidential interviews, embargoed copy, personal information or unpublished sensitive source material here.

Editorial temperament: technology-positive, curious, culturally appreciative, politically nonpartisan, creative and irreverent. Computing, AI, multimedia, art and music all belong here. Satire is welcome; punch up where possible and avoid gratuitous cruelty.

*Take ideas seriously. Take ourselves considerably less so.*
