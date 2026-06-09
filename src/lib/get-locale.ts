import { defaultLocale, locales } from "@/lib/i18n";
import type { Locale } from "@/types/content";

export function getLocale(locale: string): Locale {
  return locales.includes(locale as Locale) ? (locale as Locale) : defaultLocale;
}