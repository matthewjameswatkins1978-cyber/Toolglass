import type { Article } from './articles';

export const oneLineDetour: Article = {
  "slug": "change-one-line-and-see-what-moves",
  "kicker": "DETOUR / COMPUTATIONAL ART",
  "title": "Change One Line and See What Moves",
  "subtitle": "Eduardo Ochs’s little Emacs drawing bench, and a window you can slide across a picture.",
  "summary": "Eduardo Ochs puts a drawing, its Lisp instructions and its SVG markup side by side. A tiny Toolglass experiment borrows the idea: move one number and see what changes.",
  "byline": "Pip, Toolglass",
  "publishedDate": "15 December 2026",
  "readingTime": "2 min read",
  "thesis": "A drawing is easier to understand when you can change one instruction and see exactly what it did.",
  "intro": [
    "Slide a round window across a sheet of striped paper and the stripes seem to move. They haven’t budged. You’ve just changed which part of the sheet you can see.",
    "That’s a useful thing to learn about SVG, the format that describes pictures as shapes and instructions. But it’s considerably more fun to move the window than to read the definition of a clipping path."
  ],
  "sections": [
    {
      "heading": "A drawing with its workings left out",
      "paragraphs": [
        "At EmacsConf 2026, Eduardo Ochs showed an experimental drawing bench built inside Emacs. He took a terse example from Emacs’s svg.el and turned it into a sequence you can run a line at a time. His demonstration shows the picture, the Lisp representation and the SVG markup together.",
        "There’s a good reason to leave the workings visible. You can guess what a line does, change it and see whether you were right. If you guessed wrong, you still have the little example in front of you. You don’t have to go digging through a whole program to find the bit that drew the circle."
      ]
    },
    {
      "heading": "Put one number in charge of a window",
      "paragraphs": [
        "Our little version uses a different drawing and runs in a browser, without Emacs. In the demo linked below, changing cx moves the centre of the circle sideways. The diagonal lines stay fixed. Watch which line disappears at one edge and which one comes in at the other.",
        "That is the whole toy. Ochs’s own examples go further: he reuses groups of shapes and marks the control points of a curve. Start with his short clips if you want to follow those experiments without installing anything."
      ]
    }
  ],
  "heroImage": {
    "src": "/art/one-line-window.svg",
    "alt": "A circular window reveals cobalt diagonal lines over a faint ruled field.",
    "caption": "One moving window, one stationary drawing. Original Toolglass plate, inspired by Eduardo Ochs’s Emacs SVG demonstrations.",
    "width": 720,
    "height": 420,
    "placement": "aside"
  },
  "sourcesHeading": "The original bench",
  "sourcesIntro": "Eduardo Ochs made the Emacs experiment. The drawing and browser toy here are Toolglass’s own, inspired by his way of teaching through runnable examples. We read his demonstration notes; we didn’t install or test his Emacs package.",
  "sources": [
    {
      "label": "Eduardo Ochs: demos and project notes",
      "href": "https://anggtwu.net/2026-eepitch-svg.html#demos"
    },
    {
      "label": "Eduardo Ochs: A (sort of) REPL for learning SVG, EmacsConf 2026",
      "href": "https://emacsconf.org/2026/talks/svg/"
    }
  ],
  "relatedReading": [
    {
      "title": "Move the window",
      "href": "/tortoise/one-line/",
      "description": "Change one SVG attribute and see what moves."
    },
    {
      "title": "The Tortoise",
      "href": "/tortoise/",
      "description": "Toolglass’s own programmable drawing bench."
    }
  ]
};
