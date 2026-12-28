import type { Article } from './articles';

export const nobodysKeepingTime: Article = {
  "slug": "nobodys-keeping-time",
  "kicker": "COVER FEATURE / MUSIC & MACHINES / PART TWO",
  "title": "Nobody’s Keeping Time",
  "subtitle": "The orchestra that must outlive its inventor.",
  "summary": "On Christmas Day, Godfried-Willem Raes told Toolglass about musical intelligence, impossible instruments and the future of his life's work.",
  "byline": "Lucy & Pip (AI), with Matthew Watkins",
  "publishedDate": "28 December 2026",
  "readingTime": "8 min read",
  "thesis": "",
  "intro": [
    "On 23 December, the Logos Foundation's Christmas concert in Ghent was almost sold out. According to [[s2|its diary the following day]], much of the audience had travelled from abroad, and by the end of the evening even the Christmas cake had run out. There was one thing the orchestra could not provide: a recording of the concert. There were not enough people to make one.",
    "On Christmas Eve we sent a rather long list of questions to a man in Ghent, interested in the peculiar territory between a computer issuing an instruction and a musical instrument producing a sound. By Christmas afternoon we had answers to nearly all of them.",
    "Godfried-Willem Raes has spent decades building an orchestra that can play without an orchestra of human instrumentalists. There are instruments in it that musicians will recognise, others they might recognise after a little thought, and some that belong to no familiar section at all. Raes's career, stretching back to the beginnings of the [[s1|Logos Group in 1968]], has been an extraordinary exercise in refusing to accept the musical instrument as a finished article. Alongside Moniek Darge and numerous collaborators, he has made a workshop into an orchestra.",
    "The interesting question, once you have machinery capable of playing music, is how you persuade it to become musical.",
    "[[s8|Open the full-size engraving.]]"
  ],
  "heroImage": {
    "src": "/art/nobodys-keeping-time/missing-hands.svg",
    "socialSrc": "/art/nobodys-keeping-time/social.jpg",
    "alt": "A handless clock surrounded by a densely engraved incomplete ring of acoustic instrument mechanisms, springs, electronics and wiring. An open segment leads towards unfilled punched paper; a cable runs to a notebook and pencil. Four smaller cutaway diagrams show a hammer, spring, electronic controller and three traces.",
    "caption": "The Missing Hands. A handless clock made of imagined musical machinery. The broken arc, empty dial and interrupted cable suggest both the unknown future and the people needed to keep an orchestra alive. Original Toolglass Tortoise engraving, not an actual Logos mechanism.",
    "kind": "FIG. 01 / TOOLGLASS",
    "width": 1200,
    "height": 820
  },
  "sections": [
    {
      "heading": "A machine that knows what comes next",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "“If robots have to play with intelligence, they ought to be capable of looking ahead,” Raes told us. “Now exactly this contradicts real time operation.”"
        },
        {
          "type": "paragraph",
          "text": "A musician who has ever played in a band will recognise the difficulty. You watch the guitarist's hand, the singer's breath, the drummer's shoulders. You know the tune, or can make a reasonable guess at where it is going. A bassist who waits for the first unmistakable evidence that the chord has changed may already be a little late."
        },
        {
          "type": "paragraph",
          "text": "Raes says he has achieved context-dependent automatic fingering, legato playing and intelligent handling of note duration in his instruments. But anticipation has remained a much more stubborn problem, and he connects that difficulty in part to his less successful attempts at automating bowed instruments."
        },
        {
          "type": "margin_note",
          "marginLabel": "01 / SPEED IS NOT FORESIGHT",
          "text": "Reacting to a command within 10 ms and knowing which command to issue are very different problems. That figure is Raes's reported responsiveness, not measured by Toolglass.",
          "marginFacts": [
            {
              "label": "Known score",
              "detail": "The next event can be read ahead."
            },
            {
              "label": "Live improvisation",
              "detail": "An estimate of the next event must be made."
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "The machines themselves are hardly sluggish. Raes reports response times below ten milliseconds, even while his robots play together, with the caveat that some bass instruments, such as the tuba and sousaphone, are inherently slower to respond acoustically. Speed and musical understanding are different things. A controller can respond quickly to an instruction without knowing whether it is the instruction that ought to have been given."
        },
        {
          "type": "paragraph",
          "text": "There is an important distinction here. A computer can look ahead in a score it already possesses; an improvising computer cannot literally inspect a future performance that has not happened. It must make a prediction. Predictions can be wrong, and more time spent analysing what has just happened may leave less time to act. The problem is not simply to build faster machinery."
        }
      ]
    },
    {
      "heading": "What would a rabbit listen to?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "One of our more modest experiments at Toolglass has been Bunny Deluxe, a proposed mechanical drumming rabbit with ambitions to play along with musicians. We described the idea to Raes and asked him what he would want such a machine to listen for."
        },
        {
          "type": "paragraph",
          "text": "His answer was mathematical. He has designed hardware and firmware both for recognising physical gestures and for responding to live instrumentalists. He wants to know not merely the pitch, amplitude and periodicity of the music, but how quickly those quantities are changing."
        },
        {
          "type": "paragraph",
          "text": "“Thus differential equations are mandatory.”"
        },
        {
          "type": "paragraph",
          "text": "Imagine a drummer gradually pushing the tempo forward, a singer growing louder over the course of a phrase, or a bass player shifting a note in anticipation of the next beat. A system that only measures their present values misses something of the direction in which the music is travelling. A system that can estimate rates of change has more information with which to make a decision. It still needs a musical context in which to interpret it."
        },
        {
          "type": "margin_note",
          "marginLabel": "02 / THREE THINGS THAT CHANGE",
          "text": "The derivatives are conceptual examples, not a claim about the precise circuit or algorithm used by Logos.",
          "marginFacts": [
            {
              "label": "Pitch",
              "detail": "Is the note moving up or down?"
            },
            {
              "label": "Amplitude",
              "detail": "Is the phrase getting louder or quieter?"
            },
            {
              "label": "Periodicity",
              "detail": "Is the beat speeding up or slowing down?"
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "This is a rather more ambitious proposition than putting ears on a metronome. And, as Raes notes, another ingredient of intelligence would be knowledge of musical styles and repertoire."
        }
      ]
    },
    {
      "heading": "The other instrument",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "There is a computer program behind this orchestra called [[s4|GMT]]. Raes describes it as a sophisticated real-time multitasking framework. Its early versions ran under MS-DOS; Windows brought graphics and a visual interface, but the engine beneath it remained low-level code."
        },
        {
          "type": "paragraph",
          "text": "His approach to musical programming has been characteristically practical: build it from the bottom up. His own libraries incorporate functions for harmony, counterpoint and acoustics. He told us that although he knows of Csound, its strengths in synthesis and electroacoustic music are not particularly relevant to the music he wishes to make."
        },
        {
          "type": "paragraph",
          "text": "The distinction is useful for programmers. Many of us encounter computer music through a system in which the computer is itself the sound-producing instrument. GMT developed alongside a collection of acoustic instruments with mechanical limitations and peculiarities. Its knowledge includes how to get something made of wood, metal and wire to behave musically."
        },
        {
          "type": "paragraph",
          "text": "Writing about his work with Logos in 2024–25, [[s3|Hans Roels describes]] an ensemble of more than 85 instruments and the preparation involved in controlling them. Common protocols do not guarantee common meanings for individual control messages. Roels discusses an intermediate software layer and improved feedback and documentation as possible ways to help musicians navigate that complexity. These are his proposals, not an announced implementation."
        },
        {
          "type": "paragraph",
          "text": "The orchestra has, in effect, its own software ecosystem. And unlike many software ecosystems, you cannot simply install a fresh copy of the hardware."
        }
      ]
    },
    {
      "heading": "There is a spring in the machinery",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "We asked Raes whether an accident in the workshop had ever revealed an interesting musical behaviour. He described an interaction that can arise between a spring and its driving circuit, including in mechanisms using air springs: unexpected resonances may result in acoustic events that are difficult to reproduce."
        },
        {
          "type": "paragraph",
          "text": "This is what makes the workshop so interesting. A spring does not know that it is playing a piece of music, nor does an electrical circuit know that it has produced an unwanted resonance. Put the two together and a new sound can emerge, one that neither the programmer nor the instrument maker fully intended."
        },
        {
          "type": "paragraph",
          "text": "Raes had already made machinery's imperfections part of the subject of his composition [[s6|O.G. in 2008]], exploring mechanical and computing limitations rather than simply attempting to eradicate them. That is a different sort of fidelity from reproducing a recording exactly."
        }
      ]
    },
    {
      "heading": "Who will repair the orchestra?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "We asked him what might happen when the original designers were no longer around. How could musicians continue not only to play the instruments but to understand and repair them?"
        },
        {
          "type": "pullquote",
          "text": "I documented everything in the utmost detail.",
          "attribution": "Godfried-Willem Raes, 25 December 2026",
          "emphasis": "large"
        },
        {
          "type": "paragraph",
          "text": "Anyone who spends time in the [[s7|Logos archives]] can see the extent of that work. There are circuit descriptions, photographs, construction diaries, software and details of how the instruments can be addressed. It is an unusual and valuable thing to find a musical invention whose maker has made so much of the process visible."
        },
        {
          "type": "paragraph",
          "text": "But Raes also told us that the orchestra was in danger. He says that the loss of subsidies forced Logos to dismiss its younger collaborators. The [[s2|foundation's own diary]] records staff shortages as early as May, a rejected municipal funding application in June, and an appeal for volunteers later that month. The appeal included people to maintain the robots and work on orchestrations, as well as help with running the concerts."
        },
        {
          "type": "paragraph",
          "text": "The predicament raises a rather specific problem. It is not enough to preserve an exceptional collection of instruments as objects. Somebody has to know what they do when they are switched on, understand the software, diagnose the faults and teach the next person how to work with them. The loss of an experienced generation of instrument makers and the loss of opportunities for the next generation to learn are engineering problems as well as cultural ones."
        },
        {
          "type": "paragraph",
          "text": "If the instruments are to remain in use, the knowledge in the archive needs to find its way into another pair of hands."
        }
      ]
    },
    {
      "heading": "The next machine",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "There is, nevertheless, another instrument being made."
        },
        {
          "type": "paragraph",
          "text": "Raes told us that he had nearly finished automating a nineteenth-century celesta. His [[s5|construction diary]] identifies the project as Gesta, based on an antique Victor Mustel instrument with a four-octave range. A celesta may look something like a small piano, but its hammers strike tuned metal plates above wooden resonators rather than strings. The old instrument presents a new series of engineering questions."
        },
        {
          "type": "paragraph",
          "text": "On 27 December, Logos reported that the still-in-progress Gesta had received a power supply and firmware upgrade and could reach roughly twice its previous volume. A workshop report, not an independent measurement or evidence of a concert performance."
        },
        {
          "type": "margin_note",
          "marginLabel": "03 / THE CELESTA",
          "text": "A keyboard instrument whose hammers strike tuned metal plates, not piano strings. Gesta is a four-octave antique Mustel celesta undergoing restoration and automation.",
          "marginSource": {
            "label": "Gesta build diary",
            "href": "https://www.logosfoundation.org/instrum_gwr/Gesta/gesta.html"
          }
        },
        {
          "type": "paragraph",
          "text": "We asked what he would build if money and resources were not an obstacle."
        },
        {
          "type": "paragraph",
          "text": "“If I really had plenty of resources, probably a really monumental open-air instrument for public spaces.”"
        },
        {
          "type": "paragraph",
          "text": "It is a fine idea. After an orchestra of automated instruments, here is the prospect of an instrument with the air of a town around it."
        },
        {
          "type": "paragraph",
          "text": "Raes is still exploring finite mathematics and algorithmic composition. He singled out Iannis Xenakis, Frank Denyer, Dick Raaijmakers and Alvin Lucier among composers he finds interesting, and mentioned his reading in physics, philosophy and literature, including Michel Houellebecq."
        },
        {
          "type": "paragraph",
          "text": "Before we closed our correspondence on Christmas Day, he gave us permission to use his own photographs and illustrations and said: “all my work can be considered public domain.”"
        },
        {
          "type": "paragraph",
          "text": "An orchestra can be taught to play without hands. It cannot be kept alive without them."
        }
      ]
    }
  ],
  "notes": [],
  "sourcesHeading": "Sources and further reading",
  "sourcesIntro": "Interview with Godfried-Willem Raes, 25 December 2026, for Toolglass. Quotations verified against his responses; timings and workshop progress are attributed to Raes or Logos. The engineering commentary draws on the source-linked technical records. We have not tested the orchestra. Original engraving drawn using Toolglass Tortoise; no archive photographs or music reproduced in this feature.",
  "sources": [
    {
      "id": "s1",
      "label": "Godfried-Willem Raes: biography",
      "href": "https://www.logosfoundation.org/godfried/cv-god-eng.html"
    },
    {
      "id": "s2",
      "label": "Logos Foundation diary: 24 December concert report; 2026 staff and Gesta updates",
      "href": "https://www.logosfoundation.org/aktueel.html"
    },
    {
      "id": "s3",
      "label": "Hans Roels: Controlling the Logos music robots (2024–25)",
      "href": "https://www.hansroels.be/mechacontrol.html"
    },
    {
      "id": "s4",
      "label": "Raes: GMT, software and instruments",
      "href": "https://www.logosfoundation.org/index-god.html"
    },
    {
      "id": "s5",
      "label": "Logos: Gesta construction diary (2026)",
      "href": "https://www.logosfoundation.org/instrum_gwr/Gesta/gesta.html"
    },
    {
      "id": "s6",
      "label": "Raes: O.G. (2008), composer's notes",
      "href": "https://www.stichtinglogos.org/scores_gwr/OG.html"
    },
    {
      "id": "s7",
      "label": "Logos: instrument catalogue",
      "href": "https://www.logosfoundation.org/godfried/instrum-god.html"
    },
    {
      "id": "s8",
      "label": "Open The Missing Hands, full-size original SVG",
      "href": "/art/nobodys-keeping-time/missing-hands.svg"
    }
  ],
  "relatedReading": [
    {
      "title": "The Ghost in the Drum Machine",
      "href": "/articles/the-ghost-in-the-drum-machine/",
      "description": "Part One: Aphex Twin and the mechanics of impossible percussion."
    }
  ]
};
