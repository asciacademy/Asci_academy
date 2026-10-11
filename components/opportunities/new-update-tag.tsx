"use client"

import React from "react"
import {
  Sparkles,
  Clock,
  Trophy,
  Zap,
  AlertTriangle,
  Link as LinkIcon,
  UserCheck,
  Flame,
  RefreshCw,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import type { OpportunityChangeType } from "@/lib/intelligence/change-detection/types"

export interface NewUpdateTagProps {
  /**
   * Opportunity record. If provided, the tag inspects latest_change_type,
   * latest_change_at, version_number, and updated_at automatically.
   */
  opportunity?: Partial<Opportunity>

  /**
   * Explicit change type override (e.g. "deadline_extended", "prize_changed").
   */
  changeType?: OpportunityChangeType | string | null

  /**
   * Custom label override (e.g. "Deadline Extended to Oct 25").
   */
  label?: string | null

  /**
   * Detailed change explanation for tooltip or subtext.
   */
  details?: string | null

  /**
   * Timestamp of the update (ISO string).
   */
  updatedAt?: string | null

  /**
   * Visual presentation variant:
   * - "pill": High-visibility badge with animated radar pulse dot + icon + label
   * - "compact": Ultra-concise tag for dense lists or grids
   * - "glow": Premium glowing tag with radial gradient border
   * - "ribbon": Corner highlight badge
   */
  variant?: "pill" | "compact" | "glow" | "ribbon"

  /**
   * Max age in hours to qualify as a fresh update (default: 168 hours / 7 days).
   */
  maxAgeHours?: number

  /**
   * Whether to also show a "Just Added" tag for opportunities discovered within 48 hours (default: true).
   */
  showNewCreated?: boolean

  /**
   * Additional custom CSS classes.
   */
  className?: string
}

/**
 * Checks whether an opportunity has a fresh update within the given timeframe.
 */
export function hasNewUpdate(
  opportunity?: Partial<Opportunity> | null,
  maxAgeHours = 168
): boolean {
  if (!opportunity) return false

  // 1. Explicit change type recorded
  if (opportunity.latest_change_type) {
    if (!opportunity.latest_change_at) return true
    const ageMs = Date.now() - new Date(opportunity.latest_change_at).getTime()
    return !isNaN(ageMs) && ageMs <= maxAgeHours * 60 * 60 * 1000
  }

  // 2. Incremented version number (> 1)
  if (opportunity.version_number && opportunity.version_number > 1) {
    if (!opportunity.updated_at) return true
    const ageMs = Date.now() - new Date(opportunity.updated_at).getTime()
    return !isNaN(ageMs) && ageMs <= maxAgeHours * 60 * 60 * 1000
  }

  return false
}

/**
 * Checks whether an opportunity is newly created/discovered (within 48 hours).
 */
export function isNewlyCreated(
  opportunity?: Partial<Opportunity> | null,
  maxAgeHours = 48
): boolean {
  if (!opportunity) return false
  const targetDate = opportunity.published_at || opportunity.discovered_at
  if (!targetDate) return false
  const ageMs = Date.now() - new Date(targetDate).getTime()
  return !isNaN(ageMs) && ageMs >= 0 && ageMs <= maxAgeHours * 60 * 60 * 1000
}

/**
 * Formats concise relative time for updates ("Today", "Yesterday", "2d ago").
 */
function formatRelativeTime(dateIso?: string | null): string | null {
  if (!dateIso) return null
  const date = new Date(dateIso)
  const diffMs = Date.now() - date.getTime()
  if (isNaN(diffMs) || diffMs < 0) return null

  const hours = Math.floor(diffMs / (1000 * 60 * 60))
  if (hours < 1) return "Just now"
  if (hours < 24) return "Today"
  const days = Math.floor(hours / 24)
  if (days === 1) return "Yesterday"
  if (days < 7) return `${days}d ago`
  return null
}

/**
 * Maps the change category to icon, styling tokens, and primary label.
 */
function resolveUpdateVisuals(
  changeType?: string | null,
  customLabel?: string | null,
  isBrandNew = false,
  relativeTime?: string | null
) {
  if (isBrandNew) {
    return {
      label: customLabel || "Just Added",
      icon: Zap,
      pillClass: "bg-primary/15 text-primary border-primary/30",
      dotClass: "bg-primary",
      glowBorder: "shadow-[0_0_12px_rgba(255,91,0,0.25)]",
      prefix: "New",
    }
  }

  switch (changeType) {
    case "deadline_extended":
      return {
        label: customLabel || (relativeTime ? `Deadline Extended • ${relativeTime}` : "Deadline Extended"),
        icon: Clock,
        pillClass: "bg-primary/15 text-primary border-primary/35",
        dotClass: "bg-primary",
        glowBorder: "shadow-[0_0_12px_rgba(255,91,0,0.3)]",
        prefix: "Updated",
      }

    case "deadline_shortened":
      return {
        label: customLabel || (relativeTime ? `Deadline Shortened • ${relativeTime}` : "Deadline Shortened"),
        icon: AlertTriangle,
        pillClass: "bg-amber-500/15 text-amber-300 border-amber-500/35",
        dotClass: "bg-amber-400",
        glowBorder: "shadow-[0_0_12px_rgba(245,158,11,0.25)]",
        prefix: "Updated",
      }

    case "prize_changed":
      return {
        label: customLabel || (relativeTime ? `Prize Pool Updated • ${relativeTime}` : "Prize Pool Updated"),
        icon: Trophy,
        pillClass: "bg-[#0073E6]/20 text-[#F2B705] border-[#0073E6]/40",
        dotClass: "bg-[#0073E6]",
        glowBorder: "shadow-[0_0_12px_rgba(212,184,114,0.3)]",
        prefix: "Updated",
      }

    case "eligibility_changed":
      return {
        label: customLabel || (relativeTime ? `Eligibility Updated • ${relativeTime}` : "Eligibility Updated"),
        icon: UserCheck,
        pillClass: "bg-sky-500/15 text-sky-300 border-sky-500/35",
        dotClass: "bg-sky-400",
        glowBorder: "shadow-[0_0_12px_rgba(14,165,233,0.25)]",
        prefix: "Updated",
      }

    case "application_link_changed":
      return {
        label: customLabel || (relativeTime ? `Application Link Updated • ${relativeTime}` : "Application Link Updated"),
        icon: LinkIcon,
        pillClass: "bg-sky-500/15 text-sky-300 border-sky-500/35",
        dotClass: "bg-sky-400",
        glowBorder: "shadow-[0_0_12px_rgba(14,165,233,0.25)]",
        prefix: "Updated",
      }

    default:
      return {
        label: customLabel || (relativeTime ? `New Update • ${relativeTime}` : "New Update"),
        icon: Sparkles,
        pillClass: "bg-primary/15 text-primary border-primary/30",
        dotClass: "bg-primary",
        glowBorder: "shadow-[0_0_12px_rgba(255,91,0,0.2)]",
        prefix: "New",
      }
  }
}

/**
 * ASCI New Update Tag Component.
 *
 * Prominently identifies fresh updates, deadline shifts, prize changes, and newly
 * discovered opportunities using ASCI's official visual styling.
 */
export function NewUpdateTag({
  opportunity,
  changeType: explicitChangeType,
  label: explicitLabel,
  details: explicitDetails,
  updatedAt: explicitUpdatedAt,
  variant = "pill",
  maxAgeHours = 168,
  showNewCreated = true,
  className = "",
}: NewUpdateTagProps) {
  // 1. Resolve change category and update time
  const changeType = explicitChangeType || opportunity?.latest_change_type || null
  const changeSummary = explicitLabel || opportunity?.latest_change_summary || null
  const updateTimestamp = explicitUpdatedAt || opportunity?.latest_change_at || opportunity?.updated_at || null
  const version = opportunity?.version_number ?? 1

  // 2. Check if this is an updated opportunity
  const hasUpdate = Boolean(changeType || (opportunity && hasNewUpdate(opportunity, maxAgeHours)))

  // 3. Check if this is a newly created opportunity (< 48h and no prior updates)
  const isNew = Boolean(
    !hasUpdate &&
    showNewCreated &&
    opportunity &&
    version <= 1 &&
    isNewlyCreated(opportunity, 48)
  )

  // If neither an active update nor freshly created, do not render
  if (!hasUpdate && !isNew && !explicitLabel && !explicitChangeType) {
    return null
  }

  const relativeTime = formatRelativeTime(updateTimestamp)
  const visuals = resolveUpdateVisuals(changeType, changeSummary, isNew, relativeTime)
  const IconComponent = visuals.icon
  const tooltipText = explicitDetails || changeSummary || visuals.label

  // ---------------------------------------------------------------------------
  // 1. COMPACT VARIANT (Dense lists, mobile badges)
  // ---------------------------------------------------------------------------
  if (variant === "compact") {
    return (
      <span
        data-testid="new-update-tag"
        data-indicator="opportunity-update-indicator"
        title={tooltipText}
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold border backdrop-blur-md uppercase tracking-wider ${visuals.pillClass} ${className}`}
      >
        <span className="relative flex h-1.5 w-1.5 shrink-0">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${visuals.dotClass}`} />
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${visuals.dotClass}`} />
        </span>
        <span className="truncate">{visuals.label}</span>
      </span>
    )
  }

  // ---------------------------------------------------------------------------
  // 2. GLOW VARIANT (Featured cards & premium highlights)
  // ---------------------------------------------------------------------------
  if (variant === "glow") {
    return (
      <div
        data-testid="new-update-tag"
        data-indicator="opportunity-update-indicator"
        title={tooltipText}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md transition-all duration-300 ${visuals.pillClass} ${visuals.glowBorder} ${className}`}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${visuals.dotClass}`} />
          <span className={`relative inline-flex rounded-full h-2 w-2 ${visuals.dotClass}`} />
        </span>
        <IconComponent className="w-3.5 h-3.5 shrink-0" />
        <span className="tracking-tight font-medium">{visuals.label}</span>
      </div>
    )
  }

  // ---------------------------------------------------------------------------
  // 3. RIBBON VARIANT (Corner or card header placement)
  // ---------------------------------------------------------------------------
  if (variant === "ribbon") {
    return (
      <div
        data-testid="new-update-tag"
        data-indicator="opportunity-update-indicator"
        title={tooltipText}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-bl-lg rounded-tr-lg text-[11px] font-bold uppercase tracking-wider border-b border-l shadow-sm ${visuals.pillClass} ${className}`}
      >
        <IconComponent className="w-3 h-3 shrink-0" />
        <span>{visuals.label}</span>
      </div>
    )
  }

  // ---------------------------------------------------------------------------
  // 4. PILL VARIANT (Standard for OpportunityCard & Detail header)
  // ---------------------------------------------------------------------------
  return (
    <div
      data-testid="new-update-tag"
      data-indicator="opportunity-update-indicator"
      title={tooltipText}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border backdrop-blur-md shadow-xs transition-colors ${visuals.pillClass} ${className}`}
    >
      <span className="relative flex h-1.5 w-1.5 shrink-0">
        <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${visuals.dotClass}`} />
        <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${visuals.dotClass}`} />
      </span>
      <IconComponent className="w-3 h-3 shrink-0" />
      <span className="tracking-tight font-medium">{visuals.label}</span>
    </div>
  )
}
