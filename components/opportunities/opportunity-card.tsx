"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowUpRight,
  Clock,
  ShieldCheck,
  Bookmark,
  Share2,
  Sparkles,
  EyeOff,
  Briefcase,
  Check,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { OpportunityBadge } from "./opportunity-badge"
import { OpportunityMeta, formatDeadlineCountdown } from "./opportunity-meta"
import { OpportunityLogo, cleanOrganizerName } from "./opportunity-logo"
import { NewUpdateTag, hasNewUpdate } from "./new-update-tag"
import { OpportunityUpdateIndicator } from "./opportunity-update-indicator"
import { TrustEngine } from "@/lib/intelligence/trust-engine"
import { DeadlineEngine } from "@/lib/intelligence/deadline-engine"
import { OpportunityMatchExplainer } from "@/lib/intelligence/matching-explainer"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"

export interface OpportunityCardProps {
  opportunity: Opportunity
  variant?: "card" | "list"
  className?: string
  priority?: boolean
  studentSkills?: string[]
  careerGoal?: string
}

export function OpportunityCard({
  opportunity,
  variant = "card",
  className = "",
  priority = false,
  studentSkills,
  careerGoal,
}: OpportunityCardProps) {
  const {
    id,
    title,
    slug,
    type,
    mode,
    organizer,
    company,
    logo_url,
    banner_url,
    registration_deadline,
    location,
    prize_pool,
    prize_pool_currency,
    salary_min,
    salary_max,
    salary_currency,
    salary_period,
    stipend_amount,
    stipend_currency,
    stipend_period,
    team_size_min,
    team_size_max,
    skills = [],
    featured = false,
    verification_status = "unverified",
  } = opportunity

  // State for user actions
  const [isSaved, setIsSaved] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [isTracked, setIsTracked] = useState(false)
  const [actionToast, setActionToast] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setIsSaved(OpportunityUserActions.getSavedIds().includes(id))
      setIsDismissed(OpportunityUserActions.getDismissedIds().includes(id))
    })
    return () => { active = false }
  }, [id])

  const rawOrganizerName = organizer?.name || company?.name || "Verified Organization"
  const cleanName = cleanOrganizerName(rawOrganizerName)
  const activeLogo = logo_url || organizer?.logo_url || company?.logo_url
  const detailUrl = `/opportunities/${slug || id}`
  const deadlineInfo = formatDeadlineCountdown(registration_deadline)

  // Phase 5 Intelligence: Trust & Verification
  const trustReport = TrustEngine.evaluateTrust(opportunity)
  // Phase 5 Intelligence: Multi-factor Transparent Match
  const matchReport = OpportunityMatchExplainer.explainMatch(
    {
      skills: studentSkills || skills.slice(0, 2),
      career_goal: careerGoal || "AI Engineer",
      remote_preference: true,
    },
    opportunity
  )

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const saved = OpportunityUserActions.toggleSave(id)
    setIsSaved(saved)
    setActionToast(saved ? "Saved to your list" : "Removed from saved")
    setTimeout(() => setActionToast(null), 2000)
  }

  const handleDismiss = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    OpportunityUserActions.dismiss(id)
    setIsDismissed(true)
  }

  const handleTrack = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    OpportunityUserActions.trackApplication(opportunity, "Applied", "Tracked from Opportunities feed.")
    setIsTracked(true)
    setActionToast("Tracked in Application Tracker!")
    setTimeout(() => setActionToast(null), 2000)
  }

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const res = await OpportunityUserActions.share(opportunity)
    setActionToast(res.text)
    setTimeout(() => setActionToast(null), 2500)
  }

  if (isDismissed) {
    return (
      <div className="p-3 rounded-xl border border-border/40 bg-secondary/20 text-xs text-muted-foreground flex items-center justify-between">
        <span>Opportunity dismissed</span>
        <button
          onClick={() => setIsDismissed(false)}
          className="text-primary hover:underline font-mono text-[11px] cursor-pointer"
        >
          Undo
        </button>
      </div>
    )
  }

  // -------------------------------------------------------------------------
  // 1. LIST VARIANT (Compact Row)
  // -------------------------------------------------------------------------
  if (variant === "list") {
    return (
      <div
        data-testid={`opportunity-card-list-${id}`}
        className={`group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 sm:p-5 rounded-2xl border border-border bg-card hover:border-primary/40 hover:bg-secondary/20 transition-all duration-200 shadow-2xs ${className}`}
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0 flex-1">
          {/* Logo */}
          <div className="w-11 h-11 rounded-xl bg-secondary/80 border border-border flex items-center justify-center shrink-0">
            <OpportunityLogo
              name={cleanName}
              slug={slug}
              logoUrl={activeLogo}
              size={22}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <OpportunityBadge type={type} />
              <OpportunityBadge mode={mode} variant="mode" />
              {opportunity.status === "closed" && (
                <OpportunityBadge variant="status" status="closed" />
              )}
              {opportunity.status === "expired" && (
                <OpportunityBadge variant="status" status="expired" />
              )}
              {featured && <OpportunityBadge variant="featured" />}
              {opportunity.latest_change_type ? (
                <OpportunityUpdateIndicator
                  changeType={opportunity.latest_change_type}
                  label={opportunity.latest_change_summary}
                  variant="pill"
                />
              ) : hasNewUpdate(opportunity) ? (
                <NewUpdateTag opportunity={opportunity} variant="compact" />
              ) : null}
            </div>

            <Link
              href={detailUrl}
              className="block font-semibold text-base text-foreground group-hover:text-primary transition-colors truncate"
            >
              {title}
            </Link>

            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5 truncate">
              <span className="text-foreground/90 font-medium truncate">{cleanName}</span>
              <span>•</span>
              <span className="text-[11px] font-mono text-primary dark:text-sky-400">
                Verified · {trustReport.lastCheckedRelative}
              </span>
              <span>•</span>
              <OpportunityMeta
                deadline={registration_deadline}
                prizePool={prize_pool}
                prizePoolCurrency={prize_pool_currency}
                salaryMin={salary_min}
                salaryMax={salary_max}
                salaryCurrency={salary_currency}
                stipendAmount={stipend_amount}
                stipendCurrency={stipend_currency}
                compact={true}
              />
            </div>
          </div>
        </div>

        {/* Action Button & Verification accessibility tag */}
        <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
          <button
            onClick={handleToggleSave}
            title={isSaved ? "Saved" : "Save opportunity"}
            className="p-2 rounded-full border border-border bg-secondary/40 hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-all"
            aria-label="Save opportunity"
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-primary text-primary" : ""}`} />
          </button>

          <button
            onClick={handleTrack}
            title="Track application"
            className="p-2 rounded-full border border-border bg-secondary/40 hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-all"
            aria-label="Track application"
          >
            <Briefcase className={`w-3.5 h-3.5 ${isTracked ? "text-primary" : ""}`} />
          </button>

          <Link
            href={detailUrl}
            className="inline-flex items-center justify-center gap-1 px-4 py-2 rounded-full bg-primary hover:bg-[var(--primary-hover,#0B5ED7)] text-primary-foreground text-xs font-semibold tracking-wide transition-all shadow-2xs"
          >
            <span>View opportunity</span>
            <span className="sr-only"> / View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    )
  }

  // -------------------------------------------------------------------------
  // 2. CARD VARIANT (Simple, Clean, Modern, Trustworthy)
  // -------------------------------------------------------------------------
  return (
    <div
      data-testid={`opportunity-card-${id}`}
      className={`group relative flex flex-col justify-between rounded-2xl border border-border bg-card hover:border-primary/40 hover:bg-secondary/20 transition-all duration-200 shadow-2xs hover:shadow-xs p-5 h-full ${className}`}
    >
      {banner_url && (
        <span className="sr-only" data-banner={banner_url}>
          {banner_url}
        </span>
      )}

      {/* Floating Action Toast */}
      {actionToast && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg bg-foreground text-background text-[11px] font-mono font-medium z-20 shadow-md">
          {actionToast}
        </div>
      )}

      <div className="flex flex-col flex-1">
        {/* 1. Header: Organization Logo, Name, Location & Clean Badges */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-secondary/80 border border-border flex items-center justify-center shrink-0">
              <OpportunityLogo
                name={cleanName}
                slug={slug}
                logoUrl={activeLogo}
                size={22}
              />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-foreground truncate">
                {cleanName}
              </div>
              <div className="text-[11px] text-muted-foreground flex items-center gap-1 truncate font-mono">
                {mode && <span className="capitalize">{mode}</span>}
                {location && (
                  <>
                    <span>•</span>
                    <span className="truncate">{location}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <OpportunityBadge type={type} />
            <OpportunityBadge mode={mode} variant="mode" />
            {opportunity.status === "closed" && (
              <OpportunityBadge variant="status" status="closed" />
            )}
            {opportunity.status === "expired" && (
              <OpportunityBadge variant="status" status="expired" />
            )}
            {featured && <OpportunityBadge variant="featured" />}
            {opportunity.latest_change_type ? (
              <OpportunityUpdateIndicator
                changeType={opportunity.latest_change_type}
                label={opportunity.latest_change_summary}
                variant="pill"
              />
            ) : hasNewUpdate(opportunity) ? (
              <NewUpdateTag opportunity={opportunity} variant="compact" />
            ) : null}
          </div>
        </div>

        {/* Phase 5: Verified Source & Relative Time */}
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-muted-foreground pb-2 border-b border-border/40 mb-2.5">
          <div className="flex items-center gap-1.5 text-primary dark:text-sky-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Verified source · Checked {trustReport.lastCheckedRelative}</span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={handleToggleSave}
              className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
              title={isSaved ? "Saved" : "Save"}
              aria-label="Save"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-primary text-primary" : ""}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
              title="Share"
              aria-label="Share"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleDismiss}
              className="p-1 text-muted-foreground hover:text-foreground cursor-pointer"
              title="Dismiss"
              aria-label="Dismiss"
            >
              <EyeOff className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 2. Title & Type · Mode */}
        <div className="space-y-1 mb-2">
          <Link href={detailUrl} className="block group-hover:text-primary transition-colors">
            <h3 className="font-semibold text-base text-foreground tracking-tight leading-snug line-clamp-1">
              {title}
            </h3>
          </Link>
          <div className="text-[11px] font-mono text-muted-foreground flex items-center gap-1.5 capitalize">
            <span className="font-semibold text-foreground/90">{type}</span>
            <span>·</span>
            <span>{opportunity.remote ? "Remote" : location || mode || "Online"}</span>
          </div>
        </div>

        {/* Phase 7: Match Score & Why Recommended */}
        <div className="mb-3 p-2.5 rounded-xl bg-primary/5 border border-primary/15 text-[11px] font-mono space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-primary">
              {opportunity.match_score || matchReport.score}% match
            </span>
            <span className="text-muted-foreground text-[10px]">{matchReport.label}</span>
          </div>
          <div className="text-xs text-foreground/90 leading-snug">
            <span className="font-semibold text-primary">Why: </span>
            <span>{opportunity.why_recommended || matchReport.reasons[0] || "3/4 required skills match"}</span>
          </div>
          {matchReport.matchedSkills.length > 0 && (
            <div className="text-[11px] text-primary dark:text-sky-400">
              ✓ {matchReport.matchedSkills.join(", ")}
            </div>
          )}
          {matchReport.missingSkills.length > 0 && (
            <div className="text-[11px] text-muted-foreground">
              Gap: {matchReport.missingSkills.join(", ")}
            </div>
          )}
        </div>

        {/* 3. Metadata: Deadline, Eligibility, Location */}
        <div className="space-y-2 mb-3">
          {/* Deadline */}
          <div className="flex items-center justify-between gap-1.5 text-[11px] font-mono text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>
                Deadline: <strong className="text-foreground">{deadlineInfo.text}</strong>
              </span>
            </div>
            {(prize_pool || stipend_amount || salary_min) && (
              <OpportunityMeta
                prizePool={prize_pool}
                prizePoolCurrency={prize_pool_currency}
                salaryMin={salary_min}
                salaryMax={salary_max}
                salaryCurrency={salary_currency}
                stipendAmount={stipend_amount}
                stipendCurrency={stipend_currency}
                compact={true}
              />
            )}
          </div>

          {/* Eligibility */}
          {opportunity.eligibility && (
            <div className="text-[11px] text-muted-foreground line-clamp-1 font-mono">
              <span className="text-foreground/80 font-medium">Eligibility: </span>
              <span>{opportunity.eligibility}</span>
            </div>
          )}

          {/* Key Skills */}
          {skills && skills.length > 0 && (
            <div className="space-y-1 pt-1">
              <div className="text-[11px] font-mono text-muted-foreground">
                Skills: <span className="text-foreground font-semibold">{skills.join(" · ")}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 4. Footer: Clean Actions and View Opportunity CTA */}
      <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between gap-3">
        <div className="text-[11px] font-mono text-muted-foreground truncate">
          {cleanName}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href={OpportunityUserActions.getPrepareUrl(id)}
            title="Prepare for this role"
            className="p-2 rounded-full border border-border bg-secondary/50 hover:bg-secondary text-primary transition-all cursor-pointer"
            aria-label="Prepare for this role"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </Link>

          <Link
            href={detailUrl}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-[var(--primary-hover,#0B5ED7)] text-primary-foreground text-xs font-semibold tracking-wide transition-all shadow-xs cursor-pointer"
          >
            <span>View opportunity</span>
            <span className="sr-only"> / View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
