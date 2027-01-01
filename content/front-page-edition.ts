import { articles } from './articles-all';
import { reviews, softwareFinds } from './reviews';

// These are editorial selections from published articles, not new publications.
// Keep illustrated covers separate from the green plates.
const coverSlugs = [
  'five-machines-one-tune',
  'the-machine-that-watches-the-sea',
  'folding-a-line-into-a-world',
  'when-the-first-letter-changes',
];

// Internal placement, not public grades. Unlisted articles are B; small formats
// already have their own shelves. A picks tie-break in the order written here.
type Placement = { tier: 'A'; cover?: boolean; through?: string } | { tier: 'C' };
const placement: Readonly<Record<string, Placement>> = {
  'the-extra-byte-hiding-in-cafe': { tier: 'C' },
  'when-the-playground-becomes-the-workplace': { tier: 'A', cover: true },
  'nobodys-keeping-time': { tier: 'A', cover: true },
  'the-ghost-in-the-drum-machine': { tier: 'A', cover: true },
  'i-conscientious-objector': { tier: 'A', cover: true },
  'ai-and-the-industrialisation-of-conflicting-interests': { tier: 'A', cover: true },
  'the-book-didnt-move': { tier: 'A', cover: true },
  'the-right-to-use-the-thing-you-just-bought': { tier: 'A' },
  'when-ceefax-spoke-welsh': { tier: 'A' },
  'syntax-for-another-species': { tier: 'A' },
};

export function selectFrontPageArticles<T extends { slug: string; publishedDate: string; heroImage?: unknown }>(
  now: Date,
  catalogue: readonly T[],
  choices: Readonly<Record<string, Placement>>,
  archiveSlug: string,
) {
  const today = Math.floor(now.getTime() / dayMs) * dayMs;
  const choiceOrder = new Map(Object.keys(choices).map((slug, i) => [slug, i]));
  const byRecent = catalogue.filter(({ slug }) => slug !== archiveSlug)
    .map((article) => ({
      article, publishedOn: Date.parse(article.publishedDate + ' 00:00:00 GMT'),
      choice: Object.hasOwn(choices, article.slug) ? choices[article.slug] : undefined,
    }))
    .filter(({ publishedOn }) => publishedOn <= today)
    .sort((a, b) => b.publishedOn - a.publishedOn ||
      (choiceOrder.get(a.article.slug) ?? Number.MAX_SAFE_INTEGER) - (choiceOrder.get(b.article.slug) ?? Number.MAX_SAFE_INTEGER));
  const isFresh = (publishedOn: number) => publishedOn > today - 7 * dayMs;
  const a = byRecent.filter(({ publishedOn, choice }) => choice?.tier === 'A' &&
    (isFresh(publishedOn) || (choice.through && Date.parse(choice.through + 'T00:00:00Z') >= today)));
  const b = byRecent.filter(({ publishedOn, choice }) => !choice && isFresh(publishedOn));
  return {
    cover: a.find(({ article, choice }) => choice?.tier === 'A' && choice.cover && article.heroImage)?.article,
    leads: a.map(({ article }) => article),
    body: b.map(({ article }) => article),
  };
}

// Direct desk instruction for the third of the three principal stories.
// Dates are inclusive UTC edition days; ordinary selection resumes next week.
const thirdLeadOverride = {
  slug: 'the-anvil-ai-native-computer',
  from: '2027-01-01',
  through: '2027-01-07',
} as const;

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
  [['pdfimages', 'magnifier'], ['difftastic', 'branch'], ['pdfposter', 'floppy']],
  [['sprang-designer', 'tape'], ['ifmapper', 'branch'], ['ossuary', 'folder']],
  [['sonic-visualiser', 'tape'], ['kurvengefahr', 'cursor'], ['waveflow', 'tape']],
] as const;

// Curated evidence plates for the separate Field Notebook slot.
// Staggered against the three Software Finds shelves so nothing appears twice.
const notebookNotes = [
  ['sprang-designer', 'THREADS THAT CROSS', 'Instructions inspected', 'No sample woven', 'Read the preview'],
  ['iannix', 'A SCORE WITH PATHS', 'Documentation checked', 'No score run', 'Read the preview'],
  ['pdfposter', 'FOUR SHEETS, ONE DRAWING', 'Digital PDF test', 'No physical print', 'Read the hands-on note'],
  ['kurvengefahr', 'A ROUTE FOR THE PEN', 'Digital toolpath and export', 'No physical plot', 'Read the hands-on note'],
  ['termai', 'BUILD BLOCKED', 'Windows / before first launch', 'No credentials · no runtime', 'Read the build-blocked note'],
  ['ifmapper', 'ROOMS MADE OF WORDS', 'Project manual inspected', 'No install or export test', 'Read the preview'],
] as const;

