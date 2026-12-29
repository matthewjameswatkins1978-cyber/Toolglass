import { notFound } from 'next/navigation';
import { reviews, checkedDate, reviewSources, type Review } from '@/content/reviews';
import ToolglassReceipt from '@/components/ToolglassReceipt';
import EditorialArt from '@/components/EditorialArt';
import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';
import { heartsOrigin } from '@/lib/hearts';
import ArticleShare from '@/components/ArticleShare';

function ReviewScreenshot({ shot, lead = false }: { shot: NonNullable<Review['sideScreenshot']>; lead?: boolean }) {
  return <div className={lead ? "review-screenshot review-screenshot--lead" : "review-screenshot"}><EditorialArt {...shot} kind={shot.kind ?? "TOOLGLASS / SCREENSHOT"} /></div>;
}

function ReviewVisual({ kind }: { kind: 'spaghetti' | 'atlas' | 'termai' }) {
  if (kind === 'spaghetti') {
    return (
      <figure className="review-visual spaghetti-visual">
        <figcaption>FIG. 01 / A LOCAL HISTORY INDEX</figcaption>
        <div className="flow-row">
          <span>
            CODEX
            <br />
            CLAUDE
            <br />
            GROK
          </span>
          <b>→</b>
          <span>
            SPAGHETTI
            <br />
            <small>normalise</small>
          </span>
          <b>→</b>
          <span>
            SQLITE
            <br />
            <small>project / session / message</small>
          </span>
        </div>
        <div className="visual-note">
          Toolglass tested a Codex-only bounded slice.
        </div>
      </figure>
    );
  }
  if (kind === 'atlas') {
    return (
      <figure className="review-visual atlas-visual">
        <figcaption>FIG. 01 / COMPLETION AS A CHECKABLE STATE</figcaption>
        <div className="atlas-flow">
          <span>
            GOAL
            <br />
            CONTRACT
          </span>
          <b>→</b>
          <span>
            AGENT
            <br />
            ACTION
          </span>
          <b>→</b>
          <span className="present">
            CONTRACT
            <br />
            GATE
          </span>
          <b>→</b>
          <span className="present">
            IMPACT
            <br />
            EVIDENCE
          </span>
        </div>
        <div className="partial-line">
          VERIFIER · COMPLETION GATE · REVIEWER · PERSISTENCE / PARTIAL OR
          UNWIRED
        </div>
      </figure>
    );
  }
  return (
    <figure className="review-visual termai-visual">
      <figcaption>FIG. 01 / THE FIRST LAUNCH</figcaption>
      <div className="compiler-line">
        <span>$</span> cargo build --release
      </div>
      <div className="compiler-line error">
        <span>×</span> Unix permissions API / PKCE type inference
      </div>
      <div className="visual-note">Prompt not reached. Runtime not tested.</div>
    </figure>
  );
}
export function generateStaticParams() {
  return reviews.map((r) => ({ slug: r.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = reviews.find((r) => r.slug === slug);
  if (!r) return { title: 'Not found' };
  const canonical = `${publicSiteUrl}/reviews/${r.slug}/`;
  return {
    title: r.headline,
    description: r.summary,
    alternates: { canonical },
    openGraph: {
      title: r.headline,
      description: r.summary,
      type: 'article',
      url: canonical,
      publishedTime: r.reviewedDate ? new Date(`${r.reviewedDate} 12:00:00 GMT`).toISOString() : undefined,
      authors: ['Matthew Watkins'],
      images: [{ url: `${publicSiteUrl}/og/${r.slug}.svg`, width: 1200, height: 630, alt: `${r.name} — Toolglass` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: r.headline,
      description: r.summary,
      images: [`${publicSiteUrl}/og/${r.slug}.svg`],
    },
  };
}
export default async function ReviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const r = reviews.find((r) => r.slug === slug);
  if (!r) notFound();
  const fromWorkbench = r.section === 'reader-workbench';
  const sources = reviewSources(r);
  const heartService = heartsOrigin();
  const articleUrl = `${publicSiteUrl}/reviews/${r.slug}/`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: r.headline,
    description: r.summary,
    image: [`${publicSiteUrl}/og/${r.slug}.svg`],
    datePublished: r.reviewedDate ? new Date(`${r.reviewedDate} 12:00:00 GMT`).toISOString() : undefined,
    dateModified: r.reviewedDate ? new Date(`${r.reviewedDate} 12:00:00 GMT`).toISOString() : undefined,
    mainEntityOfPage: articleUrl,
    author: { '@type': 'Person', name: 'Matthew Watkins', url: 'https://github.com/matthewjameswatkins1978-cyber' },
    publisher: { '@type': 'Organization', name: 'Toolglass', url: `${publicSiteUrl}/` },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <div className="page-intro">
        <p className="eyebrow">
          {fromWorkbench && 'READERS’ WORKBENCH / '}{r.category.toUpperCase()} / {r.name}{' '}
          <span className="badge">{r.evidenceStatus ?? r.status}</span>
        </p>
        <h1>{r.headline}</h1>
        <p className="dek">{r.summary}</p>
        <p className="small">
          TOOLGLASS EDITORIAL / {r.reviewedDate ?? checkedDate}
        </p>
      </div>
      <div className="article-grid">
        <article className="prose">
          {r.art && <EditorialArt {...r.art} />}
          {r.leadScreenshot && <ReviewScreenshot shot={r.leadScreenshot} lead />}
          {r.visual && <ReviewVisual kind={r.visual} />}
          {r.sections ? (
            <>
              <div className="evidence-note">
                <strong>{r.evidenceStatus ?? r.status}</strong>
                <br />
                {r.evidenceNote}
              </div>
              {r.intro?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {r.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.screenshot && <ReviewScreenshot shot={section.screenshot} />}
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </section>
              ))}
              <div className="evidence-note">
                <strong>Evidence boundary</strong>
                <br />
                {r.evidenceBoundary}
              </div>
            </>
          ) : (
            <>
              <h2>What is it?</h2>
              <p>{r.what}</p>
              <h2>What problem does it solve?</h2>
              <p>{r.summary}</p>
              <div className="evidence-note">
                <strong>SCOUTED — not tested.</strong>
                <br />
                This is a source-led first look. We have read public project
                material, but have not installed or run this software. No
                performance, reliability or security verdict is implied.
              </div>
              <h2>What does it replace?</h2>
              <p>{r.replaces}</p>
              <h2>What doesn’t it replace?</h2>
              <p>{r.notReplaces}</p>
              <h2>Who is it for?</h2>
              <p>{r.audience}</p>
              <h2>What caught our attention</h2>
              {r.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <h2>Known catches & open questions</h2>
              <p>{r.catch}</p>
              <h2>A question worth exploring</h2>
              <p>{r.nextTest}</p>
            </>
          )}
          {r.prints?.length ? (
            <section className="review-prints" aria-labelledby="review-prints-title">
              <h2 id="review-prints-title">Three prints from the plotting desk</h2>
              <p>Original Toolglass artwork, made as digital plots. Open an SVG to see the penwork at full size.</p>
              <div className="review-prints-grid">
                {r.prints.map(({ title, src, alt, caption, width, height }) => (
                  <div key={src}>
                    <EditorialArt src={src} alt={alt} caption={caption} width={width} height={height} kind={title} />
                    <a className="small" href={sitePath(src)}>Open {title} (SVG) ↗</a>
                  </div>
                ))}
              </div>
            </section>
          ) : null}
          <h2>Sources & evidence</h2>
          <ul>
            {sources.map(({ label, url }) => (
              <li key={url}><a href={url}>{label} ↗</a></li>
            ))}
          </ul>
          <p className="small">
            Public material checked {r.reviewedDate ?? checkedDate}. Version
            labels are the latest stable release returned at that check, where
            available. Platform descriptions are upstream claims, not Toolglass
            acceptance tests.
          </p>
          <div className="article-nav">
            <a href={sitePath(fromWorkbench ? '/readers-workbench/' : '/reviews/')}>← Back to {fromWorkbench ? 'The Readers’ Workbench' : 'Software Finds'}</a>
          </div>
          <div className="support-prompt">
            <p className="eyebrow">KEEPING THE DESK OPEN</p>
            <p>
              Toolglass is a small independent publication. If you would like
              to help keep the magazine running, see the current support
              options.
            </p>
            <a className="read-link" href="https://ko-fi.com/matmusmeows">
              Support Toolglass ↗
            </a>
          </div>
          <ArticleShare title={r.headline} url={articleUrl} hearts={heartService ? { origin: heartService, article: `reviews/${r.slug}` } : undefined} />
        </article>
        <aside aria-label="Software facts">
          {r.sideScreenshot && <ReviewScreenshot shot={r.sideScreenshot} />}
          <p className="eyebrow">AT A GLANCE / {r.name}</p>
          {r.receipt && <ToolglassReceipt rows={r.receipt} />}
          <dl className="facts">
            {[
              [
                'Evidence status',
                r.evidenceStatus ?? r.status + ' — no hands-on test',
              ],
              ['Platforms', r.platforms],
              ['Licence', r.licence],
              ['Latest version', r.version],
              ['Metadata checked', r.reviewedDate ?? checkedDate],
              ['Known catches', r.catch],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          {sources[0] && (
            <>
              <a className="read-link" href={sources[0].url}>Visit the project ↗</a>
              <br />
            </>
          )}
          <a className="read-link" href={sitePath('/about#evidence')}>
            What our labels mean ↗
          </a>
        </aside>
      </div>
    </>
  );
}
