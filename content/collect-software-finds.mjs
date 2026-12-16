/**
 * The same catalogue rules run in the site's Vite graph and in the Node publishing tools.
 * The original array keeps its editorial order. New files sort newest first with a
 * stable slug tie-break. A slug in any section of the catalogue is owned once.
 */
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const statuses = new Set(['DISCOVERED', 'SCOUTED', 'INSPECTED', 'TESTED']);
const requiredText = ['name', 'category', 'headline', 'summary', 'what', 'replaces',
  'notReplaces', 'audience', 'platforms', 'licence', 'version', 'catch'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

function publicationTime(value) {
  if (typeof value !== 'string') return Number.NaN;
  const date = new Date(value + ' 12:00:00 GMT');
  if (Number.isNaN(date.valueOf())) return Number.NaN;
  const canonical = date.getUTCDate() + ' ' + months[date.getUTCMonth()] + ' ' + date.getUTCFullYear();
  return value === canonical ? date.valueOf() : Number.NaN;
}

/**
 * @param {import('./reviews').Review[]} legacy
 * @param {Record<string, unknown>} files
 * @returns {import('./reviews').Review[]}
 */
export function collectSoftwareFinds(legacy, files) {
  const seen = new Set(legacy.map(({ slug }) => slug));
  if (seen.size !== legacy.length) throw new Error('Duplicate slug in the legacy Software Finds catalogue');
  const added = Object.entries(files).map(([file, record]) => {
    const label = file.split('/').at(-1);
    const review = /** @type {import('./reviews').Review} */ (record);
    if (!review || typeof review !== 'object' || Array.isArray(review)) {
      throw new Error(label + ': expected one Software Find object');
    }
    const { slug } = review;
    if (typeof slug !== 'string' || !slugPattern.test(slug) || label !== slug + '.json') {
      throw new Error(label + ': filename must match a lowercase kebab-case slug');
    }
    if (seen.has(slug)) throw new Error(label + ': duplicate Software Find slug ' + slug);
    seen.add(slug);
    for (const field of requiredText) {
      const value = /** @type {Record<string, unknown>} */ (record)[field];
      if (typeof value !== 'string' || !value.trim()) throw new Error(label + ': missing ' + field);
    }
    const time = publicationTime(review.reviewedDate);
    if (Number.isNaN(time)) throw new Error(label + ': reviewedDate must be real and in “15 December 2026” format');
    if (!statuses.has(review.status) || typeof review.evidenceStatus !== 'string' || !review.evidenceStatus.trim() ||
        typeof review.evidenceBoundary !== 'string' || !review.evidenceBoundary.trim()) {
      throw new Error(label + ': status, evidenceStatus and evidenceBoundary are required');
    }
    if (!Array.isArray(review.paragraphs) || typeof review.nextTest !== 'string' ||
        (!review.repo && (!Array.isArray(review.sources) || !review.sources.length))) {
      throw new Error(label + ': paragraphs, nextTest and at least one source are required');
    }
    return { review, time };
  });
  added.sort((a, b) => b.time - a.time || (a.review.slug < b.review.slug ? -1 : 1));
  return [...added.map(({ review }) => review), ...legacy];
}
