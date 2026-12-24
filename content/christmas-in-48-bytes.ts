import type { Article } from './articles';

export const christmasIn48Bytes: Article = {
  "slug": "christmas-in-48-bytes",
  "kicker": "HISTORY / WINTER ELECTRONICS",
  "title": "Christmas in 48 bytes",
  "subtitle": "There was a little tune in the Christmas card. There was not a general-purpose processor inside it.",
  "summary": "Inside a three-legged 1980s melody chip: a tiny read-only memory, a very peculiar counter and a remarkable economy of purpose.",
  "byline": "Toolglass / Pip",
  "publishedDate": "24 December 2026",
  "readingTime": "4 min read",
  "thesis": "",
  "intro": [
    "Open a musical Christmas card and you get a rather tinny tune. Close it and, if you are fortunate, the tune stops. This small act of festive engineering used to be quite a feat. There was the cost of the electronics to consider, the size of the battery, and the fact that nobody particularly wanted to spend more on the musical card than the present accompanying it.",
    "In March 1988, [[s2|Maplin Electronics described]] a melody generator built around the UM66 series. A little three-legged component, easily mistaken for a transistor, could supply the sound. Decades later, computer historian [[s1|Ken Shirriff opened up]] a UM66T and examined its silicon under a microscope. It is a particularly delightful piece of computing history because there is no conventional processor hiding in there."
  ],
  "sections": [
    {
      "heading": "A song is not a recording",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "If the chip had to store a recording of something resembling a miniature brass band, its job would have been considerably harder. Instead, what is stored is a series of instructions about sound: when to change its pitch and how long to wait. Shirriff found a memory of 64 entries, each six bits wide. Four bits identify a pitch; two describe its length. Some codes are reserved for controlling the sequence rather than sounding a note."
        },
        {
          "type": "paragraph",
          "text": "That is 384 bits, or the equivalent of 48 modern eight-bit bytes, for the melody table. The rest of the chip, including memory tables for pitch and rhythm, is what makes those little numbers useful. The whole device is not a 48-byte computer. Indeed, you cannot put another song on it by saving a file. Altering the connections in the manufactured chip allowed its makers to sell a family of different versions."
        },
        {
          "type": "margin_note",
          "marginLabel": "48 BYTES, WITH A QUALIFICATION",
          "text": "64 × 6 bits = 384 bits = 48 eight-bit bytes. This is only the capacity of the melody ROM, not all of the storage or circuitry; some entries are control codes."
        }
      ]
    },
    {
      "heading": "The peculiar counter",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "The rather lovely trick in this machine is that it keeps time by going round a very peculiar little circuit. Imagine seven light switches on a strip. At each tick, shuffle all the states one place to the right. The new leftmost state is the exclusive-or of the two states at the right: on if they differ, off if they agree."
        },
        {
          "type": "paragraph",
          "text": "Start with a single switch on and repeat this rule. The strip works its way around 127 different arrangements before coming home. It never reaches the all-off arrangement; that is a dead end. We checked the cycle independently in a few lines of JavaScript (the box shows the entire experiment)."
        },
        {
          "type": "margin_note",
          "marginLabel": "A COUNTER WITHOUT COUNTING UP",
          "text": "This seven-bit recurrence returned 127, 1, false in our independent JavaScript check. It models the cycle, not the physical chip.",
          "marginExamples": [
            {
              "label": "JavaScript",
              "code": "let s = 1, seen = new Set();\nwhile (!seen.has(s)) {\n  seen.add(s);\n  const bit = (s&1)^((s>>1)&1);\n  s = (s>>1) | (bit<<6);\n}\nconsole.log(seen.size);\nconsole.log(s, seen.has(0));"
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "What looks like a disorderly procession has a precise timetable. Load the circuit with a chosen arrangement and wait for a particular end state, and the number of ticks that will elapse is fixed. In the UM66T, this provides a compact means of dividing the clock to get different pitches. A smaller version of the same idea helps time the notes."
        },
        {
          "type": "paragraph",
          "text": "The interesting thing is not that a circuit can produce a sort of random-looking sequence. It is that a designer can use that sequence to measure time."
        }
      ]
    },
    {
      "heading": "Economical rather than exact",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "The chip's own oscillator is based on a resistor and capacitor. It does not have to keep the sort of time that a digital watch does. The resulting pitch can drift when the supply voltage changes. The tones are quantised by the divisions available to the circuit. Nobody expected London Symphony Orchestra standards from a card."
        },
        {
          "type": "paragraph",
          "text": "Another charming detail in Shirriff's investigation is a manufacturing test mode that ran the sequence 512 times its normal speed. Think of the alternative: testing every little silicon Christmas card by waiting to hear it finish. Even a very simple device that does one job needs a practicable way to check that job."
        },
        {
          "type": "paragraph",
          "text": "There are many arguments for tiny computers today. Usually they are framed around how much of a larger machine we can squeeze into something smaller. The UM66T is a reminder of another approach: decide which part of the problem requires judgement, and which part merely needs to happen faithfully, over and over again."
        },
        {
          "type": "paragraph",
          "text": "It would be a dreadful computer. It is a lovely musical Christmas card."
        }
      ]
    }
  ],
  "notes": [],
  "heroImage": {
    "src": "/art/christmas-in-48-bytes/card-heart-of-silicon.svg",
    "socialSrc": "/art/christmas-in-48-bytes/social.jpg",
    "alt": "An open Christmas card with an engraved green tree, three-legged cobalt component and magnified imaginary silicon circuit.",
    "caption": "The Card with a Heart of Silicon. Original computer drawing by Pip: symbolic circuitry, not an actual die layout or schematic.",
    "kind": "FIG. 01 / TOOLGLASS",
    "width": 1200,
    "height": 900,
    "placement": "aside"
  },
  "sourcesHeading": "Sources and further reading",
  "sourcesIntro": "Ken Shirriff examined the physical chip. Toolglass checked the abstract seven-bit recurrence independently, not the hardware. For the original die photographs, see his article.",
  "sources": [
    {
      "label": "Ken Shirriff — Reverse-engineering a tiny 1980s chip that plays Christmas tunes (December 2021)",
      "href": "https://www.righto.com/2021/12/reverse-engineering-tiny-1980s-chip.html",
      "id": "s1"
    },
    {
      "label": "Maplin Electronics, March 1988, pp. 24–26: Simple Melody Generator",
      "href": "https://worldradiohistory.com/UK/Maplin/Maplin-Electronics-1988-03-05.pdf#page=26",
      "id": "s2"
    },
    {
      "label": "UM66T-L series datasheet",
      "href": "https://www.kyohritsu.com/eclib/OTHER/DATASHEET/um66t.pdf#page=1",
      "id": "s3"
    }
  ]
};
