import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AuthorizedAssistantHub } from "@/components/authorized-assistant/authorized-assistant-hub"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Authorized Application Assistant — ASCI Career Intelligence",
  description:
    "Automate repetitive application steps while staying in full control. Strict authorization barriers: never submits without user consent, never fabricates answers, and halts at CAPTCHA/security controls.",
}

export default async function AuthorizedAssistantPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/auto-apply" })
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
        <AuthorizedAssistantHub />
      </main>
      <Footer />
    </div>
  )
}
