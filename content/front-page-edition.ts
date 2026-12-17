import { articles } from './articles-all';
import { reviews } from './reviews';

// These are editorial selections from published articles, not new publications.
// Keep illustrated covers separate from the green plates and the fixed profile.
const coverSlugs = [
  'five-machines-one-tune',
  'the-machine-that-watches-the-sea',
  'folding-a-line-into-a-world',
  'when-the-first-letter-changes',
];

const plates = [
  ['the-smaller-square-that-wasnt', 'Memory architecture feature summary', 'Read the feature', ['4F² / 6F²', 'AREA IS NOT THE WHOLE CELL', 'CAPACITOR PITCH', 'COMPLEXITY / COST / YIELD']],
  ['judy-malloy-and-the-novel-with-no-front-door', 'Judy Malloy profile summary', 'Read the profile', ['UNCLE ROGER', 'STORY AS RETRIEVAL SYSTEM', 'KEYWORDS / DATABASE / READER', 'SOFTWARE AS AUTHORSHIP']],
  ['when-the-tool-becomes-the-teacher', 'Tool design feature summary', 'Read how tools can teach agents', ['USE THREADMOTH', 'PREVIEW → MUTATE → VERIFY', 'TOOLS CAN EXPLAIN', 'AGENT CHOOSES']],
  ['the-anvil-ai-native-computer', 'The Anvil feature summary', 'Enter the one-kilobyte universe', ['1,024 BYTES', 'NO SHELL · NO FOLKLORE', 'PROPOSE → VERIFY → COMMIT', 'BRING BATS']],
  ['when-ai-work-needs-a-place-to-live', 'Resolve coordination feature summary', 'Read how Resolve keeps commitments', ['HUMAN / AI INTENT', 'RESOLVE / COMMITMENT', 'TETHERS / AUTHORITY', 'LANTERN / EVIDENCE']],
  ['please-stop-making-ai-sound-so-uncool', 'AI vocabulary column summary', 'Read the linguistic autopsy', ['VIBE CODING', 'AGENTIC WORKFORCE', 'DIGITAL COLLEAGUE', 'SLOP SURVIVES']],
  ['the-prize-is-the-cheapest-part-of-a-hackathon', 'Hackathon rights feature summary', 'Read the investigation', ['THE LOSING PILE', 'AI MAKES IT SEARCHABLE', 'OWNERSHIP ≠ NARROW LICENCE', 'THE FIX: UNBUNDLE THE RIGHTS']],
  ['the-thinking-surface', 'The Thinking Surface essay summary', 'Read the manifesto', ['THE THINKING SURFACE', 'INTENT > BLACK BOX', 'HUMAN JUDGEMENT STAYS VISIBLE', 'AI INSIDE THE HUMAN’S LOOP']],
  ['the-bat-needs-a-collar', 'AI testing authority essay summary', 'Read the essay', ['CAPABILITY ≠ PERMISSION', 'AUTHORITY RIDES WITH THE RUN', 'TETHERS DECIDES', 'EVIDENCE PRESERVES THE BOUNDS']],
  ['free-as-in-labour', 'Open source economics essay summary', 'Read the essay', ['OPEN SOURCE / ECONOMICS', 'A LICENCE IS NOT A LIVELIHOOD', 'WHO PAYS THE MAINTAINERS?', 'FREE TO USE / COSTLY TO MAKE']],
  ['the-program-has-two-faces', 'The Program Has Two Faces feature summary', 'Read the feature', ['SOURCE / EXECUTION', 'THE PROGRAM HAS TWO FACES', 'WHAT WE WRITE', 'WHAT THE MACHINE DOES']],
  ['susan-graham-and-the-tools-that-look-back', 'Susan Graham profile summary', 'Read the profile', ['SUSAN GRAHAM', 'TOOLS THAT LOOK BACK', 'PROGRAMS IN MOTION', 'OBSERVATION / UNDERSTANDING']],
  ['the-agent-needs-a-room-with-a-lock', 'Agent boundaries feature summary', 'Read the feature', ['AGENT / ENVIRONMENT', 'A ROOM WITH A LOCK', 'CAPABILITIES / BOUNDARIES', 'ACCESS IS NOT AUTHORITY']],
  ['cynthia-solomon-and-the-computer-that-wasnt-the-lesson', 'Cynthia Solomon profile summary', 'Read the profile', ['CYNTHIA SOLOMON / LOGO', 'THE COMPUTER ISN’T THE LESSON', 'TURTLE / EXPLORATION', 'LEARN BY MAKING']],
] as const;

