import React from "react"
import Link from "next/link"
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Calendar,
  MapPin,
  ExternalLink,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface PipelineStep {
  number: string
  label: string
  description: string
}

const JOURNEY_STEPS: PipelineStep[] = [
  {
    number: "01",
    label: "LEARN",
    description: "Master computer science foundations, memory models, and core system architectures.",
  },
  {
    number: "02",
    label: "PRACTICE",
    description: "Solve algorithmic katas and test edge-case invariants with automated verification suites.",
  },
  {
    number: "03",
    label: "BUILD",
    description: "Architect production-grade capstone projects engineered against real concurrency constraints.",
  },
  {
    number: "04",
    label: "PROVE",
    description: "Generate cryptographically signed credentials and commit verifiable code repositories.",
  },
  {
    number: "05",
    label: "OPPORTUNITIES",
    description: "Submit audited engineering portfolios directly to technical hiring teams.",
  },
]

/**
 * ============================================================================
 * COMPACT, INFORMATION-DENSE OPPORTUNITY CARD COMPONENT
 * ============================================================================
 * - Company logo (neutral container, optical size ~24-28px)
 * - Role
 * - Location
 * - Type
 * - Deadline
 * - Relevant skills
 * - View Opportunity → CTA
 * Strict Rules:
 * - Zero fabricated placement rates, salary figures, or match percentages.
 * - Never imply corporate sponsorship through logo placement.
 */
interface OpportunityCardProps {
  company: string
  logoSvg: React.ReactNode
  role: string
  location: string
  type: string
  deadline: string
  relevantSkills: string[]
  href?: string
}

