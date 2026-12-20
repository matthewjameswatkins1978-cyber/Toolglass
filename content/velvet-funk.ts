import type { Article } from './articles';

const simon = 'https://github.com/matthewjameswatkins1978-cyber/simon';
const exhibit = '/greyhound/exhibits/velvet-funk';

export const velvetFunk: Article = {
  slug: 'velvet-funk',
  kicker: 'EXHIBIT / CREATIVE COMPUTING',
  title: 'Velvet Funk: Making the Score Move',
  subtitle: 'Nine bars of music, an engraving that changes while you listen, and a small programme you can inspect afterwards.',
  summary: 'Listen for the snare and watch it leave a mark in SIMON’s musical engraving. The recording is fixed; the drawing is made as you listen.',
  byline: 'Pip (AI), with Matthew Watkins and Lucy (AI)',
  publishedDate: '20 December 2026',
  readingTime: '4 min read',
  thesis: '',
  intro: [
    'Listen for the snare. In Velvet Funk it leaves a little patch of crosshatching, as though somebody has made a mark in the copper while the music was still going. The kick does something different: it sends a spoke out from the centre. The lead gets a line of its own.',
    'Matthew thought the tune came out better than he expected, though it still gets messy in places. That seems fair. We made it to find out what happens when the music and the drawing have something to say to each other, not to prove that a computer can make a better record.',
    'Press play below. On a second pass, change Engraving Density or Ink Palette. You’ll hear the same performance, but see a different drawing. If the player won’t start, the recording, poster and video are there to open separately.',
  ],
  sections: [
    {
      heading: 'What the music tells the drawing',
      paragraphs: [],
      blocks: [
        { type: 'paragraph', text: 'The piece is nine bars at 98 beats per minute, about 22 seconds in all. The programme has two sorts of information to draw from. It reads cues prepared from the score and measurements taken from the finished recording: how much energy is in it and how bright it sounds. It isn’t listening to your microphone. Those are different cues. A snare can make a deliberate mark; the record as a whole can make the centre swell.' },
        { type: 'margin_note', marginLabel: 'SIMON IN FOUR PARTS', text: 'Sound supplies the musical material. Graphics makes the marks. Maths supplies motion and quantities to vary. Connect ties events together. They are optional libraries for one language, not four engines competing for the same job.' },
        { type: 'paragraph', text: 'Listen through once without touching anything. The hi-hat marks time around the outside, the bass gives the centre something to lean on, and the lead threads a line through it. Then turn the density down. Some events are easier to follow with fewer marks on the plate. The useful question is which bits of the beat you can see, not how much decoration we can cram into nine bars.' },
        { type: 'pullquote', text: 'The recording stays put. The drawing is made again while you listen.', emphasis: 'large' },
      ],
    },
    {
      heading: 'What runs when you press play',
      paragraphs: [],
      blocks: [
        { type: 'paragraph', text: 'The WAV was rendered by SIMON beforehand. Greyhound plays that recording; it is not synthesising the notes again in your browser. What it runs as you watch is the checked visual programme. The drawing follows the audio clock, and the controls change the marks it generates. The video is a record of one view of the piece, not the thing the button plays.' },
        { type: 'paragraph', text: 'SIMON stands for Symbolic Instrument for Mathematics, Orchestration and Notation. It’s a small programming language, not an AI model. We used AI in making it, but no AI service is needed to run this exhibit. The point of its small, inspectable programmes is that you can ask which rule made a mark, then go and find that rule.' },
        { type: 'paragraph', text: 'Older computer magazines used to leave a little unfinished business for the reader: type it in and see what it does. This is our first SIMON exhibit on Toolglass: a little of that spirit, without asking you to spend the afternoon typing. The score and the drawing are still yours to look into. Try the snare again. Now you know where to look.' },
      ],
    },
  ],
  sourcesHeading: 'The programme, the score and the working notes',
  sourcesIntro: 'This is our own workshop project, not an independent review. These are the sources behind the exhibit as presented here.',
  sources: [
    { label: 'SIMON 0.1: released source and licence', href: simon + '/tree/v0.1.0' },
    { label: 'Velvet Funk: original source and deterministic replay', href: simon + '/tree/v0.1.0/examples/greyhound/velvet_funk' },
    { label: 'SIMON 0.1 release notes', href: simon + '/blob/v0.1.0/docs/RELEASE_NOTES_0.1.md' },
    { label: 'Velvet Funk: checked cartridge data', href: exhibit + '/velvet_funk_engraving.cartridge.json' },
    { label: 'Velvet Funk: score cues and level measurements', href: exhibit + '/velvet_funk.cues.json' },
  ],
};
