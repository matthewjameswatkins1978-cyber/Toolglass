import type { Metadata } from 'next';
import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';
import NewsletterSignup from '@/components/NewsletterSignup';
import MastheadWordmark from '@/components/MastheadWordmark';
import './globals.css';
const tagline = 'Machines, minds and other curiosities.';

export const metadata: Metadata = {
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: { 'msvalidate.01': '941FECC911A38A5E0E435CBB19345670' },
  },
  // Keep Google discovery open, with a short excerpt rather than unrestricted reuse in Search AI.
  // This is a Search preview setting, not a crawl, training, or archive restriction.
  robots: { googleBot: { 'max-snippet': 160 } },
  metadataBase: new URL(`${publicSiteUrl}/`),
  title: {
    default: `TOOLGLASS — ${tagline}`,
    template: '%s | TOOLGLASS',
  },
  description:
    'An independent magazine about unusual ideas, interesting software, and the people behind computing.',
  alternates: {
    // Canonical URLs are declared by each indexable page.
    types: {
      'application/rss+xml': `${publicSiteUrl}/feed.xml`,
      'application/atom+xml': `${publicSiteUrl}/atom.xml`,
    },
  },
  openGraph: {
    title: `TOOLGLASS — ${tagline}`,
    description:
      'An independent magazine about unusual ideas, interesting software, and the people behind computing.',
    type: 'website',
    url: `${publicSiteUrl}/`,
    images: [{ url: `${publicSiteUrl}/og/toolglass.svg`, width: 1200, height: 630, alt: 'Toolglass — independent computing magazine' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `TOOLGLASS — ${tagline}`,
    description: 'An independent magazine about unusual ideas, interesting software, and the people behind computing.',
    images: [`${publicSiteUrl}/og/toolglass.svg`],
  },
  icons: { icon: `${publicSiteUrl}/favicon.svg` },
};

function ChristmasWordmark() {
  return (
    <span data-christmas-masthead="" aria-hidden="true">
      TOOLGL<svg
        viewBox="0 0 64 78"
        focusable="false"
        style={{ width: '0.65em', height: '0.79em', verticalAlign: '-0.016em', display: 'inline-block' }}
      >
        <path fill="#185739" d="M32 12 50 36h-8l15 16H47l15 18H2l15-18H7l15-16h-8Z" />
        <path fill="#185739" d="M32 0l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" />
        <path fill="#31744a" d="M54 16l1.5 4.5 4.5 1.5-4.5 1.5-1.5 4.5-1.5-4.5-4.5-1.5 4.5-1.5Z" />
        <path fill="#8c2629" d="M27 69h10v7H27Z" />
        <circle fill="#df574f" cx="36" cy="30" r="3.6" />
        <circle fill="#df574f" cx="25" cy="46" r="3.8" />
        <circle fill="#df574f" cx="43" cy="58" r="4" />
      </svg>SS
    </span>
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  // The existing morning Pages build switches the print treatment on and off.
  const editionDate = new Date().toISOString().slice(0, 10);
  const christmasMasthead = editionDate >= '2026-12-24' && editionDate <= '2026-12-26';
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="topline">
            <span>AN INDEPENDENT MAGAZINE</span>
            <span>CURIOUS ABOUT CREATION</span>
          </div>
          <a className="masthead" href={sitePath('/')} aria-label="Toolglass home">
            {christmasMasthead ? <ChristmasWordmark /> : <MastheadWordmark />}<span className="brand-dot">↗</span>
          </a>
          <div className="navline">
            <p>{tagline}</p>
            <nav aria-label="Main navigation">
              <a href={sitePath('/')}>Front page</a>
              <a href={sitePath('/reviews')}>Software Finds</a>
              <a href={sitePath('/readers-workbench/')}>Readers’ Workbench</a>
              <a href={sitePath('/articles')}>Articles</a>
              <a href={sitePath('/glassary')}>Glassary</a>
              <a href={sitePath('/radar')}>Radar</a>
              <a href={sitePath('/about')}>About</a>
              <a href={sitePath('/submit')}>Write to us</a>
              <a href={sitePath('/#common-room-heading')}>The Common Room</a>
            </nav>
          </div>
        </header>
        <main id="main">{children}</main>
        <NewsletterSignup />
        <footer>
          <a className="footer-brand" href={sitePath('/')}>
            TOOLGLASS
          </a>
          <p>
            {tagline}
            <br />
            Judgement worth explaining.
          </p>
          <a href={sitePath('/articles')}>Articles & essays ↗</a>
          <a href={sitePath('/readers-workbench/')}>The Readers’ Workbench ↗</a>
          <a href={sitePath('/glassary')}>The Glassary ↗</a>
          <a href={sitePath('/simon/')}>Creative experiments with SIMON ↗</a>
          <a href={sitePath('/about')}>About our independent computing magazine ↗</a>
          <a href={sitePath('/about#reader-privacy')}>Reader privacy ↗</a>
          <a href={sitePath('/submit')}>Write to the editors ↗</a>
          <a href={sitePath('/#common-room-heading')}>The Common Room</a>
          <a href={sitePath('/feed.xml')}>RSS feed ↗</a>
          <a href={sitePath('/atom.xml')}>Atom feed ↗</a>
          <a href="https://mastodon.social/@toolglass" rel="me">Mastodon ↗</a>
          <a href="https://ko-fi.com/matmusmeows">Support Toolglass ↗</a>
          <span className="small">© 2026 TOOLGLASS</span>
        </footer>
        {process.env.TOOLGLASS_PUBLIC_URL === 'https://toolglass.co.uk' ? (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: 'd8e446b591e4450b8ed5e7439c599591' })}
          />
        ) : null}
      </body>
    </html>
  );
}