function OpportunityCard({
  company,
  logoSvg,
  role,
  location,
  type,
  deadline,
  relevantSkills,
  href = "/career",
}: OpportunityCardProps) {
  return (
    <div className="group relative flex flex-col justify-between rounded-[8px] p-4 sm:p-5 bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] hover:border-[#0D6EFD]/60 dark:hover:border-[#0D6EFD]/60 shadow-[0_1px_2px_0_rgba(11,14,20,0.03)] dark:shadow-none transition-colors">
      <div>
        {/* Top: Neutral Company Logo & Employment Type */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-[6px] bg-[#F1F5F9] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-center p-1.5 shrink-0 text-[#0B0E14] dark:text-[#F8FAFC]"
              aria-hidden="true"
            >
              {logoSvg}
            </div>
            <div>
              <span className="font-ui text-[13px] font-semibold text-[#0B0E14] dark:text-[#F8FAFC] block leading-tight">
                {company}
              </span>
              <span className="font-mono text-[9.5px] text-[#64748B] dark:text-[#94A3B8]">
                Direct Team Listing
              </span>
            </div>
          </div>

          <span className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-[#0B0E14] text-[#475569] dark:text-[#94A3B8] font-mono text-[10px] font-semibold border border-[#E2E8F0] dark:border-[#232D3F]">
            {type}
          </span>
        </div>

        {/* Role Title */}
        <h4 className="font-ui text-[16px] sm:text-[17px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] tracking-[-0.015em] group-hover:text-[#0D6EFD] transition-colors leading-snug">
          {role}
        </h4>

        {/* Location & Deadline Metadata */}
        <div className="mt-2 flex flex-wrap items-center gap-y-1 gap-x-3.5 text-[11.5px] text-[#64748B] dark:text-[#94A3B8] font-ui">
          <span className="inline-flex items-center gap-1">
            <MapPin size={12} className="text-[#64748B] shrink-0" aria-hidden="true" />
            <span>{location}</span>
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar size={12} className="text-[#64748B] shrink-0" aria-hidden="true" />
            <span className="font-mono text-[10.5px] [font-feature-settings:'tnum'_1]">
              Deadline: {deadline}
            </span>
          </span>
        </div>

        {/* Relevant Skills */}
        <div className="mt-3 pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F]">
          <span className="font-mono text-[9.5px] uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] font-semibold block mb-1.5">
            RELEVANT SKILLS:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {relevantSkills.map((skill) => (
              <span
                key={skill}
                className="px-2 py-0.5 rounded-[3px] bg-[#F8FAFC] dark:bg-[#0B0E14] text-[#0B0E14] dark:text-[#CBD5E1] border border-[#E2E8F0] dark:border-[#232D3F] font-mono text-[10px]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer CTA */}
      <div className="mt-4 pt-3 border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between min-h-[44px]">
        <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
          Verifiable Portfolio Submission
        </span>
        <Link
          href={href}
          aria-label={`View Opportunity for ${role} at ${company}`}
          className="inline-flex items-center gap-1.5 font-ui text-[12.5px] font-semibold text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] active:translate-y-[1px] transition-all min-h-[44px] px-2 -mr-2 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
        >
          <span>View Opportunity</span>
          <ArrowRight size={13} className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}

/**
 * ============================================================================
 * PHASE 12 — CAREER ECOSYSTEM
 * ============================================================================
 * Heading: Turn your skills into opportunities.
 * Journey: Learn ↓ Practice ↓ Build ↓ Prove ↓ Opportunities
 * Career Profile:
 *   - skills (audited technical skills)
 *   - projects (production capstones with repos)
 *   - credentials (cryptographic SHA-256 certificate)
 *   - practice history (problems solved, test pass rate)
 *   - career profile (student identity & verification link)
 * Opportunity Cards:
 *   - Company logo, Role, Location, Type, Deadline, Relevant skills, View Opportunity →
 * Rules:
 *   - No fake salary numbers, placement rates, match percentages, or fake partnerships.
 *   - Compact, information-dense preview introducing the career ecosystem.
 */
export function CareerPipelineSection() {
  return (
    <section
      id="career"
      className="relative w-full py-20 sm:py-24 lg:py-28 2xl:py-32 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] transition-colors"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================================================================ */}
        {/* SECTION HEADER                                                   */}
        {/* ================================================================ */}
        <div className="max-w-[780px] 2xl:max-w-[860px] mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0D6EFD]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-[#0D6EFD]">
              CAREER ECOSYSTEM
            </span>
          </div>

          <h2 className="font-ui text-[28px] xs:text-[32px] sm:text-[40px] lg:text-[46px] 2xl:text-[52px] font-bold tracking-[-0.025em] text-[#0B0E14] dark:text-[#F8FAFC] leading-[1.12]">
            Turn your skills into opportunities.
          </h2>

          <p className="mt-3.5 sm:mt-4 font-ui text-[15px] sm:text-[17px] 2xl:text-[18px] leading-[1.65] text-[#475569] dark:text-[#94A3B8]">
            Hiring teams evaluate demonstrable technical competence, production codebases,
            and verified system invariants—not superficial course completion badges.
            ASCI turns your engineering progression into an auditable career profile.
          </p>
        </div>

        {/* ================================================================ */}
        {/* THE JOURNEY: LEARN ↓ PRACTICE ↓ BUILD ↓ PROVE ↓ OPPORTUNITIES     */}
        {/* ================================================================ */}
        <div className="rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] p-5 sm:p-7 md:p-8 mb-12 sm:mb-16">
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#E2E8F0] dark:border-[#232D3F]">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold text-[#0D6EFD]">
              THE ENGINEERING JOURNEY
            </span>
            <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              5 Progressive Stages
            </span>
          </div>

          {/* Desktop 5-Column Progression (md and up) */}
          <div className="hidden md:grid md:grid-cols-5 gap-4 relative">
            {JOURNEY_STEPS.map((step, idx) => (
              <div key={step.label} className="relative flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-6 h-6 rounded-full bg-[#0D6EFD]/10 text-[#0D6EFD] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 border border-[#0D6EFD]/20">
                      {step.number}
                    </span>
                    <span className="font-mono text-[13px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] tracking-wider">
                      {step.label}
                    </span>
                  </div>
                  <p className="font-ui text-[12.5px] leading-[1.58] text-[#475569] dark:text-[#94A3B8] pr-2">
                    {step.description}
                  </p>
                </div>

                {idx < JOURNEY_STEPS.length - 1 && (
                  <div className="absolute -right-3 top-2 text-[#94A3B8] dark:text-[#475569] font-mono text-sm select-none" aria-hidden="true">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile Vertical Progression (Single-column stream) */}
          <div className="md:hidden relative pl-6 border-l-2 border-[#E2E8F0] dark:border-[#232D3F] ml-3.5 space-y-6 my-2">
            {JOURNEY_STEPS.map((step, idx) => (
              <div key={step.label} className="relative">
                <span className="absolute -left-[37px] top-0 w-6 h-6 rounded-full bg-white dark:bg-[#111722] text-[#0D6EFD] font-mono text-[10.5px] font-bold flex items-center justify-center border-2 border-[#0D6EFD] shadow-sm" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-mono text-[13px] font-bold text-[#0B0E14] dark:text-[#F8FAFC] tracking-wider">
                      {step.label}
                    </span>
                    {idx < JOURNEY_STEPS.length - 1 && (
                      <span className="text-[10px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                        Stage {step.number}
                      </span>
                    )}
                  </div>
                  <p className="font-ui text-[13px] leading-[1.55] text-[#475569] dark:text-[#94A3B8]">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================================ */}
        {/* TWO-COLUMN ECOSYSTEM PREVIEW:                                     */}
        {/* LEFT: REALISTIC STUDENT CAREER PROFILE (7 COLS)                   */}
        {/* RIGHT: COMPACT OPPORTUNITY CARDS (5 COLS)                         */}
        {/* ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* ============================================================== */}
          {/* LEFT: CAREER PROFILE PREVIEW                                   */}
          {/* Shows: skills, projects, credentials, practice history, profile*/}
          {/* ============================================================== */}
          <div className="lg:col-span-7 rounded-[10px] border border-[#E2E8F0] dark:border-[#232D3F] bg-white dark:bg-[#111722] shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none overflow-hidden">
            {/* Career Profile Header */}
            <div className="px-4 xs:px-5 sm:px-6 py-4 bg-[#F8FAFC] dark:bg-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#232D3F] flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-full bg-[#1C49C2] text-white flex items-center justify-center font-bold text-xs sm:text-sm font-mono shadow-sm shrink-0" aria-hidden="true">
                  RN
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-ui font-bold text-[15px] sm:text-[16px] text-[#0B0E14] dark:text-[#F8FAFC]">
                      Rohan Nair
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono bg-[#0D6EFD]/10 text-[#0D6EFD] px-2 py-0.5 rounded-[4px] border border-[#0D6EFD]/20 font-semibold">
                      <ShieldCheck size={11} aria-hidden="true" />
                      <span>Verified Profile</span>
                    </span>
                  </div>
                  <div className="text-[11.5px] sm:text-[12px] text-[#64748B] dark:text-[#94A3B8] font-mono mt-0.5">
                    asci.academy/u/rohan-nair • Distributed Systems Track
                  </div>
                </div>
              </div>

              <div className="font-mono text-[10.5px] sm:text-[11px] text-[#64748B] dark:text-[#94A3B8] text-left sm:text-right">
                <div className="text-[#0B0E14] dark:text-[#F8FAFC] font-semibold">
                  ID: ASCI-SYS-8914
                </div>
                <div className="text-[10px] text-[#0D6EFD]">SHA-256 Verified</div>
              </div>
            </div>

            {/* Profile Content Body */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* 1. Skills */}
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#E2E8F0] dark:border-[#232D3F]">
                  <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    1. AUDITED SKILLS
                  </span>
                  <span className="font-mono text-[10px] text-[#0D6EFD] font-semibold">
                    Automated Test Verified
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[11px]">
                  <div className="p-2.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between">
                    <span className="text-[#0B0E14] dark:text-[#F8FAFC]">Go &amp; Concurrency</span>
                    <span className="text-[#0D6EFD] font-semibold">Level 4 (Advanced)</span>
                  </div>
                  <div className="p-2.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between">
                    <span className="text-[#0B0E14] dark:text-[#F8FAFC]">Raft Consensus Protocol</span>
                    <span className="text-[#0D6EFD] font-semibold">Verified Spec</span>
                  </div>
                  <div className="p-2.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between">
                    <span className="text-[#0B0E14] dark:text-[#F8FAFC]">Data Structures (Graphs/Trees)</span>
                    <span className="text-[#0D6EFD] font-semibold">474 Katas Solved</span>
                  </div>
                  <div className="p-2.5 rounded-[6px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between">
                    <span className="text-[#0B0E14] dark:text-[#F8FAFC]">Distributed Caching &amp; LRU</span>
                    <span className="text-[#0D6EFD] font-semibold">P99 Sub-Millisecond</span>
                  </div>
                </div>
              </div>

              {/* 2. Projects */}
              <div>
                <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#E2E8F0] dark:border-[#232D3F]">
                  <span className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8]">
                    2. PRODUCTION PROJECTS
                  </span>
                  <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8]">
                    Inspectable Source
                  </span>
                </div>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="font-ui text-[14px] font-bold text-[#0B0E14] dark:text-[#F8FAFC]">
                        Distributed Key-Value Store (Raft WAL)
                      </div>
                      <div className="text-[12px] text-[#475569] dark:text-[#94A3B8] font-ui">
                        42 automated failure-recovery tests • Multi-node leader election
                      </div>
                    </div>
                    <Link
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View Distributed Key-Value Store repository on GitHub"
                      className="font-mono text-[11px] text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] flex items-center gap-1 shrink-0 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD] py-1"
                    >
                      <span>github.com/rohan/raft-kv</span>
                      <ExternalLink size={11} aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="font-ui text-[14px] font-bold text-[#0B0E14] dark:text-[#F8FAFC]">
                        Non-Blocking WebSocket Event Broker
                      </div>
                      <div className="text-[12px] text-[#475569] dark:text-[#94A3B8] font-ui">
                        100k msg/sec fanout benchmark passed • Zero allocation hot path
                      </div>
                    </div>
                    <Link
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="View Non-Blocking WebSocket Event Broker repository on GitHub"
                      className="font-mono text-[11px] text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] flex items-center gap-1 shrink-0 rounded-[4px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD] py-1"
                    >
                      <span>github.com/rohan/ws-broker</span>
                      <ExternalLink size={11} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>

              {/* 3 & 4. Credentials & Practice History */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
                {/* 3. Credentials */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8] pb-1.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#232D3F]">
                    3. CREDENTIALS
                  </div>
                  <div className="p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F]">
                    <div className="flex items-start gap-2.5">
                      <Award className="w-5 h-5 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <div className="font-ui text-[13px] font-bold text-[#0B0E14] dark:text-[#F8FAFC]">
                          Systems Architecture L3
                        </div>
                        <div className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] mt-0.5 truncate">
                          SHA: 0x89f4b...c2d140e
                        </div>
                        <div className="font-mono text-[10px] text-[#0D6EFD] mt-1 font-semibold">
                          Tamper-Evident Ledger
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Practice History */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8] pb-1.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#232D3F]">
                    4. PRACTICE HISTORY
                  </div>
                  <div className="p-3 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-[#E2E8F0] dark:border-[#232D3F] space-y-1.5 font-mono text-[11px]">
                    <div className="flex justify-between">
                      <span className="text-[#64748B] dark:text-[#94A3B8]">Problems Solved:</span>
                      <span className="font-bold text-[#0B0E14] dark:text-[#F8FAFC] [font-feature-settings:'tnum'_1]">312</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B] dark:text-[#94A3B8]">Automated Tests:</span>
                      <span className="font-bold text-[#0D6EFD] [font-feature-settings:'tnum'_1]">38 / 38 Passing</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#64748B] dark:text-[#94A3B8]">Code Review:</span>
                      <span className="font-bold text-[#0B0E14] dark:text-[#F8FAFC]">Audited</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Footer */}
            <div className="px-5 sm:px-6 py-3.5 bg-[#F8FAFC] dark:bg-[#0B0E14] border-t border-[#E2E8F0] dark:border-[#232D3F] flex items-center justify-between text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
              <span>Public Verification Endpoint</span>
              <Link
                href="/verify"
                aria-label="Inspect public verification endpoint for rohan-nair"
                className="text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8] font-semibold underline underline-offset-2 rounded-[2px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD]"
              >
                asci.academy/u/rohan-nair
              </Link>
            </div>
          </div>

          {/* ============================================================== */}
          {/* RIGHT: OPPORTUNITY CARDS (COMPACT & INFORMATION-DENSE)          */}
          {/* ============================================================== */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[#64748B] dark:text-[#94A3B8]">
                ACTIVE OPPORTUNITIES
              </span>
              <Link
                href="/career"
                className="text-[11px] font-mono font-semibold text-[#0D6EFD] hover:text-[#1C49C2] dark:hover:text-[#38BDF8]"
              >
                Explore Ecosystem →
              </Link>
            </div>

            {/* Opportunity Card 1 */}
            <OpportunityCard
              company="Cloudflare"
              logoSvg={
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" role="presentation">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM19 18H6c-2.21 0-4-1.79-4-4 0-2.05 1.53-3.76 3.56-3.97l1.07-.11.5-.95C8.08 7.14 9.94 6 12 6c2.62 0 4.88 1.86 5.39 4.43l.3 1.5 1.53.11c1.56.1 2.78 1.41 2.78 2.96 0 1.65-1.35 3-3 3z" />
                </svg>
              }
              role="Distributed Systems Engineer"
              location="Remote / San Francisco, CA"
              type="Full-time"
              deadline="Nov 15, 2026"
              relevantSkills={[
                "Go",
                "Distributed Caching",
                "Raft Consensus",
                "Non-blocking I/O",
              ]}
              href="/career"
            />

            {/* Opportunity Card 2 */}
            <OpportunityCard
              company="Linux Foundation"
              logoSvg={
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" role="presentation">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                </svg>
              }
              role="Kernel &amp; Systems Fellowship"
              location="Remote Worldwide"
              type="Fellowship"
              deadline="Dec 01, 2026"
              relevantSkills={[
                "C / Systems",
                "Memory Safety",
                "Concurrency",
                "eBPF Observability",
              ]}
              href="/career"
            />

            {/* Explanatory Policy Callout */}
            <div className="p-4 rounded-[8px] bg-white dark:bg-[#111722] border border-[#E2E8F0] dark:border-[#232D3F] text-[12px] font-ui text-[#475569] dark:text-[#94A3B8] leading-[1.6]">
              <div className="font-mono text-[10px] uppercase font-bold text-[#0D6EFD] mb-1">
                EVIDENCE-FIRST RECRUITING
              </div>
              ASCI candidates do not send unverified claims. They submit cryptographically audited
              repositories, reproducible test passes, and systems invariant benchmarks directly to
              technical hiring teams.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
