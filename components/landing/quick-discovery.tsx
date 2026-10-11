import React from "react"
import Link from "next/link"
import { ArrowRight, Briefcase, Award } from "lucide-react"
import { TechnologyLogo, TechnologyKey } from "@/components/landing/design-system/technology-logo"
import { cn } from "@/lib/utils"

export interface DiscoveryItem {
  id: string
  category: string
  descriptor: string
  href: string
  techKey?: TechnologyKey
  customIcon?: React.ReactNode
}

const DISCOVERY_ENTRIES: DiscoveryItem[] = [
  {
    id: "python",
    category: "PYTHON",
    descriptor: "Programming fundamentals and runtime syntax",
    href: "/courses",
    techKey: "python",
  },
  {
    id: "dsa",
    category: "DSA",
    descriptor: "Algorithms, complexity, and data structures",
    href: "/dsa",
    techKey: "cpp",
  },
  {
    id: "ai-ml",
    category: "AI / ML",
    descriptor: "Neural networks, embeddings, and retrieval pipelines",
    href: "/courses#ai",
    techKey: "pytorch",
  },
  {
    id: "system-design",
    category: "SYSTEM DESIGN",
    descriptor: "Distributed systems, caching, and storage architecture",
    href: "/courses#systems",
    techKey: "docker",
  },
  {
    id: "projects",
    category: "PROJECTS",
    descriptor: "End-to-end production systems",
    href: "/projects",
    techKey: "nextjs",
  },
  {
    id: "career",
    category: "CAREER",
    descriptor: "Technical engineering roles and verified credentials",
    href: "/jobs",
    customIcon: (
      <div className="w-full h-full flex items-center justify-center text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors">
        <Briefcase className="w-7 h-7 stroke-[1.75]" />
      </div>
    ),
  },
]

/**
 * ============================================================================
 * QUICK DISCOVERY / CATEGORY ENTRY (PHASE 05)
 * ============================================================================
 * Purpose:
 * - Turns homepage into an immediate, interactive product discovery layer.
 * - 6 structured entry points: Python, DSA, AI/ML, System Design, Projects, Career.
 * - Real technology logos at 34px-38px optical size.
 * - Subdued in default state, authentic brand colors on hover.
 * - Card hover: translateY(-2px), border transition, arrow translateX(3-4px).
 * - Zero aggressive scale, zero advertisement fluff. Feels like pure navigation.
 */
export function QuickDiscovery() {
  return (
    <section
      aria-label="Explore ASCI Disciplines"
      className="w-full py-12 sm:py-16 2xl:py-20 bg-white dark:bg-obsidian-surface/40 border-b border-pearl-border dark:border-obsidian-border transition-colors"
    >
      <div className="max-w-[1240px] 2xl:max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold text-action-sapphire">
                DISCOVERY DIRECTORY
              </span>
            </div>
            <h2 className="font-ui text-[24px] sm:text-[30px] 2xl:text-[36px] font-bold tracking-[-0.02em] text-obsidian dark:text-pearl leading-tight">
              Explore ASCI
            </h2>
          </div>

          <p className="font-ui text-[13.5px] sm:text-[14px] 2xl:text-[15px] text-[#64748B] dark:text-[#94A3B8] max-w-md">
            Direct access to core curricula, interactive problem sets, and production-tested systems capstones.
          </p>
        </div>

        {/* 6 Discovery Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 xs:gap-3 sm:gap-4 2xl:gap-5">
          {DISCOVERY_ENTRIES.map((entry) => (
            <Link
              key={entry.id}
              href={entry.href}
              aria-label={`Explore ${entry.category}: ${entry.descriptor}`}
              className={cn(
                "group relative p-3.5 xs:p-4 sm:p-5 rounded-[10px] flex flex-col justify-between min-h-[165px] xs:min-h-[175px] sm:min-h-[190px]",
                "bg-[#F8FAFC]/70 dark:bg-obsidian border border-pearl-border dark:border-obsidian-border",
                "transition-all duration-200 ease-out select-none",
                "hover:-translate-y-[2px] hover:border-action-sapphire/50 hover:bg-white dark:hover:bg-[#111722]",
                "hover:shadow-[0_4px_16px_rgba(0,115,230,0.06)] dark:hover:shadow-[0_4px_20px_rgba(0,0,0,0.5)]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian"
              )}
            >
              {/* Top Row: Category Label */}
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] group-hover:text-obsidian dark:group-hover:text-pearl transition-colors">
                  {entry.category}
                </span>
              </div>

              {/* Middle: Real Technology Logo (34px-38px optical size) */}
              <div className="my-auto py-2 flex flex-col items-start gap-2.5">
                <div className="w-9 h-9 flex items-center justify-center filter grayscale opacity-75 dark:opacity-65 transition-all duration-200 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-[1.02]">
                  {entry.techKey ? (
                    <TechnologyLogo name={entry.techKey} size="md" variant="interactive" />
                  ) : (
                    entry.customIcon
                  )}
                </div>

                {/* Short Descriptor */}
                <p className="font-ui text-[12px] sm:text-[12.5px] text-[#475569] dark:text-[#94A3B8] leading-[1.4] line-clamp-2">
                  {entry.descriptor}
                </p>
              </div>

              {/* Bottom Row: Text Action + Animated Arrow */}
              <div className="pt-3 border-t border-pearl-border/60 dark:border-obsidian-border/60 flex items-center justify-between font-ui text-[12px] font-semibold text-action-sapphire group-hover:text-brand-sapphire transition-colors">
                <span>Explore</span>
                <ArrowRight
                  size={13}
                  className="transition-transform duration-200 ease-out group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
