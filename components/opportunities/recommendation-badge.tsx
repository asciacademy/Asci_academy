"use client"

import React from "react"
import { Sparkles, CheckCircle2, Code2, BookOpen, AlertCircle, HelpCircle } from "lucide-react"
import type { MatchLabel } from "@/lib/intelligence/recommendation/types"

export interface OpportunityRecommendationBadgeProps {
  label: MatchLabel
  explanation?: string
  className?: string
  variant?: "pill" | "compact"
}

export function OpportunityRecommendationBadge({
  label,
  explanation,
  className = "",
  variant = "pill",
}: OpportunityRecommendationBadgeProps) {
  let badgeStyle = "bg-primary/10 text-primary border-primary/25"
  let icon = <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />

  switch (label) {
    case "Strong match":
      badgeStyle = "bg-primary/15 text-primary border-primary/30 shadow-2xs"
      icon = <Sparkles className="w-3 h-3 text-primary shrink-0" />
      break
    case "Good match":
      badgeStyle = "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/25"
      icon = <CheckCircle2 className="w-3 h-3 text-blue-500 shrink-0" />
      break
    case "Some requirements missing":
      badgeStyle = "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25"
      icon = <AlertCircle className="w-3 h-3 text-amber-500 shrink-0" />
      break
    case "Needs improvement":
      badgeStyle = "bg-secondary text-muted-foreground border-border"
      icon = <HelpCircle className="w-3 h-3 text-muted-foreground shrink-0" />
      break
    case "Matches your skills":
      badgeStyle = "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/25"
      icon = <Code2 className="w-3 h-3 text-indigo-500 shrink-0" />
      break
    case "Based on your learning":
      badgeStyle = "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/25"
      icon = <BookOpen className="w-3 h-3 text-sky-500 shrink-0" />
      break
    default:
      badgeStyle = "bg-primary/10 text-primary border-primary/25"
      icon = <CheckCircle2 className="w-3 h-3 text-primary shrink-0" />
      break
  }

  if (variant === "compact") {
    return (
      <span
        data-testid="recommendation-badge-compact"
        title={explanation || label}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border ${badgeStyle} ${className}`}
      >
        {icon}
        <span>{label}</span>
      </span>
    )
  }

  return (
    <div
      data-testid="recommendation-badge"
      title={explanation || label}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md shadow-xs ${badgeStyle} ${className}`}
    >
      {icon}
      <span className="tracking-tight">{label}</span>
    </div>
  )
}
