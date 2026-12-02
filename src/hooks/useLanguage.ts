'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import {
  type Lang,
  subscribeLang,
  getLangSnapshot,
  getServerLangSnapshot,
  setLangGlobal,
  initLangFromUrl,
  t as translate,
  tPlural,
} from '@/lib/i18n/language';

export const LANG_CHANGE_EVENT = 'oxb:lang-change';

export function useLanguage() {
  const router = useRouter();
  const lang = useSyncExternalStore(subscribeLang, getLangSnapshot, getServerLangSnapshot);

  useEffect(() => {
    initLangFromUrl();
    const handlePopState = () => initLangFromUrl();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const setLang = useCallback(
    (nextLang: Lang) => {
      setLangGlobal(nextLang);
      window.dispatchEvent(new CustomEvent(LANG_CHANGE_EVENT, { detail: { lang: nextLang } }));
      router.push(`?lang=${nextLang}`, { scroll: false });
    },
    [router]
  );

  const t = useCallback((key: string) => translate(key, lang), [lang]);

  const tp = useCallback(
    (key: string, count: number) => tPlural(key, lang, count),
    [lang]
  );

  return { lang, setLang, t, tp, isHydrated: true, LANG_CHANGE_EVENT };
}