import type { Metadata } from "next";
import { headers } from "next/headers";
import { translate, type Lang, type T } from "./i18n";

// Language of the request, set by the middleware for /site/en/… addresses.
export async function getLang(): Promise<Lang> {
  return (await headers()).get("x-rp-lang") === "en" ? "en" : "fr";
}

export async function getT(): Promise<{ t: T; lang: Lang }> {
  const lang = await getLang();
  return { lang, t: (s) => translate(lang, s) };
}

/** `export const generateMetadata = pageMeta("À propos")` */
export const pageMeta = (title: string) => async (): Promise<Metadata> => {
  const { t } = await getT();
  return { title: t(title) };
};
