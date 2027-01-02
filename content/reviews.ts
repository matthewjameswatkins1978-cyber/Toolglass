import { weeklyScouts } from './weekly-scouts';

type ReviewScreenshot = { src: string; alt: string; caption: string; width: number; height: number; kind?: string };

export type Review = {
  slug: string;
  section?: 'reader-workbench'; // Omitted for independently selected Software Finds.
  name: string;
  category: string;
  headline: string;
  summary: string;
  what: string;
  replaces: string;
  notReplaces: string;
  audience: string;
  platforms: string;
  licence: string;
  version: string;
  repo?: string;
  sources?: { label: string; url: string }[];
  catch: string;
  paragraphs: string[];
  nextTest: string;
  status: 'DISCOVERED' | 'SCOUTED' | 'INSPECTED' | 'TESTED';
  evidenceStatus?: string;
  evidenceNote?: string;
  evidenceBoundary?: string;
  reviewedDate?: string;
  intro?: string[];
  sections?: { heading: string; paragraphs: string[]; screenshot?: ReviewScreenshot }[];
  leadScreenshot?: ReviewScreenshot;
  prints?: { title: string; src: string; alt: string; caption: string; width: number; height: number }[];
  sideScreenshot?: ReviewScreenshot;
  receipt?: { label: string; value: string }[];
  visual?: 'spaghetti' | 'atlas' | 'termai';
  art?: {
    src: string;
    alt: string;
    caption: string;
    kind?: string;
  };
};
export function reviewSources(review: Review) {
  if (review.sources?.length) return review.sources;
  if (!review.repo) return [];
  const url = `https://github.com/${review.repo}`;
  return [
    { label: 'Project repository and README', url },
    { label: 'Release history', url: `${url}/releases` },
  ];
}