// Weekly selections, independent of the daily cover and notebook.
const archivePicks = [
  { kind: 'articles', slug: 'judy-malloy-and-the-novel-with-no-front-door' },
  { kind: 'articles', slug: 'joe-armstrong-the-man-who-put-failure-to-work' },
  { kind: 'reviews', slug: 'spaghetti' },
  { kind: 'articles', slug: 'cynthia-solomon-and-the-computer-that-wasnt-the-lesson' },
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

// One overlooked find per Friday edition. These are published pages, not new reviews.
const overlookedSlugs = ['vectorcraft', 'outl', 'tracelet', 'jbundle', 'mcp'] as const;

function overlookedForDay(day: number) {
  // First refreshed edition starts Friday 18 December 2026; use the same UTC build day as Archive.
  const slug = overlookedSlugs[wrap(Math.floor((day - 7) / 7), overlookedSlugs.length)];
  const review = reviews.find((entry) => entry.slug === slug);
  if (!review) throw new Error(`Missing published Overlooked find: ${slug}`);
  return { slug, href: `/reviews/${slug}/`, name: review.name, headline: review.headline };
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

export function pressCounter(
  now: Date,
  catalogue: readonly Pick<(typeof articles)[number], 'slug' | 'publishedDate'>[] = articles,
  finds: readonly Pick<(typeof reviews)[number], 'status'>[] = softwareFinds,
) {
  const latest = catalogue.reduce<{ slug: string; time: number; date: string } | null>((newest, article) => {
    const time = Date.parse(article.publishedDate + ' 00:00:00 GMT');
    if (!Number.isFinite(time)) throw new Error(`Invalid Press Counter date for ${article.slug}`);
    return !newest || time > newest.time ? { slug: article.slug, date: article.publishedDate, time } : newest;
  }, null);
  const handsOn = finds.filter(({ status }) => status === 'TESTED').length;
  const placed = now.toISOString();
  return {
    articleCount: catalogue.length,
    findCount: finds.length,
    handsOn,
    handsOnPercent: finds.length ? (handsOn / finds.length) * 100 : 0,
    latest,
    placed,
    placedLabel: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(now),
  };
}

export function frontPageEdition(now = new Date()) {
  // The Pages build sets the edition. No timers, visitor tracking or browser shuffle.
  const day = Math.floor((now.getTime() - firstEdition) / dayMs);
  const archive = archiveForDay(day);
  const overlooked = overlookedForDay(day);
  const selected = selectFrontPageArticles(now, articles, placement, archive.slug);
  const cover = selected.cover ?? published(coverSlugs[wrap(day, coverSlugs.length)]);
  if (!cover.heroImage) throw new Error(`Missing artwork for cover: ${cover.slug}`);
  const excluded = new Set([cover.slug, archive.slug]);
  const date = now.toISOString().slice(0, 10);
  const thirdLead = date >= thirdLeadOverride.from && date <= thirdLeadOverride.through &&
    !excluded.has(thirdLeadOverride.slug) ? published(thirdLeadOverride.slug) : undefined;
  if (thirdLead) excluded.add(thirdLead.slug);
  const ordinaryLeadCount = thirdLead ? 1 : 2;
  const recent = selected.leads.filter(({ slug }) => !excluded.has(slug)).slice(0, ordinaryLeadCount);
  recent.forEach(({ slug }) => excluded.add(slug));

  // Put up to three recent B pieces first in the body; don't consume them as
  // standby leads. Preserve the old plates and rotation for the rest.
  const body = selected.body.filter(({ slug }) => !excluded.has(slug)).slice(0, 3);
  const bodySlugs = new Set(body.map(({ slug }) => slug));
  const standby = plates.filter(([slug]) => !excluded.has(slug) && !bodySlugs.has(slug) && placement[slug]?.tier !== 'C');
  const top = [
    ...recent.map((article) => ({ article, fresh: true })),
    ...Array.from({ length: ordinaryLeadCount - recent.length }, (_, i) => ({
      article: published(standby[wrap(day * 2 + i, standby.length)][0]),
      fresh: false,
    })),
  ];
  if (thirdLead) top.push({ article: thirdLead, fresh: false });
  top.forEach(({ article }) => excluded.add(article.slug));
  // Keep the rotating shelf's original start even when today's third lead
  // is promoted out of it; only its now-duplicate card needs replacing.
  const rotationPlates = plates.filter(([slug]) => (!excluded.has(slug) || slug === thirdLead?.slug) && !bodySlugs.has(slug) && placement[slug]?.tier !== 'C');
  const start = wrap(day * 3, rotationPlates.length);
  const availablePlates = Array.from({ length: rotationPlates.length }, (_, i) =>
    rotationPlates[(start + i) % rotationPlates.length]).filter(([slug]) => !excluded.has(slug));
  const cards = [
    ...body.map((article) => ({
      article, label: 'Publication details', action: 'Read the piece',
      plate: ['NEW ON TOOLGLASS', article.kicker, article.publishedDate, article.readingTime],
    })),
    ...Array.from({ length: Math.min(count - body.length, availablePlates.length) }, (_, i) => {
      const [slug, label, action, plate] = availablePlates[i];
      return { article: published(slug), label, action, plate };
    }),
  ];
  const findShelf = findShelves[wrap(day, findShelves.length)];
  const [slug, plate, checked, limit, action] = notebookNotes[wrap(day, notebookNotes.length)];
  const review = reviews.find((entry) => entry.slug === slug);
  if (!review?.evidenceStatus) throw new Error(`Missing published Field Notebook find or evidence label: ${slug}`);
  return { cover, top, cards, findShelf, archive, overlooked, press: pressCounter(now), notebook: { review, plate, checked, limit, action } };
}
