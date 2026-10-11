"use client"

import React from "react"
import {
  Clock,
  Trophy,
  UserCheck,
  AlertTriangle,
  Link as LinkIcon,
  Sparkles,
  XCircle,
} from "lucide-react"
import type { OpportunityChangeType } from "@/lib/intelligence/change-detection/types"

export interface OpportunityUpdateIndicatorProps {
  changeType?: OpportunityChangeType | string | null
  label?: string | null
  details?: string | null
  timestamp?: string | null
  variant?: "pill" | "badge" | "banner" | "compact"
  className?: string
}

/**
 * Maps change type to icon, theme colors, and default label.
 */
function getChangeConfig(changeType?: string | null, customLabel?: string | null) {
  switch (changeType) {
    case "deadline_extended":
      return {
        label: customLabel || "Deadline extended",
        icon: Clock,
        pillClass: "bg-primary/15 text-primary border-primary/30",
        dotClass: "bg-primary animate-pulse",
        accent: "primary",
      }
    case "deadline_shortened":
      return {
        label: customLabel || "Deadline shortened",
        icon: AlertTriangle,
        pillClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
        dotClass: "bg-amber-400 animate-pulse",
        accent: "amber",
      }
    case "prize_changed":
      return {
        label: customLabel || "Prize updated",
        icon: Trophy,
        pillClass: "bg-[#0073E6]/20 text-[#F2B705] border-[#0073E6]/40",
        dotClass: "bg-[#0073E6] animate-pulse",
        accent: "gold",
      }
    case "eligibility_changed":
      return {
        label: customLabel || "Eligibility updated",
        icon: UserCheck,
        pillClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
        dotClass: "bg-sky-400",
        accent: "sky",
      }
    case "application_link_changed":
      return {
        label: customLabel || "Application link updated",
        icon: LinkIcon,
        pillClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
        dotClass: "bg-sky-400",
        accent: "sky",
      }
    case "opportunity_cancelled":
      return {
        label: customLabel || "Opportunity cancelled",
        icon: XCircle,
        pillClass: "bg-rose-500/15 text-rose-300 border-rose-500/30",
        dotClass: "bg-rose-400",
        accent: "rose",
      }
    default:
      return {
        label: customLabel || "Details updated",
        icon: Sparkles,
        pillClass: "bg-primary/10 text-primary border-primary/20",
        dotClass: "bg-primary/80",
        accent: "primary",
      }
  }
}

/**
 * ASCI Opportunity Update Indicator.
 *
 * Renders high-priority update notifications (e.g. Deadline extended, Prize updated,
 * Eligibility updated) with ASCI's official visual styling.
 */
export function OpportunityUpdateIndicator({
  changeType,
  label,
  details,
  timestamp,
  variant = "pill",
  className = "",
}: OpportunityUpdateIndicatorProps) {
  if (!changeType && !label) {
    return null
  }

  const config = getChangeConfig(changeType, label)
  const IconComponent = config.icon

  // ---------------------------------------------------------------------------
  // 1. BANNER VARIANT (Full width for detail page header)
  // ---------------------------------------------------------------------------
  if (variant === "banner") {
    return (
      <div
        data-testid="opportunity-update-banner"
        className={`flex items-center gap-3 px-4 py-2.5 rounded-xl border backdrop-blur-md ${config.pillClass} ${className}`}
      >
        <div className="relative flex h-2 w-2 shrink-0">
          <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${config.dotClass}`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${config.dotClass}`} />
        </div>
        <IconComponent className="w-4 h-4 shrink-0" />
        <div className="text-xs font-medium flex-1">
          <span className="font-semibold tracking-wide mr-1.5">{config.label}:</span>
          <span className="opacity-90">{details || "Verified details have been updated."}</span>
        </div>
      </div>
    )
  }

  // ---------------------------------------------------------------------------
  // 2. COMPACT / DOT VARIANT
  // ---------------------------------------------------------------------------
  if (variant === "compact") {
    return (
      <span
        data-testid="opportunity-update-compact"
        title={details || config.label}
        className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border ${config.pillClass} ${className}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`} />
        <span>{config.label}</span>
      </span>
    )
  }

  // ---------------------------------------------------------------------------
  // 3. PILL / BADGE VARIANT (Standard for OpportunityCard)
  // ---------------------------------------------------------------------------
  return (
    <div
      data-testid="opportunity-update-indicator"
      title={details || config.label}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border backdrop-blur-md shadow-xs ${config.pillClass} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${config.dotClass}`} />
      <IconComponent className="w-3 h-3 shrink-0" />
      <span className="tracking-tight font-medium">{config.label}</span>
    </div>
  )
}
