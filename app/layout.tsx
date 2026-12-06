import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import BackToTopButton from './components/ui/BackToTopButton';
import ErrorBoundary from './components/ErrorBoundary';
import LangSetter from '@/components/LangSetter';
import CookieBanner from '@/components/CookieBanner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'UDS Foundation',
  description: 'UDS Foundation Website',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-black focus:shadow-lg"
        >
          Skip to content / Zum Inhalt springen
        </a>
        <LangSetter />
        <ErrorBoundary>
          <Navbar />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <Footer />
          <CookieBanner />
          <BackToTopButton />
        </ErrorBoundary>
      </body>
    </html>
  );
} 