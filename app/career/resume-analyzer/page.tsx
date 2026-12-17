import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ResumeAnalyzerView } from "@/components/career/resume-analyzer-view"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "ASCI Resume Analyzer — Deep Career Intelligence & ATS Diagnostics",
  description:
    "Production-quality resume extraction and career intelligence engine. Extract structured credentials from PDF, DOCX, and TXT, diagnose potential ATS issues, and sync with your ASCI Career Profile.",
  keywords: [
    "ASCI Resume Analyzer",
    "Resume Parser",
    "ATS Readability",
    "Career Intelligence",
    "Software Engineer Resume",
    "Tech Career Profile",
  ],
}

export default async function ResumeAnalyzerPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/resume-analyzer" })
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">
        <ResumeAnalyzerView />
      </main>
      <Footer />
    </div>
  )
}
