"use client"

import React, { useRef, useState, useEffect, useCallback } from "react"
import Link from "next/link"
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Play,
  Terminal,
  Cpu,
  Layers,
  Code2,
  Trophy,
  Users,
  Check,
} from "lucide-react"
import { cn } from "@/lib/utils"

export interface FeaturedItem {
  id: string
  category: string
  title: string
  metadata: string
  href: string
  ctaText?: string
  previewType: "rag" | "bfs" | "crdt" | "wal" | "hacksprint" | "arena"
}

const FEATURED_ITEMS: FeaturedItem[] = [
  {
    id: "rag-ai",
    category: "AI ENGINEERING",
    title: "Building Enterprise RAG Applications",
    metadata: "12 modules • Sub-1.8s p95",
    href: "/courses#ai",
    ctaText: "Explore",
    previewType: "rag",
  },
  {
    id: "bfs-sim",
    category: "INTERACTIVE SIMULATION",
    title: "BFS Graph Traversal Visualizer",
    metadata: "Graph Algorithms • Step-through Queue",
    href: "#simulation",
    ctaText: "Launch Simulation",
    previewType: "bfs",
  },
  {
    id: "crdt-project",
    category: "PRODUCTION CAPSTONE",
    title: "Realtime Collaborative Canvas",
    metadata: "Go & WebSockets • CRDT Sync",
    href: "/projects",
    ctaText: "Inspect Spec",
    previewType: "crdt",
  },
  {
    id: "wal-masterclass",
    category: "SYSTEMS ARCHITECTURE",
    title: "Designing Write-Ahead Logs (WAL)",
    metadata: "Live Teardown • fsync & Recovery",
    href: "/community",
    ctaText: "View Masterclass",
    previewType: "wal",
  },
  {
    id: "hacksprint-arena",
    category: "ENGINEERING CHALLENGE",
    title: "National HackSprint: Zero-Copy Networking",
    metadata: "25k req/s Benchmark • 4 Assertions",
    href: "/competitions",
    ctaText: "Join Sprint",
    previewType: "hacksprint",
  },
  {
    id: "c-systems",
    category: "SYSTEMS PROGRAMMING",
    title: "Virtual Memory & Arena Allocators in C",
    metadata: "14 modules • C99 / Clang 18",
    href: "/courses",
    ctaText: "Explore",
    previewType: "arena",
  },
]

/**
 * Visual Thumbnail Renderers:
 * Real Product UI previews instead of generic gradient placeholders.
 */
