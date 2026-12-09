import type { Metadata } from 'next';
import { pageMeta } from '@/lib/page-meta';

export const metadata: Metadata = pageMeta('privacy', 'de');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
