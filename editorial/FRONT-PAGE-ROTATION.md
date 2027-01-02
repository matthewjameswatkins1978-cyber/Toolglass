# Front-page rotation ledger

**Owner: Pip · 2 January 2027 · weekly maximum for rotating editorial content.**

Matthew's rule: each rotating item should change within seven days, preferably sooner, except explicitly permanent components or a deliberately seasonal masthead illustration. A title moving to another front-page slot does **not** reset its continuous exposure. Rotate older pieces back after an absence, never delete their canonical articles. A slot must not be refilled with an unverified or weak find just to satisfy a quota; report a missed deadline and prepare a better replacement promptly.

This is the editorial desk's index of **what is displayed**, not the article publication log. At each morning/evening edition and scheduled weekly check, compare the actual public homepage with this ledger after deployment; record the first verified date for every new item, preserve dates for unchanged items, and close rows with explicit replacement dates. Build-dated dynamic shelves are reconciled with `content/front-page-edition.ts`. Keep this file updated in the same editorial PR where practical, then verify actual deployment. No separate scheduled slot is needed. Age is calendar days in UTC, with review due after seven days. `~` = reconstructed from selection source and commit history, not a historical live-page receipt; `≤` = earliest defensible lower bound on continuous exposure, not a precise introduction time. The previous live homepage was verified over HTTPS on 2 Jan before the morning release. This table is the 2 Jan candidate, to be reconciled against the deployed site.

| Front-page slot | Current item | Present since | Age at 2 Jan | Rotate by / status |
|---|---|---|---:|---|
| Seasonal art | The Unfinished Machine | 1 Jan | 1 | Seasonal, not weekly |
| Class A cover | When the Playground Becomes the Workplace | 1 Jan | 1 | 8 Jan |
| Class A lead 1 | Nobody’s Keeping Time (previously cover) | ~28 Dec | 5 | 4 Jan |
| Class A lead 2 (A−, third main feature) | The Anvil | ~1 Jan | 1 | 8 Jan |
| Software Finds 1 | OoOpsie — The Work the Processor Throws Away | 2 Jan | 0 | Daily shelf |
| Software Finds 2 | IFMapper — A map for a room made of words | 2 Jan | 0 | Daily shelf |
| Software Finds 3 | Ossuary — A filing cabinet that remembers what you used to think | 2 Jan | 0 | Daily shelf |
| Three of the Best 1 | Got Papers? | 1 Jan | 1 | 8 Jan |
| Three of the Best 2 | The Secret Life of Machines | 1 Jan | 1 | 8 Jan |
| Three of the Best 3 | The Computer Arts Society | 1 Jan | 1 | 8 Jan |
| Class B card 1 | A Name on Tape, Less One Accent | 2 Jan | 0 | 9 Jan |
| Class B card 2 | The Painting That Boots | 2 Jan | 0 | 9 Jan |
| Class B card 3 | Club 27: Straight Lines | 1 Jan | 1 | 8 Jan |
| Editors' card 4 | Judy Malloy and the Novel With No Front Door | 1 Jan | 1 | Daily rotation |
| Editors' card 5 | When the Tool Becomes the Teacher | 1 Jan | 1 | Daily rotation |
| Editors' card 6 | When AI Work Needs a Place to Live | 1 Jan | 1 | Daily rotation |
| Editors' card 7 | Please Stop Making AI Sound So Fucking Uncool | 2 Jan | 0 | Daily rotation |
| Editors' card 8 | The Prize Is the Cheapest Part of a Hackathon | 2 Jan | 0 | Daily rotation |
| Editors' card 9 | The Thinking Surface | 2 Jan | 0 | Daily rotation |
| Comic | Everybody Loves Resolve #003: Human in the Loop | 31 Dec | 2 | 7 Jan |
| From the Archive | Cynthia Solomon and the Computer That Wasn't the Lesson | ~1 Jan | 1 | 8 Jan |
| Ctrl + Alt + Despise | No. 002: Neil Postman, Informing Ourselves to Death | 1 Jan | 1 | 8 Jan |
| Radar 1 | Sova — Four languages. One musical clock. (archive 26 Oct) | 1 Jan | 1 | 8 Jan |
| Radar 2 | Archprint (archive 10 Sep) | 1 Jan | 1 | 8 Jan |
| Radar 3 | pad.local (archive 3 Sep) | 1 Jan | 1 | 8 Jan |
| Radar archive | gPTY (archive 13 Sep) | 1 Jan | 1 | 8 Jan |
| Field Notebook | TermAI — TermAI looked interesting. Windows disagreed. | 2 Jan | 0 | Daily rotation |
| Readers' Workbench 1 | PairPack | 29 Dec | 4 | 5 Jan |
| Readers' Workbench 2 | Opticalz | 29 Dec (Workbench established) | 4 | 5 Jan |
| Readers' Workbench 3 | Bitpont Practice Server | 29 Dec (Workbench established) | 4 | 5 Jan |
| The Overlooked | tracelet | ~1 Jan | 1 | 8 Jan |
| Under 500★ 1 | OpenTrailPaper, 304★ at check | 1 Jan | 1 | 8 Jan |
| Under 500★ 2 | Patternflow, 392★ at check | 1 Jan | 1 | 8 Jan |
| Under 500★ 3 | ChronDB, 100★ at check | 1 Jan | 1 | 8 Jan |
| Oddware | No. 003: A calculator with a crank | 1 Jan | 1 | 8 Jan |

