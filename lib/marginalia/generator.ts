// Machine Marginalia — computed plate generator.
//
// Pure functions only: article statistics in, staged SVG out. No DOM,
// no network, no inference. Randomness is mulberry32 seeded from the
// article slug (plus a regenerate offset), so a plate is reproducible
// and every variation keeps its relationship to the source text.
//
// Each family emits elements in its own logical construction order
// (contours top-to-bottom, signal trace left-to-right, textile
// row-by-row, rosette rings outward, quadtree breadth-first, cascade
// columns left-to-right). The builder stamps animation delays from
// that order so the plate visibly constructs itself in 0.8–2 s; the
// component stylesheet (ComputedPlate.module.css) performs the native
// CSS animation and honours prefers-reduced-motion. Element counts
// are bounded by construction (caps below) — generation is O(n) in
// the sampled statistics and costs single-digit milliseconds.

import { PALETTE, PLATE_PALETTE, ACCENT_RUST } from './palette';
import type { ArticleStats } from './stats';

export const PLATE_WIDTH = 480;
export const PLATE_HEIGHT = 600;
const MAX_ELEMENTS = 650;

export const FAMILY_NAMES = [
  'contours',
  'signal',
  'type-textile',
  'rosette',
  'quadtree',
  'cascade',
] as const;
export type FamilyName = (typeof FAMILY_NAMES)[number];

type ElKind = 'stroke' | 'fill';
interface El {
  markup: string;
  kind: ElKind;
  /** Optional animation duration override (ms). */
  dur?: number;
}

export interface PlateResult {
  svg: string;
  family: FamilyName;
  seed: number;
  elementCount: number;
}

