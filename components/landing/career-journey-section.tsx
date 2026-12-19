"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  BookOpen,
  Terminal,
  Layers,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Code2,
  FileCheck,
  Bot,
  Zap,
} from "lucide-react"

export interface JourneyStage {
  id: string
  step: string
  name: string
  eyebrow: string
  headline: string
  description: string
  deliverable: string
  metric: string
  metricLabel: string
  ecosystemConnection: string
  icon: React.ComponentType<{ className?: string }>
  badgeText: string
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: "learn",
    step: "01",
    name: "Learn",
    eyebrow: "FOUNDATIONAL MASTERY",
    headline: "Absorb mental models, not passive videos.",
    description:
      "Replace 40-hour lecture drag with 15-minute interactive sandboxes. Break down complex systems, memory invariants, and algorithmic paradigms through live code experiments.",
    deliverable: "Verified comprehension across Distributed Systems, Go, Python, and AI Architectures.",
    metric: "15 min",
    metricLabel: "Modular Sandboxes",
    ecosystemConnection: "Feeds directly into Algorithmic Practice",
    icon: BookOpen,
    badgeText: "Concept Absorption",
  },
  {
    id: "practice",
    step: "02",
    name: "Practice",
    eyebrow: "ALGORITHMIC INTUITION",
    headline: "Turn abstract syntax into reflexive problem solving.",
    description:
      "Tackle 474+ curated challenges across Blind 75 and Striver A2Z sheets. Receive sub-25ms execution telemetry, Big-O invariant checks, and real-time guidance from Axel.",
    deliverable: "Instinctive mastery of time-space tradeoffs and boundary invariants for technical interviews.",
    metric: "474+",
    metricLabel: "Curated Problems",
    ecosystemConnection: "Generates proof for Capstone Architecture",
    icon: Terminal,
    badgeText: "Telemetry Verified",
  },
  {
    id: "build",
    step: "03",
    name: "Build",
    eyebrow: "PRODUCTION CAPSTONES",
    headline: "Ship real software that engineers actually inspect.",
    description:
      "Move past tutorial clones. Build distributed Raft consensus clusters, multi-agent AST analyzers, and high-concurrency message brokers with Docker integration testing.",
    deliverable: "Public GitHub repositories with benchmark suites, architecture blueprints, and CI/CD pipelines.",
    metric: "100%",
    metricLabel: "Production Capstones",
    ecosystemConnection: "Submitted for Cryptographic Proof Validation",
    icon: Layers,
    badgeText: "Real Infrastructure",
  },
  {
    id: "prove",
    step: "04",
    name: "Prove",
    eyebrow: "VERIFIED CREDENTIALS",
    headline: "Eliminate doubt with verifiable engineering telemetry.",
    description:
      "Prove what you know through proctored diagnostic benchmarks and code defense reviews. Earn the ASCI Top 5% Talent Pass backed by immutable cryptographic evaluation logs.",
    deliverable: "Immutable talent passport showing verified benchmark percentiles and commit-level telemetry.",
    metric: "Top 5%",
    metricLabel: "Talent Benchmark",
    ecosystemConnection: "Unlocks Fast-Track Application Channels",
    icon: ShieldCheck,
    badgeText: "Proof Not Paper",
  },
  {
    id: "prepare",
    step: "05",
    name: "Prepare",
    eyebrow: "HIGH-BAR INTERVIEWS",
    headline: "Hone Socratic execution with Axel and staff mock panels.",
    description:
      "Simulate high-pressure technical screens. Axel challenges your system design trade-offs, identifies subtle edge-case gaps, and optimizes your resume against 120+ ATS criteria.",
    deliverable: "Polished system design communication, 90+ ATS resume score, and zero white-boarding anxiety.",
    metric: "90+ ATS",
    metricLabel: "Resume Scoring",
    ecosystemConnection: "Prepares candidates for Direct Partner Matching",
    icon: Bot,
    badgeText: "Socratic Simulation",
  },
  {
    id: "apply",
    step: "06",
    name: "Apply",
    eyebrow: "DIRECT PIPELINES",
    headline: "Bypass resume black holes through verified skill matching.",
    description:
      "Skip cold email queues. Partner engineering teams filter candidates based on verified problem telemetry and production capstones, fast-tracking you directly to technical round 1.",
    deliverable: "Direct interview pipelines with Tier-1 tech organizations and high-growth venture teams.",
    metric: "88%+",
    metricLabel: "Skill Match Gate",
    ecosystemConnection: "Transitions learners into Full-Time Impact",
    icon: Briefcase,
    badgeText: "Direct Fast-Track",
  },
  {
    id: "grow",
    step: "07",
    name: "Grow",
    eyebrow: "LIFELONG VELOCITY",
    headline: "Compound career leverage from Junior to Staff Engineer.",
    description:
      "Landing the offer is just the kickoff. Continue leveling up in system design, engineering leadership, and advanced AI primitives with an elite peer craft community.",
    deliverable: "Continuous promotion readiness, architecture council access, and alumni mentorship.",
    metric: "3x",
    metricLabel: "Career Velocity",
    ecosystemConnection: "Continuous Compounding Cycle",
    icon: TrendingUp,
    badgeText: "Lifelong Craft",
  },
]

