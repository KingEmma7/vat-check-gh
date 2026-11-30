import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Suspense } from 'react';
import './globals.css';
import { LanguageProvider } from '@/lib/i18n';
import { Header, Footer } from '@/components/ui/shell';
import Offline from '@/components/offline';
import { SITE_URL } from '@/lib/seo';

const instrumentSans = localFont({
  src: [
    {
      path: '../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2',
      weight: '400',
    },
    {
      path: '../node_modules/@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2',
      weight: '600',
    },
  ],
  variable: '--instrument-sans',
});
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'VAT Check GH | Your digital VAT, explained', template: '%s | VAT Check GH' },
  description:
    'Check Ghana’s official digital merchant list, estimate VAT and understand charges on foreign digital services.',
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: 'website',
    siteName: 'VAT Check GH',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'VAT Check GH. Check Ghana digital VAT.',
      },
    ],
  },
  icons: { icon: '/brand-mark.svg' },
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#f4f5ed' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={instrumentSans.variable}>
      <body lang="en">
        <LanguageProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          <Offline />
          <main id="main">
            {/* Isolate streamed Flight children from host hydration replay in Next 15.
                https://github.com/react/react/issues/37584 */}
            <Suspense fallback={null}>{children}</Suspense>
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
