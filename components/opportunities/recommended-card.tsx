"use client"

import React, { useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Sparkles, Clock } from "lucide-react"
import type { OpportunityRecommendation } from "@/lib/intelligence/recommendation/types"
import { OpportunityBadge } from "./opportunity-badge"
import { OpportunityRecommendationBadge } from "./recommendation-badge"
import {
  WhySeeingThisModal,
  RecommendationFeedbackMenu,
  PersonalizationControlsModal,
} from "@/components/personalization"
import { buildWhySeeingThisExplanation } from "@/lib/personalization/explanation-builder"
import { OpportunityLogo, cleanOrganizerName } from "./opportunity-logo"
import { formatCurrencyAmount, formatDeadlineCountdown } from "./opportunity-meta"

export interface RecommendedOpportunityCardProps {
  recommendation: OpportunityRecommendation
  className?: string
  onFeedbackGiven?: (reason: string) => void
}

export function RecommendedOpportunityCard({
  recommendation,
  className = "",
  onFeedbackGiven,
}: RecommendedOpportunityCardProps) {
  const { opportunity, matchLabel, explanation, matchDetails } = recommendation
  const [showWhyModal, setShowWhyModal] = useState(false)
  const [showPreferencesModal, setShowPreferencesModal] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  const {
    id,
    title,
    slug,
    type,
    mode,
    organizer,
    company,
    logo_url,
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
    skills = [],
  } = opportunity

  const rawOrganizerName = organizer?.name || company?.name || "Verified Organization"
  const cleanName = cleanOrganizerName(rawOrganizerName)
  const activeLogo = logo_url || organizer?.logo_url || company?.logo_url
  const detailUrl = `/opportunities/${slug || id}`

  const deadlineInfo = formatDeadlineCountdown(registration_deadline)

  // Compute Compensation / Prize String
  let financialTag: string | null = null
  if (prize_pool && prize_pool > 0) {
    financialTag = `${formatCurrencyAmount(prize_pool, prize_pool_currency)} Prize Pool`
  } else if (salary_min || salary_max) {
    if (salary_min && salary_max) {
      financialTag = `${formatCurrencyAmount(salary_min, salary_currency)}–${formatCurrencyAmount(salary_max, salary_currency)} ${salary_period ? `/${salary_period}` : ""}`
    } else {
      financialTag = `${formatCurrencyAmount(salary_min || salary_max, salary_currency)} ${salary_period ? `/${salary_period}` : ""}`
    }
  } else if (stipend_amount && stipend_amount > 0) {
    financialTag = `${formatCurrencyAmount(stipend_amount, stipend_currency)}/${stipend_period || "mo"}`
  }

  const whyDetails = buildWhySeeingThisExplanation({
    id,
    title,
    organization: cleanName,
    roleCategory: matchDetails?.targetRoleMatch?.toLowerCase().includes("ai")
      ? "ai"
      : matchDetails?.targetRoleMatch?.toLowerCase().includes("back")
      ? "backend"
      : "general",
    skills,
    location: location || undefined,
    mode: mode || undefined,
  })

  if (isDismissed) {
    return null
  }

  return (
    <>
      <div
        data-testid={`recommended-opportunity-card-${id}`}
        className={`group relative flex flex-col justify-between rounded-2xl border border-border bg-card hover:border-primary/40 hover:bg-secondary/20 transition-all duration-200 shadow-2xs hover:shadow-xs p-5 h-full ${className}`}
      >
        <div className="flex flex-col flex-1">
          {/* 1. Header: Organization Logo, Name & Clean Badges */}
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
                <div className="text-[11px] text-muted-foreground flex items-center gap-1.5 truncate">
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
              <OpportunityRecommendationBadge
                label={matchLabel}
                explanation={explanation}
                variant="compact"
              />
              <RecommendationFeedbackMenu
                opportunityId={id}
                opportunityTitle={title}
                company={cleanName}
                role={title}
                onFeedbackGiven={(reason) => {
                  setIsDismissed(true)
                  if (onFeedbackGiven) onFeedbackGiven(reason)
                }}
              />
            </div>
          </div>

          {/* 2. Transparent Match Reason Box with "Why?" */}
          {explanation && (
            <div
              data-testid="recommendation-explanation-box"
              className="mb-3 px-3 py-2 rounded-xl bg-secondary/50 border border-border/60 text-xs text-muted-foreground flex items-center justify-between gap-2"
            >
              <div className="flex items-center gap-1.5 min-w-0 truncate">
                <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                <span className="truncate">{explanation}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowWhyModal(true)}
                title="Why am I seeing this recommendation?"
                className="text-[11px] font-mono font-medium text-primary hover:underline shrink-0 cursor-pointer"
              >
                Why?
              </button>
            </div>
          )}

          {/* 3. Title */}
          <Link href={detailUrl} className="block group-hover:text-primary transition-colors mb-1.5">
            <h3 className="font-semibold text-base text-foreground tracking-tight leading-snug line-clamp-1">
              {title}
            </h3>
          </Link>

          {/* 4. Compensation / Reward */}
          {financialTag && (
            <div data-testid="meta-financial" className="text-xs font-mono font-bold text-primary mb-2.5">
              {financialTag}
            </div>
          )}

          {/* 5. Key Skills Tags with Match & Gap Indicators */}
          {skills && skills.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 mb-3">
              {skills.slice(0, 3).map((skill, idx) => {
                const isMatched = matchDetails?.matchedSkills?.some(
                  (ms) => ms.toLowerCase() === skill.toLowerCase()
                )
                const isMissing = matchDetails?.missingSkills?.some(
                  (ms) => ms.toLowerCase() === skill.toLowerCase()
                )
                return (
                  <span
                    key={idx}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-medium border transition-colors ${
                      isMatched
                        ? "bg-primary/10 text-primary border-primary/20"
                        : isMissing
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20"
                        : "bg-secondary/60 text-muted-foreground border-border/50"
                    }`}
                  >
                    {skill}
                    {isMatched && " ✓"}
                    {isMissing && " (gap)"}
                  </span>
                )
              })}
              {skills.length > 3 && (
                <span className="text-[10px] text-muted-foreground self-center">
                  +{skills.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* 6. Footer: Deadline & Clean CTA (No visual trust clutter) */}
        <div className="mt-auto pt-3 border-t border-border/60 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground">
            <Clock className="w-3.5 h-3.5 text-muted-foreground/70 shrink-0" />
            <span>{deadlineInfo.text}</span>
          </div>

          <Link
            href={detailUrl}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold tracking-wide transition-all shadow-xs"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* "Why am I seeing this?" Transparent Modal */}
      <WhySeeingThisModal
        isOpen={showWhyModal}
        onClose={() => setShowWhyModal(false)}
        onOpenPreferences={() => {
          setShowWhyModal(false)
          setShowPreferencesModal(true)
        }}
        details={whyDetails}
        opportunityTitle={title}
      />

      {/* "Update my preferences" Modal */}
      <PersonalizationControlsModal
        isOpen={showPreferencesModal}
        onClose={() => setShowPreferencesModal(false)}
      />
    </>
  )
}
