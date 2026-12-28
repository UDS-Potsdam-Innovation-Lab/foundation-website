'use client';

import { useState } from 'react';

const VIDEOS = {
  return: {
    id: 'sES21srrK8o',
    title: 'Bildung als Zukunftsrendite - Digital Science Foundation',
    poster: '/images/video-bildung-zukunftsrendite.jpg',
    posterSize: [540, 720],
    en: {
      heading: 'Education as a return on the future',
      intro: 'A video about the Digital Science Foundation (in German).',
    },
    de: {
      heading: 'Bildung als Zukunftsrendite',
      intro: 'Ein Video über die Digital Science Foundation.',
    },
  },
  funding: {
    id: 'h9niFjwF0-E',
    title: 'Warum digitale Hochschulbildung Förderung verdient',
    poster: '/images/video-foerderung-hochschulbildung.jpg',
    posterSize: [404, 720],
    en: {
      heading: 'Why digital higher education deserves support',
      intro: 'A video on why funding digital higher education matters (in German).',
    },
    de: {
      heading: 'Warum digitale Hochschulbildung Förderung verdient',
      intro: 'Ein Video darüber, warum sich die Förderung digitaler Hochschulbildung lohnt.',
    },
  },
};

const TEXT = {
  en: {
    play: 'Play video',
    notice: 'Playing the video loads content from YouTube (Google) and transfers data to them.',
    privacy: 'Privacy policy',
    privacyHref: '/privacy/',
  },
  de: {
    play: 'Video abspielen',
    notice: 'Beim Abspielen werden Inhalte von YouTube (Google) geladen und Daten dorthin übertragen.',
    privacy: 'Datenschutzerklärung',
    privacyHref: '/de/privacy/',
  },
};

/** Click-to-load YouTube embed: nothing is requested from YouTube before the visitor clicks. */
export default function VideoSection({
  lang,
  video = 'return',
}: {
  lang: 'en' | 'de';
  video?: keyof typeof VIDEOS;
}) {
  const [playing, setPlaying] = useState(false);
  const clip = VIDEOS[video];
  const t = { ...TEXT[lang], ...clip[lang] };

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
              src={`https://www.youtube-nocookie.com/embed/${clip.id}?autoplay=1&rel=0`}
              title={clip.title}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              ref={(el) => el?.focus()}
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${t.play}: ${clip.title}`}
              className="group absolute inset-0 h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-orange-500"
            >
              <img
                src={clip.poster}
                alt=""
                width={clip.posterSize[0]}
                height={clip.posterSize[1]}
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
