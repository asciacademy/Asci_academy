import type { ReactNode } from "react"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"
import UnstopFooter from "@/components/unstop-landing/UnstopFooter"

export function AcademyPageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh min-w-0 flex-col bg-[var(--ds-canvas)] font-sans text-[var(--ds-text)]">
      <UnifiedNavbar skipTarget="#academy-main" />
      <main id="academy-main" tabIndex={-1} className="min-w-0 flex-1 scroll-mt-24 outline-none">
        {children}
      </main>
      <UnstopFooter />
    </div>
  )
}
