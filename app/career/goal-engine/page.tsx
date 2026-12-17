import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CareerGoalEngineView } from "@/components/career/career-goal-engine-view"
import { getGoalGapAnalysisAction } from "@/app/actions/career-goal-engine"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "ASCI Skills & Career Goal Engine — Autonomous Role Alignment",
  description:
    "Evaluate candidate readiness against verified industry role definitions and canonical skill taxonomies. Map gaps to certified ASCI curriculum via the Goal → Gap → Learning → Proof → Opportunity pipeline.",
  keywords: [
    "ASCI Skills Engine",
    "Career Goal Gap",
    "Role Alignment",
    "Skill Taxonomy",
    "AI Engineer Roadmap",
    "Canonical Skills",
    "Engineering Opportunities",
  ],
}

interface PageProps {
  searchParams?: Promise<{ role?: string }>
}

export default async function CareerGoalEnginePage({ searchParams }: PageProps) {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/goal-engine" })
  const resolvedParams = searchParams ? await searchParams : {}
  const roleSlug = resolvedParams?.role || "ai-engineer"

  const result = await getGoalGapAnalysisAction(roleSlug)

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <CareerGoalEngineView
          initialAnalysis={result.analysis}
          targetRoles={result.targetRoles}
          isAuthenticated={result.isAuthenticated}
          hasResume={result.hasResume}
        />
      </main>
      <Footer />
    </div>
  )
}
