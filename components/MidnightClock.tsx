'use client';
import { useEffect, useState } from 'react';
import { sitePath } from '@/lib/utils';
import table from '@/content/midnight-clock.json';

const opens = Date.UTC(2026,11,31);
const midnight = Date.UTC(2027,0,1);
const two = (n: number) => String(n).padStart(2,'0');
export function countdownAt(now: number) {
  if (now < opens || now >= midnight) return null;
  const seconds = Math.ceil((midnight-now)/1000);
  const hours = Math.floor(seconds/3600);
  const minutes = Math.floor(seconds/60)%60;
  return {
    label: [hours,minutes,seconds%60].map(two).join(':'),
    hour: table.hour[Math.floor(seconds/60)%1440],
    minute: table.minute[minutes],
    second: table.second[seconds%60],
  };
}

export default function MidnightClock() {
  const [time,setTime] = useState<ReturnType<typeof countdownAt>>(null);
  useEffect(()=>{
    let id: number | undefined;
    const update = () => {
      const now = Date.now();
      const next = countdownAt(now);
      setTime(next);
      if (now < opens) id = window.setTimeout(update,Math.min(opens-now,60000));
      else if (next) id = window.setTimeout(update,1000-now%1000);
    };
    update();
    const refresh = () => { window.clearTimeout(id); update(); };
    document.addEventListener('visibilitychange',refresh);
    return ()=>{window.clearTimeout(id);document.removeEventListener('visibilitychange',refresh);};
  },[]);
  if (!time) return <>O</>;
  const description = `Time until midnight in the UK: ${time.label}. Original SIMON and Baby Graphics drawing.`;
  return <span className="midnight-o" data-midnight-o="" title={description}>
    O
    <svg className="midnight-dial" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <image href={sitePath('/art/midnight-clock/dial.svg')} width="100" height="100" />
      <line x1="50" y1="50" x2={time.hour[0]} y2={time.hour[1]} stroke="#224e94" strokeWidth="4" strokeLinecap="round" />
      <line x1="50" y1="50" x2={time.minute[0]} y2={time.minute[1]} stroke="#262a2d" strokeWidth="3" strokeLinecap="round" />
      <line x1="50" y1="50" x2={time.second[0]} y2={time.second[1]} stroke="#ad4c2d" strokeWidth="2" strokeLinecap="round" />
      <circle cx="50" cy="50" r="4.6" fill="#262a2d" stroke="#f7f7f2" strokeWidth="1.3" />
    </svg>
    <span className="midnight-readout" aria-label={description} aria-live="off" data-midnight-readout="">{time.label}</span>
  </span>;
}
