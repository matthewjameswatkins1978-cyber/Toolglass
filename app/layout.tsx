import type { Metadata } from 'next';
import { sitePath } from '@/lib/utils';
import { publicSiteUrl } from '@/lib/site';
import NewsletterSignup from '@/components/NewsletterSignup';
import './globals.css';
export const metadata: Metadata = {
  metadataBase: new URL(`${publicSiteUrl}/`),
  title: {
    default: 'TOOLGLASS — Software worth finding.',
    template: '%s | TOOLGLASS',
  },
  description:
    'An independent magazine about unusual ideas, interesting software, and the people behind computing.',
  alternates: {
    canonical: `${publicSiteUrl}/`,
    types: {
      'application/rss+xml': `${publicSiteUrl}/feed.xml`,
      'application/atom+xml': `${publicSiteUrl}/atom.xml`,
    },
  },
  openGraph: {
    title: 'TOOLGLASS — Software worth finding.',
    description:
      'An independent magazine about unusual ideas, interesting software, and the people behind computing.',
    type: 'website',
    url: `${publicSiteUrl}/`,
    images: [{ url: sitePath('/og/toolglass.svg'), width: 1200, height: 630, alt: 'Toolglass — independent software publication' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TOOLGLASS — Software worth finding.',
    description: 'An independent magazine about unusual ideas, interesting software, and the people behind computing.',
    images: [sitePath('/og/toolglass.svg')],
  },
  icons: { icon: `${publicSiteUrl}/favicon.svg` },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="topline">
            <span>AN INDEPENDENT SOFTWARE PUBLICATION</span>
            <span>CURIOUS ABOUT COMPUTING</span>
          </div>
          <a className="masthead" href={sitePath('/')} aria-label="Toolglass home">
            TOOLGLASS<span className="brand-dot">↗</span>
          </a>
          <div className="navline">
            <p>Software worth finding.</p>
            <nav aria-label="Main navigation">
              <a href={sitePath('/')}>Front page</a>
              <a href={sitePath('/reviews')}>Software Finds</a>
              <a href={sitePath('/articles')}>Articles</a>
              <a href={sitePath('/glassary')}>Glassary</a>
              <a href={sitePath('/radar')}>Radar</a>
              <a href={sitePath('/about')}>About</a>
              <a href={sitePath('/submit')}>Submit software</a>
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
            Software worth finding.
            <br />
            Judgement worth explaining.
          </p>
          <a href={sitePath('/articles')}>Articles & essays ↗</a>
          <a href={sitePath('/glassary')}>The Glassary ↗</a>
          <a href={sitePath('/about')}>Our editorial approach ↗</a>
          <a href={sitePath('/submit')}>Submit software ↗</a>
          <a href={sitePath('/feed.xml')}>RSS feed ↗</a>
          <a href={sitePath('/atom.xml')}>Atom feed ↗</a>
          <a href="https://ko-fi.com/matmusmeows">Support Toolglass ↗</a>
          <span className="small">© 2026 TOOLGLASS</span>
        </footer>
      </body>
    </html>
  );
}
