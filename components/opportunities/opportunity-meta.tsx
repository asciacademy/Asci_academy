"use client"

import React from "react"
import { Calendar, Clock, MapPin, Award, IndianRupee, Users } from "lucide-react"

export interface OpportunityMetaProps {
  deadline?: string | null
  mode?: string | null
  location?: string | null
  prizePool?: number | null
  prizePoolCurrency?: string | null
  salaryMin?: number | null
  salaryMax?: number | null
  salaryCurrency?: string | null
  salaryPeriod?: string | null
  stipendAmount?: number | null
  stipendCurrency?: string | null
  stipendPeriod?: string | null
  teamSizeMin?: number | null
  teamSizeMax?: number | null
  compact?: boolean
  className?: string
}

/**
 * Format Indian / International currency with standard Indian Numbering (Lakhs/Crores)
 */
export function formatCurrencyAmount(
  amount?: number | null,
  currency: string | null = "INR",
  period?: string | null
): string | null {
  if (amount == null || isNaN(amount)) return null

  const activeCurrency = currency || "INR"

  if (activeCurrency === "INR") {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`
    }
    if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2).replace(/\.00$/, "")} Lakh`
    }
    return `₹${amount.toLocaleString("en-IN")}`
  }

  // International formatting
  const formatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: activeCurrency,
    maximumFractionDigits: 0,
  }).format(amount)

  if (period && period !== "one-time") {
    return `${formatted}/${period}`
  }

  return formatted
}

/**
 * Format deadline with human relative difference (e.g. "4 days left" or "Expired")
 */
export function formatDeadlineCountdown(deadlineIso?: string | null): {
  text: string
  isUrgent: boolean
  isExpired: boolean
} {
  if (!deadlineIso) {
    return { text: "Rolling Application", isUrgent: false, isExpired: false }
  }

  try {
    const deadline = new Date(deadlineIso)
    if (isNaN(deadline.getTime())) {
      return { text: "Rolling Application", isUrgent: false, isExpired: false }
    }

    const now = Date.now()
    const diffMs = deadline.getTime() - now

    if (diffMs <= 0) {
      return { text: "Registration Closed", isUrgent: false, isExpired: true }
    }

    const diffHours = Math.round(diffMs / (1000 * 60 * 60))
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

    if (diffHours < 24) {
      return { text: "Today", isUrgent: true, isExpired: false }
    }

    if (diffHours < 48) {
      return { text: "Tomorrow", isUrgent: true, isExpired: false }
    }

    if (diffDays <= 30) {
      return { text: `${diffDays} days left`, isUrgent: diffDays <= 3, isExpired: false }
    }

    return {
      text: deadline.toLocaleDateString("en-IN", { month: "short", day: "numeric" }),
      isUrgent: false,
      isExpired: false,
    }
  } catch {
    return { text: "Rolling Application", isUrgent: false, isExpired: false }
  }
}

export function OpportunityMeta({
  deadline,
  mode,
  location,
  prizePool,
  prizePoolCurrency = "INR",
  salaryMin,
  salaryMax,
  salaryCurrency = "INR",
  salaryPeriod,
  stipendAmount,
  stipendCurrency = "INR",
  stipendPeriod,
  teamSizeMin,
  teamSizeMax,
  compact = false,
  className = "",
}: OpportunityMetaProps) {
  const { text: deadlineText, isUrgent, isExpired } = formatDeadlineCountdown(deadline)

  // Compute Compensation / Prize String
  let financialTag: string | null = null
  if (prizePool && prizePool > 0) {
    financialTag = `${formatCurrencyAmount(prizePool, prizePoolCurrency)} Prize Pool`
  } else if (salaryMin || salaryMax) {
    if (salaryMin && salaryMax) {
      financialTag = `${formatCurrencyAmount(salaryMin, salaryCurrency)}–${formatCurrencyAmount(salaryMax, salaryCurrency)} ${salaryPeriod ? `/${salaryPeriod}` : ""}`
    } else {
      financialTag = `${formatCurrencyAmount(salaryMin || salaryMax, salaryCurrency)} ${salaryPeriod ? `/${salaryPeriod}` : ""}`
    }
  } else if (stipendAmount && stipendAmount > 0) {
    financialTag = `${formatCurrencyAmount(stipendAmount, stipendCurrency)}/${stipendPeriod || "mo"}`
  }

  // Location display
  const locationText =
    location || (mode === "online" ? "Remote / Online" : "India")

  // Team size display
  let teamText: string | null = null
  if (teamSizeMin && teamSizeMax) {
    teamText = teamSizeMin === teamSizeMax ? `${teamSizeMin} Member` : `${teamSizeMin}–${teamSizeMax} Members`
  }

  return (
    <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground ${className}`}>
      {/* 1. Deadline Pill */}
      <div
        data-testid="meta-deadline"
        className={`inline-flex items-center gap-1.5 font-medium ${
          isExpired
            ? "text-rose-500 dark:text-rose-400"
            : isUrgent
            ? "text-amber-600 dark:text-amber-400"
            : "text-foreground/80"
        }`}
      >
        <Clock className="w-3.5 h-3.5 shrink-0" />
        <span>{deadlineText}</span>
      </div>

      {/* 2. Financial / Reward Pill */}
      {financialTag && (
        <div data-testid="meta-financial" className="inline-flex items-center gap-1.5 text-primary font-semibold">
          <Award className="w-3.5 h-3.5 shrink-0" />
          <span>{financialTag}</span>
        </div>
      )}

      {/* 3. Location / Mode */}
      {!compact && (
        <div data-testid="meta-location" className="inline-flex items-center gap-1.5 text-muted-foreground truncate max-w-[180px]">
          <MapPin className="w-3.5 h-3.5 shrink-0 text-muted-foreground/70" />
          <span className="truncate">{locationText}</span>
        </div>
      )}

      {/* 4. Team Size (if hackathon) */}
      {!compact && teamText && (
        <div data-testid="meta-team" className="inline-flex items-center gap-1.5 text-muted-foreground/80">
          <Users className="w-3.5 h-3.5 shrink-0 text-muted-foreground/70" />
          <span>{teamText}</span>
        </div>
      )}
    </div>
  )
}
