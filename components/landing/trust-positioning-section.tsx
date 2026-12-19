"use client"

import React, { useRef, useState, useEffect } from "react"
import Link from "next/link"
import { motion, useScroll, useSpring, useTransform, AnimatePresence } from "framer-motion"
import {
  BookOpen,
  Terminal,
  Cpu,
  Layers,
  Briefcase,
  ArrowRight,
  Sparkles,
  ChevronRight,
} from "lucide-react"

interface PathwayStage {
  id: string
  step: string
  title: string
  subtitle: string
  description: string
  metric: string
  badge: string
  topics: string[]
  ctaText: string
  ctaHref: string
  icon: React.ComponentType<{ className?: string }>
}

const PATHWAY_STAGES: PathwayStage[] = [
  {
    id: "learn",
    step: "01",
    title: "CURRICULUM",
    subtitle: "First-principles engineering theory",
    description: "Structured paths designed from zero to production. Master memory models, operating system primitives, network protocols, and distributed consensus.",
    metric: "12 Curated Engineering Tracks • 80+ Modules",
    badge: "Stage 01: Core Foundations",
    topics: ["Memory Models", "Virtual Memory & Paging", "TCP/IP & Sockets", "Distributed WAL"],
    ctaText: "Explore Curriculum Tracks",
    ctaHref: "/courses",
    icon: BookOpen,
  },
  {
    id: "practice",
    step: "02",
    title: "PRACTICE ARENA",
    subtitle: "Algorithmic rigor & pattern recognition",
    description: "Interactive browser IDE with instant WASM compilation. Solve real algorithmic challenges categorized by invariant patterns, not arbitrary tags.",
    metric: "474 LeetCode-Grade Problems • 25ms WASM",
    badge: "Stage 02: Pattern Mastery",
    topics: ["Sliding Window", "Monotonic Queues", "Graph BFS/DFS", "Dynamic Programming"],
    ctaText: "Launch Practice Arena",
    ctaHref: "/dsa",
    icon: Terminal,
  },
  {
    id: "simulations",
    step: "03",
    title: "SIMULATIONS",
    subtitle: "Visual system topology sandboxes",
    description: "Inspect systems by watching them execute. Trace Raft leader elections, packet queue bottlenecks, cache eviction strategies, and vector RAG pipelines in real-time.",
    metric: "28 Interactive Visualizers • Zero Gimmicks",
    badge: "Stage 03: Topology Inspection",
    topics: ["Raft Consensus", "LSM-Tree Compaction", "Hash Rings", "Vector Cosine Search"],
    ctaText: "Open System Simulators",
    ctaHref: "/simulations",
    icon: Cpu,
  },
  {
    id: "projects",
    step: "04",
    title: "CAPSTONE PROJECTS",
    subtitle: "Production software repositories",
    description: "Build software worth putting on your resume. Multi-threaded engines, distributed key-value stores, and AI agents benchmarked under real concurrency workloads.",
    metric: "4 Full-Scale Capstones • Automated Viva",
    badge: "Stage 04: Proof-of-Work",
    topics: ["FastAPI RAG Pipeline", "Distributed Shortener", "CRDT Canvas", "Rust LSM Storage"],
    ctaText: "View Capstone Projects",
    ctaHref: "/projects",
    icon: Layers,
  },
  {
    id: "career",
    step: "05",
    title: "CAREER RADAR",
    subtitle: "Verified opportunity matching",
    description: "Direct talent matching based on verified code submissions and skill benchmark percentiles. Connect directly with hiring engineering teams.",
    metric: "120+ Active Openings • High-Throughput Matching",
    badge: "Stage 05: Talent Matching",
    topics: ["Backend Internships", "Systems Roles", "Hackathon Squads", "Direct Referrals"],
    ctaText: "Search Opportunities",
    ctaHref: "/career",
    icon: Briefcase,
  },
]

