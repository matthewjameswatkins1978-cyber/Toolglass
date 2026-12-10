'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './EditorialArtMotion.module.css';

const inks = ['#151715', '#244de8', '#555a53', '#a83c0e'];
const duration = 1400;

export default function EditorialArtMotion({ src, children }: { src: string; children: ReactNode }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const replay = useRef<() => void>(() => {});
  const [playing, setPlaying] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!context) return;
    const abort = new AbortController();
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let deadline = 0;
    let generation = 0;
    let segments: number[][] | undefined;
    let loaded: Promise<number[][]> | undefined;
    let autoPlayed = false;
    const finish = () => {
      generation++;
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      setPlaying(false);
    };
    const draw = () => {
      if (!segments || preference.matches || abort.signal.aborted) return;
      const strokes = segments;
      finish();
      const token = generation;
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, 1000, 1000);
      context.setTransform(5, 0, 0, 5, 500, 500);
      context.lineCap = 'round';
      let done = 0;
      const start = performance.now();
      const step = (time: number) => {
        if (token !== generation) return;
        const limit = Math.min(strokes.length, Math.floor((time - start) * strokes.length / duration));
        while (done < limit) {
          const [x1, y1, x2, y2, ink, weight] = strokes[done++];
          context.strokeStyle = inks[ink];
          context.lineWidth = weight;
          context.beginPath();
          context.moveTo(x1, y1);
          context.lineTo(x2, y2);
          context.stroke();
        }
        if (done === strokes.length) finish();
        else frame = requestAnimationFrame(step);
      };
      setPlaying(true);
      frame = requestAnimationFrame(step);
      deadline = window.setTimeout(finish, 1550);
    };
    const refresh = () => {
      if (preference.matches) {
        finish();
        setEnabled(false);
        return;
      }
      if (!loaded) loaded = fetch(src, { signal: abort.signal }).then(async (response) => {
        if (!response.ok) throw new Error('Plate unavailable');
        const value = await response.json() as number[][];
        if (!Array.isArray(value) || value.length === 0 || value.length > 5000 || value.some((row) =>
          !Array.isArray(row) || row.length !== 6 || row.some((v) => !Number.isFinite(v)) ||
          row.slice(0, 4).some((v) => Math.abs(v) > 100) || !Number.isInteger(row[4]) ||
          row[4] < 0 || row[4] >= inks.length || row[5] <= 0 || row[5] > 10)) {
          throw new Error('Invalid plate geometry');
        }
        return value;
      });
      void loaded.then((value) => {
        if (abort.signal.aborted || preference.matches) return;
        segments = value;
        setEnabled(true);
        if (!autoPlayed) {
          autoPlayed = true;
          draw();
        }
      }).catch(() => { /* Keep the original static artwork visible. */ });
    };
    replay.current = draw;
    preference.addEventListener('change', refresh);
    refresh();
    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      clearTimeout(deadline);
      preference.removeEventListener('change', refresh);
    };
  }, [src]);

  return <div className={styles.stage} data-plate-playing={playing || undefined}>
    {children}
    <canvas ref={canvas} width={1000} height={1000} className={styles.canvas} aria-hidden="true" hidden={!playing} />
    {enabled && <button type="button" className={styles.replay} onClick={() => replay.current()}>↻ Draw again</button>}
  </div>;
}
