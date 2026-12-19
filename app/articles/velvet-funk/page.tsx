import type { Metadata } from 'next';
import GreyhoundExhibit from '@/components/GreyhoundExhibit';

export const metadata: Metadata = {
  title: 'Velvet Funk — A Living Musical Engraving',
  description:
    'Nine bars at 98 BPM rendered live in the browser by checked Simon computation and pinned 48 kHz audio.',
};

export default function VelvetFunkArticlePage() {
  return (
    <main className="article-shell" style={{ maxWidth: '46rem', margin: '0 auto', padding: '2.5rem 1.25rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <p style={{ fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.7 }}>
          Toolglass · Interactive Exhibit
        </p>
        <h1 style={{ fontSize: '2.1rem', lineHeight: 1.15, margin: '0.5rem 0' }}>
          Velvet Funk: Making the Score Move
        </h1>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.6, opacity: 0.85 }}>
          A nine-bar, 98 BPM composition from the Simon Baby Collection, staged inside Greyhound 0.1.
          Until you press Load &amp; Play, this page carries only a static engraving poster and a 476-byte loader.
        </p>
      </header>

      <GreyhoundExhibit
        id="velvet-funk"
        title="Velvet Funk"
        description="Living musical engraving driven by bass, kick, snare, hi-hat, and lead cues on an audio-master clock."
        attribution="Simon Project · Seed 77 · MIT"
        descriptorPath="/greyhound/exhibits/velvet-funk/velvet_funk.exhibit.json"
        posterPath="/greyhound/exhibits/velvet-funk/velvet_funk_hero.svg"
        posterWidth={640}
        posterHeight={480}
        posterAlt="Velvet Funk editorial engraving poster showing geometric musical motifs."
        fallbackSummary="Velvet Funk is a 22.04-second, 98 BPM piece in four sections (A, B, C, and closing snare fill)."
        fallbackMediaPath="/greyhound/exhibits/velvet-funk/velvet_funk.wav"
      />

      <article style={{ lineHeight: 1.7, fontSize: '1rem' }}>
        <h2>How it works</h2>
        <p>
          When activated, Greyhound fetches the SHA-256-pinned Simon cartridge, 318 extracted score cues, and the
          48 kHz mono WAV recording. Checked Simon code runs inside an isolated Web Worker inside a sandboxed
          frame, translating each musical part into Toolglass engraving geometry: the bass moves the underlying
          orbital polygon, kicks stamp inner radial spokes, snares draw diagonal crosshatching, hi-hats tick
          around the outer dial, and the lead draws an evolving calligraphic wave.
        </p>
        <p>
          Use the <strong>Engraving Density</strong> and <strong>Ink Palette</strong> controls inside the player
          to alter actual checked Simon output during or between playback.
        </p>
      </article>
    </main>
  );
}
