import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTopButton from './components/ui/BackToTopButton';
import ErrorBoundary from './components/ErrorBoundary';
import LangSetter from '@/components/LangSetter';
import CookieBanner from '@/components/CookieBanner';
import { MotionProvider, ScrollProgress } from './components/effects/ScrollEffects';
import { homeMeta } from '@/lib/page-meta';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL('https://ds-foundation.de'),
  title: { default: 'Digital Science Foundation', template: '%s | Digital Science Foundation' },
  description:
    'The Digital Science Foundation supports digital science, research and education.',
  openGraph: {
    type: 'website',
    siteName: 'Digital Science Foundation',
    title: 'Digital Science Foundation',
    description:
      'The Digital Science Foundation supports digital science, research and education.',
    images: ['/UDS_foundation_logo_pos_rgb.png'],
  },
  alternates: homeMeta('en').alternates,
  twitter: { card: 'summary' },
  icons: { icon: '/favicon.png' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Static export (GitHub Pages) cannot set HTTP headers, so the CSP is a meta tag. */}
        <meta
          httpEquiv="Content-Security-Policy"
          content="frame-src https://www.google.com https://www.gstatic.com https://maps.google.com https://maps.gstatic.com"
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:shadow-lg"
        >
          Skip to content / Zum Inhalt springen
        </a>
        <LangSetter />
        <ErrorBoundary>
          <MotionProvider>
          <ScrollProgress />
          <Navbar />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <CookieBanner />
          <BackToTopButton />
          </MotionProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
} 