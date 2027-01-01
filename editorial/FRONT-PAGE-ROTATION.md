# Front-page rotation ledger

**Owner: Pip · 1 January 2027 · weekly maximum for rotating editorial content.**

Matthew's rule: each rotating item should change within seven days, preferably sooner, except explicitly permanent components or a deliberately seasonal masthead illustration. A title moving to another front-page slot does **not** reset its continuous exposure. Rotate older pieces back after an absence, never delete their canonical articles. A slot must not be refilled with an unverified or weak find just to satisfy a quota; report a missed deadline and prepare a better replacement promptly.

This is the editorial desk's index of **what is displayed**, not the article publication log. At each morning/evening edition and scheduled weekly check, compare the actual public homepage with this ledger after deployment; record the first verified date for every new item, preserve dates for unchanged items, and close rows with explicit replacement dates. Build-dated dynamic shelves are reconciled with `content/front-page-edition.ts`. Keep this file updated in the same editorial PR where practical, then verify actual deployment. No separate scheduled slot is needed. Age is calendar days in UTC, with review due after seven days. `~` = reconstructed from selection source and commit history, not a historical live-page receipt; `≤` = earliest defensible lower bound on continuous exposure, not a precise introduction time. The current live homepage was fetched directly over HTTPS on 1 Jan at 16:51; the new Postman box is this edition's planned replacement and must be verified live after deploy.

| Front-page slot | Current item | Present since | Age at 1 Jan | Rotate by / status |
|---|---|---|---:|---|
| Seasonal art | The Unfinished Machine | 1 Jan | 0 | Seasonal, not weekly |
| Class A cover | Nobody’s Keeping Time | ~28 Dec | 4 | 4 Jan |
| Class A lead | The Ghost in the Drum Machine (previously cover) | ~26 Dec | 6 | 2 Jan — next |
| Class A editors' lead | The Anvil | ~1 Jan | 0 | 8 Jan |
| Software Finds 1 | pdfimages — The picture is still inside the PDF | ~1 Jan | 0 | Daily shelf |
| Software Finds 2 | Difftastic — The one number that changed | ~1 Jan | 0 | Daily shelf |
| Software Finds 3 | pdfposter — A poster bigger than your printer | ~31 Dec (Field Notebook then Find) | 1 | Daily shelf |
| Three of the Best 1 | Got Papers? | 1 Jan | 0 | 8 Jan |
| Three of the Best 2 | The Secret Life of Machines | 1 Jan | 0 | 8 Jan |
| Three of the Best 3 | The Computer Arts Society | 1 Jan | 0 | 8 Jan |
| Class B card 1 | Club 27: Straight Lines | 1 Jan | 0 | 8 Jan |
| Class B card 2 | The Shape That Wasn't Drawn | ~31 Dec | 1 | 7 Jan |
| Class B card 3 | The Room That Painted Back | ~31 Dec (actual publication; dated 30 Dec) | 1 | 7 Jan |
| Editors' card 4 | When AI Work Needs a Place to Live | ~1 Jan | 0 | Daily rotation |
| Editors' card 5 | Please Stop Making AI Sound So Fucking Uncool | ~1 Jan | 0 | Daily rotation |
| Editors' card 6 | The Prize Is the Cheapest Part of a Hackathon | ~1 Jan | 0 | Daily rotation |
| Editors' card 7 | The Thinking Surface | ~1 Jan | 0 | Daily rotation |
| Editors' card 8 | The Bat Needs a Collar | ~31 Dec | 1 | Daily rotation |
| Editors' card 9 | Free as in Labour | ~31 Dec | 1 | Daily rotation |
| Comic | Everybody Loves Resolve #003: Human in the Loop | 31 Dec | 1 | 7 Jan |
| From the Archive | Cynthia Solomon and the Computer That Wasn't the Lesson | ~1 Jan | 0 | 8 Jan |
| Ctrl + Alt + Despise | No. 002: Neil Postman, Informing Ourselves to Death | 1 Jan (this release) | 0 | 8 Jan |
| Radar 1 | Oxford Image Compare — Spot the difference in Puccini’s score | ~21 Dec | 11 | **OVERDUE** |
| Radar 2 | Clavicula Turing — A program that draws its own map | ≤21 Dec | ≥11 | **OVERDUE** |
| Radar 3 | Tacit — Two faces of one program | ≤21 Dec | ≥11 | **OVERDUE** |
| Radar archive | Atlas — what if done had to be proved? | ≤21 Dec | ≥11 | **OVERDUE** |
| Field Notebook | Kurvengefahr — The pen is going to draw that | ~31 Dec (Find then Notebook) | 1 | Daily rotation |
| Readers' Workbench 1 | PairPack | 29 Dec | 3 | 5 Jan |
| Readers' Workbench 2 | Opticalz | 29 Dec (Workbench established) | 3 | 5 Jan |
| Readers' Workbench 3 | Bitpont Practice Server | 29 Dec (Workbench established) | 3 | 5 Jan |
| The Overlooked | tracelet | ~1 Jan | 0 | 8 Jan |
| Under 500★ 1 | Glyphbooth, 8 stars at last check | ~17 Dec | 15 | **OVERDUE**; verify new counts and sources |
| Under 500★ 2 | ImWeb, 15 stars at last check | ~17 Dec | 15 | **OVERDUE**; verify new counts and sources |
| Under 500★ 3 | Kurvengefahr, 24 stars at last check | ~17 Dec | 15 | **OVERDUE**; also duplicates Field Notebook |
| Oddware | No. 002: A clock made out of noise | ~17 Dec | 15 | **OVERDUE**; replace with checked experiment |

