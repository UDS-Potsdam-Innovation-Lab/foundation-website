import type { Metadata } from 'next';
import { homeMeta } from '@/lib/page-meta';

export const metadata: Metadata = homeMeta('de');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