export function LandingCareerJourneySection() {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0)
  const activeStage = JOURNEY_STAGES[activeStageIndex]
  const ActiveIcon = activeStage.icon

  return (
    <section id="journey" className="py-20 sm:py-24 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 space-y-12 sm:space-y-16">
        
        {/* ==================================================
            1. SECTION HEADER
            ================================================== */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#DEEDFC] text-[#1C49C2] text-xs font-mono font-bold uppercase tracking-wider">
            CAREER JOURNEY
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
            One continuous journey from learner to proven engineer.
          </h2>
          <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal">
            We replaced the disconnected fragmentation of bootcamps, toy tutorials, and cold job boards with a single, unbroken progression pipeline.
          </p>
        </div>

        {/* ==================================================
            2. THE UNIFIED VISUAL STORY (Not seven random boxes)
            A connected flow: Learn → Practice → Build → Prove → Prepare → Apply → Grow
            ================================================== */}
        <div className="rounded-3xl bg-[#FAF8FF] border border-[#E2E8F0] p-6 sm:p-8 lg:p-10 shadow-xs space-y-10">
          
          {/* Continuous Stepper Ribbon (Desktop & Tablet) */}
          <div className="relative">
            {/* Background Connector Track */}
            <div className="hidden lg:block absolute top-1/2 left-6 right-6 -translate-y-1/2 h-1 bg-[#E2E8F0] z-0" />
            
            {/* Filled Progress Arc based on selected stage */}
            <div
              className="hidden lg:block absolute top-1/2 left-6 -translate-y-1/2 h-1 bg-gradient-to-r from-[#1C49C2] via-[#0D6EFD] to-[#0D6EFD] transition-all duration-500 z-0"
              style={{
                width: `${(activeStageIndex / (JOURNEY_STAGES.length - 1)) * 92}%`,
              }}
            />

            {/* Stepper Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-2 relative z-10">
              {JOURNEY_STAGES.map((stage, idx) => {
                const isActive = idx === activeStageIndex
                const isPast = idx < activeStageIndex
                const Icon = stage.icon
                return (
                  <button
                    key={stage.id}
                    onClick={() => setActiveStageIndex(idx)}
                    className={`group text-left p-3 sm:p-3.5 rounded-2xl transition-all cursor-pointer flex flex-col justify-between gap-3 border ${
                      isActive
                        ? "bg-white border-[#1C49C2] shadow-md ring-2 ring-[#1C49C2]/15 scale-[1.03]"
                        : isPast
                        ? "bg-white/90 border-[#CBD5E1] hover:bg-white"
                        : "bg-white/60 border-[#E2E8F0] hover:bg-white hover:border-[#CBD5E1]"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center font-mono font-bold text-xs transition-colors ${
                          isActive
                            ? "bg-[#1C49C2] text-white shadow-xs"
                            : isPast
                            ? "bg-[#0D6EFD] text-white"
                            : "bg-[#F2F3FF] text-[#64748B]"
                        }`}
                      >
                        {isPast ? "✓" : stage.step}
                      </div>

                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-[#DEEDFC] text-[#1C49C2]"
                            : "text-[#94A3B8]"
                        }`}
                      >
                        Step {idx + 1}
                      </span>
                    </div>

                    <div>
                      <h4
                        className={`text-xs sm:text-sm font-bold tracking-tight ${
                          isActive ? "text-[#1C49C2]" : "text-[#0F172A]"
                        }`}
                      >
                        {stage.name}
                      </h4>
                      <p className="text-[11px] text-[#64748B] line-clamp-1 mt-0.5">
                        {stage.badgeText}
                      </p>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          {/* ==================================================
              3. DEEP FOCUS CARD (The Story at the Active Stage)
              ================================================== */}
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 lg:p-10 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: Narrative Story & Transformation */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C49C2]/10 text-[#1C49C2] text-xs font-mono font-bold uppercase tracking-wider">
                    <ActiveIcon className="w-3.5 h-3.5" />
                    <span>{activeStage.eyebrow}</span>
                  </div>
                  <span className="text-xs font-mono text-[#94A3B8]">
                    Phase {activeStage.step} of 07
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                    {activeStage.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                    {activeStage.description}
                  </p>
                </div>

                {/* Deliverable Callout */}
                <div className="p-4 rounded-xl bg-[#FAF8FF] border border-[#DEEDFC] space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#1C49C2]">
                    <CheckCircle2 className="w-4 h-4 text-[#0D6EFD]" />
                    <span>Concrete Milestone Deliverable:</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#0F172A] font-medium leading-relaxed">
                    {activeStage.deliverable}
                  </p>
                </div>

                {/* Pipeline Continuum Indicator */}
                <div className="pt-2 flex items-center justify-between text-xs text-[#64748B] border-t border-[#E2E8F0]">
                  <div className="flex items-center gap-2 font-mono">
                    <span className="w-2 h-2 rounded-full bg-[#0D6EFD]" />
                    <span>Ecosystem link: {activeStage.ecosystemConnection}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {activeStageIndex > 0 && (
                      <button
                        onClick={() => setActiveStageIndex((prev) => prev - 1)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#64748B] hover:text-[#0F172A] hover:bg-[#F2F3FF] transition-colors cursor-pointer"
                      >
                        ← Previous
                      </button>
                    )}
                    {activeStageIndex < JOURNEY_STAGES.length - 1 && (
                      <button
                        onClick={() => setActiveStageIndex((prev) => prev + 1)}
                        className="px-3 py-1.5 rounded-lg text-xs font-bold text-[#1C49C2] hover:bg-[#DEEDFC] transition-colors cursor-pointer"
                      >
                        Next Step →
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Telemetry Card */}
              <div className="lg:col-span-5 bg-gradient-to-br from-[#FAF8FF] to-[#F2F3FF] rounded-2xl border border-[#DEEDFC] p-6 sm:p-8 space-y-6">
                
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-[#1C49C2] text-white flex items-center justify-center shadow-xs">
                    <ActiveIcon className="w-6 h-6" />
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-mono font-extrabold text-[#0F172A]">
                      {activeStage.metric}
                    </span>
                    <span className="block text-[11px] font-mono text-[#64748B] uppercase tracking-wider">
                      {activeStage.metricLabel}
                    </span>
                  </div>
                </div>

                {/* Simulated Verification Pipeline Log */}
                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between text-[11px] text-[#64748B] border-b border-[#E2E8F0] pb-2">
                    <span>STAGE_PIPELINE_VALIDATOR</span>
                    <span className="text-[#0D6EFD] font-bold">STATUS: OK</span>
                  </div>
                  <div className="space-y-1.5 text-[11px] text-[#475569]">
                    <div className="flex items-center justify-between">
                      <span>• Stage Input</span>
                      <span className="font-semibold text-[#0F172A]">Continuous Progression</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>• Evaluator</span>
                      <span className="font-semibold text-[#7C3AED]">Axel AI Companion</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>• Proof Output</span>
                      <span className="font-semibold text-[#0D6EFD]">Cryptographic Signature</span>
                    </div>
                  </div>
                </div>

                {/* Action Link for the Stage */}
                <div>
                  <Link
                    href={
                      activeStage.id === "practice"
                        ? "/dsa"
                        : activeStage.id === "build"
                        ? "#projects"
                        : activeStage.id === "prepare"
                        ? "/axel"
                        : activeStage.id === "apply"
                        ? "#opportunities"
                        : "/courses"
                    }
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1C49C2] hover:bg-[#0D6EFD] text-white text-xs font-bold transition-all shadow-xs active:scale-95 cursor-pointer"
                  >
                    <span>Experience {activeStage.name} in ASCI</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
