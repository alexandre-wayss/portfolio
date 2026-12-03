import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CadernoProject } from "@/components/CadernoProject";
import { projectUrl } from "@/content/caderno";
import { projects } from "@/content/data";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

// Export the four known projects as standalone HTML pages.
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function projectFromParams(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await projectFromParams(params);
  return {
    title: `${project.name} · Alexandre Wayss`,
    description: project.subtitle.pt,
    alternates: { canonical: projectUrl(project.slug) },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  return <CadernoProject project={await projectFromParams(params)} />;
}
