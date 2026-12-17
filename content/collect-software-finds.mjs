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

const written = (value) => typeof value === 'string' && value.trim().length > 0;
const paragraphs = (value) => Array.isArray(value) && value.every(written);

function publicSource(source) {
  if (!source || !written(source.label) || !written(source.url) || !/^https?:\/\//i.test(source.url)) return false;
  try {
    const url = new URL(source.url);
    return Boolean(url.hostname && !url.username && !url.password);
  } catch {
    return false;
  }
}

function localImage(asset, screenshot = false) {
  return asset && typeof asset.src === 'string' &&
    /^\/art\/(?:[\w-]+\/)*[\w.-]+\.(?:svg|png|jpe?g|webp|avif|gif)$/i.test(asset.src) &&
    written(asset.alt) && written(asset.caption) &&
    (!screenshot || (Number.isSafeInteger(asset.width) && asset.width > 0 &&
      Number.isSafeInteger(asset.height) && asset.height > 0));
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
    const deskLabel = /\b(?:PREVIEW|NOT\s+(?:(?:HANDS-ON|RUNTIME)\s+)?TESTED|UNTESTED|SCOUTED|DESK-RESEARCHED)\b/i.test(review.evidenceStatus);
    if (review.status === 'TESTED' && (deskLabel || !written(review.evidenceNote) || !review.sections?.length) ||
        ['SCOUTED', 'DISCOVERED'].includes(review.status) && !deskLabel ||
        review.status === 'INSPECTED' && !review.sections?.length) {
      throw new Error(label + ': evidence label and rendered body must match the recorded status');
    }
    const validRepo = typeof review.repo === 'string' && /^[a-z\d][a-z\d-]*\/[a-z\d_.-]+$/i.test(review.repo) &&
      !/\/(?:\.|\.\.)$/.test(review.repo);
    if ((review.repo !== undefined && !validRepo) ||
        (review.sources !== undefined && (!Array.isArray(review.sources) || !review.sources.every(publicSource))) ||
        (!validRepo && !review.sources?.length)) {
      throw new Error(label + ': provide labelled HTTP(S) sources or a valid owner/repo');
    }
    if (!paragraphs(review.paragraphs) || typeof review.nextTest !== 'string' ||
        (review.intro !== undefined && !paragraphs(review.intro)) ||
        (review.sections === undefined && !review.paragraphs.length) ||
        (review.sections !== undefined && (!Array.isArray(review.sections) || !review.sections.length ||
          !review.sections.every((section) => section && written(section.heading) &&
            paragraphs(section.paragraphs) && section.paragraphs.length)))) {
      throw new Error(label + ': include a nonempty body with text paragraphs and valid sections');
    }
    if ((review.art !== undefined && !localImage(review.art)) ||
        (review.sideScreenshot !== undefined && !localImage(review.sideScreenshot, true)) ||
        review.sections?.some(({ screenshot }) => screenshot !== undefined && !localImage(screenshot, true))) {
      throw new Error(label + ': artwork requires a local /art/ image, alt text and caption; screenshots require dimensions');
    }
    return { review, time };
  });
  added.sort((a, b) => b.time - a.time || (a.review.slug < b.review.slug ? -1 : 1));
  return [...added.map(({ review }) => review), ...legacy];
}
