"use client"

import React from "react"
import {
  Calendar,
  MapPin,
  Briefcase,
  IndianRupee,
  GraduationCap,
  Clock,
  Sparkles,
  Trophy,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { formatCurrencyAmount, formatDeadlineCountdown } from "./opportunity-meta"

export interface KeyInfoBarProps {
  opportunity: Opportunity
  className?: string
}

function formatDate(dateIso?: string | null): string {
  if (!dateIso) return "Rolling / TBD"
  try {
    const d = new Date(dateIso)
    if (isNaN(d.getTime())) return "Rolling / TBD"
    return d.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  } catch {
    return "Rolling / TBD"
  }
}

export function KeyInfoBar({ opportunity, className = "" }: KeyInfoBarProps) {
  const {
    type,
    mode,
    location,
    city,
    country,
    registration_deadline,
    application_deadline,
    experience,
    experience_requirements,
    salary_min,
    salary_max,
    salary_currency = "INR",
    salary_period,
    stipend_amount,
    stipend_currency = "INR",
    stipend_period,
    prize_pool,
    prize_pool_currency = "INR",
    eligibility,
    education_requirements = [],
    duration,
    employment_type,
  } = opportunity

  // 1. Deadline
  const targetDeadline = registration_deadline || application_deadline
  const { text: deadlineCountdown, isUrgent, isExpired } = formatDeadlineCountdown(targetDeadline)
  const deadlineDateStr = formatDate(targetDeadline)

  // 2. Location & Mode
  const locationLabel = location || (city ? `${city}, ${country || "India"}` : mode === "online" ? "Remote / Online" : "India")

  // 3. Experience
  let expLabel = "Open to All"
  if (experience) {
    expLabel = experience
  } else if (experience_requirements) {
    expLabel = experience_requirements
  } else if (type === "internship") {
    expLabel = "Students & Freshers"
  } else if (type === "job") {
    expLabel = "0-2 Years"
  } else if (type === "hackathon" || type === "competition") {
    expLabel = "All Skill Levels"
  }

  // 4. Compensation
  let compLabel = "Competitive / Perks"
  let compIcon = <IndianRupee className="w-4 h-4 text-primary dark:text-sky-400 shrink-0" />

  if (prize_pool && prize_pool > 0) {
    compLabel = `${formatCurrencyAmount(prize_pool, prize_pool_currency)} Pool`
    compIcon = <Trophy className="w-4 h-4 text-amber-500 shrink-0" />
  } else if (salary_min || salary_max) {
    if (salary_min && salary_max) {
      compLabel = `${formatCurrencyAmount(salary_min, salary_currency)}–${formatCurrencyAmount(salary_max, salary_currency)}${salary_period ? `/${salary_period}` : ""}`
    } else {
      compLabel = `${formatCurrencyAmount(salary_min || salary_max, salary_currency)}${salary_period ? `/${salary_period}` : ""}`
    }
  } else if (stipend_amount && stipend_amount > 0) {
    compLabel = `${formatCurrencyAmount(stipend_amount, stipend_currency)}/${stipend_period || "month"}`
  } else if (type === "scholarship") {
    compLabel = "Grant / Tuition"
    compIcon = <Sparkles className="w-4 h-4 text-primary shrink-0" />
  }

  // 5. Eligibility
  let eligLabel = "Open to all candidates"
  if (eligibility) {
    eligLabel = eligibility.length > 32 ? `${eligibility.slice(0, 32)}...` : eligibility
  } else if (education_requirements.length > 0) {
    eligLabel = education_requirements.slice(0, 2).join(", ")
  } else if (type === "hackathon" || type === "competition") {
    eligLabel = "Students & Developers"
  }

  // 6. Duration
  let durLabel = "Flexible"
  if (duration) {
    durLabel = duration
  } else if (employment_type) {
    durLabel = employment_type
  } else if (type === "internship") {
    durLabel = "3–6 Months"
  } else if (type === "hackathon") {
    durLabel = "48 Hours"
  } else if (type === "competition") {
    durLabel = "2–4 Weeks"
  } else if (type === "job") {
    durLabel = "Full-time"
  }

  return (
    <div
      data-testid="key-info-bar"
      className={`w-full rounded-2xl border border-border/80 bg-card/90 shadow-xs backdrop-blur-md overflow-hidden ${className}`}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-border/70">
        {/* Item 1: Deadline */}
        <div className="p-3.5 sm:p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-muted-foreground tracking-wider">
            <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Deadline</span>
          </div>
          <div className="text-xs sm:text-sm font-bold text-foreground truncate">
            {deadlineDateStr}
          </div>
          <div
            className={`text-[10px] font-mono font-medium truncate ${
              isExpired
                ? "text-rose-500 font-bold"
                : isUrgent
                ? "text-amber-500 font-bold"
                : "text-muted-foreground"
            }`}
          >
            {deadlineCountdown}
          </div>
        </div>

        {/* Item 2: Location */}
        <div className="p-3.5 sm:p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-muted-foreground tracking-wider">
            <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Location</span>
          </div>
          <div className="text-xs sm:text-sm font-bold text-foreground truncate" title={locationLabel}>
            {locationLabel}
          </div>
          <div className="text-[10px] font-mono text-muted-foreground capitalize truncate">
            Mode: {mode}
          </div>
        </div>

        {/* Item 3: Experience */}
        <div className="p-3.5 sm:p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-muted-foreground tracking-wider">
            <Briefcase className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Experience</span>
          </div>
          <div className="text-xs sm:text-sm font-bold text-foreground truncate" title={expLabel}>
            {expLabel}
          </div>
          <div className="text-[10px] font-mono text-muted-foreground truncate">
            Level Required
          </div>
        </div>

        {/* Item 4: Compensation */}
        <div className="p-3.5 sm:p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-muted-foreground tracking-wider">
            {compIcon}
            <span>Compensation</span>
          </div>
          <div className="text-xs sm:text-sm font-bold text-primary dark:text-sky-400 truncate" title={compLabel}>
            {compLabel}
          </div>
          <div className="text-[10px] font-mono text-muted-foreground truncate">
            {prize_pool ? "Rewards & Prizes" : "Stipend / CTC"}
          </div>
        </div>

        {/* Item 5: Eligibility */}
        <div className="p-3.5 sm:p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-muted-foreground tracking-wider">
            <GraduationCap className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Eligibility</span>
          </div>
          <div className="text-xs sm:text-sm font-bold text-foreground truncate" title={eligLabel}>
            {eligLabel}
          </div>
          <div className="text-[10px] font-mono text-muted-foreground truncate">
            Target Batch / Degrees
          </div>
        </div>

        {/* Item 6: Duration */}
        <div className="p-3.5 sm:p-4 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase text-muted-foreground tracking-wider">
            <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>Duration</span>
          </div>
          <div className="text-xs sm:text-sm font-bold text-foreground truncate">
            {durLabel}
          </div>
          <div className="text-[10px] font-mono text-muted-foreground capitalize truncate">
            Commitment
          </div>
        </div>
      </div>
    </div>
  )
}
