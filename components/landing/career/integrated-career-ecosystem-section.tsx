"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import {
  Briefcase,
  Trophy,
  Award,
  FileCheck2,
  Hammer,
  Terminal,
  Users,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Calendar,
  Building2,
  CheckCircle2,
  Sparkles,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"

export interface CareerOpportunityRow {
  id: string
  title: string
  organization: string
  category: "Internship" | "Hackathon" | "Job Drive" | "Open Source"
  deadline: string
  location: string
  actionLabel: string
  actionHref: string
}

const OPPORTUNITY_STREAM: CareerOpportunityRow[] = [
  {
    id: "opp-1",
    title: "AI Engineer Intern",
    organization: "Acme Labs",
    category: "Internship",
    deadline: "Rolling Reviews",
    location: "Remote / Hybrid",
    actionLabel: "View Opening",
    actionHref: "/career",
  },
  {
    id: "opp-2",
    title: "Distributed Consensus & Fault-Tolerance Sprint",
    organization: "Systems Guild",
    category: "Hackathon",
    deadline: "Oct 28, 2026",
    location: "Virtual",
    actionLabel: "Register Team",
    actionHref: "/career",
  },
  {
    id: "opp-3",
    title: "Backend Platform Engineering Intern",
    organization: "Kite Platform Technologies",
    category: "Internship",
    deadline: "Applications Active",
    location: "Bengaluru, KA",
    actionLabel: "Apply with ASCI Proof",
    actionHref: "/career",
  },
  {
    id: "opp-4",
    title: "Sunday Peer Code Jam: Sockets & Streams",
    organization: "ASCI Engineering Guild",
    category: "Open Source",
    deadline: "Every Sunday 10 AM",
    location: "Online Sandbox",
    actionLabel: "Join Session",
    actionHref: "/community",
  },
  {
    id: "opp-5",
    title: "National FinTech Grand Prix",
    organization: "FinTech Consortium",
    category: "Job Drive",
    deadline: "Nov 15, 2026",
    location: "National Virtual",
    actionLabel: "Explore Track",
    actionHref: "/career",
  },
]

const PROGRESSION_STAGES = [
  { id: "learn", step: "01", label: "LEARN", detail: "Core CS, systems & language invariants" },
  { id: "practice", step: "02", label: "PRACTICE", detail: "Daily algorithm katas & runtime visualizers" },
  { id: "build", step: "03", label: "BUILD", detail: "Production capstones with git evidence" },
  { id: "prove", step: "04", label: "PROVE", detail: "Proctored benchmarks & verified credentials" },
  { id: "opportunities", step: "05", label: "OPPORTUNITIES", detail: "Recruiter pipelines, internships & jobs" },
]