## Deliberately permanent / special cadence

Masthead/wordmark, tagline, nav, issue strapline, footer, Readers' Corner/invitations/Discord, Toolglass Lab evidence policy, Press Counter (live build updates counts and edition date; not editorial rotation). Seasonal art is a standing seasonal commission, not a weekly cover story. A future regular named contributor's column is intentionally paced to that contributor (Mark Tarver: roughly monthly, not launched or placed until first accepted manuscript). Section headings stay; their actual contents rotate. Christmas audio and countdown were temporary and have expired.

## Evidence and upcoming work

- Three of the Best PR #185, Pages run 53134124864; live on 1 January. Seasonal cover and Club 27 verified live; comic #183 introduced 31 December.
- Daily article and Find placement reconstructed from `content/front-page-edition.ts` at dated snapshots, with known release dates #162, #167, #174–#185. Earlier day-end builds were not archived; if a date is uncertain, report it as estimated rather than resetting the clock to today.
- Ctrl + Alt + Despise #001 originated PR #130, 19 December (13 days displayed); old quotation and source remain in Git history. #002 replaces it with the 1990 lecture as verified at https://web.williams.edu/HistSci/curriculum/101/informing.html.
- #112 (17 December) introduced the currently displayed Under 500 and Oddware selections. Radar most recent update #142 on 21 December; static archive link and older cards need replacement. #171 and #174 establish the current Workbench picks. Current top 3 Workbench is not automatically rotated; select an independent varied trio from existing qualified notes by their due date rather than waiting for new submissions.
- Backlog: refresh Under 500, Oddware and Radar/Atlas first; review cover/lead tomorrow; then Workbench. Do not relabel old Radar material as fresh news: date and mark archive selections. Keep Friday trio and Archive cadence.

## Reserved Ctrl + Alt + Despise ideas

- Kevin KAL Kallaugher's *An AI Apology* (17 Dec 2026): he corrected a mistaken assumption that human writer Hank Kennedy was a bot; he had encountered an AI-generated account criticising AI cartoons which itself had an AI cartoon. Fair joke is the irony, not the honest correction. Original correction https://kaltoons.substack.com/p/an-ai-apology; independent contemporaneous report https://www.dailycartoonist.com/index.php/2026/11/22/ai-discusses-baltimore-suns-ai-cartoons/; actual AI-illustrated Noah Wire story https://tomorrowspublisher.today/news/baltimore-sun-s-ai-cartoons-sharpen-the-fight-over-authorship-and-accountability-955ce38c8209/index.html (AI-generated illustration disclosed). Hold for later; check freshness, attribution and original text before publication. No allegations of plagiarism beyond attributed claims.
