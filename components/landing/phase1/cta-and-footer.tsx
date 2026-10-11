"use client"

import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Briefcase,
  Github,
  Twitter,
  Linkedin,
  Youtube,
  Layers,
} from "lucide-react"
import {
  P1Container,
  P1Section,
  P1Button,
  P1Badge,
} from "./shared"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI ACADEMY — CTA & FOOTER SYSTEM (Phase 0)
 * ============================================================================
 *
 * Rules Enforced:
 *   - Rule 02: Master Container alignment.
 *              CTA and Footer share the exact same left/right container edges.
 *   - Rule 03: 12-column grid system with 24px gutters (gap-6).
 *   - Rule 05 & 06: Controlled typography and max-width 560px on supporting text.
 *   - Rule 18: Standardized 3-variant button system (44–48px desktop height).
 *   - Rule 19 & 21: Lucide icons and optical alignment.
 *   - Rule 23: Full-width background with contained content.
 */

// ─── 01 CAREER CTA BANNER ───────────────────────────────────────────────────

export function P1CareerCTA() {
  return (
    <section className="relative w-full bg-[#08080A] py-16 sm:py-20 lg:py-24 border-b border-[#262630]/60">
      <P1Container>
        <div className="relative bg-[#121217] border border-[#262630] rounded-2xl p-8 sm:p-12 lg:p-16 overflow-hidden text-center">
          {/* Subtle gradient wash */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#7C3AED]/10 via-transparent to-transparent pointer-events-none" />

          <div className="relative z-10 max-w-[620px] mx-auto">
            <div className="mb-4">
              <P1Badge variant="accent" dot>
                CAREER LAUNCHPAD
              </P1Badge>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-[1.12]">
              Ready to Accelerate Your{" "}
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#C084FC] to-[#D946EF] bg-clip-text text-transparent">
                Software Engineering
              </span>{" "}
              Career?
            </h2>

            <p className="mt-4 text-base sm:text-[17px] text-[#9CA3AF] leading-relaxed max-w-[560px] mx-auto">
              Join 50,000+ engineers mastering real skills through interactive problem solving,
              architectural roadmaps, and verifiable proof of work.
            </p>

            {/* Actions (Rule 18 Button system) */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <P1Button variant="primary" size="md" href="/signup">
                Get Started Free
                <ArrowRight className="w-4 h-4 ml-1" />
              </P1Button>
              <P1Button variant="secondary" size="md" href="/paths">
                <Layers className="w-4 h-4 text-[#9CA3AF]" />
                Explore Career Paths
              </P1Button>
            </div>

            {/* Trust Markers */}
            <div className="mt-8 pt-6 border-t border-[#262630]/60 flex flex-wrap items-center justify-center gap-6 text-xs text-[#9CA3AF]">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                Self-paced or Cohort mode
              </span>
              <span className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#F59E0B]" />
                Cryptographically signed certificates
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-4 h-4 text-[#7C3AED]" />
                Direct hiring pipeline
              </span>
            </div>
          </div>
        </div>
      </P1Container>
    </section>
  )
}

// ─── 02 MASTER FOOTER (Rule 02 & Rule 03: 12-Column Grid) ───────────────────

const footerLinks = {
  Curriculum: [
    { label: "Course Catalog", href: "/courses" },
    { label: "Learning Roadmaps", href: "/paths" },
    { label: "DSA Practice Arena", href: "/dsa" },
    { label: "Production Capstones", href: "/projects" },
    { label: "Mock Test Center", href: "/dsa/mock-tests" },
  ],
  Career: [
    { label: "Career Radar", href: "/career" },
    { label: "Verified Jobs", href: "/career/jobs" },
    { label: "Resume Optimizer", href: "/resume" },
    { label: "Student Portfolios", href: "/portfolio" },
    { label: "Credential Verification", href: "/verify" },
  ],
  Platform: [
    { label: "Engineering Philosophy", href: "/about" },
    { label: "Student Community", href: "/community" },
    { label: "Faculty & Mentors", href: "/courses" },
    { label: "Design System Specs", href: "/design-system" },
    { label: "Status Telemetry", href: "/status" },
  ],
  Legal: [
    { label: "Documentation", href: "/docs" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Security & Compliance", href: "/verify" },
    { label: "Contact Engineering", href: "/contact" },
  ],
}

const socialLinks = [
  { icon: Github, href: "https://github.com/asci-academy", label: "GitHub" },
  { icon: Twitter, href: "https://twitter.com/asciacademy", label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com/company/asci-academy", label: "LinkedIn" },
  { icon: Youtube, href: "https://youtube.com/@asciacademy", label: "YouTube" },
]

export function P1Footer() {
  return (
    <footer className="w-full bg-[#08080A] border-t border-[#262630]">
      <P1Container>
        {/* 12-Column Footer Grid */}
        <div className="py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-6">

          {/* Brand Info — 4 Columns on Desktop */}
          <div className="md:col-span-12 lg:col-span-4 pr-0 lg:pr-6">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#7C3AED] to-[#D946EF] flex items-center justify-center shadow-xs">
                <span className="text-white text-sm font-bold tracking-tight select-none">A</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-bold text-white tracking-tight">ASCI Academy</span>
                <span className="text-[10px] text-[#6B7280] font-semibold tracking-wider uppercase mt-0.5">
                  Academy of Software Craft
                </span>
              </div>
            </Link>

            <p className="text-xs text-[#9CA3AF] leading-relaxed max-w-sm mb-5">
              A career-focused software engineering academy designed for technical competence.
              Learn concepts, practice in live sandboxes, build verified capstones, and get career-ready.
            </p>

            {/* Social Icons (Rule 19) */}
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-8 h-8 rounded-lg bg-[#121217] border border-[#262630] flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#3E3E4C] transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Link Groups — 8 Columns on Desktop (4 groups of 2 columns each) */}
          <div className="md:col-span-12 lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-3.5">
                  {title}
                </h4>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-xs text-[#9CA3AF] hover:text-[#C084FC] transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="border-t border-[#262630]/60 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B7280]">
          <p>© {new Date().getFullYear()} ASCI Academy. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#9CA3AF] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#9CA3AF] transition-colors">Terms of Service</Link>
            <Link href="/verify" className="hover:text-[#9CA3AF] transition-colors">Credential Registry</Link>
          </div>
        </div>
      </P1Container>
    </footer>
  )
}
