import type { Metadata } from 'next';

const BASE = 'https://ds-foundation.de';

type Entry = { en: [string, string]; de: [string, string] };

const PAGES: Record<string, Entry> = {
  'what-we-do': {
    en: ['What we do', 'How the Digital Science Foundation supports digital science, research and education.'],
    de: ['Was wir tun', 'Wie die Digital Science Foundation digitale Wissenschaft, Forschung und Bildung unterstützt.'],
  },
  programs: {
    en: ['Programs', 'Programs of the Digital Science Foundation.'],
    de: ['Programme', 'Programme der Digital Science Foundation.'],
  },
  ecosystem: {
    en: ['Ecosystem', 'The ecosystem around the Digital Science Foundation.'],
    de: ['Ökosystem', 'Das Ökosystem rund um die Digital Science Foundation.'],
  },
  funding: {
    en: ['Funding', 'Funding and financing of the Digital Science Foundation.'],
    de: ['Förderung', 'Förderung und Finanzierung der Digital Science Foundation.'],
  },
  'get-involved': {
    en: ['Get involved', 'Ways to get involved with the Digital Science Foundation.'],
    de: ['Mitmachen', 'So können Sie sich in der Digital Science Foundation engagieren.'],
  },
  global: {
    en: ['Global', 'International reach of the Digital Science Foundation.'],
    de: ['International', 'Internationale Ausrichtung der Digital Science Foundation.'],
  },
  support: {
    en: ['Support us', 'Support the work of the Digital Science Foundation.'],
    de: ['Unterstützen', 'Unterstützen Sie die Arbeit der Digital Science Foundation.'],
  },
  team: {
    en: ['Team', 'The people behind the Digital Science Foundation.'],
    de: ['Team', 'Die Menschen hinter der Digital Science Foundation.'],
  },
  values: {
    en: ['Values', 'The values and beliefs of the Digital Science Foundation.'],
    de: ['Werte', 'Die Werte und Überzeugungen der Digital Science Foundation.'],
  },
  contact: {
    en: ['Contact', 'Get in touch with the Digital Science Foundation.'],
    de: ['Kontakt', 'Nehmen Sie Kontakt mit der Digital Science Foundation auf.'],
  },
  imprint: {
    en: ['Imprint', 'Legal notice of the Digital Science Foundation.'],
    de: ['Impressum', 'Impressum der Digital Science Foundation.'],
  },
  privacy: {
    en: ['Privacy', 'Privacy policy of the Digital Science Foundation.'],
    de: ['Datenschutz', 'Datenschutzerklärung der Digital Science Foundation.'],
  },
};

export function pageMeta(slug: string, lang: 'en' | 'de'): Metadata {
  const [title, description] = PAGES[slug][lang];
  const en = slug ? `/${slug}/` : '/';
  const de = slug ? `/de/${slug}/` : '/de/';
  const self = lang === 'de' ? de : en;
  return {
    title,
    description,
    alternates: { canonical: BASE + self, languages: { en: BASE + en, de: BASE + de, 'x-default': BASE + en } },
    openGraph: { title, description, url: BASE + self, locale: lang === 'de' ? 'de_DE' : 'en_US' },
  };
}

export function homeMeta(lang: 'en' | 'de'): Metadata {
  const description =
    lang === 'de'
      ? 'Die Digital Science Foundation unterstützt digitale Wissenschaft, Forschung und Bildung.'
      : 'The Digital Science Foundation supports digital science, research and education.';
  const self = lang === 'de' ? '/de/' : '/';
  return {
    description,
    alternates: { canonical: BASE + self, languages: { en: BASE + '/', de: BASE + '/de/', 'x-default': BASE + '/' } },
    openGraph: { title: 'Digital Science Foundation', description, url: BASE + self, locale: lang === 'de' ? 'de_DE' : 'en_US' },
  };
}
