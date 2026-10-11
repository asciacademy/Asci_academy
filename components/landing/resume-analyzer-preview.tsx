"use client"

import React, { useState, useRef } from "react"
import Link from "next/link"
import { motion, useReducedMotion } from "framer-motion"
import { FileText, CheckCircle2, AlertCircle, ArrowRight, Zap, Target, BookOpen, Briefcase, Sliders, Check, ShieldAlert } from "lucide-react"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { CountUpNumber } from "./motion-primitives"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"
import { cn } from "@/lib/utils"

/**
 * ============================================================================
 * ASCI RESUME & ATS INTELLIGENCE PREVIEW (Editorial ATS Visualization)
 * ============================================================================
 * Headline: "Turn your resume into an opportunity."
 * Interactive realistic resume preview:
 * - White document enters the viewport
 * - Sapphire scanning line traverses top-to-bottom
 * - Relevant keywords highlighted
 * - ATS READINESS (82%), KEYWORD MATCH (18 / 22), STRUCTURE GOOD, IMPACT NEEDS WORK
 * - 3 authentic improvement suggestions
 * ZERO GREEN TOKENS (Sapphire Blue #0073E6 + ASCI Orange #F05A00).
 */
export function ResumeAnalyzerPreview() {
  const [activeTarget, setActiveTarget] = useState<"ai" | "backend" | "fullstack">("ai")
  const [isOptimized, setIsOptimized] = useState<boolean>(true)
  const containerRef = useRef<HTMLDivElement>(null)
  const resumeCardRef = useGsap3DTilt<HTMLDivElement>(3.5, 1000)
  const scanBeamRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const profiles = {
    ai: {
      title: "AI Systems Engineer",
      readiness: "82%",
      score: 82,
      keywordHits: "18 / 22",
      matchedKeywords: ["PyTorch", "LangChain", "Vector DBs", "MCP", "FastAPI", "Docker", "Python 3.12"],
      missingKeywords: ["Distributed Tracing", "eBPF Profiling"],
      structureStatus: "GOOD",
      impactStatus: "NEEDS WORK",
      suggestions: [
        "Quantify distributed systems throughput: Replace 'Worked on Kafka queues' with 'Scaled Kafka pipeline to 42,000 events/sec with sub-15ms p99 latency'.",
        "Explicitly declare vector embedding benchmarks and memory footprint in production RAG project.",
        "Move core systems skills (PyTorch, MCP, FastAPI) above academic coursework in the header.",
      ],
      recommendedCourse: "Generative AI & LLMs",
      recommendedJob: "Junior AI Systems Engineer @ Synthesia AI Labs",
    },
    backend: {
      title: "Backend Infrastructure",
      readiness: "86%",
      score: 86,
      keywordHits: "19 / 22",
      matchedKeywords: ["Go", "PostgreSQL", "Redis", "Kafka", "Docker", "gRPC", "Linux"],
      missingKeywords: ["eBPF Profiling", "Distributed Consensus"],
      structureStatus: "GOOD",
      impactStatus: "NEEDS WORK",
      suggestions: [
        "Include p99 latency metrics for database indexing optimizations.",
        "Add lock-free concurrency benchmarks in your Go microservice repo.",
        "Highlight PostgreSQL partition schema designs.",
      ],
      recommendedCourse: "Production Backend with Go",
      recommendedJob: "Distributed Systems Backend @ Postman",
    },
    fullstack: {
      title: "Full Stack Architect",
      readiness: "89%",
      score: 89,
      keywordHits: "20 / 22",
      matchedKeywords: ["Next.js 16", "TypeScript", "Tailwind", "PostgreSQL", "Node.js", "REST"],
      missingKeywords: ["WebSockets CRDT", "State Machines"],
      structureStatus: "GOOD",
      impactStatus: "GOOD",
      suggestions: [
        "Demonstrate server action optimistic UI updates with live demo link.",
        "Highlight production Lighthouse performance scores (95+).",
        "Add automated CI/CD pipeline configuration to portfolio.",
      ],
      recommendedCourse: "Full Stack Developer Track",
      recommendedJob: "Full Stack Engineer Intern @ Razorpay",
    },
  }

  const current = profiles[activeTarget]

  useGsapEffect(() => {
    if (!containerRef.current) return
    const board = containerRef.current.querySelector(".resume-dashboard")
    if (board) {
      gsap.fromTo(
        board,
        { opacity: 0, y: 35, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [])

  // GSAP Laser Scan Sweep & Keyword illumination on toggle
  React.useEffect(() => {
    if (prefersReduced || !scanBeamRef.current || !resumeCardRef.current) return

    const beam = scanBeamRef.current
    const card = resumeCardRef.current

    gsap.fromTo(
      beam,
      { top: "-5%", opacity: 1 },
      {
        top: "105%",
        opacity: 0.95,
        duration: 1.15,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.set(beam, { opacity: 0 })
        },
      }
    )

    const chips = card.querySelectorAll(".ats-keyword-chip")
    if (chips.length) {
      gsap.fromTo(
        chips,
        { scale: 0.88, opacity: 0.6 },
        { scale: 1, opacity: 1, duration: 0.35, stagger: 0.05, delay: 0.25, ease: "back.out(2)" }
      )
    }
  }, [activeTarget, prefersReduced])

  return (
    <section
      ref={containerRef}
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#FAFAF8] dark:bg-[#0B0E14] border-b border-[#E6E6E3] dark:border-[#232D3F] transition-colors overflow-hidden"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.25]" coordinateLabel="SYS:ATS-01 // RESUME TELEMETRY" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-[720px]">
            <SectionHeaderTag
              number="07"
              label="ATS INTELLIGENCE"
              code="ASCI-ATS-001 // RECRUITER RUBRIC"
              accent="orange"
            />

            <h2 className="font-ui text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#171717] dark:text-white leading-[1.08]">
              <span>Turn your resume </span>
              <span className="text-[#0073E6]">into an opportunity.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#667085] dark:text-[#94A3B8] font-sans leading-relaxed">
              Recruiters and hiring algorithms look for architectural proof, concrete metric deltas, and keyword depth. Benchmark your resume against real tech roles.
            </p>
          </div>

          {/* Role Target Selector */}
          <div className="flex items-center gap-2 p-1 rounded-full bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-xs self-start md:self-auto">
            <button
              onClick={() => setActiveTarget("ai")}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer",
                activeTarget === "ai"
                  ? "bg-[#171717] text-white dark:bg-white dark:text-[#171717]"
                  : "text-[#667085] hover:text-[#171717]"
              )}
            >
              AI Systems
            </button>
            <button
              onClick={() => setActiveTarget("backend")}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer",
                activeTarget === "backend"
                  ? "bg-[#171717] text-white dark:bg-white dark:text-[#171717]"
                  : "text-[#667085] hover:text-[#171717]"
              )}
            >
              Backend Infra
            </button>
            <button
              onClick={() => setActiveTarget("fullstack")}
              className={cn(
                "px-3.5 py-1.5 rounded-full text-xs font-mono font-bold transition-all cursor-pointer",
                activeTarget === "fullstack"
                  ? "bg-[#171717] text-white dark:bg-white dark:text-[#171717]"
                  : "text-[#667085] hover:text-[#171717]"
              )}
            >
              Full Stack
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* EDITORIAL ATS VISUALIZATION (Document + Diagnostic Dashboard) */}
        {/* ============================================================ */}
        <div className="resume-dashboard grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Clean White Document Preview (6 cols) */}
          <div
            ref={resumeCardRef}
            className="lg:col-span-6 relative bg-white dark:bg-[#111722] rounded-3xl border border-[#E6E6E3] dark:border-[#232D3F] p-6 sm:p-8 shadow-sm overflow-hidden"
          >
            {/* Tactile Inspection Rule Guide (Zero AI glowing bloom) */}
            <div
              ref={scanBeamRef}
              className="absolute left-0 right-0 h-0.5 bg-[#0073E6] pointer-events-none z-30 opacity-0"
            />

            {/* Document Header */}
            <div className="pb-4 mb-4 border-b border-[#E6E6E3] dark:border-[#232D3F] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AppleGlassIcon icon={FileText} variant="xcode-blue" size="sm" />
                <div>
                  <h3 className="font-ui font-extrabold text-lg text-[#171717] dark:text-white">
                    Kavya Sharma
                  </h3>
                  <div className="font-mono text-xs text-[#0073E6] font-semibold">
                    Target: {current.title}
                  </div>
                </div>
              </div>

              <span className="font-mono text-[10px] uppercase tracking-wider text-[#667085] dark:text-[#94A3B8] bg-[#FAFAF8] dark:bg-[#0D1117] px-2.5 py-1 rounded-md border border-[#E6E6E3] dark:border-[#232D3F]">
                DOCUMENT v3.1
              </span>
            </div>

            {/* Document Body: Highlighted Keywords */}
            <div className="space-y-4 text-xs font-ui text-[#555555] dark:text-[#CBD5E1] leading-relaxed">
              <div>
                <div className="font-mono text-[11px] font-bold text-[#171717] dark:text-white uppercase mb-1">
                  TECHNICAL SKILLS
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {current.matchedKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="ats-keyword-chip px-2 py-0.5 rounded font-mono text-[10.5px] bg-[#0073E6]/10 text-[#0073E6] border border-[#0073E6]/30 font-semibold"
                    >
                      ✓ {kw}
                    </span>
                  ))}
                  {current.missingKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded font-mono text-[10.5px] bg-[#F4F4F0] dark:bg-[#1A2333] text-[#8C95A6] border border-[#E6E6E3] dark:border-[#232D3F]"
                    >
                      Missing: {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-[11px] font-bold text-[#171717] dark:text-white uppercase mb-1">
                  EXPERIENCE HIGHLIGHT
                </div>
                <p className="bg-[#FAFAF8] dark:bg-[#0D1117] p-3 rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] font-mono text-[11px] leading-relaxed">
                  Architected distributed agentic reasoning workflows with <strong className="text-[#0073E6]">PyTorch</strong> &amp; <strong className="text-[#0073E6]">FastAPI</strong>. Decreased vector embedding lookup latency by 38% utilizing HNSW indexing in Qdrant.
                </p>
              </div>
            </div>
          </div>

          {/* Right: ATS Readiness Telemetry & Suggestions (6 cols) */}
          <div className="lg:col-span-6 space-y-5">
            {/* 4 Score Telemetry Readout Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-2xl bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-3xs">
                <span className="font-mono text-[10px] text-[#667085] dark:text-[#94A3B8] uppercase block">
                  ATS READINESS
                </span>
                <span className="font-ui font-extrabold text-2xl text-[#F05A00] mt-1 block">
                  {current.readiness}
                </span>
                <span className="font-mono text-[9.5px] text-[#0073E6]">MATCH ACCURACY</span>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-3xs">
                <span className="font-mono text-[10px] text-[#667085] dark:text-[#94A3B8] uppercase block">
                  KEYWORD MATCH
                </span>
                <span className="font-ui font-extrabold text-2xl text-[#171717] dark:text-white mt-1 block">
                  {current.keywordHits}
                </span>
                <span className="font-mono text-[9.5px] text-[#667085]">KEYWORD HITS</span>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-3xs">
                <span className="font-mono text-[10px] text-[#667085] dark:text-[#94A3B8] uppercase block">
                  STRUCTURE
                </span>
                <span className="font-ui font-extrabold text-2xl text-[#0073E6] mt-1 block">
                  {current.structureStatus}
                </span>
                <span className="font-mono text-[9.5px] text-[#667085]">PARSER FRIENDLY</span>
              </div>

              <div className="p-4 rounded-2xl bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-3xs">
                <span className="font-mono text-[10px] text-[#667085] dark:text-[#94A3B8] uppercase block">
                  IMPACT
                </span>
                <span className="font-ui font-extrabold text-2xl text-[#F59E0B] mt-1 block">
                  {current.impactStatus}
                </span>
                <span className="font-mono text-[9.5px] text-[#667085]">METRICS COUNT</span>
              </div>
            </div>

            {/* Actionable Improvement Suggestions Box */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-sm space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-[#E6E6E3] dark:border-[#232D3F]">
                <span className="font-mono text-xs font-bold text-[#171717] dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-[#F05A00]" />
                  <span>ACTIONABLE SUGGESTIONS</span>
                </span>
                <span className="font-mono text-[10.5px] text-[#0073E6]">3 REFINEMENTS</span>
              </div>

              <ul className="space-y-2.5 text-xs font-ui leading-relaxed text-[#555555] dark:text-[#CBD5E1]">
                {current.suggestions.map((sug, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="font-mono text-[11px] font-bold text-[#F05A00] shrink-0 mt-0.5">
                      0{i + 1}.
                    </span>
                    <span>{sug}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#E6E6E3] dark:border-[#232D3F] flex items-center justify-between">
                <div className="text-xs font-mono text-[#667085] dark:text-[#94A3B8] truncate">
                  Target Role: <strong className="text-[#171717] dark:text-white">{current.recommendedJob}</strong>
                </div>

                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1.5 font-ui font-bold text-xs text-[#0073E6] hover:text-[#F05A00] transition-colors shrink-0"
                >
                  <span>Run Full Audit</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
