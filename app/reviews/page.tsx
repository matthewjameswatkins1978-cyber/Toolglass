import { reviews, reviewSources } from '@/content/reviews';
import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';
import MachineGlyph from '@/components/MachineGlyph';
export const metadata = {
  title: 'Software Finds',
  description: 'Unusual and useful software, with sources and clear evidence labels.',
  alternates: { canonical: `${publicSiteUrl}/reviews/` },
};
export default function Reviews() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">THE INDEX / {reviews.length} ENTRIES</p>
        <h1>
          Software Finds
        </h1>
        <p className="dek">
          Useful ideas, odd experiments and small projects worth knowing about.
          We say what caught our attention and whether we actually used it.
          Our older evidence-backed reviews are here too.
        </p>
      </div>
      <div className="review-list">
        {reviews.map((r, i) => (
          <article className="review-item find-item" key={r.slug}>
            <div className="eyebrow">
              {String(i + 1).padStart(2, '0')} / {r.name}
              <br />
              {r.category}
            </div>
            <div>
              <MachineGlyph
                name={r.slug === 'spaghetti' ? 'tape' : r.slug === 'atlas' ? 'packet' : r.slug === 'termai' ? 'plug' : r.slug === 'narwhal' ? 'database' : r.slug === 'tracelet' ? 'prompt' : r.slug === 'outl' ? 'folder' : r.slug === 'chrondb' ? 'branch' : r.slug === 'mcp' ? 'magnifier' : r.slug === 'gitdesktop' ? 'branch' : r.slug === 'pad-local' ? 'cursor' : 'floppy'}
                size={30}
                className="review-glyph"
              />
              <h2><a href={sitePath('/reviews/' + r.slug)}>{r.headline}</a></h2>
              <p>{r.summary}</p>
              <p className="small"><strong>Who might care:</strong> {r.audience}</p>
              <p className="review-meta">
                {r.platforms.split(';')[0]} · {r.licence} · {r.version}
              </p>
              <div className="find-links">
                <a href={sitePath('/reviews/' + r.slug)} aria-label={`Read the Toolglass piece on ${r.name}`}>Read the piece ↗</a>
                {reviewSources(r).slice(0, 1).map(({ url }) => (
                  <a href={url} key={url} aria-label={`Visit the ${r.name} project`}>Visit the project ↗</a>
                ))}
              </div>
            </div>
            <span className="badge">{r.evidenceStatus ?? r.status}{!r.sections && ' / NOT TESTED'}</span>
          </article>
        ))}
      </div>
    </>
  );
}
