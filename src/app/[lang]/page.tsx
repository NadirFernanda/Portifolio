import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { showTestimonials } from "@/lib/server/testimonialFeature";
import { isLanguage, languageAlternates } from "@/i18n/routing";
import type { Language } from "@/i18n/translations";

const metadataCopy: Record<Language, { title: string; description: string; locale: string }> = {
  en: { title: "Fernanda Gonçalves | Computer Engineer", description: "Computer engineer building web platforms, APIs and Linux infrastructure for healthcare, education, connectivity and mining.", locale: "en_US" },
  pt: { title: "Fernanda Gonçalves | Engenheira Informática", description: "Engenheira informática que desenvolve plataformas web, APIs e infraestrutura Linux para saúde, ensino, conectividade e mineração.", locale: "pt_AO" },
  fr: { title: "Fernanda Gonçalves | Ingénieure informatique", description: "Ingénieure informatique développant des plateformes web, des API et une infrastructure Linux pour la santé, l'enseignement et les entreprises.", locale: "fr_FR" },
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLanguage(lang)) return {};
  const copy = metadataCopy[lang];
  return {
    title: { absolute: copy.title },
    description: copy.description,
    alternates: { canonical: `/${lang}`, languages: languageAlternates() },
    openGraph: { title: copy.title, description: copy.description, url: `/${lang}`, locale: copy.locale },
  };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();
  return (
    <>
      <main lang={lang}>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        {showTestimonials() && <TestimonialsSection />}
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
