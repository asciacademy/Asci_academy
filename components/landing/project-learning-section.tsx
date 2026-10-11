"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Code2,
  Terminal,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  Database,
  Network,
  Activity,
  HardDrive,
  Radio,
  FileCode,
  GitBranch,
  ShieldCheck,
  Zap,
  Play,
  RotateCcw,
  Boxes,
} from "lucide-react"

interface ProjectItem {
  id: string
  title: string
  difficulty: "Intermediate" | "Advanced"
  technologies: string[]
  skills: string[]
  summary: string
  architectureFlow: { step: string; label: string; desc: string }[]
  challenges: string
  expectedOutcome: string
  benchmarkSLA: string
  uiPreview: {
    type: "rag" | "shortener" | "collab" | "storage"
    tag: string
    title: string
    stats: { label: string; val: string }[]
    terminalSnippet: string
  }
}

const PROJECTS: ProjectItem[] = [
  {
    id: "rag-assistant",
    title: "AI Knowledge Assistant",
    difficulty: "Intermediate",
    technologies: ["Python 3.12", "FastAPI", "Qdrant", "PostgreSQL"],
    skills: ["LLMs", "Vector Indexing", "FastAPI Streaming"],
    summary: "Production-grade documentation reasoning assistant combining dense vector embeddings with cross-encoder re-ranking for zero-hallucination query resolution.",
    architectureFlow: [
      { step: "01 Ingest", label: "Semantic Chunking", desc: "Recursive splitter preserving AST boundaries" },
      { step: "02 Vectorize", label: "Dense Embeddings", desc: "1536-dim vector projection using OpenAI & bge-large" },
      { step: "03 Retrieve", label: "HNSW Ann Index", desc: "Sub-15ms approximate nearest neighbor search" },
      { step: "04 Re-Rank", label: "Cross-Encoder", desc: "Precision top-5 passage scoring" },
      { step: "05 Stream", label: "FastAPI SSE", desc: "Token-by-token events with source attribution" },
    ],
    challenges: "Preserving cross-chunk context boundaries while maintaining sub-100ms vector cosine retrieval latency across concurrent worker threads.",
    expectedOutcome: "Fully deployed retrieval pipeline with citations, benchmarked against real RFCs with 0% fabricated references.",
    benchmarkSLA: "P99 < 85ms • 0% Hallucination Rate",
    uiPreview: {
      type: "rag",
      tag: "Vector Pipeline // RAG v2.4",
      title: "Query: 'Raft election safety theorem proof'",
      stats: [
        { label: "Vector Dims", val: "1536" },
        { label: "Similarity", val: "0.964" },
        { label: "Latency", val: "42ms" },
      ],
      terminalSnippet: "200 OK • Grounded chunk #41 retrieved • 0 hallucination verified",
    },
  },
  {
    id: "url-shortener",
    title: "Distributed URL Shortener",
    difficulty: "Advanced",
    technologies: ["Next.js", "Redis Cluster", "PostgreSQL", "Docker"],
    skills: ["Caching Mitigation", "Consistent Hashing", "System Design"],
    summary: "High-throughput global redirection engine using Base62 encoding, Redis write-through caching, and distributed Bloom filters to eliminate database stampedes.",
    architectureFlow: [
      { step: "01 Ingress", label: "HAProxy LB", desc: "Round-robin SSL termination and rate limiting" },
      { step: "02 Gatekeeper", label: "Bloom Filter", desc: "In-memory bitset checking key existence in 0.2ms" },
      { step: "03 Cache", label: "Redis Cluster", desc: "Write-through distributed LRU cache with 99.4% hit ratio" },
      { step: "04 Range Alloc", label: "ZooKeeper Token", desc: "Atomic 10k ID token ranges to avoid locks" },
      { step: "05 Storage", label: "Sharded Postgres", desc: "Partitioned hash storage for click analytics" },
    ],
    challenges: "Handling 100,000 req/sec cache stampedes during flash spikes and avoiding hash collisions with distributed atomic counter ranges.",
    expectedOutcome: "Sustained 50,000 req/sec redirection capacity with sub-5ms P99 latency and automated tier-1 click analytics.",
    benchmarkSLA: "P99 < 3.2ms • 48.5k req/s",
    uiPreview: {
      type: "shortener",
      tag: "System Design // Ingress Router",
      title: "POST /api/v1/shorten -> b62://x9K2q",
      stats: [
        { label: "Hit Ratio", val: "99.4%" },
        { label: "P99 SLA", val: "3.2ms" },
        { label: "Throughput", val: "48k req/s" },
      ],
      terminalSnippet: "Bloom filter: 0 false positives • Redis cache HIT in 1.4ms",
    },
  },
  {
    id: "collab-tool",
    title: "Real-Time Collaboration Engine",
    difficulty: "Advanced",
    technologies: ["React", "WebSockets", "Node.js", "CRDTs"],
    skills: ["Real-time Systems", "Event Sourcing", "State Convergence"],
    summary: "Multiplayer interactive canvas engine implementing Conflict-Free Replicated Data Types (CRDTs) over multiplexed WebSockets for collaborative editing.",
    architectureFlow: [
      { step: "01 Client", label: "Canvas UI", desc: "60fps zero-lag optimistic UI dispatch with local state patch" },
      { step: "02 Transport", label: "Multiplexed WS", desc: "Binary packed protobuf frames over WebSockets" },
      { step: "03 Sync", label: "Yjs CRDT Engine", desc: "Deterministic peer state convergence without locks" },
      { step: "04 Fanout", label: "Redis Pub/Sub", desc: "Inter-node message broker broadcasting deltas in <10ms" },
      { step: "05 Persistence", label: "Append-Only Log", desc: "Immutable event store with snapshot compaction" },
    ],
    challenges: "Resolving simultaneous offline state divergences deterministically without central server locking or noticeable cursor jitter.",
    expectedOutcome: "Collaborative whiteboard sustaining 50+ concurrent editors per room at 60 FPS with sub-15ms broadcast propagation.",
    benchmarkSLA: "60.0 FPS • Sub-12ms Peer Sync",
    uiPreview: {
      type: "collab",
      tag: "Networking // CRDT Sync Engine",
      title: "Channel: #room-design-8 • 32 Active Peers",
      stats: [
        { label: "Sync Latency", val: "12ms" },
        { label: "FPS", val: "60.0" },
        { label: "Conflict Res", val: "100%" },
      ],
      terminalSnippet: "CRDT state merged: vector clock synchronized across 32 clients",
    },
  },
  {
    id: "storage-engine",
    title: "High-Performance LSM Storage Engine",
    difficulty: "Advanced",
    technologies: ["Rust", "Tokio", "Direct I/O", "Valgrind"],
    skills: ["Memory Management", "Concurrency", "Low-Level I/O"],
    summary: "Log-Structured Merge-Tree (LSM) embedded storage engine with MemTable skip-lists, append-only write-ahead logs, and background tiered compaction.",
    architectureFlow: [
      { step: "01 Inbound", label: "Direct WAL", desc: "Direct I/O sequential append bypassing OS buffer cache" },
      { step: "02 In-Memory", label: "MemTable SkipList", desc: "Lock-free concurrent skiplist for O(log n) writes" },
      { step: "03 Flush", label: "Immutable MemTable", desc: "Background thread serialization into SSTables" },
      { step: "04 Indexing", label: "Block Bloom Filter", desc: "Per-SSTable bloom filter avoiding disk seeks" },
      { step: "05 Compaction", label: "Leveled Merging", desc: "Tiered background merge sort eliminating garbage" },
    ],
    challenges: "Designing zero-copy block readers that directly utilize OS page caching while coordinating atomic multi-threaded compaction swaps.",
    expectedOutcome: "Standalone embedded database engine sustaining 120,000 write ops/sec with zero heap allocation in the critical read path.",
    benchmarkSLA: "120,000 write ops/sec • Zero Allocations",
    uiPreview: {
      type: "storage",
      tag: "Kernel I/O // LSM Storage v1.2",
      title: "Write-Ahead Log: Active Flush to SSTable-04",
      stats: [
        { label: "Write Ops", val: "120k/s" },
        { label: "Disk Amplif", val: "1.12x" },
        { label: "Zero-Copy", val: "Active" },
      ],
      terminalSnippet: "MemTable flushed: 64MB SSTable-04 written in 18ms",
    },
  },
]

