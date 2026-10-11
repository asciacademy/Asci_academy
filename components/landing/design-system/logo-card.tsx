"use client"

import React, { forwardRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { TechnologyLogo, TechnologyKey } from "./technology-logo"
import { cn } from "@/lib/utils"

export interface LogoCardProps extends React.HTMLAttributes<HTMLDivElement> {
  name: TechnologyKey
  title: string
  category?: string
  moduleCount?: number | string
  level?: "Beginner" | "Intermediate" | "Advanced" | "All Levels"
  href?: string
  disabled?: boolean
}

export const LogoCard = forwardRef<HTMLDivElement, LogoCardProps>(
  (
    {
      name,
      title,
      category,
      moduleCount,
      level,
      href,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    const cardContent = (
      <div
        ref={ref}
        aria-disabled={disabled}
        className={cn(
          "group p-4 sm:p-5 rounded-[12px] border border-pearl-border dark:border-obsidian-border bg-white dark:bg-obsidian-surface",
          "shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none transition-all duration-150 flex flex-col justify-between gap-4",
          !disabled && "hover:border-action-sapphire/50 dark:hover:border-action-sapphire/60 hover:-translate-y-[1px] hover:shadow-[0_4px_12px_0_rgba(11,14,20,0.06)] active:scale-[0.99]",
          disabled && "opacity-50 pointer-events-none cursor-not-allowed",
          className
        )}
        {...props}
      >
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-[8px] bg-[#F8FAFC] dark:bg-[#0B0E14] border border-pearl-border dark:border-obsidian-border flex items-center justify-center p-2 text-[#475569] dark:text-[#94A3B8] group-hover:text-action-sapphire transition-colors">
              <TechnologyLogo name={name} size="sm" />
            </div>
            {level && (
              <span className="font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-[#0B0E14] text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border [font-feature-settings:'tnum'_1]">
                {level}
              </span>
            )}
          </div>

          <div>
            <h4 className="font-ui text-[14.5px] font-bold text-obsidian dark:text-pearl group-hover:text-action-sapphire transition-colors leading-snug">
              {title}
            </h4>
            {category && (
              <p className="font-ui text-[12px] text-[#64748B] dark:text-[#94A3B8] mt-0.5">
                {category}
              </p>
            )}
          </div>
        </div>

        <div className="pt-2.5 border-t border-pearl-border/80 dark:border-obsidian-border/80 flex items-center justify-between text-[11px] font-mono text-[#64748B] dark:text-[#94A3B8]">
          <span className="[font-feature-settings:'tnum'_1]">
            {moduleCount ? `${moduleCount} Modules` : "Syllabus Available"}
          </span>
          <ArrowRight size={13} className="group-hover:translate-x-0.5 text-action-sapphire transition-transform" />
        </div>
      </div>
    )

    if (href && !disabled) {
      return (
        <Link href={href} className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire rounded-[12px]">
          {cardContent}
        </Link>
      )
    }

    return cardContent
  }
)
LogoCard.displayName = "LogoCard"
