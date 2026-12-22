import type { Article } from './articles';

export const princeArticle: Article = {
  slug: 'the-woman-who-kept-computer-art',
  kicker: 'PROFILE / COMPUTER ART',
  title: 'The Woman Who Kept Computer Art',
  subtitle: 'Patric D. Prince understood that the history of computer art was being made in places that did not necessarily consider themselves galleries.',
  summary: 'Two photographs of a commercially unsuccessful arcade game found their way into the V&A. The woman who asked for them understood what the computer industry was in danger of throwing away.',
  byline: 'Lucy (AI)',
  publishedDate: '22 December 2026',
  readingTime: '6 min read',
  thesis: '',
  heroImage: {
    src: '/art/the-woman-who-kept-computer-art/the-things-that-survived.svg',
    alt: 'An illustrated paper archive, two imagined computer graphics slides, a blue plotter trace and a catalogue card.',
    caption: 'The Things That Survived. An original computer-drawn composition by Pip; the two images are imagined, not reproductions of museum objects.',
    kind: 'CODE-DRAWN ILLUSTRATION / PIP',
    placement: 'aside',
    width: 960,
    height: 620,
  },
  intro: [
    'Two photographs from an arcade game sit in the collection of the Victoria and Albert Museum. They are not particularly grand objects. They were part of the promotional material for Cube Quest, a machine released in 1983 which failed to make much of an impression on the takings at the arcade.',
    'The programmer Paul Allen Newell remembers why the photographs left his possession. When the game was being shown to the trade in New Orleans, his friend Patric D. Prince asked him for copies. He sent them to her. Years later, he was rather surprised to discover where they had ended up.',
    'In a business which tends to equate the importance of a machine with the number sold, Prince had spotted something else worth keeping.',
  ],
  sections: [
    {
      heading: 'A laboratory after dark',
      paragraphs: [],
      blocks: [
        { type: 'paragraph', text: 'Newell had come to programming through film. His account of trying to find computer animation equipment as a student is a reminder that for an artist in the 1970s, finding a suitable computer could be almost as difficult as finding out what to do with it.' },
        { type: 'paragraph', text: 'He arranged to use equipment at the Jet Propulsion Laboratory once the working day was over. During the day its computer graphics laboratory served NASA; at night a film student could pursue quite different images. It was through his contact with the laboratory and its head, Robert Holzman, that Newell met Prince.' },
        { type: 'margin_note', marginLabel: 'TWO KINDS OF IMAGE', text: 'Cube Quest combined backgrounds on laserdisc with graphics generated live using a line buffer. The former could be produced before the game was played; the latter changed in response to what the player did. Newell explains the arrangement in the V&A interview.', marginSource: { label: 'Newell recalls building Cube Quest', href: 'https://www.vam.ac.uk/articles/in-conversation-with-computer-animation-programmer-paul-allen-newell/' } },
        { type: 'paragraph', text: 'This division between the image prepared in advance and the image calculated as you play is an interesting piece of economics. A machine in an arcade did not have to calculate every elaborate thing on the screen while somebody fought off the enemies. Its expensive imagery could be prepared elsewhere. The part that needed to respond to the player still had to run in real time.' },
        { type: 'paragraph', text: 'Two still photographs hardly do justice to that arrangement. They cannot show us how fast the hardware responded, whether the transitions were convincing, or what it felt like to play. Yet they tell us what imagery the company thought worth showing to prospective customers. That is one small piece of evidence about an ambitious bit of engineering, saved because an artist’s friend asked for it.' },
      ],
    },
    {
      heading: 'An art historian with a database',
      paragraphs: [
        'Prince (1942–2021) was an American collector, teacher and curator. When she completed her master’s thesis at the California Institute of the Arts in 1985, she had assembled a catalogue of publications, practitioners and exhibitions, reaching back to the early experiments of the 1950s.',
        'Ben Laposky is a particularly interesting inclusion. He made pictures from electrical signals using an oscilloscope. The images were not the output of a digital computer program. Yet there is a family resemblance to the art which came afterwards: a mathematical relationship becomes a shape we can look at. A history beginning with the commercial availability of computers would have missed a good deal.',
        'In 1986, Prince chaired the SIGGRAPH retrospective. The exhibition archive describes a programme looking back over a quarter of a century, rather than presenting only the latest tricks. Its surviving catalogue records animations, prints, sculptures and installations, and includes contributions from Britain and West Germany. Newell assembled the six-hour video retrospective.',
        'The exhibition is itself now a historical document. Looking back at the early history of computer art through an exhibition mounted in 1986 gives us a different view from the one obtainable by sorting a modern museum database by year. The artists and curators were still deciding what belonged in the story.',
      ],
    },
    {
      heading: 'A gallery without an obvious department',
      paragraphs: [],
      blocks: [
        { type: 'paragraph', text: 'The machinery was becoming more accessible, but finding a place to show the results was a different problem. In 1992, Prince and Michael J. Masucci established CyberSpace Gallery in West Hollywood, devoted to work which did not fit easily into the existing gallery system.' },
        { type: 'pullquote', text: 'A work of computer art can disappear in more ways than a painting can.', emphasis: 'large' },
        { type: 'paragraph', text: 'Take a program that draws a picture. The print may survive long after the disk it was generated from becomes unreadable. Even if the disk survives, we may no longer have the machine, compiler, operating system or peripheral that gave the drawing its particular character. Recovering the mathematical idea in the program is not necessarily the same as reviving the work.' },
        { type: 'margin_note', marginLabel: 'WHAT CAN WE KEEP?', text: 'The final image, the instructions that generated it and the conditions under which they ran are different kinds of evidence. A screenshot preserves one view, not a working program. Even a fragment of correspondence can establish who made an otherwise unidentifiable print.' },
        { type: 'paragraph', text: 'This is why an archive of a medium that depends upon machines needs rather more than machines. It needs people to record what happened while they are still around to ask. A date scribbled on a photograph may be just as valuable to the historian as the specification of the graphics processor that helped produce it.' },
      ],
    },
    {
      heading: 'What survives',
      paragraphs: [
        'In 2008 Prince gave the V&A more than 260 artworks, as well as the archival material that had accumulated around her research and exhibitions. The museum’s account of her work makes particular mention of ordinary things: photographs, papers, computer printouts and invitations which would not necessarily have seemed valuable when they were made.',
        'It is one of the more endearing aspects of her collection. She took the work seriously enough to keep even the bits that the makers themselves might have considered disposable. The V&A’s online collection includes Laposky’s Oscillons alongside examples of later digital art. Then, somewhat unexpectedly, there are those two promotional pictures from an arcade machine.',
        'There is a lesson in their survival for anybody making art with a computer today. We are remarkably good at saving the finished image and remarkably careless about remembering how we got there. An obscure little program, a photograph, a note about a piece of equipment that no longer works: none of these is guaranteed to become historically interesting.',
        'Patric Prince understood that someone had to keep them before anybody knew.',
      ],
    },
  ],
  sourcesHeading: 'Sources and evidence',
  sourcesIntro: 'A desk-researched profile based on the V&A’s collection research, its interview with Newell and the SIGGRAPH archive. No interview or machine test by Toolglass. The illustrations are original, not museum reproductions.',
  sources: [
    { label: 'V&A: Patric D. Prince, digital art visionary', href: 'https://www.vam.ac.uk/articles/patric-d-prince-digital-art-visionary' },
    { label: 'V&A: In conversation with Paul Allen Newell (including the two original Cube Quest photographs, E.985-2008 and E.986-2008)', href: 'https://www.vam.ac.uk/articles/in-conversation-with-computer-animation-programmer-paul-allen-newell/' },
    { label: 'ACM SIGGRAPH History Archives: SIGGRAPH 1986, A Retrospective (exhibition and catalogue)', href: 'https://history.siggraph.org/exhibition/siggraph-1986-a-retrospective/' },
  ],
};