export function LandingProjectLearningSection() {
  const [activeTabMap, setActiveTabMap] = useState<Record<string, "overview" | "architecture" | "challenges">>({})
  const [runningBenchmarkId, setRunningBenchmarkId] = useState<string | null>(null)
  const [benchmarkCompletedMap, setBenchmarkCompletedMap] = useState<Record<string, boolean>>({})

  const getActiveTab = (id: string) => activeTabMap[id] || "overview"

  const setTab = (id: string, tab: "overview" | "architecture" | "challenges") => {
    setActiveTabMap((prev) => ({ ...prev, [id]: tab }))
  }

  const triggerRunBenchmark = (id: string) => {
    setRunningBenchmarkId(id)
    setTimeout(() => {
      setRunningBenchmarkId(null)
      setBenchmarkCompletedMap((prev) => ({ ...prev, [id]: true }))
    }, 500)
  }

  return (
    <section className="py-16 sm:py-20 bg-[#FFFFFF] dark:bg-[#0B0E14] border-b border-[#E2E2E2] dark:border-[#232D3F] transition-colors">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        {/* ===================================================================
            SECTION HEADER: EDITORIAL HEADLINE + PROPOSITION
            =================================================================== */}
        <div className="max-w-3xl space-y-2">
          <div className="inline-flex items-center gap-2">
            <span className="font-mono text-[11px] font-bold tracking-[0.08em] uppercase text-[#1F1F1F] dark:text-[#0073E6] bg-[#F2F8FE] dark:bg-[#161D2B] border border-[#E2E2E2] dark:border-[#232D3F] px-2.5 py-0.5 rounded-md">
              PORTFOLIO CAPSTONES &amp; PROOF-OF-WORK
            </span>
          </div>

          <h2 className="font-sans font-bold text-[32px] sm:text-[42px] lg:text-[48px] leading-[1.06] tracking-[-0.02em] text-[#1F1F1F] dark:text-[#FFFFFF]">
            Build something worth putting your name on.
          </h2>

          <p className="font-sans text-[15px] sm:text-[16px] leading-relaxed text-[#383838] dark:text-[#D1D5DB] max-w-2xl">
            Projects turn theoretical knowledge into demonstrable engineering ability. You construct resilient, benchmarked systems with verifiable architecture.
          </p>
        </div>

        {/* ===================================================================
            EDITORIAL PROJECT PANELS: Compact 2x2 Grid (Reduced Cognitive Load)
            =================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PROJECTS.map((project) => {
            const currentTab = getActiveTab(project.id)
            const isBenchmarking = runningBenchmarkId === project.id
            const isBenchmarked = benchmarkCompletedMap[project.id]

            return (
              <div
                key={project.id}
                className="rounded-2xl bg-white dark:bg-[#111722]/70 border border-[#E2E2E2] dark:border-[#232D3F] hover:border-[#0073E6]/60 p-5 sm:p-6 flex flex-col justify-between space-y-4 transition-all duration-200 shadow-xs hover:shadow-[0_6px_24px_rgba(212,184,114,0.08)]"
              >
                {/* Panel Header */}
                <div className="space-y-3">
                  
                  {/* Top Badges: Difficulty & Tech Stack */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-bold uppercase tracking-wider bg-[#F2F8FE] dark:bg-[#161D2B] text-[#1F1F1F] dark:text-[#0073E6] border border-[#E2E2E2] dark:border-[#232D3F]">
                        {project.difficulty}
                      </span>
                      <span className="text-[10.5px] font-mono text-[#0073E6] dark:text-[#38bdf8] font-semibold bg-[#0073E6]/10 dark:bg-[#0073E6]/20 px-2 py-0.5 rounded border border-[#0073E6]/25">
                        {project.benchmarkSLA}
                      </span>
                    </div>

                    <div className="text-[11px] font-mono text-[#727272] dark:text-[#727272]">
                      {project.technologies.slice(0, 3).join(" • ")}
                    </div>
                  </div>

                  {/* Title & Core Summary */}
                  <div>
                    <h3 className="font-sans font-bold text-[22px] sm:text-[24px] text-[#1F1F1F] dark:text-[#FFFFFF] leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-[13px] text-[#383838] dark:text-[#D1D5DB] leading-relaxed mt-1 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  {/* Authentic Product UI & Architecture Preview Box: Compact */}
                  <div className="rounded-xl bg-[#0B0E14] border border-[#232D3F] p-3.5 text-[#FFFFFF] font-mono space-y-2.5 shadow-xs">
                    
                    {/* Header bar */}
                    <div className="flex items-center justify-between text-[10.5px] pb-1.5 border-b border-[#232D3F] text-[#727272]">
                      <span className="text-[#0073E6] font-semibold">{project.uiPreview.tag}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => triggerRunBenchmark(project.id)}
                          disabled={isBenchmarking}
                          className="px-2 py-0.5 rounded bg-[#161D2B] hover:bg-[#232D3F] text-[#0073E6] hover:text-white transition-colors cursor-pointer text-[10px] flex items-center gap-1 border border-[#232D3F]"
                        >
                          {isBenchmarking ? (
                            <>
                              <RotateCcw className="w-2.5 h-2.5 animate-spin" />
                              <span>Running...</span>
                            </>
                          ) : (
                            <>
                              <Play className="w-2.5 h-2.5 text-[#0073E6]" />
                              <span>{isBenchmarked ? "Re-Test" : "Run Live SLA"}</span>
                            </>
                          )}
                        </button>
                        <span className="text-[#0073E6] dark:text-[#38bdf8] font-semibold flex items-center gap-1 text-[10px]">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Verified</span>
                        </span>
                      </div>
                    </div>

                    {/* Simulation Preview Title */}
                    <div className="text-[11.5px] font-semibold text-[#FFFFFF] truncate">
                      {project.uiPreview.title}
                    </div>

                    {/* Telemetry Stats: Compact */}
                    <div className="grid grid-cols-3 gap-1.5 py-0.5">
                      {project.uiPreview.stats.map((s, idx) => (
                        <div key={idx} className="p-1.5 rounded bg-[#07090E] border border-[#232D3F] text-center">
                          <span className="text-[9px] text-[#727272] uppercase block">{s.label}</span>
                          <span className="text-[12px] font-bold text-[#FFFFFF]">{s.val}</span>
                        </div>
                      ))}
                    </div>

                    {/* Terminal execution log */}
                    <div className="flex items-center gap-1.5 text-[10.5px] text-[#0073E6] dark:text-[#38bdf8] pt-0.5">
                      <Terminal className="w-3 h-3 shrink-0" />
                      <span className="truncate">{project.uiPreview.terminalSnippet}</span>
                    </div>
                  </div>

                  {/* Tab Selector: Skills Gained | Architecture | Challenges (Compact) */}
                  <div className="space-y-2 pt-0.5">
                    <div className="flex items-center gap-1 p-1 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/60 border border-[#E2E2E2] dark:border-[#232D3F] text-[11px] font-mono">
                      {[
                        { id: "overview", label: "Skills Gained" },
                        { id: "architecture", label: "Architecture Pipeline" },
                        { id: "challenges", label: "Constraints Solved" },
                      ].map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setTab(project.id, t.id as any)}
                          className={`flex-1 py-1 rounded-md transition-colors cursor-pointer text-center ${
                            currentTab === t.id
                              ? "bg-[#0B0E14] text-[#0073E6] dark:bg-[#0073E6] dark:text-white font-semibold shadow-xs"
                              : "text-[#727272] dark:text-[#727272] hover:text-[#1F1F1F] dark:hover:text-[#FFFFFF]"
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {/* Dynamic Tab Drawer: Compact & Fixed Height to prevent layout shift */}
                    <div className="p-3 rounded-lg bg-[#FAF7F0] dark:bg-[#161D2B]/30 border border-[#E2E2E2] dark:border-[#232D3F] text-[12px] min-h-[78px] flex flex-col justify-center">
                      {currentTab === "overview" && (
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-mono uppercase font-bold text-[#1F1F1F] dark:text-[#0073E6]">
                            Core Competencies
                          </span>
                          <div className="flex flex-wrap items-center gap-1">
                            {project.skills.map((skill) => (
                              <span
                                key={skill}
                                className="px-2 py-0.5 rounded-md bg-white dark:bg-[#111722] border border-[#E2E2E2] dark:border-[#232D3F] font-mono text-[11px] text-[#1F1F1F] dark:text-[#FFFFFF] font-medium"
                              >
                                {skill}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentTab === "architecture" && (
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase font-bold text-[#1F1F1F] dark:text-[#0073E6]">
                            End-to-End Pipeline
                          </span>
                          <div className="space-y-1 font-mono text-[11px]">
                            {project.architectureFlow.slice(0, 2).map((f) => (
                              <div key={f.step} className="flex items-center gap-1.5 truncate">
                                <span className="font-bold text-[#1F1F1F] dark:text-[#0073E6] shrink-0">{f.step}:</span>
                                <span className="text-[#1F1F1F] dark:text-[#FFFFFF] font-semibold shrink-0">{f.label}</span>
                                <span className="text-[#727272] dark:text-[#727272] truncate">&bull; {f.desc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentTab === "challenges" && (
                        <div className="space-y-1">
                          <span className="text-[10px] font-mono uppercase font-bold text-[#0073E6]">
                            Hard Constraint
                          </span>
                          <p className="text-[11.5px] text-[#383838] dark:text-[#D1D5DB] leading-snug truncate">
                            {project.challenges}
                          </p>
                          <p className="text-[11px] text-[#0073E6] dark:text-[#38bdf8] font-mono">
                            ✔ Expected SLA: {project.expectedOutcome}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                {/* Card CTA & Specs Footer: Compact */}
                <div className="pt-3 border-t border-[#E2E2E2] dark:border-[#232D3F] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#727272] dark:text-[#727272]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#0073E6]" />
                    <span>Automated Test Harness</span>
                  </div>

                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B0E14] hover:bg-[#07090E] text-[#FFFFFF] dark:bg-[#0073E6] dark:hover:bg-[#005CB8] dark:text-[#1F1F1F] text-[12px] font-semibold transition-colors cursor-pointer shrink-0 shadow-2xs"
                  >
                    <span>Inspect Spec</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
