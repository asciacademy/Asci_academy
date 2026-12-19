import type { Metadata } from "next"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { ResumeAnalyzerView } from "@/components/career/resume-analyzer-view"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Resume Analyzer — ASCI Career",
  description:
    "Upload PDF, DOCX, or TXT resumes to review parsed sections, completeness explanations, tailored export, and delete your stored data at any time.",
}

export default async function ResumeAnalyzerPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/resume-analyzer" })
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />
      <main id="main-content" className="flex-1">
        <ResumeAnalyzerView />
      </main>
      <UnstopFooter />
    </div>
  )
}
