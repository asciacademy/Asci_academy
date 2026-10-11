"use client"

import React, { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  Code2,
  Cpu,
  Layers,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Terminal,
  Database,
  Cloud,
  Bot,
  CheckCircle2,
  Workflow,
  ExternalLink,
} from "lucide-react"
import { Container } from "@/components/foundation/container"
import { SectionHeader } from "@/components/foundation/section-header"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"

export interface CurriculumLayer {
  id: "foundations" | "engineering" | "systems" | "intelligence"
  number: string
  name: string
  tagline: string
  level: string
  icon: typeof Code2
  disciplines: {
    name: string
    highlight: string
    description: string
    sampleCourses: string[]
    projectExample: {
      title: string
      summary: string
    }
  }[]
}

export const CURRICULUM_LAYERS: CurriculumLayer[] = [
  {
    id: "foundations",
    number: "01",
    name: "FOUNDATIONS",
    tagline: "Language Runtimes & Core Invariants",
    level: "Beginner → Intermediate",
    icon: Code2,
    disciplines: [
      {
        name: "Programming",
        highlight: "Syntax, Typing & Memory Mental Models",
        description:
          "Master procedural logic, reference types, scope hierarchies, and strict version control workflows.",
        sampleCourses: ["Production Python Engineering", "Java for Beginners"],
        projectExample: {
          title: "Memory Profiler & Bytecode Parser",
          summary: "Inspect execution frames and evaluate stack allocation vs heap heap pointers.",
        },
      },
      {
        name: "Python",
        highlight: "CPython Internals & Asyncio Event Loops",
        description:
          "Deep dive into the Global Interpreter Lock (GIL), bytecode compilation, generator pipelines, and asyncio concurrency.",
        sampleCourses: ["Production Python Engineering", "Python for Systems"],
        projectExample: {
          title: "Non-blocking Async Crawler",
          summary: "Concurrent request dispatcher sustaining 2,500 requests/sec with rate limit backoff.",
        },
      },
      {
        name: "Computer Science",
        highlight: "Architecture, Operating Systems & Networks",
        description:
          "Understand process scheduling, virtual memory, POSIX file descriptors, and socket communication from first principles.",
        sampleCourses: ["Computer Science Fundamentals", "Operating Systems Theory"],
        projectExample: {
          title: "Lightweight Unix Shell",
          summary: "Build a pipe-aware REPL with fork/exec process isolation and signal handling.",
        },
      },
    ],
  },
  {
    id: "engineering",
    number: "02",
    name: "ENGINEERING",
    tagline: "Algorithms, Microservices & Data Layer",
    level: "Core Engineering",
    icon: Layers,
    disciplines: [
      {
        name: "DSA",
        highlight: "Asymptotic Complexity & Data Structures",
        description:
          "Master linked nodes, binary heaps, dynamic programming invariants, and graph traversals with rigorous big-O analysis.",
        sampleCourses: ["DSA Problem Solving Masterclass", "Graph Algorithms in Practice"],
        projectExample: {
          title: "Concurrent SkipList MemTable",
          summary: "Lock-free skip list with optimistic concurrent reader/writer guarantees.",
        },
      },
      {
        name: "Backend",
        highlight: "Concurrent Runtimes & Resilient APIs",
        description:
          "Engineer robust HTTP/gRPC backend services, structured logging, idempotent handlers, and middleware chains.",
        sampleCourses: ["Go Microservices Engineering", "Java Enterprise Systems"],
        projectExample: {
          title: "Order Settlement Gateway",
          summary: "Low-latency API proxy processing requests with deterministic error boundaries.",
        },
      },
      {
        name: "Databases",
        highlight: "B-Trees, ACID Guarantees & Index Tuning",
        description:
          "Design normalized relational schemas, query planner inspection, write-ahead logs, and connection pooling.",
        sampleCourses: ["Relational Database Internals", "PostgreSQL Optimization"],
        projectExample: {
          title: "Write-Ahead Log Engine",
          summary: "Crash-resilient append-only commit ledger with CRC32 block verification.",
        },
      },
      {
        name: "APIs",
        highlight: "REST, gRPC, Protocol Buffers & Streams",
        description:
          "Design type-safe contracts, backward-compatible schemas, bidirectional streaming, and token bucket rate limits.",
        sampleCourses: ["gRPC & High-Throughput Services", "RESTful Architecture Design"],
        projectExample: {
          title: "Binary Telemetry Streamer",
          summary: "Compact Proto3 streaming pipeline with zero heap allocations on hot paths.",
        },
      },
    ],
  },
  {
    id: "systems",
    number: "03",
    name: "SYSTEMS",
    tagline: "High-Throughput Distributed Architecture",
    level: "Advanced & Staff Level",
    icon: Cpu,
    disciplines: [
      {
        name: "System Design",
        highlight: "Scalability, Partitioning & Tradeoffs",
        description:
          "Evaluate CAP theorem compromises, consistent hashing rings, read/write replication, and global edge CDNs.",
        sampleCourses: ["System Design & High-Scalability Architectures", "Enterprise Architecture Patterns"],
        projectExample: {
          title: "Distributed Rate Limiter",
          summary: "Multi-datacenter sliding window counter using Redis clusters and Lua scripts.",
        },
      },
      {
        name: "Distributed Systems",
        highlight: "Raft Consensus, Sagas & Partition Tolerance",
        description:
          "Construct decentralized state machines resilient to split-brain events, network partitions, and cascading failures.",
        sampleCourses: ["Distributed Systems Principles", "Consensus Algorithms"],
        projectExample: {
          title: "Raft Consensus Key-Value Store",
          summary: "Linearizable replicated log state machine verified under Jepsen partition tests.",
        },
      },
      {
        name: "Cloud",
        highlight: "Containers, Orchestration & GitOps",
        description:
          "Automate deployment pipelines with immutable Docker images, Kubernetes controller patterns, and metric observability.",
        sampleCourses: ["Cloud Infrastructure & Kubernetes", "Production Observability"],
        projectExample: {
          title: "Zero-Downtime Canary Controller",
          summary: "Automated traffic weight router with automatic rollback on metric regression.",
        },
      },
    ],
  },
  {
    id: "intelligence",
    number: "04",
    name: "INTELLIGENCE",
    tagline: "Vector Retrieval, Agents & Automation",
    level: "Applied AI Engineering",
    icon: Sparkles,
    disciplines: [
      {
        name: "Machine Learning",
        highlight: "Mathematical Foundations & Evaluation",
        description:
          "Understand gradient descent, loss landscapes, model calibration, cross-validation, and inference latency profiling.",
        sampleCourses: ["Machine Learning Systems Engineering", "Applied Math for AI"],
        projectExample: {
          title: "Feature Store & Inference Cache",
          summary: "Sub-5ms embedding retrieval pipeline with cosine similarity indexing.",
        },
      },
      {
        name: "Generative AI & LLMs",
        highlight: "Attention Mechanisms & Transformer Pipelines",
        description:
          "Evaluate tokenization boundaries, context window memory efficiency, structured JSON outputs, and latency optimization.",
        sampleCourses: ["Agentic AI Full Course 2026", "Generative AI Systems"],
        projectExample: {
          title: "Deterministic Structured Output Proxy",
          summary: "Constrained grammar sampling engine ensuring strict schema compliance.",
        },
      },
      {
        name: "Agents & RAG",
        highlight: "Autonomous Reasoning Loops (PRAL) & Hybrid Search",
        description:
          "Design multi-turn goal execution loops, dense/sparse reciprocal rank fusion, context pruning, and verification guards.",
        sampleCourses: ["Agentic AI Full Course 2026", "Enterprise RAG Architectures"],
        projectExample: {
          title: "Self-Reflective Code Review Agent",
          summary: "Autonomous PR reviewer that runs regression tests and suggests targeted AST patches.",
        },
      },
      {
        name: "MCP & Automation",
        highlight: "Model Context Protocol & Safe Tool Invocation",
        description:
          "Connect autonomous models to real systems using standard MCP server protocols, sandboxed bash tools, and rollback gates.",
        sampleCourses: ["Model Context Protocol (MCP) Integration", "Workflow Automation"],
        projectExample: {
          title: "Production MCP Database Bridge",
          summary: "Read-only MCP server exposing schema introspection and query planning to LLMs.",
        },
      },
    ],
  },
]

