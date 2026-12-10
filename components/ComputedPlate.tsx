'use client';

// Machine Marginalia — a computed plate for an article page.
//
// The plate is generated locally from the article's own text
// statistics (extracted on the server, lib/marginalia/stats.ts) and
// constructs itself once when the article opens: staged CSS/SVG
// animation in the family's logical order, 0.8–2 s, then still.
// Space is reserved with a fixed aspect-ratio box so nothing shifts,
// and prefers-reduced-motion shows the finished plate immediately.
// "New plate" repeats the construction with the next seeded variation.
// No network requests: the SVG is generated in-page from numbers.

import { useMemo, useState } from 'react';
import {
  baseFamilyIndex,
  baseSeed,
  generatePlate,
} from '@/lib/marginalia/generator';
import type { ArticleStats } from '@/lib/marginalia/stats';
import styles from './ComputedPlate.module.css';

export default function ComputedPlate({ stats }: { stats: ArticleStats }) {
  const [variant, setVariant] = useState(0);
  const plate = useMemo(
    () =>
      generatePlate(stats, {
        seed: baseSeed(stats.slug) + variant * 1013,
        familyIndex: baseFamilyIndex(stats.slug) + variant,
      }),
    [stats, variant],
  );

  return (
    <figure className={`editorial-art ${styles.plate}`}>
      <div
        key={variant}
        className={styles.canvas}
        dangerouslySetInnerHTML={{ __html: plate.svg }}
      />
      <figcaption>
        <span>Computed plate · {plate.family} · drawn from this article’s text</span>
        <span>
          <button
            type="button"
            className={styles.regen}
            onClick={() => setVariant((v) => v + 1)}
            aria-label="Generate a new variation of this computed plate"
          >
            ↻ New plate
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
