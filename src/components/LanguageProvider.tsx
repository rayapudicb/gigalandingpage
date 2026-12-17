"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import {
  DEFAULT_LOCALE,
  isSupportedLocale,
  LOCALES,
  TRANSLATIONS,
  type Locale,
  type LocaleOption,
  type TranslationBundle,
} from "@/i18n";

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationBundle;
  locales: LocaleOption[];
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: TRANSLATIONS[DEFAULT_LOCALE],
  locales: LOCALES,
});

const STORAGE_KEY = "gigasys-locale";

const HTML_LANG_MAP: Record<Locale, string> = {
  en: "en",
  ja: "ja",
  de: "de",
  es: "es",
  zh: "zh-CN",
};

function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const langs = [...(navigator.languages || []), navigator.language].filter(Boolean);
  for (const raw of langs) {
    const base = raw.toLowerCase().split("-")[0];
    if (isSupportedLocale(base)) return base;
  }
  return DEFAULT_LOCALE;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    let initial: Locale = DEFAULT_LOCALE;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (isSupportedLocale(saved)) {
        initial = saved;
      } else {
        initial = detectBrowserLocale();
      }
    } catch {
      initial = DEFAULT_LOCALE;
    }
    setLocaleState(initial);
    document.documentElement.lang = HTML_LANG_MAP[initial];
    document.documentElement.setAttribute("data-locale", initial);
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = HTML_LANG_MAP[next];
    document.documentElement.setAttribute("data-locale", next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage restriction
    }
  }, []);

  const t = useMemo(() => TRANSLATIONS[locale], [locale]);

  useEffect(() => {
    const pageTitle = t.meta.pageTitles[pathname];
    if (pageTitle) {
      document.title = pageTitle;
      return;
    }
    if (pathname.startsWith("/services/")) {
      const slug = pathname.replace("/services/", "") as keyof typeof t.servicesPage.items;
      const item = t.servicesPage.items[slug];
      if (item) {
        document.title = `${item.title} | ${t.nav.brandName}`;
        return;
      }
    }
    if (pathname.startsWith("/industries/")) {
      const slug = pathname.replace("/industries/", "") as keyof typeof t.industriesPage.items;
      const item = t.industriesPage.items[slug];
      if (item) {
        document.title = `${item.title} | ${t.nav.brandName}`;
        return;
      }
    }
    document.title = t.meta.siteTitle;
  }, [pathname, t]);

  const value = useMemo(
    () => ({ locale, setLocale, t, locales: LOCALES }),
    [locale, setLocale, t]
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
