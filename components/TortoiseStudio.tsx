'use client';

// The Tortoise studio: a small editable Turtletoy program runner.
//
// Reader code is posted to a disposable sandboxed frame
// (lib/tortoise/runner.ts) and never evaluated in this page. Results
// are validated on the host before display. Ink and line weight are
// host-side defaults applied to the collected segments — changing them
// redraws the preview and the exported SVG without re-running the
// program (segments tagged by setInk/setWeight keep their own style).

import { useEffect, useRef, useState } from 'react';
import {
  INKS,
  LIMITS,
  LINE_WEIGHTS,
  buildPaths,
  segmentsToSvg,
  type Ink,
  type SegmentBuffer,
} from '@/lib/tortoise/core';
import { ALLOW_ARBITRARY_CODE, runTortoise, TortoiseRunError, type RunHandle } from '@/lib/tortoise/runner';
import { EXAMPLES } from '@/lib/tortoise/examples';
import styles from './TortoiseStudio.module.css';

const ANIMATE_MAX_SEGMENTS = 30_000;
const ANIMATE_MS = 2_800;

function previewSvg(
  segments: SegmentBuffer,
  styles: SegmentBuffer | null,
  maxSegments: number,
  ink: Ink,
  weight: number,
): string {
  const sliced = segments.slice(0, maxSegments * 4);
  const slicedStyles = styles ? styles.slice(0, maxSegments * 2) : null;
  const path = buildPaths(sliced, slicedStyles, ink, weight)
    .map(
      (p) =>
        `<path d="${p.d}" fill="none" stroke="${p.ink.hex}" stroke-width="${p.weight}" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    .join('');
  return `<svg viewBox="-100 -100 200 200" role="img" aria-label="Tortoise drawing">${path}</svg>`;
}

export default function TortoiseStudio() {
  const first = EXAMPLES[0];
  const [code, setCode] = useState(first.code);
  const [presetSlug, setPresetSlug] = useState(first.slug);
  const [ink, setInk] = useState<Ink>(INKS[0]);
  const [weight, setWeight] = useState(1.5);
  const [animate, setAnimate] = useState(true);
  const [running, setRunning] = useState(false);
  const [animating, setAnimating] = useState(false);
  const [preview, setPreview] = useState('');
  // Public builds (no NEXT_PUBLIC_TORTOISE_ALLOW_EDITABLE=1) execute only
  // immutable trusted presets: the editor is read-only and Run always
  // sends the selected preset's shipped code. The runner enforces the
  // same gate independently (ENGINE-002).
  const editable = ALLOW_ARBITRARY_CODE;
  const [status, setStatus] = useState(
    editable
      ? 'Ready. Press Run to draw.'
      : 'Public build: trusted presets only. Pick a preset and press Run.',
  );
  const [statusError, setStatusError] = useState(false);
  const [hasDrawing, setHasDrawing] = useState(false);

  const handleRef = useRef<RunHandle | null>(null);
  const segmentsRef = useRef<SegmentBuffer | null>(null);
  const stylesRef = useRef<SegmentBuffer | null>(null);
  const rafRef = useRef<number | null>(null);
  const tokenRef = useRef(0);

  const cancelAnimation = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setAnimating(false);
  };

  const stopAll = () => {
    tokenRef.current += 1;
    cancelAnimation();
    handleRef.current?.stop();
    handleRef.current = null;
    setRunning(false);
  };

  useEffect(() => () => {
    tokenRef.current += 1;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    handleRef.current?.stop();
  }, []);

  const redraw = (segments: SegmentBuffer) => {
    setPreview(previewSvg(segments, stylesRef.current, segments.length / 4, ink, weight));
  };

  const run = async (program: string) => {
    stopAll();
    const token = tokenRef.current;
    setRunning(true);
    setStatusError(false);
    setStatus('Drawing…');
    const handle = runTortoise(program);
    handleRef.current = handle;
    try {
      const outcome = await handle.promise;
      if (token !== tokenRef.current) return;
      handleRef.current = null;
      setRunning(false);
      segmentsRef.current = outcome.segments;
      stylesRef.current = outcome.styles;
      setHasDrawing(true);
      const count = outcome.segments.length / 4;
      const notes: string[] = [];
      if (outcome.error) notes.push(`Program stopped: ${outcome.error}`);
      if (outcome.truncated) {
        notes.push(
          outcome.truncatedBy === 'segments'
            ? `Stopped at the ${LIMITS.maxSegments.toLocaleString()}-segment limit; showing the partial drawing.`
            : 'Stopped at the step limit; showing the partial drawing.',
        );
      }
      setStatusError(Boolean(outcome.error));
      const summary = `${count.toLocaleString()} segments in ${outcome.elapsedMs} ms.`;
      if (animate && count > 0 && count <= ANIMATE_MAX_SEGMENTS) {
        setStatus(notes.length ? `${notes.join(' ')} Animating ${summary}` : `Animating ${summary}`);
        setAnimating(true);
        let started: number | null = null;
        const frame = (now: number) => {
          if (token !== tokenRef.current) return;
          if (started === null) started = now;
          const t = Math.min(1, (now - started) / ANIMATE_MS);
          const shown = Math.max(1, Math.floor(count * t));
          setPreview(previewSvg(outcome.segments, outcome.styles, shown, ink, weight));
          if (t < 1) {
            rafRef.current = requestAnimationFrame(frame);
          } else {
            rafRef.current = null;
            setAnimating(false);
            setStatus(
              notes.length
                ? `${notes.join(' ')} ${summary}`
                : `Finished — ${summary} Change the ink or line weight and the drawing updates without re-running.`,
            );
          }
        };
        rafRef.current = requestAnimationFrame(frame);
      } else {
        redraw(outcome.segments);
        setStatus(
          notes.length
            ? `${notes.join(' ')} ${summary}`
            : `Finished — ${summary}` +
                (animate && count > ANIMATE_MAX_SEGMENTS
                  ? ' (Animation skipped: too many segments to reveal smoothly.)'
                  : ''),
        );
      }
    } catch (e) {
      if (token !== tokenRef.current) return;
      handleRef.current = null;
      setRunning(false);
      setStatusError(true);
      setStatus(e instanceof TortoiseRunError ? e.message : `Drawing failed (${e instanceof Error ? e.message : String(e)}).`);
    }
  };

  const loadPreset = (slug: string) => {
    const example = EXAMPLES.find((e) => e.slug === slug);
    if (!example) return;
    setPresetSlug(slug);
    setCode(example.code);
    void run(example.code);
  };

  const reset = () => {
    stopAll();
    const example = EXAMPLES.find((e) => e.slug === presetSlug) ?? first;
    setCode(example.code);
    segmentsRef.current = null;
    stylesRef.current = null;
    setHasDrawing(false);
    setPreview('');
    setStatusError(false);
    setStatus('Reset. Press Run to draw.');
  };

  const onStop = () => {
    if (animating) {
      cancelAnimation();
      tokenRef.current += 1;
      setStatus('Animation stopped — the drawing is incomplete. Run again to redraw it fully.');
      return;
    }
    stopAll();
    setStatus('Stopped.');
  };

  const changeInk = (next: Ink) => {
    setInk(next);
    if (segmentsRef.current && !animating) {
      setPreview(previewSvg(segmentsRef.current, stylesRef.current, segmentsRef.current.length / 4, next, weight));
    }
  };

  const changeWeight = (next: number) => {
    setWeight(next);
    if (segmentsRef.current && !animating) {
      setPreview(previewSvg(segmentsRef.current, stylesRef.current, segmentsRef.current.length / 4, ink, next));
    }
  };

  const exportSvg = () => {
    const segments = segmentsRef.current;
    if (!segments) return;
    const svg = segmentsToSvg(segments, {
      ink,
      weight,
      styles: stylesRef.current,
      background: true,
      title: 'The Tortoise — Toolglass',
      size: 1200,
    });
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tortoise.svg';
    a.click();
    URL.revokeObjectURL(url);
  };

  const overLimit = code.length > LIMITS.maxCodeChars;

  return (
    <div>
      <fieldset className={styles.presets} aria-label="Example programs">
        {EXAMPLES.map((e) => (
          <button key={e.slug} type="button" className={styles.preset} onClick={() => loadPreset(e.slug)}>
            {e.title}
          </button>
        ))}
      </fieldset>
      <div className={styles.studio}>
        <section className={styles.panel} aria-label="Program editor">
          <div className={styles.panelHead}>
            <span>{editable ? 'Program — Turtletoy JavaScript' : 'Program — trusted preset (read-only)'}</span>
            <span>{code.length.toLocaleString()} / {LIMITS.maxCodeChars.toLocaleString()} chars</span>
          </div>
          <textarea
            className={styles.editor}
            value={code}
            onChange={(ev) => setCode(ev.target.value)}
            spellCheck={false}
            readOnly={!editable}
            aria-readonly={!editable}
            aria-label="Tortoise program"
          />
          <div className={styles.controls}>
            <button
              type="button"
              className={`${styles.button} ${styles.buttonPrimary}`}
              onClick={() =>
                void run(editable ? code : (EXAMPLES.find((e) => e.slug === presetSlug) ?? first).code)
              }
              disabled={running || overLimit}
            >
              Run
            </button>
            <button type="button" className={styles.button} onClick={onStop} disabled={!running && !animating}>
              Stop
            </button>
            <button type="button" className={styles.button} onClick={reset}>
              Reset
            </button>
            <button type="button" className={styles.button} onClick={exportSvg} disabled={!hasDrawing}>
              Export SVG
            </button>
          </div>
          <output className={`${styles.status} ${statusError ? styles.statusError : ''}`}>
            {status}
          </output>
        </section>

        <section className={styles.panel} aria-label="Drawing preview">
          <div className={styles.panelHead}>
            <span>Drawing</span>
            <span>-100 … 100 both axes</span>
          </div>
          <div className={styles.preview}>
            {preview ? (
              <div dangerouslySetInnerHTML={{ __html: preview }} />
            ) : (
              <p className={styles.previewEmpty}>Nothing drawn yet.<br />Press Run.</p>
            )}
          </div>
          <div className={styles.controls}>
            <span className={styles.field}>
              Ink
              {INKS.map((i) => (
                <button
                  key={i.id}
                  type="button"
                  className={styles.swatch}
                  style={{ background: i.hex }}
                  aria-label={i.name}
                  aria-pressed={ink.id === i.id}
                  title={i.name}
                  onClick={() => changeInk(i)}
                />
              ))}
            </span>
            <label className={styles.field}>
              Line weight
              <select value={weight} onChange={(ev) => changeWeight(Number(ev.target.value))} aria-label="Line weight">
                {LINE_WEIGHTS.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <input type="checkbox" checked={animate} onChange={(ev) => setAnimate(ev.target.checked)} />
              Animate drawing
            </label>
            {overLimit ? <span>Program too long.</span> : null}
          </div>
        </section>
      </div>
    </div>
  );
}
