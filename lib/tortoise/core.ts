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
  /** Optional per-segment style stream (2 floats per segment:
   *  [inkIndex, weight]; inkIndex -1 and weight 0 mean "host default").
   *  Produced only when a programme uses the setInk/setWeight extension. */
  styles?: SegmentBuffer | null;
  /** Background rectangle for editorial plates: true = magazine paper
   *  (#f7f7f2); a string is used verbatim as the fill (e.g. house paper). */
  background?: boolean | string;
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
  const paths = buildPaths(segments, opts.styles ?? null, ink, weight);
  const parts: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -100 200 200" width="${size}" height="${size}" role="img">`,
  ];
  if (opts.title) parts.push(`<title>${escapeXml(opts.title)}</title>`);
  const bgFill =
    opts.background === true ? '#f7f7f2' : typeof opts.background === 'string' ? opts.background : null;
  if (bgFill) parts.push(`<rect x="-100" y="-100" width="200" height="200" fill="${bgFill}"/>`);
  for (const p of paths) {
    parts.push(
      `<path d="${p.d}" fill="none" stroke="${p.ink.hex}" stroke-width="${p.weight}" stroke-linecap="round" stroke-linejoin="round"/>`,
    );
  }
  parts.push('</svg>');
  return parts.join('');
}

export interface StyledRun {
  points: Float32Array;
  inkIndex: number;
  weight: number;
}

/** Like segmentRuns, but also breaks runs where the per-segment style
 *  (inkIndex, weight) changes. Without a style stream this is exactly
 *  segmentRuns with default style markers. */
export function styledRuns(
  segments: SegmentBuffer,
  styles: SegmentBuffer | null | undefined,
): StyledRun[] {
  const runs: StyledRun[] = [];
  const runArrays: (number[] | null)[] = [];
  let penX = 0;
  let penY = 0;
  let started = false;
  let curInk = -1;
  let curWeight = 0;
  for (let i = 0, s = 0; i + 3 < segments.length; i += 4, s += 2) {
    const x1 = segments[i];
    const y1 = segments[i + 1];
    const x2 = segments[i + 2];
    const y2 = segments[i + 3];
    if (Math.abs(x2 - x1) <= EPS && Math.abs(y2 - y1) <= EPS) continue;
    const inkIndex = styles ? styles[s] : -1;
    const weight = styles ? styles[s + 1] : 0;
    const styleChanged = started && (inkIndex !== curInk || weight !== curWeight);
    if (!started || styleChanged || Math.abs(x1 - penX) > EPS || Math.abs(y1 - penY) > EPS) {
      runs.push({ points: Float32Array.from([x1, y1, x2, y2]), inkIndex, weight });
      runArrays.push(null);
    } else {
      // Accumulate in a plain array (amortised O(1) push); converting a
      // growing Float32Array per segment would be O(n^2) on long runs.
      let arr = runArrays[runArrays.length - 1];
      if (!arr) {
        arr = Array.from(runs[runs.length - 1].points);
        runArrays[runArrays.length - 1] = arr;
      }
      arr.push(x2, y2);
    }
    started = true;
    curInk = inkIndex;
    curWeight = weight;
    penX = x2;
    penY = y2;
  }
  for (let i = 0; i < runs.length; i++) {
    const arr = runArrays[i];
    if (arr) runs[i].points = Float32Array.from(arr);
  }
  return runs;
}

export interface BuiltPath {
  d: string;
  ink: Ink;
  weight: number;
}

/** Build SVG paths from segments, resolving per-segment styles against
 *  the host defaults. Consecutive runs with the same resolved style are
 *  merged into one path. With no style stream this yields exactly the
 *  historic single-path output. */
export function buildPaths(
  segments: SegmentBuffer,
  styles: SegmentBuffer | null | undefined,
  defaultInk: Ink,
  defaultWeight: number,
): BuiltPath[] {
  const paths: BuiltPath[] = [];
  for (const run of styledRuns(segments, styles)) {
    const ink = run.inkIndex >= 0 && run.inkIndex < INKS.length ? INKS[run.inkIndex] : defaultInk;
    const weight = run.weight > 0 ? run.weight : defaultWeight;
    const d = runsToPathDs([run.points])[0];
    const last = paths[paths.length - 1];
    if (last && last.ink === ink && last.weight === weight) {
      last.d += d;
    } else {
      paths.push({ d, ink, weight });
    }
  }
  return paths;
}

/** Public-release gate (ENGINE-002): in a public build only immutable
 *  trusted preset programmes may run. A programme is trusted iff it is
 *  byte-identical to a preset code string shipped in EXAMPLES. */
export function isTrustedPresetCode(code: string, presetCodes: readonly string[]): boolean {
  return presetCodes.includes(code);
}

export function inkById(id: string): Ink | undefined {
  return INKS.find((i) => i.id === id);
}

export type BufferValidation =
  | { ok: true; segments: SegmentBuffer; styles: SegmentBuffer | null }
  | { ok: false; error: string };

/** Host-side validation of a drawing result buffer (review delta #2).
 *  Rejects misaligned buffers, over-budget segment counts, mismatched
 *  style streams and any non-finite or out-of-range values. This is the
 *  only path by which frame/worker output enters the page. */
export function validateSegmentBuffers(
  rawSegments: unknown,
  rawStyles: unknown,
  maxSegments: number,
): BufferValidation {
  if (!(rawSegments instanceof ArrayBuffer)) {
    return { ok: false, error: 'Result segments are not an ArrayBuffer.' };
  }
  if (rawSegments.byteLength % 16 !== 0) {
    return { ok: false, error: 'Result segments buffer is misaligned (expected 4 floats per segment).' };
  }
  const count = rawSegments.byteLength / 16;
  if (count > maxSegments) {
    return { ok: false, error: `Result has ${count} segments, over the ${maxSegments} budget.` };
  }
  const segments = new Float32Array(rawSegments);
  for (let i = 0; i < segments.length; i++) {
    if (!Number.isFinite(segments[i])) {
      return { ok: false, error: `Result segment data contains a non-finite coordinate at index ${i}.` };
    }
  }
  let styles: SegmentBuffer | null = null;
  if (rawStyles !== null && rawStyles !== undefined) {
    if (!(rawStyles instanceof ArrayBuffer)) {
      return { ok: false, error: 'Result styles are not an ArrayBuffer.' };
    }
    if (rawStyles.byteLength !== count * 8) {
      return { ok: false, error: 'Result styles buffer does not match the segment count.' };
    }
    styles = new Float32Array(rawStyles);
    for (let i = 0; i < count; i++) {
      const inkIndex = styles[i * 2];
      const weight = styles[i * 2 + 1];
      if (!Number.isFinite(inkIndex) || !Number.isInteger(inkIndex) || inkIndex < -1 || inkIndex >= INKS.length) {
        return { ok: false, error: `Result styles contain an invalid ink index at segment ${i}.` };
      }
      if (!Number.isFinite(weight) || weight < 0 || weight > 10) {
        return { ok: false, error: `Result styles contain an invalid line weight at segment ${i}.` };
      }
    }
  }
  return { ok: true, segments, styles };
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
