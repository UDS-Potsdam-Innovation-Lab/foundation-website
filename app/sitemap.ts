import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

const BASE = 'https://ds-foundation.de';
const PAGES = [
  '', 'what-we-do', 'programs', 'ecosystem', 'funding', 'get-involved',
  'global', 'support', 'team', 'values', 'contact', 'imprint', 'privacy',
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((p) => {
    const path = p ? `/${p}/` : '/';
    const dePath = p ? `/de/${p}/` : '/de/';
    return [
      { url: BASE + path, alternates: { languages: { en: BASE + path, de: BASE + dePath } } },
      { url: BASE + dePath, alternates: { languages: { en: BASE + path, de: BASE + dePath } } },
    ];
  });
}
