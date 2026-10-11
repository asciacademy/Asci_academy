"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"
import { Icons } from "../icons"

export interface ContentCardProps extends React.HTMLAttributes<HTMLDivElement> {
  topic: string
  title: string
  description: string
  durationMinutes?: number
  lessonCount?: number
  level?: "Foundations" | "Intermediate" | "Advanced"
  href?: string
}

/**
 * ============================================================================
 * CONTENT CARD (Editorial & Curriculum Syllabus)
 * ============================================================================
 * Distinct appearance:
 * - Editorial restraint: Relies on typography and 1px hairline border
 * - Top metadata row: Discipline tag + tabular JetBrains Mono duration
 * - High-contrast title and 2-line focused abstract
 * - Quiet interactive link with arrow
 */
export const ContentCard = forwardRef<HTMLDivElement, ContentCardProps>(
  (
    {
      topic,
      title,
      description,
      durationMinutes,
      lessonCount,
      level = "Foundations",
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
          "group relative flex flex-col justify-between p-6 sm:p-7 rounded-[12px] transition-all duration-200 ease-out",
          // Hover translateY(-2px) and shadow transition, zero aggressive scale
          "hover:-translate-y-[2px] motion-reduce:hover:translate-y-0 shadow-xs hover:shadow-sm",
          // Light Mode
          "bg-white border border-pearl-border hover:border-action-sapphire/40",
          // Dark Mode
          "dark:bg-obsidian-surface dark:border-obsidian-border dark:hover:border-action-sapphire/50",
          className
        )}
        {...props}
      >
        <div>
          {/* Top Metadata Row */}
          <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-pearl-border dark:border-obsidian-border/80">
            <span className="font-mono text-[11px] uppercase tracking-[0.05em] font-semibold text-action-sapphire">
              {topic}
            </span>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] [font-feature-settings:'tnum'_1]">
              {lessonCount && <span>{lessonCount} LESSONS</span>}
              {lessonCount && durationMinutes && <span>•</span>}
              {durationMinutes && <span>{durationMinutes} MIN</span>}
            </div>
          </div>

          {/* Title */}
          <h3 className="font-ui text-[18px] sm:text-[20px] font-semibold text-obsidian dark:text-pearl tracking-[-0.015em] leading-[1.3] group-hover:text-action-sapphire transition-colors">
            {title}
          </h3>

          {/* Description */}
          <p className="mt-2.5 font-ui text-[14px] leading-[1.55] text-[#475569] dark:text-[#94A3B8] line-clamp-2">
            {description}
          </p>
        </div>

        {/* Bottom Action Line */}
        <div className="mt-6 pt-4 border-t border-pearl-border/60 dark:border-obsidian-border/50 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.04em] text-[#64748B] dark:text-[#64748B]">
            {level}
          </span>
          <a
            href={href}
            className="inline-flex items-center gap-1.5 font-ui text-[13px] font-medium text-action-sapphire hover:text-brand-sapphire group-hover:translate-x-0.5 transition-all"
          >
            <span>Inspect Syllabus</span>
            <Icons.ArrowRight size="small" />
          </a>
        </div>
      </div>
    )
  }
)
ContentCard.displayName = "ContentCard"
