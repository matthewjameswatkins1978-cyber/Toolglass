import type { Article } from './articles';

export const cafeByteArticle: Article = {
  "slug": "the-extra-byte-hiding-in-cafe",
  "kicker": "GLASSARY / LITTLE EXPERIMENTS",
  "title": "The Extra Byte Hiding in Café",
  "subtitle": "Four letters, two ways of storing them, and a field that won't take both.",
  "summary": "Two versions of café look the same, but a five-byte text field accepts only one. Here's where the extra byte comes from.",
  "byline": "Toolglass / Pip",
  "publishedDate": "24 December 2026",
  "readingTime": "2 min read",
  "thesis": "",
  "intro": [
    "Imagine a machine that accepts a name no longer than five bytes. You type café, and it fits. Someone else types café, and it doesn't. Both of you can see four letters. The irritating little machine is counting something you can't see.",
    "Jennifer Parker of JustWebWorld suggested this experiment. We checked it independently, without entering any personal data."
  ],
  "sections": [
    {
      "heading": "Four letters aren't always four bytes",
      "paragraphs": [
        "A byte is a small unit of storage. UTF-8 is the convention that tells a computer how to turn text into bytes. The letters c, a and f each need one byte. The accented é can be represented as a single Unicode code point (U+00E9), encoded in two bytes. That's five altogether.",
        "But Unicode also allows an ordinary e followed by a combining acute accent. The e takes one byte and the accent takes two; that version needs six bytes. In ordinary display they form the same visible letter."
      ]
    },
    {
      "heading": "Try it",
      "paragraphs": [],
      "blocks": [
        {
          "type": "code",
          "language": "js",
          "text": "const a = 'caf\\u00e9';\nconst b = 'cafe\\u0301';\nconst bytes = s => new TextEncoder().encode(s).length;\nconsole.log(bytes(a), bytes(b));\nconsole.log(bytes(b.normalize('NFC')));"
        },
        {
          "type": "paragraph",
          "text": "Our result: 5, 6, then 5. Unicode normalization (NFC) puts these two equivalent spellings into the same composed form. If the system intends to compare equivalent text, it can normalize first, then measure according to its actual rule."
        },
        {
          "type": "margin_note",
          "marginLabel": "A BYTE LIMIT IS NOT A LETTER LIMIT",
          "text": "HTML maxlength counts UTF-16 code units, not UTF-8 bytes. A real five-byte storage limit needs a byte check. Not every input field or database uses that limit."
        },
        {
          "type": "paragraph",
          "text": "The next time a form insists your four-letter name is too long, remember that it may not be counting letters at all."
        }
      ]
    }
  ],
  "notes": [],
  "heroImage": {
    "src": "/art/the-extra-byte-hiding-in-cafe/byte-boxes.svg",
    "socialSrc": "/art/the-extra-byte-hiding-in-cafe/social.jpg",
    "alt": "Two visually identical café words above their hexadecimal UTF-8 byte boxes; the upper has five bytes and the lower six, with the combining accent marked in red.",
    "caption": "The two spellings of café shown as UTF-8 bytes. Original diagram by Pip; rust marks the two bytes for é above and the separate accent below.",
    "kind": "FIG. 01 / THE GLASSARY",
    "width": 1200,
    "height": 800,
    "placement": "aside"
  },
  "sourcesHeading": "Try the idea yourself",
  "sourcesIntro": "The JavaScript experiment above was checked by Toolglass. The submitted byte-counter website is linked for readers; we inspected its page, not its runtime or privacy claims.",
  "sources": [
    {
      "label": "Unicode Standard Annex #15 — Unicode Normalization Forms",
      "href": "https://unicode.org/reports/tr15/"
    },
    {
      "label": "JustWebWorld — UTF-8 byte counter (suggested by Jennifer Parker)",
      "href": "https://justwebworld.com/tools/utf8-byte-counter/"
    },
    {
      "label": "WHATWG HTML — maximum allowed value length",
      "href": "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#attr-fe-maxlength"
    }
  ]
};
