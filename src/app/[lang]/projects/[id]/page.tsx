import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectDetailClient } from "@/app/projects/[id]/ProjectDetailClient";
import { localizeProject } from "@/data/projectDetailCopy";
import { isLanguage, languageAlternates, languages } from "@/i18n/routing";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fernandagoncalves.dev";

export function generateStaticParams() {
  return languages.flatMap((lang) => projects.map((project) => ({ lang, id: project.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; id: string }> }): Promise<Metadata> {
  const { lang, id } = await params;
  if (!isLanguage(lang)) return {};
  const baseProject = projects.find((project) => project.id === id);
  if (!baseProject) return {};
  const project = localizeProject(baseProject, lang);
  const path = `/projects/${id}`;
  const ogImage = project.images.thumbnail ? `${SITE_URL}${project.images.thumbnail}` : `${SITE_URL}/images/og-image.jpg`;
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: `/${lang}${path}`, languages: languageAlternates(path) },
    openGraph: { title: `${project.name} | Fernanda Gonçalves`, description: project.description, url: `/${lang}${path}`, locale: { en: "en_US", pt: "pt_AO", fr: "fr_FR" }[lang], images: [{ url: ogImage, alt: project.name }] },
    twitter: { card: "summary_large_image", title: `${project.name} | Fernanda Gonçalves`, description: project.description, images: [ogImage] },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ lang: string; id: string }> }) {
  const { lang, id } = await params;
  if (!isLanguage(lang)) notFound();
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return <div lang={lang}><ProjectDetailClient project={project} /></div>;
}
