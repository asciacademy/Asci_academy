import type { ReactNode } from "react"
import { AcademyHeader, AcademyFooter } from "./academy-navigation"
import styles from "./academy-shell.module.css"

export function AcademyPageShell({ children }: { children: ReactNode }) {
  return (
    <div className={`${styles.shell} flex min-h-dvh min-w-0 flex-col bg-[#FAFAF8] font-sans text-[#111827] dark:bg-slate-950 dark:text-slate-100`}>
      <AcademyHeader />
      <main id="academy-main" tabIndex={-1} className="min-w-0 flex-1 scroll-mt-36 outline-none">{children}</main>
      <AcademyFooter />
    </div>
  )
}
