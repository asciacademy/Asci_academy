import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ResumeOptimizerHub } from "@/components/resume-optimizer/resume-optimizer-hub"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "AI Resume Optimizer — ASCI Career Intelligence",
  description:
    "Tailor and optimize your resume for specific target roles and opportunities. Multi-version management (Master, AI Engineer, Backend, Frontend) with strict zero-fabrication traceability, ATS scoring, and PDF/DOCX exports.",
  keywords: [
    "AI Resume Optimizer",
    "Tailored Resumes",
    "ATS Optimization",
    "AI Engineer Resume",
    "Backend Resume",
    "Traceable Rewrites",
  ],
}

export default async function ResumeOptimizerPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/resume/optimizer" })
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        {/* Page Header */}
        <div className="space-y-1.5 border-b border-border/70 pb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono font-semibold text-primary uppercase tracking-wider">
            <span>AI-Assisted Resume Intelligence</span>
            <span>•</span>
            <span>Zero Fabrication Guarantee</span>
          </div>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Targeted Resume Optimizer
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Calibrate your resume specifically for target roles and companies. Identify technical gaps, review verified traceable improvements, maintain multiple tailored versions, and export ATS-compliant PDF &amp; Word documents.
          </p>
        </div>

        {/* Core Optimizer Hub */}
        <ResumeOptimizerHub />
      </main>
      <Footer />
    </div>
  )
}
