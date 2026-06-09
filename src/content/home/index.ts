import { homeContentAr } from "@/content/home/ar";
import { homeContentEn } from "@/content/home/en";
import { homeContentPtBr } from "@/content/home/pt-BR";
import type { Locale, HomeContent } from "@/types/content";

export const homeContentByLocale: Record<Locale, HomeContent> = {
  "pt-BR": homeContentPtBr,
  en: homeContentEn,
  ar: homeContentAr,
};