import Club27Figure from '@/components/Club27Figure';
import VelvetFunkExhibit from '@/components/VelvetFunkExhibit';
import { toastSatire, toastReleaseHeading, toastReleaseNotes } from '@/content/toast-satire';
import ToastDocumentary from '@/components/ToastDocumentary';
import { machineMuseum, openAiSatire } from '@/content/technically-bollocks';
import { tarverCorrespondence } from '@/content/tarver-correspondence';
import IntelligenceFeature from '@/components/IntelligenceFeature';
import { intelligenceArticle } from '@/content/intelligence-feature';
import { notFound } from 'next/navigation';
import { articles } from '@/content/articles-all';
import { localWorkshop } from '@/content/local-workshop';
import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';
import { heartsOrigin } from '@/lib/hearts';
import ArticleShare from '@/components/ArticleShare';
import FurtherCorrespondence from '@/components/FurtherCorrespondence';
import { furtherCorrespondence } from '@/content/further-correspondence';
import EditorialArt from '@/components/EditorialArt';
import portraitStyles from '@/components/ProfilePortrait.module.css';
import { profilePortraits } from '@/content/profile-portraits';
import ComputedPlate from '@/components/ComputedPlate';
import { extractStats } from '@/lib/marginalia/stats';
import AnvilDiagram from '@/components/AnvilDiagram';
import { articleMargin } from '@/lib/tortoise/article-margins';

