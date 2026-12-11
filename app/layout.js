import './globals.css';
import Script from 'next/script';
import { SITE_URL, SITE_NAME, TTM_URL, GA_ID } from '../lib/site';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Coin Melt Value Calculator: Live Silver & Gold Coin Values | ${SITE_NAME}`, template: `%s | ${SITE_NAME}` },
  description: 'Live melt value of US and world coins: pre-1965 junk silver, 40% silver, war nickels, pennies, US gold, bullion, proof sets and Mexican, Canadian, British and other silver and gold coins at current spot prices.',
  openGraph: { siteName: SITE_NAME, type: 'website', images: [{ url: '/og/home.png', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', images: ['/og/home.png'] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Public+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>
        {children}
        <footer className="site-footer">
          <div className="wrap footer-inner">
            <span>Melt values use live spot prices and published coin specifications. They are not dealer offers.</span>
            <nav className="footer-nav" aria-label="Footer">
              <a href="/about/">About & FAQ</a>
              <a href="/about/#contact">Contact</a>
              <a href="/privacy/">Privacy</a>
              <a href="/junk-silver-calculator/">Junk Silver Calculator</a>
              <a href="/scrap-gold-silver-calculator/">Scrap Gold & Silver</a>
              <a href={TTM_URL}>TrackTheMint</a>
              <span>{SITE_NAME}</span>
            </nav>
          </div>
        </footer>
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/${GA_ID.startsWith('GTM-') ? 'gtm.js' : 'gtag/js'}?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());${GA_ID.startsWith('GTM-') ? '' : `gtag('config','${GA_ID}');`}`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
