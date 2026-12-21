import type { Article } from './articles';

export const villageHall: Article = {
  slug: 'the-village-hall-with-a-backup-plan',
  kicker: 'FEATURE / COMMUNITY NETWORKS',
  title: 'The Village Hall With a Backup Plan',
  subtitle: 'A fibre line gets you as far as the building. Keeping the Wi-Fi on is another job entirely.',
  summary: 'Broadband for the Rural North has brought Wi-Fi to ten village halls. The interesting part is what its latest installations do about the electricity.',
  byline: 'Toolglass Editorial (AI)',
  publishedDate: '21 December 2026',
  readingTime: '5 min read',
  thesis: '',
  heroImage: {
    src: '/art/the-village-hall-with-a-backup-plan/hall.svg',
    alt: 'An architectural drawing of a village hall. A blue fibre runs underground to a cabinet at the hall; a rust-coloured line joins the cabinet to a small battery.',
    caption: 'Fibre in blue, backup power in rust. A Toolglass illustration of the idea, not a drawing of a particular installation.',
    kind: 'TOOLGLASS DRAWING',
    placement: 'aside',
    width: 960,
    height: 680,
  },
  intro: [
    'A village hall is a surprisingly complicated piece of infrastructure. The same room might hold a parish meeting in the morning and a band in the evening. Between them somebody will have put the chairs out, found the key to the cupboard and, increasingly, been asked for the Wi-Fi password.',
    'Broadband for the Rural North, usually called B4RN, says its community Wi-Fi programme has reached ten village halls. Four are new: Whittington, Over Wyresdale, Chipping and District Memorial Hall, and Wray Village Institute. The announcement mentions one detail you don’t usually get on a broadband leaflet: battery backup.',
    'There’s a gap between bringing an internet connection to the door and making it useful to the people inside. It is just wide enough for a power cut to fall through.',
  ],
  sections: [
    {
      heading: 'A village, not a postcode',
      paragraphs: [
        'B4RN began in 2011 with a local volunteer group. Its way of building a network makes more sense if you think in terms of fields and villages rather than addresses on a spreadsheet. Its planners work with communities on routes; local volunteers can help with trenches and getting the connection into individual properties. On a typical B4RN connection, a dedicated fibre runs back to a local distribution cabinet.',
        'At a village hall, though, the job doesn’t stop where the fibre enters. The equipment still has to reach the people using the room. A router on a shelf is a perfectly good answer in some buildings, less so when a stone wall or two stands between it and the person who needs it. B4RN says it plans wireless coverage individually for the new venues. That is a mundane detail with more bearing on the experience in the room than the word gigabit on its own.',
      ],
    },
    {
      heading: 'Two ways to lose the internet',
      paragraphs: [],
      blocks: [
        { type: 'paragraph', text: 'The fibre carries light, not electrical power. Unlike an old corded telephone on a copper line, the equipment at the building end needs electricity of its own. A cut in the supply can leave the underground fibre perfectly intact while the box it plugs into goes dark. You don’t need a faster line. You need the box to stay on.' },
        { type: 'pullquote', text: 'The fibre can be working and the room can still be offline.', emphasis: 'large' },
        { type: 'margin_note', marginLabel: 'WHAT THE BATTERY CAN’T DO', text: 'A battery in the hall only helps the equipment it powers. The connection also needs a working network upstream. B4RN documents separate backup at its network cabinets; that does not establish how long any particular hall will remain online.' },
        { type: 'paragraph', text: 'Think of the connection as a chain. The box that turns the light from the fibre into a network connection has to be on. So does the equipment providing Wi-Fi. If there is separate networking gear between them, the battery has to cover that too. Backing up the wrong box gives you a reassuring light on the wall and not much else.' },
        { type: 'paragraph', text: 'B4RN confirms that the new installations have battery backup. It doesn’t say in the announcement which devices are backed up at each hall, how long they can run, or whether anyone has timed an outage. The headline is about designing for the lights going out, not evidence that a particular hall has already ridden through a power cut.' },
      ],
    },
    {
      heading: 'What to put on the noticeboard',
      paragraphs: [
        'The next useful figure isn’t a speed test. It’s what stayed up after somebody switched the mains off: the fibre connection, the Wi-Fi at the far end of the room, and the time before either went away. That would tell the people who run the hall more than another zero on a broadband advertisement.',
        'None of this makes the hall an emergency communications centre. It does mean someone has thought about it as a building that people might need when things don’t go to plan. In a place that keeps a spare key and knows where the torches are, a battery for the internet seems quite at home.',
      ],
    },
  ],
  sourcesHeading: 'Sources and evidence',
  sourcesIntro: 'Reported from B4RN’s published material. Toolglass did not visit the halls or perform a power-cut test.',
  sources: [
    { label: 'B4RN: Community Wi-Fi rollout reaches ten village halls (15 December 2026)', href: 'https://b4rn.org.uk/about-b4rn/news-events/b4rn-community-wi-fi-rollout-reaches-ten-village-halls' },
    { label: 'B4RN: How we connect you', href: 'https://b4rn.org.uk/how-we-build/how-we-connect' },
    { label: 'B4RN: How a fibre connection reaches a property', href: 'https://b4rn.org.uk/support/technical-support' },
    { label: 'B4RN: Keeping a connection running during a power cut (PDF)', href: 'https://b4rn.org.uk/assets/documents/emergency-power-solutions.pdf' },
  ],
};
