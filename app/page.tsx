import { reviews, readerWorkbench } from '@/content/reviews';
import { localWorkshop } from '@/content/local-workshop';
import { sitePath } from '@/lib/utils';
import { commonRoomInvite, editorialEmail, publicSiteUrl } from '@/lib/site';
import EditorialArt from '@/components/EditorialArt';
import SeasonalCover from '@/components/SeasonalCover';
import MachineGlyph from '@/components/MachineGlyph';
import CtrlAltDespise from '@/components/CtrlAltDespise';
import ChristmasJazz, { ChristmasJazzCredit } from '@/components/ChristmasJazz';
import { radarEntries } from '@/content/radar';
import { threeOfTheBest } from '@/content/three-of-the-best';
import { humanInTheLoopComic as comic } from '@/content/resolve-comic';
import { frontPageEdition } from '@/content/front-page-edition';

// A dated rediscovery shelf; these are archive selections, not newly reported signals.
const radarPicks = ['sova', 'archprint', 'pad-local'].map((slug) => radarEntries.find((entry) => entry.slug === slug)!);
const radarArchive = radarEntries.find((entry) => entry.slug === 'gpty')!;

export const metadata = { title: 'Independent UK computing magazine', alternates: { canonical: publicSiteUrl + '/' } };

export default function Home() {
  const { cover: coverLead, top, cards, findShelf, notebook, archive, overlooked, press } = frontPageEdition();
  return (
    <>
      <div className="issue-line">
        <span>INDEPENDENT COMPUTING MAGAZINE</span>
        <span>Curiosity first. Things appear when they are ready.</span>
      </div>
      <ChristmasJazz />
      <SeasonalCover initiallyNew={Date.now() >= Date.UTC(2027, 0, 1)} />
      <section className="lead">
        <div>
          <p className="eyebrow">
            ON THE COVER / {Object.hasOwn(localWorkshop.pieces, coverLead.slug)
              ? <a href={sitePath(localWorkshop.href)}>{localWorkshop.title}</a>
              : coverLead.kicker}
          </p>
          <h1>{coverLead.title}</h1>
          <p className="dek">{coverLead.summary}</p>
          <a className="read-link" href={sitePath(`/articles/${coverLead.slug}`)}>
            Read the feature ↗
          </a>
        </div>
        {coverLead.heroImage && <EditorialArt {...coverLead.heroImage} priority />}
      </section>
      {top.map(({ article, fresh }) => (
        <section
          key={article.slug}
          className="notebook-feature"
          aria-labelledby={`front-feature-${article.slug}`}
          data-front-pick={fresh ? 'recent' : 'editors'}
        >
          <div>
            <p className="eyebrow">{fresh ? 'NEW ON TOOLGLASS' : 'FROM THE EDITORS'} / {article.kicker}</p>
            <h2 id={`front-feature-${article.slug}`}>{article.title}</h2>
            <p>{article.summary}</p>
            <a className="read-link" href={sitePath(`/articles/${article.slug}/`)}>Read the piece ↗</a>
          </div>
          {article.heroImage && <EditorialArt {...article.heroImage} />}
        </section>
      ))}
      <section className="section">
        <div className="section-title">
          <h2>
            Software Finds <i>/ worth a look</i>
          </h2>
          <a href={sitePath('/reviews/')}>Browse all finds ↗</a>
        </div>
        <div className="recent-grid">
          {findShelf.map(([slug, glyph], i) => {
            const find = reviews.find((item) => item.slug === slug);
            if (!find) throw new Error(`Missing published Software Find: ${slug}`);
            return (
              <a className="story" href={sitePath('/reviews/' + slug)} key={slug}>
                <MachineGlyph name={glyph} size={30} className="story-glyph" />
                <p className="eyebrow">
                  {String(i + 1).padStart(2, '0')} / {find.name} <span className="badge">{find.evidenceStatus}</span>
                </p>
                <h3>{find.headline}</h3>
                <p>{find.summary}</p>
                <span className="story-arrow">↗</span>
              </a>
            );
          })}
        </div>
      </section>
      <section className="three-best" id="three-of-the-best" aria-labelledby="three-best-heading">
        <header>
          <div>
            <h2 id="three-best-heading">Three of the Best</h2>
            <p className="three-best-strapline">Three websites worth a wander.</p>
          </div>
          <time className="eyebrow" dateTime={threeOfTheBest.date}>{threeOfTheBest.label}</time>
        </header>
        <ul>
          {threeOfTheBest.picks.map(({ name, href, line }) => (
            <li key={href}>
              <a href={href}>{name} <span aria-hidden="true">↗</span></a>
              <p>{line}</p>
            </li>
          ))}
        </ul>
      </section>
      {cards.map(({ article, label, action, plate }) => (
        <section className="notebook-feature" key={article.slug}>
          <div>
            <p className="eyebrow">{article.kicker}</p>
            <h2>{article.title}</h2>
            <p>{article.summary}</p>
            <a className="read-link" href={sitePath(`/articles/${article.slug}`)}>
              {action} ↗
            </a>
          </div>
          {article.slug === 'the-anvil-ai-native-computer' && article.heroImage ? (
            <EditorialArt {...article.heroImage} />
          ) : (
            <div className="notebook-receipt" aria-label={label}>
              <span>{plate[0]}</span>
              <strong>{plate[1]}</strong>
              <span>{plate[2]}</span>
              <span>{plate[3]}</span>
            </div>
          )}
        </section>
      ))}
      <section className="resolve-comic" id="everybody-loves-resolve" aria-labelledby="resolve-comic-title">
        <p className="eyebrow">The Toolglass comic / No. 003</p>
        <h2 id="resolve-comic-title">{comic.series}</h2>
        <a className="resolve-comic__preview" href={sitePath(comic.path)}>
          <img src={sitePath(comic.image)} width={comic.width} height={comic.height} loading="lazy" alt="" />
          <span className="read-link">{comic.title} · Read the strip ↗</span>
        </a>
      </section>
      <section className="lead archive-lead" id="from-the-archive" aria-labelledby="archive-feature-title">
        <div>
          <p className="eyebrow">FROM THE ARCHIVE / {archive.label}</p>
          <h2 id="archive-feature-title">{archive.title}</h2>
          <p className="dek">{archive.summary}</p>
          <a className="read-link" href={sitePath(archive.href)}>{archive.action} ↗</a>
        </div>
        <aside className="lead-art press-counter" id="press-counter" aria-labelledby="press-counter-title">
          <p className="eyebrow">TOOLGLASS / PRESS ROOM</p>
          <h2 className="diagram-title" id="press-counter-title">Press Counter</h2>
          <p className="diagram-core">A TALLY OF WHAT WE’VE MADE</p>
          <dl className="index-receipt">
            <div className="index-receipt__coverage">
              <dt>Articles published</dt>
              <dd className="index-receipt__count" id="press-article-count">
                <strong>{press.articleCount}</strong>
                <a href={sitePath('/articles/')}>Browse articles ↗</a>
              </dd>
            </div>
            <div className="press-counter__finds">
              <dt>Hands-on Software Finds</dt>
              <dd id="press-find-count">
                <strong>{press.handsOn}</strong> of <strong>{press.findCount}</strong> in the catalogue
                <div className="press-counter__tape" aria-hidden="true"><span style={{ width: `${press.handsOnPercent}%` }} /></div>
              </dd>
            </div>
            <div className="index-receipt__slice">
              <dt>Readers’ Workbench</dt>
              <dd><a href={sitePath('/readers-workbench/')}>{readerWorkbench.length} software notes ↗</a></dd>
            </div>
            {press.latest && (
              <div className="index-receipt__slice">
                <dt>Newest article</dt>
                <dd><a href={sitePath(`/articles/${press.latest.slug}/`)}>{press.latest.date} ↗</a></dd>
              </div>
            )}
            <div className="index-receipt__slice">
              <dt>Front page set</dt>
              <dd><time dateTime={press.placed}>{press.placedLabel} UTC</time></dd>
            </div>
          </dl>
        </aside>
      </section>
      <CtrlAltDespise />
      <section className="radar-pulse" aria-labelledby="radar-pulse-heading">
        <div className="section-title"><h2 id="radar-pulse-heading">From Radar <i>/ archive selections</i></h2><a href={sitePath('/radar')}>Open the observatory ↗</a></div>
        <div className="radar-pulse-grid">{radarPicks.map((entry) => <a href={sitePath(`/radar/${entry.slug}`)} key={entry.slug}><span className="eyebrow">{entry.status} / {new Date(entry.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })}</span><h3>{entry.headline}</h3><p>{entry.standfirst}</p><span className="story-arrow">↗</span></a>)}</div>
        <p className="radar-archive">
          <a href={sitePath(`/radar/${radarArchive.slug}`)}>{radarArchive.name}: an agent-aware terminal ↗</a>
          <span>From the Radar archive · 13 September 2026 · {radarArchive.status}</span>
        </p>
      </section>
      <section className="notebook-feature" aria-labelledby="field-notebook-title">
        <div>
          <p className="eyebrow">FIELD NOTEBOOK / {notebook.review.evidenceStatus}</p>
          <h2 id="field-notebook-title">{notebook.review.headline}</h2>
          <p>{notebook.review.summary}</p>
          <a className="read-link" href={sitePath(`/reviews/${notebook.review.slug}/`)}>
            {notebook.action} ↗
          </a>
        </div>
        <div className="notebook-receipt" aria-label={`${notebook.review.name} evidence summary`}>
          <span>{notebook.review.name} / {notebook.review.category}</span>
          <strong>{notebook.plate}</strong>
          <span>{notebook.checked}</span>
          <span>{notebook.limit}</span>
        </div>
      </section>
      <section className="three-best" id="readers-workbench" aria-labelledby="readers-workbench-title">
        <header>
          <div>
            <h2 id="readers-workbench-title">The Readers’ Workbench</h2>
            <p className="three-best-strapline">Things people have made and sent our way.</p>
          </div>
          <a href={sitePath('/readers-workbench/')}>Browse the workbench ↗</a>
        </header>
        <ul>
          {readerWorkbench.slice(0, 3).map((item) => (
            <li key={item.slug}>
              <a href={sitePath('/reviews/' + item.slug + '/')}>{item.name} ↗</a>
              <p>{item.headline}</p>
              <span className="review-meta">{item.evidenceStatus ?? item.status}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="discovery">
        <div>
          <p className="eyebrow" id="overlooked">THE OVERLOOKED</p>
          <h2>
            Why isn’t
            <br />
            this <em>famous?</em>
          </h2>
          <p>Good software doesn’t always have a marketing department.</p>
          <a className="read-link" href={sitePath(overlooked.href)}>
            {overlooked.name}: {overlooked.headline} ↗
          </a>
        </div>
        <div className="under">
          <p className="eyebrow">SMALL FOLLOWING. OPEN QUESTIONS.</p>
          <h2>
            Under 500<span className="star">★</span>
          </h2>
          <p>Three small projects worth a look. Stars are GitHub snapshots, not scores.</p>
          {[
            ['OpenTrailPaper', '304', 'https://github.com/RaemondBW/OpenTrailPaper', 'A DIY e-paper bicycle GPS head unit.'],
            ['Patternflow', '392', 'https://github.com/engmung/Patternflow', 'An open-source LED synthesizer with physical controls; flashing-light warning.'],
            ['ChronDB', '100', 'https://github.com/avelino/chrondb', 'A Git-backed key/value database with a sense of history.'],
          ].map(([name, stars, href, note]) => (
            <a className="index-row" key={href} href={href}>
              <span>{name}<small>{note}</small></span>
              <span>{stars}★ ↗</span>
            </a>
          ))}
          <p className="review-meta">Checked 1 January 2027 · Scout picks, not tested</p>
        </div>
      </section>
      <section className="oddware" id="oddware" aria-labelledby="oddware-title">
        <div>
          <p className="eyebrow">ODDWARE / FIELD NOTE 003</p>
          <h2 id="oddware-title">A calculator with a crank.</h2>
          <p>
            Robert Cailliau’s SVG simulation of the Curta II makes arithmetic wonderfully tangible.
            We slid one digit to 7, turned the crank twice and watched the result climb from 0 to 7 to 14.
            A third register counted the two turns.
          </p>
          <a className="read-link" href="https://www.sliderulemuseum.com/VirtualSR/Curta_Simulator.shtml">Turn the crank ↗</a>
          <p className="oddware-note">
            Desktop browser simulation at the International Slide Rule Museum; no physical calculator or mobile test.
          </p>
        </div>
        <div className="oddware-mark" aria-hidden="true"><span>7</span><span>×2</span></div>
      </section>
      <section className="lab">
        <p className="eyebrow">TOOLGLASS LAB / NOTEBOOK 001</p>
        <h2>
          A claim is where we start.
          <br />
          Evidence is where we’re going.
        </h2>
        <div>
          <p>
            A find can be worth reading without a test. When we do run one,
            we tell you the version, what we tried and what it didn’t prove.
          </p>
          <a className="read-link" href={sitePath('/about#evidence')}>
            How we label evidence ↗
          </a>
        </div>
      </section>
      <section className="common-room" id="be-part-of-toolglass" aria-labelledby="common-room-heading">
        <div>
          <p className="eyebrow">READERS’ CORNER</p>
          <h2 id="common-room-heading">Be part of Toolglass</h2>
          <p>Made something interesting? Found something extraordinary? Have something to say?</p>
          <p>
            We welcome software and hardware submissions, contributed articles,
            responses to our pieces, unusual discoveries, experimental ideas and
            suggestions for the Glassery.
          </p>
          <p>
            You don’t have to be an expert or a professional writer. Curiosity is
            a perfectly adequate qualification.
          </p>
          <p>
            Contributions are unpaid for now. If we publish your piece or cover
            something you’ve made, we’ll credit you and link to your website.
          </p>
          <p>We’re selective about what we publish, but we’re always interested in hearing from you.</p>
          <p>
            <a href={sitePath('/submit/#disagree-with-us')}>Disagree with us?</a>{' '}
            We’re looking for a sceptical voice for a regular, unpaid column.
          </p>
          <p>
            <a href={sitePath('/submit')}>How to send us something</a>
            {' · '}
            <a href={commonRoomInvite}>Post publicly in our Discord Common Room</a>
          </p>
        </div>
        <a className="read-link" href={`mailto:${editorialEmail}`}>
          Get in touch by email <span aria-hidden="true">↗</span>
        </a>
      </section>
      <ChristmasJazzCredit />
    </>
  );
}