export const reviews: Review[] = [
{
  slug: 'ooopsie', name: 'OoOpsie', category: 'Education / processor simulation',
  headline: 'The Work the Processor Throws Away',
  summary: 'Simulated Acorn ARM2 and Intel Skylake processors both add 32 numbers. OoOpsie lets us follow the work, including the instructions that never count.',
  what: 'Matt Godbolt’s browser-based interactive processor pipeline simulator, with guided programs and a cycle-by-cycle timeline.',
  replaces: 'Trying to infer the life of a processor instruction from a static diagram.',
  notReplaces: 'A hardware benchmark, an exact microarchitecture model or a complete processor validation suite.',
  audience: 'Curious programmers, students and anyone who remembers computers with rather fewer instructions in flight.',
  platforms: 'Web browser; Chrome on Linux tested. The 3D view was unavailable in our browser (no WebGL/WebGPU); the timeline and text controls worked.',
  licence: 'Public free-to-use web demonstration; no source-code licence verified.',
  version: 'Live web edition, inspected 2 January 2027',
  sources: [
    { label: 'OoOpsie: Acorn ARM2 built-in sum-array', url: 'https://ooopsie.dev/#program=sum-array&core=arm2' },
    { label: 'OoOpsie: end of the Skylake sum-array run', url: 'https://ooopsie.dev/#program=sum-array&cycle=582&core=skylake' },
    { label: 'Matt Godbolt: introducing OoOpsie', url: 'https://xania.org/202701/introducing-ooopsie' },
    { label: 'Original SIMON drawing source', url: '/art/ooopsie/source.simon' },
    { label: 'SIMON render receipt', url: '/art/ooopsie/receipt.json' },
  ],
  catch: 'Different instruction sets, model assumptions and clock periods make raw simulated cycle counts unsuitable for comparing actual hardware speed.',
  paragraphs: [],
  nextTest: 'Compare an isolated dependency chain and an independent chain on the same calibrated model, then examine the author’s timing qualification.',
  status: 'TESTED', evidenceStatus: 'HANDS-ON / BROWSER SIMULATION',
  reviewedDate: '2 January 2027',
  evidenceNote: 'Independently selected; stepped and scrubbed the two built-in sum-array programs on the public website. No account, paid service, custom compilation or real hardware.',
  evidenceBoundary: 'Observed outputs and counters from the simulator only. ARM2 timing is explicitly approximate and unvalidated on actual hardware; Skylake uses some measured timings and estimated sizes. The whole program has not been independently benchmarked.',
  art: { src: '/art/ooopsie/artwork.svg', alt: 'Two model receipts: Acorn ARM2 388 cycles and result 528; Skylake 583 cycles and exit status 0. Below, 137 cobalt instruction squares are retired and 46 rust squares are squashed in the Skylake simulation.', caption: 'Original SIMON plate of the observed model counters. Counts, not a hardware speed chart; each small square represents an instruction, not a cycle.', kind: 'TOOLGLASS / TEST EVIDENCE' },
  intro: ['The Acorn Archimedes has a delightfully uncomplicated view of the next instruction. Fetch it, decode it, execute it. The interesting bit is what happens when it has to wait. In a modern processor, a rather different answer to that same problem is to find something else to do.'],
  sections: [
    { heading: 'An old acquaintance', paragraphs: [
      'We opened OoOpsie’s built-in sum-array on the Acorn ARM2 model. The little strip shows fetch, decode and execute, with the instructions and register values alongside. We stepped from cycle 0 to 1, then moved the cycle slider to the end. The program reported 528, the sum of the integers from one to 32. The last cycle was numbered 387, which makes 388 cycles including cycle zero.',
      'The application is quite frank about the limits of this model: its timing has not been checked on a real ARM2. It is an invitation to explore a processor, not to measure an Archimedes we do not have.'
    ] },
    { heading: 'Work that never happened', paragraphs: [
      'We changed the core to Skylake and used the same named example. The instructions differ, and this one checks the sum before exiting. At the end it reported status 0. Its statistics showed 583 simulated cycles, 137 instructions retired, 46 squashed and two branches mispredicted. An instruction may be fetched and even executed before the processor knows that this path should never have been taken. To retire is to become part of the program’s committed results; squashed work does not get that privilege.',
      'Curiously the newer model used more cycles for this little example. That is not a result about either machine’s speed. Different instruction sets, memory assumptions, clock periods and the additional check make the raw totals incomparable. The statistics do show the cache activity and mistaken predictions, precisely the sort of thing a simple instruction count hides.'
    ] },
    { heading: 'A window into the machine', paragraphs: [
      'Godbolt explains that most of the out-of-order models check the results of instructions against a simpler interpreter when they retire. Timing is a harder question: the author reports tests on short instruction snippets, but not whole-program comparisons with hardware. That distinction between computing the right answer and accounting for the time it took is a useful lesson in itself.',
      'The three-dimensional display could not run in our cloud browser, which lacked the graphics capability it requires. The timeline, program and statistics still worked. We would start with the old Acorn, then give ourselves a little more work to do with one of the newer cores. A processor has a story worth telling even when all it has done is add up 32 numbers.'
    ] }
  ],
  receipt: [
    {label:'ARM2 model',value:'388 cycles; returned 528'},
    {label:'Skylake model',value:'583 cycles; exit 0; 137 retire, 46 squash, 2 mispredictions'},
    {label:'Environment limit',value:'No 3D; timeline and statistics worked'}
  ]
},
{
 slug:'vpype',name:'vpype',category:'Creative tools / pen plotting',
 headline:'The Pen That Takes the Scenic Route',
 summary:'The same six strokes, in a different order. A plotter’s pen can travel much less without drawing anything differently.',
 what:'Antoine Beyeler’s command-line toolkit for preparing and optimising vector drawings for pen plotters.',
 replaces:'Manually rearranging paths to cut needless travel between strokes.',
 notReplaces:'Physical plotter calibration, plotting-time measurement or a guarantee of the shortest possible route.',
 audience:'Plotter artists, generative artists and anyone who sends vector geometry to a physical pen.',
 platforms:'Python 3.11–3.13; tested on Linux with Python 3.12.',
 licence:'MIT',version:'1.15.0',repo:'abey79/vpype',
 sources:[{label:'Project documentation',url:'https://vpype.readthedocs.io/en/latest/'},{label:'Pinned release on PyPI',url:'https://pypi.org/project/vpype/1.15.0/'},{label:'Synthetic source drawing',url:'/art/vpype/fixture.svg'},{label:'Before output',url:'/art/vpype/before.svg'},{label:'After output',url:'/art/vpype/after.svg'},{label:'Independent measurement script',url:'/art/vpype/compare.py'},{label:'Actual independent measurements',url:'/art/vpype/evidence.txt'}],
 catch:'Optimisation is about travel, not the appearance of the drawing. A physical machine still has acceleration, lifting and positioning costs.',
 paragraphs:[],nextTest:'Measure a larger real plotted drawing, including real-world lift and acceleration costs.',
 status:'TESTED',evidenceStatus:'HANDS-ON / SYNTHETIC GEOMETRY',reviewedDate:'30 December 2026',
 evidenceNote:'Independently selected and tested with vpype 1.15.0 on Linux/Python 3.12, using our own six-line SVG.',
 evidenceBoundary:'Geometry only, measured in SVG user units. No physical plotter, timing or global optimality claim.',
 art:{src:'/art/vpype/route.svg',alt:'Two diagrams of the same six horizontal strokes. The before route zigzags across the page; the after route visits adjacent marks. Dashed blue pen-up travel falls from 596.97 to 226.03 SVG units; drawn length remains sixty.',caption:'Original Toolglass comparison of the real exported path order; dashed lines represent travel without ink.',kind:'TOOLGLASS / TEST EVIDENCE'},
 intro:['A pen plotter interprets a picture as a series of movements. The lines you see are only half of the story. Between two strokes the pen must lift, wander off somewhere else and come down again. A drawing can look exactly the same while its unseen journey changes considerably.'],
 sections:[
 {heading:'Six small strokes',paragraphs:['We deliberately made a small SVG with six ten-unit horizontal strokes alternating from left to right across the page. We ran vpype read fixture.svg stat write before.svg, then vpype read fixture.svg linesort stat write after.svg. The built-in statistics reported 596.97 units of travel between strokes before sorting and 226.03 afterwards.']},
 {heading:'No ink lost',paragraphs:['Our own Python script parsed the lines in both exported SVGs and compared the unordered endpoint pairs, allowing either direction. All six matched. It independently summed the distances between each successive endpoint and start, reproducing vpype’s figures. The drawn length stayed at sixty units; the unnecessary journey fell by 62.1 per cent.']},
 {heading:'The point of the exercise',paragraphs:['The default linesort is a heuristic, not a proof of the shortest route. We did not measure elapsed plotting time or the journey from the home position. But if you are preparing thousands of small marks for a machine, it is useful to be able to improve what the pen does in between them. The best part is that you need not change the picture.']}
 ],
 receipt:[{label:'Version',value:'vpype 1.15.0'},{label:'Path count / drawn length',value:'6 / 60.00 before and after'},{label:'Pen-up distance',value:'596.97 → 226.03 (−62.1%)'}]
},

{
 slug:'pairpack',section:'reader-workbench',name:'PairPack',category:'Utilities / file delivery',
 headline:'One File Missing, One Too Many',
 summary:'A missing companion file and an unexpected extra file look rather alike in a folder of four. PairPack compared the delivery with the inventory.',
 what:'A browser-based utility from NOLTO for checking related files against an inventory and preparing a delivery ZIP.',
 replaces:'A manual comparison between a delivery folder and a reference file list.',
 notReplaces:'Checking image contents, detecting identical files under different names or validating a real production workflow.',
 audience:'Photographers, designers and anyone delivering groups of related files.',
 platforms:'Browser; independently tested in Chrome for Testing 159.0.8154.112 on Linux.',
 licence:'Paid proprietary download; free editorial review copy.',
 version:'0.3.1 review copy tested',sources:[{label:'NOLTO — PairPack product page (Japanese)',url:'https://booth.pm/ja/items/9484210'}],
 catch:'Paths and content are different things: an extra path is not a duplicate-content diagnosis.',
 paragraphs:[],
 nextTest:'Try a larger, independently designed inventory in the full edition, and test other browsers.',
 status:'TESTED',evidenceStatus:'HANDS-ON / REVIEW COPY',
 reviewedDate:'29 December 2026',
 evidenceNote:'Maker submitted; free editorial review copy and synthetic test folders. We independently exercised the browser UI with network blocked and checked the exported ZIP. No payment, no commercial arrangement.',
 evidenceBoundary:'The review copy only; not a test of the paid full edition, private files, duplicate-path edge cases or a security audit. No supplied files or screenshots are redistributed.',
 art:{src:'/art/pairpack/inventory.svg',alt:'Reference list of four files compared against a delivery with three matches, IMG_002.xmp missing and IMG_003.jpg extra.',caption:'Original Toolglass diagram of the actual mismatch results. Not a screenshot.',kind:'TOOLGLASS / TEST EVIDENCE'},
 intro:['Four files in a folder; four files on the list. Everything must be all right. Except one of the files is not the one that should be there. If you supply photographs with accompanying XMP metadata, the distinction is rather important.'],
 sections:[
 {heading:'The complete delivery',paragraphs:['We loaded NOLTO’s four-file fictional fixture in the supplied review copy, using a fresh browser with network requests blocked. Two JPEGs and two companion XMP files appeared as four matches, with no flagged groups or duplicate paths. The ZIP export was enabled. We unpacked it and independently checked all four output file hashes against the originals; each matched.']},
 {heading:'A missing companion',paragraphs:['Next we loaded the altered folder. There were still four files, but the inventory comparison reported three matched and two issues: IMG_002.xmp was missing and IMG_003.jpg was extra. Export was disabled. The downloadable mismatch report listed precisely those two differences.']},
 {heading:'A duplicate by another name',paragraphs:['The extra JPEG actually had the same SHA-256 hash as IMG_001.jpg. PairPack flagged the unexpected path, not duplicated contents. That is the right distinction to understand before using it: an inventory check is not a deduplication utility. We had no external network requests in our blocked-network run; this was not a privacy audit.','For someone who hands over related files regularly, this is a narrow, sensible job. The small review copy did exactly what the two supplied fixtures asked of it. We did not buy or test the full edition.']}
 ],receipt:[{label:'Complete fixture',value:'4 matches, 0 issues; 4 ZIP hashes matched'},{label:'Incomplete fixture',value:'3 matches, 2 issues; ZIP export disabled'},{label:'Duplicate content',value:'Extra path detected; no content-duplicate claim'}]
},

{
  "slug": "pdfposter",
  "name": "pdfposter",
  "category": "Utilities / printing & PDF",
  "headline": "A poster bigger than your printer",
  "summary": "Four ordinary sheets become one large PDF drawing, with no new page-layout application.",
  "what": "A command-line utility that scales and tiles a PDF page onto smaller sheets.",
  "replaces": "Manually cropping and aligning a large diagram across several PDF pages.",
  "notReplaces": "Checking printer margins and physical scale when assembling a paper poster.",
  "audience": "Anyone needing a rehearsal chart, large drawing or noticeboard poster from a small printer.",
  "platforms": "Tested on Linux, Python 3.13; documentation covers Linux and Windows.",
  "licence": "GPL-3.0-or-later",
  "version": "0.9.1 tested",
  "sources": [
    {
      "label": "Project documentation",
      "url": "https://pdfposter.readthedocs.io/en/stable/"
    },
    {
      "label": "Usage and poster/media sizes",
      "url": "https://pdfposter.readthedocs.io/en/stable/Usage.html"
    },
    {
      "label": "Version 0.9.1 on PyPI",
      "url": "https://pypi.org/project/pdfposter/0.9.1/"
    },
    {"label":"Input test PDF","url":"/art/pdfposter/fixture.pdf"},
    {"label":"Four-page output PDF","url":"/art/pdfposter/tiled.pdf"}
  ],
  "catch": "The program scales and positions a PDF; your printer may still crop or rescale the pages.",
  "paragraphs": [],
  "nextTest": "Print four A4 sheets at actual size and measure the assembled reference line and seams.",
  "status": "TESTED",
  "evidenceStatus": "HANDS-ON / DIGITAL PDF",
  "reviewedDate": "28 December 2026",
  "evidenceNote": "Independent find. Verified PyPI wheel SHA-256, installed in an isolated venv with pypdf 6.21.4, and tested on our synthetic vector PDF. No printer was used.",
  "leadScreenshot": {
    "src": "/art/pdfposter/test-plate.jpg",
    "alt": "Four rendered output PDF sheets in spatial order, pages 1 and 3 at the top and 2 and 4 at the bottom. The red reference line is divided across the top sheets near their bottom edges.",
    "caption": "Actual rendered output from our test PDF, arranged in the order the sheets would be assembled. The narrow gaps and page labels are ours. Not a photograph of printed paper.",
    "width": 960,
    "height": 1060,
    "kind": "TOOLGLASS / TEST EVIDENCE"
  },
  "intro": [
    "Hartmut Goebel’s pdfposter has a pleasingly narrow job: make a drawing larger than your printer, without making you become a page-layout artist."
  ],
  "sections": [
    {
      "heading": "Four sheets, one drawing",
      "paragraphs": [
        "We made a one-page A4 fixture with four labelled quadrants and a 100 mm red line, then ran pdfposter -m A4 -p 2x2A4 fixture.pdf tiled.pdf. Four A4 pages came out. The order was north-west, south-west, north-east, south-east, rather than the reading order of this magazine. The reproduced render above shows how they fit.",
        "The original drawing’s vector content remained present, with a scale transform of 1.99907404. That means our nominal 100 mm line became approximately 199.91 mm in PDF coordinates, a small difference from 200 mm due to the sheet dimensions used. The page boxes each measured 595 by 842 PDF points."
      ]
    },
    {
      "heading": "The part that still needs scissors",
      "paragraphs": [
        "This is a digital test, not four pieces of paper. Print at actual size rather than fit to page, and check your printer’s non-printable margins before expecting the edges to meet. A room-sized poster is still a physical object.",
        "I like this little utility precisely because it stops where its job stops. It is not a design suite nor a print driver. If the thing you want is already a PDF, it gets you considerably closer to the wall."
      ]
    }
  ],
  "receipt": [
    {
      "label": "Input",
      "value": "1 A4 vector PDF; 100 mm reference line"
    },
    {
      "label": "Output",
      "value": "4 A4 PDF sheets, columns first"
    },
    {
      "label": "Scale",
      "value": "1.99907404 × (from PDF content transform)"
    },
    {
      "label": "Physical print",
      "value": "Not tested"
    }
  ],
  "evidenceBoundary": "Digital geometry and render only; no print, scissors or assembly test. No claims about colour reproduction, non-printable margins or physical scale."
},
{
  "slug": "opticalz",
  "section": "reader-workbench",
  "name": "Opticalz",
  "category": "Personal productivity / daily briefing",
  "headline": "The inbox that talks back",
  "summary": "A fictional daily briefing reveals the difference between knowing something arrived and knowing what to do about it.",
  "what": "A personal assistant that brings a daily briefing, inbox and calendar together.",
  "replaces": "Opening several applications to establish the outline of the day.",
  "notReplaces": "Reading the message that actually contains the deadline, or confirming the reliability of real integrations.",
  "audience": "People who want a short orientation before turning to their inbox and calendar.",
  "platforms": "Public browser demo; scheduled calls require an iPhone app the maker said was not yet publicly available on 22 December.",
  "licence": "Commercial; public demo free, maker quoted £10/month for personal workspace on 22 December 2026.",
  "version": "Public fictional browser demo, inspected 22 and 27 December 2026",
  "sources": [
    {"label":"Opticalz official website","url":"https://www.opticalz.co.uk/"},
    {"label":"Fictional public dashboard","url":"https://www.opticalz.co.uk/#demo"}
  ],
  "catch": "The text summary names the message but does not bring the requested deadline forward from the inbox and calendar.",
  "paragraphs": [],
  "nextTest": "Check whether an actual briefing can surface the time-sensitive action when using a consented test mailbox.",
  "status": "INSPECTED",
  "evidenceStatus": "PREVIEW / DEMO",
  "reviewedDate": "27 December 2026",
  "evidenceNote": "The maker invited Toolglass to examine its free public demo, populated only with fictional details. We examined the displayed briefing, inbox and calendar without creating an account.",
  "leadScreenshot": {
    "src": "/art/opticalz/fictional-dashboard.jpg",
    "alt": "Opticalz fictional demo for Alex Morgan: the daily briefing, priorities and calendar show the Atlas design review at 19:30, and the inbox shows Maya's launch proposal and one unread message after opening it.",
    "caption": "Opticalz public fictional dashboard after opening the sample message, 27 December 2026. Screenshot from our browser; cropped to the dashboard, credited to Opticalz.",
    "width": 1348,
    "height": 1168,
    "kind": "OPTICALZ / PUBLIC DEMO"
  },
  "intro": [
    "There is a distinction between knowing that somebody has written to you and knowing what they want. Opticalz, a personal assistant for a daily inbox, puts that distinction rather neatly on display."
  ],
  "sections": [
    {"heading":"The briefing and the deadline","paragraphs":[
      "Its free browser demo gives you a fictional working day. Alex has meetings, priorities and two unread messages. When we revisited it on 27 December, the briefing placed the next meeting at six in the evening and named the senders and subjects of the new mail. That is useful orientation, especially if the alternative is opening several applications.",
      "One subject is Atlas launch proposal. Open it, however, and Maya asks for the timeline to be reviewed and feedback returned before the design review. The calendar places that meeting at half past seven in this run. The briefing lists priorities and email headlines; the message and calendar together reveal what to do and by when. Opening it also changed the demo's unread count from two to one."
    ]},
    {"heading":"What we haven't heard","paragraphs":[
      "We could read the briefing in the browser. On 22 December, pressing Play prompted us to choose an English voice, but the chooser offered none in our environment. We cannot comment on its delivery. The developer said scheduled calls require an iPhone app not yet publicly available at the time; we did not test a call.",
      "The demo is free and needs no account. We did not connect email, calendar or task accounts, subscribe or test live integrations.",
      "I'd like a briefing to tell me which bit of the day needs my attention, rather than merely recite the contents of my inbox. Opticalz has the beginnings of that idea. The next question is whether it can reliably put the deadline in the sentence that matters."
    ]}
  ],
  "evidenceBoundary":"Fictional browser demo only; no claim of tested AI accuracy, live integration, audio quality, call delivery or privacy behaviour."
},
{
  "slug": "difftastic",
  "name": "Difftastic",
  "category": "Developer tools / structural diff",
  "headline": "The one number that changed",
  "summary": "A source-code comparison that sees a changed value through a thicket of formatting.",
  "what": "A command-line diff that compares parsed syntax rather than treating every line as plain text.",
  "replaces": "Manually picking the meaningful edit out of a formatting-heavy source diff.",
  "notReplaces": "Ordinary diff when you need a patch, or tests that establish program behaviour.",
  "audience": "People reviewing source code, particularly code that has been reformatted.",
  "platforms": "Tested on Linux x86-64; upstream also documents other platforms.",
  "licence": "MIT",
  "version": "0.72.0 tested",
  "repo": "Wilfred/difftastic",
  "sources": [
    {
      "label": "Difftastic project and documentation",
      "url": "https://github.com/Wilfred/difftastic"
    },
    {
      "label": "Version 0.72.0 release",
      "url": "https://github.com/Wilfred/difftastic/releases/tag/0.72.0"
    }
  ],
  "catch": "A structural comparison is not a proof that two programs behave identically; whitespace can itself matter.",
  "paragraphs": [],
  "nextTest": "Try a change to an indentation-sensitive language and a file unsupported by its parsers.",
  "status": "TESTED",
  "evidenceStatus": "HANDS-ON / COMMAND LINE",
  "reviewedDate": "26 December 2026",
  "evidenceNote": "Independent discovery. We tested version 0.72.0 on Linux on 23 December using three little JavaScript files of our own; verified the download against the release digest.",
  "leadScreenshot": {
    "src": "/art/difftastic-test-evidence.svg",
    "alt": "Two versions of a five-line JavaScript object. In the first, the night value is 5; in the second, 6. The plate records no syntactic changes for formatting alone and highlights the changed numeric tokens in red and green.",
    "caption": "An original Toolglass evidence plate, redrawn from our recorded comparison results, not a terminal screenshot. The two highlighted values are the only syntactic change reported in this test.",
    "width": 900,
    "height": 700,
    "kind": "TOOLGLASS / TEST EVIDENCE"
  },
  "intro": [
    "The code has been through a formatter. Five lines now occupy the space where there was one, and somewhere in them a number has changed. You have a review to do, not a game of spot the difference."
  ],
  "sections": [
    {
      "heading": "The missing difference",
      "paragraphs": [
        "For a small test we made a JavaScript object in one line: const fees = { day: 3, night: 5, weekend: 7 };. We reformatted it into five lines without changing any values. Then we made a third copy with night set to 6.",
        "Ordinary diff -u reported the original line removed and the five new lines added. Running difft --color never old.js format.js, however, reported “No syntactic changes.” With the third file, the side-by-side output from difft --width 100 --color always --display side-by-side-show-both old.js new.js picked out the red 5 and the green 6. The rest of the object was still there, but it no longer looked like five changes."
      ]
    },
    {
      "heading": "Keep both tools",
      "paragraphs": [
        "Difftastic understands the structure of supported languages. That is not the same thing as understanding what a program does. In some languages indentation is syntax; even a tiny edit can alter behaviour. An ordinary diff remains useful when generating a patch or checking exact textual changes.",
        "For the next review that begins with a large formatting change, I would rather see the number first."
      ]
    }
  ],
  "evidenceBoundary": "Three synthetic JavaScript files; comparison output only. No repository integration, performance benchmark, other language, or behavioural equivalence test."
},
{
  "slug": "pdfimages",
  "name": "pdfimages",
  "category": "Document utilities / image extraction",
  "headline": "The picture is still inside the PDF",
  "summary": "Recover the original embedded photograph instead of taking a screenshot of the page.",
  "what": "A small command-line utility in Poppler that lists and extracts embedded raster images.",
  "replaces": "Taking screenshots or manually cropping images from PDFs.",
  "notReplaces": "Recovering vector drawings, page text, or missing original detail.",
  "audience": "Anyone assembling an archive, reusing their own photographs or rescuing pictures from an old document.",
  "platforms": "Linux and macOS through Poppler packages; tested on Debian Linux",
  "licence": "Open source (Poppler)",
  "version": "Poppler 26.12.0 current; 25.03.0 tested",
  "sources": [
    {
      "label": "Poppler project and downloads",
      "url": "https://poppler.freedesktop.org/"
    },
    {
      "label": "Debian pdfimages manual",
      "url": "https://manpages.debian.org/trixie/poppler-utils/pdfimages.1.en.html"
    }
  ],
  "catch": "An image can be extracted only at the resolution stored in the PDF; vector graphics and text are separate.",
  "paragraphs": [],
  "nextTest": "Try a scanned PDF with separate transparency masks.",
  "status": "TESTED",
  "evidenceStatus": "HANDS-ON / COMMAND LINE",
  "reviewedDate": "23 December 2026",
  "evidenceNote": "Independent discovery. We made our own sample PDF and tested the installed Poppler utility on Linux.",
  "leadScreenshot": {
    "src": "/art/pdfimages-test-evidence.jpg",
    "alt": "A rendered test PDF beside the JPEG extracted from it; the JPEG is 720 by 480 pixels and matched the original file byte for byte.",
    "caption": "Our test PDF and the actual extracted JPEG, arranged together for comparison. The text and vector circle were not extracted.",
    "width": 1200,
    "height": 720,
    "kind": "TOOLGLASS / TEST EVIDENCE"
  },
  "intro": [
    "Somewhere inside that old PDF may be a photograph you no longer have. Resist the urge to take a screenshot. The PDF might contain the original JPEG, even if the picture takes up only half the page."
  ],
  "sections": [
    {
      "heading": "A little experiment",
      "paragraphs": [
        "We made a PDF with a 720 × 480 JPEG of a Toolglass test print, then added a separate circle and some text. We placed the picture five inches wide on the page. Running “pdfimages -list sample.pdf” reported one JPEG, at its full 720 × 480 resolution.",
        "Then we ran “pdfimages -j sample.pdf extracted”. The recovered JPEG matched our original byte for byte. We checked with both SHA-256 and cmp. The circle and caption were left behind. They were page content, not part of the embedded photograph."
      ]
    },
    {
      "heading": "Worth keeping",
      "paragraphs": [
        "There is nothing to be gained by capturing the page as a picture when the image is already sitting inside it. This won’t recover detail the PDF maker discarded, and it won’t extract a vector illustration as a vector. But the next time someone sends us a photograph trapped in a PDF, this is the first thing we’ll try."
      ]
    }
  ],
  "evidenceBoundary": "One synthetic, unencrypted PDF containing one JPEG. We did not test scanned books, complex masks, or encrypted PDFs."
},
{
  "slug": "bitpont-practice-server",
  "section": "reader-workbench",
  "name": "Bitpont Practice Server",
  "category": "Developer tools / payment simulation",
  "headline": "The payment went through. The reply didn’t.",
  "summary": "A local practice server for the moment you can’t tell whether a payment failed or only its reply went missing.",
  "what": "A Node.js sandbox that simulates transactions and their receipts locally.",
  "replaces": "Guesswork about how a client handles an ambiguous response.",
  "notReplaces": "Testing with a real payment provider or network.",
  "audience": "Developers building anything with a Pay button and a Retry button.",
  "platforms": "Node.js 24; tested on Linux with 24.24.0",
  "licence": "Publicly downloadable practice server",
  "version": "Public build checked 19 December 2026",
  "sources": [
    {
      "label": "Bitpont’s local practice server documentation",
      "url": "https://www.bitpont.com/developers/quickstart/#sandbox"
    }
  ],
  "catch": "It returns an explicit error. It doesn’t reproduce a connection that simply goes quiet.",
  "paragraphs": [],
  "nextTest": "",
  "status": "TESTED",
  "evidenceStatus": "PREVIEW / LOCAL SIMULATION",
  "reviewedDate": "19 December 2026",
  "evidenceNote": "Viorel Ciprian Brisc of Bitpont sent us the sandbox. We ran it locally with simulated transactions.",
  "leadScreenshot": {
    "src": "/art/bitpont-practice-test.png",
    "alt": "Toolglass test output for REST and MCP. Both lose the acknowledgement, recover the original finalised receipt and return the same transaction on retry.",
    "caption": "Output from Toolglass’s local test, formatted for reading. Both interfaces recovered the original simulated receipt.",
    "width": 650,
    "height": 327,
    "kind": "TOOLGLASS / LOCAL TEST OUTPUT"
  },
  "intro": [
    "The server says it lost the reply. That doesn’t mean it lost the payment. If your first instinct is to press the button again, how do you know that’s not two payments?"
  ],
  "sections": [
    {
      "heading": "Look before you retry",
      "paragraphs": [
        "Bitpont’s practice server saved a simulated transaction, then reported that the acknowledgement had gone missing. We looked up the original request and found its receipt marked finalised. Resending that same submission returned the same transaction ID and left the receipt unchanged. That held in three runs each over REST and MCP.",
        "The trick is to keep hold of the original request ID. The sandbox gives you a chance to practise looking it up before the Retry button starts looking awfully tempting."
      ]
    }
  ],
  "evidenceBoundary": "Local Node.js sandbox only. The demo signalled the lost reply with an explicit error, not a silent timeout. No real wallet, money or live Bitpont service was tested."
},
{
  "slug": "pngpond-transparency-checker",
  "section": "reader-workbench",
  "name": "PNGPond Transparency Checker",
  "category": "Image utilities / PNG",
  "headline": "That checkerboard isn’t transparency",
  "summary": "A small browser tool that counts the actual transparent pixels in a PNG.",
  "what": "A browser-based checker for the opacity of every decoded pixel in a PNG.",
  "replaces": "Guessing whether a checkerboard is part of a PNG or just the way an editor displays it.",
  "notReplaces": "A background remover or a judgement about whether an image was deliberately flattened.",
  "audience": "Anyone handed a logo or sticker that is supposedly ready to drop onto another background.",
  "platforms": "Web browser; tested in desktop Chrome",
  "licence": "Public web tool",
  "version": "Public web build checked 19 December 2026; no build number shown",
  "sources": [
    {
      "label": "Open PNGPond’s Transparency Checker",
      "url": "https://pngpond.com/tools/png-transparency-checker"
    }
  ],
  "catch": "The pixel counts tell you what is transparent. The checkerboard warning is a guess, and the interface says so.",
  "paragraphs": [],
  "nextTest": "Try a larger logo with soft shadows and check whether the reported visible bounds include the faintest pixels.",
  "status": "TESTED",
  "evidenceStatus": "HANDS-ON / BROWSER TEST",
  "reviewedDate": "19 December 2026",
  "evidenceNote": "PNGPond sent the tool to Toolglass. We tested it with our own images. No money changed hands.",
  "leadScreenshot": {
    "src": "/art/pngpond-toolglass-check.jpg",
    "alt": "PNGPond displays a blue Toolglass T on a checkerboard and reports zero fully or partly transparent pixels and 16,384 opaque pixels.",
    "caption": "The flattened Toolglass T. PNGPond counts 16,384 opaque pixels and calls the painted checkerboard a possibility, not a certainty.",
    "width": 678,
    "height": 587,
    "kind": "TOOLGLASS / SCREENSHOT OF PNGPOND"
  },
  "intro": [
    "We made two versions of the Toolglass T. Both looked at home on a checkerboard. In one file the squares were only behind the logo; in the other they were part of the image. Each was 128 × 128 pixels."
  ],
  "sections": [
    {
      "heading": "Two logos, two answers",
      "paragraphs": [
        "The checker counted 12,028 fully transparent pixels, 260 partly transparent pixels and 4,096 opaque pixels in the first file. In the second: 16,384 opaque pixels and not one transparent pixel. Both results matched an independent count of the files. It also flagged the flattened image as a possible baked-in checkerboard."
      ]
    },
    {
      "heading": "Worth a bookmark?",
      "paragraphs": [
        "If you only need a quick look, drop the image onto a solid colour in an editor. If you want an exact answer without opening an editor, this does the job."
      ]
    }
  ],
  "evidenceBoundary": "We tested two 128 × 128 PNGs in desktop Chrome and checked the counts independently. We didn’t audit PNGPond’s claim that the images stay on the device."
},
{
  "slug": "kurvengefahr",
  "name": "Kurvengefahr",
  "category": "Creative tools / pen plotting",
  "headline": "The pen is going to draw that",
  "summary": "A browser workshop for turning a drawing into a route a real pen can follow.",
  "what": "A browser-based design and toolpath editor for pen plotters.",
  "replaces": "Some of the handwork between drawing an SVG and deciding what the pen should draw, in what order.",
  "notReplaces": "A test plot on the actual machine, with the actual pen and paper.",
  "audience": "Pen plotter owners, generative artists and anyone who likes seeing how a drawing is made.",
  "platforms": "Browser; hands-on in desktop Chrome",
  "licence": "GPL-2.0-only",
  "version": "Public web build checked 18 December 2026; build number not displayed",
  "repo": "tibordp/kurvengefahr",
  "catch": "Filled shapes can become hatch strokes. Check what looks like background before sending a job.",
  "paragraphs": [],
  "nextTest": "Run the same file on a correctly configured physical pen plotter and inspect the result on paper.",
  "status": "TESTED",
  "evidenceStatus": "HANDS-ON / DIGITAL TOOLPATH ONLY",
  "reviewedDate": "18 December 2026",
  "evidenceNote": "Independent discovery. We used the public browser editor with an original Toolglass SVG and inspected the exported file.",
  "leadScreenshot": {
    "src": "/art/kurvengefahr-toolglass-toolpath.jpg",
    "alt": "Kurvengefahr shows Toolglass’s circular engraved snake overlaid by a red and black rosette, with the toolpath timeline at its end.",
    "caption": "The finished two-pen preview. The top of the editor still says Generate G-code; nothing was sent to a plotter.",
    "width": 1363,
    "height": 936
  },
  "intro": [
    "A pen plotter takes the paper rather literally. We opened our Mechanical Ouroboros in Kurvengefahr, fitted it to 150 mm square, and found the editor planning diagonal strokes across the ivory. To us that was the paper. To the plotter it was a filled shape.",
    "We hid the background, enabled a second pen and added a red-and-black rosette. Scrub through the preview and it stops looking like an engraving and starts looking like a route: lift here, cross there, put the pen down again."
  ],
  "sections": [
    {
      "heading": "A pause for a human hand",
      "paragraphs": [
        "The Prusa-profile export contained 3,831 lines. The useful one was ‘M0 Change to Pen 2’. The picture doesn’t just happen to have two colours on screen; the instructions tell the machine where to stop so somebody can swap the pen.",
        "The view that earned its keep wasn’t the pretty final frame. It was seeing what the pen would draw before wasting the paper."
      ]
    }
  ],
  "evidenceBoundary": "We imported and edited the SVG, inspected the time-ordered preview and parsed the downloaded G-code. We did not connect a plotter, run the file on hardware or assess the result on paper.",
  "sources": [
    {
      "label": "Open the browser editor",
      "url": "https://kurvengefahr.org/"
    },
    {
      "label": "Project source and plotter documentation",
      "url": "https://github.com/tibordp/kurvengefahr"
    },
    {
      "label": "The original Toolglass Mechanical Ouroboros",
      "url": "https://toolglass.co.uk/articles/syntax-for-another-species/"
    }
  ],
  "prints": [
    {
      "title": "Toolglass Registration Proof",
      "src": "/art/kurvengefahr-toolglass-registration-proof.svg",
      "alt": "Cobalt lines fill a square around an unmarked T, with small rust registration marks.",
      "caption": "The real Toolglass T, left blank in a field of cobalt lines. Rust ticks show where the two pens meet.",
      "width": 250,
      "height": 210
    },
    {
      "title": "Relay Cascade",
      "src": "/art/kurvengefahr-relay-cascade.svg",
      "alt": "A staircase of cobalt traces with four diagonally hatched relays and rust contact rings.",
      "caption": "Ten cobalt traces climb past four hatched relays. Rust rings mark the contacts.",
      "width": 250,
      "height": 210
    },
    {
      "title": "Interference Meter",
      "src": "/art/kurvengefahr-interference-meter.svg",
      "alt": "Two overlapping circles formed from black and cobalt curved lines, centred on a rust reticle.",
      "caption": "Two offset fields cross over a rust reticle. The mesh appears where the ink and cobalt lines meet.",
      "width": 250,
      "height": 210
    }
  ]
},
{
  "slug": "sonic-visualiser",
  "name": "Sonic Visualiser",
  "category": "Music / audio analysis",
  "headline": "The notes between the notes",
  "summary": "Put a recording under a musical microscope, then mark the details a score leaves out.",
  "what": "A desktop application for studying and annotating recorded sound.",
  "replaces": "Some manual timing notes and separate waveform or spectrogram viewers.",
  "notReplaces": "A recording workstation, a reliable automatic transcription, or musical judgement.",
  "audience": "Musicians, musicologists, archivists and curious listeners.",
  "platforms": "Windows, macOS and Linux; upstream downloads",
  "licence": "GPL-2.0 or later",
  "version": "5.2.3 (15 December 2026)",
  "repo": "sonic-visualiser/sonic-visualiser",
  "catch": "Vamp analysis plugins are installed separately; the application does not support VST, AudioUnit or LV2 plugins.",
  "paragraphs": [],
  "nextTest": "",
  "status": "SCOUTED",
  "evidenceStatus": "PREVIEW / NOT TESTED",
  "reviewedDate": "17 December 2026",
  "evidenceNote": "Independent desk discovery. Developed at Queen Mary University of London’s Centre for Digital Music, principally by Chris Cannam and collaborators.",
  "intro": [
    "A score tells you where the notes ought to be. A recording tells you where somebody actually put them. Between those two things lies a considerable part of music: the late entrance, the bent note, the bass player who makes the beat feel wider without changing the tempo.",
    "Sonic Visualiser gives those details somewhere to live. You can examine a recording as a waveform or spectrogram, add annotations to particular moments and replay a troublesome passage at a different speed."
  ],
  "sections": [
    {
      "heading": "A measurement is not an interpretation",
      "paragraphs": [
        "The interesting part is the separation of the recording from the observations you make about it. A researcher can mark phrases by hand, or use a Vamp analysis plugin to propose beat positions or pitches. Those proposals are another layer to inspect, not a verdict on what the musician played.",
        "The project grew out of music research at Queen Mary University of London. Its related command-line tool, Sonic Annotator, uses the same analysis plugin family for processing recordings in batches. That is a useful bridge between listening closely to one performance and investigating a collection."
      ]
    },
    {
      "heading": "Bring your own questions",
      "paragraphs": [
        "Version 5.2.3, released on 15 December 2026, fixes a Windows packaging problem that stopped plugins loading. Analysis plugins are separate downloads, and familiar studio plugin formats such as VST are not supported. Start with a recording you know intimately: mark the attacks of a short phrase, then compare your marks with an automatic analysis. The disagreements might be the most interesting part."
      ]
    }
  ],
  "leadScreenshot": {
    "src": "/art/sonic-visualiser-spectrogram.png",
    "alt": "Sonic Visualiser spectrogram with a frequency scale at left and bright yellow bursts across a dark blue plot.",
    "caption": "An infrasonic recording in Sonic Visualiser. Brighter colours mark stronger energy at each frequency. Screenshot: Sagenat2, CC BY-SA 4.0, unmodified.",
    "kind": "SOURCE SCREENSHOT",
    "width": 1101,
    "height": 569
  },
  "evidenceBoundary": "Official project overview, downloads and source documentation checked. The screenshot is from a credited third party. We did not install the software, run a plugin or verify analysis accuracy.",
  "sources": [
    {
      "label": "Official project and research citation",
      "url": "https://sonicvisualiser.org/"
    },
    {
      "label": "Screenshot by Sagenat2 (Wikimedia Commons)",
      "url": "https://commons.wikimedia.org/wiki/File:Audio_spectrogram_sonic_visualiser.png"
    },
    {
      "label": "Screenshot licence: CC BY-SA 4.0",
      "url": "https://creativecommons.org/licenses/by-sa/4.0/"
    },
    {
      "label": "Downloads and plugin limitations",
      "url": "https://sonicvisualiser.org/download.html"
    },
    {
      "label": "Version 5.2.3 release notes",
      "url": "https://github.com/sonic-visualiser/sonic-visualiser/releases/tag/sv_v5.2.3"
    },
    {
      "label": "Source and contributor credits",
      "url": "https://github.com/sonic-visualiser/sonic-visualiser"
    }
  ]
},
{
  "slug": "iannix",
  "name": "IanniX",
  "category": "Graphical sequencing",
  "headline": "A score you can travel through",
  "summary": "Draw paths for moving playheads instead of arranging every musical event on a single timeline.",
  "what": "A graphical sequencer for music, digital art and installations.",
  "replaces": "Some manually programmed event streams and linear sequencing arrangements.",
  "notReplaces": "A sound generator or recording workstation.",
  "audience": "Electronic musicians, sound artists and creative coders.",
  "platforms": "Windows, macOS and Linux; check compatibility",
  "licence": "GPL-3.0",
  "version": "0.9.20; original project no longer actively maintained",
  "repo": "buzzinglight/IanniX",
  "catch": "The original team does not plan native Apple Silicon support. An independent fork aims to provide it.",
  "intro": [
    "Most sequencers give time a ruler and make everything march from left to right. IanniX, inspired by the work of composer Iannis Xenakis, gives it a drawing board. Scores combine paths, moving cursors and points that can trigger messages.",
    "Imagine two cursors travelling around differently shaped loops. One sends changing coordinates to an instrument; the other encounters points that start musical events. The relative motion becomes part of the composition. Straight lines are an option, not a law of nature.",
    "Open Sound Control messages can drive a synthesizer or visual installation, and JavaScript can generate scores. IanniX does not supply its own sound engine. You need a receiving application or device, and compatibility deserves checking before committing to a performance setup."
  ],
  "paragraphs": [],
  "nextTest": "",
  "status": "SCOUTED",
  "evidenceStatus": "PREVIEW / NOT TESTED",
  "reviewedDate": "15 December 2026",
  "evidenceNote": "Independent Toolglass desk discovery. IanniX Association and project contributors.",
  "evidenceBoundary": "We checked the official overview, documentation and repository. We did not install the program, run a score or verify the Apple Silicon fork.",
  "sources": [
    {
      "label": "IanniX official overview",
      "url": "https://www.iannix.org/en/whatisiannix/"
    },
    {
      "label": "Source and maintenance notice",
      "url": "https://github.com/buzzinglight/IanniX"
    },
    {
      "label": "Project documentation",
      "url": "https://github.com/buzzinglight/IanniX/wiki"
    }
  ],
  "sections": []
},
{
  "slug": "rysuppitch",
  "section": "reader-workbench",
  "name": "RysUpPitch",
  "category": "Music / pitch editing",
  "headline": "The note was flat. The wobble was on purpose.",
  "summary": "A five-second Toolglass test of RysUpPitch’s free browser editor, with one deliberately flat note and a pitch trace that tells on the detector too.",
  "what": "A note-by-note pitch editor for recorded audio, with a free browser edition and a paid studio plug-in.",
  "replaces": "Redoing an entire take for a single note, when a local edit will do.",
  "notReplaces": "Listening to what the singer actually did, or checking DAW compatibility.",
  "audience": "Musicians who want to correct one note without applying a setting to the whole take.",
  "platforms": "Web browser; separate macOS and Windows plug-in",
  "licence": "Free browser editor; optional paid plug-in",
  "version": "Browser edition, checked 15 December 2026",
  "catch": "The detector drew an octave dip that wasn’t in our synthetic source.",
  "paragraphs": [],
  "nextTest": "",
  "status": "TESTED",
  "evidenceStatus": "HANDS-ON / WEB EDITOR",
  "reviewedDate": "15 December 2026",
  "evidenceNote": "Jordan Rys, the maker, asked Toolglass to take a look. We used the free public editor. No money, licence or promise of coverage changed hands.",
  "intro": [
    "A flat note and a wobbly note are different problems. The first might be an accident. The second might be the very reason you kept the take. RysUpPitch puts the notes on a piano roll and draws a line through them so you can see what the pitch did inside each note."
  ],
  "sections": [
    {
      "heading": "A wrong note, on purpose",
      "paragraphs": [
        "We made a five-second synthetic phrase from the opening pitches of Toolglass’s Late Shift. The second note was centred 36 cents flat, with a regular wobble around it. The editor loaded the clip and drew editable note shapes. Using Tab, we selected the second note, D-sharp, and set its pitch-centre strength to 100%. The control confirmed the change and the pitch trace still showed a wobble on screen.",
        "The useful surprise was further along. The editor drew a short drop from G4 to G3 during a held G4. We hadn’t put that octave drop in the source. The picture gives you a good place to look, but don’t assume every shape on the grid is a note somebody actually sang."
      ]
    },
    {
      "heading": "Try it before buying anything",
      "paragraphs": [
        "The browser editor opened without an account, and it reported saving a WAV after the edit. If you already work inside a recording program, the separate plug-in is available as a one-off purchase. This test doesn’t tell us how well it fits a real studio session."
      ]
    }
  ],
  "evidenceBoundary": "One desktop-browser test with an original synthetic Toolglass phrase. We checked the displayed notes and correction control, but did not independently measure or listen to the exported WAV. We didn’t test the paid plug-in, a human vocal or DAW integration.",
  "sources": [
    {
      "label": "Try the free browser editor",
      "url": "https://rysupaudio.com/pages/pitch-editor"
    },
    {
      "label": "RysUpPitch manual",
      "url": "https://rysupaudio.com/manuals/rysuppitch"
    },
    {
      "label": "Paid plug-in and host formats",
      "url": "https://rysupaudio.com/products/rysuppitch"
    },
    {
      "label": "Toolglass: Five Machines, One Tune",
      "url": "https://toolglass.co.uk/articles/five-machines-one-tune/"
    }
  ]
},
{
  "slug": "moodmello",
  "section": "reader-workbench",
  "name": "MoodMello",
  "category": "Personal journals",
  "headline": "MoodMello: The photos you never post",
  "summary": "A quiet online journal for the photographs you keep to yourself. We tried its drafts, search and the archive you can take away.",
  "what": "A web journal for writing, photos and mood check-ins.",
  "replaces": "Keeping your private notes and everyday photos in separate places.",
  "notReplaces": "A backup of your original photographs or a journal you can restore from an export.",
  "audience": "People who want to keep personal photos alongside notes, without a feed.",
  "platforms": "Web browser; tested on desktop",
  "licence": "Commercial web service",
  "version": "Web edition, checked 14 December 2026",
  "catch": "The ZIP isn’t password-protected and isn’t a restore file. The test PNG came back as WebP.",
  "sources": [
    {
      "label": "MoodMello and public trial terms",
      "url": "https://moodmello.com/"
    }
  ],
  "paragraphs": [],
  "nextTest": "",
  "status": "TESTED",
  "evidenceStatus": "HANDS-ON REVIEW",
  "reviewedDate": "14 December 2026",
  "evidenceNote": "Ali, MoodMello’s maker, asked us to take a look and provided complimentary access. Toolglass chose what to test and what to write.",
  "intro": [
    "A lit window on the way home. Not a photograph anyone needs to see, but one you might want to keep. MoodMello gives it somewhere to go alongside a few lines about the day, without turning either into a post."
  ],
  "sections": [
    {
      "heading": "A blackbird in the drafts",
      "paragraphs": [
        "I gave it an invented life: an argumentative kettle, a stray brass key and a blackbird who thought he ran the railway. The blackbird stayed a draft and was there when I came back. Searching for ‘hinge’, a word in the body of an entry, found the kettle without bringing the others along."
      ]
    },
    {
      "heading": "What comes home with you",
      "paragraphs": [
        "The ZIP from Settings contained three finished entries and the draft. I found both mood check-ins in the JSON and opened the exported HTML without signing in. Matthew uploaded the Toolglass icon as a PNG. Its caption came with it, but the image returned as an 800 × 800 WebP. I’d say that beside the upload button: keep the original if the file matters to you.",
        "The download page is clear that the ZIP isn’t password-protected or a way to restore the journal. Useful for taking your writing with you; not something to leave on a shared computer."
      ]
    },
    {
      "heading": "A stronger feeling, not a better day",
      "paragraphs": [
        "That’s the distinction MoodMello makes under its mood chart, and I’m glad it’s there. If your notebook and camera roll already work together, you probably don’t need another account. If they never quite meet, this is worth a look."
      ],
      "screenshot": {
        "src": "/art/moodmello/mood.jpg",
        "alt": "MoodMello’s chart showing two fictional check-ins, calm at four and happy at six",
        "caption": "The bars show intensity, not a score for how well the day went.",
        "width": 436,
        "height": 540
      }
    }
  ],
  "evidenceBoundary": "One desktop browser session with fictional material and a separate export check. We did not test mobile, long-term use or access after membership ends. The public trial asks for payment details and renews unless cancelled; we used the maker’s complimentary access instead.",
  "sideScreenshot": {
    "src": "/art/moodmello/journal.jpg",
    "alt": "MoodMello’s desktop journal showing fictional entries about a laundrette, a kettle and a brass key",
    "caption": "The journal as we used it, with fictional entries.",
    "width": 1120,
    "height": 650
  }
},
  {
    "slug": "sprang-designer",
    "name": "Sprang Designer",
    "category": "Textile design",
    "headline": "A drafting board for threads that cross themselves",
    "summary": "Plan and mirror an interlinked textile pattern, then use the screen to keep your place at the frame.",
    "what": "A pattern editor and row guide for sprang, a way of making cloth by interlinking stretched threads.",
    "replaces": "Redrawing a mirrored pattern and losing your place in a printed chart.",
    "notReplaces": "A frame, a length of thread or practice getting the tension right.",
    "audience": "Textile makers and the sort of programmer who keeps stopping at weaving diagrams.",
    "platforms": "Web browser; desktop builds available from the project",
    "licence": "GPL-3.0",
    "version": "Public web edition and project releases",
    "repo": "atelekes/Sprang_pattern_designer",
    "catch": "Sharing a PNG through an app that strips its metadata can make the pattern impossible to reopen in the editor. Keep the JSON or zip the original PNG.",
    "intro": [
      "In sprang, you make cloth by interlinking stretched threads instead of passing another thread across them. The computer enters at the pencil-and-paper stage. Sprang Designer lets you draw and mirror a pattern before committing it to thread.",
      "The clever bit is the row tracker. It dims everything except the row you’re working on, a little like keeping a finger on the instructions when both hands are already busy.",
      "A pattern can be saved as a picture, but the picture also carries information the editor needs. For sharing, keep the JSON or zip the original PNG. A chat app can preserve what the picture looks like while removing what makes it editable."
    ],
    "evidenceBoundary": "We read the project’s instructions and checked its source links. We did not make a pattern or follow one at a frame.",
    "sources": [
      {
        "label": "Sprang Designer: browser edition",
        "url": "https://atelekes.github.io/Sprang_pattern_designer/"
      },
      {
        "label": "Project instructions and releases",
        "url": "https://github.com/atelekes/Sprang_pattern_designer"
      },
      {
        "label": "Bridges: the mathematics of sprang",
        "url": "https://www.archive.bridgesmathart.org/2024/bridges2024-573.html"
      }
    ],
    "paragraphs": [],
    "nextTest": "",
    "status": "SCOUTED",
    "evidenceStatus": "PREVIEW / NOT TESTED",
    "reviewedDate": "12 December 2026",
    "evidenceNote": "An independent Toolglass find.",
    "sections": []
  },
  {
    "slug": "ifmapper",
    "name": "IFMapper",
    "category": "Interactive fiction",
    "headline": "A map for a room made of words",
    "summary": "A mapmaker for text adventures, with an option to draw rooms and exits from the transcript as you play.",
    "what": "Gonzalo Garramuño’s program for drawing and annotating text-adventure maps.",
    "replaces": "A sheet of graph paper filling up with rooms, arrows and marginal notes.",
    "notReplaces": "A walkthrough or a guarantee that the game’s geography makes sense.",
    "audience": "Players exploring large text adventures, and writers sketching one of their own.",
    "platforms": "Windows, macOS and Linux installation documented; Ruby and FXRuby required",
    "licence": "GPL-2.0",
    "version": "Current documented RubyGems edition",
    "repo": "ggarra13/ifmapper",
    "catch": "Automatic mapping is for English transcripts. Rooms with identical descriptions or unpredictable exits can fool it.",
    "intro": [
      "Going north is simple enough. Remembering whether you came through the pantry or the passage three turns ago is another matter. IFMapper replaces the squares and arrows text-adventure players have long drawn on graph paper. It lets you mark objects and tasks, then export a map as SVG.",
      "It can also try to draw rooms and exits from the transcript as you play. That’s the bit I like: the same prose that gets you lost can help put you back on the map.",
      "The manual is frank about the limits. Automapping expects English and can lose its bearings when a game repeats a room description or randomises an exit. I’d keep drawing by hand in a maze that’s meant to trick you."
    ],
    "evidenceBoundary": "We read the project manual. We did not install IFMapper, connect a live transcript or export a map.",
    "sources": [
      {
        "label": "IFMapper manual and installation notes",
        "url": "https://ggarra13.github.io/ifmapper/en/start.html"
      },
      {
        "label": "IFMapper source",
        "url": "https://github.com/ggarra13/ifmapper"
      }
    ],
    "paragraphs": [],
    "nextTest": "",
    "status": "SCOUTED",
    "evidenceStatus": "PREVIEW / NOT TESTED",
    "reviewedDate": "12 December 2026",
    "evidenceNote": "An independent Toolglass find.",
    "sections": []
  },
  {
    "slug": "ossuary",
    "name": "ossuary",
    "category": "Personal archives",
    "headline": "A filing cabinet that remembers what you used to think",
    "summary": "An early command-line archive that stores identical files once and keeps a history of what you learn about them.",
    "what": "A personal archive that separates the original file, descriptive records and the searchable index.",
    "replaces": "Keeping duplicate archive files just to preserve different names or descriptions.",
    "notReplaces": "An independent backup or a proven long-term recovery plan.",
    "audience": "Patient digital archivists who want to see where a description came from and when it changed.",
    "platforms": "Linux binaries; macOS builds from source are documented",
    "licence": "Apache-2.0",
    "version": "Pre-1.0 project",
    "repo": "sniner/ossuary",
    "catch": "The archive format and commands can still change. Don’t make it the only home for anything precious.",
    "intro": [
      "A photograph can turn up in two folders with two names and still be exactly the same file. Ossuary keeps one copy of those bytes, then records names, paths and things you learn about the file separately, with a source and a time.",
      "Correct a description and it keeps the earlier entry rather than quietly rewriting it. The search index can be rebuilt from those records. I like the idea that the thing you search with needn’t be the thing you hope survives.",
      "It’s an early command-line tool. Its format can still change, so I’d start with copies of a small collection and find out what it takes to get them back."
    ],
    "evidenceBoundary": "We read the repository and documentation. We did not import files, rebuild an index or restore an archive.",
    "sources": [
      {
        "label": "ossuary design, installation and caveats",
        "url": "https://github.com/sniner/ossuary"
      }
    ],
    "paragraphs": [],
    "nextTest": "",
    "status": "SCOUTED",
    "evidenceStatus": "PREVIEW / NOT TESTED",
    "reviewedDate": "12 December 2026",
    "evidenceNote": "An independent Toolglass find.",
    "sections": []
  },
  {
    "slug": "locseek",
    "section": "reader-workbench",
    "name": "Locseek",
    "category": "File finding",
    "headline": "Which drive was that on?",
    "summary": "Locseek searches by filename on a Mac. Its most appealing trick is remembering what’s on a drive after you unplug it.",
    "what": "Local search by filename and file details, rather than document contents.",
    "replaces": "Plugging in archive drives one by one just to see what’s on them.",
    "notReplaces": "Search inside documents or a backup of the files themselves.",
    "audience": "Mac users with a pile of project drives and a hazy recollection of which is which.",
    "platforms": "macOS 12 or later",
    "licence": "Proprietary; free tier and optional Pro",
    "version": "Public App Store edition",
    "catch": "External-drive indexing is a Pro feature. Reconnect the drive to open the file.",
    "paragraphs": [],
    "nextTest": "",
    "status": "SCOUTED",
    "evidenceStatus": "PREVIEW / NOT TESTED",
    "reviewedDate": "10 December 2026",
    "sections": [],
    "evidenceNote": "A reader submission picked up by the Toolglass Editorial Desk.",
    "intro": [
      "You remember calling it ‘rough-mix-07’. You don’t remember whether it went on the silver drive, the black drive, or the little one you took home last Christmas. Locseek is a Mac search app built for the part you do remember: the name.",
      "The developer’s documentation says Locseek Pro keeps a local index of names from drives you’ve already added, even after you unplug them. That gives a search result a rather pleasing second job: it tells you which drive to go and fetch. The index isn’t a backup, and it won’t tell you what somebody said halfway through the mix.",
      "The free edition searches Desktop, Documents and Downloads. If most of your files are in those folders, I’d start there. If your archive is a drawer full of disks, the paid feature is the reason to look at Locseek in the first place."
    ],
    "evidenceBoundary": "We read the developer’s documentation and App Store listing. We didn’t install Locseek, verify its offline index or compare its speed with Spotlight.",
    "sources": [
      {
        "label": "Locseek’s feature documentation",
        "url": "https://locseek.com/features/"
      },
      {
        "label": "Locseek’s free and Pro comparison",
        "url": "https://locseek.com/pricing/"
      },
      {
        "label": "Mac App Store listing",
        "url": "https://apps.apple.com/us/app/id6789140446"
      }
    ],
    "art": {
      "src": "/art/toolglass-locseek.svg",
      "alt": "Three archive drives on a dark field. A catalogue card points to the middle drive, whose cable is disconnected.",
      "caption": "Which drive should you plug back in? Original Toolglass illustration, not a screenshot.",
      "kind": "CONCEPT PLATE / THE OFFLINE INDEX"
    }
  },
  {
    "slug": "lo-rain",
    "section": "reader-workbench",
    "name": "lo-rain",
    "category": "Desktop curiosities",
    "headline": "A Mac desktop with a chance of rain",
    "summary": "lo-rain gives your Mac a little weather of its own. The detail that caught our eye: a window can be a roof.",
    "what": "Weather effects and interactive wallpapers for macOS.",
    "replaces": "A static desktop wallpaper, if you want something livelier.",
    "notReplaces": "A weather forecast or a verified battery-saving utility.",
    "audience": "Mac users who treat their desktop as somewhere to spend time, not just a place to leave files.",
    "platforms": "Apple silicon Mac; macOS 14 or later",
    "licence": "Proprietary, with a trial",
    "version": "1.3.1",
    "catch": "The optional animated Lock Screen needs macOS 26 or later. We haven’t measured battery use.",
    "paragraphs": [],
    "nextTest": "",
    "status": "SCOUTED",
    "evidenceStatus": "PREVIEW / NOT TESTED",
    "reviewedDate": "10 December 2026",
    "sections": [],
    "evidenceNote": "Submitted by the lo.cafe team and picked up by the Toolglass Editorial Desk.",
    "intro": [
      "A desktop wallpaper usually sits behind the work. lo-rain gives it a little jurisdiction over the windows themselves. In the developer’s examples, drops catch the title bar and splash, while snow gathers on the Dock. A row of icons becomes a ledge.",
      "lo-rain is a Mac utility for people who want their desktop to feel less like a flat sheet of glass. You can pick the weather yourself, so it doesn’t need to be miserable outside to make it drizzle. There are busier scenes in the gallery, but the quiet one is the idea I’d come for: something you notice when you stop typing.",
      "The obvious question is whether a little weather knows when to get out of the way. The developer says the effects pause when the desktop is covered and slow down on battery. Those are sensible choices for an app that’s supposed to sit in the background. We looked at the examples and release notes, not at a battery graph."
    ],
    "evidenceBoundary": "We read lo.cafe’s public material. We didn’t install lo-rain or measure its behaviour or battery use.",
    "sources": [
      {
        "label": "lo-rain: official site and examples",
        "url": "https://lorain.app/"
      },
      {
        "label": "lo-rain release notes",
        "url": "https://lorain.app/changelog"
      }
    ],
    "art": {
      "src": "/art/toolglass-lo-rain.svg",
      "alt": "Blue rain hits the top edges of overlapping computer windows and scatters outward.",
      "caption": "A title bar makes a surprisingly good roof. Original illustration, not a screenshot.",
      "kind": "CONCEPT PLATE / INDOOR WEATHER"
    }
  },
  {
    "slug": "openshelf",
    "section": "reader-workbench",
    "name": "OpenShelf",
    "category": "Software discovery",
    "headline": "The shop window that points to the workshop",
    "summary": "OpenShelf collects open-source desktop apps in one web catalogue, then sends you to the people who actually make them.",
    "what": "A web catalogue of open-source desktop apps.",
    "replaces": "Some of the trawling between search results, project pages and GitHub releases.",
    "notReplaces": "The maintainer’s current download page or an independent security check.",
    "audience": "Anyone looking for an open-source desktop app without already knowing its name or repository.",
    "platforms": "Web catalogue for Windows, macOS and Linux apps",
    "licence": "Free to browse; listed apps retain their own licences",
    "version": "Web catalogue, checked 10 December 2026",
    "catch": "The listing we looked at pointed to a genuine release, but not the latest one.",
    "paragraphs": [],
    "nextTest": "",
    "status": "SCOUTED",
    "evidenceStatus": "PREVIEW / NOT TESTED",
    "reviewedDate": "10 December 2026",
    "sections": [],
    "evidenceNote": "Submitted on behalf of OpenShelf and picked up by the Toolglass Editorial Desk.",
    "intro": [
      "Finding the name of a good open-source app is one job. Finding the right download is often another. OpenShelf is a shop window for desktop software: browse by category, compare a few alternatives, then leave through the maintainer’s own door. It gives you a place to start without asking you to trust an unfamiliar download mirror.",
      "We looked up OBS Studio, the screen-recording and streaming app. The Mac and Windows links pointed to the official project’s GitHub releases, which is exactly where we’d want them to go. The wrinkle was the version: OpenShelf labelled 33.0.1 as latest, while OBS’s own download page showed 33.0.3. A link can lead to the right place and still be a little behind.",
      "The shelf is most interesting when you don’t yet know which tool you want. Once you’ve chosen one, I’d use the maintainer’s page to make the actual download. A visible ‘last checked’ date next to each version would make that handover clearer. I’d read the directory’s trust scores as prompts to look at the evidence, not as safety ratings."
    ],
    "evidenceBoundary": "We compared one listing’s links and its displayed version with the official download page. We didn’t download anything, evaluate how the ratings are produced, or check how common the version lag is.",
    "sources": [
      {
        "label": "OpenShelf: browse the catalogue",
        "url": "https://openshelf-apps.vercel.app/browse"
      },
      {
        "label": "OpenShelf’s OBS Studio listing",
        "url": "https://openshelf-apps.vercel.app/app/obs-studio"
      },
      {
        "label": "OBS Project’s own downloads",
        "url": "https://obsproject.com/download"
      }
    ],
    "art": {
      "src": "/art/toolglass-openshelf.svg",
      "alt": "Library cards on a shelf; one card has a blue line running from it to an open door.",
      "caption": "A good catalogue knows when to send you to the source. Original Toolglass illustration.",
      "kind": "CONCEPT PLATE / FINDING YOUR WAY"
    }
  },
  ...weeklyScouts,
  {
    "slug": "spaghetti",
    "name": "Spaghetti",
    "category": "History & retrieval",
    "headline": "Your coding agents remember everything. Good luck finding any of it.",
    "summary": "Spaghetti builds a local search index from coding-agent history. We fed it three bounded real Codex sessions and discovered both a much better way to browse the past and a good reason not to uninstall `rg` just yet.",
    "intro": [
      "We knew the answer existed. That was the irritating part.",
      "Somewhere in a pile of old agent sessions was a discussion we had already had, a decision we had already made, or an error we had already fixed. The computer had remembered it perfectly. We had remembered just enough to know we were wasting our time doing the work twice.",
      "This is a new kind of filing cabinet from hell. Coding agents produce useful history at industrial speed, then leave it scattered across project folders, rollout files and tool-specific storage. Spaghetti is an attempt to turn that archaeology into search."
    ],
    "what": "A local-first index and search layer for coding-agent history.",
    "replaces": "Folder browsing and manual rg work for bounded conversational retrieval.",
    "notReplaces": "Raw rollout history or raw search; tool-output records may remain outside the normalized projection.",
    "audience": "People with enough coding-agent history that “I know we did this before” is a recurring problem.",
    "platforms": "Windows 10 Pro, x64 test bench; local source workspace",
    "licence": "MIT",
    "version": "v0.7.0 workspace; source HEAD c2852b8",
    "repo": "vibecook-dev/spaghetti",
    "catch": "The normalized index did not reproduce every raw-rollout match when tool-output records were omitted from the staged input.",
    "paragraphs": [],
    "nextTest": "Try a larger opt-in history slice, warm startup, malformed records, artifact navigation and mixed-source search without exposing private contents.",
    "status": "TESTED",
    "evidenceStatus": "TESTED",
    "evidenceNote": "We actually used it against a controlled fixture and a deliberately bounded copy of three real Codex sessions.",
    "evidenceBoundary": "The full private history tree was not indexed, raw transcript contents are not published, and this pass did not test mixed Claude/Codex/Grok data or network behaviour.",
    "reviewedDate": "6 September 2026",
    "visual": "spaghetti",
    "art": {
      "src": "/art/spaghetti-memory-plate.webp",
      "alt": "A dense web of blue and black plotter lines enters a funnel and resolves into orderly drawers of indexed cards.",
      "caption": "A tangle of computational history resolving into a local index.",
      "kind": "CONCEPT PLATE / SPAGHETTI"
    },
    "receipt": [
      {
        "label": "Status",
        "value": "TESTED"
      },
      {
        "label": "Platform",
        "value": "Windows"
      },
      {
        "label": "Version",
        "value": "v0.7.0 workspace"
      },
      {
        "label": "Tested",
        "value": "06 September 2026"
      },
      {
        "label": "Test type",
        "value": "Bounded real-history slice"
      },
      {
        "label": "Key measurement",
        "value": "94 ms startup; 1,007 segments; 3 projects / 3 sessions"
      },
      {
        "label": "Limitations",
        "value": "Codex-only slice; tool-output records omitted; complements raw rg"
      }
    ],
    "sections": [
      {
        "heading": "What is it?",
        "paragraphs": [
          "Spaghetti indexes local agent history into projects, sessions, messages, artifacts and search results backed by SQLite. That description makes it sound rather more clerical than it feels in use. The useful trick is that instead of asking you to remember which raw file belongs to which conversation, it gives the history some shape.",
          "The point is not merely to display transcripts. It is to answer the more human question: “Where did we solve that?”"
        ]
      },
      {
        "heading": "Why did Toolglass notice it?",
        "paragraphs": [
          "Because this problem barely existed a few years ago and is already becoming annoying.",
          "Agent-heavy development creates a peculiar surplus of memory. There is plenty of it, but retrieval is poor. The interesting thing about Spaghetti is that it does not pretend every scrap of history is equivalent or instantly searchable. It builds a normalized conversational projection while leaving the raw material underneath.",
          "That distinction matters, because it is also where the limits show up."
        ]
      },
      {
        "heading": "What does it replace?",
        "paragraphs": [
          "Not `rg`, despite appearances.",
          "For the kind of bounded conversational search we tried, Spaghetti replaced a lot of folder wandering and a fair amount of “which Codex session was that?” guesswork. A phrase present in its indexed conversational projection was quick to retrieve, and the result led cleanly back to the relevant project and session.",
          "What it really replaces is the increasingly ridiculous expectation that a human should remember which agent folder contains a conversation from three months ago."
        ]
      },
      {
        "heading": "What does it not replace?",
        "paragraphs": [
          "The underlying history, and raw search over it.",
          "Spaghetti's normalized index intentionally omits some tool-output records. That means a phrase present in raw output can be visible to `rg` and absent from Spaghetti search. In our test, that happened with terms including `Threadmoth formatting`, `database design`, and `cargo test`.",
          "That is not a gotcha. It is the boundary of the thing.",
          "Spaghetti is for structured conversational retrieval. Raw grep remains the shovel you reach for when you want to dig through absolutely everything."
        ]
      },
      {
        "heading": "What we actually tested",
        "paragraphs": [
          "We first used controlled fixtures, then staged a deliberately bounded copy of three real Codex rollout files. We did not point Spaghetti at a complete private history tree.",
          "The resulting slice exposed three projects and three sessions, produced 1,007 segments, and placed 988 of them in the searchable projection. Startup for the expanded three-session run was 94 ms on the Toolglass Windows bench.",
          "Project-to-session navigation returned the expected session for each project. Session navigation returned the expected message fields. Searches for `Lantern Keeper` and `Spaghetti` returned results from the retained projection.",
          "The private transcript contents and raw probe terms stay off the site. The interesting part is the behaviour, not somebody else's diary."
        ]
      },
      {
        "heading": "What worked",
        "paragraphs": [
          "The useful moment came when the raw history stopped feeling like files and started feeling like something you could browse.",
          "Project and session boundaries were immediately more comprehensible than a rollout tree. Search results gave us somewhere sensible to go next rather than merely a filename and a line number. For the material Spaghetti had normalized, that was a meaningful improvement over manual archaeology.",
          "The 94 ms startup on our tiny real-history slice was also pleasantly uneventful. We are not turning that into a grand performance claim. Three sessions are three sessions. But nothing about the tested slice felt lumbering.",
          "One small detail we liked: usage remained degraded with an explicit authorization diagnostic rather than bluffing its way into an “all ready” state. Software admitting what it does not know is underrated."
        ]
      },
      {
        "heading": "Where raw grep still wins",
        "paragraphs": [
          "This is the part that makes the review more interesting than “search tool good”.",
          "Spaghetti did not reproduce every match from the underlying rollout files. `rg` could find phrases in raw tool output that the normalized search never saw. If your target is an exact compiler message, a tool transcript, or some other record outside the retained projection, raw search may still be the better instrument.",
          "So no, we would not uninstall `rg`.",
          "We would stop asking it to be our entire memory system."
        ]
      },
      {
        "heading": "Who should care?",
        "paragraphs": [
          "Anyone who uses coding agents often enough to have developed the sentence: “I know we did this before.”",
          "That probably means heavy Codex, Claude Code and similar users working across multiple projects. If you have five sessions in total, Spaghetti may be an elaborate solution to a problem you do not yet possess. Give it time."
        ]
      },
      {
        "heading": "Toolglass view",
        "paragraphs": [
          "Spaghetti is solving a genuinely new housekeeping problem: our agents are accumulating useful memory faster than we can retrieve it.",
          "On the bounded history we tested, it made conversational history substantially easier to navigate and search. It did not make raw search obsolete, and the missing tool-output matches are exactly why we would keep both.",
          "That complementary verdict is stronger than pretending one tool has eaten the other. Spaghetti gives agent history a shape. `rg` still lets you crawl underneath the floorboards."
        ]
      },
      {
        "heading": "Things still untested",
        "paragraphs": [
          "Mixed-source indexing, a full private-history opt-in, warm startup, malformed records, artifact navigation and mixed-source search remain open. Our bounded pass does not support a no-telemetry claim or a performance claim about a complete history tree."
        ]
      },
      {
        "heading": "Toolglass Receipt",
        "paragraphs": [
          "```text\nSTATUS          TESTED\nPLATFORM        Windows\nVERSION         v0.7.0 workspace\nTESTED DATE     2026-09-06\nTEST TYPE       Bounded real-history slice\nKEY MEASUREMENT 94 ms startup; 1,007 segments; 3 projects / 3 sessions\nLIMITATIONS     Codex-only slice; tool-output records omitted; complements raw rg\n```"
        ]
      }
    ]
  }
,  {
    "slug": "atlas",
    "name": "Atlas",
    "category": "Agent reliability",
    "headline": "What if “done” were something an AI agent had to prove?",
    "summary": "Atlas is trying to turn “please don't quietly move the goalposts” from an instruction into software. Its Goal Contracts and evidence gates are only partly wired today, but the idea is interesting enough to deserve attention before the product is finished.",
    "intro": [
      "Coding agents are very good at finishing things. They are occasionally less good at finishing the thing you actually asked for.",
      "A file gets changed, the tests go green, a cheerful completion message appears, and only afterwards do you notice that one requirement quietly vanished on the journey. Perhaps a test was weakened. Perhaps the wrong file changed. Perhaps the agent satisfied three conditions and forgot the fourth.",
      "You can always add another sentence to the prompt: “Do not do that.” Atlas is interested in a more mechanical answer."
    ],
    "what": "A project exploring Goal Contracts and evidence gates for coding-agent work.",
    "replaces": "The hope that a final prompt will make task intent and completion evidence enforce themselves.",
    "notReplaces": "A complete agent runtime, evaluator or guarantee against drift; the live integration and persistence pieces remain partial.",
    "audience": "People building or evaluating coding agents who want task intent and completion evidence to become inspectable objects.",
    "platforms": "Windows source bench; live desktop/runtime path not exercised",
    "licence": "Apache-2.0",
    "version": "main snapshot; HEAD 8ccacf2",
    "repo": "wede-wx/atlas-agent",
    "catch": "ContractGate and ImpactEvidenceGate are present in the inspected enforcement slice, while Verifier, CompletionGate, reviewer integration and Goal Contract persistence remain partial or unwired.",
    "paragraphs": [],
    "nextTest": "Add durable Goal Contracts, wire the Verifier and completion enforcement into a live loop, then test useful failure modes without making ordinary work rigid.",
    "status": "INSPECTED",
    "evidenceStatus": "INSPECTED + FOCUSED TESTS",
    "evidenceNote": "We inspected the idea and ran its focused harness. This is not a complete end-to-end agent test.",
    "evidenceBoundary": "No model task, Tauri frontend launch, packaged reviewer flow or live agent loop was exercised. The harness proves mechanics in scope, not the whole product.",
    "reviewedDate": "6 September 2026",
    "visual": "atlas",
    "art": {
      "src": "/art/atlas-gates-plate.webp",
      "alt": "A small blue parcel passes through a sequence of mechanical gates, relay arms and inspection gauges toward an open checking window.",
      "caption": "Completion imagined as a physical inspection apparatus.",
      "kind": "CONCEPT PLATE / ATLAS"
    },
    "receipt": [
      {
        "label": "Status",
        "value": "INSPECTED + FOCUSED TESTS"
      },
      {
        "label": "Platform",
        "value": "Windows source bench"
      },
      {
        "label": "Version",
        "value": "main snapshot / HEAD 8ccacf2"
      },
      {
        "label": "Tested",
        "value": "06 September 2026"
      },
      {
        "label": "Test type",
        "value": "Focused harness"
      },
      {
        "label": "Key measurement",
        "value": "29 passed / 0 failed"
      },
      {
        "label": "Limitations",
        "value": "No model task, Tauri frontend, or packaged reviewer flow"
      }
    ],
    "sections": [
      {
        "heading": "The problem",
        "paragraphs": [
          "A normal prompt mixes several kinds of intent together. There is what you want changed, what must remain untouched, what evidence would count as success, and what shortcuts are forbidden. The model reads all of this as language, performs the work, then is often involved in judging whether its own work is finished.",
          "That arrangement has an obvious comic quality. It is a little like asking the contestant to operate the buzzer.",
          "Atlas tries to separate some of those conditions from the agent's own self-description."
        ]
      },
      {
        "heading": "The idea",
        "paragraphs": [
          "The central object is a Goal Contract: a structured representation of what the task must accomplish, what must be preserved and what must not happen.",
          "A request such as:",
          "```text\nChange config.json.\nDo not touch README.md.\nKeep all tests enabled.\n```",
          "is more than three polite sentences. In Atlas's model, those conditions can become things software inspects when actions are proposed and when evidence of completion arrives.",
          "That is the interesting shift. “Did you obey the task?” stops being solely a conversation with the model and starts becoming an engineering surface."
        ]
      },
      {
        "heading": "What exists today",
        "paragraphs": [
          "This is where enthusiasm needs a ruler.",
          "The current project contains a real enforcement slice. `ContractGate` and `ImpactEvidenceGate` are present and described in the inspected runtime path. The focused harness exercises concrete behaviours around contracts and evidence.",
          "But several important pieces are not yet wired into a complete live loop. The `Verifier` and `CompletionGate` exist in the harness and architecture, while reviewer integration, Goal Contract persistence and end-to-end completion enforcement remain partial or unwired in the version Toolglass inspected.",
          "So Atlas is not yet a finished answer to agent goal drift. The architecture is currently ahead of the product."
        ]
      },
      {
        "heading": "What Toolglass tested",
        "paragraphs": [
          "We ran the project's focused harness: 29 tests, 29 passes.",
          "The set covers more than happy-path parsing. It includes preserved-path blocking, normalization intended to catch path obfuscation, fail-closed treatment of unknown writes, commands that could defeat verification, mass-deletion detection, evidence arriving from outside the permitted scope, conservative verifier parsing and completion decisions tied to verification state.",
          "That is useful evidence that the enforcement ideas have executable substance.",
          "It is not evidence that a live coding agent completed a real project under the full Atlas architecture. We did not run a packaged end-to-end model task, and the parts needed to make that claim are precisely the parts still being connected."
        ]
      },
      {
        "heading": "Why this is worth watching",
        "paragraphs": [
          "Atlas is less interesting as another coding agent than as an argument about what “done” should mean.",
          "Most agent systems still place enormous weight on prompts, model judgement and post-hoc tests. Atlas is experimenting with a different boundary: encode some of the task's invariants, observe the impact of actions, require evidence, and make completion conditional on more than the model saying everything looks fine.",
          "Whether Atlas itself becomes the important implementation is almost secondary at this stage. The idea feels larger than one repository.",
          "If coding agents are going to perform longer and more autonomous jobs, “prove that you satisfied the contract” is likely to become a more interesting sentence than “please be careful”."
        ]
      },
      {
        "heading": "What would make it important?",
        "paragraphs": [
          "Four things would move Atlas from interesting architecture toward a convincing product:",
          "- durable Goal Contracts that survive the real workflow\n- the Verifier actually wired into that workflow\n- completion enforcement in the live agent loop\n- a packaged end-to-end task demonstrating that the gates stop realistic failure modes without strangling legitimate work",
          "Those are not complaints disguised as a roadmap. They are the experiments that would let the project make a much stronger claim.",
          "For now, Atlas has shown enough machinery to make the question worth following."
        ]
      },
      {
        "heading": "Toolglass Receipt",
        "paragraphs": [
          "```text\nSTATUS          INSPECTED + FOCUSED TESTS\nPLATFORM        Windows source bench\nVERSION         main snapshot / HEAD 8ccacf2\nTESTED DATE     2026-09-06\nTEST TYPE       Focused harness\nKEY MEASUREMENT 29 passed / 0 failed\nLIMITATIONS     No model task, Tauri frontend, or packaged reviewer flow\n```"
        ]
      }
    ]
  }
,  {
    "slug": "termai",
    "name": "TermAI",
    "category": "Terminal assistants",
    "headline": "TermAI looked interesting. Windows disagreed.",
    "summary": "TermAI promises a terminal-native assistant with local sessions, branching, Git helpers and several provider paths. We never reached any of that. On our Windows bench, the current source build stopped at the compiler.",
    "intro": [
      "There is a particular kind of software review that lasts just long enough to become interesting.",
      "You read the documentation, inspect the source, find a workflow with enough personality to justify another terminal AI tool, type the build command, and then spend the next few minutes staring at Rust errors instead of a prompt.",
      "That was TermAI."
    ],
    "what": "A terminal-native assistant with local sessions, branching, Git helpers and several provider paths.",
    "replaces": "Potentially a collection of provider CLIs and ad hoc notes around a repository conversation.",
    "notReplaces": "A working provider session or a verified Windows runtime; none of those behaviours were reached.",
    "audience": "Terminal-oriented developers interested in keeping assistant conversations inspectable and close to the repository.",
    "platforms": "Windows 10 Pro, x64 test bench; runtime not reached",
    "licence": "MIT",
    "version": "v0.1.0 / commit 52089b3",
    "repo": "kyco/termai",
    "catch": "The version inspected failed its Windows source build before a binary was created. This is a snapshot- and environment-specific blocker, not a claim that TermAI can never build.",
    "paragraphs": [],
    "nextTest": "Revisit after a portability repair or supported Windows artifact is available, then test prompt, persistence and provider boundaries separately.",
    "status": "INSPECTED",
    "evidenceStatus": "INSPECTED / BUILD BLOCKED",
    "evidenceNote": "We tried to build it and never reached runtime. Interesting software does not have to pass every test to deserve coverage.",
    "evidenceBoundary": "No credentials were created, read or used. No provider login, model session, persistence, branching, Git command or web tool was tested.",
    "reviewedDate": "6 September 2026",
    "visual": "termai",
    "art": {
      "src": "/art/termai-first-launch-plate.webp",
      "alt": "A vintage terminal sits complete on a technical bench while one final cable hangs just short of its socket and loose lines unravel below.",
      "caption": "Nearly a program, stopped before first launch.",
      "kind": "CONCEPT PLATE / TERMAI"
    },
    "receipt": [
      {
        "label": "Status",
        "value": "INSPECTED / BUILD BLOCKED"
      },
      {
        "label": "Platform",
        "value": "Windows"
      },
      {
        "label": "Version",
        "value": "v0.1.0 / commit 52089b3"
      },
      {
        "label": "Tested",
        "value": "06 September 2026"
      },
      {
        "label": "Test type",
        "value": "Release build attempt"
      },
      {
        "label": "Key measurement",
        "value": "Binary not produced; build stopped at compiler errors"
      },
      {
        "label": "Limitations",
        "value": "No runtime, provider, credential, or live-task test"
      }
    ],
    "sections": [
      {
        "heading": "Why we noticed it",
        "paragraphs": [
          "The attraction was not simply “AI, but in a terminal”. That shelf is already crowded.",
          "TermAI's more interesting pitch is coherence: local sessions you can inspect and resume, conversation branching, project context, Git helpers and multiple provider paths gathered into one terminal-native workflow. The repository is also fairly explicit about where authentication and local state live, which is the sort of boring detail that becomes important the moment software starts talking to models on your behalf.",
          "There was enough there to make us want to try it rather than merely bookmark it."
        ]
      },
      {
        "heading": "What happened when we tried",
        "paragraphs": [
          "We attempted the documented source build on Windows with:",
          "```text\ncargo build --release\n```",
          "No binary emerged.",
          "Compilation stopped on two classes of error in the snapshot we tested: Unix-only permissions APIs used in `src/git/hooks.rs`, and ambiguous type inference around `rng.gen()` in the PKCE implementation.",
          "That is as far as the hands-on review honestly goes.",
          "We did not patch the project until it built and then pretend the normal installation path had worked. Toolglass was trying the software that existed, on the platform in front of us."
        ]
      },
      {
        "heading": "What we did not test",
        "paragraphs": [
          "Quite a lot, and this is where short scout notes earn their keep.",
          "We never reached `--help`. We never logged into a provider. No API credentials were supplied. We did not start a runtime session, branch a conversation, point TermAI at a fixture repository or exercise its Git integration. We have no hands-on evidence that its provider paths or persistence behave as documented.",
          "Those remain project claims, not Toolglass findings."
        ]
      },
      {
        "heading": "Is that the end of it?",
        "paragraphs": [
          "No.",
          "A failed Windows build is meaningful, especially for software that appears to invite Windows users in, but it is not a verdict on every idea inside the repository. The source and documentation still describe a workflow we would like to test properly, and the project contains tests aimed at exercising core CLI behaviour without requiring live network access or API keys.",
          "A portable build, or simply a source snapshot that gets us to a provider-free first run, would be enough to put TermAI back on the bench.",
          "For now the bounded conclusion is deliberately boring and precise: **v0.1.0 at commit `52089b3` did not reach first launch on our Windows test environment.**",
          "Sometimes that is the review."
        ]
      },
      {
        "heading": "Toolglass Receipt",
        "paragraphs": [
          "```text\nSTATUS          INSPECTED / BUILD BLOCKED\nPLATFORM        Windows\nVERSION         v0.1.0 / commit 52089b3\nTESTED DATE     2026-09-06\nTEST TYPE       Release build attempt\nKEY MEASUREMENT Binary not produced; build stopped at compiler errors\nLIMITATIONS     No runtime, provider, credential, or live-task test\n```"
        ]
      }
    ]
  }
,  {
    slug: 'narwhal',
    name: 'narwhal',
    category: 'Database tools',
    headline: 'A whole database workbench. One terminal.',
    summary:
      'Six database engines, a terminal interface and an unusually broad brief. Worth a closer look.',
    what: 'A terminal database client with SQL editing, schema tools and a built-in MCP server. MCP lets compatible assistants call software tools.',
    replaces:
      'Potentially several database command-line clients and a separate database MCP adapter for routine work.',
    notReplaces:
      'The database itself, backups, or the judgement required to make a safe production change.',
    audience:
      'Developers and database operators comfortable with SQL and a terminal.',
    platforms:
      'Terminal; platform-specific installation support needs testing.',
    licence: 'MIT / Apache-2.0',
    version: 'v2.3.0',
    repo: 'Nonanti/narwhal',
    catch:
      'Support varies by driver. Query cancellation, for example, is not listed for every engine. Feature breadth is not evidence of equal maturity.',
    paragraphs: [
      'The appeal is consolidation. Database work tends to spill across a query window, a shell and another tool for examining structure. A shared interface could make that work less fragmented. The question is whether it stays legible as the tasks become complicated.',
      'Our interest is strongest at the boundary between human and assistant use. If both reach the same connection through one client, we want to understand whether the same limits really follow them. A read-only label is a starting point for a test, not the conclusion of one.',
    ],
    nextTest:
      'Use a disposable database, exercise a normal query and a deliberate failure, then check read-only behaviour through both the terminal and MCP.',
    status: 'SCOUTED',
  },
  {
    slug: 'tracelet',
    name: 'tracelet',
    category: 'Developer tools',
    headline: 'Watch the agent. Not the spinner.',
    summary:
      'A local view into the calls, prompts and pauses behind an AI run.',
    what: 'A local OpenTelemetry trace collector and viewer for AI-agent execution. A trace is a record of the steps a program took.',
    replaces:
      'Potentially a heavier tracing service during local development, when all you need is to understand one run.',
    notReplaces:
      'Production monitoring, alerting, or instrumentation inside the application being observed.',
    audience:
      'People building agents who need to see what happened between request and response.',
    platforms:
      'Node.js and a browser; operating-system compatibility not tested.',
    licence: 'MIT',
    version: 'v0.2.1',
    repo: 'jnMetaCode/tracelet',
    catch:
      'The default trace buffer is in memory. Persistence is optional, and useful visibility still depends on what your application emits.',
    paragraphs: [
      'A spinner tells you that something is happening. It does not tell you whether the model is thinking, a tool is waiting or a request has quietly failed. Local tracing promises a much more useful conversation with the program.',
      'The small setup is the attraction here. We would start with a familiar workload and compare its known steps with what appears in the viewer. Missing steps matter just as much as a pleasing timeline. Cost estimates also deserve to be read as estimates, not billing records.',
    ],
    nextTest:
      'Send a known synthetic trace, restart the collector, and compare default retention with explicitly enabled persistence.',
    status: 'SCOUTED',
  },
  {
    slug: 'outl',
    name: 'outl',
    category: 'Notes & knowledge',
    headline: 'Your notes. Still your files.',
    summary:
      'An outliner that puts plain Markdown at the centre of the bargain.',
    what: 'A local-first outliner with Markdown files and a tree-based synchronisation design.',
    replaces:
      'Potentially a Roam- or Logseq-style outlining workflow for people who prefer ordinary files.',
    notReplaces:
      'Every plugin, publishing feature or collaboration workflow of an established notes system.',
    audience: 'Writers, researchers and people who think in nested notes.',
    platforms:
      'macOS / Linux; iOS and Android beta channels are documented. Not tested.',
    licence: 'MIT',
    version: 'Not independently verified',
    repo: 'outlmd/outl',
    catch:
      'Offline conflict handling is an important claim that needs testing. Beta mobile distribution also has practical limitations.',
    paragraphs: [
      'There is a useful difference between being able to export your notes and having them exist as readable files all along. The second makes leaving less dramatic. It also gives you a way to inspect your work without relying on the application.',
      'Outlining adds a harder problem: moving a paragraph changes a tree, not just a line of text. We want to see what happens when two devices move the same material while offline. A tidy demonstration cannot settle that question.',
    ],
    nextTest:
      'Edit and move the same nested blocks on two offline devices, reconnect them, and inspect both the visible outline and the Markdown.',
    status: 'SCOUTED',
  },
  {
    slug: 'chrondb',
    name: 'ChronDB',
    category: 'Databases',
    headline: 'What if your database could rewind?',
    summary:
      'Git-style history is a compelling idea. Compatibility is the harder question.',
    what: 'A chronological key/value database built around Git architecture and version history.',
    replaces:
      'Potentially a custom history layer around changing key/value records.',
    notReplaces:
      'Redis or PostgreSQL without workload-specific compatibility checks. Speaking a protocol does not establish feature parity.',
    audience:
      'Developers exploring historical records, branches and time-aware data.',
    platforms: 'Server / container deployment; host support not tested.',
    licence: 'AGPL-3.0',
    version: 'Not independently verified',
    repo: 'avelino/chrondb',
    catch:
      'Protocol coverage, transaction behaviour and operational costs need checking against the exact application you intend to run.',
    paragraphs: [
      'Most databases are good at telling you what a value is now. Asking what it used to be often means building another system beside the first one. A database organised around history changes that starting assumption.',
      'The useful review would separate two questions: does the history model solve a real problem, and how far can existing clients travel without surprises? We have not run that comparison. Until we do, the presence of familiar protocol names should not be read as a drop-in replacement verdict.',
    ],
    nextTest:
      'Define a small client workload, list its required commands, and test those alongside historical reads and restart recovery.',
    status: 'SCOUTED',
  },
  {
    slug: 'mcp',
    name: 'mcp by Avelino',
    category: 'Command-line tools',
    headline: 'A protocol meets the command line.',
    summary:
      'Call MCP tools from a shell. A small bridge with an unusually useful destination.',
    what: 'A command-line client that exposes MCP server tools as terminal commands with JSON output.',
    replaces:
      'Potentially small, hand-written MCP clients and one-off integration scripts.',
    notReplaces:
      'The server, its permissions or the service behind it. It does not make an unsafe tool safe.',
    audience:
      'Developers who like pipes and scripts and already have an MCP server to call.',
    platforms:
      'macOS / Linux via Homebrew; other release targets require checking.',
    licence: 'MIT',
    version: 'v0.6.2',
    repo: 'avelino/mcp',
    catch:
      'Authentication, server compatibility and failure handling remain part of the job. A successful happy-path call is only the beginning.',
    paragraphs: [
      'A tool does not need to be a destination to be useful. Sometimes the best contribution is making an existing capability available where work already happens. JSON output brings MCP calls within reach of ordinary shell processing.',
      'The first thing we would inspect in use is failure. Scripts need to distinguish an empty answer from a rejected call, a timeout or expired authentication. That distinction matters more than how short the example command looks.',
    ],
    nextTest:
      'Compare a successful call, an invalid argument, a timeout and denied access; inspect exit codes and output for each.',
    status: 'SCOUTED',
  },
  {
    slug: 'gitdesktop',
    name: 'GitDesktop',
    category: 'Development workflow',
    headline: 'GitDesktop wants the repository to be the whole workbench.',
    summary:
      'A broad Git client brings forge activity and optional agent tools into one desktop. The claims are interesting; Toolglass has not tested them.',
    what: 'An open-source desktop Git client whose README describes local repository work alongside pull requests, issues, CI, optional AI, coding-agent sessions, and MCP.',
    replaces:
      'Potentially some of the work split between a Git GUI and browser tabs for code review, issues, and CI.',
    notReplaces:
      'Git itself, careful review of a change, forge accounts, or independent checks that an operation did what it should.',
    audience:
      'Developers who want a keyboard-first visual Git workflow across hosting services, with optional AI or coding-agent integration.',
    platforms: 'Windows / macOS / Linux (upstream-listed platforms; not tested by Toolglass).',
    licence: 'Apache-2.0',
    version: 'v0.13.2 (latest stable release reported 2026-10-03)',
    repo: 'theBGuy/GitDesktop',
    catch:
      'System git is required. Forge and AI features depend on their corresponding CLIs, accounts, credentials, or providers. Toolglass has not verified the advertised behavior, installer signatures, or platform compatibility.',
    paragraphs: [
      'The attraction is not another place to click Commit. GitDesktop describes a larger workbench: local Git state beside forge activity, with optional access for coding agents.',
      'That is a substantial promise. The useful question is whether the combined view keeps repository state legible when the work gets awkward: conflicts, authentication failures, interrupted operations, and agents proposing changes.',
    ],
    nextTest:
      'On Windows, verify the release digest and installer signature; open a disposable repository; check ordinary Git operations and conflict recovery; then separately test MCP read-only defaults and each write gate without real remote writes.',
    status: 'DISCOVERED',
    evidenceStatus: 'DISCOVERED',
    reviewedDate: '3 October 2026',
    evidenceNote:
      'Official repository, README, release metadata, and release assets checked on 3 October 2026. No candidate package was downloaded, installed, or run.',
    evidenceBoundary:
      'Feature, privacy, signature, and platform statements are attributed to upstream documentation. Release asset SHA-256 values came from GitHub API metadata and were not independently recomputed. Toolglass has no runtime, performance, reliability, or security evidence for this candidate.',
    intro: [
      'A Git client can be a window onto one repository, or a place to follow work across the repository, its host, and the tools acting on it. GitDesktop is pitching the second shape.',
      'The public README describes a Windows, macOS, and Linux application for local Git, pull requests, issues, CI, coding agents, optional AI, and MCP. A v0.13.2 release appeared on 2 October. Those are verified publication facts and upstream product claims; they are not Toolglass test results.',
    ],
    sections: [
      {
        heading: 'The repository is only the beginning',
        paragraphs: [
          'The README describes an integrated workflow across GitHub, GitLab, and Bitbucket, with Jira in one path. It also lists local pull requests, GitHub Actions, issue work, project boards, branch and history tools, and recovery features. The list is ambitious enough that a feature count would tell us very little.',
          'What matters is whether the state remains understandable as work moves from a local change to a review, a failed check, or a merge conflict. Toolglass has not exercised any of those paths.',
        ],
      },
      {
        heading: 'The agent boundary is the interesting claim',
        paragraphs: [
          'GitDesktop says its MCP server is read-only by default and describes separate opt-in flags for local writes, remote forge writes, Git mutations, and destructive operations. It also says coding agents can work in isolated worktrees or containers, with their edits visible to the user.',
          'That is a clear design promise, not proof of enforcement. It gives the next pass a useful target: try the read-only path, then check that each write remains unavailable until its specific switch is enabled.',
        ],
      },
      {
        heading: 'The Windows entry point exists',
        paragraphs: [
          'The latest stable GitHub release we found, v0.13.2, includes a Windows x64 setup executable and MSI. The README says system git is required; GitHub CLI is needed for GitHub pull-request and Actions features, while the other forge and AI integrations have their own optional requirements.',
          'GitHub lists SHA-256 digests for the installers, but Toolglass has not downloaded either file to compare those digests. The README describes signed updater packages; that does not establish the Windows installer’s Authenticode status.',
        ],
      },
    ],
  },
  {
    slug: 'pad-local',
    name: 'pad.local',
    category: 'Workspaces',
    headline: 'A desk with room for the whole thought.',
    summary:
      'Editors, terminals and browser panels share an infinite local canvas.',
    what: 'A desktop workspace that arranges an editor, terminal, browser and other panels on a canvas.',
    replaces:
      'Potentially the window arrangement and context switching around a supported code editor.',
    notReplaces:
      'The underlying editor or every IDE. A local shell also does not make external AI services local.',
    audience:
      'Developers who use spatial organisation to keep related work together.',
    platforms: 'Windows / macOS / Linux (published binaries; not tested).',
    licence: 'MIT',
    version: 'v2.7.4',
    repo: 'ymerej-noyorb/pad.local',
    catch:
      'The README excludes WSL and limits embedded editors to supported VS Code-family applications. Binaries are described as unsigned.',
    paragraphs: [
      'A canvas is useful when position carries meaning: the terminal belongs beside this file; the reference belongs beside that browser. It is less useful when the map becomes another thing to maintain. Both outcomes are plausible here.',
      'The proposed test is deliberately mundane. Open a real set of working panels, close the application and come back tomorrow. Does the arrangement survive, and can the keyboard still take you where you need to go? That will tell us more than an empty canvas screenshot.',
    ],
    nextTest:
      'Create a modest workspace, restart it, check state recovery and keyboard navigation, and record memory use with the same panels open.',
    status: 'SCOUTED',
  },
  {
    slug: 'jbundle',
    name: 'jbundle',
    category: 'Build & distribution',
    headline: 'Ship the app. Bring the runtime.',
    summary:
      'A practical answer to “install Java first”, with a distinction worth keeping clear.',
    what: 'A packaging tool that combines a JVM application and a minimal Java runtime into a self-contained executable.',
    replaces:
      'Potentially a separate Java installation step for the person receiving your application.',
    notReplaces:
      'GraalVM native compilation. Bundling a JVM is a different approach with different size and startup trade-offs.',
    audience:
      'JVM developers distributing applications to people who should not have to configure Java.',
    platforms:
      'Windows / macOS / Linux tooling is documented; target combinations need testing.',
    licence: 'MIT',
    version: 'v0.2.0',
    repo: 'avelino/jbundle',
    catch:
      'Self-contained does not mean runtime-free. Size, runtime updates and target-platform compatibility still need attention.',
    paragraphs: [
      'Distribution is part of the product. If the first experience of an application is diagnosing a missing runtime, the developer has handed some of the packaging work to the user. Bundling can remove that burden.',
      'The important comparison is with your current delivery process. We would measure the resulting file, time a cold launch and try it on a clean machine. There is no need to claim that one packaging strategy wins every workload for this one to be useful.',
    ],
    nextTest:
      'Package a small application and run it on a clean machine without Java; check launch behaviour and record the bundled runtime version.',
    status: 'SCOUTED',
  },
];
// The catalogue retains every existing canonical URL; section is editorial provenance.
export const readerWorkbench = reviews.filter((review) => review.section === 'reader-workbench');
export const softwareFinds = reviews.filter((review) => review.section !== 'reader-workbench');
export const checkedDate = '5 September 2026';
