import type { Metadata } from "next"
import { AsciNavbar } from "@/components/landing/asci-navbar"
import { AsciFooter } from "@/components/landing/asci-footer"
import { BuildHome } from "@/components/build/build-home"
import { GUIDED_PROJECTS } from "@/lib/projects-data"

export const metadata: Metadata = {
  title: "Build Real Projects — Capstones & Production Ecosystem | ASCI Academy",
  description:
    "Build real software systems, not just consume courses. Guided production codebases across AI, Backend, Full-Stack, and Cloud with cryptographic proof.",
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#FDFDFC] dark:bg-[#0B0E14] text-[#151515] dark:text-[#EDEDED] flex flex-col justify-between selection:bg-[#0073E6]/20 selection:text-[#0073E6]">
      <AsciNavbar />
      <main className="flex-1 w-full">
        <BuildHome initialProjects={GUIDED_PROJECTS} />
      </main>
      <AsciFooter />
    </div>
  )
}
