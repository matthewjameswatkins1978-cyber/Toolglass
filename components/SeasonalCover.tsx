'use client';
import { useEffect, useState } from 'react';
import EditorialArt from './EditorialArt';

const seasonalStart = Date.UTC(2027, 0, 1);

export default function SeasonalCover({ initiallyNew }: { initiallyNew: boolean }) {
  // Static HTML from a build after the changeover already contains the new
  // plate. An earlier build switches at midnight UTC, including an open tab.
  const [active, setActive] = useState(initiallyNew);
  useEffect(() => {
    if (initiallyNew) return;
    let timer: number | undefined;
    const refresh = () => {
      window.clearTimeout(timer);
      const remaining = seasonalStart - Date.now();
      if (remaining <= 0) setActive(true);
      else timer = window.setTimeout(refresh, Math.min(remaining, 60_000));
    };
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, [initiallyNew]);

  return <div className="cover-plate" data-season-cover={active ? 'new' : 'original'}>
    {active ? <EditorialArt
      src="/art/unfinished-machine-simon/artwork.svg"
      alt="An original engraved cobalt and charcoal machine threads a pale paper ribbon beneath a jointed pen. Punched instructions become waves, woven mathematical curves and an unfinished rust-red line."
      caption="The Unfinished Machine. Instructions become signals, signals become patterns; a line remains to be drawn."
      kind="MACHINE FOLKLORE / SIMON COVER ART"
      priority
      width={1584}
      height={528}
    /> : <EditorialArt
      src="/art/toolglass-folklore-001.webp"
      alt="A punched card, tape reel, CRT terminal, database cylinder and floppy disk interact in one strange technical museum apparatus linked by cables and plotted lines."
      caption="A short history of computers, drawn as one machine with too much memory."
      kind="MACHINE FOLKLORE / COVER ART"
      priority
      width={2172}
      height={724}
    />}
  </div>;
}
