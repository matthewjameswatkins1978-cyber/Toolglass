import { sitePath } from '@/lib/utils';

export const metadata = {
  title: 'Submit software',
  description:
    'Send Toolglass a lead about interesting software, a curious idea or someone whose work deserves a closer look.',
};

export default function SubmitSoftware() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">THE EDITORIAL DESK / SUBMISSIONS</p>
        <h1>
          Send us something
          <br />
          worth finding.
        </h1>
        <p className="dek">
          Send us an unusual project, a piece of computing history, or someone
          whose work deserves a closer look. Submissions are free.
        </p>
      </div>
      <section className="article-grid">
        <div className="prose">
          <h2>What makes a useful lead?</h2>
          <p>
            Send a public source and a short note about what makes it
            interesting and who might care. A submission is a lead, not a
            promise of coverage, testing or publication.
          </p>
          <p>
            Until a dedicated inbox exists, the practical route is the public{' '}
            <a href="https://github.com/matthewjameswatkins1978-cyber/Toolglass/issues">
              Toolglass repository issues page ↗
            </a>
            . Please include the project link and avoid sending credentials or
            private material.
          </p>
          <div className="independence-callout">
            <strong>Ads can buy space. They cannot buy editorial favour.</strong>
          </div>
          <h2>Affiliate disclosure</h2>
          <p>
            If a future article contains an affiliate link, it may earn
            Toolglass a commission. That relationship will not affect the
            reporting, wording or publication decision.
          </p>
          <a className="read-link" href={sitePath('/about#evidence')}>
            Read our evidence standard ↗
          </a>
        </div>
        <aside>
          <p className="eyebrow">SUBMISSION RECEIPT / KEEP IT USEFUL</p>
          <dl className="facts">
            <div>
              <dt>Standard route</dt>
              <dd>Free, public submission</dd>
            </div>
            <div>
              <dt>Useful ingredients</dt>
              <dd>Project link, version, problem solved and intended audience</dd>
            </div>
            <div>
              <dt>Editorial promise</dt>
              <dd>Payment cannot change the evidence or publication decision</dd>
            </div>
            <div>
              <dt>Do not send</dt>
              <dd>Credentials, private repositories or confidential material</dd>
            </div>
          </dl>
          <a className="read-link" href={sitePath('/reviews')}>
            Browse Software Finds ↗
          </a>
        </aside>
      </section>
    </>
  );
}
