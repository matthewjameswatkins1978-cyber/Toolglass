'use client';

import { useEffect, useRef } from 'react';
import { sitePath } from '@/lib/utils';

export default function Club27Figure() {
  const frame = useRef<HTMLIFrameElement>(null);
  const src = sitePath('/art/club-27-straight-lines/figure.html');
  useEffect(() => {
    const receive = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || e.data?.type !== 'simon.figure.resize/1') return;
      const height = e.data.height;
      if (Number.isInteger(height) && height > 0 && height <= 16384 && frame.current) frame.current.style.height = height + 'px';
    };
    window.addEventListener('message', receive);
    const request = () => frame.current?.contentWindow?.postMessage('simon.figure.measure/1', '*');
    frame.current?.addEventListener('load', request);
    request();
    const el = frame.current;
    return () => { window.removeEventListener('message', receive); el?.removeEventListener('load', request); };
  }, []);
  return (
    <figure className="club27-figure" aria-label="Interactive Clebsch cubic">
      <p className="eyebrow">THE MACHINE ROOM / INTERACTIVE PLATE</p>
      <a className="read-link" href={src}>Turn the twenty-seven lines in a full window ↗</a>
      <iframe ref={frame} src={src} title="Rotate the twenty-seven Clebsch lines" sandbox="allow-scripts" loading="lazy" height={980} />
      <figcaption>Use the angle and tilt sliders, Play, or the step buttons. Reset returns to the starting position. The complete standalone figure runs offline.</figcaption>
    </figure>
  );
}
