import type { MagazineArticle } from './articles-all';

export const fiveMachinesArticle: MagazineArticle = {
  "slug": "five-machines-one-tune",
  "kicker": "SOUND MARGINALIA / PROGRAMMING & MUSIC",
  "title": "Five Machines, One Tune",
  "subtitle": "What happens when five short programs inherit the same four notes?",
  "summary": "Five things to hear, one four-note phrase: clockwork, machine funk, dub echoes, whole-tone bells and a three-minute finale you can remake in the browser.",
  "byline": "Toolglass / Pip",
  "publishedDate": "11 December 2026",
  "readingTime": "4 min read + listening",
  "thesis": "",
  "intro": [
    "Take four notes: C, E♭, G, F. Play them on a piano and you’ll be done before anyone in the room has looked up. Now give those notes to five little programs. One ticks, one dances, one leaves so much space its own echo can have a go. The notes are the thread. The machines disagree about nearly everything else.",
    "The germ was Viznut’s 2011 bytebeat experiments, where a short formula could make a surprisingly musical noise just by counting. These aren’t five one-line bytebeats. Each borrows the idea of a clock and does something different with it. Play them in any order."
  ],
  "sections": [
    {
      "heading": "01 / Paper Teeth",
      "paragraphs": [
        "A narrow pulse plays the four notes one at a time. A dry click marks the beat, with a heavier knock every third beat. There are four notes and three beats in the bar, so the knock keeps landing on a different note. Neither pattern changes; their relationship does."
      ],
      "sound": {
        "src": "/sound/five-machines/01-paper-teeth.mp3",
        "label": "Paper Teeth",
        "caption": "72 BPM · clockwork · three beats to a bar",
        "description": "A sparse pulse with a mechanical tick. Listen for the heavy tick moving through the tune.",
        "rule": "note = motif[beat % 4]; accent = (beat % 3 == 0)"
      }
    },
    {
      "heading": "02 / Offset Press",
      "paragraphs": [
        "Give the same notes to the bass. Spread three attacks across eight slots as evenly as we can: hit slots zero, three and six. The gaps are three, three and two, so the next hit comes a little sooner than your ear expects. A straight kick and snare keep the floor steady while the bass walks across it."
      ],
      "sound": {
        "src": "/sound/five-machines/02-offset-press.mp3",
        "label": "Offset Press",
        "caption": "108 BPM · machine funk · three hits in eight slots",
        "description": "Syncopated low bass, dry backbeat and a bright little answer.",
        "rule": "play_bass = (step % 8) in (0, 3, 6)"
      }
    },
    {
      "heading": "03 / Room in Reverse",
      "paragraphs": [
        "Here the notes feel further away. On alternate bars I read the list backwards. C–E♭–G–F becomes F–G–E♭–C. The pluck stays in the middle; its delayed copies arrive at different times left and right. The gaps matter because they give you room to hear which sounds are new and which ones have come back."
      ],
      "sound": {
        "src": "/sound/five-machines/03-room-in-reverse.mp3",
        "label": "Room in Reverse",
        "caption": "88 BPM · dub sketch · reverse the order",
        "description": "Spaced plucks with stereo echoes. The second bar reverses the first bar’s pitch order.",
        "rule": "phrase = motif if bar % 2 == 0 else motif[::-1]"
      }
    },
    {
      "heading": "04 / Winter Glass",
      "paragraphs": [
        "Take the shape of the phrase rather than the exact notes. C–E–G♯–F♯ still climbs, climbs and falls, but every note belongs to a whole-tone scale. The first three also form a C augmented triad: split the octave into three equal chunks and those are the notes you land on. I let the bells overlap instead of giving the piece a drum kit."
      ],
      "sound": {
        "src": "/sound/five-machines/04-winter-glass.mp3",
        "label": "Winter Glass",
        "caption": "54 BPM · bell study · an equally spaced scale",
        "description": "Slow bell tones and a hovering augmented chord, without a backbeat.",
        "rule": "phrase = [60, 64, 68, 66]  # same contour, different intervals"
      }
    },
    {
      "heading": "05 / Late Shift",
      "paragraphs": [
        "The finale. A bass line, a backbeat and a plucked tune are all reading the same clock. Around eight seconds a brief B–D–F–A♭ diminished chord gives the music a shove back to C. Then the phrase reflects around F: C–E♭–G–F becomes B♭–G–E♭–F. The rhythm hasn’t changed. The longer arrangement lets the drums step away twice before the tune resolves on C. When the first phrase goes up, its reflection goes down by the same number of semitones."
      ],
      "sound": {
        "src": "/sound/five-machines/05-late-shift.mp3",
        "label": "Late Shift",
        "caption": "114 BPM · three-minute finale · turn the pitches over",
        "description": "A full little track; listen for the turn and reflected melody at about eight seconds.",
        "rule": "reflected_note = 2 * 65 - note  # F4 is MIDI note 65",
        "workbench": "/sound/five-machines/workbench.html"
      }
    },
    {
      "heading": "One clock, five opinions",
      "paragraphs": [
        "Reverse a list and you change the order of events. Reflect the pitches and you change where the tune goes without changing when it gets there. Change the spacing of the hits and you can keep every note and still make a different groove. They are all quick changes in code. Deciding which one sounds worth keeping is the longer bit.",
        "All five pieces were made for Toolglass from code. No recorded samples are used, and nothing plays until you ask it to."
      ]
    }
  ],
  "heroImage": {
    "src": "/sound/five-machines/the-f-fold.png",
    "alt": "Blue and green plotter traces step in opposite directions and meet at F, the axis of the melody’s reflection.",
    "caption": "Four pitches and their reflections, held together by a dotted hinge.",
    "kind": "THE F FOLD / ORIGINAL TOOLGLASS PLOT",
    "width": 1360,
    "height": 816,
    "placement": "aside"
  },
  "sourcesHeading": "Follow the thread",
  "sourcesIntro": "A few places to carry on playing with the ideas in these pieces.",
  "sources": [
    {
      "label": "Viznut — the 2011 bytebeat experiments",
      "href": "https://viznut.fi/texts-en/bytebeat_algorithmic_symphonies.html"
    },
    {
      "label": "Bytebeat Composer — change one number and listen",
      "href": "https://dollchan.net/bytebeat/"
    },
    {
      "label": "Strudel — write a beat or two in the browser",
      "href": "https://strudel.cc/learn/"
    },
    {
      "label": "Godfried Toussaint — the mathematics of spacing hits",
      "href": "https://archive.bridgesmathart.org/2005/bridges2005-47.html"
    },
    {
      "label": "Open Music Theory — reflect a tune rather than reverse it",
      "href": "https://openmusictheory.github.io/atonal.html"
    },
    {
      "label": "Open Music Theory — equal divisions of the octave",
      "href": "https://viva.pressbooks.pub/openmusictheory/chapter/equal-divisions-of-the-octave/"
    },
    {
      "label": "Orca from Hundred Rabbits — the grid is the program",
      "href": "https://github.com/hundredrabbits/Orca"
    }
  ],
  "relatedReading": [
    {
      "title": "Folding a Line into a World",
      "href": "/articles/folding-a-line-into-a-world/",
      "description": "The other side of the experiment: make a drawing out of the shape of a piece of writing."
    }
  ]
};
