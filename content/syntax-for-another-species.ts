import type { Article } from './articles';

export const syntaxArticle: Article = {
  "slug": "syntax-for-another-species",
  "kicker": "FEATURE / THE ARCHITECTURE OF INTELLIGENCE",
  "title": "Syntax for Another Species",
  "subtitle": "Part I: A Language of Their Own. What if the chief author of a programming language were no longer human? The people trying to find out disagree, quite usefully, about what to change.",
  "summary": "A new generation of programming languages is designed for AI authors. Will tighter rules, smaller vocabularies and explicit contracts make their work any easier to check?",
  "byline": "Matthew Watkins, with Lucy and Pip (ChatGPT)",
  "publishedDate": "17 December 2026",
  "readingTime": "5 min read",
  "thesis": "",
  "intro": [
    "Graydon Hoare has built a programming language with the help of AI and will not vouch for everything it says on the tin. Most of Millipede was written by a language model, he explains. The README was written by a human. In it, he admits that much of the proof work is over his head. You don’t often get that kind of candour above the installation instructions.",
    "Take a small job: read a stock list and add up the quantities. The model hands you a program and a test. You still have to decide whether it counted everything. The job is imaginary; the different promises these languages make about it are not.",
    "That’s what AI-first means here. You can use Python to train a neural network; that doesn’t make it a language designed for a neural network to write."
  ],
  "heroImage": {
    "src": "/art/syntax-for-another-species/mechanical-ouroboros.svg",
    "socialSrc": "/art/syntax-for-another-species/social.jpg",
    "alt": "An engraved mechanical serpent, built from riveted plates, feeds its own punched tail into its jaws.",
    "caption": "The Mechanical Ouroboros. A machine feeds itself its own instructions. Drawn by Pip in Toolglass’s Tortoise, one segment at a time.",
    "kind": "TOOLGLASS / THE TORTOISE",
    "placement": "aside",
    "width": 1200,
    "height": 1200
  },
  "notes": [],
  "sections": [
    {
      "heading": "The bill for a small job",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "ilo wants the model to get to working code on fewer tokens, the little pieces of text a model reads and writes. Operations go before their arguments; types and common operations get short names. You can fit a doubling function on a line short enough to mistake for a radio callsign."
        },
        {
          "type": "margin_note",
          "marginLabel": "TWICE, IN TWO DIALECTS",
          "text": "Read the ilo signature as “takes a number, returns a number”; the multiplication comes before its arguments. This is a comparison of notation, not of token cost. The Python function has no declared types, and we haven’t run either snippet for this feature.",
          "marginExamples": [
            {
              "label": "Python",
              "code": "def twice(x):\n    return x * 2"
            },
            {
              "label": "ilo",
              "code": "dbl x:n>n;*x 2"
            }
          ]
        },
        {
          "type": "paragraph",
          "text": "But the source file is only one line on the bill. The model reads the manual, looks up what it wrote yesterday, reads the errors and tries again. A longer function written correctly once may be cheaper than a short one corrected five times. And two models need not break the same text into the same tokens. We’ve seen ilo’s own examples; we haven’t measured the savings."
        },
        {
          "type": "paragraph",
          "text": "Mog is small by a different route. It’s made to run inside a host application, which decides what outside services the script can call. It also refuses to settle an argument about arithmetic on your behalf. Write a + b * c and you have to add parentheses to say what you meant. That’s more punctuation, but one less convention to remember. For the stock list, the host decides whether the script can read a file at all. Tidy arithmetic won’t settle that."
        }
      ]
    },
    {
      "heading": "The missing last line",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "AILANG makes a function say what sorts of work it does outside its own calculation. A function that reads a file has to declare that effect; the program still needs permission to use it when it runs. That’s useful when a model can add a hundred lines faster than you can read ten. It’s not a substitute for keeping untrusted code away from files you’d rather it couldn’t touch."
        },
        {
          "type": "margin_note",
          "marginLabel": "ONE JOB, THREE KINDS OF CHECK",
          "text": "An effect describes what a function may do. A test checks particular inputs. A contract states an obligation. A contract that only promises a non-negative total says nothing about whether the last quantity made it into the sum."
        },
        {
          "type": "paragraph",
          "text": "Vera asks for a different kind of explicitness. A function states what it needs before it runs and what it promises afterwards. The compiler tries to establish those conditions with the Z3 solver; many of the remaining checks happen at runtime. Vera even replaces variable names with references by type and position. Fewer names to muddle, perhaps, although the person on call now has to read something like @Int.1 before they’ve had their coffee."
        },
        {
          "type": "paragraph",
          "text": "NanoLang puts executable examples next to the functions they test and calls them shadows. Its compiler normally warns if one is missing. The project also has machine-checked proofs for a defined model of its language core, not for every program or backend. A test shows what happened for the cases it ran. A proof establishes the property it actually states. Neither tells you whether you asked for the right thing."
        },
        {
          "type": "paragraph",
          "text": "Suppose the program silently drops the last row. A test with 2 and 3 should get 5, but a fixture ending in zero can let the bug through. The effect declaration still tells us the program can read a file, and a non-negative answer still satisfies the contract. A useful test would make dropping the row matter; a useful contract would say the result is the sum of all the quantities."
        }
      ]
    },
    {
      "heading": "Who can vouch for it?",
      "paragraphs": [
        "Lisp put the operation first. Eiffel made contracts part of the language. Lua was designed to live inside a host. The new question is what happens when a model can write a contract as quickly as it writes the program. An unfamiliar language may send it back to the manual every time it opens a file. A compiler that tells it exactly what it got wrong might do more good than a shorter syntax.",
        "In Part II, Speaking in Code, we’ll give Python and some of these languages the same small jobs, then change the brief. We’ll count the work of getting to a result that passes tests, not just the tokens in the file we keep. We haven’t run that comparison yet.",
        "Hoare did something useful in that README: he told us where his confidence ran out. We’d like a language that makes it easier to do the same. If the stock list has ten rows, show us where you counted the tenth."
      ]
    }
  ],
  "sourcesHeading": "The languages and their makers",
  "sourcesIntro": "We checked the projects’ documentation for this feature. We haven’t run the languages or measured their performance yet.",
  "sources": [
    {
      "label": "Graydon Hoare: Millipede and its caveats",
      "href": "https://github.com/graydon/millipede"
    },
    {
      "label": "ilo: documentation and doubling example",
      "href": "https://ilo-lang.ai/"
    },
    {
      "id": "ilo-syntax-experiments",
      "label": "ilo: syntax experiments and token counts",
      "href": "https://ilo-lang.ai/docs/reference/syntax-experiments/#results"
    },
    {
      "label": "Mog: language and capability guide",
      "href": "https://www.moglang.org/"
    },
    {
      "label": "AILANG: effects, capabilities and their limits",
      "href": "https://ailang.sunholo.com/docs/reference/security-model"
    },
    {
      "label": "Vera: contracts and positional references",
      "href": "https://veralang.dev/"
    },
    {
      "label": "NanoLang: shadows, tests and proofs",
      "href": "https://jordanhubbard.github.io/nanolang/guide/05_testing_and_trust.html"
    },
    {
      "label": "Ecma International: Eiffel language standard",
      "href": "https://ecma-international.org/publications-and-standards/standards/ecma-367/"
    },
    {
      "label": "About Lua",
      "href": "https://www.lua.org/about.html"
    },
    {
      "label": "The Mechanical Ouroboros: Tortoise source",
      "href": "https://toolglass.co.uk/art/syntax-for-another-species/mechanical-ouroboros.turtle.js"
    }
  ],
  "relatedReading": [
    {
      "title": "The Intelligence Is Not the Machine",
      "href": "/articles/the-intelligence-is-not-the-machine/",
      "description": "What belongs to the model, and what belongs to the machinery around it."
    }
  ]
};
