'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Monitor, Moon, Settings, Sun } from 'lucide-react';
import type { ThemePreference } from './theme';

type Locale = 'en' | 'de';

const labels = {
  en: {
    settings: 'Settings',
    appearance: 'Appearance',
    language: 'Language',
    system: 'System',
    light: 'Light',
    dark: 'Dark',
  },
  de: {
    settings: 'Einstellungen',
    appearance: 'Darstellung',
    language: 'Sprache',
    system: 'System',
    light: 'Hell',
    dark: 'Dunkel',
  },
} as const;

const themeOptions: { value: ThemePreference; icon: typeof Sun }[] = [
  { value: 'system', icon: Monitor },
  { value: 'light', icon: Sun },
  { value: 'dark', icon: Moon },
];

const languageOptions: { value: Locale; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'de', label: 'Deutsch' },
];

type PanelProps = {
  locale: Locale;
  theme: ThemePreference;
  onThemeChange: (theme: ThemePreference) => void;
  onLocaleChange: (locale: Locale) => void;
  /** Larger touch targets for the mobile menu. */
  size?: 'sm' | 'lg';
};

const optionBase =
  'inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500';
const optionActive =
  'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-200';
const optionIdle =
  'text-gray-600 hover:bg-gray-100 hover:text-[#001B3F] dark:text-slate-300 dark:hover:bg-slate-700/60 dark:hover:text-white';

/** The two setting groups (appearance + language); used in the desktop popover and inline in the mobile menu. */
export function SettingsPanel({ locale, theme, onThemeChange, onLocaleChange, size = 'sm' }: PanelProps) {
  const t = labels[locale];
  const id = useId();
  const pad = size === 'lg' ? 'px-3 py-2.5 text-sm' : 'px-2 py-1.5 text-sm';
  const groupClass = 'flex gap-1 rounded-xl bg-gray-100/80 p-1 dark:bg-slate-800/80';
  const headingClass = 'mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-slate-400';

  return (
    <div className="space-y-4">
      <div>
        <p id={`${id}-appearance`} className={headingClass}>
          {t.appearance}
        </p>
        <div role="group" aria-labelledby={`${id}-appearance`} className={groupClass}>
          {themeOptions.map(({ value, icon: Icon }) => (
            <button
              key={value}
              type="button"
              aria-pressed={theme === value}
              onClick={() => onThemeChange(value)}
              className={`${optionBase} ${pad} ${theme === value ? optionActive : optionIdle}`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden />
              {t[value]}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p id={`${id}-language`} className={headingClass}>
          {t.language}
        </p>
        <div role="group" aria-labelledby={`${id}-language`} className={groupClass}>
          {languageOptions.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              lang={value}
              aria-pressed={locale === value}
              onClick={() => locale !== value && onLocaleChange(value)}
              className={`${optionBase} ${pad} ${locale === value ? optionActive : optionIdle}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Desktop navbar: gear button that opens a popover with the settings panel. */
export default function SettingsMenu(props: Omit<PanelProps, 'size'>) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const t = labels[props.locale];

  useEffect(() => {
    if (!open) return;
    // Move focus into the popover (to the selected appearance option) for keyboard users.
    const first = panelRef.current?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]');
    first?.focus({ preventScroll: true });

    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onBlur={(e) => {
        // Close when keyboard focus leaves the menu entirely.
        if (open && e.relatedTarget && !wrapperRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
          open
            ? 'bg-orange-100 text-orange-800 dark:bg-orange-500/20 dark:text-orange-200'
            : 'text-[#001B3F] hover:bg-gray-100 dark:hover:bg-slate-700/60'
        }`}
      >
        <Settings className="h-[18px] w-[18px]" aria-hidden />
        <span className="sr-only">{t.settings}, {t.language}: </span>
        <span>{props.locale.toUpperCase()}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id={panelId}
            role="group"
            aria-label={t.settings}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-72 rounded-xl border border-gray-100 bg-white/95 p-4 shadow-card-hover backdrop-blur-md"
          >
            <SettingsPanel {...props} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
