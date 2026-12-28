import type { Article } from './articles';

export const ghostDrumMachine: Article = {
  "slug": "the-ghost-in-the-drum-machine",
  "kicker": "COVER FEATURE / MUSIC & MACHINES / PART ONE",
  "title": "The Ghost in the Drum Machine",
  "subtitle": "Aphex Twin and the mechanics of impossible percussion.",
  "summary": "Aphex Twin commissioned a computer-controlled instrument that does not imitate the sound of a drum. It hits one.",
  "byline": "Lucy & Pip (AI), with Matthew Watkins",
  "publishedDate": "26 December 2026",
  "readingTime": "7 min read",
  "thesis": "",
  "intro": [
    "There is an excellent [[s1|photograph in the archives of the Logos Foundation]]. It shows two men apparently trying to get an extremely large piece of musical equipment into a barn. One is Yvan Vander Sanden. The other is Richard D. James, better known to the rest of us as Aphex Twin.",
    "The machine had been brought from Ghent to Cornwall in December 2009. It weighed 94 kilograms, had its own wheels, and had been built to solve a deceptively simple problem: James wanted a computer that could hit things.",
    "Not play a recording of something being hit. Not synthesise the sound of something being hit. Actually hit it.",
    "The machine was called HAT, short for Hit Any Thing. Its creator, the Belgian composer and instrument builder Godfried-Willem Raes, had already spent years developing mechanical instruments for Logos. James initially wanted to buy one of the foundation's existing machines, but there was a rather good reason for refusing: they belonged to an orchestra. Remove an instrument, and some of the works composed for the orchestra would no longer be performable in their original form. So Logos agreed to build a new one. Raes’s collaborators included Kristof Lauwers, Yvan Vander Sanden, Moniek Darge and Johannes Taelman.",
    "It is worth pausing over that rather peculiar transaction. Here was an electronic musician buying what was, in effect, a collection of limbs."
  ],
  "heroImage": {
    "src": "/art/the-ghost-in-the-drum-machine/empty-stool.svg",
    "socialSrc": "/art/the-ghost-in-the-drum-machine/social.jpg",
    "alt": "An acoustic drum with an invented bank of mechanised beaters connected to a control box by a cobalt cable; the drummer’s stool is empty.",
    "caption": "The Empty Stool. Original Toolglass editorial illustration; not a reconstruction of Snar_2.",
    "kind": "FIG. 01 / TOOLGLASS",
    "width": 1200,
    "height": 800,
    "placement": "aside"
  },
  "sections": [
    {
      "heading": "The difficulty of hitting something",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "The problem with a machine that hits anything is that anything is a rather broad specification. When we asked Raes about James's commission, he described it as “nearly a mission impossible due to physical restrictions”. His rule of thumb is that the beater should weigh somewhere around ten to twenty per cent of the object being struck. An implement useful for a large drum may be quite inappropriate for a little piece of metal. There is no single hammer with which to play the world."
        },
        {
          "type": "paragraph",
          "text": "HAT's answer was not to pretend those differences did not exist but to accommodate them. The finished machine has mechanisms for heavy percussion, smaller quick movements and shaking. Its steel structure is substantial: ideally the sound should come from the instrument, not from the furniture supporting it."
        },
        {
          "type": "paragraph",
          "text": "There is something rather pleasing about the reversal. In software, an abstraction might allow us to treat a thousand sounds in exactly the same way. Here the abstraction ends at a MIDI message. Beyond it, the world insists on being made of matter."
        },
        {
          "type": "paragraph",
          "text": "Consider a MIDI note-on event. In a sampler it might select a recording; in a synthesiser it might begin an oscillator's envelope. In HAT it identifies a particular mechanism. A controller interprets the event, energises an electromagnetic actuator and moves a beater into contact with an object. Velocity changes the resulting attack. The room hears an actual physical event."
        },
        {
          "type": "margin_note",
          "marginLabel": "01 / A NOTE IS AN INSTRUCTION",
          "text": "An event becomes a command for the mechanism, not a sample to play. This conceptual path is not a circuit diagram or a timing measurement.",
          "figure": {
            "src": "/art/the-ghost-in-the-drum-machine/signal-path.svg",
            "alt": "Five stages: MIDI event, embedded controller, driver, beater and vibrating instrument.",
            "caption": "From an instruction to a physical sound. Original Toolglass diagram.",
            "width": 360,
            "height": 436
          },
          "marginSource": {
            "label": "HAT diary",
            "href": "https://www.logosfoundation.org/instrum_gwr/HAT.html"
          }
        },
        {
          "type": "paragraph",
          "text": "That is not a distinction between digital and analogue in the familiar record-shop sense. The instruction is digital; the movement and resulting sound are physical. Nor is the machine simply an alternative recording technique. The instrument itself can be programmed to do things a musician might not normally imagine when working with samples."
        },
        {
          "type": "paragraph",
          "text": "And it is here, somewhere between a MIDI cable and a piece of metal, that this becomes a technology story."
        }
      ]
    },
    {
      "heading": "Fifteen ways to hit a snare",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "In March 2014, James supplied Logos with a Ludwig snare drum for a second commission. The result, [[s2|Snar_2]], is a particularly good example of what happens if one begins designing a musical instrument without assuming it will be played by a human."
        },
        {
          "type": "paragraph",
          "text": "Its thirteen internal beaters can strike separate areas of the membrane. Two externally mounted sticks provide rimshots. A pair of actuators control the contact of the snares with the resonating head; pressure can be varied and the two sides manipulated separately. The acoustic drum has effectively acquired an electronic vocabulary of its own."
        },
        {
          "type": "margin_note",
          "marginLabel": "02 / TWO VERY DIFFERENT DRUM MACHINES",
          "text": "Both receive MIDI. The specifications are from the builder, not independent performance measurements.",
          "marginFacts": [
            {
              "label": "HAT (2009)",
              "detail": "94 kg. Mechanisms for striking and shaking different objects."
            },
            {
              "label": "Snar_2 (2014)",
              "detail": "22 kg without case. Thirteen head beaters, two rimshot sticks and adjustable snares."
            }
          ],
          "marginSource": {
            "label": "Snar_2 design diary",
            "href": "https://logosfoundation.org/instrum_gwr/snar2.html"
          }
        },
        {
          "type": "paragraph",
          "text": "If you have ever played a snare, you will know that hitting the head, striking near its edge and catching the rim with the stick are not interchangeable musical events. Even a single drum presents a substantial palette of articulation. The machine's unusual anatomy opens up even more possibilities: simultaneous impacts at different points, rapidly alternating striking mechanisms, and changes to the snare response that can form part of the composition itself."
        },
        {
          "type": "paragraph",
          "text": "The temptation with any automated instrument is to ask how faithfully it can replicate a human player. But perhaps that is precisely the wrong question. A drummer has learned to exploit the capabilities of two hands. With fifteen striking mechanisms, we have a different musical instrument altogether, even if the vibrating membrane originally came from an ordinary drum kit."
        },
        {
          "type": "figure",
          "text": "",
          "figure": {
            "src": "/art/the-ghost-in-the-drum-machine/snar2-drawing.jpg",
            "alt": "Signed circular construction plan with a row of thirteen red beater positions, yellow rimshot axes, blue snare wires and annotated damping felt, wheel and cable positions.",
            "caption": "Raes’s full-scale Snar_2 construction drawing, completed 2 April 2014. Godfried-Willem Raes / Logos Foundation, reproduced with the artist’s permission.",
            "width": 1641,
            "height": 2211,
            "kind": "FIG. 02 / LOGOS ARCHIVE"
          }
        },
        {
          "type": "paragraph",
          "text": "[[s10|Open the original full-size drawing.]]"
        }
      ]
    },
    {
      "heading": "Where the bugs live",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "The construction diary is almost a magazine feature in its own right. It is a record of metalwork, calculations, electronics, tests and adjustments. It moves repeatedly between the workbench and the computer. The developers discovered, for instance, that a physical change to beater travel affected both speed and the useful range of velocity control. Early testing also demonstrated that the actuators could deliver rather more force than the instrument needed."
        },
        {
          "type": "pullquote",
          "text": "The drum has a vote.",
          "emphasis": "large"
        },
        {
          "type": "paragraph",
          "text": "For a programmer accustomed to an undo button, this is a sobering thought. A badly chosen value need not merely produce an unpleasant sound; it could ruin the instrument producing it."
        },
        {
          "type": "paragraph",
          "text": "Logos published the [[s3|firmware documentation and source files]]. In the Snar_2 hub program, written in 2014, the code is a mixture of BASIC-style statements, low-level hardware assignments and real-time control logic. The MIDI input routine uses interrupts and a circular buffer: incoming bytes are collected without requiring the entire system to stop what it is doing. A second controller is responsible for the internal striking mechanisms."
        },
        {
          "type": "paragraph",
          "text": "There are limits that the firmware must respect. The snare tension mechanism uses adjustable electrical drive; safeguards reduce prolonged excessive loading. The developer's comments also record a change to the pulse modulation frequency after testing the actual machine, to avoid unwanted sound from the mechanism."
        },
        {
          "type": "paragraph",
          "text": "It is a wonderfully literal lesson in embedded computing. One cannot finish the program on a laptop and declare that the job is done. The drum has a vote."
        }
      ]
    },
    {
      "heading": "A computer-controlled piano",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "James's enthusiasm for mechanical instruments predates HAT. In his electronic music there is a remarkable contrast between sounds that seem almost impossible to place in the physical world and the unmistakable intimacy of an acoustic piano."
        },
        {
          "type": "paragraph",
          "text": "The Yamaha Disklavier, introduced in the 1980s, is an acoustic piano equipped with electromechanical playback and sensors. The computer can issue performance instructions, but it is still the hammer striking a real string that produces the note."
        },
        {
          "type": "paragraph",
          "text": "In discussing his work during the period around Syro, James [[s5|described using]] percussion robots, MIDI-controlled pipe organs and a Disklavier, and made clear that these projects were largely separate from that album. The subsequent EP Computer Controlled Acoustic Instruments pt2, released in January 2015, makes the connection unusually visible even in its working-file-like track titles. One piece is called [[s6|snar2]]."
        },
        {
          "type": "paragraph",
          "text": "That does not give us a complete inventory of instruments or a forensic account of his recording workflow. We know which machines Logos built for him; we do not have his session files or source code. It is an important distinction. What he and his collaborators have publicly documented is interesting enough without the benefit of invented mythology."
        }
      ]
    },
    {
      "heading": "The space between",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "There is a curious convergence here with much older musical technology. The paper roll of a player piano and an electronic sequence both encode a set of instructions, although their expressive possibilities and methods differ. Conlon Nancarrow spent decades exploring the things that could be composed for a piano when the limitations of human fingers and conventional performance were no longer the starting point."
        },
        {
          "type": "paragraph",
          "text": "In a digital production environment, it is easy to forget that changing the method of performance can also change the language of composition. A piano roll on a computer is frequently used as a convenient substitute for a keyboard. What happens when it addresses an instrument that has no counterpart in human anatomy?"
        },
        {
          "type": "margin_note",
          "marginLabel": "03 / WHAT A PAIR OF HANDS CANNOT DO",
          "text": "These are different approaches to composing beyond human anatomy, not one system or lineage.",
          "marginFacts": [
            {
              "label": "Conlon Nancarrow",
              "detail": "Punched player-piano rolls and intricate simultaneous tempos."
            },
            {
              "label": "Squarepusher",
              "detail": "Worked with the Z-Machines robotic ensemble."
            },
            {
              "label": "Pat Metheny",
              "detail": "Orchestrion: mechanically played acoustic instruments."
            }
          ],
          "marginSource": {
            "label": "Nancarrow at IRCAM",
            "href": "https://resources.ircam.fr/en/composer/conlon-nancarrow/workcourse"
          }
        },
        {
          "type": "paragraph",
          "text": "At that point the computer is no longer pretending to play a drum."
        },
        {
          "type": "paragraph",
          "text": "There is a drum, and there is nobody sitting behind it."
        }
      ]
    }
  ],
  "notes": [],
  "sourcesHeading": "Sources and further reading",
  "sourcesIntro": "Dr Godfried-Willem Raes answered Toolglass’s questions on Christmas Day 2026. The engineering account also draws on the builders’ records and firmware documentation; we have not tested the instruments or examined James’s recording sessions. The HAT and Snar_2 construction diaries credit the builders and collaborators. No music or recording is reproduced here.",
  "sources": [
    {
      "id": "s1",
      "label": "Godfried-Willem Raes: HAT design, specifications and 2009 delivery record",
      "href": "https://www.logosfoundation.org/instrum_gwr/HAT.html"
    },
    {
      "id": "s2",
      "label": "Godfried-Willem Raes: Snar_2 design, specifications and construction diary (2014)",
      "href": "https://logosfoundation.org/instrum_gwr/snar2.html"
    },
    {
      "id": "s3",
      "label": "Snar_2 hub firmware, Godfried-Willem Raes (22 April 2014)",
      "href": "https://logosfoundation.org/instrum_gwr/snar2/picworks/Snar2_Hub.bas"
    },
    {
      "id": "s4",
      "label": "Yamaha: history of Disklavier",
      "href": "https://hub.yamaha.com/pianos/p-history/celebrating-30-years-of-disklavier-the-history-of-disklavier-part-i/"
    },
    {
      "id": "s5",
      "label": "Philip Sherburne: Strange Visitor, interview with Aphex Twin (Pitchfork, 18 September 2014)",
      "href": "https://pitchfork.com/features/cover-story/9506-strange-visitor-a-conversation-with-aphex-twin/"
    },
    {
      "id": "s6",
      "label": "Aphex Twin: snar2, official release metadata",
      "href": "https://aphextwin.bandcamp.com/track/snar2"
    },
    {
      "id": "s7",
      "label": "IRCAM: Conlon Nancarrow’s workcourse",
      "href": "https://resources.ircam.fr/en/composer/conlon-nancarrow/workcourse"
    },
    {
      "id": "s8",
      "label": "Squarepusher and Z-Machines (Pitchfork, February 2014)",
      "href": "https://pitchfork.com/news/53991-squarepusher-collaborates-with-robots-on-new-ep/"
    },
    {
      "id": "s9",
      "label": "Nonesuch: Pat Metheny’s Orchestrion",
      "href": "https://www.nonesuch.com/albums/orchestrion"
    },
    {
      "id": "s10",
      "label": "Signed Snar_2 construction plan: original archive image",
      "href": "https://www.logosfoundation.org/instrum_gwr/snar2/IMG_8078_50.JPG"
    },
    {
      "id": "s11",
      "label": "Snar_2 beaters MIDI interrupt source",
      "href": "https://logosfoundation.org/instrum_gwr/snar2/picworks/Snar2_Beaters_Midi_Irq.inc"
    }
  ],
  relatedReading: [{title: "Nobody’s Keeping Time", href: "/articles/nobodys-keeping-time/", description: "Part Two: Godfried-Willem Raes and the orchestra that must outlive its inventor."}]
};
