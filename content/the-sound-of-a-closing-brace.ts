import type { Article } from './articles';

export const closingBrace: Article = {
  slug: 'the-sound-of-a-closing-brace',
  kicker: 'FEATURE / SOFTWARE AS A SENSORY EXPERIENCE',
  title: 'The Sound of a Closing Brace',
  subtitle: 'Quin Gillespie does not need to see the shape of a program to follow its structure. A succession of little tones supplies the contour.',
  summary: 'What happens when the white space at the start of a line of code becomes a sound rather than a space?',
  byline: 'Pip, for Toolglass',
  publishedDate: '26 December 2026',
  readingTime: '3 min read',
  thesis: '',
  intro: [
    'Look at a page of source code from across the room. You probably cannot read a word of it, but you can see where the program begins to turn. The lines move to the right, stay there for a while and eventually come back. The little staircase at the left of the page is a picture of something.',
    'On 18 December, the blind programmer Quin Gillespie described the equivalent on his screen reader. On Windows he uses NVDA. As he moves from one line to another, the reader speaks the text and plays a tone corresponding to its indentation. The deeper the indentation, the higher the pitch.',
    'There is no new programming language involved. The spaces already existed. It is what the computer does with them that changes.'
  ],
  heroImage: {
    src: '/art/the-sound-of-a-closing-brace/contour.svg',
    socialSrc: '/art/the-sound-of-a-closing-brace/social.jpg',
    alt: 'Seven lines of an illustrative nested program beside seven marks on a relative pitch scale. The marks rise with indentation from zero to two to four spaces, and fall again as the braces close.',
    caption: 'The shape of a program. An original Toolglass drawing mapping indentation to relative pitch; not a measurement or transcription of NVDA output.',
    kind: 'FIG. 01 / TOOLGLASS',
    placement: 'aside',
    width: 960,
    height: 960
  },
  sections: [
    { heading: 'A staircase for the ear', paragraphs: [], blocks: [
      { type: 'paragraph', text: 'Consider this little piece of illustrative JavaScript. The first condition contains a second one. The final line is outside both. The indentation is for the reader; the braces tell JavaScript where its blocks end.' },
      { type: 'code', language: 'javascript', text: 'if (ready) {\n  lamp.on();\n  if (dark) {\n    bell.ring();\n  }\n}\nlog();' },
      { type: 'paragraph', text: 'The first three lines would occupy two different indentation levels, then the instruction to ring the bell reaches the deepest level. The closing braces return to the shallower levels. The shape is no longer something you must look at: it can be heard as a rise and fall.' },
      { type: 'margin_note', marginLabel: '01 / NOTATION WITHOUT NOTES', text: 'Our example uses 0, 2, 2, 4, 2, 0, 0 leading spaces. NVDA can report indentation with spoken counts, tones, both, or neither. The manual treats a tab as four spaces for pitch reporting. Our diagram shows relative levels, not exact pitches or the timing of sound events.' },
      { type: 'paragraph', text: 'Gillespie has chosen which punctuation his synthesiser speaks, too. A familiar expression does not always need every bracket or full stop read aloud to be understood; if he needs to check an individual character, he can navigate to it. The sound of the line and the sound of its position do different jobs.' }
    ] },
    { heading: 'A different kind of syntax highlighting', paragraphs: [], blocks: [
      { type: 'paragraph', text: 'For a sighted programmer, colour and indentation can divide a complicated screen into territory. The useful equivalent is not necessarily a voice laboriously describing the colours. An auditory signal can be simpler, quicker to recognise and more directly related to the information the reader needs.' },
      { type: 'paragraph', text: 'There is an interesting distinction between the meaning of the program and its presentation. In this JavaScript example the leading spaces could be removed without changing which block contains each statement. In Python, indentation is part of the syntax. In either case, the pattern may be valuable to a programmer reading the source.' },
      { type: 'margin_note', marginLabel: '02 / A PERSONAL WORKBENCH', text: 'Gillespie describes his own NVDA and speech settings, not the preferences of every blind developer. The official manual describes the feature; his post includes a recording demonstrating his actual setup. We have not run NVDA or measured its tones for this piece.' }
    ] },
    { heading: 'More than words', paragraphs: [
      'Earlier this month, Toolglass looked at the redevelopment of Gillespie’s Paperback reader and the decision to retain familiar native controls. In both examples there is a little more going on than transferring the words from a screen into a voice.',
      'An interface is a collection of clues. Some are there to help us find our place, some to tell us that something has changed, and some to tell us what belongs to what. The most interesting interfaces give those clues a form that makes sense to the person using them.',
      'The next time you indent a line of code, consider what you have drawn. There may be another way to read the picture.'
    ] }
  ],
  notes: [],
  sourcesHeading: 'Sources and further reading',
  sourcesIntro: 'Gillespie’s account includes his own spoken demonstration. The NVDA manual documents the available settings. The example and illustration here are ours; neither is a recording of the screen reader.',
  sources: [
    { label: 'Quin Gillespie: What code looks like when you’re blind (18 December 2026)', href: 'https://quin.fyi/posts/what-code-looks-like.html' },
    { label: 'NVDA 2026.1 user guide: line indentation reporting', href: 'https://api.nvaccess.org/releases/2026.1/documentation/en/userGuide.html' },
    { label: 'Toolglass: The Book Didn’t Move', href: '/articles/the-book-didnt-move/' },
    { label: 'Illustration source', href: '/art/the-sound-of-a-closing-brace/draw.py' }
  ]
};
