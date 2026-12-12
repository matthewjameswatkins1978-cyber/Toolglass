import type { Article } from './articles';

export const seaArticle: Article = {
  "slug": "the-machine-that-watches-the-sea",
  "kicker": "FEATURE / COMPUTING IN THE WILD",
  "title": "The Machine That Watches the Sea",
  "subtitle": "On Anglesey, a small company is teaching computers to recognise marine life in a decidedly inhospitable environment.",
  "summary": "A boat is an inconvenient way to fetch a hard drive. An Anglesey company is working out what a computer can learn about marine life before the data leaves the water.",
  "byline": "Toolglass editorial",
  "publishedDate": "12 December 2026",
  "readingTime": "5 min read",
  "thesis": "Putting computation close to a sensor can make monitoring at sea more practical. What the machine fails to notice matters as much as what it sends ashore.",
  "intro": [
    "The sea is a terrible place to put a computer. It is wet, corrosive, frequently violent and has a rather indifferent attitude towards Wi-Fi. Unfortunately, it is also where a great many interesting things happen.",
    "Among those things are the movements of animals around underwater energy installations. Finding out what actually happens down there is a considerable engineering problem, and an Anglesey company called Ecodetect is attempting to solve part of it with artificial intelligence.",
    "Based at M-SParc in Gaerwen and founded by Dr David Gold, Ecodetect develops automated systems for monitoring marine wildlife around offshore infrastructure. In April 2026, the company announced £490,000 in equity funding. On 27 October, Morlais announced a contract between Ecodetect and HydroWing for environmental monitoring at the latter's planned 30 MW tidal energy development off the west coast of Anglesey. Morlais says its first HydroWing device is due in 2027. That is a project timetable, not evidence that this monitoring system is already in service there.",
    "The attraction of this story is not the appearance of the words artificial intelligence in another investment announcement. It is the peculiar nature of the problem the engineers are trying to solve."
  ],
  "sections": [
    {
      "heading": "The tyranny of the moving object",
      "paragraphs": [
        "A motion-triggered underwater camera is an enthusiastic recorder of almost everything except, necessarily, the thing you wish to see. Seaweed moves. Litter moves. Algae and suspended material can interfere with a clear view. The marine environment has no particular obligation to furnish a clean image of an animal against a neutral background.",
        "A March 2026 case study from AMRC Cymru, which worked with Ecodetect on a feasibility study, describes the accumulation of thousands of hours of footage and terabytes of data. The company had developed algorithms to reduce the material requiring examination, but there remained the inconvenience of retrieving equipment and processing footage elsewhere.",
        "The obvious question was whether some of that work could be done where the recordings were made.",
        "In computing this is generally described as edge AI: placing some of the intelligence near the sensor rather than shipping everything to a distant computer for processing. The phrase sounds rather abstract until the sensor is attached to something in the sea and the person who has to retrieve it needs a boat."
      ]
    },
    {
      "heading": "Putting the intelligence in the right place",
      "paragraphs": [
        "The interesting decision is not simply which AI model achieves the best result. It is where the computation should occur, how much power is available, how much information can be transmitted, what must be stored and how the equipment can survive its environment.",
        "Imagine, for example, a device that marks a recording as likely to contain an animal. It could retain the relevant clip and some information about the circumstances of the detection. That is one way to design such a system; we don’t know how Ecodetect decides what to retain.",
        "The complication is that the footage the machine regards as uninteresting may contain an encounter it failed to recognise. A monitoring device needs a defensible approach to that uncertainty. A mistake made by a photo-organising application may mean a photograph ends up in the wrong folder. A mistake in environmental monitoring may distort the evidence available to scientists and operators.",
        "That is why the most revealing questions about an application like this are often about its failures. How does it behave in poor visibility? How are uncommon species represented in the training material? What happens if a sensor stops working? How much of the original information can be retained to check a model's conclusions?",
        "The announced HydroWing monitoring solution includes both cameras and sonar. These are particularly interesting companions: sound and light reveal different things about the underwater environment. It is worth asking whether and how the company combines the information from these sensors, rather than assuming that a particular sensor-fusion architecture is already in use.",
        "AMRC Cymru's account reports that Ecodetect developed a prototype and carried out sea-trial testing following the feasibility work. That is evidence of progress beyond a proposal, although the account does not establish the accuracy or reliability achieved under the conditions of the future Morlais installation."
      ]
    },
    {
      "heading": "Machines outside the office",
      "paragraphs": [
        "One charming aspect of the AMRC collaboration is that its engineers drew on prior experience with edge processing in the food industry. Computing knowledge developed for one rather ordinary industrial setting might be useful for an entirely different one.",
        "There is something delightful about that sort of technological migration. An idea for inspecting objects in a factory can, with sufficient ingenuity and a great deal of practical engineering, acquire a life at sea.",
        "It is also a reminder that some of the most interesting artificial intelligence is not conversational. No one needs a dolphin to be addressed by a chatbot. A small specialist model that can identify something in difficult conditions may be more useful than an enormous general-purpose model that can write an impressive essay about marine biology.",
        "The commercial and environmental significance of Ecodetect's work will ultimately depend on how its systems perform. The funding and the contract establish that people are willing to invest in and procure the technology, not that every technical question has been answered.",
        "But here in North Wales is an example of AI being developed in direct conversation with the physical world. Its problems are cameras, water, power, data, living creatures and the rather awkward business of making a computer useful somewhere it would probably prefer not to be.",
        "That seems considerably more interesting than another slide deck about digital transformation."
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