function CardPreview({ type }: { type: FeaturedItem["previewType"] }) {
  switch (type) {
    case "rag":
      return (
        <div className="w-full h-full bg-[#0B0E14] text-pearl p-3 font-mono text-[10px] flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-1 border-b border-[#232D3F]">
            <span className="text-action-sapphire">rag_pipeline.py</span>
            <span className="text-[#64748B]">FAISS / Pinecone</span>
          </div>
          <div className="space-y-1 text-[#94A3B8] text-[9.5px]">
            <div>&gt; query = <span className="text-pearl">&quot;CRDT Lamport vs Vector&quot;</span></div>
            <div>&gt; embedding: <span className="text-action-sapphire">dim=1536</span> [cos_sim: <span className="text-pearl">0.942</span>]</div>
            <div>&gt; chunks retrieved: <span className="text-action-sapphire">3 docs (420 tokens)</span></div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-[#232D3F] text-[9px] text-[#64748B]">
            <span className="text-pearl font-semibold">STREAM: Sub-1.8s p95</span>
            <span className="text-action-sapphire font-semibold">STATUS: 200 OK</span>
          </div>
        </div>
      )

    case "bfs":
      return (
        <div className="w-full h-full bg-[#0B0E14] text-pearl p-3 font-mono text-[10px] flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-1 border-b border-[#232D3F]">
            <span className="text-action-sapphire">graph_traversal.ts</span>
            <span className="text-[#64748B]">Step 4 / 8</span>
          </div>
          <div className="flex items-center justify-around py-1.5">
            <div className="w-6 h-6 rounded-full bg-action-sapphire text-white flex items-center justify-center font-bold text-[10px] ring-2 ring-action-sapphire/40">
              0
            </div>
            <div className="h-0.5 w-6 bg-action-sapphire" />
            <div className="w-6 h-6 rounded-full bg-action-sapphire text-white flex items-center justify-center font-bold text-[10px]">
              1
            </div>
            <div className="h-0.5 w-6 bg-[#232D3F]" />
            <div className="w-6 h-6 rounded-full bg-[#111722] text-[#64748B] border border-[#232D3F] flex items-center justify-center font-bold text-[10px]">
              2
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-[#232D3F] text-[9px]">
            <span className="text-[#94A3B8]">QUEUE: <span className="text-action-sapphire font-semibold">[2, 3]</span></span>
            <span className="text-action-sapphire font-semibold">VISITED: &#123;0, 1&#125;</span>
          </div>
        </div>
      )

    case "crdt":
      return (
        <div className="w-full h-full bg-[#0B0E14] text-pearl p-3 font-mono text-[10px] flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-1 border-b border-[#232D3F]">
            <span className="text-action-sapphire">canvas_crdt.go</span>
            <span className="text-[#64748B]">WebSocket: 4ms</span>
          </div>
          <div className="space-y-1 text-[9.5px]">
            <div className="flex items-center gap-1.5 text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-action-sapphire" />
              <span>Peer A: Node(x:120, y:84)</span>
              <span className="text-[#64748B]">ts: 1042</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#94A3B8]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#94A3B8]" />
              <span>Peer B: Edge(A -&gt; B)</span>
              <span className="text-[#64748B]">ts: 1043</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-[#232D3F] text-[9px]">
            <span className="text-pearl font-semibold">Lamport Clock: 1044</span>
            <span className="text-action-sapphire font-semibold">CONVERGED</span>
          </div>
        </div>
      )

    case "wal":
      return (
        <div className="w-full h-full bg-[#0B0E14] text-pearl p-3 font-mono text-[10px] flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-1 border-b border-[#232D3F]">
            <span className="text-action-sapphire">storage_wal.c</span>
            <span className="text-[#64748B]">LSM Compaction</span>
          </div>
          <div className="space-y-1 text-[9.5px] text-[#94A3B8]">
            <div>WAL_RECORD [LSN: <span className="text-action-sapphire">0x004F</span>] OP: <span className="text-pearl">PUT</span></div>
            <div>PAYLOAD: <span className="text-pearl">key=&quot;user:92&quot;</span> val=84B</div>
            <div>FSYNC: <span className="text-action-sapphire font-semibold">PASS</span> [0.12ms disk write]</div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-[#232D3F] text-[9px]">
            <span className="text-[#94A3B8]">Crash Recovery Invariant</span>
            <span className="text-action-sapphire font-semibold">ATOMIC</span>
          </div>
        </div>
      )

    case "hacksprint":
      return (
        <div className="w-full h-full bg-[#0B0E14] text-pearl p-3 font-mono text-[10px] flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-1 border-b border-[#232D3F]">
            <span className="text-action-sapphire">bench_runner.sh</span>
            <span className="text-action-sapphire font-semibold">25,000 req/s</span>
          </div>
          <div className="space-y-1 text-[9.5px]">
            <div className="flex items-center justify-between text-[#94A3B8]">
              <span>[1/4] Zero-copy buffer reuse</span>
              <span className="text-action-sapphire font-semibold">PASS</span>
            </div>
            <div className="flex items-center justify-between text-[#94A3B8]">
              <span>[2/4] Token bucket rate limiter</span>
              <span className="text-action-sapphire font-semibold">PASS</span>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-[#232D3F] text-[9px]">
            <span className="text-pearl">P99 Latency: 1.4ms</span>
            <span className="text-action-sapphire font-semibold">RANK #04</span>
          </div>
        </div>
      )

    case "arena":
      return (
        <div className="w-full h-full bg-[#0B0E14] text-pearl p-3 font-mono text-[10px] flex flex-col justify-between select-none">
          <div className="flex items-center justify-between pb-1 border-b border-[#232D3F]">
            <span className="text-action-sapphire">arena.c</span>
            <span className="text-[#64748B]">C99 / Clang 18</span>
          </div>
          <div className="space-y-1 text-[9.5px] text-[#94A3B8]">
            <div><span className="text-action-sapphire">void</span> *arena_alloc(Arena *a, <span className="text-action-sapphire">size_t</span> size) &#123;</div>
            <div>&nbsp;&nbsp;uintptr_t cur = (uintptr_t)a-&gt;buf + a-&gt;offset;</div>
            <div>&nbsp;&nbsp;uintptr_t aligned = (cur + 7) &amp; ~7;</div>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-[#232D3F] text-[9px]">
            <span className="text-pearl">8-Byte Alignment</span>
            <span className="text-action-sapphire font-semibold">O(1) ALLOC</span>
          </div>
        </div>
      )
  }
}

/**
 * ============================================================================
 * PHASE 06 — FEATURED CONTENT DISCOVERY RAIL
 * ============================================================================
 * Specifications:
 * - Desktop: 4 cards visible (1240px container)
 * - Tablet: 2-3 cards visible
 * - Mobile: ~1.1-1.2 cards visible (encourages horizontal discovery)
 * - Navigation: Previous / Next controls + Keyboard (Arrows) + Drag + Touch
 * - CSS Scroll Snap: smooth, 300-450ms, no bouncing
 * - Authentic product previews, zero generic gradient placeholders.
 * - Works gracefully without JavaScript/animation (WCAG & Reduced-Motion).
 */
export function FeaturedContentRail() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  // Drag interaction state
  const isDraggingRef = useRef(false)
  const startXRef = useRef(0)
  const scrollLeftRef = useRef(0)

  const updateScrollState = useCallback(() => {
    if (!scrollContainerRef.current) return
    const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
    setCanScrollLeft(scrollLeft > 10)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 10)
  }, [])

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return
    updateScrollState()
    el.addEventListener("scroll", updateScrollState, { passive: true })
    window.addEventListener("resize", updateScrollState)
    return () => {
      el.removeEventListener("scroll", updateScrollState)
      window.removeEventListener("resize", updateScrollState)
    }
  }, [updateScrollState])

  const scrollByAmount = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return
    const container = scrollContainerRef.current
    const cardWidth = container.querySelector<HTMLElement>("[data-card-item]")?.offsetWidth || 300
    const scrollDelta = (cardWidth + 16) * (direction === "left" ? -1 : 1)

    container.scrollBy({
      left: scrollDelta,
      behavior: "smooth",
    })
  }

  // Mouse Drag to Scroll
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return
    isDraggingRef.current = true
    startXRef.current = e.pageX - scrollContainerRef.current.offsetLeft
    scrollLeftRef.current = scrollContainerRef.current.scrollLeft
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current || !scrollContainerRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollContainerRef.current.offsetLeft
    const walk = (x - startXRef.current) * 1.2
    scrollContainerRef.current.scrollLeft = scrollLeftRef.current - walk
  }

  const handleMouseUp = () => {
    isDraggingRef.current = false
  }

  // Keyboard navigation on container
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      scrollByAmount("left")
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      scrollByAmount("right")
    }
  }

  return (
    <section
      aria-label="Featured Engineering Content"
      className="w-full py-16 sm:py-20 lg:py-24 2xl:py-28 bg-pearl dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border transition-colors select-none"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-action-sapphire">
                DISCOVERY RAIL
              </span>
            </div>
            <h2 className="font-ui text-[24px] sm:text-[32px] 2xl:text-[38px] font-bold tracking-[-0.02em] text-obsidian dark:text-pearl leading-tight">
              Featured on ASCI
            </h2>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-4">
            {/* Carousel Controls */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Carousel navigation">
              <button
                type="button"
                aria-label="Previous featured items"
                disabled={!canScrollLeft}
                onClick={() => scrollByAmount("left")}
                className={cn(
                  "w-9 h-9 rounded-[8px] flex items-center justify-center border transition-all duration-150",
                  canScrollLeft
                    ? "bg-white dark:bg-obsidian-surface border-pearl-border dark:border-obsidian-border text-obsidian dark:text-pearl hover:border-action-sapphire/50 hover:text-action-sapphire shadow-[0_1px_2px_rgba(11,14,20,0.04)]"
                    : "bg-[#F1F5F9]/50 dark:bg-obsidian-surface/30 border-transparent text-[#94A3B8] dark:text-[#475569] cursor-not-allowed opacity-50"
                )}
              >
                <ChevronLeft size={16} />
              </button>

              <button
                type="button"
                aria-label="Next featured items"
                disabled={!canScrollRight}
                onClick={() => scrollByAmount("right")}
                className={cn(
                  "w-9 h-9 rounded-[8px] flex items-center justify-center border transition-all duration-150",
                  canScrollRight
                    ? "bg-white dark:bg-obsidian-surface border-pearl-border dark:border-obsidian-border text-obsidian dark:text-pearl hover:border-action-sapphire/50 hover:text-action-sapphire shadow-[0_1px_2px_rgba(11,14,20,0.04)]"
                    : "bg-[#F1F5F9]/50 dark:bg-obsidian-surface/30 border-transparent text-[#94A3B8] dark:text-[#475569] cursor-not-allowed opacity-50"
                )}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* View All Link */}
            <Link
              href="/courses"
              className="inline-flex items-center gap-1 font-ui text-[13px] font-semibold text-action-sapphire hover:text-brand-sapphire group transition-colors px-2 py-1"
            >
              <span>View All</span>
              <ArrowRight size={13} className="transition-transform duration-150 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Scrollable Cards Track */}
        <div
          ref={scrollContainerRef}
          tabIndex={0}
          role="region"
          aria-label="Featured content carousel. Use arrow keys to navigate."
          onKeyDown={handleKeyDown}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={cn(
            "flex items-stretch gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1",
            "scrollbar-none scroll-smooth snap-x snap-mandatory",
            "cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-action-sapphire/40 rounded-[12px]"
          )}
        >
          {FEATURED_ITEMS.map((item) => (
            <div
              key={item.id}
              data-card-item
              className={cn(
                "shrink-0 snap-start transition-all duration-300 ease-out",
                // Mobile: 1.1-1.2 cards visible (~82vw); Tablet: 2-3 cards (~340px); Desktop: 4 cards (~285px)
                "w-[82vw] xs:w-[75vw] sm:w-[320px] lg:w-[calc(25%-15px)]",
                "flex flex-col justify-between rounded-[12px] bg-white dark:bg-obsidian-surface",
                "border border-pearl-border dark:border-obsidian-border",
                "shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none",
                "hover:-translate-y-[2px] hover:border-action-sapphire/50 hover:shadow-[0_8px_24px_rgba(0,115,230,0.08)]",
                "group"
              )}
            >
              {/* Top: Product Preview Thumbnail (145px height) */}
              <div className="relative h-[145px] w-full rounded-t-[11px] overflow-hidden border-b border-pearl-border dark:border-obsidian-border bg-[#0B0E14]">
                <CardPreview type={item.previewType} />
              </div>

              {/* Middle: Category + Title */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[10.5px] uppercase tracking-wider font-bold text-action-sapphire block mb-1.5">
                    {item.category}
                  </span>

                  <h3 className="font-ui text-[15px] sm:text-[16px] font-bold text-obsidian dark:text-pearl tracking-[-0.015em] leading-snug group-hover:text-action-sapphire transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                </div>

                {/* Bottom: Metadata + CTA Action */}
                <div className="mt-5 pt-3 border-t border-pearl-border/80 dark:border-obsidian-border/80 flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] [font-feature-settings:'tnum'_1]">
                    {item.metadata.split("•")[0]}
                  </span>

                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 font-ui text-[12px] font-semibold text-action-sapphire group-hover:text-brand-sapphire transition-colors"
                  >
                    <span>{item.ctaText || "Explore"}</span>
                    <ArrowRight size={12} className="transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
