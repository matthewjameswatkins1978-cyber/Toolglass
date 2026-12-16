'use client';

import { useEffect, useState } from 'react';

type Pick = { slug: string; headline: string; standfirst: string; href: string };
const shelfSize = 3;
const storageKey = 'toolglass:radar-picks';

function choose(entries: Pick[], previous: string[]) {
  const fresh = entries.filter(({ slug }) => !previous.includes(slug));
  const count = Math.min(shelfSize, entries.length);
  const pool = [...(fresh.length >= count ? fresh : entries)];
  for (let i = 0; i < count; i++) {
    const j = i + Math.floor(Math.random() * (pool.length - i));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

function previousSlugs(): string[] {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null');
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export default function RadarPicks({ entries }: { entries: Pick[] }) {
  const [picks, setPicks] = useState(() => entries.slice(0, shelfSize));

  useEffect(() => {
    const next = choose(entries, previousSlugs());
    setPicks(next);
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(next.map(({ slug }) => slug)));
    } catch {
      // Rotation still works when browser storage is unavailable.
    }
  }, [entries]);

  if (!picks.length) return null;

  return (
    <section className="three-best" aria-labelledby="radar-picks-heading">
      <h2 id="radar-picks-heading">Three from the Radar</h2>
      <ul>
        {picks.map(({ slug, headline, standfirst, href }) => (
          <li key={slug}><a href={href}>{headline} ↗</a><p>{standfirst}</p></li>
        ))}
      </ul>
      <a href="#radar-index">Browse all signals ↓</a>
    </section>
  );
}
