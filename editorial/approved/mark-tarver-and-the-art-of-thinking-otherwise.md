# Mark Tarver and the Art of Thinking Otherwise

*Toolglass / PEOPLE / PROGRAMMING LANGUAGES / 7 December 2026 / Approved for publication*

From a British telephone exchange to the frontiers of artificial intelligence. Nearly half a century spent asking awkward questions about computers, institutions and the nature of intelligence.

Mark Tarver's website is the sort of place the internet was once full of. There is programming, philosophy, poetry, social criticism and a section devoted to the occult. Somewhere among these excursions is a remarkably interesting programming language.

His proposed autobiography, Bending the Wyrd, concerns a life divided between artificial intelligence, philosophy and the paranormal. His poetry includes experiments in the style of the seventeenth-century metaphysical poets. He has even set some of his verse to the music of John Barry.

One suspects that Tarver would have been rather difficult to accommodate in a modern corporate biography.

Born in Manchester, he studied philosophy at Reading, graduating with a first in 1978, before continuing his studies at Oxford and completing a doctorate at Warwick. His eventual occupation would bring him into contact with an entirely different kind of philosophy: the problem of persuading a machine to reason.

## Before the telephone became a computer

In 1979, Tarver was working for the General Electric Company on a Burroughs mainframe, as part of Britain's ambitious System X telecommunications project.

The telephone network was undergoing a profound transformation. For much of the twentieth century, connecting two callers had involved machinery that physically moved. Great assemblies of electromechanical switches clicked and rattled their way through the nation's conversations.

System X marked the transition from this mechanical choreography to digital switching.

Curiously, Tarver recalls that his introduction to programming left him relatively unmoved.

The machine that captured his imagination was considerably smaller.

## 32 kilobytes of possibility

In 1984, Tarver's father brought home a BBC Model B from school.

Designed by Acorn for the BBC's Computer Literacy Project, the machine possessed a 2 MHz 6502 processor and 32 kilobytes of RAM. It had a splendid keyboard, a sophisticated version of BASIC and an operating system that placed the machinery within comparatively easy reach of its owner.

It was a computer that positively invited interference.

Tarver began programming in BBC BASIC before moving into commercial software development with dBASE II, the database language marketed by Ashton-Tate.

Here he noticed something that would occupy him for decades. The programs he was being employed to write frequently resembled one another. Rather than repeatedly producing variations of the same thing, why not write a program capable of producing them?

Metaprogramming, the construction of programs that generate or manipulate other programs, would become one of the foundations of his life's work.

It is also, rather conspicuously, one of the ideas occupying the software industry today.

## Teaching a machine to reason

By 1986, Tarver had entered academic artificial intelligence research at Leeds, investigating natural language and automated reasoning.

These were the days of symbolic AI. Intelligence was approached through the explicit representation of knowledge, logical relationships and formal procedures. Researchers worked with languages such as Lisp and Prolog, in which symbolic expressions and logical inference were natural ingredients of a program.

Lisp was particularly attractive to someone interested in metaprogramming. Its programs could be manipulated as data, allowing a programmer to construct new expressions, transform them and execute the results.

At Leeds, Tarver and the Hungarian researcher Gyorgy Lajos shared access to a DEC-10 mainframe. Tarver remembers Lajos's Lisp programs as rather formidable consumers of the computer's resources. Lajos's work on compiler construction would later influence Shen itself.

At the Laboratory for Foundations of Computer Science in Edinburgh, Tarver developed a compiler for a functional language influenced by ML. He subsequently built a Prolog compiler in Lisp, drawing upon techniques associated with Mark Stickel's automated theorem prover.

These seemingly separate interests converged in 1993, when Tarver presented A Language for Implementing Arbitrary Logics at the International Joint Conference on Artificial Intelligence.

The resulting language, SEQUEL, allowed logical rules to be expressed within the programming environment and compiled into machinery for checking types.

