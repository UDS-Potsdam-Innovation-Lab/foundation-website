'use client';

import { ReactNode, useRef } from 'react';
import { MotionConfig, motion, useScroll, useSpring, useTransform } from 'framer-motion';

/** Respect the OS "reduce motion" setting for every framer-motion animation. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Thin reading-progress bar at the very top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-[110] h-[3px] w-full origin-left bg-gradient-to-r from-orange-600 to-orange-400"
      style={{ scaleX }}
    />
  );
}

/** Slow parallax drift for a hero background (moves slower than the page). */
export function ParallaxBg({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  return (
    <div ref={ref} className={className}>
      <motion.div className="absolute inset-0" style={{ y, scale }}>
        {children}
      </motion.div>
    </div>
  );
}
