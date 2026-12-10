# Toolglass

**Machines, minds and other curiosities.**

[Read Toolglass](https://matthewjameswatkins1978-cyber.github.io/Toolglass/) · [Follow by RSS](https://matthewjameswatkins1978-cyber.github.io/Toolglass/feed.xml) · [Submit a lead](https://matthewjameswatkins1978-cyber.github.io/Toolglass/submit/) · [How the magazine works](https://matthewjameswatkins1978-cyber.github.io/Toolglass/about/)

Toolglass is an independent magazine about how computing works, the people who shaped it and the unusual software worth finding. Features, profiles, histories, perspectives and experiments run alongside Software Finds. A find is an interesting lead, not a requirement to review or test it. Existing reviews retain their evidence and URLs.

Toolglass publishes when a piece is ready, not on a schedule.

## What's in the pipeline

Toolglass keeps a rolling backlog: the Radar discovery stream and the editorial queue in `editorial/EDITORIAL-QUEUE.md`. Leads are parked there without a publishing commitment, and only approved copy gets integrated. Pieces publish when they're ready; new material currently lands on Mondays.

## Introducing Toolglass

Toolglass went live with HTTPS on 10 December 2026, and from that day it's been introduced to the wider software community:

- Facebook — [HOMELAB](https://facebook.com/groups/1313155490909790/permalink/1507551888136815/) and [Linux](https://facebook.com/groups/linuxcppsecrets/permalink/5005154759728369/) (both published); three more groups need a join first
- Threads and Instagram as @matmus_
- Reddit — [r/linux](https://www.reddit.com/r/linux/comments/1yhd00e/toolglass_an_independent_magazine_about_small/) and [r/SideProject](https://www.reddit.com/r/SideProject/comments/1yhd0c8/i_built_a_small_independent_magazine_about/) as u/YouHadTooMuchToThink
- Hacker News and r/opensource drafts prepared, not yet posted

## Credits

Toolglass is written by Matthew Watkins with Lucy (ChatGPT). The launch publicity of 10 December 2026 — the Facebook, Threads, Instagram and Reddit posts — was prepared and published by Muse, Matthew's personal agent.

## Run the site locally

```sh
npm ci
npm run dev
```

Use the local URL printed by the development server. For verification, run `npm run lint`, `npx tsc --noEmit` and `npm run build`.

## Toolglass Radar

`/radar/` is the faster discovery stream beside the main magazine. Entries live independently in `content/radar/*.json`, retain their source links, and show one of four evidence labels: `SPOTTED`, `DESK REVIEW`, `HANDS-ON`, or `PROMOTED`. Radar never appears as an ordinary review. The homepage carries only a restrained pulse module.

Run `npm run radar:validate` to check entries and `npm run radar:dry-run` for an offline fixture report. Radar is now manual-dispatch only; its former daily schedule has been retired so the weekly workflow is the sole scheduled editorial pulse. The manual Radar workflow does not fetch, install, or publish remote software.

## Toolglass Weekly

`.github/workflows/toolglass-weekly.yml` runs Mondays at 10:17 Europe/London. The repository variable `TOOLGLASS_WEEKLY_ENABLED=false` disables scheduled runs; manual dry runs remain available. `workflow_dispatch` defaults to a complete local dry run, with an optional HTTPS candidate URL. Dry runs do not create issues, publish, merge, deploy, or broadcast.

The intake job uses `GITHUB_TOKEN` with `issues:read`; `issues:write` remains isolated to the separate nudge job. Model-backed editorial triage uses the repository secret `OPENAI_API_KEY` only in the intake step that calls OpenAI. It defaults to `gpt-6-luna`; set the repository variable `TOOLGLASS_WEEKLY_MODEL` to override it. Pull requests from other branches keep the deterministic fallback and do not receive model access; the trusted `codex/toolglass-weekly` PR may run the bounded model dry-run. Scheduled and manually dispatched runs may use the model when the secret is available. Intake considers at most 20 candidates and sends at most three unique candidates in one Responses API request per attempt, with a 1,200 output-token limit and at most one short transient retry; the receipt records attempted request count. Strict structured output is validated before inclusion in the receipt. Missing credentials, disabled model runs, API failures, and invalid output retain fallback D. The receipt records model/status/safe token usage and always states `publication_state: NO_PUBLICATION`. Scheduled runs create or update one issue for the London calendar week; no article is drafted or published. Run locally with `npm run weekly:dry-run`; deterministic checks run with `npm run weekly:test`.

The fallback never merges or publishes. Any future model-backed publication path must add separate inspection, deterministic validation, content-only change enforcement, and staged rollout evidence before it can receive publication authority.
## Editing

`content/reviews.ts` owns the typed editorial records. `app/reviews/[slug]/page.tsx` is the shared article template. Each record includes replacement boundaries, facts, sources and a proposed test. Change evidence status only with matching recorded evidence; inspected and tested records include their bounded evidence notes and receipts.

`app/page.tsx` holds the curated front page. The cover can bring an older piece back without redating it or republishing it in the feed. `app/about/page.tsx` explains methodology. Shared typography, responsive layouts and navigation live in `app/globals.css` and `app/layout.tsx`.

## Editorial workflow

The [Toolglass repository](https://github.com/matthewjameswatkins1978-cyber/Toolglass) remains the source. Keep editorial production file-based:

1. Collect leads or drafts in `editorial/inbox/`. Radar and Scout may find leads without any obligation to use them.
2. In `editorial/EDITORIAL-QUEUE.md`, park what is not ready; Lucy marks accepted copy in `editorial/approved/`. Choose the template that fits the piece. Testing is optional for Finds, not implied by source inspection.
3. Integrate only approved copy, verify routes, evidence and sources, and publish through the existing reviewed PR and Pages workflow. A front-page reshuffle is not a new publication or a reason to resend a campaign.

`distribution/` contains the lightweight Toolglass Broadcast layer. The site build generates `sitemap.xml`, `robots.txt`, `feed.xml` and article-specific share cards from the typed review records. `npm run broadcast:build` prepares a campaign manifest and manual outreach drafts; `npm run broadcast:verify` checks evidence labels, canonical URLs and channel-length limits; `npm run broadcast:run -- --mode dry-run` prints the campaign without contacting an external service. The GitHub Actions workflow is manual-dispatch only and defaults to dry-run. Publishing lanes are gated by named repository secrets and write non-secret receipts for idempotency.

The editorial files and website content are separate on purpose. Do not migrate the whole site to Markdown or build a CMS just to connect them. Evidence labels remain claims about work actually done: AI may expand evidence, but it may not invent it.

## Local development

Install with `npm ci`, run `npm run dev`, validate with `npm run lint`, `npx tsc --noEmit` and `npm run build`. The Sites starter uses Vinext and React; content has no database or external service dependency. Fonts are loaded from Google Fonts with system fallbacks.

## Scope

No comments, user accounts, scouting jobs, automated lab or GARY integration. Future services can consume the content model without changing article URLs. Synced project sources are outside this checkout and remain read-only.

Metadata checked 5 September 2026 against the linked upstream repositories and GitHub release API. Unknown latest versions are labelled explicitly. Discovery star snapshots are historical, not live counters.

## Toolglass Scout — Agents for Humans build

The `scout/` directory is the separate hackathon build behind the public
`Toolglass Scout` project. It does not change the magazine or Radar runtime.

Toolglass Scout is a bounded Professional Agent for small technical publications:
discovery input goes through Strands Agents stages for verification/evidence,
deduplication/history, editorial-fit judgement and draft preparation. Only
survivors reach a human decision surface (`APPROVE`, `REJECT`, `INVESTIGATE`, or
`HOLD`); the agent never auto-publishes.

Run the credential-free, deterministic end-to-end demo from the repository root:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -e scout
python -m toolglass_scout --demo
python -m pytest -q scout/tests
```

The demo uses a real Strands Agents loop with a deterministic offline provider so
judges can reproduce it without credentials. `SCOUT_MODEL=bedrock` is the optional
Amazon Bedrock path when AWS credentials and model access are available. This
checkout does not claim a deployed AgentCore worker: `scout/docs/architecture.png`
labels that as the target deployment boundary, while the checked-in demo uses local
JSON for provenance and history.

The architecture diagram and short demo deck are in `scout/docs/` and `scout/demo/`.
The Scout build is covered by the MIT license in the repository root; the existing
magazine/site remains a separate content-driven surface.

## Validation notes

Production static export succeeds for the homepage, index, methodology, all eleven articles and a 404 page. The review catalogue includes three evidence-backed reviews and eight scouting notes. Authored `app` and `content` files pass TypeScript; the unmodified starter component catalogue still has repository-wide Oxlint errors. Responsive CSS is implemented; browser visual and interaction checks are part of the release verification workflow.

The unmodified starter component catalogue has repository-wide lint warnings/errors. The starter dependency audit also reports vulnerabilities (including server/build dependencies). No component from that catalogue is used in this publication. GitHub Pages packages only the prepared `dist/pages` static artifact, excluding the Worker and build tools. Review/update dependency warnings before introducing a server runtime or exposing a development server.
