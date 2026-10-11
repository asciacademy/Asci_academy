"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Terminal,
  Layers,
  Cpu,
  ShieldCheck,
  Server,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Code2,
  Database,
  ExternalLink,
  ChevronRight,
  BarChart2,
  Zap,
  Activity,
  GitBranch,
  Lock,
  Filter,
} from "lucide-react"

interface SkillNode {
  id: string
  step: string
  title: string
  category: string
  level: string
  percent: number
  icon: React.ComponentType<{ className?: string }>
  summary: string
  courses: { code: string; name: string }[]
  projects: string[]
  practiceCount: string
  benchmarks: string
  relatedPaths: string[]
  verificationHash: string
}

const SKILL_NODES: SkillNode[] = [
  {
    id: "programming",
    step: "01",
    title: "Programming",
    category: "Memory & Concurrency",
    level: "Level 4 // Advanced Mastery",
    percent: 92,
    icon: Terminal,
    summary: "Deep comprehension of memory models, stack vs heap allocation, pointer semantics, zero-cost abstractions, and strict type invariants across Go, Rust, and TypeScript.",
    courses: [
      { code: "CS-101", name: "Systems Programming with Go & Rust" },
      { code: "CS-102", name: "Memory Management & Concurrency Primitives" },
    ],
    projects: ["Memory-Safe Thread Pool in Rust", "Custom Arena Memory Allocator in C/Go"],
    practiceCount: "148 Problems Solved (100% Pass)",
    benchmarks: "Zero memory leak verified via Valgrind / ASan",
    relatedPaths: ["Systems Engineering", "Backend Infrastructure", "Compiler Construction"],
    verificationHash: "0x8f4c3e1a90bc7d22",
  },
  {
    id: "data-structures",
    step: "02",
    title: "Data Structures",
    category: "Memory Organization",
    level: "Level 4 // Advanced Mastery",
    percent: 86,
    icon: Layers,
    summary: "Implementation of cache-conscious arrays, lock-free ring buffers, skip-lists, balanced trees, and custom hash map collision strategies with benchmarked cache locality.",
    courses: [
      { code: "CS-201", name: "Cache-Conscious Data Structures" },
      { code: "CS-202", name: "Tree & Graph Storage Topologies" },
    ],
    projects: ["Lock-Free Circular Ring Buffer", "Self-Balancing AVL & Red-Black Trees"],
    practiceCount: "94 Verified Implementations",
    benchmarks: "Sub-microsecond L1/L2 cache hit rate",
    relatedPaths: ["Database Internals", "High-Frequency Trading", "Kernel Engineering"],
    verificationHash: "0x3a992bc44e11df8a",
  },
  {
    id: "algorithms",
    step: "03",
    title: "Algorithms",
    category: "Computational Efficiency",
    level: "Level 3 // Proficient Practitioner",
    percent: 71,
    icon: Cpu,
    summary: "Divide-and-conquer recurrences, multi-source BFS/DFS, network flow min-cut, and dynamic programming state transitions with monotonic queue space optimization.",
    courses: [
      { code: "CS-301", name: "Asymptotic Analysis & Divide & Conquer" },
      { code: "CS-302", name: "Graph Algorithms & Shortest Path" },
    ],
    projects: ["Dijkstra & A* Pathfinding Visualizer", "Dynamic Programming Matrix Multiplier"],
    practiceCount: "112 Algorithmic Submissions",
    benchmarks: "Average runtime beats 91.4% of benchmark corpus",
    relatedPaths: ["Algorithm Engineering", "Competitive Programming", "Quantitative Systems"],
    verificationHash: "0x77b10fa2e3c45689",
  },
  {
    id: "software-engineering",
    step: "04",
    title: "Software Engineering",
    category: "Architecture & Delivery",
    level: "Level 3 // Proficient Practitioner",
    percent: 68,
    icon: ShieldCheck,
    summary: "Strict interface boundaries, test-driven development (TDD), CI/CD pipeline automation, reproducible Docker builds, and semantic API contracts with telemetry instrumentation.",
    courses: [
      { code: "SWE-401", name: "Test-Driven Development & Chaos Testing" },
      { code: "SWE-402", name: "Production Observability & Metrics" },
    ],
    projects: ["Automated Regression Test Harness", "Zero-Downtime Blue/Green Deploy Script"],
    practiceCount: "38 Automated CI Suites Passed",
    benchmarks: "100% branch test coverage across core modules",
    relatedPaths: ["Production Engineering", "DevOps & SRE", "Platform Engineering"],
    verificationHash: "0x91d4e5f7a012b344",
  },
  {
    id: "system-design",
    step: "05",
    title: "System Design",
    category: "Distributed Scalability",
    level: "Level 2 // Developing Capability",
    percent: 54,
    icon: Server,
    summary: "Partition tolerance (CAP theorem), WAL consensus replication (Raft), consistent hashing ring topology, and read-path caching mitigation to eliminate database stampedes.",
    courses: [
      { code: "SYS-501", name: "Distributed Storage & Replication" },
      { code: "SYS-502", name: "High-Throughput Message Brokers" },
    ],
    projects: ["Raft-Based Distributed Key-Value Store", "Kafka Event-Driven Ingestion Pipeline"],
    practiceCount: "18 Distributed Failure Scenarios Solved",
    benchmarks: "P99 latency maintained under 15ms at 50,000 req/sec",
    relatedPaths: ["Cloud Systems Architect", "Distributed Systems Engineer"],
    verificationHash: "0x12c8a994ef0018bc",
  },
  {
    id: "ai-engineering",
    step: "06",
    title: "AI Engineering",
    category: "Machine Intelligence",
    level: "Level 2 // Developing Capability",
    percent: 42,
    icon: Sparkles,
    summary: "High-dimensional vector embeddings, HNSW graph index search, semantic retrieval-augmented generation (RAG), and deterministic model evaluation harnesses.",
    courses: [
      { code: "AI-601", name: "Vector Indexing & Cosine Space Search" },
      { code: "AI-602", name: "Agentic Tool-Use & MCP Protocols" },
    ],
    projects: ["Sub-10ms Vector Search Engine", "Autonomous MCP Reasoning Agent"],
    practiceCount: "14 Pipeline Benchmarks Verified",
    benchmarks: "Zero hallucination grounded retrieval score",
    relatedPaths: ["AI Infrastructure Engineer", "Applied AI Scientist"],
    verificationHash: "0x54f0a28bc391d741",
  },
]

