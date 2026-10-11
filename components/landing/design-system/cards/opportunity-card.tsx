"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"
import { Icons } from "../icons"

export interface OpportunityCardProps extends React.HTMLAttributes<HTMLDivElement> {
  roleTitle: string
  seniorityTier: string
  demandIndex: string
  requiredProjectsCount: number
  skillsTaught: string[]
  description: string
  href?: string
}

/**
 * ============================================================================
 * OPPORTUNITY CARD (Industry Role & Career Milestone)
 * ============================================================================
 * Distinct appearance:
 * - Clear career competency pipeline design
 * - Verified project requirement badge
 * - Industry role benchmark demand indicator
 * - Core verified skill tags
 */
export const OpportunityCard = forwardRef<HTMLDivElement, OpportunityCardProps>(
  (
    {
      roleTitle,
      seniorityTier,
      demandIndex,
      requiredProjectsCount,
      skillsTaught,
      description,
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
          "group relative flex flex-col justify-between rounded-[12px] p-6 sm:p-7 transition-all duration-200",
          // Light Mode
          "bg-white border border-pearl-border hover:border-action-sapphire/40",
          // Dark Mode
          "dark:bg-obsidian-surface dark:border-obsidian-border dark:hover:border-action-sapphire/50",
          className
        )}
        {...props}
      >
        <div>
          {/* Top Metadata */}
          <div className="flex items-center justify-between gap-3 mb-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.05em] font-semibold text-[#64748B] dark:text-[#94A3B8]">
              {seniorityTier}
            </span>
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-action-sapphire font-medium">
              <Icons.Compass size="micro" />
              <span>{demandIndex}</span>
            </div>
          </div>

          {/* Role Title */}
          <h3 className="font-ui text-[20px] font-semibold text-obsidian dark:text-pearl tracking-[-0.015em] group-hover:text-action-sapphire transition-colors">
            {roleTitle}
          </h3>

          <p className="mt-2 font-ui text-[14px] leading-[1.55] text-[#475569] dark:text-[#94A3B8] line-clamp-2">
            {description}
          </p>

          {/* Verified Projects Threshold */}
          <div className="mt-4 p-3 rounded-[8px] bg-[#F1F5F9]/80 dark:bg-obsidian border border-pearl-border dark:border-obsidian-border flex items-center justify-between">
            <span className="font-ui text-[12px] text-[#475569] dark:text-[#94A3B8]">
              Verified Systems Projects Required:
            </span>
            <span className="font-mono text-[12px] font-bold text-obsidian dark:text-pearl [font-feature-settings:'tnum'_1]">
              {requiredProjectsCount} Verified
            </span>
          </div>

          {/* Acquired Competencies Chips */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {skillsTaught.map((skill, idx) => (
              <span
                key={idx}
                className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] bg-white dark:bg-obsidian-surface text-[#334155] dark:text-[#CBD5E1] border border-pearl-border dark:border-obsidian-border/80"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-pearl-border/60 dark:border-obsidian-border/50 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#64748B]">
            Structured Track Pathway
          </span>
          <a
            href={href}
            className="inline-flex items-center gap-1.5 font-ui text-[13px] font-medium text-action-sapphire hover:text-brand-sapphire group-hover:translate-x-0.5 transition-all"
          >
            <span>View Pathway</span>
            <Icons.ArrowRight size="small" />
          </a>
        </div>
      </div>
    )
  }
)
OpportunityCard.displayName = "OpportunityCard"
