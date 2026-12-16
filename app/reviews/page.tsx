import { reviews, reviewSources } from '@/content/software-finds';
import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';
import MachineGlyph from '@/components/MachineGlyph';
export const metadata = {
  title: 'Software Finds',
  description: 'Unusual and useful software, with sources and clear evidence labels.',
  alternates: { canonical: `${publicSiteUrl}/reviews/` },
};
export default function Reviews() {
  const byName = [...reviews].sort((a, b) => a.name.localeCompare(b.name, 'en-GB'));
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
      <details className="three-best" aria-label="Software Finds alphabetical index">
        <summary><strong>Find a tool by name (A–Z)</strong></summary>
        <p>Jump straight to a review or preview.</p>
        <ul>
          {byName.map((review) => (
            <li key={review.slug}><a href={sitePath('/reviews/' + review.slug + '/')}>{review.name} ↗</a></li>
          ))}
        </ul>
      </details>
      <section className="three-best" id="carry-on-computing" aria-labelledby="carry-on-title">
        <header>
          <p className="eyebrow">THE TOOLGLASS DESK / 01</p>
          <h2 id="carry-on-title">Carry On Computing</h2>
        </header>
        <p>Who doesn’t like a compact tool that grows with use?</p>
        <ul>
          <li>
            <a href="https://panacalc.com/binary-numbers-and-two-s-complement-calculator/">PanaCalc ↗</a>
            <p>Type <code>11111100</code>. It’s 252 unsigned and −4 in two’s complement. Add eight ones at the front and it stays −4; add eight zeros instead and it’s 252. Shane Zhang, PanaCalc’s editor, sent us the example. We tried all four.</p>
          </li>
          <li>
            <a href="https://aatishb.com/patterncollider/">Pattern Collider ↗</a>
            <p>Turn up Disorder at fivefold symmetry. The red construction grid changes on the left; on the right, little purple stars scatter across a cream carpet. Try sixfold next and watch both pictures change again.</p>
          </li>
          <li>
            <a href="https://sfbgames.itch.io/chiptone">ChipTone ↗</a>
            <p>Tom Vian’s game-sound maker has a Coin button. For once, the sound of spending money is free. Hit Mutate and watch the waveform change. We tried both controls; we didn’t verify playback or WAV export.</p>
          </li>
        </ul>
      </section>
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
            <span className="badge">{r.evidenceStatus ?? r.status}{!r.sections && !r.evidenceStatus?.includes('NOT TESTED') && ' / NOT TESTED'}</span>
          </article>
        ))}
      </div>
    </>
  );
}
