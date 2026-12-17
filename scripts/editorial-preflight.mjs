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
const { reviews } = require('../content/reviews.ts');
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
for (const index of ['index.html', 'reviews/index.html', 'articles/index.html', 'sitemap.xml', 'feed.xml', 'atom.xml']) {
  assert(fs.existsSync(path.join(root, index)), 'Missing publication artifact: ' + index);
}
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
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
const block = home.match(/<section[^>]+aria-labelledby="field-notebook-title"[^>]*>[\s\S]*?<\/section>/)?.[0];
assert(block && notebookCycle.has(block.match(/href="[^"]*\/reviews\/([^/"?]+)\/?"/)?.[1]), 'Missing rendered Field Notebook card/link');
console.log('Field Notebook: 60 daily editions checked; all six finds present with no adjacent repeats or shelf duplicates.');
