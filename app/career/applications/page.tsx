import type { Metadata } from "next"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { ApplicationsTrackerView } from "@/components/application-tracker/applications-tracker-view"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Applications Board — ASCI Career",
  description:
    "Track saved and submitted job or internship applications with follow-ups and status history.",
}

export default async function CareerApplicationsPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/applications" })
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />
      <main id="main-content" className="mx-auto w-full max-w-[1240px] flex-1 space-y-6 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <ApplicationsTrackerView />
      </main>
      <UnstopFooter />
    </div>
  )
}