// Small, varied shelves. A build shows one whole shelf, not a per-visit shuffle.
const findShelves = [
  [['rysuppitch', 'tape'], ['locseek', 'magnifier'], ['openshelf', 'folder']],
  [['sprang-designer', 'tape'], ['ifmapper', 'branch'], ['ossuary', 'folder']],
  [['moodmello', 'folder'], ['lo-rain', 'cursor'], ['waveflow', 'tape']],
] as const;

// Curated evidence plates for the separate Field Notebook slot.
// Staggered against the three Software Finds shelves so nothing appears twice.
const notebookNotes = [
  ['sprang-designer', 'THREADS THAT CROSS', 'Instructions inspected', 'No sample woven', 'Read the preview'],
  ['iannix', 'A SCORE WITH PATHS', 'Documentation checked', 'No score run', 'Read the preview'],
  ['rysuppitch', 'ONE FLAT NOTE', 'Free browser editor tried', 'Export audio not verified', 'Read the hands-on note'],
  ['moodmello', 'A PRIVATE PHOTO JOURNAL', 'Desktop session and export', 'Mobile not tested', 'Read the review'],
  ['termai', 'BUILD BLOCKED', 'Windows / before first launch', 'No credentials · no runtime', 'Read the build-blocked note'],
  ['ifmapper', 'ROOMS MADE OF WORDS', 'Project manual inspected', 'No install or export test', 'Read the preview'],
] as const;

// Weekly selections, independent of the daily cover and notebook.
const archivePicks = [
  { kind: 'articles', slug: 'judy-malloy-and-the-novel-with-no-front-door', plate: ['THE NOVEL AS DATABASE', 'Uncle Roger', 'KEYWORDS → FRAGMENTS → STORY', 'FROM THE ARCHIVE / SOFTWARE & LITERATURE'] },
  { kind: 'articles', slug: 'joe-armstrong-the-man-who-put-failure-to-work', plate: ['PROGRAMMING FOR FAILURE', 'Let it crash', 'ISOLATION → RESTART → RECOVERY', 'FROM THE ARCHIVE / PEOPLE & SYSTEMS'] },
  { kind: 'reviews', slug: 'spaghetti', plate: ['THE MEMORY PROBLEM', 'find_it_', '988 OF 1,007 SEGMENTS SEARCHABLE IN OUR TEST', 'FROM THE ARCHIVE / HANDS-ON REVIEW'] },
  { kind: 'articles', slug: 'cynthia-solomon-and-the-computer-that-wasnt-the-lesson', plate: ['THE COMPUTER AS A MATERIAL', 'Logo', 'TURTLE → EXPERIMENT → UNDERSTANDING', 'FROM THE ARCHIVE / PEOPLE & COMPUTING'] },
] as const;

function archiveForDay(day: number) {
  const pick = archivePicks[wrap(Math.floor(day / 7), archivePicks.length)];
  const href = `/${pick.kind}/${pick.slug}/`;
  if (pick.kind === 'articles') {
    const article = published(pick.slug);
    return { ...pick, href, title: article.title, summary: article.summary, label: article.kicker, action: 'Read the article' };
  }
  const review = reviews.find((entry) => entry.slug === pick.slug);
  if (!review?.evidenceStatus) throw new Error(`Missing published archive review or evidence label: ${pick.slug}`);
  return { ...pick, href, title: review.headline, summary: review.summary, label: review.evidenceStatus, action: 'Read the hands-on review' };
}

const dayMs = 86_400_000;
const firstEdition = Date.UTC(2026, 11, 11);
const count = 9;
const wrap = (n: number, size: number) => ((n % size) + size) % size;

function published(slug: string) {
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) throw new Error(`Missing published front-page article: ${slug}`);
  return article;
}

export function frontPageEdition(now = new Date()) {
  // The Pages build sets the edition. No timers, visitor tracking or browser shuffle.
  const day = Math.floor((now.getTime() - firstEdition) / dayMs);
  const cover = published(coverSlugs[wrap(day, coverSlugs.length)]);
  if (!cover.heroImage) throw new Error(`Missing artwork for cover: ${cover.slug}`);
  const archive = archiveForDay(day);
  const availablePlates = plates.filter(([slug]) => slug !== archive.slug);
  const start = wrap(day * 3, availablePlates.length);
  const cards = Array.from({ length: count }, (_, i) => {
    const [slug, label, action, plate] = availablePlates[(start + i) % availablePlates.length];
    return { article: published(slug), label, action, plate };
  });
  const findShelf = findShelves[wrap(day, findShelves.length)];
  const [slug, plate, checked, limit, action] = notebookNotes[wrap(day, notebookNotes.length)];
  const review = reviews.find((entry) => entry.slug === slug);
  if (!review?.evidenceStatus) throw new Error(`Missing published Field Notebook find or evidence label: ${slug}`);
  return { cover, cards, findShelf, archive, notebook: { review, plate, checked, limit, action } };
}