export function EditorialCurriculumMap() {
  const [activeLayerId, setActiveLayerId] = useState<string>("foundations")
  const [activeDisciplineIndex, setActiveDisciplineIndex] = useState<number>(0)

  const activeLayer = CURRICULUM_LAYERS.find((l) => l.id === activeLayerId) || CURRICULUM_LAYERS[0]
  const activeDiscipline = activeLayer.disciplines[activeDisciplineIndex] || activeLayer.disciplines[0]

  return (
    <section
      id="curriculum"
      aria-label="ASCI Engineering Curriculum Architecture"
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#FDFDFC] dark:bg-[#0B0E14] border-b border-[#E7E7E3] dark:border-[#232D3F] transition-colors"
    >
      <Container size="standard">
        <div className="space-y-12 sm:space-y-16">
          {/* Section Header */}
          <SectionHeader
            eyebrow="Learning Architecture • 4 Connected Tiers"
            title="An engineering curriculum built from first principles."
            description="Move from syntax and memory models to high-throughput systems and applied AI. Each discipline connects directly into the next tier of real-world capability."
            align="split"
            action={{
              label: "Explore All Courses",
              href: "/courses",
            }}
          />

          {/* 4-Layer Editorial Progression Architecture */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left 7 Columns: Progressive Architecture Map */}
            <div className="lg:col-span-7 space-y-4">
              {CURRICULUM_LAYERS.map((layer, index) => {
                const isSelected = layer.id === activeLayerId
                const isLast = index === CURRICULUM_LAYERS.length - 1
                const IconComponent = layer.icon

                return (
                  <div key={layer.id} className="relative">
                    {/* Layer Card */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => {
                        setActiveLayerId(layer.id)
                        setActiveDisciplineIndex(0)
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault()
                          setActiveLayerId(layer.id)
                          setActiveDisciplineIndex(0)
                        }
                      }}
                      className={`w-full text-left p-5 sm:p-6 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? "bg-white dark:bg-[#111722] border-[#0073E6] shadow-[0_4px_20px_rgba(0,115,230,0.12)] dark:shadow-[0_4px_24px_rgba(0,115,230,0.2)] ring-1 ring-[#0073E6]/30"
                          : "bg-white/70 dark:bg-[#0E131D]/80 border-[#E7E7E3] dark:border-[#1E2638] hover:border-[#CBD5E1] dark:hover:border-[#2E3B55] hover:bg-white dark:hover:bg-[#111722]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3.5">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                              isSelected
                                ? "bg-[#0073E6]/10 text-[#0073E6] border-[#0073E6]/30"
                                : "bg-black/5 dark:bg-white/5 text-[#64748B] dark:text-[#94A3B8] border-transparent"
                            }`}
                          >
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#0073E6]">
                                {layer.number}
                              </span>
                              <h3 className="font-sans font-bold text-base sm:text-lg text-[#151515] dark:text-[#EDEDED] tracking-tight">
                                {layer.name}
                              </h3>
                            </div>
                            <p className="text-xs text-[#666666] dark:text-[#94A3B8] mt-0.5">
                              {layer.tagline}
                            </p>
                          </div>
                        </div>

                        <span className="font-mono text-[11px] px-2.5 py-1 rounded-full bg-black/5 dark:bg-white/5 text-[#64748B] dark:text-[#94A3B8] border border-black/5 dark:border-white/5 shrink-0 hidden sm:inline-block">
                          {layer.level}
                        </span>
                      </div>

                      {/* Discipline Chips Inside Layer */}
                      <div className="mt-4 pt-3.5 border-t border-[#E7E7E3]/70 dark:border-[#1E2638] flex flex-wrap gap-1.5 sm:gap-2">
                        {layer.disciplines.map((disc, dIdx) => {
                          const isDiscSelected = isSelected && activeDisciplineIndex === dIdx
                          return (
                            <button
                              key={disc.name}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation()
                                setActiveLayerId(layer.id)
                                setActiveDisciplineIndex(dIdx)
                              }}
                              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                                isDiscSelected
                                  ? "bg-[#0073E6] text-white font-semibold shadow-xs"
                                  : isSelected
                                  ? "bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] hover:bg-[#0073E6]/20"
                                  : "bg-black/5 dark:bg-white/5 text-[#555555] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-[#EDEDED]"
                              }`}
                            >
                              <span>{disc.name}</span>
                              {isDiscSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Connecting Progression Indicator (SVG Line) */}
                    {!isLast && (
                      <div className="flex justify-center py-1 relative z-0">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="text-[#CBD5E1] dark:text-[#232D3F]"
                        >
                          <path
                            d="M12 2V22M12 22L8 18M12 22L16 18"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="stroke-dasharray-4"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {/* Right 5 Columns: Discipline Inspector & Capstone Proof */}
            <div className="lg:col-span-5 sticky top-24 space-y-4">
              <div className="rounded-2xl border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] p-6 sm:p-7 shadow-xs">
                {/* Header of Inspector */}
                <div className="flex items-center justify-between pb-4 border-b border-[#E7E7E3] dark:border-[#1E2638]">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#0073E6]" />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#666666] dark:text-[#94A3B8]">
                      Tier {activeLayer.number} • {activeLayer.name}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#0073E6] font-semibold">
                    {activeLayer.level}
                  </span>
                </div>

                {/* Active Discipline Deep Dive */}
                <div className="mt-5 space-y-5">
                  <div>
                    <h4 className="font-sans font-bold text-xl sm:text-2xl text-[#151515] dark:text-[#EDEDED]">
                      {activeDiscipline.name}
                    </h4>
                    <p className="font-mono text-xs text-[#0073E6] dark:text-[#38BDF8] mt-1 font-semibold">
                      {activeDiscipline.highlight}
                    </p>
                    <p className="text-xs sm:text-sm text-[#555555] dark:text-[#94A3B8] mt-2.5 leading-relaxed">
                      {activeDiscipline.description}
                    </p>
                  </div>

                  {/* Available Real Courses */}
                  <div className="space-y-2 pt-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#8A8A8A] block">
                      Curriculum Courses
                    </span>
                    <div className="space-y-1.5">
                      {activeDiscipline.sampleCourses.map((cName) => (
                        <div
                          key={cName}
                          className="flex items-center gap-2 text-xs font-medium text-[#222222] dark:text-[#D1D5DB] bg-[#F7F7F5] dark:bg-[#0B0E14] p-2.5 rounded-lg border border-[#E7E7E3] dark:border-[#1E2638]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0073E6] shrink-0" />
                          <span className="truncate">{cName}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Project Milestone Example */}
                  <div className="p-4 rounded-xl bg-[#0073E6]/5 dark:bg-[#0073E6]/10 border border-[#0073E6]/20 space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[#0073E6]" />
                      <span className="font-mono text-[11px] font-bold text-[#0073E6] uppercase tracking-wide">
                        Capstone Proof-of-Work
                      </span>
                    </div>
                    <div className="font-sans font-semibold text-xs sm:text-sm text-[#151515] dark:text-[#EDEDED]">
                      {activeDiscipline.projectExample.title}
                    </div>
                    <p className="text-xs text-[#666666] dark:text-[#94A3B8] leading-relaxed">
                      {activeDiscipline.projectExample.summary}
                    </p>
                  </div>

                  {/* Action Link to Full Track */}
                  <div className="pt-2">
                    <Link
                      href="/courses"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0073E6] hover:bg-[#0060C0] text-white text-xs font-semibold font-ui transition-colors cursor-pointer shadow-xs"
                    >
                      <span>View Full {activeDiscipline.name} Syllabus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
