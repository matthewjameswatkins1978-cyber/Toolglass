import type { Metadata } from 'next';
import { escalationComic as comic } from '@/content/resolve-comic';
import { publicSiteUrl } from '@/lib/site';
import { sitePath } from '@/lib/utils';

export const metadata: Metadata = {
  title: `${comic.title} · ${comic.series}`,
  description: comic.description,
  alternates: { canonical: publicSiteUrl + comic.path },
  openGraph: {
    title: comic.title,
    description: comic.description,
    url: publicSiteUrl + comic.path,
    images: [{ url: publicSiteUrl + comic.image, width: comic.width, height: comic.height, alt: comic.series }],
  },
};

export default function Escalation() {
  const picture = sitePath(comic.image);
  return (
    <article className="resolve-comic resolve-comic--episode resolve-comic--escalation" aria-labelledby="episode-title">
      <header>
        <p className="eyebrow">{comic.series} / No. 002</p>
        <h1 id="episode-title">{comic.title}</h1>
      </header>
      <figure>
        <img className="resolve-comic__wide" src={picture} width={comic.width} height={comic.height} alt="Four-panel comic. A full transcript follows." />
        <div className="resolve-comic__panels" aria-hidden="true">
          {['one', 'two', 'three', 'four'].map((panel) => (
            <div key={panel} className={`resolve-comic__panel resolve-comic__panel--${panel}`}>
              <img src={picture} alt="" width={comic.width} height={comic.height} />
            </div>
          ))}
        </div>
        <figcaption><a className="read-link" href={picture}>Open the full-size strip ↗</a></figcaption>
      </figure>
      <details className="resolve-comic__transcript">
        <summary>Read the transcript</summary>
        <ol>
          {comic.transcript.map((panel) => <li key={panel}>{panel}</li>)}
        </ol>
      </details>
      <p><a className="read-link" href={sitePath('/comics/another-satisfied-customer/')}>Previous strip: Another Satisfied Customer ↗</a></p>
      <p><a className="read-link" href={sitePath('/comics/human-in-the-loop/')}>Next strip: Human in the Loop ↗</a></p>
      <a className="read-link" href={sitePath('/#everybody-loves-resolve')}>Back to the front page ↗</a>
    </article>
  );
}
