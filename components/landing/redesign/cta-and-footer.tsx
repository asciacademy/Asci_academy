"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ShieldCheck, CheckCircle2, ArrowRight, Mail, Terminal, ExternalLink } from "lucide-react"
import { LandingContainer } from "./shared"

/**
 * 17 — FINAL CTA (Stub kept for backwards-compatibility)
 */
export function FinalCtaSection() {
  return null
}

/**
 * 18 — REDESIGNED FOOTER (Classic & Professional Design)
 * 
 * An authoritative, editorial institutional footer for ASCI Academy:
 * - Brand Lockup with Crest & Formal Academic Designation
 * - Live Operational Status Beacon & Cryptographic Credential Link
 * - Weekly Engineering Dispatch (Technical Newsletter)
 * - 5-Column Navigation Taxonomy (Participate, Apply, Curriculum, Practice, Institution)
 * - Institutional Verifiability & Enterprise Hiring Network Bar
 * - Understated Classic Social Handles & Legal / Honor Code links
 */
export function RedesignFooter() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim() && email.includes("@")) {
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <footer className="relative w-full bg-[#07090E] text-slate-300 border-t border-slate-800/80 pt-10 pb-8 sm:pt-12 sm:pb-10 overflow-hidden">
      {/* Subtle deep ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 pointer-events-none -z-10 blur-3xl opacity-20"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(28, 73, 194, 0.35), transparent 75%)",
        }}
      />

      <LandingContainer>
        {/* ================================================================ */}
        {/* TOP INSTITUTIONAL BAR: BRAND + DISPATCH NEWSLETTER                */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 border-b border-slate-800/80">
          {/* Brand Presentation & Philosophy (Col 1-7) */}
          <div className="lg:col-span-7 space-y-4">
            {/* Logo Tile & Academic Wordmark */}
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-br from-[#1C49C2] to-[#0A266E] border border-blue-400/30 overflow-hidden flex items-center justify-center shadow-md shadow-blue-950/40 group-hover:scale-105 transition-transform duration-200">
                <Image
                  src="/images/asci-logo.png"
                  alt="ASCI Academy Crest"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain p-1"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-sans font-bold text-xl sm:text-2xl tracking-tight text-white">
                    ASCI
                  </span>
                  <span className="font-sans font-medium text-xl sm:text-2xl tracking-tight text-slate-200">
                    Academy
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] inline-block ml-0.5" />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-slate-400">
                  Academy of Software Craft &amp; Intelligence
                </span>
              </div>
            </Link>

            {/* Institutional Narrative */}
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xl">
              A practical computer science and software engineering academy. We prepare developers and systems architects for production environments through interactive step visualizers, sandboxed compiler challenges, and verifiable credentials.
            </p>

            {/* Operational Status & Verification Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {/* Core Systems Status */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-slate-300">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-400" />
                </span>
                <span>Operational • All Systems Normal</span>
              </div>

              {/* Cryptographic Ledger Pill */}
              <Link
                href="/verify"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-950/40 border border-blue-500/20 text-[11px] font-mono text-blue-300 hover:text-white hover:border-blue-400/40 transition-colors"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                <span>Verifiable SHA-256 Credentials</span>
              </Link>
            </div>
          </div>

          {/* Technical Dispatch Newsletter (Col 8-12) */}
          <div className="lg:col-span-5 flex flex-col justify-between p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] backdrop-blur-sm">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 mb-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                <span>The Engineering Dispatch</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Weekly architectural teardowns on distributed systems, kernel internals, and algorithmic design. Strictly technical, zero marketing fluff.
              </p>
            </div>

            <div className="mt-4">
              {subscribed ? (
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-blue-950/40 border border-blue-500/30 text-xs text-blue-200 font-mono">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Subscribed to The Dispatch. Check your inbox.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="engineer@company.com"
                      required
                      className="w-full h-10 pl-9 pr-3 rounded-xl bg-black/40 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#0073E6] focus:ring-1 focus:ring-[#0073E6] transition-all font-mono"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-10 px-4 rounded-xl bg-[#1C49C2] hover:bg-[#0073E6] text-white text-xs font-semibold shrink-0 transition-colors shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
              <span className="text-[10px] font-mono text-slate-500 mt-2 block">
                Join 45,000+ engineers. Unsubscribe at any time.
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================ */}
        {/* 5-COLUMN CLASSIC NAVIGATION GRID                                 */}
        {/* ================================================================ */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-10 py-14">
          {/* Column 1: Participate */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4 pb-2 border-b border-white/[0.06]">
              Participate
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/competitions" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Competitions &amp; Challenges
                </Link>
              </li>
              <li>
                <Link href="/hackathons" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Hackathons &amp; Sprints
                </Link>
              </li>
              <li>
                <Link href="/quizzes" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Algorithmic Quizzes
                </Link>
              </li>
              <li>
                <Link href="/hackathons/corporate" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Corporate Challenges
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Campus Chapters &amp; Events
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Apply & Careers */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4 pb-2 border-b border-white/[0.06]">
              Apply &amp; Careers
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/career/internships" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Engineering Internships
                </Link>
              </li>
              <li>
                <Link href="/career/jobs" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Software Engineering Jobs
                </Link>
              </li>
              <li>
                <Link href="/scholarships" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Merit Scholarships &amp; Grants
                </Link>
              </li>
              <li>
                <Link href="/mentorship" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  1:1 Industry Mentorship
                </Link>
              </li>
              <li>
                <Link href="/fellowships" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Engineering Fellowships
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Curriculum */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4 pb-2 border-b border-white/[0.06]">
              Curriculum
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/courses" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Engineering Courses
                </Link>
              </li>
              <li>
                <Link href="/courses/100-days" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  100 Days of Code Program
                </Link>
              </li>
              <li>
                <Link href="/bootcamps" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Intensive Bootcamps
                </Link>
              </li>
              <li>
                <Link href="/articles" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Articles &amp; Architecture Notes
                </Link>
              </li>
              <li>
                <Link href="/courses" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Domain Learning Pathways
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Practice Arena */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4 pb-2 border-b border-white/[0.06]">
              Practice Arena
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/dsa/mock-tests" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Mock Coding Tests
                </Link>
              </li>
              <li>
                <Link href="/dsa/mock-interviews" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Mock System Interviews
                </Link>
              </li>
              <li>
                <Link href="/dsa/problems" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  A2Z Coding Problems
                </Link>
              </li>
              <li>
                <Link href="/dsa/assessments" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Skill Benchmark Assessments
                </Link>
              </li>
              <li>
                <Link href="/dsa" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Algorithm Step Visualizer
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Institution & Partners */}
          <div>
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-4 pb-2 border-b border-white/[0.06]">
              Institution
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link href="/employer" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  For Enterprise Employers
                </Link>
              </li>
              <li>
                <Link href="/university" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  For University Partners
                </Link>
              </li>
              <li>
                <Link href="/axel" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Axel AI Engineering Assistant
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  About the Academy
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:translate-x-0.5 inline-block transition-all">
                  Admissions &amp; Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ================================================================ */}
        {/* INSTITUTIONAL TRUST & VERIFICATION STRIP                         */}
        {/* ================================================================ */}
        <div className="py-6 px-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4 text-blue-400" />
            </div>
            <div>
              <p className="font-medium text-slate-200">
                Official Credential Verification Registry
              </p>
              <p className="text-[11px] text-slate-400">
                All ASCI Academy certificates are anchored with cryptographic SHA-256 signatures for employer verification.
              </p>
            </div>
          </div>

          <Link
            href="/verify"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-mono text-slate-200 hover:text-white transition-all self-start md:self-auto shrink-0"
          >
            <span>Verify a Certificate</span>
            <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
          </Link>
        </div>

        {/* ================================================================ */}
        {/* BOTTOM UTILITY, COPYRIGHT & SOCIAL ROW                           */}
        {/* ================================================================ */}
        <div className="mt-10 pt-8 border-t border-slate-800/80 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-slate-400 font-mono">
          <div className="space-y-1">
            <p className="text-slate-300">
              &copy; {new Date().getFullYear()} ASCI Academy. Academy of Software Craft &amp; Intelligence. All rights reserved.
            </p>
            <p className="text-[11px] text-slate-400">
              Engineered with precision for the next generation of software architects.
            </p>
          </div>

          {/* Legal / Institutional Links */}
          <div className="flex flex-wrap items-center gap-5 sm:gap-6 text-slate-400">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Honor Code
            </Link>
            <Link href="/verify" className="hover:text-blue-400 transition-colors">
              Security
            </Link>
          </div>

          {/* Classic Understated Social Links */}
          <div className="flex items-center gap-2 self-start md:self-auto">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-blue-500/40 transition-colors"
              aria-label="GitHub"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-blue-500/40 transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-blue-500/40 transition-colors"
              aria-label="X (Twitter)"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:border-blue-500/40 transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>
      </LandingContainer>
    </footer>
  )
}
