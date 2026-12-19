"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  BookOpen,
  Terminal,
  Cpu,
  Layers,
  ArrowRight,
  CheckCircle2,
  Check,
  Briefcase,
  Laptop,
  Network,
  Database,
  Server,
} from "lucide-react"

export function LandingCorePlatformSection() {
  const [selectedTrack, setSelectedTrack] = useState<"distributed" | "systems" | "ai">("distributed")
  const [activeCourseModule, setActiveCourseModule] = useState(2)
  const [simActiveNode, setSimActiveNode] = useState<"client" | "lb" | "app" | "cache">("cache")
  const [practiceAccepted, setPracticeAccepted] = useState(true)

  const tracks = {
    distributed: {
      title: "Course: Distributed Systems & Storage",
      trackNo: "Track 03",
      moduleCount: "8 Modules",
      activeLessonNum: "03",
      activeLessonTitle: "Write-Ahead Logging (WAL) & Crash Recovery",
      activeLessonDesc: "Understanding append-only durability before in-memory memtable flushes.",
      modules: [
        { num: "01", title: "Single-Node Storage & B-Trees", status: "completed", duration: "45m" },
        { num: "02", title: "LSM-Tree Compaction & Bloom Filters", status: "completed", duration: "1h 10m" },
        { num: "03", title: "Write-Ahead Logging (WAL) & Crash Recovery", status: "active", duration: "1h 25m" },
        { num: "04", title: "Raft Distributed Consensus Protocol", status: "upcoming", duration: "2h 00m" },
      ],
      progress: "68%",
      passedCheckpoint: "WAL Log File Parsing Test Passed",
    },
    systems: {
      title: "Course: Low-Level Memory & Network Systems",
      trackNo: "Track 01",
      moduleCount: "10 Modules",
      activeLessonNum: "04",
      activeLessonTitle: "Zero-Copy Socket Buffers & epoll Event Loops",
      activeLessonDesc: "Bypassing kernel memory copies with sendfile() and io_uring ring buffers.",
      modules: [
        { num: "01", title: "CPU Cache Lines & False Sharing", status: "completed", duration: "50m" },
        { num: "02", title: "Virtual Memory Paging & TLB Misses", status: "completed", duration: "1h 05m" },
        { num: "03", title: "Atomic CAS & Lock-Free Ring Queues", status: "completed", duration: "1h 30m" },
        { num: "04", title: "Zero-Copy Socket Buffers & epoll", status: "active", duration: "2h 15m" },
      ],
      progress: "75%",
      passedCheckpoint: "Lock-Free Ring Buffer Benchmark: 14M ops/sec",
    },
    ai: {
      title: "Course: Vector Databases & LLM Inference",
      trackNo: "Track 04",
      moduleCount: "6 Modules",
      activeLessonNum: "02",
      activeLessonTitle: "HNSW Graphs & Cosine Vector Indexing",
      activeLessonDesc: "Optimizing nearest-neighbor vector graph navigation for 10M embeddings.",
      modules: [
        { num: "01", title: "Dense Embeddings & Tokenization Math", status: "completed", duration: "40m" },
        { num: "02", title: "HNSW Graphs & Cosine Vector Indexing", status: "active", duration: "1h 20m" },
        { num: "03", title: "Chunking Strategies & Hybrid BM25 Rerankers", status: "upcoming", duration: "1h 15m" },
        { num: "04", title: "Streaming Tool Calling via FastAPI", status: "upcoming", duration: "1h 45m" },
      ],
      progress: "42%",
      passedCheckpoint: "HNSW Recall Rate: 98.4% @ 10k QPS",
    },
  }

  const currentTrack = tracks[selectedTrack]

  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-[#232D3F] transition-colors">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* SECTION HEADER: Compact & Clear */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#1F1F1F] dark:text-[#0D6EFD] bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] px-2.5 py-0.5 rounded-md">
              CORE PLATFORM // WORKSPACE MODULES
            </span>
          </div>

          <h2 className="font-sans font-bold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
            One platform. Multiple ways to grow.
          </h2>

          <p className="font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#383838] dark:text-[#D1D5DB] max-w-2xl">
            Every feature in ASCI is backed by real engineering interfaces. Whether you are studying low-level systems or shipping distributed applications, you work inside authentic production environments.
          </p>
        </div>

        {/* =========================================================================
            FEATURE 01: LEARN (Large Feature Block — Compact Bento & Streamlined)
            ========================================================================= */}
        <div className="rounded-2xl bg-[#F2F8FE]/60 dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-5 sm:p-6 lg:p-7 transition-all hover:border-[#0D6EFD]/60 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            
            {/* Left Narrative: 5 Columns */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-[#1F1F1F] dark:text-[#0D6EFD] uppercase tracking-wider">
                  FEATURE 01 // CURRICULUM
                </span>
                <span className="px-2 py-0.2 rounded-md bg-[#FFFFFF] dark:bg-[#161D2B] text-[10px] font-mono text-[#1F1F1F] dark:text-[#0D6EFD] font-bold border border-[#E2E2E2] dark:border-[#232D3F]">
                  Curated Tracks
                </span>
              </div>

              <h3 className="font-sans font-bold text-[26px] sm:text-[30px] leading-tight tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
                Structured learning paths
              </h3>

              <p className="font-sans text-[14px] leading-relaxed text-[#383838] dark:text-[#D1D5DB]">
                Follow carefully organized paths across systems programming, distributed microservices, AI engineering, data structures, and production architecture.
              </p>

              {/* Interactive Track Selector Pills */}
              <div className="space-y-1 pt-1">
                <span className="text-[10.5px] font-mono font-semibold text-[#727272] dark:text-[#727272] uppercase">Select Track Preview:</span>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: "distributed", label: "Distributed Storage" },
                    { id: "systems", label: "Low-Level Systems" },
                    { id: "ai", label: "Vector AI & LLMs" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setSelectedTrack(t.id as any)
                        setActiveCourseModule(2)
                      }}
                      className={`px-2.5 py-1 rounded-lg text-[11.5px] font-mono transition-all cursor-pointer ${
                        selectedTrack === t.id
                          ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0D6EFD] dark:text-white shadow-xs font-bold border border-[#0D6EFD]/40"
                          : "bg-[#FFFFFF] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] text-[#383838] dark:text-[#D1D5DB] hover:text-[#1F1F1F]"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-1">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0D6EFD] dark:text-white text-[12.5px] font-semibold transition-all shadow-xs cursor-pointer border border-[#0D6EFD]/30"
                >
                  <span>Explore All 12 Tracks</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Product Screen: Authentic Course Interface (7 Columns) */}
            <div className="lg:col-span-7 w-full">
              <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] shadow-xs overflow-hidden">
                
                {/* Course Window Header */}
                <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#F2F8FE] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-[#232D3F] text-[11.5px] font-mono">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-[#0D6EFD]" />
                    <span className="text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold">{currentTrack.title}</span>
                  </div>
                  <span className="text-[#727272] dark:text-[#727272]">{currentTrack.trackNo} &bull; {currentTrack.moduleCount}</span>
                </div>

                {/* Course Content Viewport: Compact & Low Cognitive Load */}
                <div className="p-4 sm:p-5 space-y-3">
                  {/* Active Lesson Banner */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono uppercase font-bold text-[#1F1F1F] dark:text-[#0D6EFD]">
                          Module {currentTrack.activeLessonNum} {"//"} Active
                        </span>
                        <h4 className="font-sans font-bold text-[14px] font-bold text-[#1F1F1F] dark:text-[#FFFFFF]">
                          {currentTrack.activeLessonTitle}
                        </h4>
                      </div>
                      <p className="font-mono text-[11px] text-[#727272] dark:text-[#727272] truncate max-w-md">
                        {currentTrack.activeLessonDesc}
                      </p>
                    </div>

                    <div className="shrink-0">
                      <span className="px-2 py-0.5 rounded-md bg-[#F2F8FE] dark:bg-[#161D2B] text-[10.5px] font-mono font-bold text-[#1F1F1F] dark:text-[#0D6EFD] border border-[#E2E2E2] dark:border-[#232D3F]">
                        {currentTrack.progress} Done
                      </span>
                    </div>
                  </div>

                  {/* Syllabus Modules Step-Through: Compact Rows */}
                  <div className="space-y-1.5">
                    {currentTrack.modules.map((mod, idx) => (
                      <div
                        key={mod.num}
                        onClick={() => setActiveCourseModule(idx)}
                        className={`p-2 rounded-lg border transition-all cursor-pointer flex items-center justify-between text-[12px] ${
                          idx === activeCourseModule
                            ? "bg-[#F2F8FE] dark:bg-[#161D2B] border-[#0D6EFD] text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold"
                            : mod.status === "completed"
                            ? "bg-[#FFFFFF] dark:bg-[#111722] border-[#E2E2E2] dark:border-[#232D3F] text-[#383838] dark:text-[#D1D5DB] hover:border-[#0D6EFD]/40"
                            : "bg-[#FFFFFF] dark:bg-[#111722] border-[#E2E2E2] dark:border-[#232D3F] text-[#727272] dark:text-[#727272] opacity-60"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[10.5px] font-bold text-[#727272] dark:text-[#727272]">
                            {mod.num}
                          </span>
                          <span className="truncate">{mod.title}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono text-[10.5px] text-[#727272] dark:text-[#727272]">{mod.duration}</span>
                          {mod.status === "completed" && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#0D6EFD] dark:text-[#38bdf8]" />
                          )}
                          {idx === activeCourseModule && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#0B0E14] dark:bg-[#0D6EFD]" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Chapter Checkpoints Bar */}
                  <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-[#727272] dark:text-[#727272] border-t border-[#E2E2E2] dark:border-[#232D3F]">
                    <span className="flex items-center gap-1.5 text-[#0D6EFD] dark:text-[#38bdf8] font-medium">
                      <Check className="w-3 h-3" />
                      {currentTrack.passedCheckpoint}
                    </span>
                    <span className="text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold">Verified Sandbox</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            TWO MEDIUM FEATURES: FEATURE 02 (PRACTICE) & FEATURE 03 (SIMULATE)
            ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* FEATURE 02: PRACTICE ARENA (6 Columns) */}
          <div className="lg:col-span-6 rounded-2xl bg-[#F2F8FE]/60 dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-5 sm:p-6 flex flex-col justify-between space-y-4 hover:border-[#0D6EFD]/60 transition-all shadow-xs">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-[#1F1F1F] dark:text-[#0D6EFD] uppercase tracking-wider">
                  FEATURE 02 // PRACTICE ARENA
                </span>
                <span className="px-2 py-0.2 rounded-md bg-[#FFFFFF] dark:bg-[#161D2B] text-[10px] font-mono text-[#1F1F1F] dark:text-[#0D6EFD] font-bold border border-[#E2E2E2] dark:border-[#232D3F]">
                  474 Challenges
                </span>
              </div>

              <h3 className="font-sans font-bold text-[24px] sm:text-[28px] leading-tight tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
                Practice until it becomes instinct.
              </h3>

              <p className="font-sans text-[14px] leading-relaxed text-[#383838] dark:text-[#D1D5DB]">
                Code against production test suites with real compiler runners. Solve algorithmic, systems, and data structures challenges with zero latency.
              </p>
            </div>

            {/* Problem Solving Card Interface: Compact */}
            <div className="rounded-xl bg-[#07090E] border border-[#232D3F] text-slate-100 overflow-hidden text-[11.5px] font-mono shadow-xs">
              <div className="px-3.5 py-2 bg-[#0B0E14] border-b border-[#232D3F] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#0D6EFD]" />
                  <span className="text-[#FFFFFF] font-semibold">LRU Cache Implementation</span>
                </div>
                <button
                  onClick={() => setPracticeAccepted(!practiceAccepted)}
                  className="text-[9.5px] px-2 py-0.5 rounded bg-[#0D6EFD]/20 text-[#0D6EFD] dark:text-[#38bdf8] border border-[#0D6EFD]/30 font-bold cursor-pointer"
                >
                  {practiceAccepted ? "ACCEPTED • 0.2ms" : "RUNNING TEST"}
                </button>
              </div>

              <div className="p-3.5 space-y-2.5">
                <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                  <div className="p-2 rounded bg-[#111722]/60 border border-[#232D3F] space-y-0.5">
                    <span className="text-[9.5px] uppercase text-[#727272] dark:text-[#727272] block">Operation</span>
                    <code className="text-[#E2E8F0] block">cache.put(2, &apos;B&apos;)</code>
                    <code className="text-[#E2E8F0] block">cache.get(1) // Evicts 2</code>
                  </div>
                  <div className="p-2 rounded bg-[#111722]/60 border border-[#232D3F] space-y-0.5">
                    <span className="text-[9.5px] uppercase text-[#727272] dark:text-[#727272] block">Result</span>
                    <code className="text-[#0D6EFD] dark:text-[#38bdf8] block">Node Linked O(1)</code>
                    <span className="text-[9.5px] text-[#727272] dark:text-[#727272]">Doubly-Linked Map</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10.5px] pt-1 border-t border-[#232D3F] text-slate-300">
                  <span>Runtime: <strong>0.2ms</strong> (Faster than 96%)</span>
                  <span>Memory: <strong>18.4 MB</strong></span>
                </div>
              </div>
            </div>

            <div>
              <Link href="/dsa" className="text-[13px] font-semibold text-[#1F1F1F] dark:text-[#0D6EFD] hover:underline flex items-center gap-1.5 cursor-pointer">
                <span>Enter Practice Arena &amp; Solve 474 Challenges</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* FEATURE 03: SIMULATION LAB (6 Columns) */}
          <div className="lg:col-span-6 rounded-2xl bg-[#F2F8FE]/60 dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-5 sm:p-6 flex flex-col justify-between space-y-4 hover:border-[#0D6EFD]/60 transition-all shadow-xs">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-bold text-[#1F1F1F] dark:text-[#0D6EFD] uppercase tracking-wider">
                  FEATURE 03 // SIMULATION LAB
                </span>
                <span className="px-2 py-0.2 rounded-md bg-[#FFFFFF] dark:bg-[#161D2B] text-[10px] font-mono text-[#1F1F1F] dark:text-[#0D6EFD] font-bold border border-[#E2E2E2] dark:border-[#232D3F]">
                  Interactive
                </span>
              </div>

              <h3 className="font-sans font-bold text-[24px] sm:text-[28px] leading-tight tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
                See systems work.
              </h3>

              <p className="font-sans text-[14px] leading-relaxed text-[#383838] dark:text-[#D1D5DB]">
                Explore real distributed architectures. Manipulate packet routing, simulate node failures, trace vector embeddings, and understand system trade-offs visually.
              </p>
            </div>

            {/* Interactive Visual Topology Diagram Card: Compact */}
            <div className="rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] p-3.5 space-y-2.5 font-mono text-xs shadow-xs">
              <div className="flex items-center justify-between pb-1.5 border-b border-[#E2E2E2] dark:border-[#232D3F]">
                <span className="font-bold text-[#1F1F1F] dark:text-[#FFFFFF] text-[11px]">Interactive Request Topology</span>
                <span className="text-[#0D6EFD] dark:text-[#38bdf8] font-semibold text-[10.5px]">14ms Latency &bull; Select Node</span>
              </div>

              <div className="grid grid-cols-4 gap-1.5 text-center text-[10px]">
                {[
                  { id: "client", label: "Client", icon: Laptop },
                  { id: "lb", label: "Nginx LB", icon: Network },
                  { id: "app", label: "App Pod", icon: Server },
                  { id: "cache", label: "Redis Cache", icon: Database },
                ].map((node) => {
                  const NodeIcon = node.icon
                  const isSelected = simActiveNode === node.id
                  return (
                    <button
                      key={node.id}
                      onClick={() => setSimActiveNode(node.id as any)}
                      className={`p-2 rounded-lg border transition-all cursor-pointer flex flex-col items-center gap-1 ${
                        isSelected
                          ? "bg-[#0B0E14] text-[#FFFFFF] dark:bg-[#0D6EFD] dark:text-white border-[#0D6EFD]/40 shadow-2xs font-bold"
                          : "bg-[#F2F8FE] dark:bg-[#111722] border-[#E2E2E2] dark:border-[#232D3F] text-[#1F1F1F] dark:text-[#FFFFFF] hover:border-[#0D6EFD]/50"
                      }`}
                    >
                      <NodeIcon className="w-3.5 h-3.5" />
                      <span>{node.label}</span>
                    </button>
                  )
                })}
              </div>

              <div className="p-2 rounded bg-[#F2F8FE] dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] text-[10.5px] text-[#383838] dark:text-[#D1D5DB] flex items-center justify-between">
                <span className="truncate pr-2">
                  {simActiveNode === "client" && "Origin: TLS 1.3 handshake initiated"}
                  {simActiveNode === "lb" && "Round-Robin routing to least loaded pod"}
                  {simActiveNode === "app" && "FastAPI worker parsing JSON in 1.2ms"}
                  {simActiveNode === "cache" && "Cache hit: Key retrieved from ring in 0.4ms"}
                </span>
                <span className="text-[#1F1F1F] dark:text-[#0D6EFD] font-semibold shrink-0">
                  {simActiveNode === "cache" ? "DB Bypassed" : "Active Hop"}
                </span>
              </div>
            </div>

            <div>
              <Link href="#simulations" className="text-[13px] font-semibold text-[#1F1F1F] dark:text-[#0D6EFD] hover:underline flex items-center gap-1.5 cursor-pointer">
                <span>Explore All 28 System Simulators</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

        </div>

        {/* =========================================================================
            FEATURE 04: OPPORTUNITIES (Horizontal Full-Width Card: Compact & Low Load)
            ========================================================================= */}
        <div className="rounded-2xl bg-[#F2F8FE]/60 dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] p-5 sm:p-6 hover:border-[#0D6EFD]/60 transition-all shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] font-bold text-[#1F1F1F] dark:text-[#0D6EFD] uppercase tracking-wider">
                  FEATURE 04 // CAREER RADAR
                </span>
                <span className="px-2 py-0.2 rounded-md bg-[#0D6EFD]/15 text-[10px] font-mono text-[#0D6EFD] dark:text-[#38bdf8] font-bold">
                  140+ Active Roles
                </span>
              </div>
              <h3 className="font-sans font-bold text-[24px] sm:text-[28px] leading-tight text-[#1F1F1F] dark:text-[#FFFFFF] mt-0.5">
                From capability to opportunity.
              </h3>
            </div>

            <Link
              href="/career"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B0E14] hover:bg-[#111722] text-[#FFFFFF] dark:bg-[#0D6EFD] dark:text-white text-[12px] font-semibold self-start sm:self-auto shadow-xs cursor-pointer border border-[#0D6EFD]/30"
            >
              <span>View All Opportunities</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 3 Real Opportunity Cards: Compact Horizontal Flow */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              {
                company: "Razorpay",
                badge: "R",
                badgeColor: "bg-[#0B0E14] text-[#0D6EFD]",
                role: "AI & ML Summer Intern",
                pay: "₹45,000 / mo",
                match: "96% Match",
                deadline: "4 days",
                tags: ["Python", "FastAPI", "Postgres"],
              },
              {
                company: "PhonePe",
                badge: "P",
                badgeColor: "bg-[#111722] text-[#FFFFFF]",
                role: "Associate Systems Engineer",
                pay: "₹18 – ₹24 LPA",
                match: "92% Match",
                deadline: "6 days",
                tags: ["Go", "Kafka", "Docker"],
              },
              {
                company: "Zepto",
                badge: "Z",
                badgeColor: "bg-[#161D2B] text-[#0D6EFD]",
                role: "Platform Infrastructure Trainee",
                pay: "₹60,000 / mo",
                match: "89% Match",
                deadline: "10 days",
                tags: ["Kubernetes", "Redis", "Linux"],
              },
            ].map((opp) => (
              <div
                key={opp.company}
                className="p-3.5 rounded-xl bg-[#FFFFFF] dark:bg-[#07090E] border border-[#E2E2E2] dark:border-[#232D3F] space-y-2 hover:border-[#0D6EFD]/50 transition-all shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-6 h-6 rounded-md ${opp.badgeColor} border border-[#0D6EFD]/30 flex items-center justify-center font-mono font-bold text-[11px] shadow-2xs`}>
                      {opp.badge}
                    </div>
                    <span className="font-sans font-bold text-[14px] text-[#1F1F1F] dark:text-[#FFFFFF]">{opp.company}</span>
                  </div>
                  <span className="px-1.5 py-0.2 rounded font-mono text-[10px] font-bold bg-[#F2F8FE] dark:bg-[#161D2B] text-[#1F1F1F] dark:text-[#0D6EFD] border border-[#E2E2E2] dark:border-[#232D3F]">
                    {opp.match}
                  </span>
                </div>
                <div>
                  <div className="text-[12px] font-semibold text-[#1F1F1F] dark:text-[#FFFFFF] truncate">{opp.role}</div>
                  <div className="font-mono text-[10.5px] text-[#727272] dark:text-[#727272]">{opp.pay}</div>
                </div>
                <div className="flex flex-wrap gap-1">
                  {opp.tags.map((tag) => (
                    <span key={tag} className="px-1.5 py-0.2 rounded text-[9.5px] font-mono bg-[#F2F8FE] dark:bg-[#111722] text-[#383838] dark:text-[#D1D5DB] border border-[#E2E2E2] dark:border-[#232D3F]">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="pt-1.5 border-t border-[#E2E2E2] dark:border-[#232D3F] flex items-center justify-between text-[10.5px] font-mono text-[#727272] dark:text-[#727272]">
                  <span>Closes in {opp.deadline}</span>
                  <Link href="/career" className="text-[#1F1F1F] dark:text-[#0D6EFD] hover:underline font-sans font-semibold">
                    Apply &rarr;
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
