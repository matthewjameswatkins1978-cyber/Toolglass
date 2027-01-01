type Pick = { name: string; href: string; line: string };

// One checked rotation at a time. Previous selections go in the editorial queue.
export const threeOfTheBest = {
  date: '2027-01-01',
  label: '1 January 2027',
  picks: [
    {
      name: 'Got Papers?',
      href: 'https://gotpapers.scene.org/?page_id=709',
      line: 'Before the demoscene had the web, it had the post: explore its letters, disk covers, stickers and other surviving paper treasures.',
    },
    {
      name: 'The Secret Life of Machines',
      href: 'https://www.secretlifeofmachines.com/',
      line: 'Tim Hunkin’s illustrated companion to the television series makes the machinery behind fax machines, fridges and photocopiers fascinating again.',
    },
    {
      name: 'The Computer Arts Society',
      href: 'https://computer-arts-society.com/',
      line: 'An excellent doorway into the history of computer art and the people still making it, with exhibitions, archive material and talks.',
    },
  ] satisfies [Pick, Pick, Pick],
};
