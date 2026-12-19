import type { Metadata } from 'next';
import GreyhoundExhibit from '@/components/GreyhoundExhibit';

export const metadata: Metadata = {
  title: 'Greyhound 0.1 Standalone Preview',
  description: 'Standalone cartridge playback preview for Greyhound 0.1 inside Toolglass.',
};

export default function GreyhoundPreviewPage() {
  return (
    <main style={{ maxWidth: '48rem', margin: '0 auto', padding: '2.5rem 1.25rem' }}>
      <h1>Greyhound 0.1 — Standalone Preview</h1>
      <p style={{ opacity: 0.85, lineHeight: 1.6 }}>
        Direct preview route for verifying pinned <code>greyhound.exhibit.v1</code> cartridges before editorial
        attachment.
      </p>
      <GreyhoundExhibit
        id="velvet-funk-preview"
        title="Velvet Funk (Standalone Preview)"
        description="98 BPM, 9 bars, seed 77 — checked Simon engraving + pinned 48 kHz audio."
        attribution="Simon Project · Seed 77 · MIT"
        descriptorPath="/greyhound/exhibits/velvet-funk/velvet_funk.exhibit.json"
        posterPath="/greyhound/exhibits/velvet-funk/velvet_funk_hero.svg"
        posterWidth={640}
        posterHeight={480}
        posterAlt="Velvet Funk editorial engraving poster."
        fallbackSummary="Velvet Funk (98 BPM, 9 bars, seed 77)."
        fallbackMediaPath="/greyhound/exhibits/velvet-funk/velvet_funk.wav"
      />
    </main>
  );
}
