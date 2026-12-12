import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';
export const metadata = { title: 'About Toolglass: independent UK computing magazine', description: 'Discover independent writing about software, artificial intelligence, computing history and the people behind technology.', alternates: { canonical: publicSiteUrl + '/about/' } };
export default function About() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">ABOUT TOOLGLASS / OUR METHOD</p>
        <h1>
          Curiosity first.
          <br />
          The verdict can wait.
        </h1>
        <p className="dek">
          Toolglass is an independent UK computing magazine about unusual ideas, interesting
          software and the people behind computing. We publish when a piece is
          worth sharing, not to fill an edition.
        </p>
      </div>
      <section className="about-manifesto" aria-labelledby="manifesto">
        <p className="eyebrow about-manifesto-label">TOOLGLASS EDITORIAL</p>
        <div className="about-manifesto-copy">
          <h2 id="manifesto">The Toolglass Manifesto</h2>
          <p className="about-manifesto-dek">{"Machines, minds and other curiosities."}</p>
          <p>{"Toolglass exists for the pleasure of discovery, the beauty of invention and the joy of making things."}</p>
          <p>{"We are fascinated by computing, artificial intelligence, music, art, language, design and the wonderfully unexpected places where they intersect. We appreciate technology not merely for what it does, but for what it allows us to imagine, express and create."}</p>
          <p>{"We are independent, politically nonpartisan and beholden to no ideology. Our sympathies lie with curiosity, creativity, cultural richness and the free exploration of ideas."}</p>
          <p>{"We believe enthusiasm need not come at the expense of critical thought, nor intelligence at the expense of humour. We have a healthy appetite for satire, absurdity and the puncturing of pretension. We prefer to punch upwards, but nobody is entirely beyond the reach of a well-aimed joke, including ourselves."}</p>
          <p>{"We celebrate the ingenious, the eccentric, the overlooked and the experimental. We reserve the right to ridicule the ridiculous, question the fashionable and call nonsense by its proper name."}</p>
          <p>{"We would rather ask an interesting question than repeat a fashionable answer. We would rather make something peculiar than reproduce something ordinary."}</p>
          <p>{"Above all, Toolglass is a celebration of intelligence, imagination and invention, wherever they may be found."}</p>
          <p className="about-manifesto-close"><strong>{"Take ideas seriously. Take ourselves considerably less so."}</strong></p>
        </div>
      </section>
      <section className="article-grid">
        <div className="prose">
          <h2>Software, people and ideas.</h2>
          <p>
            A small project can solve a large irritation. An ambitious project
            can make a promise it cannot yet keep. Both deserve careful
            attention. Our job is to explain the idea, show where it fits, and
            make the limits visible.
          </p>
          <p>
            Features, histories, profiles, perspectives and experiments sit alongside
            Software Finds. A find can stand on its own without a score, a
            recommendation or a promise that we will test it later.
          </p>
          <h2 id="evidence">Evidence is part of the article.</h2>
          <p>
            The label tells you what work has actually happened. It is not a
            score, an endorsement or a guarantee.
          </p>
          <div className="method-grid">
            <div>
              <span className="badge">SCOUTED</span>
              <h2>Worth a look</h2>
              <p>
                Identified through public project material. Claims are
                attributed; hands-on behaviour remains unverified.
              </p>
            </div>
            <div>
              <span className="badge">INSPECTED</span>
              <h2>Looked beneath</h2>
              <p>
                A bounded inspection of source, documentation or release
                material, with the inspected revision and findings recorded. Not
                a runtime test.
              </p>
            </div>
            <div>
              <span className="badge">TESTED</span>
              <h2>Actually tried</h2>
              <p>
                Executed a stated task on a named version and environment. The
                article records results, failures and the limits of that test.
              </p>
            </div>
            <div>
              <span className="badge">BUILD BLOCKED</span>
              <h2>A result, too</h2>
              <p>
                A documented build failure is still evidence. We report the
                version, environment and boundary rather than turning a blocked
                launch into a runtime verdict.
              </p>
            </div>
          </div>
          <h2>What a find should tell you</h2>
          <p>
            What it does, what makes it interesting, who might care and where to
            find the creator or project. If we tried it, we say what we tried
            and where the test stops. Radar tracks earlier signals; a tip from
            a reader or an AI scout does not have to become a published piece.
          </p>
          <h2>A small following is a lead, not a verdict.</h2>
          <p>
            “Under 500★” follows projects found with fewer than 500 GitHub
            stars. The opening discovery counts come from our first scouting
            list on 5 September 2026 and are preserved as snapshots. They are
            not live totals, and popularity is not a measure of quality.
          </p>
          <h2>Independence, without theatre.</h2>
          <p>
            These opening notes contain no paid placements or affiliate links.
            Any future sponsorship or commercial relationship belongs beside the
            relevant article. Paying for attention must never buy the
            conclusion.
          </p>
          <h2 id="support">Support Toolglass</h2>
          <div className="support-prompt">
            <p>
              Toolglass is free to read. If you would like to help keep the
              magazine running, you can support the publication on{' '}
              <a href="https://ko-fi.com/matmusmeows">Ko-fi ↗</a>.
            </p>
            <p className="small">
              Support is optional and does not affect our evidence or
              editorial decisions.
            </p>
          </div>
          <p>
            If we ever use an affiliate link, it may earn Toolglass a commission.
            It will not affect a test, wording or publication
            decision.
          </p>
          <h2 id="reader-privacy">Reader privacy</h2>
          <p>
            We use Cloudflare Web Analytics to count visits and see how pages
            load. It does not use cookies or follow readers across websites.
            {' '}<a href="https://developers.cloudflare.com/web-analytics/data-metrics/data-origin-and-collection/">
              What Cloudflare measures ↗
            </a>
          </p>
          <h2>Corrections belong in the record.</h2>
          <p>
            When a material claim changes or proves wrong, we will update the
            article with a dated explanation. We distinguish an upstream change
            from an error in our own reporting.
          </p>
          <a className="read-link" href={sitePath('/reviews')}>
            Browse Software Finds ↗
          </a>
        </div>
        <aside>
          <p className="eyebrow">FROM THE EVIDENCE ARCHIVE</p>
          <dl className="facts">
            <div>
              <dt>Evidence-backed pieces</dt>
              <dd>
                Spaghetti tested; Atlas inspected with focused harness tests;
                TermAI blocked before launch.
              </dd>
            </div>
            <div>
              <dt>Evidence available today</dt>
              <dd>
                Dated Toolglass receipts, bounded test results and linked public
                project material. Private history contents stay out of the
                publication.
              </dd>
            </div>
          </dl>
        </aside>
      </section>
    </>
  );
}
