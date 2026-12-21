'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/**
 * Vector hero background (replaces the 800px raster image that looked blurry
 * when scaled to full screen). Sharp at any resolution, animated, and the
 * motion is disabled automatically via MotionConfig reducedMotion="user".
 */
const NODES = Array.from({ length: 36 }, (_, i) => {
  const a = (i / 36) * Math.PI * 2;
  const len = 40 + ((i * 37) % 70);
  const accent = i % 5 === 0;
  return {
    x1: 500 + Math.cos(a) * 262,
    y1: 500 + Math.sin(a) * 262,
    x2: 500 + Math.cos(a) * (262 + len),
    y2: 500 + Math.sin(a) * (262 + len),
    accent,
    delay: (i % 9) * 0.4,
  };
});

export default function HeroBackground() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const orbY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const cloudX = useTransform(scrollYProgress, [0, 1], ['0%', '-8%']);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-gradient-to-r from-[#5f93ab] via-[#7fa9bd] to-[#f2a65a]" />
      <div className="absolute -right-32 -top-32 h-[60vw] w-[60vw] rounded-full bg-orange-400/40 blur-3xl" />

      <div className="absolute inset-y-0 right-[-6%] flex items-center lg:right-[2%]">
      <motion.div
        className="relative aspect-square w-[min(120vh,70vw)]"
        style={{ y: orbY, scale: orbScale }}
      >
        <svg viewBox="0 0 1000 1000" className="h-full w-full" role="presentation">
          <defs>
            <radialGradient id="hb-orb" cx="40%" cy="35%" r="75%">
              <stop offset="0%" stopColor="#1d3a5f" />
              <stop offset="100%" stopColor="#0a1a33" />
            </radialGradient>
            <clipPath id="hb-clip"><circle cx="500" cy="500" r="250" /></clipPath>
            <filter id="hb-cloud" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" />
            </filter>
            <filter id="hb-shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>

          <circle cx="520" cy="530" r="250" fill="#0a1a33" opacity="0.35" filter="url(#hb-shadow)" />

          {/* circuit spokes, slowly rotating, nodes pulse */}
          <motion.g
            style={{ transformOrigin: '500px 500px' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 240, repeat: Infinity, ease: 'linear' }}
          >
            {NODES.map((n, i) => (
              <g key={i}>
                <line x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} stroke="#0f2744" strokeWidth="2" strokeLinecap="round" />
                <motion.circle
                  cx={n.x2}
                  cy={n.y2}
                  r={n.accent ? 7 : 5}
                  fill={n.accent ? '#f2762e' : '#0f2744'}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3.6, repeat: Infinity, delay: n.delay }}
                />
              </g>
            ))}
          </motion.g>

          <circle cx="500" cy="500" r="250" fill="url(#hb-orb)" />

          <g clipPath="url(#hb-clip)">
            {/* inner circuit rings */}
            <motion.g
              style={{ transformOrigin: '500px 500px' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}
              stroke="#3b6aa0" strokeOpacity="0.55" strokeWidth="1.5" fill="none"
            >
              <circle cx="500" cy="500" r="120" strokeDasharray="2 10" />
              <circle cx="500" cy="500" r="190" strokeDasharray="40 14 4 14" />
              <path d="M300 420 L380 420 L420 380 L420 300" />
              <path d="M700 580 L630 580 L590 620 L590 700" />
              <path d="M330 640 L400 640 L440 600" />
              <path d="M690 380 L620 380 L580 340" />
            </motion.g>
            {[...Array(14)].map((_, i) => (
              <circle key={i} cx={300 + ((i * 97) % 400)} cy={290 + ((i * 53) % 420)} r="3" fill={i % 3 === 0 ? '#f2762e' : '#6fa0d6'} opacity="0.8" />
            ))}
          </g>
        </svg>

        {/* clouds drifting inside the orb */}
        <motion.div className="absolute left-[25%] top-[25%] h-[50%] w-[50%] overflow-hidden rounded-full" style={{ x: cloudX }}>
          <motion.svg
            viewBox="0 0 500 500"
            className="absolute inset-0 h-full w-full"
            animate={{ x: ['-4%', '4%', '-4%'] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          >
            <g filter="url(#hb-cloud)" fill="#dbe8f3">
              <ellipse cx="170" cy="350" rx="130" ry="42" opacity="0.55" />
              <ellipse cx="300" cy="320" rx="110" ry="60" opacity="0.85" />
              <ellipse cx="340" cy="270" rx="70" ry="50" opacity="0.9" />
              <ellipse cx="230" cy="310" rx="70" ry="40" opacity="0.7" />
            </g>
          </motion.svg>
        </motion.div>
      </motion.div>
      </div>
    </div>
  );
}
