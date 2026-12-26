'use client';

import { useState } from 'react';

const VIDEO_ID = 'sES21srrK8o';
const VIDEO_TITLE = 'Bildung als Zukunftsrendite - Digital Science Foundation';

const TEXT = {
  en: {
    heading: 'Education as a return on the future',
    intro: 'A video about the Digital Science Foundation (in German).',
    play: 'Play video',
    notice: 'Playing the video loads content from YouTube (Google) and transfers data to them.',
    privacy: 'Privacy policy',
    privacyHref: '/privacy/',
  },
  de: {
    heading: 'Bildung als Zukunftsrendite',
    intro: 'Ein Video über die Digital Science Foundation.',
    play: 'Video abspielen',
    notice: 'Beim Abspielen werden Inhalte von YouTube (Google) geladen und Daten dorthin übertragen.',
    privacy: 'Datenschutzerklärung',
    privacyHref: '/de/privacy/',
  },
};

/** Click-to-load YouTube embed: nothing is requested from YouTube before the visitor clicks. */
export default function VideoSection({ lang }: { lang: 'en' | 'de' }) {
  const [playing, setPlaying] = useState(false);
  const t = TEXT[lang];

  return (
    <section id="video" aria-labelledby="video-heading" className="scroll-mt-24 bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto grid items-center gap-8 md:grid-cols-[1fr_auto] md:gap-12">
        <div>
        <h2 id="video-heading" className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
          {t.heading}
        </h2>
        <p className="text-base sm:text-lg text-gray-600">{t.intro}</p>
        <p className="mt-4 text-sm text-gray-500">
          {t.notice}{' '}
          <a href={t.privacyHref} className="underline hover:text-gray-700">
            {t.privacy}
          </a>
        </p>
        </div>
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[18rem] overflow-hidden md:w-72 rounded-2xl bg-[#1a1f2e] shadow-lg">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
              title={VIDEO_TITLE}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              ref={(el) => el?.focus()}
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${t.play}: ${VIDEO_TITLE}`}
              className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-orange-500"
            >
              <img
                src="/images/video-bildung-zukunftsrendite.jpg"
                alt=""
                width={540}
                height={720}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span aria-hidden className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0066FF] text-2xl text-white shadow-lg pl-1">▶</span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
