// Machine Marginalia — the complete Toolglass house palette.
//
// Every colour below is taken from an existing source in this
// repository; no colour is invented here. Two sources, both canonical:
//
// 1. The live design system — app/globals.css custom properties and
//    the colours in active editorial use across the stylesheet.
// 2. The approved art-direction plate palette from
//    editorial/approved/2026-10-26/EDITORIAL-AND-ART-DIRECTION.md
//    ("Palette from previous local Toolglass SVG"), used by the
//    Undocumented Behaviour plates.
//
// Generator output is verified against the union of these sources
// (scripts/marginalia-verify.mjs extracts hex values from both files
// and checks every fill/stroke in generated plates).

/** Site design tokens (app/globals.css :root + editorial chrome). */
export const PALETTE = {
  paper: '#f7f7f2', // --paper
  ink: '#151715', // --ink
  blue: '#244de8', // --blue
  line: '#c3c5bd', // --line
  selection: '#d7e1ff', // ::selection background
  editorialBg: '#ebe9e1', // .editorial-art background
  mutedDark: '#555a53', // secondary text / figure captions
  muted: '#5d625b', // figcaption secondary
  mutedSoft: '#64685f', // section-title numerals
  softBlue: '#8b9eef', // lead-art rules on blue
  frontierBg: '#edf0ff', // .frontier background
} as const;

/** Approved plate palette (art direction, 2026-10-26). */
export const PLATE_PALETTE = {
  housePaper: '#eee9dc',
  plateInk: '#202522',
  cobalt: '#1748a0',
  midBlue: '#6683b7',
  lime: '#c4ef32',
} as const;

/** Accent already in active stylesheet use (diagrams/charts). */
export const ACCENT_RUST = '#a43b2f';

export type PaletteColour = (typeof PALETTE)[keyof typeof PALETTE];

/** Colours a generated plate may use, most-used first. */
export const PLATE_COLOURS: readonly string[] = [
  PALETTE.paper,
  PALETTE.ink,
  PALETTE.blue,
  PALETTE.line,
  PALETTE.editorialBg,
  PALETTE.mutedDark,
  PALETTE.muted,
  PALETTE.mutedSoft,
  PALETTE.softBlue,
  PALETTE.selection,
  PLATE_PALETTE.housePaper,
  PLATE_PALETTE.plateInk,
  PLATE_PALETTE.cobalt,
  PLATE_PALETTE.midBlue,
  PLATE_PALETTE.lime,
  ACCENT_RUST,
];
