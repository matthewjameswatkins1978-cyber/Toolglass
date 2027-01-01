import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';
import { readReviews } from './broadcast/content.mjs';

// Load the same typed catalogue the site uses; do not rely only on a text scan.
const require = createRequire(import.meta.url);
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpile(fs.readFileSync(filename, 'utf8'), {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  }), filename);
};
const { reviews, readerWorkbench, softwareFinds } = require('../content/reviews.ts');
const { articles } = require('../content/articles-all.ts');
const { frontPageEdition } = require('../content/front-page-edition.ts');
const root = path.resolve('dist/pages');
const seen = new Set();
function assert(ok, message) {
  if (!ok) throw new Error(message);
}
function route(kind, record) {
  const { slug } = record;
  assert(typeof slug === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug), 'Invalid slug: ' + slug);
  const key = kind + '/' + slug;
  assert(!seen.has(key), 'Duplicate route: ' + key);
  seen.add(key);
  assert(fs.existsSync(path.join(root, key, 'index.html')), 'Missing exported route: ' + key);
}
for (const review of reviews) {
  route('reviews', review);
  assert(review.name && review.headline && review.summary && review.status, 'Incomplete review: ' + review.slug);
}
for (const article of articles) route('articles', article);
for (const index of ['index.html', 'reviews/index.html', 'readers-workbench/index.html', 'articles/index.html', 'simon/index.html', 'sitemap.xml', 'feed.xml', 'atom.xml']) {
  assert(fs.existsSync(path.join(root, index)), 'Missing publication artifact: ' + index);
}
const submitPage = fs.readFileSync(path.join(root, 'submit/index.html'), 'utf8');
assert(submitPage.includes('id="anti-waffle-prompt"') && submitPage.includes('The Toolglass Anti-Waffle Prompt') && submitPage.includes('make me read the bloody thing before I send it.'), 'Missing contributor Anti-Waffle Prompt');
const anvilSlug = 'the-anvil-ai-native-computer';
const anvilArt = '/art/anvil-1024/artwork.svg';
const anvilPage = fs.readFileSync(path.join(root, 'articles', anvilSlug, 'index.html'), 'utf8');
const homePage = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
assert(fs.existsSync(path.join(root, anvilArt.slice(1))), 'Missing Anvil illustration asset');
assert(anvilPage.includes(anvilArt), 'Anvil illustration absent from article');
if (homePage.includes('/articles/' + anvilSlug)) {
  assert(homePage.includes(anvilArt), 'Anvil front-page selection lost its illustration');
}
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
const simonPage = fs.readFileSync(path.join(root, 'simon/index.html'), 'utf8');
assert(sitemap.includes('https://toolglass.co.uk/simon/'), 'Missing SIMON sitemap entry');
assert(simonPage.includes('The Interference Press'), 'Missing SIMON plate on exported page');
for (const name of ['poster.svg', 'plate.cartridge.json', 'plate.exhibit.json', 'source.simon']) {
  assert(fs.existsSync(path.join(root, 'greyhound/exhibits/interference-press', name)), 'Missing exported SIMON plate asset: ' + name);
  assert(simonPage.includes('/greyhound/exhibits/interference-press/' + name), 'Missing SIMON plate link: ' + name);
}
const rss = fs.readFileSync(path.join(root, 'feed.xml'), 'utf8');
const atom = fs.readFileSync(path.join(root, 'atom.xml'), 'utf8');
const discovery = readReviews();
for (const item of discovery) {
  const url = 'https://toolglass.co.uk/reviews/' + item.slug + '/';
  assert(sitemap.includes(url), 'Missing sitemap entry: ' + url);
  if (item.evidenceStatus !== 'SCOUTED') {
    assert(rss.includes(url) && atom.includes(url), 'Missing feed entry: ' + url);
  }
}
console.log('Editorial preflight: ' + seen.size + ' unique article/review routes; discovery metadata checked for ' + discovery.length + ' records.');

