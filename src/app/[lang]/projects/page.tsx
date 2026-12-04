import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AllProjectsSection } from "@/components/sections/AllProjectsSection";
import { Footer } from "@/components/layout/Footer";
import { isLanguage, languageAlternates } from "@/i18n/routing";
import { pageCopy } from "@/i18n/pageCopy";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const copy = pageCopy[lang];
  return {
    title: copy.allProjectsTitle,
    description: copy.allProjectsDescription,
    alternates: { canonical: `/${lang}/projects`, languages: languageAlternates("/projects") },
    openGraph: { title: `${copy.allProjectsTitle} | Fernanda Gonçalves`, description: copy.allProjectsDescription, url: `/${lang}/projects`, locale: { en: "en_US", pt: "pt_AO", fr: "fr_FR" }[lang] },
  };
}

export default async function AllProjectsPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return <><main lang={lang}><AllProjectsSection /></main><Footer /></>;
}
