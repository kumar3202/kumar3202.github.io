import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects, projectBySlug } from "../../data/projects";
import ProjectPage from "./project-page";

/** Every project with a write-up becomes a route at build time. */
export function generateStaticParams() {
    return projects.filter((p) => p.page).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = projectBySlug(slug);
    if (!project?.page) return {};
    return {
        title: `${project.name} — Kumara Swamy Padari`,
        description: project.page.tagline,
        openGraph: { title: project.name, description: project.page.tagline },
    };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = projectBySlug(slug);
    if (!project?.page) notFound();
    return <ProjectPage project={project} />;
}
