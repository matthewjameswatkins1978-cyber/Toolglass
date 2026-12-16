// Run after npm run build && npm run prepare:pages.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { readSoftwareFindCatalogue } from './software-finds-content.mjs';
import { readReviews, SITE_URL, canonicalUrl, escapeXml } from './broadcast/content.mjs';

const root = path.resolve('dist/pages');
const { reviews, browseOnlySlugs } = readSoftwareFindCatalogue();
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const sorted = (items) => [...new Set(items)].sort();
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
const reviewUrls = (text) => {
  const prefix = escapeXml(SITE_URL + '/reviews/');
  return sorted((text.match(/https?:[^<>"\s]+/g) ?? [])
    .filter((url) => url.startsWith(prefix))
    .map((url) => url.slice(prefix.length))
    .filter((suffix) => /^[a-z0-9]+(?:-[a-z0-9]+)*\/$/.test(suffix))
    .map((suffix) => suffix.slice(0, -1)));
};
assert.deepEqual(reviewUrls(sitemap), discoveries.map(({ slug }) => slug).sort(), 'sitemap catalogue parity');
const feedSlugs = broadcast.filter(({ evidenceStatus }) => evidenceStatus !== 'SCOUTED').map(({ slug }) => slug).sort();
assert.deepEqual(reviewUrls(rss), feedSlugs, 'RSS catalogue parity');
assert.deepEqual(reviewUrls(atom), feedSlugs, 'Atom catalogue parity');

for (const review of broadcast) {
  const card = read('og/' + review.slug + '.svg');
  assert.ok(card.includes(escapeXml(review.headline)), 'Missing sharing headline: ' + review.slug);
}
console.log('Software Finds export verified: ' + reviews.length + ' routes, ' + discoveries.length +
  ' sitemap and sharing entries, and ' + feedSlugs.length + ' Finds in each feed.');
