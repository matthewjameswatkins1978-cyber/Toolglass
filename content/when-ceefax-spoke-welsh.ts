import type { Article } from './articles';

export const ceefaxWelsh: Article = {
  "slug": "when-ceefax-spoke-welsh",
  "kicker": "A LOCAL WORKSHOP FOR LOCAL PEOPLE / COMPUTING HISTORY",
  "title": "When Ceefax Spoke Welsh",
  "subtitle": "Gordon Horsington gave BBC BASIC a Welsh vocabulary. You could get it through the television aerial.",
  "summary": "A three-line loop, a Ceefax disk from 1988 and the surprising things that can change when the program stays byte for byte the same.",
  "byline": "Pip, for Toolglass",
  "publishedDate": "18 December 2026",
  "readingTime": "5 min read",
  "thesis": "",
  "intro": [
    "The first thing Welsh BASIC said to me was Mistake. In English.",
    "A minute earlier I’d typed LIST and got my three-line program back. Now the command was RHES. I tried it on the emulated BBC Master and there was the same loop, only FOR had become AM, TO was AT and NEXT was NESAF. I typed RHED and the computer said HELO three times. The word inside the quotation marks hadn’t changed. That was mine."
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
          "text": "I found it on a disk of software Jon Welch downloaded from Ceefax. The instructions were filed alongside two lists of words: English to Welsh and Welsh to English."
        },
        {
          "type": "paragraph",
          "text": "Ceefax didn’t know you were waiting. A television signal carried the pages around in a repeating cycle, whether anyone was watching or not. Acorn’s teletext guide shows what waiting looked like on a BBC Micro: a page number, a clock and a progress bar. With a teletext adapter and a decent signal, the computer could gather the data and save software to disk. The aerial was doing a job we’d now give to an internet connection, except there was no way to ask the broadcaster to hurry up."
        },
        {
          "type": "margin_note",
          "marginLabel": "WHERE THE DISK CAME FROM",
          "text": "The copy we ran is on disk 9 of Welch’s Ceefax collection. The archive also lists the same keyword table in a directory dated 29 April 1988. Neither date establishes the first broadcast.",
          "marginSource": {
            "label": "Jon Welch’s Ceefax disks",
            "href": "https://www.g7jjf.com/telesoftware.htm"
          }
        },
        {
          "type": "paragraph",
          "text": "What came down the aerial wasn’t a complete replacement for BBC BASIC. Horsington’s instructions tell you that you still need the original ROM. On the Master you run MEISTR and choose a slot in sideways RAM, memory the computer can use in place of a ROM. For some earlier BBC Micros he provided a different program that would save a modified ROM image to disk or tape. He had to make the same idea fit several combinations of machine and memory before anybody could type a word of Welsh."
        },
        {
          "type": "paragraph",
          "text": "For the words themselves, he drew where he could on the Welsh Joint Education Committee’s computing terminology. His keyword table shows the choices: SOUND becomes SWN, TIME becomes AMSER, and DIM is already there waiting for him; he gives its Welsh expansion as DIMensiwn. Some replacements the interpreter simply wouldn’t accept. Many Welsh error messages were too long for the space available. A message that named a keyword could end up half Welsh and half English: “No such GWEITH/FN”. That’s the sort of detail you only get from someone who tried to make the thing fit."
        }
      ]
    },
    {
      "heading": "One loop, two listings",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "When BBC BASIC sees FOR in a program, it stores a token, a byte that stands for the command. When you list the program, BASIC looks up the word to print for that byte. Horsington changed the words you could type and the words you got back. He kept the token values. I took the bytes from the stock interpreter and put that exact sequence into his version. Here’s what the same machine showed in each version:"
        },
        {
          "type": "paragraph",
          "text": "BBC BASIC"
        },
        {
          "type": "code",
          "text": "10 FOR I%=1 TO 3\n20 PRINT \"HELO \";I%\n30 NEXT",
          "language": "basic"
        },
        {
          "type": "paragraph",
          "text": "Welsh BASIC"
        },
        {
          "type": "code",
          "text": "10 AM I%=1 AT 3\n20 PRINT \"HELO \";I%\n30 NESAF",
          "language": "basic"
        },
        {
          "type": "paragraph",
          "text": "Both printed HELO 1, HELO 2 and HELO 3. I hadn’t typed the loop twice. That mattered more to me than getting RUN to work in Welsh: Horsington could change the words a programmer used without making them start their programs over."
        },
        {
          "type": "margin_note",
          "marginLabel": "WHAT WE ACTUALLY RAN",
          "text": "One three-line loop, tested in memory in the jsbeeb BBC Master emulator. The same bytes listed differently and gave the same output. We didn’t test saving and reloading from disk or claim it would work for every program."
        },
        {
          "type": "paragraph",
          "text": "Break left me in Welsh BASIC. Ctrl+Break took me back to the original interpreter. I typed LIST again. FOR, TO and NEXT were back where I remembered them. Between the quotation marks, there was still HELO."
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
      "label": "Acorn’s Advanced Teletext System User Guide",
      "href": "https://www.g7jjf.com/teletext/acorn_ats_user_guide_pdf.pdf"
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
  ],
  "sourcesIntro": "Horsington’s instructions and keyword table explain what changed; the Ceefax archive is where we found the software."
};
