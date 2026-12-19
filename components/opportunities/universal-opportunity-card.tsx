"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Building2,
  MapPin,
  Clock,
  ArrowRight,
  Bookmark,
  ShieldCheck,
  CheckCircle2,
  Users,
  Coins,
  Sparkles,
  ExternalLink,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { Opportunity, OpportunityType } from "@/types/opportunities"
import { Chip } from "@/components/ui/chip"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useOptimisticToggle } from "@/lib/interaction/use-optimistic-action"
import { showConciseToast } from "@/components/ui/concise-toast"

export interface UniversalOpportunityData {
  id: string
  title: string
  slug?: string
  type: OpportunityType | string
  company?: string
  organization?: string
  logoUrl?: string | null
  location?: string | null
  remote?: boolean
  mode?: "online" | "hybrid" | "in-person" | string
  compensation?: string | null
  salaryMin?: number | null
  salaryMax?: number | null
  stipendAmount?: number | null
  stipendPeriod?: string | null
  prizePool?: string | number | null
  skills?: string[]
  deadline?: string | null
  registrationDeadline?: string | null
  status?: "active" | "expired" | "closed" | "verified" | string
  isVerified?: boolean
  featured?: boolean
  applicantsCount?: number | null
  matchScore?: number | null
  whyRecommended?: string | null
  href?: string
}

export interface UniversalOpportunityCardProps {
  opportunity?: Opportunity | UniversalOpportunityData
  // Flat prop overrides (for ergonomic invocation)
  id?: string
  title?: string
  slug?: string
  type?: string
  company?: string
  organization?: string
  logoUrl?: string | null
  location?: string | null
  remote?: boolean
  mode?: string
  compensation?: string | null
  skills?: string[]
  deadline?: string | null
  status?: string
  isVerified?: boolean
  applicantsCount?: number | null
  matchScore?: number | null
  whyRecommended?: string | null
  href?: string
  // Interaction props
  isSaved?: boolean
  onToggleSave?: (id: string, saved: boolean) => void
  onQuickPreview?: (opp: any) => void
  variant?: "card" | "list"
  className?: string
}

/**
 * Format compensation in a human-friendly string
 */
function resolveCompensation(data: {
  compensation?: string | null
  salaryMin?: number | null
  salaryMax?: number | null
  stipendAmount?: number | null
  stipendPeriod?: string | null
  prizePool?: string | number | null
}): string | null {
  if (data.compensation) return data.compensation
  if (data.salaryMin && data.salaryMax) {
    const minLPA = (data.salaryMin / 100000).toFixed(0)
    const maxLPA = (data.salaryMax / 100000).toFixed(0)
    return `₹${minLPA}–${maxLPA} LPA`
  }
  if (data.salaryMin) {
    const minLPA = (data.salaryMin / 100000).toFixed(0)
    return `₹${minLPA}+ LPA`
  }
  if (data.stipendAmount) {
    return `₹${data.stipendAmount.toLocaleString("en-IN")}/${data.stipendPeriod || "mo"}`
  }
  if (data.prizePool) {
    const pool =
      typeof data.prizePool === "number"
        ? `₹${data.prizePool.toLocaleString("en-IN")}`
        : data.prizePool
    return `${pool} Pool`
  }
  return null
}

/**
 * Format deadline with human countdown and urgency flag
 */
function resolveDeadline(rawDeadline?: string | null): { text: string; urgent: boolean } | null {
  if (!rawDeadline) return null
  const deadlineDate = new Date(rawDeadline)
  if (isNaN(deadlineDate.getTime())) {
    return { text: rawDeadline, urgent: false }
  }

  const diffMs = deadlineDate.getTime() - Date.now()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  if (diffMs <= 0) return { text: "Expired", urgent: true }
  if (diffHours <= 24) return { text: "Closes in < 24h", urgent: true }
  if (diffDays <= 3) return { text: `Closes in ${diffDays}d`, urgent: true }
  if (diffDays <= 7) return { text: "Closes this week", urgent: false }
  return {
    text: `Closes ${deadlineDate.toLocaleDateString("en-IN", { month: "short", day: "numeric" })}`,
    urgent: false,
  }
}

/**
 * Universal OpportunityCard implementing the 10-Point Canonical Anatomy:
 * 1. Category Chip (Job, Internship, Hackathon, Course, Competition, Mentorship, Project, Scholarship)
 * 2. Image / Organization Logo (or fallback monogram)
 * 3. Title
 * 4. Organization / Company name
 * 5. Metadata rail (mode/location, compensation/stipend/prize, experience level)
 * 6. Tags (skills/domain tags as full pill chips)
 * 7. Deadline / Status badge
 * 8. Statistics / Social proof (applicants count, match score)
 * 9. Primary Action CTA ("Apply Now", "Register", "View Details", "Explore Track")
 * 10. Save / Bookmark action (tactile optimistic bookmark button)
 */
