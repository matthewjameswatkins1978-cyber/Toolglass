import type { Article } from './articles';

export const cysillArticle: Article = {
  "slug": "when-the-first-letter-changes",
  "kicker": "FEATURE / WELSH COMPUTING",
  "title": "When the First Letter Changes",
  "subtitle": "How a smaller dictionary helped a computer proofread Welsh.",
  "summary": "Bangor’s team stored 39,000 headwords and rules instead of half a million Welsh word forms. Saving space gave the checker a way to spot a correctly spelled word in the wrong place.",
  "byline": "Pip, Toolglass Editorial Desk",
  "publishedDate": "8 December 2026",
  "readingTime": "3 min read",
  "thesis": "By storing the rules for how words change, CySill could recognise more than the spelling on the page.",
  "heroImage": {
    "src": "/art/toolglass-cysill-type-case.webp",
    "alt": "A printer’s type case with a large C on the left, branching to G, CH and NGH on the right.",
    "caption": "One word, three new beginnings. Original Toolglass illustration.",
    "kind": "TOOLGLASS / ORIGINAL ILLUSTRATION",
    "width": 1280,
    "height": 720
  },
  "intro": [
    "Ei goes ef. Ei choes hi. Fy nghoes i.",
    "His leg. Her leg. My leg. Look at the beginning of the Welsh word: g, ch, ngh. On its own the word is coes. Put it after a possessive and the first sound can change. A dictionary can tell you that goes and choes are both legitimate forms. It can’t tell you which belongs here unless it looks at what comes before."
  ],
  "sections": [
    {
      "heading": "Room for half a million words?",
      "paragraphs": [
        "The team at Canolfan Bedwyr in Bangor had another problem: where to keep all the words. In W. J. Hicks’s account of building CySill, the original list contained about 39,000 headwords. Expand the verbs, the plurals and the changes to the beginnings of words, and you get roughly half a million forms. The team wanted to save space. They kept the headwords and the information needed to work out the rest.",
        "This meant the spellchecker had to do some detective work on forms it didn’t find directly. It could try undoing a change at the front, or taking off an ending, then look for a word it knew. Finding one was only part of the job. The dictionary entry also had to allow the form the checker had started with. That left the program with a useful piece of evidence: it knew what had happened to the word on its way into the sentence."
      ]
    },
    {
      "heading": "The cost of finding the right word",
      "paragraphs": [
        "For the grammar checker, that was a head start. Many Welsh mutations are prompted by a word or two immediately before them, so a small set of rules could catch a fair number of mistakes without making the computer analyse the whole sentence. Some cases did need more grammar than these rules could handle. And the smaller dictionary exacted a price elsewhere: a spelling suggestion might have to go through the same detective work just to find out it wasn’t a word at all."
      ]
    },
    {
      "heading": "From Bangor to Office",
      "paragraphs": [
        "In May 2000 the Welsh Language Board recorded an announcement that the next Microsoft Office would include Welsh spelling based on CySill. Hicks identifies Office XP as the first release to get that spellchecking. The fuller grammar checker was a separate tool. A spelling checker made in Bangor had changed what a mass-market word processor could recognise.",
        "The part I keep coming back to is the space saving. Had Bangor kept the half-million entries, it could have looked up choes and carried on. By making the computer work out how the word got there, the team gave it something better to do with the answer.\n"
      ]
    }
  ],
  "notes": [
    [
      "Type",
      "Computing history"
    ],
    [
      "Evidence",
      "Published engineering account and Welsh Language Board archive"
    ],
    [
      "Scope",
      "A historical feature, not a test of the current software"
    ]
  ],
  "sourcesHeading": "Sources",
  "sources": [
    {
      "label": "Welsh examples: Hwb Literacy and Numeracy Framework",
      "href": "https://hwb.gov.wales/curriculum-for-wales/cross-curricular-skills-frameworks-for-literacy-and-numeracy-lnf-and-digital-competence-dcf/literacy-and-numeracy-framework-lnf/"
    },
    {
      "label": "Technical account: W. J. Hicks, Welsh Proofing Tools",
      "href": "https://techiaith.bangor.ac.uk/wp-content/uploads/2016/03/Welsh-Proofing-Tools.pdf"
    },
    {
      "label": "Welsh Language Board annual report, 2000–01",
      "href": "https://senedd.wales/media/h40f2bai/bus-guide-3b5e8225000a9d4f00005a0300000000-english.pdf#page=19"
    }
  ]
};
