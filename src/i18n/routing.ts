import type { Language } from "./translations";

export const languages: Language[] = ["en", "pt", "fr"];

export function isLanguage(value: string): value is Language {
  return languages.includes(value as Language);
}

export function languageFromPath(pathname: string): Language {
  const firstSegment = pathname.split("/")[1];
  return isLanguage(firstSegment) ? firstSegment : "en";
}

export function localizedPath(pathname: string, language: Language): string {
  const withoutLocale = pathname.replace(/^\/(en|pt|fr)(?=\/|$)/, "") || "/";
  if (withoutLocale.startsWith("/admin") || withoutLocale.startsWith("/api")) return `/${language}`;
  return `/${language}${withoutLocale === "/" ? "" : withoutLocale}`;
}

export function languageAlternates(path = "") {
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fernandagoncalves.dev";
  return {
    en: `${origin}/en${path}`,
    pt: `${origin}/pt${path}`,
    fr: `${origin}/fr${path}`,
    "x-default": `${origin}/en${path}`,
  };
}
