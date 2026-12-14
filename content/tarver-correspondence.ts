import type { Article } from './articles';

export const tarverCorrespondence: Article = {
  "slug": "the-philosopher-who-wandered-into-computer-science",
  "kicker": "CORRESPONDENCE / 01",
  "title": "The Philosopher Who Wandered into Computer Science",
  "subtitle": "Mark Tarver on green screens, mathematical universes and the extraordinary business of changing one’s mind.",
  "summary": "Mark Tarver recalls the BBC Micro that made computing feel like home, and explains how Shen and AI changed his mind about mathematical proof.",
  "byline": "Matthew Watkins",
  "publishedDate": "14 December 2026",
  "readingTime": "13 min read",
  "thesis": "",
  "intro": [
    "At four in the morning, sometime in the 1980s, a young philosopher watched green lettering descend a computer screen. He had calculated precisely when his BBC Micro would finish its work. There was nothing particularly grand about the task: a mathematical table for playing cribbage. But for Mark Tarver, it was a moment of wonder.",
    "Four decades later, another encounter with a machine would overturn much of what he thought he knew about artificial intelligence.",
    "Tarver, the creator of Qi and Shen, occupies an unusual corner of computing, where philosophy, mathematical logic, programming languages and the economics of independent invention meet. He is equally capable of explaining the beauty of a small programming language and taking a considerable bite out of the orthodoxies of the software industry.",
    "For the first edition of Correspondence, we asked him seven questions. What came back was a remarkably personal account of a life spent thinking about machines, and of what happens when those machines surprise even the people who understand them best.",
    "Tarver dated his answers 8 December 2026. The views and research claims are his own. Interview text © Mark Tarver 2026."
  ],
  "sections": [
    {
      "heading": "When computers felt small",
      "paragraphs": [],
      "blocks": [
        {
          "type": "question",
          "text": "You’ve worked with computers from the Burroughs mainframe and BBC Micro through to modern artificial intelligence. Was there a period in computing when you felt the possibilities were particularly exciting? Have we lost anything from that period?"
        },
        {
          "type": "paragraph",
          "text": "I came from philosophy, and specifically philosophical logic and graduated in the mid-80s into a desert job-wise. Thatcher had killed the humanities and there were about 6 jobs a year in the whole country in philosophy. My future looked bleak. My early experience in 1979 in a gap year introduced me to mainframe computers, but it was some years later that the BBC micro[[i]] really opened up computing for me."
        },
        {
          "type": "paragraph",
          "text": "I just loved the way that its world worked, so logical and controllable in contrast to the world I was in which seemed ugly and beyond my control. I remember calculating a table for playing cribbage and computing the exact time needed for the table to be computed and getting up at 4 am to watch the table stream down the screen in bright green lettering. It was like predicting an eclipse, this sense of power and wonder."
        },
        {
          "type": "pullquote",
          "text": "It was like predicting an eclipse, this sense of power and wonder.",
          "attribution": "Mark Tarver"
        },
        {
          "type": "paragraph",
          "text": "I think computers rescued me at that time and their world was small and intimate. These machines were puny compared to today, but you felt you could master them – that you were in charge. You could understand them right down to assembly. The first Sun3/50[[ii]] I saw, we all crowded into the office to see it. The HDD held maybe 60Mb of data, 50 of which were Unix. That seemed huge to us."
        },
        {
          "type": "paragraph",
          "text": "I think this need to be at home, to totally own the tech, is part of the reason why Shen caught on with some people. The kernel is only 4,000 lines of code but encompasses compiler-compiler design, logic programming (Prolog), pattern-directed functional programming and sequent calculus. The kernel is a computer science course in itself and of course it’s written in Shen. So many many people worked with it and translated it into different languages."
        },
        {
          "type": "paragraph",
          "text": "This desire to be part of something, not a passive user, but to own the tech, know how it works, to be able to be part of a community, part of something meaningful and matter is fundamental to human happiness. Actually as I have said, times were tough in the 80s, but there was a kind of warm glow around computing. Raspberry Pi[[iii]] was really a throwback to the times when computers and software felt smaller and friendlier and people seemed to matter more; that’s why it succeeded. Now AI is alienating many people from that warm circle and I think some programmers are feeling not only the threat of redundancy, but their increasing irrelevance in corporate life."
        }
      ]
    },
    {
      "heading": "A language for checking languages",
      "paragraphs": [],
      "blocks": [
        {
          "type": "question",
          "text": "Shen gives programmers considerable freedom to extend the rules by which their programs are checked. What possibilities does that freedom open up that conventional programming languages tend to overlook?"
        },
        {
          "type": "paragraph",
          "text": "Shen is a Lisp. That’s the first thing to say, but it’s a kind of super super Lisp. It gives you the same power that Lisp has for building DSLs via macros but enables you to lever type theory and logic programming and compiler-compiler technology. Shen is a wonderful metalanguage – that is, it is a great language for describing, compiling and testing programs written in other programming languages. You can build frameworks for type secure C emulators for instance and build type theories for that implementation that allow you to check for all sorts of useful properties. So really Shen is the language for building testing frameworks - apart from being a powerful and compact language in its own right. This is very fortuitous, because LLMs are now doing the coding and the challenge is showing that the code is right, type secure, formally correct etc. and here Shen tech has got a lot to offer."
        }
      ]
    },
    {
      "heading": "The architecture of simplicity",
      "paragraphs": [],
      "blocks": [
        {
          "type": "question",
          "text": "Your pursuit of simplicity through Qi and Shen seems almost philosophical. What have you learned about removing things from software that you wish more developers understood?"
        },
        {
          "type": "margin_note",
          "text": "A macro rewrites a shortcut into code Shen already understands. You could teach Shen to read “3 + 4” and turn it into its usual “(+ 3 4)”, without changing how addition works. The shortcut can live in a library instead of the language itself.",
          "marginLabel": "03 / KEEPING SHEN SMALL",
          "marginSource": {
            "label": "Shen’s macro guide",
            "href": "https://shenlanguage.org/OSM/Macros.html"
          }
        },
        {
          "type": "paragraph",
          "text": "When you develop a language and people like it, they immediately rush to add their favourite language feature from Blub. If you give into this then you follow the trajectory described by Perlis – that programs and languages start simple, become baroque, then rococo and finally crumble into dust.[[iv]] Shen stayed simple and one reason why I could do this is because Shen is incredibly flexible. Want a different type system? In Haskell you’d have to convene a committee. In Shen you write a macro or some piece of sequent calculus. So if people came to me and said ‘It would be great to have feature X’ I’d say ‘Great, write a macro and put it in the library’. So libraries grew but the language did not. There was no need to fight or convene a committee."
        }
      ]
    },
    {
      "heading": "Who gets to own the work?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "question",
          "text": "Your criticisms of open-source economics are particularly interesting now that AI is changing the economics of software development. Do you think artificial intelligence could restore some independence to the individual developer, or might it concentrate power even further?"
        },
        {
          "type": "paragraph",
          "text": "Well back in the day (as I remember it) long before OSI[[v]], the word ‘open source’ meant that you could read the sources. It did not mean you had commercial rights over the work – that was a separate issue. Mostly we didn’t think (in academia) too hard about licenses, but I think the prevailing view was that if you wrote it you decided the license. Mostly we just stuck GPL on it at least I did, but many of us did not put any license on at all."
        },
        {
          "type": "paragraph",
          "text": "ESR changed that with a polemical essay[[vi]] and the whole concept of readability and commercial rights got muddled together. And ESR and RMS ended as a part of the open source movement but they are actually widely different in many ways. And the whole thing snowballed and became a sort of holy crusade which I disliked. And neither ESR or RMS had any experience with company management and business economics and it showed. So there was really a lot of bullshitting and mob mania going on at that time about desktop Linux and how great it was and these claims did not stand up to scrutiny. Desktop Linux circa 2005 was not great."
        },
        {
          "type": "paragraph",
          "text": "I pointed all this stuff out in an essay ‘The Cathedral and the Bizarre’[[vii]] and ‘Free as in Do as You’re Told’[[viii]] which of course put zealots out of joint. I think OS makes it seriously hard for start-ups to lever a market position if they are forced to open up their code to corporate raiders who can swoop and take it for free. The 70s and 80s were a golden time for start-ups because writing a small games program for a few bucks could be done by a very small team and selling it was not a sin. But that Wild West era could not last and soon the open territory was fenced off. I notice GitHub close sources a lot of its framework; they’re not stupid."
        },
        {
          "type": "paragraph",
          "text": "OS played to the advantage of the big boys even though the movement was singing off an anti-corporatist hymn sheet. It was weird hearing people say that giving your commercial rights to the corporations was true freedom. Very 1984; freedom is slavery, one of the three slogans of the Party.[[ix]]"
        },
        {
          "type": "paragraph",
          "text": "Today I think it is probably worse. LLMs can copy or reverse engineer whatever you produce and Auntie Flo can now produce running code. The biggest protection against this is having a big closed software base and social capture of users. This is why YouTube scores over Odysee and why content creators put up with YouTube misery. But again this favours the big boys.."
        }
      ]
    },
    {
      "heading": "A telescope for mathematics",
      "paragraphs": [],
      "blocks": [
        {
          "type": "question",
          "text": "Your experiments combining ChatGPT with THORN suggest an interesting relationship between creative reasoning and formal verification. Has that experience fundamentally changed your understanding of intelligence, or has it reinforced ideas you’ve held for many years?"
        },
        {
          "type": "editor_note",
          "text": "Tarver describes his own experiments and performance figures here; Toolglass has not independently benchmarked them. The Riemann hypothesis and the Millennium Prize problem on Navier–Stokes remain open. [[clay]]"
        },
        {
          "type": "margin_note",
          "text": "Give THORN some premises and a claim. It searches for a chain of logical steps that gets from one to the other. In Tarver’s setup, the AI suggests useful intermediate claims to try. THORN still has to find the formal steps: a plausible suggestion isn’t a proof.",
          "marginLabel": "05 / WHAT THORN DOES",
          "marginSource": {
            "label": "THORN’s project page",
            "href": "https://shenlanguage.org/thorn.html"
          }
        },
        {
          "type": "paragraph",
          "text": "My first experiments were in 2025 with ChatGPT and THORN. I wrote THORN[[x]] (Theorem prover based on HORN clause logic) to be a hyperfast ATP designed to run brute-force search very quickly. Under Bruno Deferrari’s wonderful JIT implementation of Shen[[xi]] I’ve got 43 MLips (43 million inferences per second) out of THORN. THORN handles first-order logic with equality. The 2025 work was about getting ChatGPT to provide guidance to THORN."
        },
        {
          "type": "paragraph",
          "text": "The 2025 work really hit me hard; 850 pages of dialogue in a week. It changed what I thought AI could do. Also the general direction was totally different from the AI I studied and taught in the 80s and 90s. Back then we believed that computers could only communicate by translating natural languages into formal ones – first-order logic (FOL) being an example. And FOL was so hard to reason with that it seemed that general AI was impossible. I held this view as late as 2024. So 2025 really changed my world because ChatGPT was based on a totally different approach."
        },
        {
          "type": "paragraph",
          "text": "What I was doing in 2025 was using dependent types in Shen to construct type-safe plans that THORN could execute. The result was a composite AI that combined the reliability and speed of the old AI (THORN) with the inspirational component of the new AI (ChatGPT) but kept the new AI from hallucinating bad proofs. It produced reliable proofs. The new AI chopped the search space into chunks that THORN could traverse in jumps (lemmas) that made cosmological search space navigable. Like hyperspace travel. Suddenly intractable problems were tractable."
        },
        {
          "type": "paragraph",
          "text": "The problem in 2025 is that I was the go-between between THORN and ChatGPT whereas they needed to communicate directly. Agentic AI (Codex) solved that and so was born CoST (Codex-Shen-THORN) which chewed through problems at an amazing rate.[[xii]] Suddenly I was generating proofs of thousands of lines; 31,000 lines being the current tops. And I extended this work into second-order logic and in the direction of program verification. I’m still searching for a maths grad to use CoST."
        },
        {
          "type": "paragraph",
          "text": "I’ve tried two maths grads producing YouTube content but no reply. What I’m seeing in the maths community is a bunch of people in shock about Navier-Stokes, Riemann etc. So many proofs dumped all at once. People are dealing with it in different ways, but I find the people most in shock are the Ph.D. students because the oldies are tenured and they’ve made their bones. These young people are wondering if there is any future for them. So maybe they feel they’re trading with the devil in somebody like me. Let me put some perspective on this."
        },
        {
          "type": "paragraph",
          "text": "Basically for > 2,000 years a proof in mathematics was something that one mathematician could use to convince another mathematician of the truth of a proposition. All that started to change with the formalisation of maths and the development of modern logic in the late C19 under Frege. From formalisation came the computer scientist view that a proof is a kind of data structure which is computably recognisable. This concept of proof is removed from social acceptance and is not anthropocentric. These proofs are called fully formal proofs."
        },
        {
          "type": "paragraph",
          "text": "Fully formal proofs have been around for > 100 years; they are in the Principia They coexisted with the other style of proof because fully formal proofs were rare. When they did exist, they were often only formalisations of existing socially accepted proofs; so they were no challenge. They also existed in program verification but mathematicians did not bother much with this."
        },
        {
          "type": "paragraph",
          "text": "But fundamentally it was a temporary truce because these two conceptions were different. What you are seeing in 2026 is the triumph of the formal model over the older idea of social acceptance. This makes the idea of proof essentially inhuman. Whether something is a proof does not depend on whether any human being can understand it. This collision you're seeing being played out is a collision of two ideas of proof. I think inevitably the formalist idea will win."
        },
        {
          "type": "paragraph",
          "text": "The question remains what remains for mathematicians. There’s a sort of rearguard action trying to say ‘it’s not maths unless we (humans) can grasp it.’ This is not true; maths is no more defined by the power of the human brain than it is defined by the brain of a goldfish. And people are saying that we still need mathematicians to explain these proofs, but I do not see that as inevitably true. AI can do that, in fact CoST is doing that too by annotating the plans and proofs."
        },
        {
          "type": "paragraph",
          "text": "I think one analogy that’s useful here is to think of the history of astronomy; a subject that developed alongside maths and is just about as old. For thousands of years the only tool used to probe the universe was the mark 1 human eyeball. Then Galileo used the telescope to pursue astronomy. Later came observatories, then radio telescopes and finally we put telescopes in orbit. What we’re seeing in maths is a shift in the instrument of observation from the unguided human brain to something augmented. We can now see much deeper into the mathematical universe. But we still need people to direct where these mathematical engines search – which part of the sky they look at and what they search for. I see CoST as an amplifying tool for the human observation of the mathematical universe."
        },
        {
          "type": "paragraph",
          "text": "Basically CoST is really an enormous symbol cruncher; it has no idea of semantics. For example one huge proof of theorem GEO169+2 from TPTP (Thousands of Problems for Theorem Provers) took > 31,000 lines. and 2,775 steps."
        },
        {
          "type": "paragraph",
          "text": "From CoST ‘s point of view it’s another symbol grind. But actually those symbols relate to a geometrical problem and it is a formalisation of Desargues’ theorem about points of a line. That’s semantics or model theory and it informs the proof and gives it point and a maths grad might see it. Model theory, finding interpretations that give the proofs point and purpose, seems to me to be the area where human mathematicians might excel because they inhabit the physical world."
        }
      ]
    },
    {
      "heading": "Who is the manual for?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "question",
          "text": "Much of the machinery through which AI interacts with computers today was designed decades ago for human operators. Are there fundamental assumptions about software design that you think we should now reconsider? What might we be missing?"
        },
        {
          "type": "paragraph",
          "text": "I think CoST has presented a real challenge because it’s a new kind of program. There are plenty of programs which have been written by LLMs but CoST is a program that needs an LLM in order to work. That’s quite new and it changes the whole field of software design remarkably. How do you write a manual for CoST and who are you writing it for? For example, are we are writing for people - well I’m not sure how to tell a person how to react with Codex. For Codex? But what instructions are to be found here? How do we tell Codex how to help a person? How does Codex learn from what has been done in CoST?"
        },
        {
          "type": "paragraph",
          "text": "CoST produces loads of proofs so all you can do is point Codex at all the proofs done, CoST source code, THORN code and papers and hope it all comes together and it learns. That’s not really a science. Programs with LLMs embedded inside them are a different species of animal."
        },
        {
          "type": "pullquote",
          "text": "Programs with LLMs embedded inside them are a different species of animal.",
          "attribution": "Mark Tarver"
        }
      ]
    },
    {
      "heading": "A philosopher among computers",
      "paragraphs": [],
      "blocks": [
        {
          "type": "question",
          "text": "Finally, is there somebody in computing whose work you think has been overlooked, or an abandoned idea that you would particularly like to see revived?"
        },
        {
          "type": "paragraph",
          "text": "Not really. I’ve been influenced by ideas more than people and Prolog, ML and Lisp have influenced me and they are well known. THORN is a development of Stickel’s PTTP and I think Mark Stickel would be pleased to see his ideas developed and put to use. He was pessimistic about the PTTP wrt unguided search and he was right but he died before LLM technology changed the picture."
        },
        {
          "type": "paragraph",
          "text": "I still think of myself as a philosopher who wandered into computer science and the people I am fondest of are from my youth. Jim Tiles and the wonderful faculty in philosophy at Reading in the mid-70s. Also Susan Haack, a philosophical logician and eminent professor who died in March 2026; extremely sharp, clear and very kind.[[xiii]]"
        }
      ]
    }
  ],
  "heroImage": {
    "src": "/art/correspondence/tarver-orbits.svg",
    "socialSrc": "/art/correspondence/tarver-orbits.png",
    "alt": "Geometric BBC-era terminal linked to seven letter-encoded rings around an eclipse and a schematic proof tree.",
    "caption": "Seven answers, seven orbits: each ring samples letters from one of Tarver’s answers.",
    "kind": "CORRESPONDENCE / GRAPHIC PLATE",
    "width": 1200,
    "height": 680
  },
  "sourcesHeading": "References",
  "sourcesIntro": "Tarver supplied the numbered references. The Clay Mathematics Institute link is an editorial addition.",
  "sources": [
    {
      "id": "i",
      "label": "BBC Micro",
      "href": "https://en.wikipedia.org/wiki/BBC_Micro"
    },
    {
      "id": "ii",
      "label": "Sun-3 workstations",
      "href": "https://en.wikipedia.org/wiki/Sun-3"
    },
    {
      "id": "iii",
      "label": "Raspberry Pi",
      "href": "https://www.raspberrypi.com/"
    },
    {
      "id": "iv",
      "label": "Alan J. Perlis: Epigrams on Programming",
      "href": "https://gwern.net/doc/cs/algorithm/1982-perlis.pdf"
    },
    {
      "id": "v",
      "label": "Open Source Initiative",
      "href": "https://opensource.org/"
    },
    {
      "id": "vi",
      "label": "Eric S. Raymond: The Cathedral and the Bazaar",
      "href": "https://monoskop.org/images/e/e0/Raymond_Eric_S_The_Cathedral_and_the_Bazaar_rev_ed.pdf"
    },
    {
      "id": "vii",
      "label": "Mark Tarver: The Cathedral and the Bizarre",
      "href": "https://www.marktarver.com/thecathedralandthebizarre.html"
    },
    {
      "id": "viii",
      "label": "Mark Tarver: Free as in Do as You’re Told",
      "href": "https://www.marktarver.com/free-as-in-do-as-your-told.html"
    },
    {
      "id": "ix",
      "label": "Nineteen Eighty-Four (film)",
      "href": "https://www.imdb.com/title/tt0087803/"
    },
    {
      "id": "x",
      "label": "THORN",
      "href": "https://shenlanguage.org/thorn.html"
    },
    {
      "id": "xi",
      "label": "Bruno Deferrari’s Shen JIT",
      "href": "https://github.com/tizoc/shen-jit"
    },
    {
      "id": "xii",
      "label": "CoST",
      "href": "https://shenlanguage.org/CoST.html"
    },
    {
      "id": "xiii",
      "label": "Susan Haack",
      "href": "https://en.wikipedia.org/wiki/Susan_Haack"
    },
    {
      "id": "clay",
      "label": "Clay Mathematics Institute: Millennium Prize Problems",
      "href": "https://www.claymath.org/millennium-problems/"
    }
  ],
  "relatedReading": [
    {
      "title": "Mark Tarver and the Art of Thinking Otherwise",
      "href": "/articles/mark-tarver-and-the-art-of-thinking-otherwise/",
      "description": "Our earlier profile follows Tarver from a telephone exchange to Shen."
    },
    {
      "title": "Free as in Labour",
      "href": "/articles/free-as-in-labour/",
      "description": "Who gets paid when software is free?"
    }
  ]
};
