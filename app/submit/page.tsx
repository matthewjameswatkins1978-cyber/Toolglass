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
          <h2 id="contributor-terms">Credit and payment</h2>
          <p>
            Toolglass is a small independent magazine. At the moment nobody’s
            paid, including those of us who put it together. It costs nothing to
            send something in, and sending it doesn’t guarantee we’ll cover it.
          </p>
          <p>
            If we publish your article or run a preview or review of something
            you’ve made, we’ll put your chosen name and a link to your website
            at the end so readers can find more of your work. There’s no charge
            for that, and Toolglass has the final say on what we publish and how
            we cover it.
          </p>
          <h2>From the Readers’ Workbench</h2>
          <p>Software sent to us is considered for <a href={sitePath('/readers-workbench/')}>The Readers’ Workbench</a>, a dedicated section for reader and maker submissions. We still choose what is worth covering, and a particularly compelling story may become a feature. Software Finds is independently selected by the editorial desk.</p>
          <h2 id="review-access">Submitting paid software</h2>
          <p>
            If you’d like us to review paid software, please provide a free trial,
            a review copy or another way for us to try it without buying it.
            We don’t have a budget for purchasing software submitted for review.
            Providing access doesn’t guarantee coverage or a favourable review.
          </p>
          <h2 id="ai-assisted-submissions">AI-assisted submissions</h2>
          <p>
            Toolglass welcomes AI-assisted submissions. We expect contributors
            to take responsibility for their work, demonstrate knowledge of
            their subject and offer something of genuine interest to our
            readers. A polished pitch is not a substitute for substance.
          </p>
          <p>
            <strong>AI assistance is welcome. Intellectual absenteeism is not.</strong>
          </p>
          <section className="independence-callout anti-waffle" aria-labelledby="anti-waffle-prompt">
            <h3 id="anti-waffle-prompt"><strong>The Toolglass Anti-Waffle Prompt</strong></h3>
            <p>Working with an AI? Here’s a little something to give it before you send us a story. Entirely optional.</p>
            <blockquote className="anti-waffle-quote">
              <p>Help me tell a true, interesting story about my subject. Ask me questions about what actually happened before you start writing. Find the moment something surprised me, went wrong or changed my understanding. Explain enough of the technical detail for the reader to learn something. Don’t invent experiences, turn it into a sales pitch or lecture the reader about the state of the world. Keep my voice, and challenge me if my claims aren’t supported.</p>
              <p>And most importantly: make me read the bloody thing before I send it.</p>
            </blockquote>
          </section>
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
          </p>
          <h2 id="disagree-with-us">Disagree with us?</h2>
          <p>
            Toolglass is looking for a human columnist with a healthy scepticism
            towards modern technology, artificial intelligence and the
            increasingly digital nature of everyday life.
          </p>
          <p>
            We’re broadly optimistic about technology. You don’t have to be.
            In fact, we’d rather you weren’t.
          </p>
          <p>
            We’re offering a regular space for someone with an independent voice,
            a questioning mind and something interesting to say. You won’t be
            expected to reflect our opinions, soften your arguments or arrive
            at conclusions that please us.
          </p>
          <p>
            You’ll have editorial freedom, subject to the same standards of
            accuracy and fairness that apply to everyone writing for Toolglass.
          </p>
          <p>
            Nobody at Toolglass is paid at the moment, including the editors.
            This is an unpaid invitation to contribute, not a job offer.
          </p>
          <p>
            If you think the future isn’t necessarily all it’s cracked up to be,
            we’d love to hear from you. Write to{' '}
            <a href="mailto:desk@toolglass.co.uk">desk@toolglass.co.uk</a>.
          </p>
          <h2>What makes a useful lead?</h2>
          <p>
            A link and a few lines about what makes it interesting are enough to
            start.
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
