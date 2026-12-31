'use client';

import { useEffect, useRef } from 'react';
import MidnightClock from './MidnightClock';

const interval = 30 * 24 * 60 * 60 * 1000;
const key = 'toolglass:masthead-sweep';

export default function MastheadWordmark() {
  const wordmark = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      const now = Date.now();
      const last = Number(localStorage.getItem(key));
      if (Number.isFinite(last) && last > 0 && now - last < interval) return;
      localStorage.setItem(key, String(now));
      wordmark.current?.setAttribute('data-sweeping', '');
    } catch {
      // Keep the ordinary wordmark if preferences cannot be stored.
    }
  }, []);

  return <span className="masthead-wordmark" ref={wordmark}>
    TO<MidnightClock />LGLASS
    <span className="masthead-glint" aria-hidden="true" onAnimationEnd={() => wordmark.current?.removeAttribute('data-sweeping')}>TOOLGLASS</span>
  </span>;
}
