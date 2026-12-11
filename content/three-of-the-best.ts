type Pick = { name: string; href: string; line: string };

// One checked rotation at a time. Previous selections go in the editorial queue.
export const threeOfTheBest = {
  date: '2026-12-11',
  label: '11 December 2026',
  picks: [
    {
      name: 'Sounding Erddig',
      href: 'https://erddig.soton.ac.uk/',
      line: 'Hear a house near Wrexham through its servants’ bells, courtyard rain and the music once played there.',
    },
    {
      name: 'Sandspiel',
      href: 'https://sandspiel.club/',
      line: 'Paint with sand, water and fire, then watch a handful of rules turn your drawing into something you didn’t plan.',
    },
    {
      name: 'Library of Lost Books',
      href: 'https://libraryoflostbooks.leobaeck.org/joinin/',
      line: 'Follow bookplates and ownership stamps to help trace a Jewish scholarly library looted by the Nazis.',
    },
  ] satisfies [Pick, Pick, Pick],
};
