"use client"

import React, { useState, useRef } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, GitCommit, CheckCircle2, Terminal, Cpu, Database, Network, Sparkles, Layers, ExternalLink, GitBranch, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { TechnologyLogo, TechnologyKey } from "@/components/landing/design-system/technology-logo"
import { TechnicalGrid, SectionHeaderTag } from "./primitives/technical-grid"
import { AppleGlassIcon, AppleGradientVariant } from "./primitives/apple-glass-icon"
import { SparkleStar } from "./motion-primitives/tactile-widgets"
import { useGsapEffect, useGsap3DTilt, gsap } from "@/lib/gsap-motion"

interface ProjectItem {
  id: string
  name: string
  category: string
  description: string
  challenge: string
  architecture: string
  stack: (TechnologyKey | string)[]
  techLabel: string
  difficulty: "Intermediate" | "Advanced"
  skills: string
  repoHref: string
  demoHref: string
  metricLabel: string
  metricValue: string
  iconComponent: any
  appleVariant: AppleGradientVariant
  renderPreview: (mode: "code" | "architecture") => React.ReactNode
}

/**
 * Technical Architectural Previews for portfolio-grade systems
 */

function StreamingBrokerPreview({ mode }: { mode: "code" | "architecture" }) {
  return (
    <div className="w-full h-full bg-[#0B0E14] text-[#F8FAFC] font-mono p-3 select-none flex flex-col justify-between overflow-hidden text-[10px]">
      <div className="flex items-center justify-between pb-2 border-b border-[#232D3F] text-[9px] text-[#64748B]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="ml-1 text-[#94A3B8]">broker://cluster/partition-02</span>
        </div>
        <span className="text-[#0073E6] font-semibold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6] animate-pulse" />
          42,000 evt/s
        </span>
      </div>

      {mode === "code" ? (
        <div className="my-2 p-2.5 bg-[#111722] rounded-[6px] border border-[#232D3F] space-y-1 text-[#CBD5E1] text-[10px]">
          <div className="text-[#64748B] text-[9px] uppercase font-bold"># ZERO-COPY DISK COMMIT</div>
          <div>01  func (p *Partition) Append(records []Record) error {"{"}</div>
          <div className="pl-3 bg-[#0073E6]/10 text-white border-l-2 border-[#0073E6]">02    offset := p.log.AppendBatch(records)</div>
          <div>03    p.commitOffset.Store(offset)</div>
          <div>04  {"}"}</div>
        </div>
      ) : (
        <div className="my-2 p-3 bg-[#111722] rounded-[6px] border border-[#232D3F] text-center">
          <Network className="w-7 h-7 text-[#0073E6] mx-auto mb-1.5" />
          <div className="text-[10.5px] font-bold text-white mb-0.5">Partition Ring &amp; Raft Quorum</div>
          <div className="text-[9px] text-[#94A3B8]">Zero-copy DMA to disk log · Sub-12ms p99 latency</div>
        </div>
      )}

      <div className="pt-1.5 border-t border-[#232D3F] flex items-center justify-between text-[9px] text-[#64748B]">
        <span>Protobuf V3 · TCP Pipeline</span>
        <span className="text-[#0073E6] font-bold">ZERO MESSAGE LOSS</span>
      </div>
    </div>
  )
}

function FinancialEnginePreview({ mode }: { mode: "code" | "architecture" }) {
  return (
    <div className="w-full h-full bg-[#0B0E14] text-[#F8FAFC] font-mono p-3 select-none flex flex-col justify-between overflow-hidden text-[10px]">
      <div className="flex items-center justify-between pb-2 border-b border-[#232D3F] text-[9px] text-[#64748B]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="ml-1 text-[#94A3B8]">hft://matching/l3-orderbook</span>
        </div>
        <span className="text-[#0073E6] font-semibold">18μs MATCH</span>
      </div>

      {mode === "code" ? (
        <div className="my-2 p-2.5 bg-[#111722] rounded-[6px] border border-[#232D3F] space-y-1 text-[#CBD5E1] text-[10px]">
          <div className="text-[#64748B] text-[9px] uppercase font-bold"># ZERO-ALLOC L3 MATCH ENGINE</div>
          <div>01  template&lt;size_t Cap&gt; class OrderBook {"{"}</div>
          <div className="pl-3 bg-[#0073E6]/10 text-white border-l-2 border-[#0073E6]">02    alignas(64) std::array&lt;LimitLevel, Cap&gt; bids;</div>
          <div>03    inline auto match(const Order&amp; o) noexcept;</div>
          <div>04  {"}"};</div>
        </div>
      ) : (
        <div className="my-2 p-3 bg-[#111722] rounded-[6px] border border-[#232D3F] text-center">
          <Cpu className="w-7 h-7 text-[#0073E6] mx-auto mb-1.5" />
          <div className="text-[10.5px] font-bold text-white mb-0.5">Cache-Aligned Ring Buffers</div>
          <div className="text-[9px] text-[#94A3B8]">Lock-free SPSC queues · Kernel bypass network</div>
        </div>
      )}

      <div className="pt-1.5 border-t border-[#232D3F] flex items-center justify-between text-[9px] text-[#64748B]">
        <span>C++ 20 · Clang AVX-512</span>
        <span className="text-[#0073E6] font-bold">1.2M ORDERS / SEC</span>
      </div>
    </div>
  )
}

function RagSystemPreview({ mode }: { mode: "code" | "architecture" }) {
  return (
    <div className="w-full h-full bg-[#0B0E14] text-[#F8FAFC] font-mono p-3 select-none flex flex-col justify-between overflow-hidden text-[10px]">
      <div className="flex items-center justify-between pb-2 border-b border-[#232D3F] text-[9px] text-[#64748B]">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="w-2 h-2 rounded-full bg-[#E2E8F0]/30" />
          <span className="ml-1 text-[#94A3B8]">rag://hybrid/qdrant-dense</span>
        </div>
        <span className="text-[#0073E6] font-semibold">99.4% RECALL</span>
      </div>

      {mode === "code" ? (
        <div className="my-2 p-2.5 bg-[#111722] rounded-[6px] border border-[#232D3F] space-y-1 text-[#CBD5E1] text-[10px]">
          <div className="text-[#64748B] text-[9px] uppercase font-bold"># RECIPROCAL RANK FUSION (RRF)</div>
          <div>01  async def retrieve(query: str, k: int = 5):</div>
          <div className="pl-3 bg-[#0073E6]/10 text-white border-l-2 border-[#0073E6]">02      dense = await vector_store.search(query, k=k)</div>
          <div>03      sparse = await bm25_index.search(query, k=k)</div>
          <div>04      return rrf_rank(dense, sparse)</div>
        </div>
      ) : (
        <div className="my-2 p-3 bg-[#111722] rounded-[6px] border border-[#232D3F] text-center">
          <Database className="w-7 h-7 text-[#0073E6] mx-auto mb-1.5" />
          <div className="text-[10.5px] font-bold text-white mb-0.5">Hybrid Dense + BM25 Pipeline</div>
          <div className="text-[9px] text-[#94A3B8]">Cross-encoder re-ranking · 15ms p99 latency</div>
        </div>
      )}

      <div className="pt-1.5 border-t border-[#232D3F] flex items-center justify-between text-[9px] text-[#64748B]">
        <span>FastAPI · Qdrant · Cohere Rerank</span>
        <span className="text-[#0073E6] font-bold">ZERO HALLUCINATION</span>
      </div>
    </div>
  )
}

const PRIMARY_PROJECTS: ProjectItem[] = [
  {
    id: "distributed-broker",
    name: "Distributed Event Streaming Broker",
    category: "SYSTEMS & CLOUD",
    description: "Partitioned, fault-tolerant message broker supporting Raft consensus and zero-copy append logs.",
    challenge: "Surviving leader partition failure while guaranteeing exactly-once message semantics under 50,000 req/s.",
    architecture: "Cluster Ring ⇄ Raft Consensus ⇄ Zero-Copy Append Log",
    stack: ["go", "docker", "linux"],
    techLabel: "Go 1.22 · Raft · Protobuf V3 · Linux epoll",
    difficulty: "Advanced",
    skills: "Distributed Consensus, Raft, Zero-Copy I/O",
    repoHref: "/build",
    demoHref: "/build",
    metricLabel: "Throughput",
    metricValue: "42,000 evt/s",
    iconComponent: Network,
    appleVariant: "xcode-blue",
    renderPreview: (mode) => <StreamingBrokerPreview mode={mode} />,
  },
  {
    id: "financial-engine",
    name: "High-Frequency Financial Engine",
    category: "LOW-LEVEL SYSTEMS",
    description: "Sub-microsecond limit order book with cache-aligned memory layout and lock-free concurrency.",
    challenge: "Zero dynamic memory allocations in the hot matching loop, eliminating GC and cache-line misses.",
    architecture: "Lock-Free SPSC ⇄ L3 Ring Buffer ⇄ AVX-512 Match Core",
    stack: ["cpp", "linux"],
    techLabel: "C++ 20 · Clang · Lock-Free Queues · AVX-512",
    difficulty: "Advanced",
    skills: "Cache-Conscious C++, Concurrency, SIMD",
    repoHref: "/build",
    demoHref: "/build",
    metricLabel: "Tick-to-Trade",
    metricValue: "18μs Match",
    iconComponent: Cpu,
    appleVariant: "swift-orange",
    renderPreview: (mode) => <FinancialEnginePreview mode={mode} />,
  },
  {
    id: "production-rag",
    name: "Production RAG System",
    category: "AI & ML INFRASTRUCTURE",
    description: "Production hybrid retrieval pipeline featuring dense semantic search and reciprocal rank fusion.",
    challenge: "Handling query drift and hallucination reduction on 10M+ documents with sub-25ms response budgets.",
    architecture: "Dense Vector (Qdrant) ⇄ Sparse (BM25) ⇄ Cross-Encoder Rerank",
    stack: ["python", "fastapi", "docker"],
    techLabel: "Python 3.12 · Qdrant · FastAPI · Cohere Rerank",
    difficulty: "Advanced",
    skills: "Vector Search, RRF Fusion, Latency Budgets",
    repoHref: "/build",
    demoHref: "/build",
    metricLabel: "Recall @ 5",
    metricValue: "99.4% Accurate",
    iconComponent: Database,
    appleVariant: "metal-purple",
    renderPreview: (mode) => <RagSystemPreview mode={mode} />,
  },
]

function ProjectCard({ project, viewMode }: { project: ProjectItem; viewMode: "code" | "architecture" }) {
  const cardRef = useGsap3DTilt<HTMLDivElement>(3.5, 1100)

  return (
    <div
      ref={cardRef}
      className="project-card group relative bg-white dark:bg-[#111722] rounded-3xl border border-[#E6E6E3] dark:border-[#232D3F] p-6 hover:border-[#F05A00]/50 hover:shadow-[0_16px_36px_rgba(240,90,0,0.09)] transition-all flex flex-col justify-between"
    >
      <div>
        {/* Category & Metric */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E6E6E3] dark:border-[#232D3F]">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#667085] dark:text-[#94A3B8]">
            {project.category}
          </span>
          <span className="font-mono text-[11px] font-bold text-[#0073E6] bg-[#0073E6]/10 px-2.5 py-0.5 rounded-full">
            {project.metricValue}
          </span>
        </div>

        {/* Live Interface Preview Window */}
        <div className="w-full h-[180px] rounded-2xl overflow-hidden border border-[#232D3F] mb-4">
          {project.renderPreview(viewMode)}
        </div>

        {/* Project Title with Apple Glassy Icon */}
        <div className="flex items-center gap-3 mb-2">
          <AppleGlassIcon icon={project.iconComponent} variant={project.appleVariant} size="sm" />
          <h3 className="font-ui font-extrabold text-xl text-[#171717] dark:text-white group-hover:text-[#F05A00] transition-colors">
            {project.name}
          </h3>
        </div>

        <p className="font-ui text-sm text-[#667085] dark:text-[#94A3B8] leading-relaxed mb-3 line-clamp-2">
          {project.description}
        </p>

        {/* Engineering Challenge Statement */}
        <div className="p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#090B0F] border border-[#E6E6E3] dark:border-[#232D3F] text-xs font-mono text-[#555555] dark:text-[#CBD5E1] mb-4">
          <span className="text-[#F05A00] font-bold block text-[10px] uppercase mb-0.5">ENGINEERING CHALLENGE:</span>
          <span className="line-clamp-2">{project.challenge}</span>
        </div>
      </div>

      {/* Card Footer: Stack & Actions */}
      <div className="pt-4 border-t border-[#E6E6E3] dark:border-[#232D3F] space-y-3">
        <div className="font-mono text-[11px] text-[#667085] dark:text-[#94A3B8] truncate">
          <strong className="text-[#171717] dark:text-white">Stack: </strong>{project.techLabel}
        </div>

        <div className="flex items-center justify-between">
          <Link
            href={project.repoHref}
            className="inline-flex items-center gap-1.5 font-ui font-bold text-xs text-[#0073E6] group-hover:text-[#F05A00] transition-colors"
          >
            <span>Architecture &amp; Code</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>

          <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#F4F4F0] dark:bg-[#1A2333] text-[#171717] dark:text-white font-bold border border-[#E6E6E3] dark:border-[#232D3F]">
            {project.difficulty}
          </span>
        </div>
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const [viewMode, setViewMode] = useState<"code" | "architecture">("code")
  const containerRef = useRef<HTMLDivElement>(null)

  useGsapEffect(() => {
    if (!containerRef.current) return
    const cards = containerRef.current.querySelectorAll(".project-card")
    if (cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 35, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      )
    }
  }, [])

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full py-20 sm:py-24 lg:py-28 bg-[#FAFAF8] dark:bg-[#0B0E14] border-b border-[#E6E6E3] dark:border-[#232D3F] transition-colors overflow-hidden"
    >
      {/* Subtle Engineering Drawing Blueprint Grid */}
      <TechnicalGrid opacity="opacity-[0.25]" coordinateLabel="SYS:REPOS-01 // PRODUCTION CAPSTONES" showCoordinates />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
          <div className="max-w-[760px]">
            <SectionHeaderTag
              number="05"
              label="PRODUCTION REPOS"
              code="ASCI-SYS-001 // PORTFOLIO PROOF"
              accent="orange"
            />

            <div className="flex items-center gap-2 mb-2 font-mono text-xs text-[#F05A00] font-bold">
              <span className="h-2 w-2 rounded-full bg-[#F05A00] animate-pulse" />
              <span>PORTFOLIO PROOF</span>
              <span className="text-[#98A2B3]">•</span>
              <span className="text-[#667085] dark:text-[#94A3B8]">Learn by building.</span>
            </div>

            <h2 className="font-ui text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#171717] dark:text-white leading-[1.08]">
              BUILD SOMETHING WORTH SHOWING.
            </h2>

            <p className="mt-3.5 font-ui text-sm sm:text-base leading-relaxed text-[#667085] dark:text-[#94A3B8]">
              Superficial tutorial clones give a false sense of competence. ASCI projects are engineered against concrete production constraints: concurrency, memory allocation, latency budgets, and distributed failure modes.
            </p>
          </div>

          {/* Interactive Mode Toggle Switch */}
          <div className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-xs self-start md:self-auto">
            <button
              onClick={() => setViewMode("code")}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all duration-150 flex items-center gap-1.5 cursor-pointer",
                viewMode === "code"
                  ? "bg-[#171717] text-white dark:bg-white dark:text-[#171717] shadow-sm"
                  : "text-[#667085] hover:text-[#171717] dark:hover:text-white"
              )}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Live Console</span>
            </button>
            <button
              onClick={() => setViewMode("architecture")}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-mono font-bold transition-all duration-150 flex items-center gap-1.5 cursor-pointer",
                viewMode === "architecture"
                  ? "bg-[#171717] text-white dark:bg-white dark:text-[#171717] shadow-sm"
                  : "text-[#667085] hover:text-[#171717] dark:hover:text-white"
              )}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Architecture Spec</span>
            </button>
          </div>
        </div>

        {/* 3 Portfolio Grade Projects */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7">
          {PRIMARY_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} viewMode={viewMode} />
          ))}
        </div>

      </div>
    </section>
  )
}
