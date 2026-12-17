import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ApplicationWorkspace } from "@/components/application-assistant/application-workspace"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Application Preparation Assistant — ASCI Career Intelligence",
  description:
    "Prepare tailored application packages for engineering opportunities. Recommended resume versions, strictly verified cover letters, screening answers, and explicit review gates.",
}

export default async function ApplicationWorkspaceIndexPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/workspace" })
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <ApplicationWorkspace />
      </main>
      <Footer />
    </div>
  )
}
