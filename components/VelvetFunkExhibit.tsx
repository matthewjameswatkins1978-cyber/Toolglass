import GreyhoundExhibit from '@/components/GreyhoundExhibit';

const assets = '/greyhound/exhibits/velvet-funk';

export default function VelvetFunkExhibit() {
  return (
    <>
      <p className="small"><strong>Browser note:</strong> Live playback has been tested in desktop Chrome and Chromium-based browsers. Other browsers and phones haven’t been fully tested. If the player doesn’t work for you, use the recording or video below.</p>
    <GreyhoundExhibit
      id="velvet-funk"
      title="Velvet Funk"
      description="Listen to the piece and watch the engraving take its cues from the drums, bass and lead."
      attribution="SIMON Project · Seed 77 · MIT"
      descriptorPath={assets + '/velvet_funk.exhibit.json'}
      posterPath={assets + '/velvet_funk_hero.svg'}
      posterWidth={512}
      posterHeight={288}
      posterAlt="Ink lines, crosshatched spokes and concentric dial markings form a musical engraving on ivory."
      fallbackSummary="A nine-bar piece for bass, drums, keys and lead at 98 BPM. The poster, recording and video below do not need the interactive player."
      fallbackMediaPath={assets + '/velvet_funk.wav'}
      downloads={[
        { label: 'WAV recording', path: assets + '/velvet_funk.wav' },
        { label: 'MIDI score', path: assets + '/velvet_funk.mid' },
        { label: 'SVG engraving', path: assets + '/velvet_funk_hero.svg' },
        { label: 'MP4 video', path: assets + '/velvet_funk_preview.mp4' },
      ]}
    />
    </>
  );
}
