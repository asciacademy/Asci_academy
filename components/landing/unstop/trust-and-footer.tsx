"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react"
import { AsciLogo } from "@/components/asci-logo"

const PARTNERS = [
  "Google",
  "Amazon",
  "Microsoft",
  "NVIDIA",
  "OpenAI",
  "IIT Madras",
  "IIIT Delhi",
  "Meta",
]

const FOOTER_COLS = [
  {
    title: "Participate",
    links: [
      { label: "Competitions", href: "/competitions" },
      { label: "Hackathons", href: "/competitions" },
      { label: "Quizzes & Challenges", href: "/challenges" },
      { label: "Scholarships", href: "/opportunities" },
    ],
  },
  {
    title: "Learn & Practice",
    links: [
      { label: "Courses", href: "/courses" },
      { label: "DSA Arena", href: "/dsa" },
      { label: "Projects", href: "/projects" },
      { label: "Axel AI", href: "/axel" },
    ],
  },
  {
    title: "Opportunities",
    links: [
      { label: "Internships", href: "/internships" },
      { label: "Jobs", href: "/jobs" },
      { label: "Mentorships", href: "/community" },
      { label: "Career Workspace", href: "/career" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About ASCI", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "For Institutions", href: "/about" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
]

export function TrustPartners() {
  return (
    <section className="w-full bg-white border-b border-[#E2E2E2] py-10 sm:py-12">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[13px] font-semibold uppercase tracking-wider text-[#727272] mb-6">
          Trusted by learners, mentors & hiring partners
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {PARTNERS.map((name) => (
            <span
              key={name}
              className="text-sm sm:text-base font-bold tracking-tight text-[#AFAFAF] hover:text-[#1C4980] transition-colors"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

export function UnstopFinalCta() {
  return (
    <section className="w-full bg-[#F6F8FA] border-b border-[#E2E2E2] py-12 sm:py-16">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1C4980] via-[#163b6b] to-[#112C4D] p-8 sm:p-12 text-center text-white shadow-[0_6px_16px_rgba(0,0,0,0.12)]">
          <div className="absolute -top-16 right-0 w-64 h-64 rounded-full bg-[#0D6EFD]/30 blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide bg-white/10 border border-white/20 mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FFC700]" />
              Open access talent ecosystem
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight max-w-2xl mx-auto leading-tight">
              One profile for learning, competing, and getting hired.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/80 max-w-xl mx-auto">
              Join ASCI Academy — practice DSA, ship projects, enter ₹25L+ contests, and apply to verified internships & jobs.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                href="/signup"
                className="inline-flex items-center h-11 px-6 rounded-lg text-sm font-semibold bg-white text-[#1C4980] hover:bg-[#F2F8FE] transition-colors active:scale-[0.98]"
              >
                Sign up free
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
              <Link
                href="/discover"
                className="inline-flex items-center h-11 px-6 rounded-lg text-sm font-semibold bg-white/10 border border-white/25 hover:bg-white/15 transition-colors"
              >
                Explore opportunities
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[12px] text-white/75">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#05C165]" />
                No credit card
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#05C165]" />
                Instant DSA arena access
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#05C165]" />
                Verified credentials
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function UnstopFooter() {
  return (
    <footer className="w-full bg-[#112C4D] text-white pt-12 pb-8">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 pb-10 border-b border-white/10">
          <div className="col-span-2 pr-4">
            <Link href="/" className="inline-flex items-center gap-2 mb-3 [&_.text-foreground]:text-white [&_.text-primary]:text-[#38BDF8]">
              <AsciLogo size="sm" showText />
            </Link>
            <p className="text-[13px] text-white/65 leading-relaxed max-w-xs">
              ASCI Academy — competitions, courses, practice, internships and jobs for student engineers.
            </p>
          </div>

          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <div className="text-[12px] font-bold uppercase tracking-wider text-white mb-3">
                {col.title}
              </div>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-white/50">
          <p>© {new Date().getFullYear()} ASCI Academy. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
