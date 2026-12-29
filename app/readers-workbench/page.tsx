import { readerWorkbench, reviewSources } from '@/content/reviews';
import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';

export const metadata = {
  title: 'The Readers’ Workbench',
  description: 'Software and small experiments sent in by Toolglass readers and makers, with independent editorial notes and evidence labels.',
  alternates: { canonical: publicSiteUrl + '/readers-workbench/' },
};

export default function ReadersWorkbench() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">FROM OUR READERS / {readerWorkbench.length} SOFTWARE NOTES</p>
        <h1>The Readers’ Workbench</h1>
        <p className="dek">Things people have made and sent our way. A place to look around, discover a small project, or see the results of a little experiment.</p>
        <p>We choose what to cover and what to test. These are editorial notes on submissions, not paid placements or endorsements. Our independently selected reviews and previews live in <a href={sitePath('/reviews/')}>Software Finds ↗</a>.</p>
        <a className="read-link" href={sitePath('/submit/')}>Something on your workbench? Write to us ↗</a>
      </div>
      <div className="review-list">
        {readerWorkbench.map((r, i) => (
          <article className="review-item find-item" key={r.slug}>
            <div className="eyebrow">{String(i + 1).padStart(2, '0')} / {r.name}<br />{r.category}</div>
            <div>
              <h2><a href={sitePath('/reviews/' + r.slug + '/')}>{r.headline}</a></h2>
              <p>{r.summary}</p>
              <div className="find-links">
                <a href={sitePath('/reviews/' + r.slug + '/')}>Read the note ↗</a>
                {reviewSources(r).slice(0, 1).map(({ url }) => <a href={url} key={url}>Visit the project ↗</a>)}
              </div>
            </div>
            <span className="badge">{r.evidenceStatus ?? r.status}</span>
          </article>
        ))}
      </div>
      <section className="three-best" aria-labelledby="readers-small-experiment">
        <header><div><p className="eyebrow">A LITTLE EXPERIMENT / FROM THE WORKBENCH</p><h2 id="readers-small-experiment">PanaCalc</h2></div></header>
        <p>Type <code>11111100</code>. It’s 252 unsigned and −4 in two’s complement. Add eight ones at the front and it stays −4; add eight zeros instead and it’s 252. Shane Zhang, PanaCalc’s editor, sent us the example. We tried all four.</p>
        <a href="https://panacalc.com/binary-numbers-and-two-s-complement-calculator/">Try the calculator ↗</a>
      </section>
    </>
  );
}
