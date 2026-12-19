import { notFound } from "next/navigation"
import type { Metadata } from "next"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { ProjectDetail } from "@/components/projects/project-detail"
import { GUIDED_PROJECTS } from "@/lib/projects-data"

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = GUIDED_PROJECTS.find((p) => p.slug === slug)
  if (!project) return { title: "Project Not Found | ASCI Academy" }
  return {
    title: `${project.title} — Guided Project | ASCI Academy`,
    description: project.tagline,
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = GUIDED_PROJECTS.find((p) => p.slug === slug)
  if (!project) notFound()

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />
      <main id="main-content" className="flex-1">
        <ProjectDetail project={project} />
      </main>
      <UnstopFooter />
    </div>
  )
}