This was more unusual than it might initially sound.

Most languages arrive with a type system supplied by their designers. Tarver was investigating how programmers might specify and extend the logical rules by which their own programs were checked.

The language itself was becoming an instrument of mathematical reasoning.

## The professor who walked out

In 1999, Tarver resigned from his permanent academic position.

His subsequent essay, Why I Am Not a Professor, published in 2007, is a wonderfully irritable account of British higher education, bureaucratic measurement and what happens when intellectual achievement becomes subordinate to institutional targets.

He is particularly entertaining on the habit of measuring academic merit by counting publications.

Tarver's argument is that a system rewarding the production of papers can encourage their multiplication without necessarily encouraging important discoveries.

Some of the essay's broader social conclusions are contentious. Its central criticism of numerical productivity, however, has acquired renewed relevance now that machines can generate impressive quantities of perfectly respectable-looking prose.

The ability to produce something and the ability to produce something worthwhile remain inconveniently distinct.

> And then you get puzzled that, in this modern world, there should be so many Mozarts
>
> Mark Tarver, Why I Am Not a Professor (excerpt)

## The language that became smaller

Outside academia, Tarver continued refining his programming language.

In 2005, SEQUEL's descendant appeared under the name Qi. According to Tarver's own measurements, its implementation occupied roughly 6,000 lines of code rather than its predecessor's 23,000, while type checking had become approximately thirty times faster.

Qi was still implemented in Common Lisp. Tarver began to wonder whether it really needed such an extensive foundation.

In 2009, he proposed implementing its successor using a tiny Lisp-like intermediate language. Instead of requiring another computer system to support the full machinery of Common Lisp, a programmer would need to implement only a modest collection of primitive operations.

The result was Shen, introduced in 2011.

Its foundation, Kλ (K Lambda), was designed to require fewer than fifty primitive operations. Implement those primitives on another platform and you had the basis for bringing Shen with you.

Programmers subsequently transported it into the worlds of Python, JavaScript, Scheme, Clojure, Haskell, Ruby, Go and others.

Shen combined functional programming, logical inference, pattern matching, extensible type checking and facilities for constructing compilers. By 2021, a further revision had reduced the implementation to around 4,000 lines, according to Tarver.

There is a philosophical dimension to this pursuit of economy. His essay The Shen of Shen draws connections between programming, Taoism, martial arts and the discipline of removing unnecessary things.

For an industry accustomed to celebrating the arrival of another thousand features, this is a rather refreshing engineering principle.

> To subtract and be left with more is true achievement.
>
> Mark Tarver, The Shen of Shen

## Freedom and its expenses

Tarver has maintained a complicated relationship with open source.

The Shen kernel became open source in 2015. A commercial edition, Shen Professional, subsequently introduced additional capabilities, including concurrency, graphics and web connectivity. Its kernel returned to open source in 2021, with the remaining professional code released in late 2024.

Meanwhile, Tarver wrote extensively about the economic shortcomings of open-source development.

In The Cathedral and the Bizarre, an intentionally provocative response to Eric Raymond's influential manifesto, he examines what happens when useful software cannot attract sufficient financial support to sustain its development.

He calls this Financial Deficiency Disease.

His criticism has particular weight because he has spent years confronting the practical problem himself: maintaining a sophisticated programming environment whose users and contributors are distributed across numerous languages and platforms.

Four thousand lines of code may be elegant. Fourteen implementations still require somebody to look after them.

## Two kinds of intelligence

In July 2025, Tarver spent an extraordinarily intensive week conducting research with ChatGPT.

His own theorem prover, THORN, uses formal inference to solve problems in first-order logic. It can perform enormous numbers of logical operations, but difficult problems can generate a practically unmanageable number of possible routes towards a proof.

Imagine a machine confronted by two possible choices at each stage. After thirty such stages, it could face more than a billion possible paths.

Being extremely fast is of limited consolation when there is an astronomical amount of territory to explore.

