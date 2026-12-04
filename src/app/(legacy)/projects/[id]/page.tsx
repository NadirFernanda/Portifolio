import { notFound, redirect } from "next/navigation";
import { projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export default async function LegacyProjectRedirect({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!projects.some((project) => project.id === id)) notFound();
  redirect(`/en/projects/${id}`);
}
