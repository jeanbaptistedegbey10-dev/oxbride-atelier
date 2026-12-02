import { DEFAULT_LANG, type Lang, translations } from './locales';

export { DEFAULT_LANG, type Lang } from './locales';

const LANG_KEY = 'oxb-lang';

export function getLangFromParams(searchParams: { lang?: string }): Lang {
  const lang = searchParams.lang;
  if (lang && isValidLang(lang)) return lang;
  return DEFAULT_LANG;
}

export function getLangFromStorage(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const stored = window.localStorage.getItem(LANG_KEY);
    if (stored && isValidLang(stored as Lang)) return stored as Lang;
  } catch {}
  return DEFAULT_LANG;
}

export function setLangInStorage(lang: Lang): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {}
}

export function getLangFromHtml(): Lang {
  if (typeof document === 'undefined') return DEFAULT_LANG;
  const htmlLang = document.documentElement.lang as Lang;
  return isValidLang(htmlLang) ? htmlLang : DEFAULT_LANG;
}

export function isValidLang(lang: string): lang is Lang {
  return ['fr', 'de', 'en'].includes(lang);
}

export function t(key: string, lang: Lang): string {
  return translations[lang]?.[key] ?? translations[DEFAULT_LANG]?.[key] ?? key;
}

export function tPlural(key: string, lang: Lang, count: number): string {
  const template = translations[lang]?.[key] ?? translations[DEFAULT_LANG]?.[key] ?? key;
  return template.replace('{count}', String(count));
}

export function resolveLang(
  searchParamsLang: string | undefined,
  storedLang: Lang | null,
  htmlLang: Lang
): Lang {
  if (searchParamsLang && isValidLang(searchParamsLang)) return searchParamsLang;
  if (storedLang) return storedLang;
  return htmlLang;
}

/* ------------------------------------------------------------------ */
/*  Réactivité globale : store externe partagé + useSyncExternalStore  */
/*  Tous les composants consommant useLanguage() partagent le même    */
/*  état et se re-rendent immédiatement au clic et au changement d'URL */
/* ------------------------------------------------------------------ */

export const LANG_CHANGE_EVENT = 'oxb:lang-change';

let currentLang: Lang = DEFAULT_LANG;
const listeners = new Set<() => void>();

function emitChange(): void {
  listeners.forEach((listener) => listener());
}

export function subscribeLang(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getLangSnapshot(): Lang {
  return currentLang;
}

export function getServerLangSnapshot(): Lang {
  return DEFAULT_LANG;
}

export function setLangGlobal(lang: Lang): void {
  if (!isValidLang(lang)) return;
  currentLang = lang;
  setLangInStorage(lang);
  if (typeof document !== 'undefined') {
    document.documentElement.lang = lang;
  }
  emitChange();
}

export function initLangFromUrl(): void {
  if (typeof window === 'undefined') return;
  const params = new URLSearchParams(window.location.search);
  const urlLang = params.get('lang');
  if (urlLang && isValidLang(urlLang)) {
    currentLang = urlLang;
    setLangInStorage(urlLang);
    if (typeof document !== 'undefined') {
      document.documentElement.lang = urlLang;
    }
    emitChange();
    return;
  }
  const stored = getLangFromStorage();
  if (stored !== currentLang) {
    currentLang = stored;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = stored;
    }
    emitChange();
  }
}

export function useLanguageEffect(deps: unknown[] = []): void {
  // Kept for backward compatibility — no-op since the store handles reactivity.
  void deps;
}