import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { memes, getMemeQuote, type Meme } from '../data/memes';
import { localizeCity } from './cities';
import { translations, type Locale } from './translations';

export interface DisplayMeme {
  id: string;
  quote: string;
  source: string;
  emoji: string;
}

interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: keyof typeof translations.en, vars?: Record<string, string | number>) => string;
  city: (name: string) => string;
  stageTypeLabel: (type: keyof typeof translations.en.stageType) => string;
  statusLabel: (status: keyof typeof translations.en.status) => string;
  currentMeme: DisplayMeme;
  footerMeme: string;
  getMemeById: (id: string) => Meme | undefined;
}

const I18nContext = createContext<I18nContextValue | null>(null);

const STORAGE_KEY = 'le-tour-locale';

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return Object.entries(vars).reduce(
    (str, [key, val]) => str.replaceAll(`{${key}}`, String(val)),
    template,
  );
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'fr' || stored === 'en') return stored;
    return navigator.language.startsWith('fr') ? 'fr' : 'en';
  });
  const [memeIndex, setMemeIndex] = useState(0);
  const [footerIndex, setFooterIndex] = useState(0);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.lang = next;
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMemeIndex((i) => (i + 1) % memes.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFooterIndex((i) => (i + 1) % translations[locale].footerMemes.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => {
    const dict = translations[locale];
    const meme = memes[memeIndex];

    return {
      locale,
      setLocale,
      t: (key, vars) => {
        const val = dict[key];
        if (typeof val === 'string') return interpolate(val, vars);
        return key;
      },
      city: (name) => localizeCity(name, locale),
      stageTypeLabel: (type) => dict.stageType[type],
      statusLabel: (status) => dict.status[status],
      currentMeme: {
        id: meme.id,
        quote: getMemeQuote(meme, locale),
        source: meme.source,
        emoji: meme.emoji,
      },
      footerMeme: dict.footerMemes[footerIndex],
      getMemeById: (id) => memes.find((m) => m.id === id),
    };
  }, [locale, setLocale, memeIndex, footerIndex]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}