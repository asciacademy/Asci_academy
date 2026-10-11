"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"
import { Icons } from "../icons"

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  specFile: string
  title: string
  architectureCategory: string
  timeToBuildHours: number
  description: string
  invariants: string[]
  language: string
  href?: string
}

/**
 * ============================================================================
 * PROJECT CARD (Production Systems Capstone)
 * ============================================================================
 * Distinct appearance:
 * - Systems engineering terminal / specification chrome
 * - Top header with spec filename + runtime language tag
 * - Invariants verification block (demonstrating algorithmic constraints)
 * - Time-to-build tabular metric
 */
export const ProjectCard = forwardRef<HTMLDivElement, ProjectCardProps>(
  (
    {
      specFile,
      title,
      architectureCategory,
      timeToBuildHours,
      description,
      invariants,
      language,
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
          "group relative flex flex-col justify-between rounded-[12px] overflow-hidden transition-all duration-200",
          // Light Mode
          "bg-white border border-pearl-border hover:border-action-sapphire/40",
          // Dark Mode
          "dark:bg-obsidian-surface dark:border-obsidian-border dark:hover:border-action-sapphire/50",
          className
        )}
        {...props}
      >
        {/* Terminal Header Chrome */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#F1F5F9] dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border">
          <div className="flex items-center gap-2">
            <Icons.Terminal size="micro" color="sapphire" />
            <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8] font-medium [font-feature-settings:'tnum'_1]">
              {specFile}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-[4px] bg-white dark:bg-obsidian-surface text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border font-semibold uppercase">
              {language}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#64748B] dark:text-[#94A3B8]">
              {architectureCategory}
            </span>
            <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] [font-feature-settings:'tnum'_1]">
              ~{timeToBuildHours}H BUILD
            </span>
          </div>

          <h3 className="font-ui text-[18px] sm:text-[19px] font-semibold text-obsidian dark:text-pearl tracking-[-0.015em] group-hover:text-action-sapphire transition-colors">
            {title}
          </h3>

          <p className="mt-2 font-ui text-[14px] leading-[1.55] text-[#475569] dark:text-[#94A3B8] line-clamp-2">
            {description}
          </p>

          {/* Systems Invariants Checklist */}
          <div className="mt-4 pt-3 border-t border-pearl-border/60 dark:border-obsidian-border/60">
            <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#94A3B8] dark:text-[#64748B] mb-2 font-semibold">
              CORE SYSTEM INVARIANTS:
            </p>
            <div className="space-y-1.5">
              {invariants.slice(0, 3).map((invariant, idx) => (
                <div key={idx} className="flex items-start gap-2 text-[12px] text-[#334155] dark:text-[#CBD5E1]">
                  <span className="text-action-sapphire font-mono text-[11px] font-bold mt-0.5">❯</span>
                  <span className="font-mono leading-[1.4]">{invariant}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="px-6 py-3.5 bg-pearl/40 dark:bg-obsidian/40 border-t border-pearl-border/60 dark:border-obsidian-border/50 flex items-center justify-between">
          <span className="font-mono text-[11px] text-action-sapphire font-medium">
            Production Specification
          </span>
          <a
            href={href}
            className="inline-flex items-center gap-1 font-ui text-[12px] font-medium text-obsidian dark:text-pearl hover:text-action-sapphire group-hover:translate-x-0.5 transition-all"
          >
            <span>Inspect Spec</span>
            <Icons.ArrowRight size="micro" />
          </a>
        </div>
      </div>
    )
  }
)
ProjectCard.displayName = "ProjectCard"
