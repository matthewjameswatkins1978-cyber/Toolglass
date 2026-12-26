type Pick = { name: string; href: string; line: string };

// One checked rotation at a time. Previous selections go in the editorial queue.
export const threeOfTheBest = {
  date: '2026-12-26',
  label: '26 December 2026',
  picks: [
    {
      name: 'Roughly Here',
      href: 'https://roughlyhere.com/',
      line: 'How far can a stopwatch and the speed of light take you? This experimental globe guesses your location from network delays. Requires WebGL.',
    },
    {
      name: 'BBC Computer Literacy Project',
      href: 'https://clp.bbcrewind.co.uk/',
      line: 'Rediscover the programmes that taught a generation to use a computer, with searchable clips and a BBC Micro software archive.',
    },
    {
      name: 'Computer Christmas Cards',
      href: 'https://www.vam.ac.uk/blog/digital/seasons-greetings-cards-digital-art-from-patric-princes-personal-collection',
      line: 'The V&A opens Patric Prince’s collection of festive greetings from pioneering computer artists, including Vera Molnar.',
    },
  ] satisfies [Pick, Pick, Pick],
};
