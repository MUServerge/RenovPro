import { EN } from "./en";

/*
 * Two languages. French is the source: every text in the code is French and
 * `en.ts` maps it to English. A text missing from `en.ts` stays French.
 * English pages live under /site/en/… (see middleware.ts).
 */
export type Lang = "fr" | "en";

export const langOf = (pathname: string): Lang => (/^\/site\/en(\/|$)/.test(pathname) ? "en" : "fr");

export const translate = (lang: Lang, s: string) => (lang === "en" ? (EN[s] ?? s) : s);

/** Site path in the given language: /site/x → /site/en/x. Other paths are left alone. */
export const localize = (lang: Lang, href: string) => {
  if (!/^\/site(\/|#|$)/.test(href)) return href;
  const bare = href.replace(/^\/site\/en(?=\/|#|$)/, "/site");
  return lang === "en" ? bare.replace(/^\/site/, "/site/en") : bare;
};

export type T = (s: string) => string;
