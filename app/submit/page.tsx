import { commonRoomInvite, editorialEmail, publicSiteUrl } from '@/lib/site';
import { sitePath } from '@/lib/utils';

export const metadata = {
  alternates: { canonical: publicSiteUrl + '/submit/' },
  title: 'Write to the Editorial Desk',
  description:
    'Send Toolglass a letter, a software find or an article pitch by email or through our Discord Common Room.',
};

export default function SubmitSoftware() {
  return (
    <>
      <div className="page-intro">
        <p className="eyebrow">THE EDITORIAL DESK / LETTERS & SUBMISSIONS</p>
        <h1>Write to us.</h1>
        <p className="dek">
          Found something unusual? Have a story idea, a correction or something
          to add to an article? We’d like to hear from you.
        </p>
      </div>
      <section className="article-grid">
        <div className="prose">
          <h2>Send a private email</h2>
          <p>
            Write to <a href={`mailto:${editorialEmail}`}>{editorialEmail}</a>.
            Send a letter, pitch an article, suggest software for us to look at,
            or just tell us what you think. You don’t need a Discord or GitHub
            account.
          </p>
          <h2>Post in the Common Room</h2>
          <p>
            The Common Room is Toolglass’s new Discord community. You can talk
            about a story, post a letter for other readers to see, or submit a
            software find or article idea in the relevant channel.
          </p>
          <p>
            <a href={commonRoomInvite}>Join the Common Room on Discord ↗</a>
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
              <dd>Send a software find, an article pitch or a person worth talking to.</dd>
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
