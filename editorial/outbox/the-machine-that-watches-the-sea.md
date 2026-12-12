# The Machine That Watches the Sea

Status: READY FOR FINISHING  
Owner: unclaimed  
Slug: the-machine-that-watches-the-sea  
Byline: Toolglass editorial (proposed)  
Evidence: DESK-RESEARCHED / NO INTERVIEW OR INDEPENDENT SEA-TRIAL INSPECTION  
Remaining: Fact-check the current deployment status; add original illustration. Ideally interview Ecodetect founder Dr David Gold about edge computing, sonar, validation and what happens when the system is uncertain. Publish the desk-researched version if an interview is unavailable, with limitations intact.

---

*On Anglesey, a small company is teaching computers to recognise marine life in a decidedly inhospitable environment.*

The sea is a terrible place to put a computer. It is wet, corrosive, frequently violent and has a rather indifferent attitude towards Wi-Fi. Unfortunately, it is also where a great many interesting things happen.

Among those things are the movements of animals around underwater energy installations. Finding out what actually happens down there is a considerable engineering problem, and an Anglesey company called Ecodetect is attempting to solve part of it with artificial intelligence.

Based at M-SParc in Gaerwen and founded by Dr David Gold, Ecodetect develops automated systems for monitoring marine wildlife around offshore infrastructure. In April 2026, the company announced £490,000 in equity funding. On 27 October, Morlais announced a contract between Ecodetect and HydroWing for environmental monitoring at the latter's planned 30 MW tidal energy development off the west coast of Anglesey.

The attraction of this story is not the appearance of the words artificial intelligence in another investment announcement. It is the peculiar nature of the problem the engineers are trying to solve.

## The tyranny of the moving object

A motion-triggered underwater camera is an enthusiastic recorder of almost everything except, necessarily, the thing you wish to see. Seaweed moves. Litter moves. Algae and suspended material can interfere with a clear view. The marine environment has no particular obligation to furnish a clean image of an animal against a neutral background.

A March 2026 case study from AMRC Cymru, which worked with Ecodetect on a feasibility study, describes the accumulation of thousands of hours of footage and terabytes of data. The company had developed algorithms to reduce the material requiring examination, but there remained the inconvenience of retrieving equipment and processing footage elsewhere.

The obvious question was whether some of that work could be done where the recordings were made.

In computing this is generally described as edge AI: placing some of the intelligence near the sensor rather than shipping everything to a distant computer for processing. The phrase sounds rather abstract until the sensor is attached to something in the sea and the person who has to retrieve it needs a boat.

## Putting the intelligence in the right place

The interesting decision is not simply which AI model achieves the best result. It is where the computation should occur, how much power is available, how much information can be transmitted, what must be stored and how the equipment can survive its environment.

Imagine, for example, a device that marks a recording as likely to contain an animal. It could retain the relevant clip and some information about the circumstances of the detection. This is an illustrative possibility, not a verified description of Ecodetect's production architecture.

The complication is that the footage the machine regards as uninteresting may contain an encounter it failed to recognise. A monitoring device needs a defensible approach to that uncertainty. A mistake made by a photo-organising application may mean a photograph ends up in the wrong folder. A mistake in environmental monitoring may distort the evidence available to scientists and operators.

That is why the most revealing questions about an application like this are often about its failures. How does it behave in poor visibility? How are uncommon species represented in the training material? What happens if a sensor stops working? How much of the original information can be retained to check a model's conclusions?

The announced HydroWing monitoring solution includes both cameras and sonar. These are particularly interesting companions: sound and light reveal different things about the underwater environment. It is worth asking whether and how the company combines the information from these sensors, rather than assuming that a particular sensor-fusion architecture is already in use.

AMRC Cymru's account reports that Ecodetect developed a prototype and carried out sea-trial testing following the feasibility work. That is evidence of progress beyond a proposal, although the account does not establish the accuracy or reliability achieved under the conditions of the future Morlais installation.

## Machines outside the office

One charming aspect of the AMRC collaboration is that its engineers drew on prior experience with edge processing in the food industry. Computing knowledge developed for one rather ordinary industrial setting might be useful for an entirely different one.

There is something delightful about that sort of technological migration. An idea for inspecting objects in a factory can, with sufficient ingenuity and a great deal of practical engineering, acquire a life at sea.

It is also a reminder that some of the most interesting artificial intelligence is not conversational. No one needs a dolphin to be addressed by a chatbot. A small specialist model that can identify something in difficult conditions may be more useful than an enormous general-purpose model that can write an impressive essay about marine biology.

The commercial and environmental significance of Ecodetect's work will ultimately depend on how its systems perform. The funding and the contract establish that people are willing to invest in and procure the technology, not that every technical question has been answered.

But here in North Wales is an example of AI being developed in direct conversation with the physical world. Its problems are cameras, water, power, data, living creatures and the rather awkward business of making a computer useful somewhere it would probably prefer not to be.

That seems considerably more interesting than another slide deck about digital transformation.

---

## Sources and finishing notes (not article copy)

- [Morlais, AI wildlife detection announced, 27 October 2026](https://www.morlaisenergy.com/en/news/latest-news/ai-wildlife-detection-announced-2026-10-27).
- [Development Bank of Wales, investment announcement, 29 April 2026](https://developmentbank.wales/news-and-events/anglesey-marine-monitoring-business-secures-ps490000-investment-scale-ai-led).
- [M-SParc investment announcement](https://m-sparc.com/ecodetect-investment/).
- [AMRC, Helping an AI startup make waves in the marine renewables sector, 17 March 2026](https://www.amrc.co.uk/case-studies/helping-an-ai-startup-make-waves-in-the-marine-renewables-sector).
- [Ecodetect company overview](https://www.ecodetect.co.uk/about).
- [Nation.Cymru, 26 October 2026](https://nation.cymru/news/welsh-firm-to-monitor-marine-wildlife-at-tidal-energy-project) for the announced cameras, sonar and project location.

Editorial angle: a recurring local strand, provisionally The Local Machine, about inventive work happening in North Wales. Avoid turning this into promotional copy. The originally suggested Menai Strait title was geographically misleading for a project on Anglesey's western coast; retain this revised title unless a better one emerges.

Artwork direction: an original underwater technical illustration, part natural-history print and part engineering diagram. A restrained camera field, sonar arcs, drifting vegetation and animal silhouettes. Mark conceptual illustrations as such; don't depict speculative hardware as Ecodetect's actual design. If interviewing, ask about actual model family, compute platform, local versus remote processing, sensor integration, false negatives, uncertainty, human review, trial metrics and what is currently deployed. Contact through the company's public website; no interview has yet been conducted.
