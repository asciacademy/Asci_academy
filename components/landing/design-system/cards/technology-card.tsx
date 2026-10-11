"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"
import { TechnologyLogo, TechnologyKey } from "../technology-logo"
import { Icons } from "../icons"

export interface TechnologyCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tech: TechnologyKey
  title: string
  category: string
  proficiencyTier: string
  topics: string[]
  modulesCount: number
  href?: string
}

/**
 * ============================================================================
 * TECHNOLOGY CARD (Language & Runtime Specialization)
 * ============================================================================
 * Distinct appearance:
 * - Direct emphasis on the toolchain / runtime artifact
 * - Prominent TechnologyLogo with official vector and neutral-to-branded hover
 * - Category discipline badge + modular syllabus count
 * - Compact list of core systems topics
 */
export const TechnologyCard = forwardRef<HTMLDivElement, TechnologyCardProps>(
  (
    {
      tech,
      title,
      category,
      proficiencyTier,
      topics,
      modulesCount,
      href = "#",
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative flex flex-col justify-between p-6 rounded-[12px] transition-all duration-200",
          // Light Mode
          "bg-white border border-pearl-border hover:border-action-sapphire/40",
          // Dark Mode
          "dark:bg-obsidian-surface dark:border-obsidian-border dark:hover:border-action-sapphire/50",
          className
        )}
        {...props}
      >
        <div>
          {/* Header: Logo + Category Badge */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <TechnologyLogo name={tech} size="md" variant="interactive" />
            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.05em] px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-obsidian text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border">
              {category}
            </span>
          </div>

          {/* Title & Proficiency Tier */}
          <h3 className="font-ui text-[18px] font-semibold text-obsidian dark:text-pearl tracking-[-0.015em] group-hover:text-action-sapphire transition-colors">
            {title}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] uppercase tracking-[0.04em]">
            {proficiencyTier}
          </p>

          {/* Bulleted Topic Points */}
          <div className="mt-4 pt-3 border-t border-pearl-border/60 dark:border-obsidian-border/60 space-y-1.5">
            {topics.map((topic, idx) => (
              <div key={idx} className="flex items-center gap-2 text-[13px] text-[#475569] dark:text-[#94A3B8]">
                <Icons.Check size="micro" color="sapphire" />
                <span className="font-ui">{topic}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Meta Row */}
        <div className="mt-6 pt-3.5 border-t border-pearl-border/60 dark:border-obsidian-border/50 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#64748B] [font-feature-settings:'tnum'_1]">
            {modulesCount} MODULES
          </span>
          <a
            href={href}
            className="inline-flex items-center gap-1 font-ui text-[12px] font-medium text-action-sapphire hover:text-brand-sapphire group-hover:translate-x-0.5 transition-all"
          >
            <span>Track Overview</span>
            <Icons.ArrowRight size="micro" />
          </a>
        </div>
      </div>
    )
  }
)
TechnologyCard.displayName = "TechnologyCard"
