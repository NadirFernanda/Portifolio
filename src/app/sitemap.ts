import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { languageAlternates, languages } from "@/i18n/routing";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fernandagoncalves.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", ...projects.map((project) => `/projects/${project.id}`)];
  return paths.flatMap((path) => languages.map((lang) => ({
    url: `${SITE_URL}/${lang}${path}`,
    alternates: { languages: languageAlternates(path) },
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/projects" ? 0.8 : 0.7,
  })));
}
