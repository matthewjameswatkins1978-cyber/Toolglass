import { intelligenceArticle } from '@/content/intelligence-feature';
import { reviews } from '@/content/reviews';
import { articles } from '@/content/articles-all';
import { localWorkshop } from '@/content/local-workshop';
import { sitePath } from '@/lib/utils';
import { commonRoomInvite, editorialEmail, publicSiteUrl } from '@/lib/site';
import EditorialArt from '@/components/EditorialArt';
import MachineGlyph from '@/components/MachineGlyph';
import { radarEntries } from '@/content/radar';
import { threeOfTheBest } from '@/content/three-of-the-best';
import { resolveComic as comic } from '@/content/resolve-comic';
import { frontPageEdition } from '@/content/front-page-edition';

const spaghetti = reviews.find((review) => review.slug === 'spaghetti')!;
const atlas = reviews.find((review) => review.slug === 'atlas')!;
const coverProfile = articles.find((article) => article.slug === 'mark-tarver-and-the-art-of-thinking-otherwise')!;

export const metadata = { title: 'Independent UK computing magazine', alternates: { canonical: publicSiteUrl + '/' } };

export default function Home() {
  const { cover: coverLead, cards, findShelf, notebook } = frontPageEdition();
  return (
    <>
      <div className="issue-line">
        <span>INDEPENDENT COMPUTING MAGAZINE</span>
        <span>Curiosity first. Things appear when they are ready.</span>
      </div>
      <div className="cover-plate">
        <EditorialArt
          src="/art/toolglass-folklore-001.webp"
          alt="A punched card, tape reel, CRT terminal, database cylinder and floppy disk interact in one strange technical museum apparatus linked by cables and plotted lines."
          caption="A short history of computers, drawn as one machine with too much memory."
          kind="MACHINE FOLKLORE / COVER ART"
          priority
          width={2172}
          height={724}
        />
      </div>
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
      <section className="notebook-feature" aria-labelledby="architecture-feature">
        <div>
          <p className="eyebrow">THE ARCHITECTURE OF INTELLIGENCE / 01</p>
          <h2 id="architecture-feature">{intelligenceArticle.title}</h2>
          <p>{intelligenceArticle.summary}</p>
          <a className="read-link" href={sitePath(`/articles/${intelligenceArticle.slug}/`)}>Read the feature ↗</a>
        </div>
        {intelligenceArticle.heroImage && <EditorialArt {...intelligenceArticle.heroImage} />}
      </section>
      <section className="notebook-feature">
        <div>
          <p className="eyebrow">{coverProfile.kicker}</p>
          <h2>{coverProfile.title}</h2>
          <p>{coverProfile.summary}</p>
          <a className="read-link" href={sitePath(`/articles/${coverProfile.slug}`)}>
            Read the profile ↗
          </a>
        </div>
        {coverProfile.heroImage && <EditorialArt {...coverProfile.heroImage} />}
      </section>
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
          <h2 id="three-best-heading">Three of the Best</h2>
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
          <div className="notebook-receipt" aria-label={label}>
            <span>{plate[0]}</span>
            <strong>{plate[1]}</strong>
            <span>{plate[2]}</span>
            <span>{plate[3]}</span>
          </div>
        </section>
      ))}
      <section className="resolve-comic" id="everybody-loves-resolve" aria-labelledby="resolve-comic-title">
        <p className="eyebrow">The Toolglass comic / No. 001</p>
        <h2 id="resolve-comic-title">{comic.series}</h2>
        <a className="resolve-comic__preview" href={sitePath(comic.path)}>
          <img src={sitePath(comic.image)} width={comic.width} height={comic.height} loading="lazy" alt="" />
          <span className="read-link">{comic.title} · Read the strip ↗</span>
        </a>
      </section>
      <section className="lead archive-lead" aria-label="From the archive">
        <div>
          <p className="eyebrow">
            FROM THE ARCHIVE / HISTORY &amp; RETRIEVAL{' '}
            <span className="badge">TESTED</span>
          </p>
          <h2>
            Your coding agents
            <br />
            remember everything.
            <br />
            <em>Good luck finding any of it.</em>
          </h2>
          <p className="dek">{spaghetti.summary}</p>
          <a className="read-link" href={sitePath('/reviews/spaghetti')}>
            Read the full hands-on review ↗
          </a>
          <p className="small">
            We actually used it against a controlled fixture and a bounded copy
            of real Codex history. The private contents stay private.
          </p>
        </div>
        <div className="lead-art">
          <div className="eyebrow">FIG. 01 / THE MEMORY PROBLEM</div>
          <div className="diagram-title">find_it_</div>
          <div className="diagram-core">AGENT HISTORY → LOCAL INDEX</div>
          <dl className="index-receipt">
            <div className="index-receipt__coverage">
              <dt>Searchable segments</dt>
              <dd>
                <div className="index-receipt__count"><strong>988</strong><span> of 1,007</span></div>
                <div className="index-receipt__tape" aria-hidden="true"><span /><span /></div>
                <div className="index-receipt__gap">19 outside the index</div>
              </dd>
            </div>
            <div className="index-receipt__slice">
              <dt>Codex test slice</dt>
              <dd>3 projects · 3 sessions</dd>
            </div>
            <div className="index-receipt__timing">
              <dt>Startup on our Windows bench</dt>
              <dd>94 <span>ms</span></dd>
            </div>
          </dl>
          <div className="eyebrow">
            CODEX SLICE / SQLITE / SEARCH <span>01—03</span>
          </div>
        </div>
      </section>
      <section className="radar-pulse" aria-labelledby="radar-pulse-heading">
        <div className="section-title"><h2 id="radar-pulse-heading">Latest from Radar <i>/ fresh signals</i></h2><a href={sitePath('/radar')}>Open the observatory ↗</a></div>
        <div className="radar-pulse-grid">{radarEntries.slice(0, 3).map((entry) => <a href={sitePath(`/radar/${entry.slug}`)} key={entry.slug}><span className="eyebrow">{entry.status} / {entry.category}</span><h3>{entry.headline}</h3><p>{entry.standfirst}</p><span className="story-arrow">↗</span></a>)}</div>
      </section>
      <section className="frontier">
        <div className="frontier-stamp" aria-hidden="true">
          <span>FRESH SIGNALS</span>
          <strong>01</strong>
        </div>
        <div>
          <p className="eyebrow">FRESH SIGNALS / FRONTIER SOFTWARE</p>
          <h2>What if “done” had to be proved?</h2>
          <p className="frontier-dek">{atlas.summary}</p>
          <div className="signal-grid">
            <a className="signal" href={sitePath('/reviews/atlas')}>
              <span className="eyebrow">
                ATLAS / AGENT RELIABILITY{' '}
                <span className="badge">INSPECTED</span>
              </span>
              <h3>Task completion becomes a state that software can check.</h3>
              <span className="signal-arrow">Read the Fresh Signal ↗</span>
            </a>
            <div className="signal signal-note">
              <span className="eyebrow">THE DISTINCTION</span>
              <h3>
                29 focused tests passed. The live agent loop remains unfinished.
              </h3>
              <span className="signal-arrow">
                Present gates ≠ complete product
              </span>
            </div>
          </div>
        </div>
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
      <section className="discovery">
        <div>
          <p className="eyebrow">THE OVERLOOKED</p>
          <h2>
            Why isn’t
            <br />
            this <em>famous?</em>
          </h2>
          <p>Good software doesn’t always have a marketing department.</p>
          <a className="read-link" href={sitePath('/reviews/mcp')}>
            mcp: a protocol meets the command line ↗
          </a>
        </div>
        <div className="under">
          <p className="eyebrow">SMALL FOLLOWING. OPEN QUESTIONS.</p>
          <h2>
            Under 500<span className="star">★</span>
          </h2>
          <p>
            From our first scouting list. Star counts are discovery snapshots,
            not quality scores or live totals.
          </p>
          {[
            ['pad-local', 'pad.local', '10'],
            ['gitdesktop', 'GitDesktop', '175'],
            ['jbundle', 'jbundle', '179'],
          ].map(([slug, name, stars]) => (
            <a className="index-row" key={slug} href={sitePath('/reviews/' + slug)}>
              <span>{name}</span>
              <span>{stars}★ at discovery ↗</span>
            </a>
          ))}
        </div>
      </section>
      <section className="oddware-grid">
        <div className="oddware">
          <p className="eyebrow">ODDWARE / FIELD NOTE 001</p>
          <div className="oddware-mark" aria-hidden="true">
            <span>∞</span>
            <span>⌁</span>
          </div>
          <h2>A desk that refuses to be a window.</h2>
          <p>
            pad.local turns the desktop into an infinite canvas for editors,
            terminals and browsers. It may be a brilliant working surface, or
            one more map to maintain. That is exactly the sort of experiment we
            like finding.
          </p>
          <a className="read-link" href={sitePath('/reviews/pad-local')}>
            Inspect the oddball ↗
          </a>
        </div>
        <aside className="house-ad">
          <p className="ad-label">ADVERTISEMENT / EXAMPLE SPACE</p>
          <div className="ad-kicker">A NOTE FROM THE EDITORIAL DESK</div>
          <h3>Make room for the tools you actually use.</h3>
          <p>
            A reserved page in a technical magazine for software, hardware and
            books that a Toolglass reader might plausibly want.
          </p>
          <span className="ad-foot">
            RELEVANT. RESTRAINED. CLEARLY LABELLED.
          </span>
        </aside>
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
          <p>We’re selective about what we publish, but we’re always interested in hearing from you.</p>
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
    </>
  );
}
