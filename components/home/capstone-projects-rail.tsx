"use client"

import React from "react"
import Link from "next/link"
import { FolderGit2, ArrowRight } from "lucide-react"

interface CapstoneProject {
  id: string
  title: string
  category: string
  difficulty: "Intermediate" | "Advanced"
  stack: string[]
  description: string
  architectureKey: string
  metrics: string
  href: string
}

const CAPSTONES: CapstoneProject[] = [
  {
    id: "distributed-kv",
    title: "Distributed Fault-Tolerant KV Store",
    category: "Distributed Systems",
    difficulty: "Advanced",
    stack: ["Go", "Raft Consensus", "gRPC", "WAL"],
    description: "Implement leader election, log replication, snapshot compaction, and client request deduplication from scratch.",
    architectureKey: "Multi-Node Raft Cluster",
    metrics: "50,000+ Write ops/sec",
    href: "/projects",
  },
  {
    id: "l3-orderbook",
    title: "Ultra-Low Latency Order Matching Engine",
    category: "Systems & Concurrency",
    difficulty: "Advanced",
    stack: ["C++ 20", "Lock-Free Queues", "Ring Buffers", "Memory Mapping"],
    description: "Design an L3 limit order book with price-time priority, zero dynamic memory allocations on the hot path, and microsecond latency.",
    architectureKey: "Lock-Free Ring Buffer",
    metrics: "< 1.8 Microsecond Matching",
    href: "/projects",
  },
  {
    id: "ai-code-agent",
    title: "Autonomous Code-Review Agent Pipeline",
    category: "AI & Tooling",
    difficulty: "Intermediate",
    stack: ["Python", "FastAPI", "Tree-Sitter AST", "Vector Embeddings"],
    description: "Build an automated pull-request auditor that parses syntax trees, checks algorithmic invariants, and generates surgical diffs.",
    architectureKey: "AST Parsing + LLM Verification",
    metrics: "94% Flaw Detection Rate",
    href: "/projects",
  },
]

export function CapstoneProjectsRail() {
  return (
    <section aria-labelledby="capstones-heading" className="w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#E2E8F0] dark:border-[#1E293B] pb-4">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#0D6EFD] uppercase tracking-wider mb-1">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>BUILD SOMETHING REAL</span>
          </div>
          <h2
            id="capstones-heading"
            className="text-2xl sm:text-[32px] font-bold font-sans text-[#112C4D] dark:text-white tracking-tight"
          >
            Production engineering capstones. Tangible proof of work.
          </h2>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#0D6EFD] hover:underline"
        >
          <span>View All 12 Guided Capstones</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {CAPSTONES.map((proj) => (
          <div
            key={proj.id}
            className="p-5 sm:p-6 rounded-[14px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] hover:border-[#0D6EFD]/50 shadow-card hover:shadow-card-hover transition-all flex flex-col justify-between group"
          >
            <div className="space-y-4">
              {/* Category + Level */}
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-[#0D6EFD] font-semibold">{proj.category}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[#64748B] dark:text-[#94A3B8]">
                  {proj.difficulty}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="font-bold text-base sm:text-lg text-[#1C1C1C] dark:text-white group-hover:text-[#0D6EFD] transition-colors font-sans">
                  {proj.title}
                </h3>
                <p className="text-xs text-[#555555] dark:text-[#94A3B8] mt-2 leading-relaxed">
                  {proj.description}
                </p>
              </div>

              {/* Stack Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {proj.stack.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded-[4px] bg-[#F6F8FA] dark:bg-[#0B131F] border border-[#E2E8F0] dark:border-[#1E293B] text-[10px] font-mono text-[#64748B] dark:text-[#94A3B8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Row: Metrics & Start Action */}
            <div className="pt-4 mt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] flex items-center justify-between">
              <div className="text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
                Target: <strong className="text-[#1C1C1C] dark:text-white">{proj.metrics}</strong>
              </div>

              <Link
                href={proj.href}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] bg-[#F2F8FE] dark:bg-[#0D6EFD]/10 border border-[#DEEDFC] dark:border-[#0D6EFD]/25 text-xs font-semibold text-[#0D6EFD] dark:text-[#60A5FA] group-hover:bg-[#0D6EFD] group-hover:text-white group-hover:border-[#0D6EFD] transition-colors shadow-xs"
              >
                <span>Build Capstone</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
