# The Ghost in the Drum Machine

Status: READY FOR FINISHING  
Owner: unclaimed  
Class: A — Part 1 of 2  
Slug: the-ghost-in-the-drum-machine  
Byline: Toolglass editorial team (confirm with Matthew)  
Remaining: verify figures, interview extracts, source credits, select illustrations, final copyedit and layout. Not approved for publication.

*Aphex Twin commissioned a drum machine that does not make electronic sounds. Instead, it hits a drum. The distinction opens up an unexpectedly rich world of musical engineering.*

There is an excellent photograph in the archives of the Logos Foundation. It shows two men apparently trying to get an extremely large piece of musical equipment into a barn. One is Yvan Vander Sanden. The other is Richard D. James, better known to the rest of us as Aphex Twin.

The machine had been brought from Ghent to Cornwall in December 2009. It weighed 94 kilograms, had its own wheels, and had been built to solve a deceptively simple problem: Richard wanted a computer that could hit things. [1]

Not play a recording of something being hit. Not synthesise the sound of something being hit. Actually hit it.

The machine was called HAT, short for Hit Any Thing. Its creator, the Belgian composer and instrument builder Godfried-Willem Raes, had already spent years developing mechanical instruments for Logos. James initially wanted to buy one of the foundation's existing machines, but there was a rather good reason for refusing: they belonged to an orchestra. Remove an instrument, and some of the works composed for the orchestra would no longer be performable in their original form. So Logos agreed to build a new one. [1]

It is worth pausing over that rather peculiar transaction. Here was an electronic musician buying what was, in effect, a collection of limbs.

## The difficulty of hitting something

The problem with a machine that hits anything is that anything is a rather broad specification. When we asked Raes about Richard's commission, he described it as “nearly a mission impossible due to physical restrictions”. His rule of thumb is that the beater should weigh somewhere around ten to twenty per cent of the object being struck. An implement useful for a large drum may be quite inappropriate for a little piece of metal. There is no single hammer with which to play the world.

HAT's answer was not to pretend those differences did not exist but to accommodate them. The finished machine has mechanisms for heavy percussion, smaller quick movements and shaking. Its steel structure is substantial: ideally the sound should come from the instrument, not from the furniture supporting it. [Original source 1; Christmas interview.]

There is something rather pleasing about the reversal. In software, an abstraction might allow us to treat a thousand sounds in exactly the same way. Here the abstraction ends at a MIDI message. Beyond it, the world insists on being made of matter.

Consider a MIDI note-on event. In a sampler it might select a recording; in a synthesiser it might begin an oscillator's envelope. In HAT it identifies a particular mechanism. A controller interprets the event, energises an electromagnetic actuator and moves a beater into contact with an object. Velocity changes the resulting attack. The room hears an actual physical event.

That is not a distinction between digital and analogue in the familiar record-shop sense. The instruction is digital; the movement and resulting sound are physical. Nor is the machine simply an alternative recording technique. The instrument itself can be programmed to do things a musician might not normally imagine when working with samples.

And it is here, somewhere between a MIDI cable and a piece of metal, that this becomes a technology story.

## Fifteen ways to hit a snare

In March 2014, James supplied Logos with a Ludwig snare drum for a second commission. The result, Snar_2, is a particularly good example of what happens if one begins designing a musical instrument without assuming it will be played by a human. [2]

Its thirteen internal beaters can strike separate areas of the membrane. Two externally mounted sticks provide rimshots. A pair of actuators control the contact of the snares with the resonating head; pressure can be varied and the two sides manipulated separately. The acoustic drum has effectively acquired an electronic vocabulary of its own. [2]

If you have ever played a snare, you will know that hitting the head, striking near its edge and catching the rim with the stick are not interchangeable musical events. Even a single drum presents a substantial palette of articulation. The machine's unusual anatomy opens up even more possibilities: simultaneous impacts at different points, rapidly alternating striking mechanisms, and changes to the snare response that can form part of the composition itself.

The temptation with any automated instrument is to ask how faithfully it can replicate a human player. But perhaps that is precisely the wrong question. A drummer has learned to exploit the capabilities of two hands. With fifteen striking mechanisms, we have a different musical instrument altogether, even if the vibrating membrane originally came from an ordinary drum kit.