const notebookCycle = new Set();
let previousNotebook;
for (let offset = 0; offset < 60; offset++) {
  const date = new Date(Date.UTC(2026, 11, 9 + offset, 6, 17));
  const { notebook, findShelf } = frontPageEdition(date);
  const slug = notebook.review.slug;
  assert(slug !== previousNotebook, 'Field Notebook repeated on consecutive days: ' + slug);
  assert(!findShelf.some(([find]) => find === slug), 'Field Notebook duplicated the Software Finds shelf: ' + slug);
  assert(fs.existsSync(path.join(root, 'reviews', slug, 'index.html')), 'Missing exported notebook review: ' + slug);
  assert(notebook.review.evidenceStatus && notebook.checked && notebook.limit, 'Missing notebook evidence: ' + slug);
  notebookCycle.add(slug);
  previousNotebook = slug;
}
assert(notebookCycle.size === 6 && notebookCycle.has('termai'), 'Field Notebook did not retain all six finds');
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const findIndex = fs.readFileSync(path.join(root, 'reviews/index.html'), 'utf8');
const readerIndex = fs.readFileSync(path.join(root, 'readers-workbench/index.html'), 'utf8');
assert(readerWorkbench.length + softwareFinds.length === reviews.length, 'Review catalogue partition is incomplete');
assert(sitemap.includes('https://toolglass.co.uk/readers-workbench/'), 'Missing workbench sitemap entry');
for (const item of reviews) {
  const link = new RegExp('href="[^"]*/reviews/' + item.slug + '/?"');
  const fromReader = item.section === 'reader-workbench';
  assert(link.test(fromReader ? readerIndex : findIndex), 'Missing section link: ' + item.slug);
  assert(!link.test(fromReader ? findIndex : readerIndex), 'Duplicate section link: ' + item.slug);
  const detail = fs.readFileSync(path.join(root, 'reviews', item.slug, 'index.html'), 'utf8');
  assert(detail.includes(fromReader ? 'Back to <!-- -->The Readers’ Workbench' : 'Back to <!-- -->Software Finds') || detail.includes(fromReader ? 'Back to The Readers’ Workbench' : 'Back to Software Finds'), 'Wrong detail return link: ' + item.slug);
}
for (let offset = 0; offset < 60; offset++) {
  const edition = frontPageEdition(new Date(Date.UTC(2026, 11, 9 + offset)));
  const slugs = [...edition.findShelf.map(([slug]) => slug), edition.notebook.review.slug, edition.overlooked.slug, edition.archive.slug];
  assert(!readerWorkbench.some(({ slug }) => slugs.includes(slug)), 'Reader submission in independent rotation');
}
console.log('Readers’ Workbench: section links, canonical routes and 60 days of independent rotation checked.');
const block = home.match(/<section[^>]+aria-labelledby="field-notebook-title"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(block && notebookCycle.has(block.match(/href="[^"]*\/reviews\/([^/"?]+)\/?"/)?.[1]), 'Missing rendered Field Notebook card/link');
console.log('Field Notebook: 60 daily editions checked; all six finds present with no adjacent repeats or shelf duplicates.');

const weeklyArchive = [];
for (let week = -1; week < 8; week++) {
  const first = new Date(Date.UTC(2026, 11, 11 + week * 7, 6, 17));
  const { archive } = frontPageEdition(first);
  assert(archive.slug !== weeklyArchive.at(-1), 'Archive repeated from one week to the next: ' + archive.slug);
  assert(seen.has(archive.kind + '/' + archive.slug), 'Missing published archive feature: ' + archive.slug);
  weeklyArchive.push(archive.slug);
  for (let day = 0; day < 7; day++) {
    const edition = frontPageEdition(new Date(first.getTime() + 86_400_000 * day));
    assert(edition.archive.slug === archive.slug, 'Archive moved before next week');
    assert(edition.cards.every(({ article }) => article.slug !== archive.slug), 'Archive repeated in the green cards: ' + archive.slug);
  }
}
assert(new Set(weeklyArchive).size === 4 && weeklyArchive.includes('spaghetti'), 'Archive did not retain all four selections');
const archiveStart = home.indexOf('id="from-the-archive"');
assert(home.indexOf('id="everybody-loves-resolve"') >= 0 && home.indexOf('id="everybody-loves-resolve"') < archiveStart, 'The comic no longer leads into the Archive');
const radar = home.match(/<section[^>]*aria-labelledby="radar-pulse-heading"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(radar?.includes('/radar/gpty') && radar.includes('/radar/sova') && radar.includes('/radar/archprint') && radar.includes('/radar/pad-local') && radar.includes('archive selections'), 'Radar is missing its index or archive link');
assert(home.includes('sliderulemuseum.com/VirtualSR/Curta_Simulator.shtml') && home.includes('id="oddware"') && home.includes('A calculator with a crank.'), 'Missing published Oddware feature');
assert(!home.includes('ADVERTISEMENT / EXAMPLE SPACE'), 'Unwanted sample ad is still present');
console.log('Archive: all four selections held a full week, with no green-card duplicates; rendered homepage slots checked.');

const { pressCounter, selectFrontPageArticles } = require('../content/front-page-edition.ts');
const freshDay = new Date('2026-12-19T12:00:00Z');
const sample = [
  { slug: 'archive', publishedDate: '19 December 2026', heroImage: {} },
  { slug: 'no-cover-art', publishedDate: '19 December 2026' },
  { slug: 'cover', publishedDate: '19 December 2026', heroImage: {} },
  { slug: 'tomorrow', publishedDate: '20 December 2026', heroImage: {} },
  { slug: 'expired', publishedDate: '12 December 2026' },
  { slug: 'extended', publishedDate: '10 December 2026' },
  { slug: 'body-old', publishedDate: '15 December 2026' },
  { slug: 'body-new', publishedDate: '18 December 2026' },
  { slug: 'small', publishedDate: '19 December 2026' },
];
const choices = {
  archive: { tier: 'A', cover: true },
  'no-cover-art': { tier: 'A', cover: true },
  cover: { tier: 'A', cover: true },
  tomorrow: { tier: 'A', cover: true },
  expired: { tier: 'A' },
  extended: { tier: 'A', through: '2026-12-19' },
  small: { tier: 'C' },
  missing: { tier: 'A' },
};
const selected = selectFrontPageArticles(freshDay, sample, choices, 'archive');
assert(selected.cover?.slug === 'cover', 'Cover requires art and cannot be future or duplicate the Archive');
assert(selected.leads.map(({ slug }) => slug).join(',') === 'no-cover-art,cover,extended',
  'A picks must respect publication date, editorial order, and dated extensions');
assert(selected.body.map(({ slug }) => slug).join(',') === 'body-new,body-old',
  'New default B articles should lead the body; C stays out');
assert(!selectFrontPageArticles(new Date('2026-12-20T12:00:00Z'), sample, choices, 'archive')
  .leads.some(({ slug }) => slug === 'extended'), 'A extension did not expire');
const paperbackEdition = frontPageEdition(freshDay);
assert(paperbackEdition.cover.slug === 'the-book-didnt-move', 'New hand-picked feature did not get the cover');
assert(frontPageEdition(new Date('2026-12-20T12:00:00Z')).cover.slug === 'ai-and-the-industrialisation-of-conflicting-interests', '20 December cover feature was not selected');
assert(paperbackEdition.cards[0]?.label === 'Publication details', 'Recent B story did not reach the main body');
for (let day = 0; day < 30; day++) {
  const edition = frontPageEdition(new Date(Date.UTC(2026, 11, 15 + day)));
  assert(edition.top.length === 2, 'The top desk slots were not filled');
  const slugs = [edition.cover.slug, edition.archive.slug, ...edition.top.map(({ article }) => article.slug)];
  assert(new Set(slugs).size === slugs.length, 'The cover, top slots or archive repeat a pick');
  assert(edition.cards.every(({ article }) => !slugs.includes(article.slug)), 'A green card repeats a promoted pick');
  assert(new Set(edition.cards.map(({ article }) => article.slug)).size === edition.cards.length, 'Main editorial body contains a duplicate');
}
for (let day = 1; day <= 7; day++) {
  const edition = frontPageEdition(new Date(Date.UTC(2027, 0, day, 23, 59)));
  assert(edition.top[1]?.article.slug === anvilSlug, 'Anvil must be the third principal feature during the editorial override');
  assert(edition.top[1].article.heroImage?.src === anvilArt, 'Anvil lead lost its original SIMON plate');
  assert(edition.cards.every(({ article }) => article.slug !== anvilSlug), 'Promoted Anvil repeated in the lower cards');
}
assert(frontPageEdition(new Date('2027-01-08T00:00:00Z')).top[1]?.article.slug !== anvilSlug, 'Third lead override did not expire');
const topOnPage = [...home.matchAll(/data-front-pick="(recent|editors)"/g)];
assert(topOnPage.length === 2 && topOnPage[1].index < home.indexOf('Software Finds <'), 'Both desk slots must render above Software Finds');
if (new Date().toISOString().slice(0, 10) >= '2027-01-01' && new Date().toISOString().slice(0, 10) <= '2027-01-07') {
  const thirdSection = home.match(/<section[^>]*aria-labelledby="front-feature-the-anvil-ai-native-computer"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert(thirdSection?.includes(anvilArt) && home.indexOf(thirdSection) === home.lastIndexOf(thirdSection), 'Promoted Anvil missing or duplicated on the exported home');
  assert(home.indexOf(thirdSection) < home.indexOf('Software Finds <'), 'Anvil is below the principal features');
  assert(topOnPage[1].index >= home.indexOf(thirdSection) && topOnPage[1].index < home.indexOf(thirdSection) + thirdSection.length, 'Anvil is not the third principal feature');
}
console.log('Front-page desk: editorial cover, dated extensions, recent body and rotating fallbacks checked.');

const pressFixture = pressCounter(new Date('2026-12-17T06:17:00Z'), [
  { slug: 'older', publishedDate: '12 October 2026' },
  { slug: 'newer', publishedDate: '16 December 2026' },
], [{ status: 'TESTED' }, { status: 'SCOUTED' }, { status: 'INSPECTED' }]);
assert(pressFixture.articleCount === 2 && pressFixture.findCount === 3 && pressFixture.handsOn === 1, 'Press Counter included the wrong hands-on finds');
assert(pressFixture.latest.slug === 'newer' && pressFixture.placedLabel === '17 Dec', 'Press Counter confused the latest article and page date');
const emptyPress = pressCounter(new Date('2026-12-17T06:17:00Z'), [], []);
assert(emptyPress.handsOnPercent === 0 && emptyPress.latest === null, 'Empty Press Counter did not handle missing data');
assert(home.match(/id="press-article-count"[^>]*>\s*<strong>([0-9]+)<\/strong>/)?.[1] === String(articles.length), 'Rendered Press Counter article total is stale');
const renderedFinds = home.match(/id="press-find-count"[^>]*>\s*<strong>([0-9]+)<\/strong>\s+of\s+<strong>([0-9]+)<\/strong>/);
assert(renderedFinds?.[1] === String(softwareFinds.filter(({ status }) => status === 'TESTED').length) && renderedFinds[2] === String(softwareFinds.length), 'Rendered Press Counter find totals are stale');
console.log('Press Counter: build totals agree with both catalogues; date and evidence boundaries checked.');

const overlookedSeen = new Set();
let previousOverlooked;
for (let week = 0; week < 10; week++) {
  const friday = new Date(Date.UTC(2026, 11, 18 + week * 7, 6, 17));
  const { overlooked } = frontPageEdition(friday);
  assert(overlooked.slug !== previousOverlooked, 'The Overlooked repeated a weekly pick');
  assert(seen.has('reviews/' + overlooked.slug), 'Missing exported Overlooked review: ' + overlooked.slug);
  assert(overlooked.href === '/reviews/' + overlooked.slug + '/', 'Wrong Overlooked review URL');
  overlookedSeen.add(overlooked.slug);
  previousOverlooked = overlooked.slug;
  for (let day = 0; day < 7; day++) {
    const edition = frontPageEdition(new Date(friday.getTime() + day * 86_400_000));
    const shelf = [edition.notebook.review.slug, ...edition.findShelf.map(([slug]) => slug)];
    assert(edition.overlooked.slug === overlooked.slug, 'The Overlooked changed before Friday');
    assert(!shelf.includes(overlooked.slug) && edition.archive.slug !== overlooked.slug, 'Duplicate Overlooked front-page pick');
  }
}
assert(overlookedSeen.size === 5, 'The Overlooked did not rotate through all five picks');
const overlookedBlock = home.match(/id="overlooked"[\s\S]*?<\/div>/)?.[0];
const overlookedHref = overlookedBlock?.match(/href="[^"]*\/reviews\/([^/"]+)\/?"/)?.[1];
assert(overlookedHref && overlookedSeen.has(overlookedHref), 'Missing rendered Overlooked link');
console.log('The Overlooked: checked ten weekly editions, five distinct picks and the exported link.');
