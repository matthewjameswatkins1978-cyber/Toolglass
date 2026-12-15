import { articles } from './articles-all';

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
  const start = wrap(day * 3, plates.length);
  const cards = Array.from({ length: count }, (_, i) => {
    const [slug, label, action, plate] = plates[(start + i) % plates.length];
    return { article: published(slug), label, action, plate };
  });
  return { cover, cards, findShelf: findShelves[wrap(day, findShelves.length)] };
}
