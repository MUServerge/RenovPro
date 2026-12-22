"use client";

import { usePathname } from "next/navigation";
import { langOf, translate, type Lang, type T } from "./i18n";

export function useT(): { t: T; lang: Lang } {
  const lang = langOf(usePathname() ?? "");
  return { lang, t: (s) => translate(lang, s) };
}