export function LandingSkillDevelopmentSection() {
  const [selectedSkill, setSelectedSkill] = useState<SkillNode>(SKILL_NODES[0])
  const [hoveredSkill, setHoveredSkill] = useState<SkillNode | null>(null)
  const [meterCategory, setMeterCategory] = useState<"all" | "core" | "scale">("all")

  const activeSkill = hoveredSkill || selectedSkill

  const progressMeters = [
    {
      title: "Programming",
      pct: 92,
      category: "core",
      blocks: "██████████",
      empty: "",
      metric: "48 of 52 checks",
      benchmark: "Top 4% cohort",
    },
    {
      title: "Data Structures",
      pct: 86,
      category: "core",
      blocks: "█████████░",
      empty: "░",
      metric: "42 of 48 checks",
      benchmark: "Top 6% cohort",
    },
    {
      title: "Algorithms",
      pct: 71,
      category: "core",
      blocks: "███████░░░",
      empty: "░░░",
      metric: "34 of 48 checks",
      benchmark: "Top 12% cohort",
    },
    {
      title: "Software Engineering",
      pct: 68,
      category: "core",
      blocks: "███████░░░",
      empty: "░░░",
      metric: "28 of 40 checks",
      benchmark: "Top 14% cohort",
    },
    {
      title: "System Design",
      pct: 54,
      category: "scale",
      blocks: "█████░░░░░",
      empty: "░░░░░",
      metric: "26 of 48 checks",
      benchmark: "Core proficient",
    },
    {
      title: "AI Engineering",
      pct: 42,
      category: "scale",
      blocks: "████░░░░░░",
      empty: "░░░░░░",
      metric: "18 of 42 checks",
      benchmark: "Developing",
    },
  ]

  const filteredMeters = progressMeters.filter((m) => {
    if (meterCategory === "all") return true
    return m.category === meterCategory
  })

  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-[#232D3F] transition-colors">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* ===================================================================
            SECTION HEADER: EDITORIAL HEADLINE + PROPOSITION
            =================================================================== */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#1F1F1F] dark:text-[#0073E6] bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] px-2.5 py-0.5 rounded-md">
              COMPETENCY &amp; GROWTH TELEMETRY
            </span>
          </div>

          <h2 className="font-sans font-bold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
            See what you&apos;re becoming good at.
          </h2>

          <p className="font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#383838] dark:text-[#D1D5DB] max-w-2xl">
            ASCI continuously evaluates code execution, benchmark runtimes, and architectural decisions to construct an objective, granular map of your technical capability.
          </p>
        </div>

        {/* ===================================================================
            MAIN 2-COLUMN COMPOSITION:
            Left: Interactive Skill Graph & Inspector (7 cols) - Compact
            Right: Professional Progress Interface (5 cols) - Compact
            =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          
          {/* =================================================================
              LEFT: INTERACTIVE SKILL MAP (7 of 12 cols)
              ================================================================= */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="rounded-2xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-4 sm:p-5 space-y-4 shadow-xs">
              
              {/* Header Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2.5 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0073E6] animate-pulse" />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#1F1F1F] dark:text-[#0073E6]">
                    Interactive Competency Graph
                  </span>
                </div>
                <div className="text-[10.5px] font-mono text-[#727272] dark:text-[#727272] flex items-center gap-1">
                  <Activity className="w-3 h-3 text-[#0073E6] dark:text-[#0073E6]" />
                  <span>Select node to inspect telemetry</span>
                </div>
              </div>

              {/* Node Sequence Grid: Compact 6 Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {SKILL_NODES.map((node) => {
                  const isSelected = selectedSkill.id === node.id
                  const isHovered = hoveredSkill?.id === node.id
                  const Icon = node.icon

                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedSkill(node)}
                      onMouseEnter={() => setHoveredSkill(node)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`p-2.5 rounded-xl text-left transition-all border cursor-pointer relative ${
                        isSelected
                          ? "bg-[#F2F8FE] dark:bg-[#161D2B] border-[#0073E6] text-[#1F1F1F] dark:text-[#FFFFFF] shadow-xs font-semibold ring-1 ring-[#0073E6]/40"
                          : isHovered
                          ? "bg-[#FAF7F0] dark:bg-[#161D2B]/60 border-[#0073E6]/50 text-[#1F1F1F] dark:text-[#FFFFFF]"
                          : "bg-[#FFFFFF] dark:bg-[#0B0E14]/50 border-[#E2E2E2] dark:border-[#232D3F] text-[#727272] dark:text-[#727272] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF]"
                      }`}
                    >
                      <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                        <span className={`font-bold ${isSelected ? "text-[#1F1F1F] dark:text-[#0073E6]" : "text-[#727272] dark:text-[#727272]"}`}>
                          {node.step}
                        </span>
                        <span
                          className={`font-semibold px-1 py-0.2 rounded text-[9.5px] ${
                            isSelected
                              ? "bg-[#0B0E14] text-[#0073E6] dark:bg-[#0073E6] dark:text-white"
                              : "bg-[#E2E2E2] dark:bg-[#161D2B] text-[#383838] dark:text-[#D1D5DB]"
                          }`}
                        >
                          {node.percent}%
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <div
                          className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? "bg-[#0B0E14] text-[#0073E6] dark:bg-[#0073E6] dark:text-white"
                              : "bg-[#F2F8FE] dark:bg-[#161D2B] text-[#1F1F1F] dark:text-[#0073E6]"
                          }`}
                        >
                          <Icon className="w-3 h-3" />
                        </div>
                        <div className="font-bold text-[12.5px] leading-snug truncate text-[#1F1F1F] dark:text-[#FFFFFF]">
                          {node.title}
                        </div>
                      </div>

                      <div
                        className={`text-[9.5px] font-mono mt-1 truncate ${
                          isSelected ? "text-[#1F1F1F] dark:text-[#0073E6]" : "text-[#727272] dark:text-[#727272]"
                        }`}
                      >
                        {node.category}
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Node Inspector Panel: Compact */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="p-3.5 sm:p-4 rounded-xl bg-[#FAF7F0] dark:bg-[#0B0E14] border border-[#E2E2E2] dark:border-[#232D3F] space-y-3 shadow-xs"
                >
                  {/* Node Header & Hash */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-[10px] text-[#1F1F1F] dark:text-[#0073E6] font-bold px-1.5 py-0.2 rounded bg-[#F2F8FE] dark:bg-[#161D2B]">
                          NODE {activeSkill.step}
                        </span>
                        <h4 className="font-bold text-[17px] text-[#1F1F1F] dark:text-[#FFFFFF]">
                          {activeSkill.title}
                        </h4>
                      </div>
                      <div className="text-[11px] font-mono text-[#727272] dark:text-[#727272]">
                        {activeSkill.level}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] font-mono text-[10.5px] text-[#1F1F1F] dark:text-[#0073E6] self-start sm:self-center">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0073E6]" />
                      <span>{activeSkill.verificationHash}</span>
                    </div>
                  </div>

                  {/* Summary */}
                  <p className="text-[12.5px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed">
                    {activeSkill.summary}
                  </p>

                  {/* 2-Column Inspection Grid: Compact */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-0.5">
                    
                    {/* Courses */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-[#727272] dark:text-[#727272]">
                        <Code2 className="w-3 h-3 text-[#1F1F1F] dark:text-[#0073E6]" />
                        <span>Curriculum Foundation</span>
                      </div>
                      <div className="space-y-1">
                        {activeSkill.courses.map((course) => (
                          <div
                            key={course.code}
                            className="p-2 rounded-lg bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] text-[11.5px] flex items-center justify-between"
                          >
                            <span className="font-mono font-bold text-[#1F1F1F] dark:text-[#0073E6]">{course.code}</span>
                            <span className="text-[#727272] dark:text-[#727272] truncate max-w-[150px]">{course.name}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Projects */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-[#727272] dark:text-[#727272]">
                        <Zap className="w-3 h-3 text-[#0073E6]" />
                        <span>Demonstrated Proof</span>
                      </div>
                      <div className="space-y-1">
                        {activeSkill.projects.map((proj, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-lg bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] text-[11.5px] text-[#1F1F1F] dark:text-[#FFFFFF] flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-3 h-3 text-[#0073E6] shrink-0" />
                            <span className="truncate font-medium">{proj}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Telemetry Bar */}
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] font-mono">
                    <span className="text-[#727272] dark:text-[#727272]">
                      Practice: <strong className="text-[#1F1F1F] dark:text-[#FFFFFF]">{activeSkill.practiceCount}</strong>
                    </span>
                    <span className="text-[#727272] dark:text-[#727272] flex items-center gap-1">
                      <BarChart2 className="w-3 h-3 text-[#0073E6]" />
                      Benchmark: <strong className="text-[#0073E6]">{activeSkill.benchmarks}</strong>
                    </span>
                  </div>

                  {/* Career Tracks Badges */}
                  <div className="flex flex-wrap items-center gap-1 pt-0.5">
                    <span className="text-[10.5px] font-mono text-[#727272] dark:text-[#727272] mr-1">
                      Unlocks:
                    </span>
                    {activeSkill.relatedPaths.map((path) => (
                      <span
                        key={path}
                        className="px-2 py-0.2 rounded-md bg-[#F2F8FE] dark:bg-[#161D2B] text-[#1F1F1F] dark:text-[#0073E6] border border-[#E2E2E2] dark:border-[#232D3F] font-mono text-[10.5px] font-medium"
                      >
                        {path}
                      </span>
                    ))}
                  </div>

                </motion.div>
              </AnimatePresence>
            </div>

          </div>

          {/* =================================================================
              RIGHT: PROFESSIONAL PROGRESS INTERFACE (5 of 12 cols) - Compact
              ================================================================= */}
          <div className="lg:col-span-5 space-y-4">
            
            <div className="rounded-2xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-4 sm:p-5 space-y-4 shadow-xs">
              
              {/* Header */}
              <div className="space-y-2 pb-2.5 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1F1F1F] dark:text-[#0073E6]">
                    Competency Telemetry
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#0073E6] font-semibold bg-[#0073E6]/10 px-1.5 py-0.2 rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6]" />
                    Live Evaluation
                  </span>
                </div>
                
                <h3 className="font-sans font-bold text-[20px] text-[#1F1F1F] dark:text-[#FFFFFF]">
                  Verified Progress Meters
                </h3>

                {/* Filter Switcher: Compact */}
                <div className="flex items-center gap-1 pt-0.5">
                  {[
                    { id: "all", label: "All Skills" },
                    { id: "core", label: "Core CS" },
                    { id: "scale", label: "Scale & AI" },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setMeterCategory(btn.id as any)}
                      className={`px-2 py-0.5 rounded-md text-[10.5px] font-mono transition-colors cursor-pointer ${
                        meterCategory === btn.id
                          ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0073E6] dark:text-white font-bold"
                          : "bg-[#F2F8FE] dark:bg-[#161D2B] text-[#727272] dark:text-[#727272] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF]"
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Discrete Progress Meters: Compact */}
              <div className="space-y-2">
                {filteredMeters.map((item) => (
                  <div
                    key={item.title}
                    className="space-y-1 p-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#0B0E14]/60 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/40 transition-colors"
                  >
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-bold text-[#1F1F1F] dark:text-[#FFFFFF] font-mono">{item.title}</span>
                      <span className="font-mono font-bold text-[12.5px] text-[#1F1F1F] dark:text-[#0073E6]">{item.pct}%</span>
                    </div>

                    {/* Monospace ASCII Block Meter */}
                    <div className="font-mono text-[11.5px] tracking-[0.1em] select-none">
                      <span className="text-[#1F1F1F] dark:text-[#0073E6]">{item.blocks}</span>
                      <span className="text-[#D1D5DB] dark:text-[#232D3F]">{item.empty}</span>
                    </div>

                    <div className="flex items-center justify-between text-[10px] font-mono text-[#727272] dark:text-[#727272] pt-1 border-t border-[#E2E8F0] dark:border-[#232D3F]">
                      <span>{item.metric}</span>
                      <span className="text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold">{item.benchmark}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Verification Authority Terminal Footer: Compact */}
              <div className="p-3 rounded-xl bg-[#0B0E14] text-[#FFFFFF] font-mono text-[11px] space-y-1.5 border border-[#232D3F] shadow-xs">
                <div className="flex items-center justify-between text-[#727272] text-[10px] border-b border-[#232D3F] pb-1">
                  <span>ENGINE: ASCI-CI-HARNESS</span>
                  <span className="text-[#0073E6] font-bold">AUTOMATED</span>
                </div>
                <p className="text-[#D1D5DB] leading-snug text-[10.5px]">
                  Evaluated through compiler analysis, test branch coverage, sanitizers, and benchmark percentiles.
                </p>
                <div className="pt-0.5 flex items-center justify-between text-[10px] text-[#0073E6]">
                  <span>Crypto Stamp: ed25519-sig-ok</span>
                  <Link href="/dsa" className="underline hover:text-white flex items-center gap-0.5">
                    <span>Run Suite</span>
                    <ArrowRight className="w-2.5 h-2.5" />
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
