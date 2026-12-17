import { en } from "./en";
import { ja } from "./ja";
import { de } from "./de";
import { es } from "./es";
import { zh } from "./zh";
import type { Locale, LocaleOption, TranslationBundle } from "./types";

export type {
  Locale,
  LocaleOption,
  TranslationBundle,
  ServiceSlug,
  IndustrySlug,
  ProductId,
  CaseStudyId,
  BlogSlug,
  ResearchPaperId,
  JobId,
} from "./types";

export const LOCALES: LocaleOption[] = [
  { code: "en", shortLabel: "EN", nativeName: "English", englishName: "English" },
  { code: "ja", shortLabel: "日本語", nativeName: "日本語", englishName: "Japanese" },
  { code: "de", shortLabel: "DE", nativeName: "Deutsch", englishName: "German" },
  { code: "es", shortLabel: "ES", nativeName: "Español", englishName: "Spanish" },
  { code: "zh", shortLabel: "中文", nativeName: "简体中文", englishName: "Chinese" },
];

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  en,
  ja,
  de,
  es,
  zh,
};

export const DEFAULT_LOCALE: Locale = "en";

export function isSupportedLocale(value: unknown): value is Locale {
  return (
    value === "en" ||
    value === "ja" ||
    value === "de" ||
    value === "es" ||
    value === "zh"
  );
}
