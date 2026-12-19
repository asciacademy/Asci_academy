import type { Metadata } from "next"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"
import { AuthorizedAssistantHub } from "@/components/authorized-assistant/authorized-assistant-hub"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Authorized Application Assistant — ASCI Career",
  description:
    "Prepare and review applications while staying in full control. Nothing is ever sent without your explicit approval for that exact submission.",
}

export default async function AuthorizedAssistantPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/auto-apply" })
  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />
      <main id="main-content" className="mx-auto w-full max-w-[1240px] flex-1 space-y-6 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <AuthorizedAssistantHub />
      </main>
      <UnstopFooter />
    </div>
  )
}
