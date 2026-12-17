import { commonRoomInvite, editorialEmail, publicSiteUrl } from '@/lib/site';
import { sitePath } from '@/lib/utils';

export const metadata = {
  alternates: { canonical: publicSiteUrl + '/submit/' },
  title: 'Write to the Editorial Desk',
  description:
    'Send Toolglass software or hardware, article pitches, letters, discoveries and Glassery suggestions by email or Discord.',
};

export default function SubmitSoftware() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">THE EDITORIAL DESK / LETTERS & SUBMISSIONS</p>
        <h1>Write to us.</h1>
        <p className="dek">
          Made something interesting? Found something extraordinary? Have something to say?
          Curiosity is a perfectly adequate qualification.
        </p>
      </div>
      <section className="article-grid">
        <div className="prose">
          <h2>Send a private email</h2>
          <p>
            Write to <a href={`mailto:${editorialEmail}`}>{editorialEmail}</a>.
            Send software or hardware for us to look at, pitch an article, suggest
            a Glassery entry or tell us what you think. No Discord or GitHub account needed.
          </p>
          <h2>Post in the Common Room</h2>
          <p>
            The Common Room is Toolglass’s new Discord community. You can talk
            about a story, post a letter for other readers to see, or submit a
            find, experiment or article idea in the relevant channel.
          </p>
          <p>
            <a href={commonRoomInvite}>Join the Common Room on Discord ↗</a>
          </p>
          <h2>Pitch an article</h2>
          <p>
            An overlooked piece of engineering, a strange subject worth taking
            seriously, or something personal that changed how you think about
            technology: any of those could be a Toolglass article. It doesn’t
            have to be about you. A good explanation of how something works is
            a story in its own right.
          </p>
          <p>
            Don’t flatten the technical bits. Use the proper names for things,
            and explain the ones a reader needs to follow you. A small worked
            example, a diagram or a link to the original work can do more than
            a paragraph of throat-clearing.
          </p>
          <p>
            A few lines are enough for a pitch. Tell us what caught your
            attention and what you’d like the reader to come away knowing.
            Toolglass has the final say on edits and publication.
          </p>
          <h2>What makes a useful lead?</h2>
          <p>
            A link and a few lines about what makes it interesting are enough to
            start. Submissions are free and don’t guarantee coverage or publication.
          </p>
          <p>
            If you already use GitHub, you can also leave a public lead in the{' '}
            <a href="https://github.com/matthewjameswatkins1978-cyber/Toolglass/issues">
              Toolglass issue tracker ↗
            </a>
            .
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
          <p className="eyebrow">AT THE DESK</p>
          <dl className="facts">
            <div>
              <dt>Letters</dt>
              <dd>Tell us what you think, or point out something we missed.</dd>
            </div>
            <div>
              <dt>Submissions</dt>
              <dd>Send a software or hardware find, an article pitch or a strange little discovery.</dd>
            </div>
            <div>
              <dt>Keep to yourself</dt>
              <dd>Passwords, private repository access and confidential material.</dd>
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
