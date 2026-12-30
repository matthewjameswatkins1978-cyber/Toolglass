import { publicSiteUrl } from '@/lib/site';
import { articles } from '@/content/articles-all';
import { sitePath } from '@/lib/utils';
import { localWorkshop } from '@/content/local-workshop';

export const metadata = {
  alternates: { canonical: publicSiteUrl + '/articles/' },
  title: 'Artificial intelligence, software and computing articles',
  description:
    'Long-form Toolglass writing about software, AI, creative technology and the ideas around them.',
};

export default function ArticlesPage() {
  const workshopArticles = articles.filter(({ slug }) => Object.hasOwn(localWorkshop.pieces, slug));
  const otherArticles = articles.filter(({ slug }) => !Object.hasOwn(localWorkshop.pieces, slug));
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">ESSAYS / {articles.length} PUBLISHED</p>
        <h1>
          Software has consequences.
          <br />
          Let&apos;s talk about them.
        </h1>
        <p className="dek">
          Long-form writing from the Toolglass desk: ideas, arguments, histories
          and working theories from the edges of computing.
        </p>
        <p><a className="read-link" href={sitePath('/simon/')}>Programmes you can see — creative experiments made with SIMON ↗</a></p>
      </div>

      <section className="section" id="local-workshop" aria-labelledby="local-workshop-title">
        <div className="section-title">
          <h2 id="local-workshop-title">{localWorkshop.title}</h2>
        </div>
        <p className="dek">
          The good stuff built in parts of the UK the tech pages rarely visit.
          We want to know what people built,
          why they built it that way and what happened when they switched it on.
          You don&apos;t need a local postcode.
        </p>
        <div className="recent-grid">
          {workshopArticles.map((article) => (
            <a className="story" href={sitePath(`/articles/${article.slug}`)} key={article.slug}>
              <p className="eyebrow">{localWorkshop.pieces[article.slug]}</p>
              <h3>{article.title}</h3>
              <p>{article.summary}</p>
              <span className="story-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
      <div className="review-list">
        {otherArticles.map((article, index) => (
          <a
            className="review-item"
            href={sitePath(`/articles/${article.slug}`)}
            key={article.slug}
          >
            <div className="eyebrow">
              {String(index + 1).padStart(2, '0')} / {article.kicker}
              <br />
              {article.publishedDate}
            </div>
            <div>
              <h2>{article.title}</h2>
              <p>{article.subtitle}</p>
              <p className="review-meta">
                {article.byline} · {article.readingTime}
              </p>
            </div>
            <span className="badge">{article.kicker.startsWith('SATIRE /') ? 'SATIRE' : 'ESSAY'} ↗</span>
          </a>
        ))}
      </div>
    </>
  );
}
