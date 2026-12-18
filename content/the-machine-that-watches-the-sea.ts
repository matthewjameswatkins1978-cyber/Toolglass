import type { Article } from './articles';

export const seaArticle: Article = {
  "slug": "the-machine-that-watches-the-sea",
  "kicker": "FEATURE / COMPUTING IN THE WILD",
  "title": "The Machine That Watches the Sea",
  "subtitle": "On Anglesey, a small company is teaching computers to recognise marine life in a decidedly inhospitable environment.",
  "summary": "A boat is an inconvenient way to fetch a hard drive. An Anglesey company is working out what a computer can learn about marine life before the data leaves the water.",
  "byline": "Toolglass editorial",
  "publishedDate": "12 December 2026",
  "readingTime": "3 min read",
  "thesis": "Putting computation close to a sensor can make monitoring at sea more practical. What the machine fails to notice matters as much as what it sends ashore.",
  "intro": [
    "A boat is an inconvenient way to fetch a hard drive. Worse, AMRC Cymru’s account of offshore monitoring describes motion-triggered cameras filling those drives with seaweed, algae and litter. The occasional encounter worth keeping was buried in thousands of hours of footage.",
    "David Gold’s team at Ecodetect, based at M-SParc on Anglesey, had software that could sift the recordings. It did the work off-site. Somebody still had to go to sea to get the footage.",
    "Could the computer do some of the sifting before anybody set out in a boat?"
  ],
  "sections": [
    {
      "heading": "From the factory to the water",
      "paragraphs": [
        "An AMRC Cymru engineer worked through Gold’s code and looked for hardware that could run it near the camera. The team had previously used local processing to count things in food production. The useful bit travelled: instead of taking a whole recording back to a computer, bring enough computer to the recording.",
        "The feasibility study mapped out hardware, testing and what the offshore device and the computers on shore would each have to do. AMRC Cymru says Ecodetect built a prototype and tested it at sea. Its account doesn’t say what changed between the first prototype and the trials, or how often the device missed an animal."
      ]
    },
    {
      "heading": "What gets left behind",
      "paragraphs": [
        "Moving a decision underwater makes a mistake harder to check. Suppose the device keeps only clips it thinks contain an animal. How do you catch the encounter it decided was seaweed? That’s one possible design, not a description of Ecodetect’s system: the records we saw don’t tell us what the prototype kept or discarded.",
        "In October, Morlais announced that HydroWing had contracted Ecodetect to monitor wildlife using cameras and sonar. The first HydroWing device is due in 2027, according to Morlais. That’s a timetable, not a trial result, and the announcement doesn’t say how the two sensors’ readings will be used together.",
        "The point is to save the boat trip without losing the reason you would have made it."
      ]
    }
  ],
  "heroImage": {
    "src": "/art/the-listening-seabed.svg",
    "alt": "A technical drawing shows a camera’s narrow beam and expanding sonar arcs crossing water occupied by fish and drifting weed.",
    "caption": "The Listening Seabed. An original conceptual drawing for Toolglass, not a diagram of Ecodetect’s equipment.",
    "kind": "Toolglass illustration",
    "width": 1200,
    "height": 740,
    "placement": "aside"
  },
  "sourcesHeading": "Sources and evidence",
  "sourcesIntro": "We checked public records and the collaborators’ account. Toolglass did not interview the team, inspect the sea trials or verify detection performance.",
  "sources": [
    {
      "label": "Morlais: HydroWing contract and 2027 deployment timetable",
      "href": "https://www.morlaisenergy.com/en/news/latest-news/ai-wildlife-detection-announced-2026-10-27"
    },
    {
      "label": "Morlais: project location and deployment FAQ",
      "href": "https://www.morlaisenergy.com/en/news/faq"
    },
    {
      "label": "Development Bank of Wales: £490,000 equity investment",
      "href": "https://developmentbank.wales/news-and-events/anglesey-marine-monitoring-business-secures-ps490000-investment-scale-ai-led"
    },
    {
      "label": "AMRC Cymru: feasibility work, prototype and sea trials",
      "href": "https://www.amrc.co.uk/case-studies/helping-an-ai-startup-make-waves-in-the-marine-renewables-sector"
    }
  ]
};
