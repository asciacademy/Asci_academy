import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { PersonalizationPreferencesView } from "@/components/personalization"
import { requireUser } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Continuous Personalization & Preferences | ASCI Academy",
  description:
    "Manage your career goals, target roles, adaptive learning signals, transparent recommendation explanations, and personalization reset.",
}

export default async function CareerPreferencesPage() {
  await requireUser({ mode: "redirect", loginPath: "/auth/login", next: "/career/preferences" })
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Navbar />
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <PersonalizationPreferencesView />
      </main>
      <Footer />
    </div>
  )
}
