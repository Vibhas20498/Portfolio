import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { ContactSection } from "@/components/ContactSection";
import { ProjectDetailView } from "@/components/ProjectDetailView";
import { getProjectBySlug, projectsData } from "@/data/projects";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found — Vibhas Kadam",
    };
  }

  return {
    title: `${project.title} — Vibhas Kadam Portfolio`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = projectsData.findIndex((p) => p.slug === project.slug);
  const nextProject = projectsData[(currentIdx + 1) % projectsData.length];

  return (
    <>
      <Navbar />
      <ProjectDetailView project={project} nextProject={nextProject} />
      <ContactSection />
    </>
  );
}
