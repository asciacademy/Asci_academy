import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ApplicationsTrackerView } from "@/components/application-tracker/applications-tracker-view"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Application Tracking System — ASCI Career Intelligence",
  description:
    "Track active job and internship applications across all 11 lifecycle states: Saved, Preparing, Ready, Submitted, Under Review, Assessment, Interview, Offer, Rejected, Withdrawn, and Closed. Focus on actionable follow-ups and chronological timelines.",
}

export default async function CareerApplicationsPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/applications" })
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <ApplicationsTrackerView />
      </main>
      <Footer />
    </div>
  )
}
