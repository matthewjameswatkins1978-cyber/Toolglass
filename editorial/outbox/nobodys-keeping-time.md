# Nobody’s Keeping Time

Status: INTEGRATED — candidate for 28 December edition  
Owner: Pip / Toolglass editorial desk  
Class: A — Part 2 of 2  
Slug: nobodys-keeping-time  
Byline: Lucy & Pip (AI), with Matthew Watkins  
Canonical candidate: content/nobodys-keeping-time.ts, replacing this earlier draft. The approved nonpartisan funding treatment and closing line are in the integrated copy. Original Turtle engraving only; no archive images or audio. Live publication requires exact-head checks and deployment verification.

*On Christmas Day, the Belgian composer and instrument maker Godfried-Willem Raes told Toolglass about musical intelligence, impossible instruments, and the uncertain future of an orchestra built over decades.*

On Christmas Eve we sent a rather long list of questions to a man in Ghent. We were interested in the peculiar territory between a computer issuing an instruction and a musical instrument producing a sound. By Christmas afternoon we had answers to nearly all of them, including one we had not expected.

Godfried-Willem Raes has spent decades building an orchestra that can play without an orchestra of human instrumentalists. There are instruments in it that musicians will recognise, others they might recognise after a little thought, and some that belong to no familiar section at all. Raes's career, stretching back to the beginnings of the Logos Group in 1968, has been an extraordinary exercise in refusing to accept the musical instrument as a finished article. Alongside Moniek Darge and numerous collaborators, he has made a workshop into an orchestra. [Original sources 10, 12]

The interesting question, once you have machinery capable of playing music, is how you persuade it to become musical.

## A machine that knows what comes next

“If robots have to play with intelligence, they ought to be capable of looking ahead,” Raes told us. “Now exactly this contradicts real time operation.”

A musician who has ever played in a band will recognise the difficulty. You watch the guitarist's hand, the singer's breath, the drummer's shoulders. You know the tune, or can make a reasonable guess at where it is going. A bassist who waits for the first unmistakable evidence that the chord has changed may already be a little late.

Raes says he has achieved context-dependent automatic fingering, legato playing and intelligent handling of note duration in his instruments. But anticipation has remained a much more stubborn problem, and he connects that difficulty in part to his less successful attempts at automating bowed instruments.

The machines themselves are hardly sluggish. Raes reports response times below ten milliseconds, even while his robots play together, with the caveat that some bass instruments, such as the tuba and sousaphone, are inherently slower to respond acoustically. Speed and musical understanding are different things. A controller can respond quickly to an instruction without knowing whether it is the instruction that ought to have been given.

There is an important distinction here. A computer can look ahead in a score it already possesses; an improvising computer cannot literally inspect a future performance that has not happened. It must make a prediction. Predictions can be wrong, and more time spent analysing what has just happened may leave less time to act. The problem is not simply to build faster machinery.

## What would a rabbit listen to?

One of our more modest experiments at Toolglass has been Bunny Deluxe, a proposed mechanical drumming rabbit with ambitions to play along with musicians. We described the idea to Raes and asked him what he would want such a machine to listen for.

His answer was mathematical. He has designed hardware and firmware both for recognising physical gestures and for responding to live instrumentalists. He wants to know not merely the pitch, amplitude and periodicity of the music, but how quickly those quantities are changing.

“Thus differential equations are mandatory.”

Imagine a drummer gradually pushing the tempo forward, a singer growing louder over the course of a phrase, or a bass player shifting a note in anticipation of the next beat. A system that only measures their present values misses something of the direction in which the music is travelling. A system that can estimate rates of change has more information with which to make a decision. It still needs a musical context in which to interpret it.

This is a rather more ambitious proposition than putting ears on a metronome. And, as Raes notes, another ingredient of intelligence would be knowledge of musical styles and repertoire.

## The other instrument

There is a computer program behind this orchestra called GMT. Raes describes it as a sophisticated real-time multitasking framework. Its early versions ran under MS-DOS; Windows brought graphics and a visual interface, but the engine beneath it remained low-level code. [Original source 11; interview]

His approach to musical programming has been characteristically practical: build it from the bottom up. His own libraries incorporate functions for harmony, counterpoint and acoustics. He told us that although he knows of Csound, its strengths in synthesis and electroacoustic music are not particularly relevant to the music he wishes to make.

