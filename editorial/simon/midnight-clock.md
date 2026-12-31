# Midnight clock (31 December 2026)
A temporary clock engraved inside the second O of the Toolglass masthead. UK
midnight means 2027-01-01 00:00 UTC, and the countdown disappears automatically
at that instant, including a tab left open. No animation or audio at midnight.
The thick cobalt hand represents the 24-hour countdown, the dark short hand
minutes, and the rust hand seconds. The little exact readout is derived from
the browser clock, not a network clock.

The actual dial ticks and 1,560 hand endpoints come from the checked
`midnight-clock.simon` program evaluated using Simon development commit
`305f89e590c55fdb74b470fc1209c6412f0f0496`. Baby Graphics generates the
engine-turned guilloche and exports the transparent vector dial; the
browser selects the checked endpoints and displays the time. No new
interpreter, storage, tracking, or remote requests beyond the static art.
The existing qualified Greyhound player is unchanged.

To regenerate, build that exact Simon checkout and run
`node scripts/midnight-clock.mjs /path/to/simon` from Toolglass.
