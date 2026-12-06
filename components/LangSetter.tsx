'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Static export uses one root layout, so set <html lang> per route on the client.
export default function LangSetter() {
  const pathname = usePathname();
  useEffect(() => {
    const isDe = pathname === '/de' || pathname.startsWith('/de/');
    document.documentElement.lang = isDe ? 'de' : 'en';
  }, [pathname]);
  return null;
}
