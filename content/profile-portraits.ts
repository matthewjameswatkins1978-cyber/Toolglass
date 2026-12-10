import type { Article } from './articles';

type ProfilePortrait = {
  placement: 'opening' | 'archive';
  art: NonNullable<Article['heroImage']>;
};

export const profilePortraits = new Map<string, ProfilePortrait>([
  ['susan-graham-and-the-tools-that-look-back', {
    placement: 'opening',
    art: {
      src: '/art/people/susan-graham.svg',
      alt: 'Angular portrait of Susan Graham, with side-swept hair and a broad smile, beside a cobalt call graph.',
      caption: 'A program leaves a trace. A call graph echoes Graham’s work on tools that show what code does.',
      kind: 'PEOPLE / SUSAN GRAHAM',
      width: 840,
      height: 560,
    },
  }],
  ['judy-malloy-and-the-novel-with-no-front-door', {
    placement: 'opening',
    art: {
      src: '/art/people/judy-malloy.svg',
      alt: 'Angular portrait of Judy Malloy with a straight fringe and a hoop earring, among index cards and branching cobalt lines.',
      caption: 'Index cards and branching lines recall Malloy’s narrabases.',
      kind: 'PEOPLE / JUDY MALLOY',
      width: 660,
      height: 880,
    },
  }],
  ['cynthia-solomon-and-the-computer-that-wasnt-the-lesson', {
    placement: 'opening',
    art: {
      src: '/art/people/cynthia-solomon.svg',
      alt: 'Angular portrait of Cynthia Solomon with a silver bob and wire-rim glasses beside a square Logo-style turtle path.',
      caption: 'The spiral is a nod to Logo’s programmable turtle.',
      kind: 'PEOPLE / CYNTHIA SOLOMON',
      width: 720,
      height: 720,
    },
  }],
]);
