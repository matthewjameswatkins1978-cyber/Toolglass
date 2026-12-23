'use client';

import { useEffect, useRef, useState } from 'react';
import { sitePath } from '@/lib/utils';

const preference = 'toolglass:christmas-jazz-2026:played';
function festiveNow() {
  const date = new Date().toISOString().slice(0, 10);
  return date >= '2026-12-24' && date <= '2026-12-26';
}
function remember() {
  try { sessionStorage.setItem(preference, 'yes'); } catch { /* Playback remains optional. */ }
}
export default function ChristmasJazz() {
  const audio = useRef<HTMLAudioElement>(null);
  const [season, setSeason] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const update = () => {
      const active = festiveNow();
      if (!active) audio.current?.pause();
      setSeason(active);
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (!season) return;
    const player = audio.current;
    if (!player) return;
    let attempted = false;
    try { attempted = sessionStorage.getItem(preference) === 'yes'; } catch { /* Optional preference. */ }
    if (!attempted) {
      // Browsers may block audible autoplay without prior user activation.
      // No retries or silent-audio tricks: the real Play control is the fallback.
      void player.play().catch(() => {});
    }
    return () => { player.pause(); };
  }, [season]);
  if (!season) return null;

  const toggle = () => {
    const player = audio.current;
    if (!player) return;
    if (!player.paused) {
      remember();
      player.pause();
      player.currentTime = 0;
    } else {
      setUnavailable(false);
      void player.play().catch(() => setUnavailable(true));
    }
  };
  return (
    <aside className="christmas-jazz" data-christmas-jazz="" aria-label="Toolglass Christmas music">
      <div><span className="christmas-jazz-star" aria-hidden="true">✳</span> <strong>Jingle Bells, after hours</strong><span className="christmas-jazz-credit"> · 16 bars with SIMON</span></div>
      <button type="button" onClick={toggle} aria-label={playing ? 'Stop Christmas jazz' : 'Play Christmas jazz'}>
        {playing ? '■ Stop music' : '▶ Play music'}
      </button>
      <audio ref={audio} preload="none" src={sitePath('/sound/christmas/jingle-bells-2026.mp3?v=2')}
        onPlay={() => { remember(); setPlaying(true); }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)} onError={() => setUnavailable(true)} />
      {unavailable && <span role="status">Playback unavailable. <a href={sitePath('/sound/christmas/jingle-bells-2026.mp3?v=2')}>Open recording</a>.</span>}
    </aside>
  );
}

// A separate, quiet credit at the foot of the front page; no second player.
export function ChristmasJazzCredit() {
  const [season, setSeason] = useState(false);
  useEffect(() => {
    const update = () => setSeason(festiveNow());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);
  if (!season) return null;
  return (
    <aside className="christmas-maker-mark" data-christmas-jazz-credit="" aria-label="Christmas music credit">
      <span className="christmas-maker-star" aria-hidden="true">✳</span>
      <p>Our arrangement of <em>Jingle Bells</em>, made with <a href={sitePath('/articles/velvet-funk/')}><strong>SIMON</strong></a>, our own multimedia toolkit. <span>More coming soon.</span></p>
    </aside>
  );
}
