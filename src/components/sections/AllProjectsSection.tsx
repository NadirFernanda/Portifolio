"use client";

import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/projects";
import { useTranslation } from "@/i18n/LanguageContext";
import { pageCopy } from "@/i18n/pageCopy";

export function AllProjectsSection() {
  const { lang, t } = useTranslation();
  const copy = pageCopy[lang];

  return (
    <section className="min-h-screen bg-surface px-4 pb-24 pt-32">
      <div className="mx-auto max-w-6xl">
        <Link href={`/${lang}#projects`} className="mb-10 inline-block text-sm text-muted hover:text-primary">
          ← {copy.backToFeatured}
        </Link>
        <SectionHeader label={t.projects.label} title={copy.allProjectsTitle} description={copy.allProjectsDescription} />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}
