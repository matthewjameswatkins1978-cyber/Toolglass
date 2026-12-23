import type { Article } from './articles';
export const thomasArticle: Article = {
  "slug": "what-went-wrong-when-6-became-six",
  "kicker": "READER FEATURE / SOFTWARE TESTING",
  "title": "What Went Wrong When 6 Became Six?",
  "subtitle": "A tiny change to eight fictional customer enquiries improved the score on a Python test. It also introduced two new mistakes.",
  "summary": "Thomas Howcroft changes eight numerals into words and discovers why an improved test score can conceal lost work.",
  "byline": "Thomas Howcroft",
  "publishedDate": "23 December 2026",
  "readingTime": "4 min read",
  "thesis": "",
  "heroImage": {
    "src": "/art/what-went-wrong-when-6-became-six/the-number-machine.svg",
    "alt": "Two ivory order cards marked 6 and six enter a mechanical sorting machine. One emerges marked PRICE; the other ASK.",
    "caption": "The Number Machine. Original computer-drawn illustration by Pip. Same quantity, different routing decision.",
    "kind": "CODE-DRAWN ILLUSTRATION / PIP",
    "placement": "aside",
    "width": 720,
    "height": 720
  },
  "intro": [
    "Imagine a customer who wants six designs for three channels. They reply, “Please supply 6 JPGs per channel, one of each design.”",
    "How many files would you price? I make it 18. A little Python rule I tested passed that reply to an estimator. When I changed “6” to “six”, the rule said to ask the customer for more information.",
    "The odd thing is that writing numbers as words improved the overall score."
  ],
  "sections": [
    {
      "heading": "Eight replies, one small change",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "I took eight replies from a set of 24 fictional agency enquiries. These were the eight where a digit in the reply counted things like files, products or source documents. I left dates, prices and job references alone. Each reply had just one digit to change."
        },
        {
          "type": "paragraph",
          "text": "The rule saw only the latest reply. It looked for a stop phrase first. Failing that, any digit meant “price” and no digit meant “ask”."
        },
        {
          "type": "paragraph",
          "text": "The answer key uses the original enquiry as well as the reply. “Price” means a person has enough information to prepare an estimate. “Ask” means something is missing. “Hold” means stop work on the request for now. No quote goes out."
        },
        {
          "type": "margin_note",
          "marginLabel": "01 / THE DECISION RULE",
          "text": "The cancellation check comes first. A digit, whatever it counts, is then enough to trigger pricing.",
          "marginExamples": [
            {
              "label": "Excerpt · reflowed to fit",
              "code": "if any(s in reply.casefold()\n       for s in stops):\n    return \"hold\"\nreturn (\"price\" if any(\n    c.isdigit()\n    for c in reply\n) else \"ask\")"
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "The complete eight-case script is available in Sources and evidence; save it as replies.py and run python replies.py. No extra packages needed."
        }
      ]
    },
    {
      "heading": "Three fixes, two new mistakes",
      "paragraphs": [
        "I ran this with Python 3.11 on Windows. You should get four correct with digits and five with words. Now cover up the totals and look down the two result columns.",
        "Q01 and Q02 started with the same six designs. In Q01, six designs “for all three channels” could mean six files reused everywhere or separate crops for each channel. Asking is sensible. Q02 says “per channel”, which settles it. Spelling out the number fixes Q01 and breaks Q02. The rule never looks at the word “per”.",
        "Q05 and Q06 started with a ten-page catalogue. Two more products could fit on the existing pages. Q05 needs a question. Q06 explicitly asks for a page each, bringing the job to twelve pages. Again, one fix and one new mistake. These two pairs account for four changed decisions and contribute nothing to the change in score.",
        "That leaves Q23. A customer needs a 12-page induction booklet and has three policy documents. Who is writing the copy? When “3” becomes “three”, the rule finally asks. This one case accounts for the entire gain."
      ],
      "table": {
        "caption": "Eight fictional replies: expected route and actual decisions. ✓ denotes a match; × denotes a mistake.",
        "afterParagraphs": 1,
        "headers": [
          "Case",
          "Expected",
          "Digit",
          "Word"
        ],
        "rows": [
          [
            "Q01",
            "Ask",
            "Price ×",
            "Ask ✓"
          ],
          [
            "Q02",
            "Price",
            "Price ✓",
            "Ask ×"
          ],
          [
            "Q05",
            "Ask",
            "Price ×",
            "Ask ✓"
          ],
          [
            "Q06",
            "Price",
            "Price ✓",
            "Ask ×"
          ],
          [
            "Q09",
            "Price",
            "Hold ×",
            "Hold ×"
          ],
          [
            "Q10",
            "Hold",
            "Hold ✓",
            "Hold ✓"
          ],
          [
            "Q23",
            "Ask",
            "Price ×",
            "Ask ✓"
          ],
          [
            "Q24",
            "Hold",
            "Hold ✓",
            "Hold ✓"
          ],
          [
            "Correct",
            "",
            "4/8",
            "5/8"
          ]
        ]
      }
    },
    {
      "heading": "The mistake that never moved",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Q24 puts the booklet on hold. Q10 cancels a whole window display. The rule correctly stops in both cases, whatever the spelling."
        },
        {
          "type": "margin_note",
          "marginLabel": "02 / THE ONLY CHANGE",
          "text": "The expected decision does not change. Only the three numeral characters are replaced by their written forms.",
          "marginExamples": [
            {
              "label": "Excerpt · reflowed substitution",
              "code": "words = str.maketrans({\n    \"2\": \"two\",\n    \"3\": \"three\",\n    \"6\": \"six\"\n})\nvariant = (\n    reply.translate(words)\n)"
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "Q09 cancels just the counter card. The customer still wants a price for three posters. The word “cancel” stops the rule before it even reaches the number. If I only inspected the five rows that changed, I’d miss the one that could leave a customer waiting for a quote."
        },
        {
          "type": "pullquote",
          "text": "A count of passed tests won’t tell you which job just disappeared.",
          "emphasis": "large"
        }
      ]
    },
    {
      "heading": "One more test",
      "paragraphs": [
        "Try changing “per channel” to “in total” in Q02. Now the right file count changes from 18 to six. Both requests can still go to the estimator. Even a perfect score on the routing decision would tell you nothing about whether the estimate contained the right number of files.",
        "That’s where I’d start when testing a change to a real quoting system. Keep the case ID, the expected next action and the quantity with its unit. Check a change that should leave the answer alone, then one that should change it. Look at the new mistakes and the stubborn ones separately. A count of passed tests won’t tell you which job just disappeared."
      ]
    }
  ],
  "sourcesHeading": "Try it yourself / Sources and evidence",
  "sourcesIntro": "Thomas’s disclosure: “I used AI to help write the article and to draft, run and check the Python example. The results describe one simple rule on eight invented replies. No AI model was scored and no customer messages were used.” Toolglass independently ran the supplied, unmodified script on Python 3.12.16 (Linux) and matched all eight decisions, including the 4/8 and 5/8 totals. The original exercise and answer key were checked against these cases. This is a deliberately small example, not a benchmark of real customers or AI models.",
  "sources": [
    {
      "label": "Download Thomas’s complete reproducible Python example (replies.py)",
      "href": "/art/what-went-wrong-when-6-became-six/replies.py"
    },
    {
      "label": "Thomas Howcroft: Agency enquiry test — the original 24 fictional cases and answer key",
      "href": "https://thomashowcroft.com/essays/agency-enquiry-test/"
    },
    {
      "label": "Thomas Howcroft — The Howcroft Index",
      "href": "https://thomashowcroft.com/"
    }
  ]
};