## Deliberately permanent / special cadence

Masthead/wordmark, tagline, nav, issue strapline, footer, Readers' Corner/invitations/Discord, Toolglass Lab evidence policy, Press Counter (live build updates counts and edition date; not editorial rotation). Seasonal art is a standing seasonal commission, not a weekly cover story. A future regular named contributor's column is intentionally paced to that contributor (Mark Tarver: roughly monthly, not launched or placed until first accepted manuscript). Section headings stay; their actual contents rotate. Christmas audio and countdown were temporary and have expired.

## Evidence and upcoming work

- Three of the Best PR #185, Pages run 53134124864; live on 1 January. Seasonal cover and Club 27 verified live; comic #183 introduced 31 December.
- Daily article and Find placement reconstructed from `content/front-page-edition.ts` at dated snapshots, with known release dates #162, #167, #174–#185. Earlier day-end builds were not archived; if a date is uncertain, report it as estimated rather than resetting the clock to today.
- Ctrl + Alt + Despise #001 originated PR #130, 19 December (13 days displayed); old quotation and source remain in Git history. #002 replaces it with the 1990 lecture as verified at https://web.williams.edu/HistSci/curriculum/101/informing.html.
- #112 (17 December) introduced the currently displayed Under 500 and Oddware selections. Radar most recent update #142 on 21 December; static archive link and older cards need replacement. #171 and #174 establish the current Workbench picks. Current top 3 Workbench is not automatically rotated; select an independent varied trio from existing qualified notes by their due date rather than waiting for new submissions.
- 1 Jan evening rotation: remove Oxford Image Compare, Clavicula Turing, Tacit and Atlas from Radar slots; replace with Sova, Archprint, pad.local and gPTY (all marked archived and dated, direct source links rechecked). Replace Glyphbooth, ImWeb, Kurvengefahr with OpenTrailPaper, Patternflow and ChronDB (public GitHub star snapshots and README checks, not runtime tests); remove prior Oddware clock from the front page in favour of the Curta II browser experiment (7 + 7 = 14, observed). The Playground becomes the Class A cover; Nobody’s Keeping Time moves to the first secondary lead with its original exposure date. The Painting That Boots remains a reserve. Preserve all canonical pages. The Ghost in the Drum Machine due 2 Jan; Workbench due 5 Jan. No remaining overdue rows in the candidate; derived daily picks verified at both desktop and phone sizes. Keep Friday trio and Archive cadence.

## Reserved Ctrl + Alt + Despise ideas

- Kevin KAL Kallaugher's *An AI Apology* (17 Dec 2026): he corrected a mistaken assumption that human writer Hank Kennedy was a bot; he had encountered an AI-generated account criticising AI cartoons which itself had an AI cartoon. Fair joke is the irony, not the honest correction. Original correction https://kaltoons.substack.com/p/an-ai-apology; independent contemporaneous report https://www.dailycartoonist.com/index.php/2026/11/22/ai-discusses-baltimore-suns-ai-cartoons/; actual AI-illustrated Noah Wire story https://tomorrowspublisher.today/news/baltimore-sun-s-ai-cartoons-sharpen-the-fight-over-authorship-and-accountability-955ce38c8209/index.html (AI-generated illustration disclosed). Hold for later; check freshness, attribution and original text before publication. No allegations of plagiarism beyond attributed claims.

- 1 Jan late edition: Matthew explicitly selected The Anvil as the third principal feature (second A−), following Playground and Nobody’s Keeping Time. Promote with original SIMON art, displace The Ghost in the Drum Machine (no longer on front; canonical article remains), replace only the vacated lower card with When AI Work Needs a Place to Live, and preserve Anvil’s original exposure date. The third-slot override ends at the 8 Jan edition or earlier by editorial decision; ordinary ranking need not dictate a direct desk decision.

- 2 Jan morning: The Painting That Boots (Class B) enters the body. Main feature and both A− leads remain exactly as requested. Date-driven independent Finds, Field Notebook and fallback cards change; preserve continuous dates of moved Club 27, Shape, Judy Malloy, Teacher and AI Work. The Room That Painted Back and January 1 fallback cards leave the homepage without deletion. The first Workbench refresh remains due 5 Jan.

- 2 Jan evening: A Name on Tape, Less One Accent and OoOpsie added; main three unchanged. Painting and Club 27 move without resetting exposure, Shape and Sprang leave the front page (canonical routes remain). The third independent Find this week is OoOpsie.
