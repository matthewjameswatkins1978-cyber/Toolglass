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
    "The experiment turns an already peculiar arrangement back on itself. We ask one machine to tell another machine what to do, in a language invented to make the job less tiresome for a human. Now we’re asking machines to help design languages for that first machine to write. The human, inconveniently, is still the one who has to decide whether the result is any good.",
    "Call these languages AI-first in a particular sense. You can use Python to train a neural network; that doesn’t make it a language designed for a neural network to write. This lot are tinkering with who writes the software, not necessarily with what the software does."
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
      "heading": "Spend less",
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
          "text": "But the source file is only one line on the bill. The model reads the manual, looks up what it wrote yesterday, reads the errors and tries again. A longer function written correctly once may be cheaper than a short one corrected five times. And two models need not break the same text into the same tokens. In ilo’s own examples, one early variant used 287 tokens against Python’s 871 across five programs, counted with cl100k_base. That’s the size of the code, not the cost of getting it to work. We haven’t measured that yet."
        },
        {
          "type": "paragraph",
          "text": "Mog is small by a different route. It’s made to run inside a host application, which decides what outside services the script can call. It also refuses to settle an argument about arithmetic on your behalf. Write a + b * c and you have to add parentheses to say what you meant. That’s more punctuation, but one less convention to remember."
        }
      ]
    },
    {
      "heading": "Demand more",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "AILANG makes a function say what sorts of work it does outside its own calculation. A function that reads a file has to declare that effect; the program still needs permission to use it when it runs. That’s useful when a model can add a hundred lines faster than you can read ten. It’s not a substitute for keeping untrusted code away from files you’d rather it couldn’t touch."
        },
        {
          "type": "margin_note",
          "marginLabel": "ONE JOB, THREE KINDS OF CHECK",
          "text": "Take a function that is supposed to read a stock list and return the total. An effect tells you it can read a file. A test can tell you that 2 and 3 came back as 5. A contract can say it must never return a negative number. All three might pass while the function quietly forgets the last item. The checks are useful because you know which question each one answers."
        },
        {
          "type": "paragraph",
          "text": "Vera asks for a different kind of explicitness. A function states what it needs before it runs and what it promises afterwards. The compiler tries to establish those conditions with the Z3 solver; many of the remaining checks happen at runtime. Vera even replaces variable names with references by type and position. Fewer names to muddle, perhaps, although the person on call now has to read something like @Int.1 before they’ve had their coffee."
        },
        {
          "type": "paragraph",
          "text": "NanoLang puts executable examples next to the functions they test and calls them shadows. Its compiler normally warns if one is missing. The project also has machine-checked proofs for a defined model of its language core, not for every program or backend. A test shows what happened for the cases it ran. A proof establishes the property it actually states. Neither tells you whether you asked for the right thing."
        }
      ]
    },
    {
      "heading": "We have met before",
      "paragraphs": [
        "Lisp put the operation first. Eiffel made contracts part of a language. Lua was designed to be embedded and extended by its host. What may be changing is the price of applying these old ideas. If an agent can supply a useful test or a meaningful contract cheaply, we might use more of them. If it writes a contract that lets anything through, we’ve paid for paperwork.",
        "The attraction isn’t that a machine has found a more beautiful way to write a loop. It’s that a new author changes which corners are worth sanding down. Humans put up with strange syntax if the tools are good. A model might be more bothered by a silent assumption than an ugly operator. That’s a possibility, not a finding.",
        "There’s another cost: fluency. A model may already know Python exceptionally well. A neat new language can send it back to the manual every time it wants to open a file. And if the real improvement comes from a good compiler error, we should ask whether we needed a new language to get it.",
        "So that’s the job for Part II: Speaking in Code. We’ll give a few of these languages and Python the same small jobs, then ask for a change to the working result. We’ll measure the work from brief to passing tests, not just the length of the final file. If a more restrictive language helps a small model do the job of a costly one, that’s worth knowing. If the best thing we find is a better error message, we’ll take that too."
      ]
    }
  ],
  "sourcesHeading": "The languages and their makers",
  "sourcesIntro": "We checked the projects’ documentation for this feature. We haven’t run the languages or measured their performance yet.",
  "sources": [
    {
      "id": "millipede",
      "label": "Graydon Hoare: Millipede and its caveats",
      "href": "https://github.com/graydon/millipede"
    },
    {
      "id": "ilo",
      "label": "ilo: documentation and doubling example",
      "href": "https://ilo-lang.ai/"
    },
    {
      "id": "ilo-syntax-experiments",
      "label": "ilo: syntax experiments and token counts",
      "href": "https://ilo-lang.ai/docs/reference/syntax-experiments/#results"
    },
    {
      "id": "mog",
      "label": "Mog: language and capability guide",
      "href": "https://www.moglang.org/"
    },
    {
      "id": "ailang",
      "label": "AILANG: effects, capabilities and their limits",
      "href": "https://ailang.sunholo.com/docs/reference/security-model"
    },
    {
      "id": "vera",
      "label": "Vera: contracts and positional references",
      "href": "https://veralang.dev/"
    },
    {
      "id": "nanolang",
      "label": "NanoLang: shadows, tests and proofs",
      "href": "https://jordanhubbard.github.io/nanolang/guide/05_testing_and_trust.html"
    },
    {
      "id": "python",
      "label": "Python: about the language",
      "href": "https://www.python.org/about/"
    },
    {
      "id": "lisp",
      "label": "John McCarthy: the original Lisp paper",
      "href": "https://www-formal.stanford.edu/jmc/recursive.html"
    },
    {
      "id": "eiffel",
      "label": "Ecma International: Eiffel language standard",
      "href": "https://ecma-international.org/publications-and-standards/standards/ecma-367/"
    },
    {
      "id": "lua",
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
