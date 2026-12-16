import assert from 'node:assert/strict';
import test from 'node:test';
import { collectSoftwareFinds } from '../content/collect-software-finds.mjs';
import { reviewEntrySlugs } from './software-finds-discovery.mjs';
import { readSoftwareFindCatalogue } from './software-finds-content.mjs';
import { readReviews } from './broadcast/content.mjs';

function fixture(slug, reviewedDate = '16 December 2026') {
  return {
    slug, reviewedDate, name: 'Fixture', category: 'Tests', headline: 'Fixture headline',
    summary: 'Fixture summary', what: 'What it does', replaces: 'One thing',
    notReplaces: 'Another thing', audience: 'The test runner', platforms: 'Web',
    licence: 'Fixture', version: 'Fixture', catch: 'Not a real Find',
    status: 'SCOUTED', evidenceStatus: 'PREVIEW / NOT TESTED',
    evidenceBoundary: 'Synthetic fixture only', paragraphs: ['Synthetic test body.'], nextTest: '',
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

test('reject malformed sources, body, evidence and art in new JSON records', () => {
  const base = fixture('test-record');
  const collect = (change) => collectSoftwareFinds([], { 'test-record.json': { ...base, ...change } });
  for (const sources of [[{}], [{ label: 'File', url: 'file:///tmp/source' }], [{ label: ' ', url: 'https://example.com' }]]) {
    assert.throws(() => collect({ sources }), /sources/);
  }
  assert.throws(() => collect({ sources: [], repo: 'invalid' }), /sources/);
  assert.equal(collect({ sources: [], repo: 'owner/valid-repo' }).length, 1);
  for (const change of [{ intro: [], paragraphs: [], sections: [] }, { paragraphs: [12] },
    { sections: [{ heading: '', paragraphs: ['Text'] }] }, { sections: [{ heading: 'Valid', paragraphs: [] }] }]) {
    assert.throws(() => collect(change), /body/);
  }
  assert.throws(() => collect({ status: 'TESTED' }), /evidence label/);
  assert.throws(() => collect({ art: { src: '/art/nonexistent.png', alt: '', caption: 'Caption' } }), /artwork/);
  assert.throws(() => collect({ art: { src: '/art/../lost.png', alt: 'Alt', caption: 'Caption' } }), /artwork/);
  const sections = [{ heading: 'What we ran', paragraphs: ['We ran the fictional fixture.'] }];
  assert.equal(collect({ sections, status: 'TESTED', evidenceStatus: 'HANDS-ON / WEB EDITOR', evidenceNote: 'A bounded test.' }).length, 1);
});

test('discovery XML counts every actual duplicate, but not links in descriptions', () => {
  const prefix = 'https://example.com/reviews/';
  const url = prefix + 'fixture/';
  for (const [record, identity] of [['url', 'loc'], ['item', 'guid'], ['entry', 'id']]) {
    const entry = '<' + record + '><' + identity + '>' + url + '</' + identity + '><description>' + url +
      '</description></' + record + '>';
    assert.deepEqual(reviewEntrySlugs(entry, prefix, record, identity), ['fixture/']);
    assert.deepEqual(reviewEntrySlugs(entry + entry, prefix, record, identity), ['fixture/', 'fixture/']);
  }
});
