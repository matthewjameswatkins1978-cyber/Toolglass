# Switchboard enrolment findings — TG-TORTOISE-ART-001 (2026-12-10)

Status: enrolment deferred by Lucy until Toolglass ships. No Switchboard claim
was made; the work item is executed under Studio mission job-20261210-fcd38a03.

Findings (preserved so nobody re-investigates):

1. `D:\Projects\Toolglass\.pi\switchboard.json` is shared by every session with
   that cwd; it names endpoint `pi-tortoise-engine-001` (Ember's identity).
   This session briefly used a unique endpoint `pi-tortoise-art-001` via that
   file and reverted byte-exactly (Threadmoth plan hashes
   `7c53eae4…` ↔ `479d799d…`) on Lucy's instruction not to touch shared config.
2. Per-session enrolment exists in the plug (SWB-ENROL-001 / PI-AUTO-ENROL-001,
   `autoEnrol` in `src/config.mjs`) but is disabled by default and requires a
   machine-level enroller token at `C:\Users\Matmus\.pi\switchboard\enroller.token`,
   which does not exist. The client never writes that file.
3. Shared-fallback tokens were deliberately disabled on 2026-12-06
   (`token.shared-fallback-disabled-20261206`). Borrowing another endpoint's
   credential is forbidden; `SWITCHBOARD_TOKEN` is ignored for project-scoped
   endpoints anyway (`tokenMode: "file-only"` isolation in `loadConfig`).
4. `swb_login` for `pi-tortoise-art-001` reports `credential-missing`; the next
   supported action is owner/enroller-issued credentials or enabled session
   enrolment — a human-owned dependency.