export function UniversalOpportunityCard(props: UniversalOpportunityCardProps) {
  const opp = props.opportunity as any

  // Normalize data across input variants
  const id = props.id || opp?.id || "opp-default"
  const title = props.title || opp?.title || "Untitled Opportunity"
  const slug = props.slug || opp?.slug || id
  const type = (props.type || opp?.type || "opportunity").toLowerCase()
  const orgName =
    props.company ||
    props.organization ||
    opp?.company?.name ||
    opp?.organizer?.name ||
    opp?.organization ||
    "Verified Partner"
  const logoUrl =
    props.logoUrl !== undefined
      ? props.logoUrl
      : opp?.logo_url || opp?.company?.logo_url || opp?.organizer?.logo_url || null
  const location = props.location !== undefined ? props.location : opp?.location || null
  const remote = props.remote !== undefined ? props.remote : !!opp?.remote
  const mode = props.mode || opp?.mode || (remote ? "online" : "in-person")
  const skills: string[] = props.skills || opp?.skills || []
  const deadlineRaw =
    props.deadline ||
    opp?.registration_deadline ||
    opp?.deadline ||
    opp?.deadlines?.registration_deadline ||
    opp?.deadlines?.application_deadline ||
    null
  const isVerified =
    props.isVerified !== undefined
      ? props.isVerified
      : opp?.verification_status === "verified" ||
        opp?.company?.is_verified ||
        opp?.organizer?.is_verified ||
        (opp?.verification_confidence && opp?.verification_confidence >= 90) ||
        true
  const applicantsCount =
    props.applicantsCount !== undefined ? props.applicantsCount : opp?.applicants_count || null
  const matchScore =
    props.matchScore !== undefined
      ? props.matchScore
      : opp?.match_score || opp?.matchExplanation?.score || null
  const whyRecommended =
    props.whyRecommended || opp?.why_recommended || opp?.matchExplanation?.reasons?.[0] || null
  const href = props.href || opp?.href || `/opportunities/${slug}`
  const variant = props.variant || "card"
  const className = props.className || ""

  // Compensation
  const compensation = resolveCompensation({
    compensation: props.compensation || opp?.compensation,
    salaryMin: opp?.salary_min,
    salaryMax: opp?.salary_max,
    stipendAmount: opp?.stipend_amount,
    stipendPeriod: opp?.stipend_period,
    prizePool: opp?.prize_pool,
  })

  // Deadline
  const deadline = resolveDeadline(deadlineRaw)

  // Optimistic Save
  const {
    isActive: savedLocally,
    isPending: isSavingPending,
    toggle: toggleSaveOptimistic,
  } = useOptimisticToggle({
    id,
    type: "save",
    initialActive: props.isSaved || false,
    onSuccess: (nextState) => {
      props.onToggleSave?.(id, nextState)
      showConciseToast(nextState ? "Saved to your opportunities." : "Removed from saved.")
    },
  })

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleSaveOptimistic()
  }

  // CTA Label mapping
  const ctaLabel =
    type === "hackathon" || type === "competition"
      ? "Register"
      : type === "course" || type === "learning_program"
      ? "Explore Track"
      : type === "mentorship"
      ? "Book Session"
      : type === "event"
      ? "Join Event"
      : "Apply Now"

  // Category chip label
  const categoryLabel =
    type === "hackathon"
      ? "Hackathon"
      : type === "competition"
      ? "Competition"
      : type === "internship"
      ? "Internship"
      : type === "job"
      ? "Job"
      : type === "course"
      ? "Course"
      : type === "scholarship"
      ? "Scholarship"
      : type === "mentorship"
      ? "Mentorship"
      : (type as string).replace(/_/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase())

  // Mode label
  const modeLabel = remote ? "Remote" : mode === "hybrid" ? "Hybrid" : location || "Onsite"

  // ---------------------------------------------------------------------------
  // LIST VARIANT (Compact Row)
  // ---------------------------------------------------------------------------
  if (variant === "list") {
    return (
      <article
        data-testid={`opportunity-card-list-${id}`}
        className={cn(
          "group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5",
          "rounded-2xl border border-border bg-card shadow-xs transition-all duration-150 hover:border-border-hover hover:shadow-md",
          className
        )}
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
          {/* 2. Image / Organization Logo */}
          <div
            data-testid="opportunity-logo"
            className="size-11 rounded-2xl bg-secondary/80 border border-border flex items-center justify-center shrink-0 overflow-hidden font-bold text-xs text-foreground group-hover:border-primary/40 transition-colors"
          >
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={`${orgName} logo`}
                className="size-full object-contain p-1.5"
                onError={(e) => {
                  e.currentTarget.style.display = "none"
                  e.currentTarget.parentElement!.innerText = orgName.slice(0, 2).toUpperCase()
                }}
              />
            ) : (
              <span>{orgName.slice(0, 2).toUpperCase()}</span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            {/* 1. Category Chip & 7. Deadline / Status */}
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Badge data-testid="opportunity-category-chip" variant="category" size="pill">
                {categoryLabel}
              </Badge>
              {deadline && (
                <span
                  data-testid="opportunity-deadline-status"
                  className={cn(
                    "text-[11px] font-medium px-2 py-0.5 rounded-full border",
                    deadline.urgent
                      ? "border-[var(--error)]/25 bg-[var(--error)]/10 text-[var(--error)]"
                      : "border-border bg-secondary/60 text-muted-foreground"
                  )}
                >
                  {deadline.text}
                </span>
              )}
              {matchScore && (
                <span
                  data-testid="opportunity-statistics"
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-[var(--tertiary-action)]/20 bg-[var(--tertiary-action)]/10 text-[var(--tertiary-action)]"
                >
                  {matchScore}% Match
                </span>
              )}
            </div>

            {/* 3. Title */}
            <Link
              href={href}
              data-testid="opportunity-title"
              className="block font-semibold text-base text-foreground group-hover:text-primary transition-colors truncate"
            >
              {title}
            </Link>

            {/* 4. Organization & 5. Metadata Rail */}
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5 truncate">
              <span data-testid="opportunity-organization" className="font-medium text-foreground/90 flex items-center gap-1 truncate">
                {orgName}
                {isVerified && <ShieldCheck className="size-3.5 text-primary shrink-0" />}
              </span>
              <span>•</span>
              <div data-testid="opportunity-metadata-rail" className="flex items-center gap-2 truncate">
                <span>{modeLabel}</span>
                {compensation && (
                  <>
                    <span>•</span>
                    <span className="font-semibold text-foreground">{compensation}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Actions: Save & CTA */}
        <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
          {/* 10. Save / Bookmark action */}
          <button
            type="button"
            data-testid="opportunity-save-button"
            onClick={handleSaveClick}
            disabled={isSavingPending}
            aria-pressed={savedLocally}
            aria-label={savedLocally ? "Remove from saved opportunities" : "Save opportunity"}
            className={cn(
              "size-9 rounded-full border border-border flex items-center justify-center transition-all cursor-pointer",
              "hover:border-primary/40 hover:bg-secondary active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              savedLocally
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            <Bookmark className={cn("size-4 transition-transform", savedLocally && "fill-primary text-primary")} />
          </button>

          {/* 9. Primary Action CTA */}
          <Link
            href={href}
            data-testid="opportunity-primary-cta"
            className="inline-flex items-center justify-center gap-1.5 px-4 h-9 rounded-full bg-primary hover:bg-[var(--primary-hover,#0B5ED7)] text-primary-foreground text-xs font-semibold tracking-wide transition-all shadow-xs"
          >
            <span>{ctaLabel}</span>
            <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </article>
    )
  }

  // ---------------------------------------------------------------------------
  // CARD VARIANT (10-Point Bento Card)
  // ---------------------------------------------------------------------------
  return (
    <article
      data-testid={`opportunity-card-${id}`}
      className={cn(
        "group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 h-full",
        "shadow-xs transition-all duration-150 hover:border-border-hover hover:shadow-md",
        className
      )}
    >
      <div className="space-y-3.5">
        {/* Top Header: Logo, Organization, Verified status, and Save button */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            {/* 2. Image / Organization Logo */}
            <div
              data-testid="opportunity-logo"
              className="size-11 rounded-2xl bg-secondary/80 border border-border flex items-center justify-center shrink-0 overflow-hidden font-bold text-xs text-foreground group-hover:border-primary/40 transition-colors"
            >
              {logoUrl ? (
                <img
                  src={logoUrl}
                  alt={`${orgName} logo`}
                  className="size-full object-contain p-1.5"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                    e.currentTarget.parentElement!.innerText = orgName.slice(0, 2).toUpperCase()
                  }}
                />
              ) : (
                <span>{orgName.slice(0, 2).toUpperCase()}</span>
              )}
            </div>

            {/* 4. Organization / Company name & 1. Category Chip */}
            <div className="min-w-0 space-y-0.5">
              <div
                data-testid="opportunity-organization"
                className="text-xs font-semibold text-muted-foreground flex items-center gap-1 truncate group-hover:text-foreground transition-colors"
              >
                <span className="truncate">{orgName}</span>
                {isVerified && (
                  <span title="Verified Partner" aria-label="Verified partner" className="inline-flex text-primary shrink-0">
                    <ShieldCheck className="size-3.5 fill-primary/10 text-primary" />
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {/* 1. Category Chip */}
                <Badge data-testid="opportunity-category-chip" variant="category" size="pill">
                  {categoryLabel}
                </Badge>
                <span className="text-[11px] text-muted-foreground truncate">• {modeLabel}</span>
              </div>
            </div>
          </div>

          {/* 10. Save / Bookmark action */}
          <button
            type="button"
            data-testid="opportunity-save-button"
            onClick={handleSaveClick}
            disabled={isSavingPending}
            aria-pressed={savedLocally}
            aria-label={savedLocally ? "Remove from saved opportunities" : "Save opportunity"}
            className={cn(
              "size-8 rounded-full border border-border flex items-center justify-center transition-all cursor-pointer shrink-0",
              "hover:border-primary/40 hover:bg-secondary active:scale-95 outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              savedLocally
                ? "bg-primary/10 border-primary/30 text-primary"
                : "bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            <Bookmark className={cn("size-3.5 transition-transform", savedLocally && "fill-primary text-primary")} />
          </button>
        </div>

        {/* 3. Title */}
        <div className="space-y-1">
          <Link href={href} className="block group-hover:text-primary transition-colors">
            <h3
              data-testid="opportunity-title"
              className="font-bold text-base text-foreground tracking-tight leading-snug line-clamp-2"
            >
              {title}
            </h3>
          </Link>
        </div>

        {/* 5. Metadata Rail (Compensation, Location, Duration) */}
        <div
          data-testid="opportunity-metadata-rail"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground py-1 border-y border-border/50"
        >
          {compensation && (
            <div className="flex items-center gap-1 font-semibold text-foreground">
              <Coins className="size-3 text-primary shrink-0" />
              <span>{compensation}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <MapPin className="size-3 shrink-0" />
            <span className="truncate">{modeLabel}</span>
          </div>
        </div>

        {/* 8. Statistics / Social proof (Match score or applicants count) */}
        {(matchScore !== null || applicantsCount !== null || whyRecommended) && (
          <div
            data-testid="opportunity-statistics"
            className="p-2.5 rounded-xl bg-primary/5 border border-primary/15 text-xs space-y-1"
          >
            <div className="flex items-center justify-between text-[11px]">
              {matchScore !== null ? (
                <span className="font-bold text-primary flex items-center gap-1">
                  <Sparkles className="size-3 text-primary" />
                  {matchScore}% Match
                </span>
              ) : applicantsCount !== null ? (
                <span className="text-muted-foreground flex items-center gap-1">
                  <Users className="size-3" />
                  {applicantsCount.toLocaleString()} applied
                </span>
              ) : (
                <span className="text-muted-foreground">Recommended</span>
              )}

              {applicantsCount !== null && matchScore !== null && (
                <span className="text-[10px] text-muted-foreground">
                  {applicantsCount.toLocaleString()} applied
                </span>
              )}
            </div>

            {whyRecommended && (
              <p className="text-[11px] text-foreground/80 line-clamp-1">
                <span className="font-medium text-primary">Why: </span>
                {whyRecommended}
              </p>
            )}
          </div>
        )}

        {/* 6. Tags (Skills / Tech Stack as Full Pill Chips) */}
        {skills && skills.length > 0 && (
          <div data-testid="opportunity-tags" className="flex flex-wrap gap-1.5 pt-0.5">
            {skills.slice(0, 3).map((skill) => (
              <Chip key={skill} size="sm" variant="default">
                {skill}
              </Chip>
            ))}
            {skills.length > 3 && (
              <span className="text-[11px] text-muted-foreground self-center px-1 font-medium">
                +{skills.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Footer: 7. Deadline / Status & 9. Primary Action CTA */}
      <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between gap-3">
        {/* 7. Deadline / Status */}
        <div data-testid="opportunity-deadline-status" className="flex items-center gap-1.5 text-xs text-muted-foreground truncate">
          <Clock className={cn("size-3.5 shrink-0", deadline?.urgent ? "text-[var(--error)]" : "text-muted-foreground")} />
          <span className={cn("truncate font-medium", deadline?.urgent && "text-[var(--error)] font-semibold")}>
            {deadline ? deadline.text : "Open"}
          </span>
        </div>

        {/* 9. Primary Action CTA */}
        <Link
          href={href}
          data-testid="opportunity-primary-cta"
          className="inline-flex items-center justify-center gap-1.5 px-4 h-9 rounded-full bg-primary hover:bg-[var(--primary-hover,#0B5ED7)] text-primary-foreground text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer shrink-0"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="size-3.5 group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </article>
  )
}
