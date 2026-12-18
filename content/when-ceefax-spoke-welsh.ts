import type { Article } from './articles';

export const ceefaxWelsh: Article = {
  "slug": "when-ceefax-spoke-welsh",
  "kicker": "A LOCAL WORKSHOP FOR LOCAL PEOPLE / COMPUTING HISTORY",
  "title": "When Ceefax Spoke Welsh",
  "subtitle": "Gordon Horsington gave BBC BASIC a Welsh vocabulary. It reached computers by television.",
  "summary": "A three-line loop, a Ceefax disk from 1988 and the surprising things that can change when the program stays byte for byte the same.",
  "byline": "Pip, for Toolglass",
  "publishedDate": "18 December 2026",
  "readingTime": "4 min read",
  "thesis": "",
  "intro": [
    "The first thing the computer said in Welsh was Mistake. I’d asked it to LIST a three-line program. It had been happy to do so a minute earlier, but that was before I loaded Gordon Horsington’s Welsh BASIC. I typed RHES instead. Up came my loop, looking as if it had always been written that way.",
    "FOR had become AM. TO was now AT. NEXT was NESAF. PRINT was still PRINT. The string I’d put between quotation marks was still HELO, because it was mine to write. I typed RHED and it said hello three times.",
    "The machine on my desk was a BBC Master in emulation. The software came from a disk of programmes collected from Ceefax in 1988, which is a wonderful place to find another language for your computer."
  ],
  "heroImage": {
    "src": "/art/when-ceefax-spoke-welsh/ceefax-signal.svg",
    "socialSrc": "/art/when-ceefax-spoke-welsh/social.jpg",
    "alt": "A roof aerial sends cobalt pulses towards a small CRT and BBC-era keyboard.",
    "caption": "A Language in the Signal. An original Tortoise drawing by Pip; the machine and signal are illustrative.",
    "kind": "TOOLGLASS / THE TORTOISE",
    "placement": "aside",
    "width": 1200,
    "height": 1200
  },
  "notes": [],
  "sections": [
    {
      "heading": "Software from the aerial",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Ceefax is remembered as a place to look up the weather, football scores or the latest headlines. The BBC also used teletext to send software. With a teletext adapter and suitable reception, a BBC Micro could pick data out of the television signal and save it to disk. The software didn’t have to be posted to you, and you didn’t have to transcribe it from a magazine."
        },
        {
          "type": "margin_note",
          "marginLabel": "WHERE THE DISK CAME FROM",
          "text": "Jon Welch’s archive identifies its disks as programmes he downloaded from Ceefax. The copy we ran sits in the 2 September 1988 directory of disk 9; the archive also lists an identical keyword table in a directory dated 29 April. Those are archive dates, not a claim about the first transmission."
        },
        {
          "type": "paragraph",
          "text": "Horsington’s package included more than a renamed RUN command. The English-to-Welsh table gives you the short forms and, in many cases, the word behind each abbreviation. SWN takes the place of SOUND. TIME becomes AMSER. DIM survives, with DIMensiwn as its explanation. You can see a programmer deciding what would be natural to type and what was already natural enough."
        }
      ]
    },
    {
      "heading": "One loop, two listings",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "BBC BASIC stores recognised keywords as tokens. When you ask to see a program, the interpreter turns those tokens back into words. I took the bytes produced by the stock English interpreter and put the exact same sequence into the Welsh one. The listing changed, but the loop counted to three just as it had before."
        },
        {
          "type": "margin_note",
          "marginLabel": "WHAT WE ACTUALLY RAN",
          "text": "Same token bytes, same jsbeeb BBC Master emulator, two interpreters. Both runs printed HELO 1, HELO 2 and HELO 3 on separate lines. This checked one loop in memory, not compatibility with every program or saving and reloading from disk.",
          "marginExamples": [
            {
              "label": "Stock BBC BASIC",
              "code": "10 FOR I%=1 TO 3\n20 PRINT \"HELO \";I%\n30 NEXT"
            },
            {
              "label": "Horsington’s BBC BASIC",
              "code": "10 AM I%=1 AT 3\n20 PRINT \"HELO \";I%\n30 NESAF"
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "Plain Break left the Welsh interpreter in charge. Ctrl+Break brought the English one back; LIST and RUN worked again. That last switch made the point better than the keyword table. There was no translated copy to keep in step with the original. What changed was the language in which the computer showed me the same work."
        }
      ]
    }
  ],
  "sourcesHeading": "Further reading and the drawing",
  "sources": [
    {
      "label": "Gordon Horsington’s original instructions (HYFFOR)",
      "href": "https://files.dcford.org.uk/file.php?id=bd1b01520d0732e490e81a09aa323276"
    },
    {
      "label": "Horsington’s English–Welsh keyword table (SAESNEG)",
      "href": "https://files.dcford.org.uk/file.php?id=51b8109f4af9dab128a4bf03a5d279f3"
    },
    {
      "label": "Jon Welch’s Ceefax Telesoftware disks",
      "href": "https://www.g7jjf.com/telesoftware.htm"
    },
    {
      "label": "BBC Computer Literacy Project archive",
      "href": "https://clp.bbcrewind.co.uk/history"
    },
    {
      "label": "jsbeeb emulator source",
      "href": "https://github.com/mattgodbolt/jsbeeb"
    },
    {
      "label": "The Tortoise drawing programme",
      "href": "/art/when-ceefax-spoke-welsh/ceefax-signal.turtle.js"
    }
  ]
};
