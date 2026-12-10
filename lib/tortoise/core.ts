// The Tortoise — pure drawing core.
//
// This module has no browser or Node dependencies: it turns the flat
// segment list produced by a Turtletoy run into editorial SVG, and holds
// the inks, weights and safety limits shared by the page, the worker and
// the prerender/verify scripts. Keep the syntax erasable (no enums,
// namespaces or parameter properties) so Node >= 22.13 can import this
// file directly for the offline scripts.

export type Segment = readonly [number, number, number, number];

/** Flat segment buffer: [x1, y1, x2, y2, x1, y1, ...] in turtle world
 *  coordinates (-100..100 on both axes, upstream Turtletoy convention). */
export type SegmentBuffer = Float32Array;

export interface Ink {
  id: string;
  name: string;
  /** Flat colour only — The Tortoise uses no gradients or textures. */
  hex: string;
}

/** Magazine-derived ink set (app/globals.css: --ink, --blue, muted grey)
 *  plus one warm editorial accent. Ink is chosen on the host; upstream
 *  Turtletoy drawing callbacks carry no per-line colour. */
export const INKS: readonly Ink[] = [
  { id: 'ink', name: "Printer's ink", hex: '#151715' },
  { id: 'blue', name: 'Toolglass blue', hex: '#244de8' },
  { id: 'grey', name: 'Pencil grey', hex: '#555a53' },
  { id: 'rust', name: 'Rust', hex: '#a83c0e' },
];

export const LINE_WEIGHTS: readonly number[] = [0.5, 1, 1.5, 2.5, 4];

export const DEFAULT_INK = INKS[0];
export const DEFAULT_WEIGHT = 1.5;

/** Hard limits for reader-written programs. The worker enforces code
 *  size, walk steps and segment count; the host additionally enforces a
 *  wall-clock timeout and terminates the worker. */
export const LIMITS = {
  maxCodeChars: 32_000,
  maxSteps: 100_000,
  maxSegments: 250_000,
  timeoutMs: 10_000,
} as const;

export interface SvgOptions {
  ink?: Ink;
  weight?: number;
  /** Paper-coloured background rectangle (editorial plates). */
  background?: boolean;
  title?: string;
  /** Standalone document size for exported files. */
  size?: number;
}

const EPS = 1e-6;

function fmt(n: number): string {
  const s = n.toFixed(3).replace(/\.?0+$/, '');
  return s === '-0' ? '0' : s;
}

/** Merge consecutive segments whose endpoints meet into polyline runs.
 *  Each run is a flat point list [x0, y0, x1, y1, ...]. Zero-length
 *  segments (e.g. `goto` to the current point with the pen down) are
 *  dropped. Used for both static SVG output and animated reveal. */
export function segmentRuns(segments: SegmentBuffer): Float32Array[] {
  const runs: number[][] = [];
  let penX = 0;
  let penY = 0;
  let started = false;
  for (let i = 0; i + 3 < segments.length; i += 4) {
    const x1 = segments[i];
    const y1 = segments[i + 1];
    const x2 = segments[i + 2];
    const y2 = segments[i + 3];
    if (Math.abs(x2 - x1) <= EPS && Math.abs(y2 - y1) <= EPS) continue;
    if (!started || Math.abs(x1 - penX) > EPS || Math.abs(y1 - penY) > EPS) {
      runs.push([x1, y1, x2, y2]);
    } else {
      runs[runs.length - 1].push(x2, y2);
    }
    started = true;
    penX = x2;
    penY = y2;
  }
  return runs.map((r) => Float32Array.from(r));
}

/** One SVG path `d` string per run. */
export function runsToPathDs(runs: readonly Float32Array[]): string[] {
  return runs.map((run) => {
    let d = `M${fmt(run[0])} ${fmt(run[1])}`;
    for (let i = 2; i + 1 < run.length; i += 2) {
      d += `L${fmt(run[i])} ${fmt(run[i + 1])}`;
    }
    return d;
  });
}

/** Merge consecutive segments whose endpoints meet into polyline runs,
 *  returned as a single SVG path `d` string. */
export function segmentsToPathD(segments: SegmentBuffer): string {
  return runsToPathDs(segmentRuns(segments)).join('');
}

/** Build a complete, deterministic SVG document from collected segments.
 *  Same code + same ink/weight always yields byte-identical output:
 *  numbers are rounded to 3 decimals and segment order is preserved. */
export function segmentsToSvg(segments: SegmentBuffer, opts: SvgOptions = {}): string {
  const ink = opts.ink ?? DEFAULT_INK;
  const weight = opts.weight ?? DEFAULT_WEIGHT;
  const size = opts.size ?? 1200;
  const d = segmentsToPathD(segments);
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" width="${size}" height="${size}" role="img">`,
  ];
  if (opts.title) parts.push(`<title>${escapeXml(opts.title)}</title>`);
  if (opts.background) parts.push('<rect x="-100" y="-100" width="200" height="200" fill="#f7f7f2"/>');
  if (d) {
    parts.push(
      `<path d="${d}" fill="none" stroke="${ink.hex}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round"/>`,
    );
  }
  parts.push('</svg>');
  return parts.join('');
}

function escapeXml(s: string): string {
  return s.replace(/[<>&"']/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '"': return '&quot;';
      default: return '&apos;';
    }
  });
}