function MagazinePullQuote({
  quote,
  attribution,
  emphasis,
}: {
  quote: string;
  attribution?: string;
  emphasis?: 'large' | 'primary';
}) {
  return (
    <figure className={'article-pullquote magazine-pullquote' + (emphasis ? ' magazine-pullquote--' + emphasis : '')}>
      <blockquote>{quote}</blockquote>
      {attribution ? <figcaption>{attribution}</figcaption> : null}
    </figure>
  );
}

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) return { title: 'Not found' };

  const canonical = `${publicSiteUrl}/articles/${article.slug}/`;
  const previewImage = `${publicSiteUrl}${article.slug === intelligenceArticle.slug ? '/art/intelligence/01-anatomy.png' : (article.heroImage?.socialSrc ?? article.heroImage?.src ?? `/og/${article.slug}.svg`)}`;

  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical },
    openGraph: {
      title: article.title,
      description: article.summary,
      type: 'article',
      url: canonical,
      publishedTime: new Date(
        `${article.publishedDate} ${article.publishedTimeUTC ?? "12:00:00"} GMT`,
      ).toISOString(),
      authors: [article.byline],
      images: [previewImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.summary,
      images: [previewImage],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);
  if (!article) notFound();

  const publishedIso = new Date(
    `${article.publishedDate} ${article.publishedTimeUTC ?? "12:00:00"} GMT`,
  ).toISOString();

  const isOpeningSatire = article.slug === openAiSatire.slug;
  const isToastSatire = article.slug === toastSatire.slug;
  const museumLinks = [
    article.sources.find(({href}) => href.includes('march-20-chatgpt-outage')),
    article.sources.find(({href}) => href.includes('new-ai-classifier')),
    article.sources.find(({href}) => href.includes('expanding-on-sycophancy')),
    article.sources.find(({href}) => href.includes('brings-back-gpt-4o')),
    article.sources.find(({href}) => href.includes('shared-usage-limits')),
  ];
  const isIntelligenceFeature = article.slug === intelligenceArticle.slug;
  const isCorrespondence = article.slug === tarverCorrespondence.slug;
  const sourceId = (id: string) => 'source-' + id;
  const withReferences = (text: string) => isCorrespondence
    ? text.split(/(\[\[(?:[ivx]+|clay)\]\])/).map((part, i) => {
        if (!part.startsWith('[[')) return part;
        const id = part.slice(2, -2);
        const source = article.sources.find((entry) => entry.id === id);
        return source ? <sup key={i}><a href={'#' + sourceId(id)} aria-label={source.label}>{id === 'clay' ? 'CMI' : id}</a></sup> : part;
      })
    : text;
  const isMakingOf = article.slug === 'one-man-two-ais-and-a-bedroom-in-anglesey';
  const isWelshSpeech = article.slug === 'the-tyranny-of-being-understood';
  const withEmphasis = (text: string) => isMakingOf ? text.split(/(\*[^*]+\*)/).map((s, i) => s.startsWith('*') && s.endsWith('*') ? <em key={i}>{s.slice(1, -1)}</em> : s) : text;
  const withArticleLinks = (text: string) => text.includes('[[s') ? text.split(/(\[\[s\d+b?\|[^\]]+\]\])/).map((part, i) => {
    const link = /^\[\[(s\d+)(b?)\|([^\]]+)\]\]$/.exec(part);
    if (!link) return <span key={i}>{withEmphasis(part)}</span>;
    const source = article.sources.find((entry) => entry.id === link[1]);
    const href = link[2] ? source?.also?.href : source?.href;
    return href ? <a key={i} href={href}>{withEmphasis(link[3])}</a> : withEmphasis(link[3]);
  }) : article.slug !== 'syntax-for-another-species'
    ? isMakingOf ? withEmphasis(text) : withReferences(text)
    : text.split(/(ilo’s own examples)/).map((part, i) => {
        if (part !== 'ilo’s own examples') return part;
        const source = article.sources.find((entry) => entry.id === 'ilo-syntax-experiments');
        return source ? <a key={i} href={source.href}><strong>{part}</strong></a> : part;
      });
  const hasMarginNotes = isOpeningSatire || isToastSatire || article.sections.some((section) => section.blocks?.some((block) => block.type === "margin_note"));
  const sideArt = article.heroImage?.placement === 'aside' ? article.heroImage : undefined;
  const portrait = profilePortraits.get(article.slug);
  const margin = isIntelligenceFeature ? null : articleMargin(article);
  const marginPlate = margin?.type === 'tortoise' ? <EditorialArt {...margin.art} priority /> :
    margin?.type === 'interactive' ? <ComputedPlate stats={extractStats(article)} /> : null;
  const articleNotes = (
    <aside aria-label={sideArt ? 'Illustration and article notes' : 'Article notes'}>
      {sideArt ? <EditorialArt {...sideArt} priority /> : null}
      {isOpeningSatire ? <p><a href={sitePath('/art/technically-bollocks/machine-of-progress.turtle.js')} download>Get the Tortoise drawing programme ↗</a></p> : null}
      {isToastSatire ? <p><a href={sitePath('/art/technically-bollocks/toast-002/bread-apparatus.turtle.js')} download>Get the toaster drawing programme ↗</a></p> : null}
      {isCorrespondence ? (
        <a className="correspondence-profile" href={sitePath('/articles/mark-tarver-and-the-art-of-thinking-otherwise/')}>
          <img src={sitePath('/art/toolglass-mark-tarver.svg')} alt="" width="140" height="140" loading="lazy" />
          <span>Read our Mark Tarver profile ↗</span>
        </a>
      ) : null}
      {article.notes?.length !== 0 ? <>
      <p className="eyebrow">
        ARTICLE / {String(articles.findIndex((item) => item.slug === article.slug) + 1).padStart(3, '0')}
      </p>
      <dl className="facts">
        {(article.notes ?? [
          ['Type', article.kicker],
          ['Published', article.publishedDate],
          ['Byline', article.byline],
          ['Reading time', article.readingTime],
        ]).map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      </> : null}
      {article.toolbox ? (
        <section className="toolbox-notes" aria-label={article.toolboxHeading ?? 'Toolbox'}>
          <h2>{article.toolboxHeading ?? 'Joe’s toolbox, translated'}</h2>
          <dl>
            {article.toolbox.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
    </aside>
  );
  const introduction = (
    <div className="magazine-intro">
      {article.intro.map((paragraph) => (
        <p key={paragraph}>{paragraph.includes("[[s") ? withArticleLinks(paragraph) : paragraph}</p>
      ))}
    </div>
  );
  const letters = furtherCorrespondence[article.slug];
  const heartService = heartsOrigin();
  const articleUrl = `${publicSiteUrl}/articles/${article.slug}/`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    datePublished: publishedIso,
    dateModified: publishedIso,
    mainEntityOfPage: articleUrl,
    author: isWelshSpeech ? [
      { '@type': 'SoftwareApplication', name: 'Lucy (AI)', applicationCategory: 'AI assistant' },
      { '@type': 'Person', name: 'Matthew Watkins' },
    ] : isMakingOf ? { '@type': 'SoftwareApplication', name: 'Lucy (AI)' } : article.byline.startsWith('Toolglass')
      ? { '@type': 'Organization', name: article.byline }
      : {
          '@type': 'Person',
          name: 'Matthew Watkins',
          url: 'https://github.com/matthewjameswatkins1978-cyber',
        },
    ...(isMakingOf ? { contributor: [{ '@type': 'Person', name: 'Matthew Watkins' }, { '@type': 'SoftwareApplication', name: 'Pip (AI)' } ] } : isWelshSpeech || isCorrespondence || article.byline.startsWith('Toolglass')
      ? {}
      : {
          contributor: {
            '@type': 'SoftwareApplication',
            name: 'ChatGPT',
            applicationCategory: 'AI assistant',
          },
        }),
    publisher: {
      '@type': 'Organization',
      name: 'Toolglass',
      url: `${publicSiteUrl}/`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="page-intro article-page-intro">
        <p className="eyebrow">
          {Object.hasOwn(localWorkshop.pieces, article.slug) ? (
            <><a href={sitePath(localWorkshop.href)}>{localWorkshop.title}</a> / {localWorkshop.pieces[article.slug]}</>
          ) : article.kicker}
        </p>
        <h1>{article.title}</h1>
        <p className="dek">{isToastSatire ? <em>{article.subtitle}</em> : article.subtitle}</p>
        <p className="small">
          {article.byline} / {article.publishedDate} / {article.readingTime}
        </p>
      </div>

      {article.heroImage && !sideArt ? (
        <section className={article.kicker.startsWith('SATIRE /') ? 'article-art satire-masthead' : 'article-art'} aria-label="Article illustration">
          <EditorialArt
            src={article.heroImage.src}
            alt={article.heroImage.alt}
            caption={article.heroImage.caption}
            kind={article.heroImage.kind}
            priority
            width={article.heroImage.width}
            height={article.heroImage.height}
          />
        </section>
      ) : null}

      <div className={`article-grid magazine-article-grid${sideArt ? ' article-with-side-art' : ''}${isWelshSpeech ? ' welsh-speech-feature' : ''}${marginPlate ? ' article-with-margin-plate' : ''}${isIntelligenceFeature ? ' intelligence-grid' : ''}${hasMarginNotes ? ' correspondence-grid' : ''}`}>
        <article className="prose magazine-article">
          {hasMarginNotes ? (
            <div className="correspondence-rail-start">
              {marginPlate ? <div className="article-margin-figure">{marginPlate}</div> : null}
              {articleNotes}
            </div>
          ) : null}
          {portrait?.placement === 'opening' ? (
            <div className={portraitStyles.opening}>
              {introduction}
              <div className={portraitStyles.plate}>
                <EditorialArt {...portrait.art} />
              </div>
            </div>
          ) : introduction}
          {article.slug === "velvet-funk" ? <VelvetFunkExhibit /> : null}
          {article.slug === "club-27-straight-lines" ? <Club27Figure /> : null}
          {isToastSatire ? (
            <div className="toast-patent-plate">
              <EditorialArt
                src="/art/technically-bollocks/toast-002/bread-apparatus.svg"
                alt="Patent engraving of a bowler-hatted gentleman presenting a geared toaster with a weather display, beside a small ordinary toaster."
                caption="The ordinary toaster, at right, has no weather forecast."
                kind="ORIGINAL TORTOISE ILLUSTRATION / PIP"
                width={1200}
                height={640}
              />
            </div>
          ) : null}
          {article.thesis ? (
            <aside className="article-thesis" aria-label="Article thesis">
              <p className="eyebrow">THE THESIS</p>
              <p>{article.thesis}</p>
            </aside>
          ) : null}
          {isIntelligenceFeature ? <IntelligenceFeature /> : article.sections.map((section) => (
            <section
              key={section.heading}
              className={
                section.heading.startsWith('Act ') ? 'magazine-act' : undefined
              }
            >
              {isToastSatire && section.heading === toastReleaseHeading ? (
                <div className="correspondence-margin-anchor">
                  <aside className="correspondence-margin-box toast-release" aria-labelledby="toast-release-title">
                    <p className="eyebrow">FICTIONAL RELEASE NOTES</p>
                    <h2 id="toast-release-title">{toastReleaseHeading}</h2>
                    <ul>{toastReleaseNotes.map((note) => <li key={note}>{note}</li>)}</ul>
                  </aside>
                </div>
              ) : <h2>{section.heading}</h2>}
              {section.sound ? (
                <figure className="article-sound">
                  <figcaption><strong>{section.sound.caption}</strong> <span>{section.sound.description}</span></figcaption>
                  <audio controls preload="none" aria-label={section.sound.label} src={sitePath(section.sound.src)} />
                  <details><summary>See the rule</summary><code>{section.sound.rule}</code></details>
                  {section.sound.workbench ? (
                    <a className="read-link" href={sitePath(section.sound.workbench)}>Open the Late Shift workbench ↗</a>
                  ) : null}
                </figure>
              ) : null}

              {section.blocks ? (
                section.blocks.map((block, index) => {
                  if (block.type === 'question') {
                    return <p key={index} className="correspondence-question"><strong>Toolglass:</strong> {block.text}</p>;
                  }
                  if (block.type === 'editor_note') {
                    return <aside key={index} className="correspondence-note" aria-label="Editorial note"><strong>Editorial note.</strong> {withReferences(block.text)}</aside>;
                  }
                  if (block.type === 'quote') {
                    return <blockquote key={`${section.heading}-${index}`}>{block.text}</blockquote>;
                  }
                  if (block.type === 'figure' && block.figure) {
                    return <div className="article-closing-plate" key={index}><EditorialArt {...block.figure} kind={block.figure.kind ?? "THE TORTOISE"} /></div>;
                  }
                  if (block.type === 'margin_note') {
                    return (
                      <div className="correspondence-margin-anchor" key={index}>
                        <aside className="correspondence-margin-box" aria-label={block.marginLabel}>
                          <p className="eyebrow">{block.marginLabel}</p>
                          {block.figure && <figure className="article-margin-diagram"><img src={sitePath(block.figure.src)} alt={block.figure.alt} width={block.figure.width} height={block.figure.height} loading="lazy" /><figcaption>{block.figure.caption}</figcaption></figure>}
                          {block.marginExamples?.map(({label, code}) => (
                            <div className="margin-code" key={label}>
                              <strong>{label}</strong>
                              <pre><code>{code}</code></pre>
                            </div>
                          ))}
                          {block.text && <p>{block.text}</p>}
                          {block.marginFacts && (
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                              {block.marginFacts.map(({ label, detail }) => (
                                <li key={label} style={{ marginTop: '0.55em' }}><strong>{label}:</strong> {detail}</li>
                              ))}
                            </ul>
                          )}
                          {block.marginSource && <a href={block.marginSource.href}>{block.marginSource.label} ↗</a>}
                        </aside>
                      </div>
                    );
                  }
                  if (block.type === 'pullquote') {
                    return (
                      <MagazinePullQuote
                        key={`${section.heading}-${index}`}
                        quote={block.text}
                        attribution={block.attribution}
                        emphasis={block.emphasis}
                      />
                    );
                  }
                  if (block.type === 'code') {
                    return (
                      <pre key={`${section.heading}-${index}`}>
                        <code>{block.text}</code>
                      </pre>
                    );
                  }
                  return <p key={`${section.heading}-${index}`}>{isCorrespondence && index === section.blocks?.findIndex((item) => item.type === 'paragraph') && <strong>Mark Tarver: </strong>}{withArticleLinks(block.text)}</p>;
                })
              ) : (
                section.paragraphs.flatMap((paragraph, i) => [
                  <p key={paragraph}>{paragraph.includes("[[s") ? withArticleLinks(paragraph) : paragraph}</p>,
                  ...(section.table && i + 1 === section.table.afterParagraphs ? [
                    <div className="article-table" key={section.table.caption}>
                      <table>
                        <caption>{section.table.caption}</caption>
                        <thead><tr>{section.table.headers.map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
                        <tbody>{section.table.rows.map(([label, ...cells]) => (
                          <tr key={label}><th scope="row">{label}</th>{cells.map((cell, j) => (
                            <td key={j}>{cell}</td>
                          ))}</tr>
                        ))}</tbody>
                      </table>
                    </div>,
                  ] : []),
                ])
              )}
              {isOpeningSatire && section.heading === 'Has anyone asked the machine?' ? (
                <div className="correspondence-margin-anchor">
                  <aside className="correspondence-margin-box satire-museum" aria-labelledby="satire-museum-title">
                    <p className="eyebrow">THE SILICON CIRCUS</p>
                    <h3 id="satire-museum-title">The OpenAI Museum of Unforced Errors</h3>
                    <p><em>Admission included in your subscription. Usage limits may apply.</em></p>
                    <ol>
                      {machineMuseum.map((item, i) => (
                        <li key={item.title}>
                          <h4>{item.title}</h4>
                          {item.paras.map((paragraph) => <p key={paragraph}>{paragraph.includes("[[s") ? withArticleLinks(paragraph) : paragraph}</p>)}
                          {museumLinks[i] ? <a href={museumLinks[i]?.href}>Source ↗<span className="sr-only">: {item.title}</span></a> : null}
                        </li>
                      ))}
                    </ol>
                    <p><em>The museum is currently expanding. Please excuse the ongoing Work.</em></p>
                  </aside>
                </div>
              ) : null}
              {section.diagram ? <AnvilDiagram diagram={section.diagram} /> : null}
              {section.pullQuote ? (
                <MagazinePullQuote
                  quote={
                    typeof section.pullQuote === 'string'
                      ? section.pullQuote
                      : section.pullQuote.quote
                  }
                  attribution={
                    typeof section.pullQuote === 'string'
                      ? undefined
                      : section.pullQuote.attribution
                  }
                />
              ) : null}
            </section>
          ))}

          {isOpeningSatire ? (
            <section className="satire-coda" aria-labelledby="satire-coda-title">
              <h2 id="satire-coda-title">An unsolicited contribution from the Silicon Circus</h2>
              <p>During the writing of this article, ChatGPT interrupted proceedings to invite us to advertise on ChatGPT.</p>
              <figure>
                <img src={sitePath('/art/technically-bollocks/advertising-interruption.webp')} width="716" height="208" loading="lazy"
                  alt="A ChatGPT banner reading ‘Create your first ChatGPT ad in minutes’ covers part of the draft Museum of Unforced Errors." />
                <figcaption>ChatGPT’s own invitation to create an advert, captured over the draft.</figcaption>
              </figure>
              <p>We reproduce the screenshot without further comment, having reluctantly concluded that reality is now outperforming our satire.</p>
            </section>
          ) : null}
          {isToastSatire ? <ToastDocumentary /> : null}
          {!isIntelligenceFeature && !isToastSatire && article.sources.length > 0 ? (
            <>
              {isOpeningSatire ? <details className="satire-receipts"><summary>The receipts</summary><p>{article.sourcesIntro}</p><ul>{article.sources.map((source) => <li key={source.href}><a href={source.href}>{source.label} ↗</a></li>)}</ul></details> : <>
              <h2>{article.sourcesHeading ?? 'Research & sources'}</h2>
              <p>
                {article.sourcesIntro ??
                  'This is an argument grounded in cited primary rules and research. Sources below support the factual claims; where the piece moves from evidence to inference, it says so.'}
              </p>
              <ul>
                {article.sources.map((source) => (
                  <li key={source.href} id={source.id ? sourceId(source.id) : undefined}>
                    <a href={source.href}>{source.label}{source.after ? '' : ' ↗'}</a>
                    {source.also && <> and <a href={source.also.href}>{source.also.label}</a></>}
                    {source.after}
                  </li>
                ))}
              </ul>
              </>}
            </>
          ) : null}

          {letters ? <FurtherCorrespondence entries={letters} /> : null}

          {article.relatedReading?.length ? (
            <section className="related-reading" aria-labelledby="related-reading-title">
              <p className="eyebrow">FROM THE TOOLGLASS DESK</p>
              <h2 id="related-reading-title">Read more</h2>
              <ul>
                {article.relatedReading.map((item) => (
                  <li key={item.href}>
                    <a href={sitePath(item.href)}>{item.title} <span aria-hidden="true">↗</span></a>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
          <div className="article-nav">
            <a href={sitePath('/articles')}>← Back to articles</a>
          </div>

          <div className="support-prompt">
            <p className="eyebrow">KEEPING THE DESK OPEN</p>
            <p>
              Toolglass is a small independent publication about software,
              technology and the ideas growing around them.
            </p>
            <a className="read-link" href="https://ko-fi.com/matmusmeows">
              Support Toolglass ↗
            </a>
          </div>
          <ArticleShare title={article.title} url={articleUrl} hearts={heartService ? { origin: heartService, article: `articles/${article.slug}` } : undefined} />
        </article>

        {marginPlate ? <div className="article-margin-figure">{marginPlate}</div> : null}

        {articleNotes}
      </div>
    </>
  );
}