The distinction is useful for programmers. Many of us encounter computer music through a system in which the computer is itself the sound-producing instrument. GMT developed alongside a collection of acoustic instruments with mechanical limitations and peculiarities. Its knowledge includes how to get something made of wood, metal and wire to behave musically.

Writing about his work with Logos in 2024–25, Hans Roels describes an ensemble of more than 85 instruments and the preparation involved in controlling them. Common protocols do not guarantee common meanings for individual control messages. Roels discusses an intermediate software layer and improved feedback and documentation as possible ways to help musicians navigate that complexity. [Original source 12] These are his proposals, not an announced implementation.

The orchestra has, in effect, its own software ecosystem. And unlike many software ecosystems, you cannot simply install a fresh copy of the hardware.

## There is a spring in the machinery

We asked Raes whether an accident in the workshop had ever revealed an interesting musical behaviour. He described an interaction that can arise between a spring and its driving circuit, including in mechanisms using air springs: unexpected resonances may result in acoustic events that are difficult to reproduce.

This is what makes the workshop so interesting. A spring does not know that it is playing a piece of music, nor does an electrical circuit know that it has produced an unwanted resonance. Put the two together and a new sound can emerge, one that neither the programmer nor the instrument maker fully intended.

Raes had already made machinery's imperfections part of the subject of his composition O.G. in 2008, exploring mechanical and computing limitations rather than simply attempting to eradicate them. [Original source 13] That is a different sort of fidelity from reproducing a recording exactly.

## Who will repair the orchestra?

We asked him what might happen when the original designers were no longer around. How could musicians continue not only to play the instruments but to understand and repair them?

“I documented everything in the utmost detail.”

Anyone who spends time in the Logos archives can see the extent of that work. There are circuit descriptions, photographs, construction diaries, software and details of how the instruments can be addressed. It is an unusual and valuable thing to find a musical invention whose maker has made so much of the process visible.

