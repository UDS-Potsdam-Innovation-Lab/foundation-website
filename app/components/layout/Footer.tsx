'use client';

import Link from 'next/link';
import { useTranslation } from '../../../[locales]/useTranslation';
import { usePathname } from 'next/navigation';

const Footer = () => {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  const currentLocale = segments[0] === 'de' ? 'de' : 'en';

  const t = useTranslation(currentLocale);

  const footerLinks = [
    {
      title: currentLocale === 'de' ? 'Schnellzugriff' : 'Quick Links',
      links: [
        { name: t.navbar.home, href: currentLocale === 'en' ? '/' : `/${currentLocale}` },
        { name: currentLocale === 'de' ? t.navbar.about : 'About Us', href: currentLocale === 'en' ? '/team' : `/${currentLocale}/team` },
        { name: currentLocale === 'de' ? 'Leitgedanken' : t.navbar.values, href: currentLocale === 'en' ? '/values' : `/${currentLocale}/values` },
        { name: currentLocale === 'en' ? 'Get Involved' : 'Engagement', href: currentLocale === 'en' ? '/support' : `/${currentLocale}/support` },
        { name: currentLocale === 'en' ? 'Funding' : 'Förderprogramme', href: currentLocale === 'en' ? '/funding' : `/${currentLocale}/funding` },
        { name: t.navbar.ecosystem, href: currentLocale === 'en' ? '/ecosystem' : `/${currentLocale}/ecosystem` },
        { name: t.navbar.team, href: currentLocale === 'en' ? '/team' : `/${currentLocale}/team` },
      ],
    },
    {
      title: currentLocale === 'de' ? 'Ressourcen' : 'Resources',
      links: [
        {
          name: currentLocale === 'de' ? 'German UDS Website' : 'German UDS Website',
          href: 'https://german-uds.de',
        },
        {
          name: currentLocale === 'de' ? 'Steuervorteile Übersicht' : 'Tax Benefits Overview',
          href: '/tax-benefits.pdf',
        },
      ],
    },
    {
      title: (
        currentLocale === 'de' ? 'Kontakt' : 'Contact'
      ),
      links: [
        { name: 'Email', href: 'mailto:office@foundation.german-uds.de' },
        { name: 'Phone', href: 'tel:+493319689220' },
        { name: t.footer.contact, href: currentLocale === 'en' ? '/contact' : `/${currentLocale}/contact` },
      ],
    },
  ];

  return (
    <footer className="bg-[#1f2937] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <img
              loading="lazy"
              decoding="async"
              src="/UDS_foundation_logo_neg-on-DarkBlue_rgb.png"
              alt="German University of Digital Science Foundation"
              className="h-10 w-auto mb-4"
            />
            <p className="text-sm text-white">
              {t.footer.description}
            </p>
          </div>
          {footerLinks.map((section, index) => (
            <div key={index}>
              <h4 className="text-sm font-semibold mb-4 text-white">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    {link.href.startsWith('mailto:') || link.href.startsWith('tel:') ? (
                      <a href={link.href} className="text-sm text-white hover:text-orange-300">
                        {link.name}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-sm text-white hover:text-orange-300">
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 pt-8 border-t border-white/30 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-center text-white">
            © {new Date().getFullYear()} German University of Digital Science Foundation. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href={currentLocale === 'en' ? '/privacy' : `/${currentLocale}/privacy`} className="text-sm text-white hover:text-orange-300">
              {t.footer.privacy}
            </Link>
            <span className="text-white">|</span>
            <Link href={currentLocale === 'en' ? '/imprint' : `/${currentLocale}/imprint`} className="text-sm text-white hover:text-orange-300">
              {t.footer.imprint}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