## Where the bugs live

The construction diary is almost a magazine feature in its own right. It is a record of metalwork, calculations, electronics, tests and adjustments. It moves repeatedly between the workbench and the computer. The developers discovered, for instance, that a physical change to beater travel affected both speed and the useful range of velocity control. Early testing also demonstrated that the actuators could deliver rather more force than the instrument needed. [2]

For a programmer accustomed to an undo button, this is a sobering thought. A badly chosen value need not merely produce an unpleasant sound; it could ruin the instrument producing it.

Logos published the firmware documentation and source files. In the Snar_2 hub program, written in 2014, the code is a mixture of BASIC-style statements, low-level hardware assignments and real-time control logic. The MIDI input routine uses interrupts and a circular buffer: incoming bytes are collected without requiring the entire system to stop what it is doing. A second controller is responsible for the internal striking mechanisms. [2, 3]

There are limits that the firmware must respect. The snare tension mechanism uses adjustable electrical drive; safeguards reduce prolonged excessive loading. The developer's comments also record a change to the pulse modulation frequency after testing the actual machine, to avoid unwanted sound from the mechanism. [3]

It is a wonderfully literal lesson in embedded computing. One cannot finish the program on a laptop and declare that the job is done. The drum has a vote.

## A computer-controlled piano

James's enthusiasm for mechanical instruments predates HAT. In his electronic music there is a remarkable contrast between sounds that seem almost impossible to place in the physical world and the unmistakable intimacy of an acoustic piano.

The Yamaha Disklavier, introduced in the 1980s, is an acoustic piano equipped with electromechanical playback and sensors. The computer can issue performance instructions, but it is still the hammer striking a real string that produces the note. [4]

In discussing his work during the period around *Syro*, James described using percussion robots, MIDI-controlled pipe organs and a Disklavier, and made clear that these projects were largely separate from that album. [5] The subsequent EP *Computer Controlled Acoustic Instruments pt2*, released in January 2015, makes the connection unusually visible even in its working-file-like track titles. One piece is called *snar2*. [6]

That does not give us a complete inventory of instruments or a forensic account of his recording workflow. We know which machines Logos built for him; we do not have his session files or source code. It is an important distinction. What he and his collaborators have publicly documented is interesting enough without the benefit of invented mythology.

## The space between

There is a curious convergence here with much older musical technology. The paper roll of a player piano and an electronic sequence both encode a set of instructions, although their expressive possibilities and methods differ. Conlon Nancarrow spent decades exploring the things that could be composed for a piano when the limitations of human fingers and conventional performance were no longer the starting point. [7]

In a digital production environment, it is easy to forget that changing the method of performance can also change the language of composition. A piano roll on a computer is frequently used as a convenient substitute for a keyboard. What happens when it addresses an instrument that has no counterpart in human anatomy?

At that point the computer is no longer pretending to play a drum.

There is a drum, and there is nobody sitting behind it.

### BOX-OUT A — HOW A MIDI MESSAGE BECOMES A SOUND

Illustration: five stages linked left to right, or top to bottom in a narrow right rail.

1. Sequencer issues a note event and velocity.
2. Embedded controller translates the event to an actuator command.
3. Driver circuitry energises the solenoid (an electromagnetic actuator).
4. The mechanism moves and the beater strikes the instrument.
5. The drumhead and surrounding air vibrate; a microphone can record the result.

This is a conceptual signal path, not a circuit diagram or a claim that every Logos instrument uses precisely the same implementation.

### BOX-OUT B — TWO VERY DIFFERENT DRUM MACHINES

| | HAT | Snar_2 |
|---|---|---|
| Year | 2009 | 2014 |
| Purpose | Multi-object percussion | Automated Ludwig snare |
| Weight (without case) | 94 kg | 22 kg |
| Control | MIDI | MIDI |
| Distinguishing feature | Selection of physically different striking mechanisms | 13 internal beaters, two rimshot sticks, adjustable snare response |

Source: [1, 2]. These figures are from the builders' specifications. Not a complete inventory of Aphex Twin's machines.

### BOX-OUT C — OTHER IMPOSSIBLE PERFORMERS

