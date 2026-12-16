import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';
import { readSoftwareFindCatalogue } from './software-finds-content.mjs';
import './verify-software-finds-export.mjs';

// Load the same typed catalogue the site uses; do not rely only on a text scan.
const require = createRequire(import.meta.url);
require.extensions['.ts'] = (module, filename) => {
  module._compile(ts.transpile(fs.readFileSync(filename, 'utf8'), {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2022,
  }), filename);
};
const { reviews } = readSoftwareFindCatalogue();
const { articles } = require('../content/articles-all.ts');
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
console.log('Editorial preflight: ' + seen.size + ' unique article/review routes checked.');
