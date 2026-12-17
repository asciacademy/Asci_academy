import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ApplicationWorkspace } from "@/components/application-assistant/application-workspace"
import { getOpportunityById } from "@/lib/application-assistant/assistant-engine"
import { requireUser } from "@/lib/auth"

interface PageProps {
  params: Promise<{
    opportunityId: string
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { opportunityId } = await params
  const opp = getOpportunityById(opportunityId)
  return {
    title: `Application Workspace: ${opp.role} at ${opp.company} — ASCI Career Intelligence`,
    description: `Personalized application preparation assistant for ${opp.role} at ${opp.company}. Tailored resume recommendation, verified cover letter, profile answers, and screening questions.`,
  }
}

export default async function OpportunityWorkspacePage({ params }: PageProps) {
  const { opportunityId } = await params
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: `/career/workspace/${opportunityId}` })

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <ApplicationWorkspace initialOpportunityId={opportunityId} />
      </main>
      <Footer />
    </div>
  )
}
