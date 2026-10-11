"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, Terminal, Database, Network, Bot, Layers, ArrowUpRight } from "lucide-react"
import { SectionLabel, Tag, BrutalistButton, CornerCross } from "./primitives"

interface TrackItem {
  id: string
  index: string
  title: string
  subtitle: string
  description: string
  tags: string[]
  duration: string
  problemsCount: string
  href: string
  previewSnippet: string
  previewLang: string
  icon: React.ElementType
}

const TRACKS: TrackItem[] = [
  {
    id: "programming",
    index: "01",
    title: "PROGRAMMING & BACKEND",
    subtitle: "Python • Java • Go • APIs",
    description:
      "Master low-level memory management, object-oriented systems, and asynchronous backend microservices.",
    tags: ["Python", "Enterprise Java", "Go", "PostgreSQL", "Docker"],
    duration: "14 WEEKS",
    problemsCount: "120+ CHALLENGES",
    href: "/courses",
    previewLang: "GO // DISTRIBUTED_RPC",
    previewSnippet: `func (s *Server) HandleStream(stream pb.EventStream) error {
    ctx := stream.Context()
    for {
        select {
        case <-ctx.Done():
            return ctx.Err()
        case msg := <-s.ingress:
            s.dispatchWorker(msg)
        }
    }
}`,
    icon: Terminal,
  },
  {
    id: "dsa",
    index: "02",
    title: "DATA STRUCTURES & ALGORITHMS",
    subtitle: "A2Z Sheet • Dynamic Programming • Graphs",
    description:
      "Interactive step-through algorithm visualizers with 474 curated coding interview problems.",
    tags: ["Arrays", "Trees", "Graphs", "DP", "Sliding Window"],
    duration: "16 WEEKS",
    problemsCount: "474 CURATED PROBLEMS",
    href: "/dsa",
    previewLang: "C++20 // MEMORY_POINTERS",
    previewSnippet: `template <typename T>
class SegmentTree {
    vector<T> tree;
    void update(int node, int l, int r, int idx, T val) {
        if (l == r) { tree[node] = val; return; }
        int mid = (l + r) / 2;
        // O(log N) point update with zero realloc
    }
};`,
    icon: Database,
  },
  {
    id: "ai-engineering",
    index: "03",
    title: "AI ENGINEERING & AGENTS",
    subtitle: "LLMs • RAG • LangGraph • Tool Calling",
    description:
      "Build production-grade autonomous agent loops, vector search indexes, and multi-modal pipelines.",
    tags: ["LangGraph", "Vector RAG", "Hugging Face", "PyTorch", "Agents"],
    duration: "18 WEEKS",
    problemsCount: "8 PRODUCTION CAPSTONES",
    href: "/paths/ai-engineer",
    previewLang: "PYTHON // AGENT_GRAPH",
    previewSnippet: `workflow = StateGraph(AgentState)
workflow.add_node("planner", plan_execution)
workflow.add_node("tool_executor", execute_safe_tools)
workflow.add_conditional_edges("planner", route_next_step)
app = workflow.compile(checkpointer=MemorySaver())`,
    icon: Bot,
  },
  {
    id: "system-design",
    index: "04",
    title: "DISTRIBUTED SYSTEM DESIGN",
    subtitle: "High Availability • Caching • Event Queues",
    description:
      "Architect systems that scale to millions of concurrent requests. Sharding, Redis, Kafka, and consensus.",
    tags: ["Redis", "Kafka", "Load Balancing", "CAP Theorem", "Consensus"],
    duration: "12 WEEKS",
    problemsCount: "14 ARCHITECTURE SIMULATIONS",
    href: "/courses",
    previewLang: "KAFKA // REPLICATION_RAFT",
    previewSnippet: `cluster_config:
  partitions: 32
  replication_factor: 3
  min_insync_replicas: 2
  retention_ms: 604800000
  compression_type: zstd`,
    icon: Network,
  },
  {
    id: "full-stack",
    index: "05",
    title: "MODERN FULL-STACK ENGINEERING",
    subtitle: "React 19 • Next.js • WebSockets • Cloud",
    description:
      "Ship resilient, production-ready web apps with modern server actions, strict typing, and real-time state.",
    tags: ["React 19", "Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    duration: "16 WEEKS",
    problemsCount: "10 REAL-WORLD PROJECTS",
    href: "/paths/full-stack-developer",
    previewLang: "TS // SERVER_ACTIONS",
    previewSnippet: `'use server'
export async function mutateSystemRecord(prevState: State, data: FormData) {
  const session = await authenticateCaller();
  const parsed = schema.parse(Object.fromEntries(data));
  return await db.transaction(tx => tx.commit(parsed));
}`,
    icon: Layers,
  },
]

export function BrutalistLearningTracksSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const rowsContainerRef = useRef<HTMLDivElement>(null)
  const previewCardRef = useRef<HTMLDivElement>(null)
  const [activeTrack, setActiveTrack] = useState<TrackItem | null>(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    gsap.registerPlugin(ScrollTrigger)

    const isTouch = window.matchMedia("(pointer: coarse)").matches
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      // Stagger entrance of rows
      const rows = rowsContainerRef.current?.querySelectorAll(".track-row")
      if (rows && rows.length) {
        gsap.fromTo(
          rows,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rowsContainerRef.current,
              start: "top 80%",
              end: "bottom 85%",
            },
          }
        )
      }
    }, containerRef)

    // Floating cursor preview tracking with quickTo (desktop only)
    if (!isTouch && previewCardRef.current && containerRef.current) {
      const card = previewCardRef.current
      const xTo = gsap.quickTo(card, "x", { duration: 0.25, ease: "power2.out" })
      const yTo = gsap.quickTo(card, "y", { duration: 0.25, ease: "power2.out" })
      const rotTo = gsap.quickTo(card, "rotation", { duration: 0.35, ease: "power2.out" })

      let prevX = 0

      const handlePointerMove = (e: MouseEvent) => {
        const deltaX = e.clientX - prevX
        prevX = e.clientX

        // Subtle dynamic tilt (-3 to 3 deg)
        const tilt = Math.max(Math.min(deltaX * 0.15, 3), -3)

        xTo(e.clientX + 24)
        yTo(e.clientY + 24)
        rotTo(tilt)
      }

      window.addEventListener("mousemove", handlePointerMove, { passive: true })

      return () => {
        ctx.revert()
        window.removeEventListener("mousemove", handlePointerMove)
      }
    }

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={containerRef}
      className="relative w-full border-b-[1.5px] border-[#0A0A0A] bg-white py-16 sm:py-24 lg:py-28"
    >
      <CornerCross position="top-left" />
      <CornerCross position="top-right" />
      <CornerCross position="bottom-left" />
      <CornerCross position="bottom-right" />

      {/* FLOATING CURSOR CODE PREVIEW CARD (DESKTOP) */}
      <div
        ref={previewCardRef}
        className={`fixed top-0 left-0 pointer-events-none select-none z-[9000] hidden lg:block transition-opacity duration-200 ${
          activeTrack ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
        style={{ willChange: "transform, opacity" }}
      >
        {activeTrack && (
          <div className="w-[320px] bg-[#0A0A0A] text-white border-2 border-white p-4 shadow-[8px_8px_0px_#1C49C2] font-mono">
            <div className="flex items-center justify-between pb-2 border-b border-white/15 text-[10px] text-[#A1A1A1]">
              <span className="font-bold text-[#FF6B00]">{activeTrack.previewLang}</span>
              <span className="text-[#10B981]">● ACTIVE SPEC</span>
            </div>
            <pre className="mt-2.5 text-[10.5px] leading-[1.5] text-[#E5E7EB] overflow-hidden whitespace-pre font-mono">
              <code>{activeTrack.previewSnippet}</code>
            </pre>
            <div className="mt-3 pt-2 border-t border-white/15 flex items-center justify-between text-[10px] text-[#A1A1A1]">
              <span>{activeTrack.duration}</span>
              <span className="text-[#1C49C2] font-bold">CLICK TO INSPECT →</span>
            </div>
          </div>
        )}
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#0A0A0A]">
          <div>
            <SectionLabel index="03 / 07" label="LEARNING TRACKS" accent="blue" />
            <h2 className="mt-4 font-extrabold text-[clamp(32px,5.5vw,72px)] leading-[0.95] tracking-[-0.035em] uppercase text-[#0A0A0A]">
              WHAT DO YOU WANT TO BUILD?
            </h2>
          </div>
          <div className="max-w-md font-mono text-[13px] text-[#666666] leading-relaxed">
            <p>
              Choose an engineering track. Hover any track to inspect live runtime architecture.
              Every track moves from first principles to compiler-verified code.
            </p>
          </div>
        </div>

        {/* EDITORIAL ROWS */}
        <div
          ref={rowsContainerRef}
          className="divide-y divide-[#0A0A0A]/15 border-b border-[#0A0A0A]/15 mt-2"
        >
          {TRACKS.map((track) => {
            const Icon = track.icon
            const isHovered = activeTrack?.id === track.id

            return (
              <div
                key={track.id}
                onMouseEnter={() => setActiveTrack(track)}
                onMouseLeave={() => setActiveTrack(null)}
                className={`track-row group relative transition-colors duration-200 ${
                  isHovered ? "bg-[#F4F3EF]" : "bg-white"
                }`}
              >
                <Link
                  href={track.href}
                  data-cursor="view"
                  className="block px-4 sm:px-6 lg:px-8 py-8 sm:py-10 focus:outline-none focus-visible:bg-[#F4F3EF]"
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* COL 1-2: GIANT INDEX & ICON */}
                    <div className="md:col-span-2 flex items-center gap-4">
                      <span className="font-mono text-[28px] sm:text-[36px] font-black text-[#0A0A0A] group-hover:text-[#1C49C2] transition-colors">
                        {track.index}
                      </span>
                      <div className="h-10 w-10 border border-[#0A0A0A] bg-white flex items-center justify-center text-[#0A0A0A] group-hover:bg-[#1C49C2] group-hover:text-white transition-all duration-200 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* COL 3-7: TITLE, SUBTITLE & DESCRIPTION */}
                    <div className="md:col-span-6 flex flex-col transition-transform duration-200 group-hover:translate-x-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-[20px] sm:text-[26px] tracking-[-0.025em] uppercase text-[#0A0A0A] group-hover:text-[#1C49C2] transition-colors">
                          {track.title}
                        </h3>
                      </div>
                      <div className="font-mono text-[12px] text-[#FF6B00] font-semibold mt-1">
                        {track.subtitle}
                      </div>
                      <p className="mt-2 text-[14px] leading-[1.5] text-[#0A0A0A]/70 max-w-xl">
                        {track.description}
                      </p>
                    </div>

                    {/* COL 8-10: TECH TAGS */}
                    <div className="md:col-span-3 flex flex-wrap gap-1.5 items-center">
                      {track.tags.map((tag) => (
                        <Tag key={tag} accent={isHovered}>
                          {tag}
                        </Tag>
                      ))}
                      <div className="w-full mt-2 font-mono text-[11px] text-[#666666] flex items-center gap-3">
                        <span>{track.duration}</span>
                        <span>•</span>
                        <span>{track.problemsCount}</span>
                      </div>
                    </div>

                    {/* COL 11-12: ARROW WITH DYNAMIC ROTATE */}
                    <div className="md:col-span-1 flex justify-end">
                      <div className="h-12 w-12 border-[1.5px] border-[#0A0A0A] bg-white group-hover:bg-[#0A0A0A] group-hover:text-white flex items-center justify-center transition-all duration-200 group-hover:shadow-[3px_3px_0px_#1C49C2]">
                        <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:rotate-45" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )
          })}
        </div>

        {/* BOTTOM METADATA & BROWSE ALL CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[12px] text-[#666666]">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#10B981]" />
            <span>ALL CURRICULA REGULARLY AUDITED AGAINST INDUSTRY STANDARDS</span>
          </div>

          <BrutalistButton
            href="/courses"
            variant="outline"
            size="sm"
            withArrow
            data-cursor="explore"
          >
            VIEW ALL 24+ MODULES
          </BrutalistButton>
        </div>
      </div>
    </section>
  )
}