/** FNV-1a hash — stable across runs and machines. */
export function hashString(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32 PRNG (pattern via TG-TORTOISE-ART-001). */
export function mulberry32(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function fmt(n: number): string {
  const s = n.toFixed(2).replace(/\.?0+$/, '');
  return s === '-0' ? '0' : s;
}

class Builder {
  els: El[] = [];
  rnd: () => number;
  constructor(rnd: () => number) {
    this.rnd = rnd;
  }

  stroke(d: string, colour: string, width: number, dur?: number) {
    this.els.push({
      kind: 'stroke',
      dur,
      markup: `<path d="${d}" pathLength="1" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`,
    });
  }

  fillRect(x: number, y: number, w: number, h: number, colour: string, opacity = 1) {
    this.els.push({
      kind: 'fill',
      markup: `<rect x="${fmt(x)}" y="${fmt(y)}" width="${fmt(w)}" height="${fmt(h)}" fill="${colour}"${opacity < 1 ? ` fill-opacity="${opacity}"` : ''}/>`,
    });
  }

  text(x: number, y: number, ch: string, size: number, colour: string) {
    this.els.push({
      kind: 'fill',
      markup: `<text x="${fmt(x)}" y="${fmt(y)}" font-family="'IBM Plex Mono', monospace" font-size="${fmt(size)}" fill="${colour}" text-anchor="middle">${ch}</text>`,
    });
  }

  /** Polyline path through points. */
  poly(points: readonly (readonly [number, number])[]) {
    return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${fmt(p[0])} ${fmt(p[1])}`).join('');
  }

  rectPath(x: number, y: number, w: number, h: number) {
    return `M${fmt(x)} ${fmt(y)}H${fmt(x + w)}V${fmt(y + h)}H${fmt(x)}Z`;
  }

  jitter(amount: number) {
    return (this.rnd() - 0.5) * 2 * amount;
  }
}

function median(xs: readonly number[]): number {
  if (!xs.length) return 0;
  const sorted = [...xs].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

function mean(xs: readonly number[]): number {
  return xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0;
}

function stddev(xs: readonly number[]): number {
  if (xs.length < 2) return 0;
  const m = mean(xs);
  return Math.sqrt(mean(xs.map((x) => (x - m) * (x - m))));
}

// ---------------------------------------------------------------- families

function contours(b: Builder, stats: ArticleStats) {
  const paras = stats.paragraphs.slice(0, 40);
  const med = median(paras.map((p) => p.chars));
  const x0 = 30;
  const x1 = PLATE_WIDTH - 30;
  const y0 = 84;
  const y1 = PLATE_HEIGHT - 64;
  const stepY = paras.length > 1 ? (y1 - y0) / (paras.length - 1) : 0;
  paras.forEach((para, i) => {
    const yBase = y0 + i * stepY;
    const avg = mean(para.sentences) || 1;
    const spread = Math.min(1, stddev(para.sentences) / avg);
    const amp = 2 + spread * stepY * 0.42;
    const phase = b.jitter(0.5) * Math.PI * 2;
    const pts: [number, number][] = [];
    for (let x = x0; x <= x1; x += 18) {
      const t = (x - x0) / (x1 - x0);
      const y = yBase + Math.sin(t * Math.PI * (2 + para.sentences.length % 5) + phase) * amp + b.jitter(1.2);
      pts.push([x, y]);
    }
    const colour = para.chars > med * 1.25 ? PALETTE.blue : para.chars > med * 0.7 ? PALETTE.ink : PALETTE.mutedDark;
    b.stroke(b.poly(pts), colour, para.sentences.length > 6 ? 1.8 : 1.2);
    for (let q = 0; q < Math.min(2, para.questions); q++) {
      const tx = x0 + b.rnd() * (x1 - x0);
      b.stroke(`M${fmt(tx)} ${fmt(yBase - 7)}V${fmt(yBase + 7)}`, PLATE_PALETTE.cobalt, 2);
    }
  });
}

function signal(b: Builder, stats: ArticleStats) {
  const all = stats.sentenceWordCounts;
  const stride = Math.max(1, Math.ceil(all.length / 300));
  const samples: { words: number; ender: string }[] = [];
  for (let i = 0; i < all.length; i += stride) {
    samples.push({ words: all[i], ender: stats.sentenceEnders[i] ?? '.' });
  }
  const avg = mean(all) || 12;
  const x0 = 30;
  const x1 = PLATE_WIDTH - 30;
  const yMid = PLATE_HEIGHT / 2;
  const pts: [number, number][] = samples.map((s, i) => {
    const x = samples.length > 1 ? x0 + (i / (samples.length - 1)) * (x1 - x0) : x0;
    const dev = Math.max(-170, Math.min(170, (s.words - avg) * 4.2));
    return [x, yMid - dev];
  });
  b.stroke(`M${fmt(x0)} ${fmt(yMid)}H${fmt(x1)}`, PALETTE.line, 1);
  stats.headings.slice(0, 12).forEach((_, i, arr) => {
    const x = x0 + ((i + 1) / (arr.length + 1)) * (x1 - x0);
    b.stroke(`M${fmt(x)} 64V${fmt(PLATE_HEIGHT - 64)}`, PALETTE.line, 0.8);
  });
  if (pts.length > 1) {
    b.stroke(b.poly(pts), PALETTE.ink, 1.7, 1150);
    const echo = pts.map((p) => [p[0], 2 * yMid - p[1]] as [number, number]);
    b.stroke(b.poly(echo), PALETTE.mutedSoft, 0.8);
    let ticks = 0;
    samples.forEach((s, i) => {
      if (ticks >= 90) return;
      if (s.ender !== '?' && s.ender !== '!') return;
      const [x, y] = pts[i];
      const colour = s.ender === '?' ? PALETTE.blue : ACCENT_RUST;
      b.stroke(`M${fmt(x)} ${fmt(y + 8)}V${fmt(y + (y < yMid ? 30 : -30))}`, colour, 2.2);
      ticks++;
    });
  }
}

function typeTextile(b: Builder, stats: ArticleStats) {
  const cols = 9;
  const rows = 13;
  const top = stats.charFreqTop;
  if (!top.length) return;
  const weights = top.map((t) => t.count);
  const totalW = weights.reduce((a, c) => a + c, 0);
  const puncts = Object.entries(stats.punctuation).sort((x, y) => y[1] - x[1]).slice(0, 2).map(([ch]) => ch);
  const colours = [PALETTE.ink, PALETTE.blue, PLATE_PALETTE.cobalt, PALETTE.mutedDark, PALETTE.muted, PALETTE.mutedSoft];
  const cellW = (PLATE_WIDTH - 56) / cols;
  const cellH = (PLATE_HEIGHT - 140) / rows;
  const pick = () => {
    let r = b.rnd() * totalW;
    for (let i = 0; i < top.length; i++) {
      r -= weights[i];
      if (r <= 0) return i;
    }
    return 0;
  };
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const idx = pick();
      const usePunct = puncts.length > 0 && b.rnd() < 0.1;
      const ch = usePunct ? puncts[Math.floor(b.rnd() * puncts.length)] : top[idx].ch;
      const size = usePunct ? 16 : Math.max(12, 27 - idx * 2.4) + b.jitter(1.5);
      const colour = colours[Math.min(idx + (row + col) % 2, colours.length - 1)] ?? PALETTE.ink;
      const x = 28 + col * cellW + cellW / 2;
      const y = 84 + row * cellH + cellH / 2 + size * 0.35;
      b.text(x, y, ch, size, usePunct ? PLATE_PALETTE.cobalt : colour);
    }
  }
}

function rosette(b: Builder, stats: ArticleStats) {
  const cx = PLATE_WIDTH / 2;
  const cy = PLATE_HEIGHT / 2;
  const maxPara = Math.max(1, ...stats.paragraphs.map((p) => p.chars));
  const baseSides = 3 + (stats.headings.length % 7);
  const questions = stats.punctuation['?'] ?? 0;
  let ring = 0;
  for (let R = 44; R <= 212; R += 27, ring++) {
    const sides = baseSides + (ring % 3);
    const pts: [number, number][] = [];
    for (let j = 0; j < sides; j++) {
      const paraIdx = Math.floor((j / sides) * Math.max(1, stats.paragraphs.length));
      const frac = (stats.paragraphs[paraIdx]?.chars ?? med0(stats)) / maxPara;
      const r = R * (0.72 + 0.45 * frac) + b.jitter(2.5);
      const a = (j / sides) * Math.PI * 2 - Math.PI / 2;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    const colour =
      ring % 2 === 0 ? PALETTE.ink : questions > 2 && ring === 3 ? PLATE_PALETTE.cobalt : PALETTE.blue;
    b.stroke(b.poly([...pts, pts[0]]), colour, ring % 2 ? 1.1 : 1.5);
  }
  function med0(s: ArticleStats) {
    return median(s.paragraphs.map((p) => p.chars));
  }
}

function quadtree(b: Builder, stats: ArticleStats) {
  const values = stats.paragraphs.map((p) => p.chars);
  const med = median(values);
  interface Leaf { x: number; y: number; w: number; h: number; depth: number; avg: number }
  const leaves: Leaf[] = [];
  const walk = (x: number, y: number, w: number, h: number, slice: number[], depth: number) => {
    const avg = mean(slice);
    const range = slice.length ? Math.max(...slice) - Math.min(...slice) : 0;
    if (slice.length <= 1 || depth >= 6 || (avg > 0 && range < avg * 0.22)) {
      leaves.push({ x, y, w, h, depth, avg });
      return;
    }
    const horizontal = w >= h;
    let acc = 0;
    let cut = slice.length >> 1;
    for (let i = 0; i < slice.length; i++) {
      acc += slice[i];
      if (acc >= avg * slice.length / 2) { cut = Math.max(1, Math.min(slice.length - 1, i + 1)); break; }
    }
    const leftSlice = slice.slice(0, cut);
    const rightSlice = slice.slice(cut);
    if (horizontal) {
      const w1 = (w * leftSlice.reduce((a, c) => a + c, 0)) / Math.max(1, slice.reduce((a, c) => a + c, 0));
      walk(x, y, w1, h, leftSlice, depth + 1);
      walk(x + w1, y, w - w1, h, rightSlice, depth + 1);
    } else {
      const h1 = (h * leftSlice.reduce((a, c) => a + c, 0)) / Math.max(1, slice.reduce((a, c) => a + c, 0));
      walk(x, y, w, h1, leftSlice, depth + 1);
      walk(x, y + h1, w, h - h1, rightSlice, depth + 1);
    }
  };
  walk(28, 64, PLATE_WIDTH - 56, PLATE_HEIGHT - 128, values.slice(0, 64), 0);
  const ordered = leaves
    .map((leaf, i) => ({ leaf, i }))
    .sort((a, b2) => a.leaf.depth - b2.leaf.depth || a.i - b2.i)
    .map((d) => d.leaf)
    .slice(0, 320);
  for (const leaf of ordered) {
    if (leaf.avg > med * 1.15) {
      b.fillRect(leaf.x, leaf.y, leaf.w, leaf.h, PALETTE.blue, 0.16);
    }
    b.stroke(b.rectPath(leaf.x, leaf.y, leaf.w, leaf.h), PALETTE.ink, 1);
  }
}

function cascade(b: Builder, stats: ArticleStats) {
  const paras = stats.paragraphs.slice(0, 36);
  const total = paras.reduce((a, p) => a + p.chars, 0) || 1;
  const x0 = 30;
  const availW = PLATE_WIDTH - 60;
  const y0 = 70;
  const y1 = PLATE_HEIGHT - 70;
  const maxChars = Math.max(1, ...paras.map((p) => p.chars));
  let x = x0;
  paras.forEach((para, i) => {
    const w = Math.max(4, (para.chars / total) * availW);
    const drift = ((para.sentences.length % 7) - 3) * 1.6;
    const colour = para.chars === maxChars ? PALETTE.blue : i % 2 ? PALETTE.mutedDark : PALETTE.ink;
    b.stroke(`M${fmt(x)} ${fmt(y0)}L${fmt(x + drift)} ${fmt(y1)}`, colour, 1.4);
    const ticks = Math.min(10, para.sentences.length);
    for (let t = 0; t < ticks; t++) {
      const fy = y0 + ((t + 1) / (ticks + 1)) * (y1 - y0);
      const fx = x + (drift * (fy - y0)) / (y1 - y0);
      const len = 5 + para.sentences[t % para.sentences.length] * 0.35;
      b.stroke(`M${fmt(fx)} ${fmt(fy)}H${fmt(fx + len)}`, colour, 1.1);
    }
    x += w;
  });
}

const FAMILIES: readonly ((b: Builder, s: ArticleStats) => void)[] = [
  contours,
  signal,
  typeTextile,
  rosette,
  quadtree,
  cascade,
];

function finalize(
  b: Builder,
  stats: ArticleStats,
  family: FamilyName,
  seed: number,
): PlateResult {
  const els = b.els.slice(0, MAX_ELEMENTS);
  const total = Math.max(850, Math.min(1900, 700 + els.length * 6));
  const markup = els
    .map((el, i) => {
      const dur = el.dur ?? (el.kind === 'stroke' ? 420 : 320);
      const delay = els.length > 1 ? Math.round((i / (els.length - 1)) * (total - dur)) : 0;
      const style = `animation-delay:${delay}ms;animation-duration:${dur}ms`;
      const cls = ` class="mp-${el.kind}" style="${style}"`;
      return el.markup.startsWith('<text')
        ? el.markup.replace('>', cls + '>')
        : el.markup.replace('/>', cls + '/>');
    })
    .join('');
  const svg =
    `<svg viewBox="0 0 ${PLATE_WIDTH} ${PLATE_HEIGHT}" role="img" aria-label="Computed plate drawn from the text of ${escapeXml(stats.title)}">` +
    `<title>Computed plate — ${family} from “${escapeXml(stats.title)}”</title>` +
    markup +
    '</svg>';
  return { svg, family, seed, elementCount: els.length };
}

function escapeXml(s: string): string {
  return s.replace(/[<>&"']/g, (c) =>
    c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c === '"' ? '&quot;' : '&apos;',
  );
}

export interface GenerateOptions {
  /** Variation seed; defaults to a slug hash so a plate is stable per article. */
  seed?: number;
  /** 0..5 family override (regenerate cycles this). */
  familyIndex?: number;
}

/** Generate one computed plate. Deterministic for (stats, seed, family). */
export function generatePlate(stats: ArticleStats, opts: GenerateOptions = {}): PlateResult {
  const seed = opts.seed ?? hashString(stats.slug);
  const familyIndex =
    opts.familyIndex !== undefined
      ? ((opts.familyIndex % FAMILIES.length) + FAMILIES.length) % FAMILIES.length
      : hashString(stats.slug) % FAMILIES.length;
  const family = FAMILY_NAMES[familyIndex];
  const b = new Builder(mulberry32(seed));
  // Frame first (construction stage zero): paper + inset rule.
  b.fillRect(0, 0, PLATE_WIDTH, PLATE_HEIGHT, PALETTE.paper);
  b.stroke(b.rectPath(14, 14, PLATE_WIDTH - 28, PLATE_HEIGHT - 28), PALETTE.line, 1);
  FAMILIES[familyIndex](b, stats);
  return finalize(b, stats, family, seed);
}

/** The family index a slug naturally gets (no regenerate offset). */
export function baseFamilyIndex(slug: string): number {
  return hashString(slug) % FAMILIES.length;
}

export function baseSeed(slug: string): number {
  return hashString(slug);
}
