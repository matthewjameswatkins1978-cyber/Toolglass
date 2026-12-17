import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { readSoftwareFindCatalogue } from '../software-finds-content.mjs';

export const ROOT = path.resolve(process.cwd());
export const SITE_URL =
  process.env.TOOLGLASS_PUBLIC_URL ??
  'https://matthewjameswatkins1978-cyber.github.io/Toolglass';
export const SITE_NAME = 'Toolglass';
export const AUTHOR_NAME = 'Matthew Watkins';
export const AUTHOR_URL = 'https://github.com/matthewjameswatkins1978-cyber';
export const ISSUE_ID = 'issue-001';

export const KNOWN_EVIDENCE = new Set([
  'SCOUTED',
  'INSPECTED',
  'TESTED',
  'BUILD BLOCKED',
  'INSPECTED / BUILD BLOCKED',
  'INSPECTED + FOCUSED TESTS',
]);

export function readReviews() {
  const { reviews, browseOnlySlugs } = readSoftwareFindCatalogue();
  return reviews.filter(({ slug }) => !browseOnlySlugs.has(slug)).map((review) => {
    const reviewedDate = review.reviewedDate ?? '5 September 2026';
    const publishedDate = new Date(`${reviewedDate} 12:00:00 GMT`);
    return {
      slug: review.slug,
      name: review.name,
      category: review.category,
      headline: review.headline,
      summary: review.summary,
      repo: review.repo,
      evidenceStatus: review.evidenceStatus ?? review.status,
      reviewedDate,
      publishedAt: Number.isNaN(publishedDate.valueOf())
        ? '2026-09-06T12:00:00Z'
        : publishedDate.toISOString(),
    };
  });
}

export function canonicalUrl(slug) {
  return `${SITE_URL}/reviews/${slug}/`;
}

export function issueUrl() {
  return `${SITE_URL}/`;
}

export function hashContent(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

export function ensureDir(directory) {
  fs.mkdirSync(directory, { recursive: true });
}

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function writeJson(file, value) {
  ensureDir(path.dirname(file));
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

export function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function oneLine(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

export function parseArgs(argv = process.argv.slice(2)) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const item = argv[i];
    if (!item.startsWith('--')) continue;
    const [key, inline] = item.slice(2).split('=', 2);
    args[key] = inline ?? argv[i + 1] ?? true;
    if (inline === undefined && argv[i + 1] && !argv[i + 1].startsWith('--')) i += 1;
  }
  return args;
}

export function receiptPath(campaign, target, key) {
  return path.join(ROOT, 'distribution', 'receipts', `${campaign}--${target}--${key}.json`);
}

export function existingReceipt(campaign, target, key) {
  const file = receiptPath(campaign, target, key);
  return fs.existsSync(file) ? readJson(file) : null;
}

export function saveReceipt(receipt) {
  writeJson(receiptPath(receipt.campaignId, receipt.target, receipt.key), receipt);
}
