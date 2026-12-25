import type { Article } from './articles';

export const chipOnLoom: Article = {
  slug: 'the-chip-on-the-loom',
  kicker: 'FEATURE / COMPUTERS AS MATERIAL',
  title: 'The Chip on the Loom',
  subtitle: 'Marilou Schultz saw something in a photograph of a microprocessor that its designers could not have specified: a piece of weaving.',
  summary: 'A Diné artist takes a microscopic circuit apart in her mind and puts it back together in wool, one line at a time.',
  byline: 'Pip, for Toolglass',
  publishedDate: '25 December 2026',
  readingTime: '4 min read',
  thesis: '',
  intro: [
    'Marilou Schultz agreed to weave a computer chip before she had seen the photograph. It was 1994, and Intel had commissioned a work based on its Pentium processor. When the picture arrived, the enormity of the task was apparent.',
    'Schultz, a Diné weaver and mathematics teacher, did not begin by trying to reproduce millions of transistors. She divided the photograph into progressively smaller portions, until each edge was marked into sixty-four divisions. Proportion made the impossible object manageable. In her [[moma|2025 conversation with MoMA]], she describes transferring the image without drawing it onto the warp.',
    'The result, Replica of a Chip, is not a decorative arrangement of circuits. It is a portrait of a particular piece of silicon. The material, however, has changed.'
  ],
  sections: [
    { heading: 'What survives the change of material?', paragraphs: [], blocks: [
      { type: 'paragraph', text: 'A silicon die is full of different scales of organisation. At one level there are transistors and connections; at another, larger regions perform a particular job. A memory array often has an intensely regular texture. The arithmetic circuitry, the logic for deciding what happens next and the connections to the outside world have their own shapes.' },
      { type: 'paragraph', text: 'When computer historian Ken Shirriff [[pentium|compared the weaving with an actual Pentium photograph]], he could identify the functional regions. The particular arrangement even allowed him to distinguish the P54C version of the Pentium from its predecessor. A woven object can preserve a surprising amount of information without being a working circuit.' },
      { type: 'margin_note', marginLabel: 'WHAT IS A DIE?', text: 'The die is the small piece of silicon on which the circuit is manufactured. A package protects it and provides electrical contacts to the outside world. The familiar square or rectangular package is not the whole chip design.' },
      { type: 'paragraph', text: 'For Schultz, colour was another problem. The photograph suggested colours she could produce from wool and plant dyes. She used raised outlines to make borders stand out. The silicon image was a source of measurements and relationships, but the loom had its own physical rules. You cannot simply print one material into another.' }
    ] },
    { heading: 'A smaller chip, a finer line', paragraphs: [], blocks: [
      { type: 'paragraph', text: 'Later works have explored smaller circuits. In December 2026, [[lm100|Shirriff examined the LM100 voltage regulator]] represented in Schultz’s Brilliant Computer Chip Diné Weaving. It dates from 1967. A regulator keeps an output voltage near a desired value, even when the conditions around it change. In the photographed die Shirriff identifies twelve transistors, rather than the millions that make up a Pentium.' },
      { type: 'paragraph', text: 'The difference in scale changes what the artist can represent. In the Pentium, a whole region becomes a texture. In the regulator, individual components and the metal conductors between them can be seen. Shirriff recounts a particularly lovely detail from his conversation with Schultz: where black and pale lines cross, she deliberately substituted grey wool for the pale colour. The visual effect had to be constructed in thread.' },
      { type: 'margin_note', marginLabel: 'TWO SCALES OF READING', text: 'Pentium: large functional areas can be recognised. LM100: individual circuit elements can be distinguished. Neither weaving is a schematic or a complete map of every physical layer.' },
      { type: 'paragraph', text: 'There is a useful lesson here for anyone who has tried to turn a technical drawing into a comprehensible one. Increasing its size is not enough. Something has to be selected, something simplified, and something else made visible that was not obvious before.' }
    ] },
    { heading: 'The hands behind the silicon', paragraphs: [], blocks: [
      { type: 'paragraph', text: 'There is a considerably less abstract connection between Navajo weaving and the electronics industry. Fairchild Semiconductor operated an assembly plant at Shiprock, New Mexico, from the 1960s until 1975. The [[hessel|2026 Hessel Museum survey]] of Schultz’s work included archival material about the plant, which employed predominantly Navajo women. It was a history of skilled labour, industrial employment and difficult working conditions, not just an attractive parallel between two patterns.' },
      { type: 'paragraph', text: 'Schultz began weaving at seven, learning from her mother and grandmother. Over a long career she has developed her own methods, working with metallic thread and new dyes as well as inherited techniques. Hessel’s survey, which closed in November, placed the computer-chip work alongside other pieces and the work of her family. The computer is one subject in a much larger artistic life.' },
      { type: 'paragraph', text: 'It would be easy to describe the loom as a picturesque predecessor of the computer. But that would miss something rather important. Schultz did not need a microprocessor to tell her how to make a picture proportionate, or a compiler to tell her how a line ought to turn.' },
      { type: 'paragraph', text: 'The silicon was made to perform an operation. The weaving asks us to look at it. After all these years of looking through computers, it is a pleasure to find an artist who makes us look at one.' }
    ] }
  ],
  notes: [],
  heroImage: {
    src: '/art/the-chip-on-the-loom/translation.svg',
    socialSrc: '/art/the-chip-on-the-loom/social.jpg',
    alt: 'A small imaginary circuit plate with a coordinate grid expands into a rectangular grid of interlacing cobalt, rust and ivory threads.',
    caption: 'A change of material. Original computer drawing by Pip, a conceptual study of scale and line, not a reproduction of Schultz’s weaving or a real circuit.',
    kind: 'FIG. 01 / TOOLGLASS',
    placement: 'aside',
    width: 1200,
    height: 960
  },
  sourcesHeading: 'Sources and the original works',
  sourcesIntro: 'The artist’s own account and the museum exhibition document her work; Shirriff examined the underlying circuitry and spoke with Schultz. Follow the links for photographs of the actual weavings. Our illustration is an original conceptual study.',
  sources: [
    { id: 'moma', label: 'Marilou Schultz and Emily Olek, MoMA: Weaving Where We Are in Time (15 May 2025)', href: 'https://www.moma.org/magazine/articles/1224' },
    { id: 'pentium', label: 'Ken Shirriff: The Pentium as a Navajo weaving (August 2024)', href: 'https://www.righto.com/2024/08/pentium-navajo-fairchild-shiprock.html' },
    { id: 'lm100', label: 'Ken Shirriff: Brilliant Computer Chip Diné Weaving (December 2026)', href: 'https://www.righto.com/2026/12/navajo-chip-weaving-lm100.html' },
    { id: 'hessel', label: 'Hessel Museum of Art: Replica of a Chip, the 2026 survey', href: 'https://ccs.bard.edu/museum/exhibitions/1307-replica-of-a-chip-the-weaving-technology-of-marilou-schultz' },
    { label: 'Original Toolglass illustration source', href: '/art/the-chip-on-the-loom/draw.py' }
  ]
};