export function IntegratedCareerEcosystemSection() {
  const [activeStage, setActiveStage] = useState<string>("prove")
  const [hoveredRowId, setHoveredRowId] = useState<string | null>(null)

  return (
    <section
      id="career"
      aria-label="ASCI Career Ecosystem"
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#FDFDFC] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] transition-colors"
    >
      <Container size="standard">
        <div className="space-y-12 sm:space-y-16">
          {/* Section Header */}
          <SectionHeader
            eyebrow="The Full Talent Pipeline • Education to Industry"
            title="What happens after you learn."
            description="Education is complete only when your skills produce verified proof. We integrate coursework, daily practice, capstone engineering, and career opportunities into one continuous progression."
            align="split"
            action={{
              label: "Explore Career Center",
              href: "/career",
            }}
          />

          {/* 1. Progression Backbone: LEARN → PRACTICE → BUILD → PROVE → OPPORTUNITIES */}
          <div className="rounded-2xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] p-5 sm:p-6 shadow-xs">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#8A8A8A] mb-4">
              Student Career Progression Pipeline
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {PROGRESSION_STAGES.map((stg) => {
                const isActive = activeStage === stg.id
                return (
                  <button
                    key={stg.id}
                    type="button"
                    onClick={() => setActiveStage(stg.id)}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? "border-[#F59E0B] bg-[#F59E0B]/5 shadow-xs"
                        : "border-[#E7E7E3] dark:border-[#1E2638] bg-[#FDFDFC] dark:bg-[#0E131D] hover:border-[#CBD5E1]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1.5">
                      <span className={`font-mono text-xs font-bold ${isActive ? "text-[#F59E0B]" : "text-[#8A8A8A]"}`}>
                        {stg.step}
                      </span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] animate-pulse" />}
                    </div>
                    <div className={`font-sans font-bold text-xs sm:text-sm tracking-tight ${isActive ? "text-[#151515] dark:text-[#EDEDED]" : "text-[#555555] dark:text-[#94A3B8]"}`}>
                      {stg.label}
                    </div>
                    <p className="text-[11px] text-[#666666] dark:text-[#94A3B8] mt-1 leading-snug line-clamp-2">
                      {stg.detail}
                    </p>
                  </button>
                )
              })}
            </div>
          </div>

          {/* 2. Core Elements Integrated Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* 1. Projects */}
            <div className="p-5 rounded-2xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] space-y-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center border border-[#0073E6]/20">
                <Hammer className="w-4 h-4" />
              </div>
              <h4 className="font-sans font-bold text-sm text-[#151515] dark:text-[#EDEDED]">
                Portfolio Projects
              </h4>
              <p className="text-xs text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                Build production systems with Docker, Git commit histories, and benchmark telemetry that prove competency.
              </p>
            </div>

            {/* 2. Daily Challenges & DSA */}
            <div className="p-5 rounded-2xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] space-y-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center border border-[#0073E6]/20">
                <Terminal className="w-4 h-4" />
              </div>
              <h4 className="font-sans font-bold text-sm text-[#151515] dark:text-[#EDEDED]">
                Daily Coding Arena
              </h4>
              <p className="text-xs text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                Solve daily Problem of the Day challenges with AST evaluation, test suites, and streak tracking.
              </p>
            </div>

            {/* 3. Verified Credentials */}
            <div className="p-5 rounded-2xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] space-y-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center border border-[#0073E6]/20">
                <Award className="w-4 h-4" />
              </div>
              <h4 className="font-sans font-bold text-sm text-[#151515] dark:text-[#EDEDED]">
                Verified Credentials
              </h4>
              <p className="text-xs text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                Official certificates conferred upon 100% course completion and capstone evaluation on the ASCI Registry.
              </p>
            </div>

            {/* 4. ATS Resume Engine */}
            <div className="p-5 rounded-2xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] space-y-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#0073E6]/10 text-[#0073E6] flex items-center justify-center border border-[#0073E6]/20">
                <FileCheck2 className="w-4 h-4" />
              </div>
              <h4 className="font-sans font-bold text-sm text-[#151515] dark:text-[#EDEDED]">
                ATS Resume Engine
              </h4>
              <p className="text-xs text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                Benchmark your projects against job descriptions with action verb scoring and keyword matching.
              </p>
            </div>
          </div>

          {/* 3. Opportunities Stream (Streamlined List, NOT a Card Grid) */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-sans font-bold text-lg sm:text-xl text-[#151515] dark:text-[#EDEDED]">
                  Active Opportunity Stream
                </h3>
                <p className="text-xs text-[#666666] dark:text-[#94A3B8]">
                  Verified internships, hackathons, and hiring challenges currently accepting student applications.
                </p>
              </div>
              <Link
                href="/career"
                className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0073E6] hover:underline self-start sm:self-auto"
              >
                <span>View All 24+ Drives</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Stream List Rows */}
            <div className="rounded-2xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] divide-y divide-[#E7E7E3] dark:divide-[#1E2638] overflow-hidden shadow-xs">
              {OPPORTUNITY_STREAM.map((row) => {
                const isHovered = hoveredRowId === row.id
                return (
                  <div
                    key={row.id}
                    onMouseEnter={() => setHoveredRowId(row.id)}
                    onMouseLeave={() => setHoveredRowId(null)}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 transition-colors hover:bg-[#F8FAFC]/80 dark:hover:bg-[#141B26]"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-[#0073E6]/10 text-[#0073E6] border border-[#0073E6]/20">
                          {row.category}
                        </span>
                        <span className="text-xs font-mono text-[#8A8A8A] flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-[#64748B]" />
                          <span>{row.organization}</span>
                        </span>
                        <span className="text-xs font-mono text-[#8A8A8A]">
                          • {row.location}
                        </span>
                      </div>
                      <h4 className="font-sans font-bold text-sm sm:text-base text-[#151515] dark:text-[#EDEDED] truncate">
                        {row.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-2 sm:pt-0">
                      <div className="text-right hidden sm:block">
                        <span className="text-[11px] font-mono text-[#666666] dark:text-[#94A3B8] block">
                          Status
                        </span>
                        <span className="text-xs font-mono font-medium text-[#151515] dark:text-[#EDEDED]">
                          {row.deadline}
                        </span>
                      </div>

                      <Link
                        href={row.actionHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-[#E7E7E3] dark:border-[#232D3F] bg-[#FDFDFC] dark:bg-[#0E131D] hover:border-[#0073E6] text-xs font-semibold font-ui text-[#151515] dark:text-[#EDEDED] transition-all cursor-pointer group shadow-2xs"
                      >
                        <span>{row.actionLabel}</span>
                        <ArrowRight className={`w-3.5 h-3.5 text-[#0073E6] transition-transform duration-200 ${isHovered ? "translate-x-1" : ""}`} />
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