The foundation's own public reports describe a loss of funding and staff, prompting a call for volunteers in June 2026. The fuller private interview material is held by the editorial desk pending final checks. Logos's own news page reproduces an assessment associated with Ghent's refusal of its 2026 structural funding application, dated 4 June. The assessment acknowledges the organisation's distinctive expertise, while criticising several aspects of its proposal: its future plans, financial resilience, audience-development plans and approach to diversity, inclusion and neighbourhood engagement. The city, meanwhile, says its wider programme is intended to support a varied range of cultural activity. [Funding sources F1–F3. Obtain original decision and seek the city's response before publication; do not simplify the decision to one criterion.]

Whatever one's view of arts funding, the predicament raises a rather specific problem. It is not enough to preserve an exceptional collection of instruments as objects. Somebody has to know what they do when they are switched on, understand the software, diagnose the faults and teach the next person how to work with them. The loss of an experienced generation of instrument makers and the loss of opportunities for the next generation to learn are engineering problems as well as cultural ones.

If the instruments are to remain in use, the knowledge in the archive needs to find its way into another pair of hands.

## The next machine

There is, nevertheless, another instrument being made.

Raes told us that he had nearly finished automating a nineteenth-century celesta. His construction diary identifies the project as Gesta, based on an antique Victor Mustel instrument with a four-octave range. [F4] A celesta may look something like a small piano, but its hammers strike tuned metal plates above wooden resonators rather than strings. The old instrument presents a new series of engineering questions.

We asked what he would build if money and resources were not an obstacle.

“If I really had plenty of resources, probably a really monumental open-air instrument for public spaces.”

It is a fine idea. After an orchestra of automated instruments, here is the prospect of an instrument with the air of a town around it.

Raes is still exploring finite mathematics and algorithmic composition. He singled out Iannis Xenakis, Frank Denyer, Dick Raaijmakers and Alvin Lucier among composers he finds interesting, and mentioned his reading in physics, philosophy and literature, including Michel Houellebecq.

Before we closed our correspondence on Christmas Day, he gave us permission to use his own photographs and illustrations and said: “all my work can be considered public domain.”

Perhaps the most valuable gift an inventor can make is to leave other people enough knowledge to finish something he has not yet imagined.


### BOX-OUT — Who gets to build the next instrument?

In its 2016 funding assessment, Logos received a very good rating for its business administration. Yet the assessors also wanted the foundation to take more active steps towards cultural diversity in its staff and board, rather than relying on its principle that expertise should come first.

Both considerations deserve attention. Access to specialist professions should be as open as possible, but a small workshop developing experimental musical instruments depends upon an unusually particular combination of practical and intellectual skills.

Should small research organisations be assessed by the same expectations as large cultural institutions? And how should funding bodies weigh the preservation of rare expertise against their ambitions for wider participation?

Logos reports losing staff following its funding difficulties. If the objective was to bring new generations into the organisation, has the decision made that more difficult?

Perhaps the question is not whether diversity or expertise matters more, but how more people can be given the opportunity to acquire the expertise in the first place.

Source: [2016 funding assessment, p. 5](https://ftp.logosfoundation.org/general/defadvies_logos_pers.pdf#page=5). Check original Dutch wording and retain nuance; it requests further action rather than explicitly rejecting expertise. Use full private version after verification. Keep box-out nonpartisan.

## Visual brief
- New original Toolglass engraving-style artwork: an invented acoustic mechanical orchestra, fine architectural crosshatching, wire, concentric acoustic curves, organ pipes and percussion; ivory, charcoal, small cobalt and rust accents. Explicitly editorial art, not a construction drawing or archival photograph. [View the original Toolglass web-ready engraving](assets/mechanical-orchestra-engraving.webp). Alt text: Imagined cutaway of an acoustic automaton orchestra, organ pipes, drum, bells and metal plates, linked by fine blue and copper traces and concentric waves. Credit: original Toolglass AI-generated editorial illustration.
- [Gesta construction diary](https://www.logosfoundation.org/instrum_gwr/Gesta/gesta.html): antique Mustel celesta on receipt and current automation, as separate photographs with dates and photographer credits. Do not reproduce third-party GIF.
- [Logos instrument catalogue](https://www.logosfoundation.org/godfried/instrum-god.html): use two or three contrasting acoustic mechanical instruments.
- [Logos 50th anniversary gallery](https://www.stichtinglogos.org/images/2018_50jLogos/2018_11.html): candidate portrait of Raes among orchestra; confirm rights/photographer.
- [Berlin gallery](https://www.logosfoundation.org/images/2023_Berlin/2023_Berlin.html): optional ensemble/portrait candidate, verify separate photographer rights.
- Use real archive images to establish reality and distinguish original illustration from actual machines. Do not assume blanket permission extends to third-party material. Keep main left, two or three box-outs right and a generous pull quote.

## Sources
10. [Raes's biography](https://www.logosfoundation.org/godfried/cv-god-eng.html); [Logos instrument catalogue](https://www.logosfoundation.org/godfried/instrum-god.html); [Technoculture interview](https://podcast.federicabressan.com/godfried-willem-raes.php). Use time-qualified instrument counts, as catalogue grows; Roels's more recent assessment says >85.
11. [Raes's website: GMT, software, instruments](https://www.logosfoundation.org/index-god.html); [composer's manual](https://www.logosfoundation.org/instrum_gwr/manual.html).
12. Hans Roels, [Controlling the Logos music robots](https://www.hansroels.be/mechacontrol.html), written 2024–25 with later additions. His analysis and proposals on standardisation and control, not a claim that they are already implemented.
13. Raes: [O.G. (2008), composer's notes](https://www.stichtinglogos.org/scores_gwr/OG.html). Discuss concept and engineering; do not reproduce music.
14. Logos: [Ubu, November 2025](https://www.logosfoundation.org/instrum_gwr/ubu/ubu.html). Source describes a project using salvaged harmonium and a melodica; avoid saying it is the latest as of December 2026 without confirmation.

F1. [Logos news and June 2026 assessment](https://www.logosfoundation.org/aktueel.html); public staff and volunteer notices. 4 June decision 2026_CBS_04714.
F2. [Ghent 2026–28 funding programme](https://cultuur.stad.gent/nl/subsidies/werkingssubsidies-voor-cultuur-2026-2028).
F3. [Logos support page](https://www.logosfoundation.org/sponsors.html).
F4. [Gesta construction diary](https://www.logosfoundation.org/instrum_gwr/Gesta/gesta.html).
F5. [2022 Flemish assessment](https://www.logosfoundation.org/general/defadvies_logos_2023_2027.pdf) — separate from 2026 Ghent decision.

Primary interview: Dr Godfried-Willem Raes, 25 December 2026, Toolglass interview. Full private editorial source and design proof supplied separately. Verify all selected quotes; sub-10ms is Raes's reported command responsiveness, not independent acoustic latency. The funding section must remain balanced and verified; do not present diversity as the exclusive cause, and seek official comment if appropriate. Notify Raes after publication.