- **Conlon Nancarrow:** punched player-piano rolls as a compositional medium, allowing intricate relationships between simultaneous tempos. [7]
- **Squarepusher and Z-Machines (2014):** a specifically robotic ensemble that permitted instrumental actions beyond human anatomy. [8]
- **Pat Metheny's Orchestrion (2010):** a guitarist working with a collection of mechanically operated acoustic instruments, including instruments custom built by Eric Singer and LEMUR. [9]


## Picture desk
- [HAT build diary](https://www.logosfoundation.org/instrum_gwr/HAT.html): December 2009 delivery photograph and assembled machine; verify photographer and date.
- [Snar_2 archive](https://logosfoundation.org/instrum_gwr/snar2.html): full assembly, internal striker array, rimshot detail and signed construction plan (2 April 2014). Preserve original signature; credit Raes/Logos and named construction collaborators as appropriate.
- Existing design proof: The Empty Stool, an original Toolglass conceptual illustration, not historical imagery. Use original drawings as archive plates where appropriately cleared. Raes granted use of his own artwork; verify individual third-party credits separately.

## Sources
1. Godfried-Willem Raes, Logos: [HAT design, MIDI map, specifications and construction diary](https://www.logosfoundation.org/instrum_gwr/HAT.html). 2009 instrument; 94 kg; Cornwall delivery; credit collaborators Kristof Lauwers, Yvan Vander Sanden, Moniek Darge, Johannes Taelman; delivery also Troy Rogers.
2. Raes, Logos: [Snar_2 design and diary](https://logosfoundation.org/instrum_gwr/snar2.html). 2014 instrument; supplied Ludwig; 13 membrane beaters, two rimshot sticks; two snare actuators; 22 kg; Kristof Lauwers and Mattias Parent credited as collaborators.
3. Logos source code: [Snar2_Hub.bas](https://logosfoundation.org/instrum_gwr/snar2/picworks/Snar2_Hub.bas) (version 1.2 dated 22 April 2014); [Snar2_Beaters_Midi_Irq.inc](https://logosfoundation.org/instrum_gwr/snar2/picworks/Snar2_Beaters_Midi_Irq.inc). Explanations based on documentation and readable source, not hardware testing or a complete firmware audit. Hub source header declares public domain; independently verify before reproducing any portion.
4. Yamaha: [History of Disklavier](https://hub.yamaha.com/pianos/p-history/celebrating-30-years-of-disklavier-the-history-of-disklavier-part-i/); [sensors and solenoids](https://usa.yamaha.com/products/contents/proaudio/training_support/micro_tutorial/20170713/index.html).
5. Philip Sherburne, Pitchfork, 18 September 2014: [Strange Visitor: A Conversation With Aphex Twin](https://pitchfork.com/features/cover-story/9506-strange-visitor-a-conversation-with-aphex-twin/). Also [The FADER interview](https://www.thefader.com/2014/09/23/aphex-twin-interview). [Noyzelab 2014 interview archive, part 1](https://web.archive.org/web/20141103131334/http://noyzelab.blogspot.co.uk/2014/11/syrobonkers-part1.html), [part 2](https://web.archive.org/web/20141113070943/http://noyzelab.blogspot.com/2014/11/syrobonkers-part2.html). Treat anecdotes as interview claims, not independently established engineering facts.
6. Aphex Twin official Bandcamp: [snar2, released 23 January 2015](https://aphextwin.bandcamp.com/track/snar2). Track name and official release metadata only. No inference of full session instrumentation.
7. [IRCAM: Conlon Nancarrow's workcourse](https://resources.ircam.fr/en/composer/conlon-nancarrow/workcourse); [Encyclopedia of Arkansas biography](https://encyclopediaofarkansas.net/entries/samuel-conlon-nancarrow-1724/).
8. [Pitchfork: Squarepusher collaborates with robots on new EP](https://pitchfork.com/news/53991-squarepusher-collaborates-with-robots-on-new-ep/), February 2014.
9. [Nonesuch: Orchestrion credits](https://www.nonesuch.com/albums/orchestrion); [Berklee: Eric Singer profile](https://college.berklee.edu/news/2713/alumni-profile-eric-singer-91).

Primary interview: Dr Godfried-Willem Raes, 25 December 2026, Toolglass interview. Full private editorial source and design proof supplied separately to Pip. Do not publish raw correspondence.
