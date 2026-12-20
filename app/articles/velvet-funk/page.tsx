import type { Metadata } from 'next';
import GreyhoundExhibit from '@/components/GreyhoundExhibit';

export const metadata: Metadata = {
  title: 'Velvet Funk — A Living Musical Engraving',
  description:
    'Nine bars at 98 BPM rendered live in the browser by checked Simon computation and pinned 48 kHz audio.',
};

export default function VelvetFunkArticlePage() {
  return (
    <main id="main" className="article-shell" style={{ maxWidth: '46rem', margin: '0 auto', padding: '2.5rem 1.25rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <p style={{ fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.7 }}>
          Toolglass · Interactive Exhibit
        </p>
        <h1 style={{ fontSize: '2.1rem', lineHeight: 1.15, margin: '0.5rem 0' }}>
          Velvet Funk: Making the Score Move
        </h1>
        <p style={{ fontSize: '1.05rem', lineHeight: 1.6, opacity: 0.85 }}>
          A nine-bar, 98 BPM composition from the Simon Baby Collection, staged inside Greyhound 0.1.
          Until you press Load &amp; Play Exhibit, this page carries only a static engraving poster and a 458-byte gzip loader.
        </p>
      </header>

      <GreyhoundExhibit
        id="velvet-funk"
        title="Velvet Funk"
        description="Living musical engraving driven by musical sections, drum/bass/lead cues, RMS energy, and WAV spectral brightness on an audio-master clock."
        attribution="Simon Project · Seed 77 · MIT"
        descriptorPath="/greyhound/exhibits/velvet-funk/velvet_funk.exhibit.json"
        posterPath="/greyhound/exhibits/velvet-funk/velvet_funk_hero.svg"
        posterWidth={640}
        posterHeight={480}
        posterAlt="Velvet Funk editorial engraving poster showing geometric musical motifs."
        fallbackSummary="Velvet Funk is a 22.04-second, 98 BPM piece in four sections (A, B, C, and closing snare fill)."
        fallbackMediaPath="/greyhound/exhibits/velvet-funk/velvet_funk.wav"
        downloads={[
          { label: '48 kHz WAV audio', path: '/greyhound/exhibits/velvet-funk/velvet_funk.wav' },
          { label: 'Standard MIDI 1.0 (.mid)', path: '/greyhound/exhibits/velvet-funk/velvet_funk.mid' },
          { label: 'Static SVG poster', path: '/greyhound/exhibits/velvet-funk/velvet_funk_hero.svg' },
          { label: 'Offline MP4 video preview', path: '/greyhound/exhibits/velvet-funk/velvet_funk_preview.mp4' },
        ]}
      />

      <article style={{ lineHeight: 1.7, fontSize: '1rem' }}>
        <h2>How the cartridge runs</h2>
        <p>
          This exhibit is not a video file dressed up as software. When activated, Greyhound verifies SHA-256 content
          pins on the player bundles, the Simon cartridge, 318 score cues with a 10 Hz spectral/RMS envelope, and the
          48 kHz mono WAV render. Checked Simon code then executes every animation step inside a classic Blob Web Worker
          within an opaque <code>sandbox=&quot;allow-scripts&quot;</code> frame.
        </p>
        <p>
          Each musical layer drives distinct Toolglass engraving geometry: structural sections (A, B, C, and the closing
          snare fill) alter polygon symmetry, bass notes and RMS energy breathe the central ring, kicks stamp radial
          spokes, snares cut diagonal crosshatching, hi-hats tick around the outer dial, spectral centroid brightness
          flares the inner corona, and the lead melody traces a live calligraphic wave.
        </p>
        <p>
          Adjust <strong>Engraving Density</strong> and <strong>Ink Palette</strong> during or between plays to alter
          the checked Simon output directly, or use the static WAV, MIDI, SVG, and MP4 artifacts above on browsers or
          devices where live WebAudio/Worker playback is unavailable.
        </p>
      </article>
    </main>
  );
}
