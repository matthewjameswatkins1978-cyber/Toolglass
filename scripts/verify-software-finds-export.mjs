// Run after npm run build && npm run prepare:pages.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { readSoftwareFindCatalogue } from './software-finds-content.mjs';
import { readReviews, SITE_URL, canonicalUrl, escapeXml } from './broadcast/content.mjs';

import { reviewEntrySlugs } from './software-finds-discovery.mjs';

const root = path.resolve('dist/pages');
const { reviews, browseOnlySlugs, newSlugs } = readSoftwareFindCatalogue();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const reviewIndex = read('reviews/index.html');
const sitemap = read('sitemap.xml');
const rss = read('feed.xml');
const atom = read('atom.xml');

assert.deepEqual(
  fs.readdirSync(path.join(root, 'reviews'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory()).map(({ name }) => name).sort(),
  reviews.map(({ slug }) => slug).sort(),
  'exported review routes match the catalogue exactly',
);
for (const { slug } of reviews) {
  const page = read('reviews/' + slug + '/index.html');
  const canonical = canonicalUrl(slug);
  assert.ok(page.includes('rel="canonical" href="' + canonical + '"'), 'Missing canonical: ' + slug);
  assert.ok(reviewIndex.includes('/reviews/' + slug + '/"'), 'Missing index link: ' + slug);
}

const broadcast = readReviews();
const discoveries = reviews.filter(({ slug }) => !browseOnlySlugs.has(slug));
assert.deepEqual(broadcast.map(({ slug }) => slug), discoveries.map(({ slug }) => slug));
const prefix = escapeXml(SITE_URL + '/reviews/');
const withSlash = (slugs) => slugs.map((slug) => slug + '/').sort();
assert.deepEqual(reviewEntrySlugs(sitemap, prefix, 'url', 'loc'),
  withSlash(discoveries.map(({ slug }) => slug)), 'sitemap catalogue parity');
const feedSlugs = broadcast.filter(({ evidenceStatus }) => evidenceStatus !== 'SCOUTED').map(({ slug }) => slug);
assert.deepEqual(reviewEntrySlugs(rss, prefix, 'item', 'guid'), withSlash(feedSlugs), 'RSS catalogue parity');
assert.deepEqual(reviewEntrySlugs(atom, prefix, 'entry', 'id'), withSlash(feedSlugs), 'Atom catalogue parity');

for (const review of reviews.filter(({ slug }) => newSlugs.has(slug))) {
  const art = [review.art, review.sideScreenshot, ...review.sections?.map((section) => section.screenshot) ?? []];
  for (const asset of art.filter(Boolean)) {
    assert.ok(fs.statSync(path.join(root, asset.src.slice(1)), { throwIfNoEntry: false })?.isFile(),
      'Missing exported artwork for ' + review.slug + ': ' + asset.src);
  }
}

for (const review of broadcast) {
  const card = read('og/' + review.slug + '.svg');
  assert.ok(card.includes(escapeXml(review.headline)), 'Missing sharing headline: ' + review.slug);
}
console.log('Software Finds export verified: ' + reviews.length + ' routes, ' + discoveries.length +
  ' sitemap and sharing entries, and ' + feedSlugs.length + ' Finds in each feed.');
