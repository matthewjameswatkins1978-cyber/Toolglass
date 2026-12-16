import assert from 'node:assert/strict';
import test from 'node:test';
import { collectSoftwareFinds } from '../content/collect-software-finds.mjs';
import { readSoftwareFindCatalogue } from './software-finds-content.mjs';
import { readReviews } from './broadcast/content.mjs';

function fixture(slug, reviewedDate = '16 December 2026') {
  return {
    slug, reviewedDate, name: 'Fixture', category: 'Tests', headline: 'Fixture headline',
    summary: 'Fixture summary', what: 'What it does', replaces: 'One thing',
    notReplaces: 'Another thing', audience: 'The test runner', platforms: 'Web',
    licence: 'Fixture', version: 'Fixture', catch: 'Not a real Find',
    status: 'SCOUTED', evidenceStatus: 'PREVIEW / NOT TESTED',
    evidenceBoundary: 'Synthetic fixture only', paragraphs: [], nextTest: '',
    sources: [{ label: 'Fixture source', url: 'https://example.invalid/' }],
  };
}

test('two independent files both appear, newest first with deterministic same-day order', () => {
  const older = fixture('old-find', '15 December 2026');
  const first = fixture('alpha-find');
  const second = fixture('beta-find');
  const catalogue = collectSoftwareFinds([older], { 'beta-find.json': second, 'alpha-find.json': first });
  assert.deepEqual(catalogue, [first, second, older]);
});

test('archive order stays intact after a main change', () => {
  const archive = [fixture('older-find'), fixture('first-find')];
  const mainChange = fixture('archive-insert');
  const feature = fixture('branch-addition');
  assert.deepEqual(collectSoftwareFinds([mainChange, ...archive], { 'branch-addition.json': feature }),
    [feature, mainChange, ...archive]);
});

test('reject duplicate, mismatched filename, impossible date and missing evidence', () => {
  const existing = fixture('existing');
  const checked = fixture('new-find');
  assert.throws(() => collectSoftwareFinds([existing], { 'existing.json': existing }), /duplicate/i);
  assert.throws(() => collectSoftwareFinds([existing, existing], {}), /duplicate/i);
  assert.throws(() => collectSoftwareFinds([], { 'other.json': checked }), /filename/);
  assert.throws(() => collectSoftwareFinds([], { 'new-find.json': { ...checked, reviewedDate: '30 February 2026' } }), /reviewedDate/);
  assert.throws(() => collectSoftwareFinds([], { 'new-find.json': { ...checked, evidenceBoundary: '' } }), /evidenceBoundary/);
});

test('the publishing tools consume the full catalogue except the historical weekly scouts', () => {
  const { reviews, browseOnlySlugs } = readSoftwareFindCatalogue();
  const published = reviews.filter(({ slug }) => !browseOnlySlugs.has(slug));
  const broadcast = readReviews();
  assert.deepEqual(broadcast.map(({ slug }) => slug), published.map(({ slug }) => slug));
  assert.deepEqual(broadcast.map(({ slug, evidenceStatus, headline, summary }) => ({ slug, evidenceStatus, headline, summary })),
    published.map(({ slug, evidenceStatus, status, headline, summary }) => ({ slug, evidenceStatus: evidenceStatus ?? status, headline, summary })));
});
