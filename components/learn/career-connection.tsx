"use client"

import React, { useMemo } from "react"
import Link from "next/link"
import {
  Briefcase,
  Sparkles,
  ArrowRight,
  ExternalLink,
  MapPin,
  Clock,
  CheckCircle2,
  Building,
} from "lucide-react"
import { MARKETPLACE_OPPORTUNITIES } from "@/lib/opportunities/marketplace-data"
import { formatCurrencyAmount, formatDeadlineCountdown } from "@/components/opportunities/opportunity-meta"
import { OpportunityBadge } from "@/components/opportunities/opportunity-badge"
import type { Opportunity } from "@/types/opportunities"

export interface CareerConnectionProps {
  courseTitle: string
  skills: string[]
  maxItems?: number
  className?: string
}

export function CareerConnection({
  courseTitle,
  skills,
  maxItems = 3,
  className = "",
}: CareerConnectionProps) {
  // Find opportunities that match any of the course skills
  const matchingOpportunities = useMemo(() => {
    const courseSkillSet = new Set(skills.map((s) => s.toLowerCase()))

    const scored = MARKETPLACE_OPPORTUNITIES.map((opp) => {
      const oppSkills = opp.skills || []
      const matched = oppSkills.filter((s) => courseSkillSet.has(s.toLowerCase()))
      return {
        opportunity: opp as unknown as Opportunity,
        matchedSkills: matched,
        score: matched.length,
      }
    })

    // Sort by number of matched skills descending, then take top N
    const filtered = scored
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, maxItems)

    // Fallback if no direct skill match found
    if (filtered.length === 0) {
      return scored.slice(0, maxItems)
    }

    return filtered
  }, [skills, maxItems])

  return (
    <div
      data-testid="career-connection-section"
      className={`rounded-2xl border border-primary/25 bg-gradient-to-br from-primary/5 via-card to-card p-6 sm:p-8 space-y-6 shadow-xs ${className}`}
    >
      {/* Top Banner: LEARN -> APPLY Loop */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/60">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            <h2 className="text-base sm:text-lg font-bold text-foreground">
              Opportunities that use these skills
            </h2>
          </div>
          <p className="text-xs text-muted-foreground">
            Complete the <strong>LEARN → APPLY</strong> loop. Connect your mastery in{" "}
            <span className="text-primary font-semibold">{courseTitle}</span> to verified industry openings.
          </p>
        </div>

        <Link
          href="/discover"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline shrink-0"
        >
          <span>Explore All Opportunities</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* Grid of Matching Opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {matchingOpportunities.map(({ opportunity, matchedSkills }) => {
          const orgName =
            opportunity.organizer?.name || opportunity.company?.name || "Verified Partner"
          const detailUrl = `/opportunities/${opportunity.slug || opportunity.id}`
          const { text: deadlineText } = formatDeadlineCountdown(
            opportunity.registration_deadline || opportunity.application_deadline
          )

          // Financial badge
          let compString: string | null = null
          if (opportunity.prize_pool && opportunity.prize_pool > 0) {
            compString = `${formatCurrencyAmount(opportunity.prize_pool, opportunity.prize_pool_currency || "INR")} Prize`
          } else if (opportunity.salary_min || opportunity.salary_max) {
            compString = `${formatCurrencyAmount(opportunity.salary_min || opportunity.salary_max, "INR")}/yr`
          } else if (opportunity.stipend_amount && opportunity.stipend_amount > 0) {
            compString = `${formatCurrencyAmount(opportunity.stipend_amount, "INR")}/mo`
          }

          return (
            <div
              key={opportunity.id}
              className="rounded-xl border border-border/80 bg-card p-4 flex flex-col justify-between space-y-3 hover:border-primary/40 hover:bg-secondary/20 transition-all shadow-2xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <OpportunityBadge type={opportunity.type} />
                  {compString && (
                    <span className="text-[11px] font-mono font-bold text-primary dark:text-sky-400">
                      {compString}
                    </span>
                  )}
                </div>

                <div>
                  <div className="text-[11px] font-medium text-muted-foreground flex items-center gap-1">
                    <Building className="w-3 h-3 text-primary shrink-0" />
                    <span className="truncate">{orgName}</span>
                  </div>
                  <Link href={detailUrl} className="hover:text-primary transition-colors">
                    <h3 className="text-xs sm:text-sm font-bold text-foreground line-clamp-2 mt-0.5">
                      {opportunity.title}
                    </h3>
                  </Link>
                </div>

                {/* Matched Skills Tag */}
                <div className="pt-1">
                  <div className="text-[10px] font-mono text-primary dark:text-sky-400 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>
                      Uses: {matchedSkills.length > 0 ? matchedSkills.join(", ") : skills.slice(0, 2).join(", ")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Bottom */}
              <div className="pt-2 border-t border-border/60 flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="text-muted-foreground truncate">{deadlineText}</span>
                <Link
                  href={detailUrl}
                  className="inline-flex items-center gap-1 text-primary hover:underline font-bold shrink-0"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
