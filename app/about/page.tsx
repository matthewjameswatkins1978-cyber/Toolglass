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
          <h2 id="how-we-make-it">How we make Toolglass</h2>
          <p>
            <a href={sitePath('/articles/one-man-two-ais-and-a-bedroom-in-anglesey/')}>One man, two AIs and a bedroom in Anglesey</a>
            {' '}is the story of this magazine: who makes it, what we get wrong, and what we ask of the reader.
          </p>
          <p>
            We also make our own creative computing tools. <a href={sitePath('/simon/')}>SIMON</a>
            {' '}is our programming language; we use it to make inspectable illustrations and interactive
            experiments for the magazine. Our own work is identified as such, rather than presented as an independent review.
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
