import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projectsData } from "@/data/projectData";
import { ProjectCaseStudyClient } from "@/components/projects/ProjectCaseStudyClient";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} — Case Study`,
    description: project.tagline,
    openGraph: { title: `${project.title} — Case Study`, description: project.tagline },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return <ProjectCaseStudyClient project={project} />;
}