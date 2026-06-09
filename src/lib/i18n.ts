import type { Locale } from "@/types/content";

export const locales: Locale[] = ["pt-BR", "en", "ar"];
export const defaultLocale: Locale = "pt-BR";

export function isRtl(locale: Locale) {
  return locale === "ar";
}