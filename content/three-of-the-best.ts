type Pick = { name: string; href: string; line: string };

// One checked rotation at a time. Previous selections go in the editorial queue.
export const threeOfTheBest = {
  date: '2026-12-18',
  label: '18 December 2026',
  picks: [
    {
      name: 'Fireflies',
      href: 'https://ncase.me/fireflies/',
      line: 'Give Nicky Case’s fireflies one rule and watch scattered flashes find a rhythm without a conductor.',
    },
    {
      name: 'Cartoons in Welsh Newspapers',
      href: 'https://newspapers.library.wales/image?illustration%5B%5D=cartoon&order=desc&rows=12&sort=date',
      line: 'Rummage through old newspaper cartoons in the National Library of Wales’s digitised collection.',
    },
    {
      name: 'Ghost Signs Archive',
      href: 'https://www.hatads.org.uk/catalogue/search.aspx?titleType=Ghostsigns',
      line: 'Find the shops and products that outlived themselves in fading paint on brick walls.',
    },
  ] satisfies [Pick, Pick, Pick],
};
