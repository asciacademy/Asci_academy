"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Building,
  MapPin,
  Clock,
  ArrowRight,
  Bookmark,
  ShieldCheck,
  Eye,
  Check,
  Sparkles,
  Award,
  Globe,
  Coins,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

import { useOptimisticToggle } from "@/lib/interaction/use-optimistic-action"

export interface OpportunityCardProps {
  opportunity: Opportunity
  isSaved?: boolean
  onToggleSave?: (id: string) => void
  onQuickPreview?: (opportunity: Opportunity) => void
  className?: string
}

export function OpportunityCard({
  opportunity,
  isSaved = false,
  onToggleSave,
  onQuickPreview,
  className = "",
}: OpportunityCardProps) {
  const {
    isActive: savedLocally,
    isPending: isSavingPending,
    toggle: toggleSaveOptimistic,
  } = useOptimisticToggle({
    id: opportunity.id,
    type: "save",
    initialActive: isSaved,
    onSuccess: () => {
      if (onToggleSave) onToggleSave(opportunity.id)
    },
  })

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleSaveOptimistic()
  }

  const handlePreviewClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (onQuickPreview) {
      onQuickPreview(opportunity)
    }
  }

  // 1. Organization Details & Logo Monogram Fallback
  const orgName = opportunity.company?.name || opportunity.organizer?.name || "Verified Organization"
  const orgLogo = opportunity.logo_url || opportunity.company?.logo_url || opportunity.organizer?.logo_url
  const isVerified =
    opportunity.verification_status === "verified" ||
    opportunity.company?.is_verified ||
    opportunity.organizer?.is_verified ||
    (opportunity.verification_confidence && opportunity.verification_confidence >= 90)

  // 2. Compensation Formatting
  const formatCompensation = () => {
    if (opportunity.salary_min && opportunity.salary_max) {
      const minLPA = (opportunity.salary_min / 100000).toFixed(0)
      const maxLPA = (opportunity.salary_max / 100000).toFixed(0)
      return `₹${minLPA}–${maxLPA} LPA`
    }
    if (opportunity.salary_min) {
      const minLPA = (opportunity.salary_min / 100000).toFixed(0)
      return `₹${minLPA}+ LPA`
    }
    if (opportunity.stipend_amount) {
      return `₹${opportunity.stipend_amount.toLocaleString("en-IN")}/${opportunity.stipend_period || "mo"}`
    }
    if (opportunity.prize_pool) {
      const pool = typeof opportunity.prize_pool === "number"
        ? `₹${opportunity.prize_pool.toLocaleString("en-IN")}`
        : opportunity.prize_pool
      return `${pool} Pool`
    }
    return null
  }

  const compensation = formatCompensation()

  // 3. Deadline Calculation
  const [nowMs] = useState(() => Date.now())
  const formatDeadline = () => {
    const raw =
      opportunity.registration_deadline ||
      opportunity.expires_at ||
      (opportunity.deadlines?.registration_deadline) ||
      (opportunity.deadlines?.application_deadline)

    if (!raw) return null

    const deadlineDate = new Date(raw)
    const diffMs = deadlineDate.getTime() - nowMs
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

    if (diffMs <= 0) return { label: "Expired", urgent: true }
    if (diffHours <= 24) return { label: "Closes in < 24h", urgent: true }
    if (diffDays <= 3) return { label: `Closes in ${diffDays}d`, urgent: true }
    if (diffDays <= 7) return { label: `Closes this week`, urgent: false }
    return { label: `Closes ${deadlineDate.toLocaleDateString("en-IN", { month: "short", day: "numeric" })}`, urgent: false }
  }

  const deadline = formatDeadline()

  // 4. Type & Mode badges (aligned with Phase 1 design tokens)
  const typeMap: Record<string, { label: string; color: string }> = {
    job: { label: "Job", color: "bg-primary/10 text-primary border-primary/20" },
    internship: { label: "Internship", color: "bg-[var(--tertiary-action)]/10 text-[var(--tertiary-action)] border-[var(--tertiary-action)]/20" },
    hackathon: { label: "Hackathon", color: "bg-[var(--warning)]/10 text-amber-700 dark:text-amber-400 border-[var(--warning)]/20" },
    competition: { label: "Competition", color: "bg-secondary text-secondary-foreground border-border" },
    event: { label: "Event", color: "bg-secondary text-secondary-foreground border-border" },
    scholarship: { label: "Scholarship", color: "bg-[var(--secondary-gold)] text-[#383838] border-amber-300/40" },
  }

  const typeConfig = typeMap[opportunity.type] || {
    label: opportunity.type,
    color: "bg-secondary text-secondary-foreground border-border",
  }

  // Work Mode text
  const modeText =
    opportunity.remote
      ? "Remote"
      : opportunity.mode === "hybrid"
      ? "Hybrid"
      : opportunity.mode === "online"
      ? "Online"
      : "In-Person"

  const ctaLabel =
    opportunity.type === "hackathon" || opportunity.type === "competition"
      ? "Register"
      : opportunity.type === "event"
      ? "Join Event"
      : "Apply"

  const detailUrl = `/opportunities/${opportunity.slug || opportunity.id}`

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 hover:border-primary/50 hover:shadow-md transition-all duration-200 ${className}`}
    >
      <div className="space-y-3.5">
        {/* Top Header: Logo, Org, Verification & Save Button */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* Organization Logo / Monogram */}
            <div className="relative size-10 rounded-2xl bg-secondary/80 border border-border/70 flex items-center justify-center shrink-0 overflow-hidden font-bold text-xs text-foreground group-hover:border-primary/40 transition-colors">
              {orgLogo ? (
                <img
                  src={orgLogo}
                  alt={`${orgName} logo`}
                  className="size-full object-contain p-1.5"
                  onError={(e) => {
                    // Fallback to monogram if image fails to load
                    e.currentTarget.style.display = "none"
                    e.currentTarget.parentElement!.innerText = orgName.slice(0, 2).toUpperCase()
                  }}
                />
              ) : (
                <span>{orgName.slice(0, 2).toUpperCase()}</span>
              )}
            </div>

            {/* Org Name & Verification Status */}
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-semibold text-muted-foreground truncate group-hover:text-foreground transition-colors">
                  {orgName}
                </span>
                {isVerified && (
                  <span
                    title="ASCI Verified Opportunity"
                    className="inline-flex items-center text-primary shrink-0"
                    aria-label="Verified partner"
                  >
                    <ShieldCheck className="size-3.5 fill-primary/10" />
                  </span>
                )}
              </div>

              {/* Category & Mode Pills */}
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={`text-[10px] px-2.5 py-0.5 rounded-full border font-semibold ${typeConfig.color}`}>
                  {typeConfig.label}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  • {modeText}
                </span>
              </div>
            </div>
          </div>

          {/* Save / Bookmark Button with tactile microinteraction */}
          <button
            type="button"
            data-testid={`save-opp-${opportunity.id}`}
            onClick={handleSaveClick}
            disabled={isSavingPending}
            aria-pressed={savedLocally}
            aria-label={savedLocally ? "Remove from saved opportunities" : "Save opportunity"}
            title={savedLocally ? "Remove from saved opportunities" : "Save opportunity"}
            className={`size-8 rounded-full flex items-center justify-center border transition-all duration-150 active:scale-[0.88] cursor-pointer shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:opacity-50 disabled:pointer-events-none ${
              savedLocally
                ? "bg-primary/10 text-primary border-primary/30"
                : "border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary"
            }`}
          >
            <Bookmark className={`size-4 transition-all duration-200 ${savedLocally ? "fill-primary text-primary scale-110" : ""}`} />
          </button>
        </div>

        {/* Opportunity Title */}
        <div>
          <h3 className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-snug">
            <Link href={detailUrl} onClick={onQuickPreview ? handlePreviewClick : undefined}>
              {opportunity.title}
            </Link>
          </h3>
        </div>

        {/* Location & Compensation */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="size-3 shrink-0" />
            <span className="truncate max-w-[150px]">{opportunity.location || "Remote"}</span>
          </span>

          {compensation && (
            <span className="inline-flex items-center gap-1 font-semibold text-foreground bg-secondary/60 px-2.5 py-0.5 rounded-full border border-border/50 text-[11px]">
              <Coins className="size-3 text-primary shrink-0" />
              <span>{compensation}</span>
            </span>
          )}

          {deadline && (
            <span
              className={`inline-flex items-center gap-1 text-[11px] ${
                deadline.urgent
                  ? "text-amber-600 dark:text-amber-400 font-bold"
                  : "text-muted-foreground"
              }`}
            >
              <Clock className="size-3 shrink-0" />
              <span>{deadline.label}</span>
            </span>
          )}
        </div>

        {/* Skills Tags (Maximum 3 shown, clean layout) */}
        {opportunity.skills && opportunity.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-0.5">
            {opportunity.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="text-[10px] px-2.5 py-0.5 rounded-full bg-secondary text-secondary-foreground border border-border/60 font-medium"
              >
                {skill}
              </span>
            ))}
            {opportunity.skills.length > 3 && (
              <span className="text-[10px] text-muted-foreground self-center">
                +{opportunity.skills.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Card Action Row: Quick Preview & Primary CTA */}
      <div className="pt-3.5 mt-3.5 border-t border-border/60 flex items-center justify-between gap-2">
        {onQuickPreview ? (
          <button
            type="button"
            onClick={handlePreviewClick}
            className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-pointer py-1 px-2.5 -ml-1 rounded-full hover:bg-secondary"
          >
            <Eye className="size-3.5" />
            <span className="hidden sm:inline">Quick Preview</span>
          </button>
        ) : (
          <span className="text-[11px] font-mono text-muted-foreground">ASCI Verified</span>
        )}

        <Button size="xs" variant="primary" asChild className="cursor-pointer">
          <Link
            href={opportunity.registration_url || opportunity.source_url || detailUrl}
            target={opportunity.registration_url?.startsWith("http") ? "_blank" : undefined}
            rel={opportunity.registration_url?.startsWith("http") ? "noopener noreferrer" : undefined}
            className="inline-flex items-center gap-1"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="size-3" />
          </Link>
        </Button>
      </div>
    </article>
  )
}
