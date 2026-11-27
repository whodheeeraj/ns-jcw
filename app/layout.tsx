import type { Metadata } from 'next';
import { Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { SiteNav } from '@/components/SiteNav';
import { SiteFooter } from '@/components/SiteFooter';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-plex-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ns-jcw.com'),
  title: {
    default: 'JCW — Clean vehicles, engineered in Japan',
    template: '%s · JCW',
  },
  description:
    "Japan's first vehicle washing machine maker, since 1947. Train, bus, truck, taxi and parts washing systems — designed in Tokyo, supported in India.",
  keywords: [
    'train wash',
    'bus wash',
    'truck wash',
    'vehicle washing machine',
    'JCW',
    'Nihon Sharyou Senjouki',
    'Shinkansen wash',
  ],
  openGraph: {
    title: 'JCW — Clean vehicles, engineered in Japan',
    description:
      "Japan's first vehicle washing machine maker. Since 1947. Tokyo engineering, Gurugram support.",
    type: 'website',
    siteName: 'JCW',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'JCW — Clean vehicles, engineered in Japan',
    description: "Japan's first vehicle washing machine maker. Since 1947.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <SiteNav />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Nihon Sharyou Senjouki Co., Ltd.',
              alternateName: 'JCW',
              foundingDate: '1947',
              url: 'https://ns-jcw.com',
              description:
                "Japan's first vehicle washing machine manufacturer, designing and building train, bus, truck, taxi and parts washing systems.",
              address: [
                {
                  '@type': 'PostalAddress',
                  streetAddress: '1-29-4 Chuo, Edogawa-ku',
                  addressLocality: 'Tokyo',
                  postalCode: '132-0021',
                  addressCountry: 'JP',
                },
                {
                  '@type': 'PostalAddress',
                  streetAddress: '8F, Unit 820, 821 & 827, Spaze Platinum Tower, Sector 47',
                  addressLocality: 'Gurugram',
                  addressRegion: 'Haryana',
                  postalCode: '122018',
                  addressCountry: 'IN',
                },
              ],
              telephone: '+91-124-4215350',
              email: 'jcw-india@ns-jcw.co.jp',
            }),
          }}
        />
      </body>
    </html>
  );
}
