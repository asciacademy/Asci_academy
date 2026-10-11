import React from "react"
import Link from "next/link"
import { AsciLogo } from "@/components/asci-logo"

interface FooterColumn {
  title: string
  links: { label: string; href: string }[]
}

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "LEARN",
    links: [
      { label: "Curriculum", href: "/courses" },
      { label: "Courses", href: "/courses" },
      { label: "DSA", href: "/dsa" },
      { label: "AI / ML", href: "/ai-ml" },
      { label: "System Design", href: "/system-design" },
    ],
  },
  {
    title: "PRACTICE",
    links: [
      { label: "DSA Arena", href: "/dsa" },
      { label: "Simulations", href: "#simulation" },
      { label: "Assessments", href: "/assessments" },
      { label: "Challenges", href: "/challenges" },
    ],
  },
  {
    title: "BUILD",
    links: [
      { label: "Projects", href: "/projects" },
      { label: "Labs", href: "/labs" },
      { label: "Open Source", href: "/open-source" },
    ],
  },
  {
    title: "CAREER",
    links: [
      { label: "Jobs", href: "/jobs" },
      { label: "Internships", href: "/internships" },
      { label: "Hackathons", href: "/hackathons" },
      { label: "Credentials", href: "/verify" },
    ],
  },
  {
    title: "COMMUNITY",
    links: [
      { label: "Masterclasses", href: "/events" },
      { label: "Mentorship", href: "/mentorship" },
      { label: "Events", href: "/events" },
      { label: "Discussions", href: "/discussions" },
    ],
  },
  {
    title: "ASCI",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
]

/**
 * ============================================================================
 * PHASE 16 — LARGE STRUCTURED FOOTER
 * ============================================================================
 * Acts as a secondary navigation system without visual loudness.
 * Six Structured Columns:
 *   - LEARN (Curriculum, Courses, DSA, AI / ML, System Design)
 *   - PRACTICE (DSA Arena, Simulations, Assessments, Challenges)
 *   - BUILD (Projects, Labs, Open Source)
 *   - CAREER (Jobs, Internships, Hackathons, Credentials)
 *   - COMMUNITY (Masterclasses, Mentorship, Events, Discussions)
 *   - ASCI (About, Contact, Privacy, Terms)
 * Bottom Bar:
 *   - ASCI Academy
 *   - © 2026 ASCI Academy
 *   - Privacy · Terms
 */
export function LandingFooter() {
  return (
    <footer className="w-full bg-[#F8FAFC] dark:bg-[#0B0E14] text-[#475569] dark:text-[#94A3B8] font-ui border-t border-[#E2E8F0] dark:border-[#232D3F] pt-16 pb-12 2xl:pt-20 2xl:pb-16 transition-colors">
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Brand Identifier Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 border-b border-[#E2E8F0] dark:border-[#232D3F] gap-4">
          <Link
            href="/"
            aria-label="ASCI Academy home page"
            className="inline-flex items-center gap-2.5 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
          >
            <AsciLogo size={22} showBadge={false} />
            <span className="font-ui font-bold text-[16px] text-[#0B0E14] dark:text-[#F8FAFC] tracking-[-0.01em]">
              ASCI Academy
            </span>
          </Link>
          <p className="text-[12.5px] font-mono text-[#64748B] dark:text-[#94A3B8]">
            Academy of Software Craft &amp; Intelligence • Rigorous Engineering Education
          </p>
        </div>

        {/* Six Structured Navigation Columns */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-6 2xl:gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3.5">
              <span className="font-mono text-[11px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] uppercase tracking-[0.08em] block">
                {col.title}
              </span>
              <ul className="space-y-2 text-[13px]">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block text-[#475569] dark:text-[#94A3B8] hover:text-[#0073E6] dark:hover:text-[#38BDF8] active:text-[#1C49C2] rounded-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="pt-8 border-t border-[#E2E8F0] dark:border-[#232D3F] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11.5px] text-[#64748B] dark:text-[#94A3B8]">
          <div className="flex items-center gap-3">
            <span className="font-bold text-[#0B0E14] dark:text-[#F8FAFC]">ASCI Academy</span>
            <span className="text-[#CBD5E1] dark:text-[#232D3F]" aria-hidden="true">•</span>
            <span>&copy; 2026 ASCI Academy</span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="py-1 text-[#64748B] dark:text-[#94A3B8] hover:text-[#0073E6] dark:hover:text-[#38BDF8] active:text-[#1C49C2] rounded-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="py-1 text-[#64748B] dark:text-[#94A3B8] hover:text-[#0073E6] dark:hover:text-[#38BDF8] active:text-[#1C49C2] rounded-[2px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073E6]"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
