"use client"

import type { KeyboardEvent } from "react"
import Link from "next/link"
import { MasterNavbar } from "@/components/navigation/master-navbar"

export const ACADEMY_NAVIGATION = [
  { href: "/tutorials", label: "Tutorials", routes: ["/tutorials", "/learn", "/learning"] },
  { href: "/courses", label: "Courses", routes: ["/courses"] },
  { href: "/practice", label: "Practice", routes: ["/practice", "/dsa", "/sandbox"] },
  { href: "/projects", label: "Projects", routes: ["/projects"] },
  { href: "/career", label: "Career", routes: ["/career", "/jobs", "/internships", "/opportunities", "/resume", "/applications"] },
  { href: "/dashboard", label: "My learning", routes: ["/dashboard"] },
] as const

export function dismissAcademyDisclosure(event: KeyboardEvent<HTMLDetailsElement>) {
  if (event.key !== "Escape" || !event.currentTarget.open) return
  event.preventDefault()
  event.currentTarget.open = false
  event.currentTarget.querySelector("summary")?.focus()
}

/**
 * Unified Academy Header — Delegates directly to platform MasterNavbar
 * for seamless visual and interactive consistency across all pages.
 */
export function AcademyHeader() {
  return <MasterNavbar />
}

export function AcademyFooter() {
  return (
    <footer className="border-t border-[#E6E6E3] bg-white dark:border-[#232D3F] dark:bg-[#0B0E14]">
      <div className="mx-auto grid max-w-[1240px] gap-8 px-4 py-12 sm:grid-cols-[1.2fr_1fr_1fr] sm:px-6 lg:px-8">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-lg font-bold text-[#171717] dark:text-white">
            <span>ASCI<span className="text-[#F05A00]">.</span></span>
            <span className="text-xs uppercase tracking-wider text-[#667085] dark:text-[#A7B0BF]">Academy</span>
          </Link>
          <p className="mt-2 max-w-xs text-sm leading-6 text-[#667085] dark:text-[#A7B0BF]">
            Clear explanations. Useful practice. Production projects. Built for software craft &amp; intelligence.
          </p>
        </div>
        <nav aria-label="Footer learning resources">
          <h2 className="mb-3 text-xs font-mono font-semibold uppercase tracking-wider text-[#171717] dark:text-white">Learn at your pace</h2>
          <div className="space-y-1">
            {[
              { href: "/tutorials", label: "Tutorials" },
              { href: "/courses", label: "Courses" },
              { href: "/practice", label: "Practice" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-10 w-fit items-center text-sm text-[#667085] transition-colors hover:text-[#F05A00] dark:text-[#A7B0BF] dark:hover:text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/dsa"
              className="flex min-h-10 items-center text-sm text-[#667085] transition-colors hover:text-[#F05A00] dark:text-[#A7B0BF] dark:hover:text-white"
            >
              Data structures &amp; algorithms
            </Link>
          </div>
        </nav>
        <nav aria-label="Academy community">
          <h2 className="mb-3 text-xs font-mono font-semibold uppercase tracking-wider text-[#171717] dark:text-white">Take the next step</h2>
          <div className="space-y-1">
            {[
              { href: "/projects", label: "Build a project" },
              { href: "/certificates", label: "Verifiable credentials" },
              { href: "/career", label: "Career tools" },
              { href: "/code-graph", label: "Codebase architecture" },
              { href: "/contact", label: "Contact & support" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-10 w-fit items-center text-sm text-[#667085] transition-colors hover:text-[#F05A00] dark:text-[#A7B0BF] dark:hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>

      </div>
    </footer>
  )
}
