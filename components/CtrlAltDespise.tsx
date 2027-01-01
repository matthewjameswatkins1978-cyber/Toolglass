import { ctrlAltDespise as edition } from '@/content/ctrl-alt-despise';
import { sitePath } from '@/lib/utils';

export default function CtrlAltDespise() {
  return (
    <aside className="ctrl-alt-despise" id="ctrl-alt-despise" aria-labelledby="ctrl-alt-despise-title">
      <header>
        <p className="eyebrow">Toolglass / No. {edition.number}</p>
        <h2 id="ctrl-alt-despise-title">Ctrl + Alt + Despise</h2>
        <p className="ctrl-alt-despise__strap">A bulletin of technological indignation.</p>
        <div className="ctrl-alt-despise__keys" aria-hidden="true">
          <span>Ctrl</span><span>Alt</span><span>!</span>
        </div>
        <figure className="ctrl-alt-despise__art">
          <img src={sitePath(edition.art)} alt={edition.artAlt} width={440} height={300} loading="lazy" />
          <figcaption>{edition.artCredit}</figcaption>
        </figure>
      </header>
      <div className="ctrl-alt-despise__copy">
        <figure>
          <blockquote cite={edition.source}>“{edition.headline}”</blockquote>
          <figcaption>{edition.author} · {edition.sourceLabel} · <time dateTime={edition.date}>{edition.dateLabel}</time></figcaption>
        </figure>
        {edition.context.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        <p className="ctrl-alt-despise__reply">{edition.reply}</p>
        <p className="ctrl-alt-despise__byline">— {edition.byline}</p>
        <a className="read-link" href={edition.source}>Read the original speech ↗</a>
      </div>
    </aside>
  );
}
