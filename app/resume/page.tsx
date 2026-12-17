import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ResumeDashboard } from "@/components/career/resume-dashboard"
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Resume & ATS Intelligence — ASCI Academy",
  description:
    "Manage your verified resumes, track ATS compatibility scores, and calibrate tailored versions for target engineering roles.",
}

export default async function ResumePage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/resume" })
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main id="main-content" className="mx-auto w-full max-w-[1240px] flex-1 space-y-8 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Header with Navigation and Quick Actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border/70">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono font-semibold text-primary uppercase tracking-wider">
              <ShieldCheck className="size-3.5" />
              <span>ATS Resume Center</span>
              <span>•</span>
              <span>Verified Proofs</span>
            </div>
            <h1 className="font-sans font-bold text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
              Engineering Resume &amp; ATS Score
            </h1>
            <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Your active master resume, verified credentials, and real-time ATS keyword calibration against target roles.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/resume/optimizer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-xs"
            >
              <Sparkles className="size-3.5" />
              <span>Targeted Optimizer</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>

        {/* Core Resume Dashboard */}
        <ResumeDashboard />
      </main>
      <Footer />
    </div>
  )
}
