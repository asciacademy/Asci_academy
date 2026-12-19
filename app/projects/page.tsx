import type { Metadata } from "next"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { BuildHome } from "@/components/build/build-home"
import { GUIDED_PROJECTS } from "@/lib/projects-data"

export const metadata: Metadata = {
  title: "Projects — Guided Builds | ASCI Academy",
  description:
    "Build guided portfolio projects across AI, Backend, Full-Stack, and Cloud with clear briefs, skills, steps, and submission checklists.",
}

export default function ProjectsPage() {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />
      <main id="main-content" className="w-full flex-1">
        <BuildHome initialProjects={GUIDED_PROJECTS} />
      </main>
      <UnstopFooter />
    </div>
  )
}
