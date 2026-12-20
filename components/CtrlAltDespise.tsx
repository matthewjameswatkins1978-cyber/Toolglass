import { ctrlAltDespise as edition } from '@/content/ctrl-alt-despise';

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
      </header>
      <div className="ctrl-alt-despise__copy">
        <figure>
          <blockquote cite={edition.source}>“{edition.headline}”</blockquote>
          <figcaption>{edition.author} · Substack headline · <time dateTime={edition.date}>{edition.dateLabel}</time></figcaption>
        </figure>
        <p>{edition.context}</p>
        <p className="ctrl-alt-despise__reply">{edition.reply}</p>
        <a className="read-link" href={edition.source}>Read the original and see the illustration ↗</a>
      </div>
    </aside>
  );
}