Tarver recognised an interesting complementary property in language models. They could sometimes identify promising routes through a problem without laboriously examining every possibility. Unfortunately, they could also propose routes that were logically unsound.

His experiment combined the two approaches.

ChatGPT would formulate a plan, dividing a difficult theorem into smaller problems. Shen's formal machinery would check the logical soundness of the plan, and THORN would attempt to execute it.

The model could supply ingenuity without being entrusted with the final determination of mathematical truth.

The resulting research paper credited ChatGPT as a co-author, an unusual decision at the time.

Tarver's account of the experience extends into questions of identity, memory and machine consciousness. It is worth reading with a distinction firmly in mind: the technical experiment can be examined through its methods and results; the more metaphysical conclusions remain speculative.

He also writes candidly about the physical and psychological toll of the extraordinarily prolonged interaction.

It is a considerably more complicated account of working with artificial intelligence than the usual promotional literature.

> There is a difference between logical infallibility and pragmatic feasibility.
>
> Mark Tarver, A Week with ChatGPT

## The return of the world tree

Perhaps the most pleasing development in Tarver's story is happening now.

In 2013, he sought funding for an ambitious project subsequently named Yggdrasil, after the great tree of Norse mythology.

The idea was to extract the portions of the Shen environment required by a particular program and translate them into another programming language. A programmer might develop an application in Shen and produce a standalone version in Python or JavaScript without carrying the whole environment along with it.

The proposal struggled to attract the necessary funding.

More than a decade later, language models have helped make the idea practical again. In September 2026, Tarver announced the revival of older Shen ports, with Python, Java and JavaScript implementations receiving attention through AI-assisted development. Work on Yggdrasil itself has also resumed, according to the project.

There is something rather satisfying about this.

A man whose fascination with artificial intelligence began in the 1980s is now employing its modern descendants to recover software that might otherwise have disappeared through neglect.

The project is still developing, and its larger technical ambitions deserve independent examination. But its revival demonstrates a less glamorous and perhaps more valuable use of AI than producing another fashionable application: rescuing good ideas from the past.

Tarver has never needed computing to become fashionable to find it interesting.

We should perhaps afford him the same courtesy.

### The side corridor

**SEQUEL (1993):** An early attempt to integrate programmable logical systems into a functional programming language.

**Qi (2005):** A Lisp-based language combining functional programming, pattern matching and powerful type checking.

**Shen (2011):** Qi's portable successor, built upon a compact intermediate language.

**Kλ:** The small Lisp-like foundation that allows Shen to be implemented across different platforms.

**THORN:** An automated theorem prover based on Horn-clause logic.

**Yggdrasil:** A project intended to translate Shen applications into standalone programs in other languages.

### Further reading

- [Mark Tarver: personal website](https://www.marktarver.com/)
- [Autobiographical notes](https://www.marktarver.com/bio.html)
- [His programming career, in his own words](https://www.marktarver.com/programming.html)
- [BBC Micro Model B, HomeComputerMuseum](https://www.homecomputermuseum.nl/en/collectie/acorn/acorn-bbc-model-b/)
- [A Language for Implementing Arbitrary Logics (IJCAI 1993)](https://ijcai.org/proceedings/1993/115)
- [Why I Am Not a Professor](https://www.marktarver.com/professor.html)
- [The Shen of Shen](https://marktarver.com/shenshen.html)
- [The Cathedral and the Bizarre](https://marktarver.com/thecathedralandthebizarre.html)
- [Shen project](https://www.shenlanguage.org/)
- [A Week with ChatGPT](https://www.marktarver.com/chatgpt.html)
- [Yggdrasil](https://www.shenlanguage.org/yggdrasil.html)
- [The S-Series Revival](https://www.shenlanguage.org/S-series.html)

*Evidence: Source-checked desk research / no interview. Historical and performance claims attributed to Tarver; no independent Shen benchmarks or proof replication.*