export function LandingTrustPositioningSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStageIndex, setActiveStageIndex] = useState(0)

  // Track scroll through this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 35%"],
  })

  // Smooth spring for the connecting line fill
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.8,
  })

  const lineWidth = useTransform(smoothProgress, [0, 1], ["0%", "100%"])

  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const index = Math.min(
        PATHWAY_STAGES.length - 1,
        Math.floor(latest * PATHWAY_STAGES.length)
      )
      setActiveStageIndex(Math.max(0, index))
    })
    return () => unsubscribe()
  }, [scrollYProgress])

  const currentStage = PATHWAY_STAGES[activeStageIndex]
  const CurrentIcon = currentStage.icon

  return (
    <section
      ref={sectionRef}
      id="ecosystem"
      className="relative py-16 sm:py-20 bg-[#DEEDFC] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-white/10 overflow-hidden transition-colors"
    >
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        
        {/* SECTION HEADER: Unstop Light Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-2">
              <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#174073] dark:text-[#BFDCF9] bg-[#DCEBFE] dark:bg-[#161D2B] border border-[#BFDCF9] dark:border-white/10 px-3 py-1 rounded-full">
                THE ASCI CAPABILITY PATHWAY
              </span>
            </div>

            <h2 className="font-sans font-bold text-[28px] sm:text-[35px] lg:text-[35px] leading-[42px] tracking-normal text-[#1F1F1F] dark:text-white">
              Learning should take you somewhere.
            </h2>

            <p className="font-sans text-[15px] sm:text-[16px] leading-[24px] text-[#383838] dark:text-neutral-300 max-w-xl">
              Every theoretical concept flows directly into algorithmic practice, interactive simulations, verified capstone software, and career discovery.
            </p>
          </div>

          {/* Quick Metrics Counter: Unstop Pill */}
          <div className="flex items-center gap-2.5 bg-white dark:bg-[#111722] px-4 py-2 rounded-full border border-[#E2E2E2] dark:border-white/10 shadow-xs self-start md:self-auto">
            <div className="w-7 h-7 rounded-full bg-[#DCEBFE] dark:bg-[#161D2B] flex items-center justify-center text-[#0D6EFD]">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div className="font-sans text-[12px]">
              <div className="font-bold text-[#1F1F1F] dark:text-white uppercase">5-Stage Progression</div>
              <div className="text-[11px] text-[#727272]">Select stage to inspect</div>
            </div>
          </div>
        </div>

        {/* 2. HORIZONTAL VISUAL PATHWAY (DESKTOP) - UNSTOP LIGHT CARDS */}
        <div className="hidden lg:block space-y-4">
          {/* Active Timeline Bar Track */}
          <div className="relative w-full h-[4px] bg-[#E2E2E2] dark:bg-white/10 rounded-full overflow-hidden">
            <motion.div
              style={{ width: lineWidth }}
              className="absolute left-0 top-0 h-full bg-[#0D6EFD] rounded-full transition-all duration-150"
            />
          </div>

          {/* 5-Stage Compact Bento Cards */}
          <div className="grid grid-cols-5 gap-3">
            {PATHWAY_STAGES.map((stage, idx) => {
              const isPastOrActive = idx <= activeStageIndex
              const isCurrent = idx === activeStageIndex
              const Icon = stage.icon

              return (
                <button
                  key={stage.id}
                  onClick={() => setActiveStageIndex(idx)}
                  className={`p-4 rounded-2xl border transition-all duration-150 cursor-pointer text-left flex flex-col justify-between space-y-2 relative shadow-xs ${
                    isCurrent
                      ? "bg-white dark:bg-[#161D2B] border-[#0D6EFD] ring-2 ring-[#0D6EFD]/20 -translate-y-1"
                      : isPastOrActive
                      ? "bg-white dark:bg-[#111722] border-[#E2E2E2] dark:border-white/10 hover:border-[#0D6EFD]/50"
                      : "bg-white/70 dark:bg-[#07090E]/60 border-[#E2E2E2]/70 dark:border-white/5 opacity-80 hover:opacity-100 hover:bg-white dark:hover:bg-[#111722]"
                  }`}
                >
                  {isCurrent && (
                    <span className="absolute -top-2.5 left-4 px-2 py-0.5 rounded-full bg-[#0D6EFD] text-white font-mono text-[9px] font-bold uppercase tracking-wider">
                      Selected
                    </span>
                  )}

                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-[12px] font-bold ${isCurrent ? "text-[#0D6EFD]" : "text-[#727272]"}`}>
                      {stage.step}
                    </span>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                      isCurrent
                        ? "bg-[#DCEBFE] text-[#0D6EFD] dark:bg-[#232D3F]"
                        : "bg-[#F2F8FE] dark:bg-[#161D2B] text-[#727272]"
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className={`font-mono text-[11px] font-bold tracking-wider uppercase truncate ${isCurrent ? "text-[#0D6EFD]" : "text-[#1F1F1F] dark:text-white"}`}>
                      {stage.title}
                    </h3>
                    <p className="font-sans text-[13px] font-semibold text-[#1F1F1F] dark:text-white mt-0.5 leading-snug line-clamp-1">
                      {stage.subtitle}
                    </p>
                  </div>

                  <p className="font-mono text-[10px] text-[#727272] truncate pt-1.5 border-t border-[#E2E2E2] dark:border-white/10">
                    {stage.metric}
                  </p>
                </button>
              )
            })}
          </div>

          {/* Interactive Deep-Dive Preview Drawer: Unstop White Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="p-5 rounded-2xl bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-white/10 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[10.5px] font-mono font-bold uppercase bg-[#DCEBFE] text-[#174073] border border-[#BFDCF9]">
                    {currentStage.badge}
                  </span>
                  <span className="text-[11.5px] text-[#727272] font-mono">&bull; {currentStage.metric}</span>
                </div>

                <div className="text-[16px] font-sans font-bold text-[#1F1F1F] dark:text-white flex items-center gap-2">
                  <CurrentIcon className="w-4 h-4 text-[#0D6EFD]" />
                  <span>{currentStage.subtitle}</span>
                </div>

                <p className="text-[13px] text-[#383838] dark:text-neutral-300 leading-relaxed font-sans">
                  {currentStage.description}
                </p>

                {/* Sample Topics Tags */}
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[11px] font-mono font-semibold text-[#727272] mr-1">Curated:</span>
                  {currentStage.topics.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 rounded-full bg-[#F2F8FE] dark:bg-[#07090E] text-[11px] font-sans text-[#383838] dark:text-neutral-300 border border-[#E2E2E2] dark:border-white/10">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link: Unstop Primary Button */}
              <div className="shrink-0 flex flex-col items-stretch gap-1.5 w-full md:w-auto">
                <Link
                  href={currentStage.ctaHref}
                  className="inline-flex items-center justify-center gap-2 px-5 h-10 rounded-full bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white text-[13px] font-semibold shadow-xs transition-all cursor-pointer"
                >
                  <span>{currentStage.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-[10.5px] font-mono text-center text-[#727272]">
                  Interactive in sandbox &bull; Instant access
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 3. VERTICAL PROGRESSIVE PATHWAY (MOBILE & TABLET) */}
        <div className="lg:hidden space-y-3">
          <div className="relative border-l-2 border-[#0D6EFD]/40 pl-4 space-y-4 ml-1">
            {PATHWAY_STAGES.map((stage, idx) => {
              const isPastOrActive = idx <= activeStageIndex
              const Icon = stage.icon

              return (
                <div
                  key={stage.id}
                  className="relative p-4 rounded-2xl bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-white/10 shadow-xs space-y-2"
                >
                  {/* Indicator Dot */}
                  <div className={`absolute -left-[23px] top-4 w-3.5 h-3.5 rounded-full border-2 border-[#DEEDFC] dark:border-[#0B0E14] ${
                    isPastOrActive ? "bg-[#0D6EFD]" : "bg-[#E2E2E2] dark:bg-[#161D2B]"
                  }`} />

                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#0D6EFD]">
                      {stage.step} {"//"} {stage.title}
                    </span>
                    <Icon className="w-4 h-4 text-[#727272]" />
                  </div>

                  <h3 className="font-sans font-bold text-[15px] text-[#1F1F1F] dark:text-white leading-snug">
                    {stage.subtitle}
                  </h3>

                  <p className="text-[12.5px] text-[#383838] dark:text-neutral-300 leading-relaxed font-sans">
                    {stage.description}
                  </p>

                  <div className="pt-2 border-t border-[#E2E2E2] dark:border-white/10 flex items-center justify-between">
                    <span className="text-[10.5px] font-mono text-[#727272] truncate">{stage.metric}</span>
                    <Link
                      href={stage.ctaHref}
                      className="text-[11.5px] font-semibold text-[#0D6EFD] flex items-center gap-1 shrink-0"
                    >
                      <span>Explore</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}
