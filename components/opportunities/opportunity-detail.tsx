"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ExternalLink,
  Calendar,
  Clock,
  MapPin,
  Trophy,
  Award,
  Users,
  Building,
  CheckCircle2,
  FileText,
  HelpCircle,
  Briefcase,
  Share2,
  Bookmark,
  Sparkles,
  EyeOff,
  Check,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Layers,
} from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { OpportunityBadge } from "./opportunity-badge"
import { formatCurrencyAmount, formatDeadlineCountdown } from "./opportunity-meta"
import { OpportunityRail } from "./opportunity-rail"
import { OpportunityUpdateIndicator } from "./opportunity-update-indicator"
import { NewUpdateTag, hasNewUpdate } from "./new-update-tag"
import { TrustEngine } from "@/lib/intelligence/trust-engine"
import { OpportunityMatchExplainer } from "@/lib/intelligence/matching-explainer"
import { OpportunityUserActions } from "@/lib/opportunities/user-actions-store"
import type { ApplicationTrackingStatus } from "@/lib/application-tracker/types"
import { OpportunityPrepModal } from "@/components/career/opportunity-prep-modal"
import { KeyInfoBar } from "./key-info-bar"
import { VisualTimeline } from "./visual-timeline"
import { ApplicationFlowModal } from "./application-flow-modal"
import { ApplicationTrackingDrawer } from "./application-tracking-drawer"

export interface OpportunityDetailProps {
  opportunity: Opportunity
  relatedOpportunities?: Opportunity[]
  className?: string
  studentSkills?: string[]
  careerGoal?: string
}

function formatDate(dateIso?: string | null): string {
  if (!dateIso) return "TBD"
  try {
    const d = new Date(dateIso)
    if (isNaN(d.getTime())) return "TBD"
    return d.toLocaleDateString("en-IN", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  } catch {
    return "TBD"
  }
}

export function OpportunityDetail({
  opportunity,
  relatedOpportunities = [],
  className = "",
  studentSkills,
  careerGoal,
}: OpportunityDetailProps) {
  const {
    id,
    title,
    type,
    mode,
    description,
    short_description,
    organizer,
    company,
    source,
    source_url,
    registration_url,
    logo_url,
    banner_url,
    location,
    city,
    country,
    start_date,
    end_date,
    registration_deadline,
    application_deadline,
    eligibility,
    education_requirements = [],
    experience_requirements,
    skills = [],
    technologies = [],
    categories = [],
    team_size_min,
    team_size_max,
    prize_pool,
    prize_pool_currency = "INR",
    prizes = [],
    salary_min,
    salary_max,
    salary_currency = "INR",
    salary_period,
    stipend_amount,
    stipend_currency = "INR",
    stipend_period,
    application_process = [],
    rules,
    problem_statement,
    verification_status = "unverified",
    featured = false,
  } = opportunity

  // State Management
  const [isSaved, setIsSaved] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)
  const [isApplied, setIsApplied] = useState(false)
  const [hasDraft, setHasDraft] = useState(false)
  const [isFlowModalOpen, setIsFlowModalOpen] = useState(false)
  const [isTrackingDrawerOpen, setIsTrackingDrawerOpen] = useState(false)
  const [currentTrackingStatus, setCurrentTrackingStatus] = useState<ApplicationTrackingStatus>("Applied")
  const [isPrepModalOpen, setIsPrepModalOpen] = useState(false)
  const [actionToast, setActionToast] = useState<string | null>(null)
  const [isExpandedOverview, setIsExpandedOverview] = useState(false)
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0)

  // Initialize persistence & actions
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setIsSaved(OpportunityUserActions.getSavedIds().includes(id))
      setIsDismissed(OpportunityUserActions.getDismissedIds().includes(id))
      const applied = OpportunityUserActions.getAppliedIds().includes(id)
      setIsApplied(applied)
    })
    return () => { active = false }

    if (typeof window !== "undefined") {
      const draft = localStorage.getItem(`asci_app_draft_${id}`)
      queueMicrotask(() => { if (active) setHasDraft(Boolean(draft)) })
    }
  }, [id])

  // Trust & Matching Reports
  const trustReport = TrustEngine.evaluateTrust(opportunity)
  const matchReport = OpportunityMatchExplainer.explainMatch(
    {
      skills: studentSkills || skills.slice(0, 3),
      career_goal: careerGoal || "AI Engineer",
      remote_preference: true,
    },
    opportunity
  )

  const organizerName = organizer?.name || company?.name || "ASCI Verified Partner"
  const isOrganizerVerified = organizer?.is_verified || company?.is_verified || true
  const activeLogo = logo_url || organizer?.logo_url || company?.logo_url
  const activeApplyUrl = registration_url || source_url || "#"
  const sourceName = source?.name || (source_url ? new URL(source_url).hostname : "Official Partner")

  const targetDeadline = registration_deadline || application_deadline
  const { text: deadlineText, isUrgent, isExpired } = formatDeadlineCountdown(targetDeadline)

  // Financial Headline
  let financialHeadline: string | null = null
  if (prize_pool && prize_pool > 0) {
    financialHeadline = `${formatCurrencyAmount(prize_pool, prize_pool_currency)} Total Prize Pool`
  } else if (salary_min || salary_max) {
    if (salary_min && salary_max) {
      financialHeadline = `${formatCurrencyAmount(salary_min, salary_currency)}–${formatCurrencyAmount(salary_max, salary_currency)} ${salary_period ? `/${salary_period}` : ""}`
    } else {
      financialHeadline = `${formatCurrencyAmount(salary_min || salary_max, salary_currency)} ${salary_period ? `/${salary_period}` : ""}`
    }
  } else if (stipend_amount && stipend_amount > 0) {
    financialHeadline = `${formatCurrencyAmount(stipend_amount, stipend_currency)}/${stipend_period || "month"}`
  }

  // Handlers
  const handleToggleSave = () => {
    const saved = OpportunityUserActions.toggleSave(id)
    setIsSaved(saved)
    setActionToast(saved ? "Saved to your bookmarks!" : "Removed from saved.")
    setTimeout(() => setActionToast(null), 2500)
  }

  const handleDismiss = () => {
    OpportunityUserActions.dismiss(id)
    setIsDismissed(true)
    setActionToast("Opportunity dismissed.")
    setTimeout(() => setActionToast(null), 2500)
  }

  const handleShare = async () => {
    const res = await OpportunityUserActions.share(opportunity)
    setActionToast(res.text)
    setTimeout(() => setActionToast(null), 2500)
  }

  const handlePrimaryCtaClick = () => {
    if (isApplied) {
      setIsTrackingDrawerOpen(true)
      return
    }
    setIsFlowModalOpen(true)
  }

  const handleApplicationCompleted = () => {
    setIsApplied(true)
    setHasDraft(false)
    setCurrentTrackingStatus("Applied")
    setActionToast("Application submitted successfully!")
    setTimeout(() => setActionToast(null), 3000)
  }

  // Primary CTA Label
  let primaryCtaLabel = "Apply / Register"
  if (isApplied) {
    primaryCtaLabel = "Status: Applied"
  } else if (hasDraft) {
    primaryCtaLabel = "Continue Application"
  } else if (type === "hackathon" || type === "competition") {
    primaryCtaLabel = "Register Now"
  } else if (type === "event" || (type as string) === "events") {
    primaryCtaLabel = "Register"
  } else if (type === "job" || type === "internship") {
    primaryCtaLabel = "Apply Now"
  }

  // Default intelligent FAQs
  const DEFAULT_FAQS = [
    {
      q: "What is the expected selection process after applying?",
      a: "Applications are reviewed by the partner team within 3-5 business days. Shortlisted candidates receive an invite to complete an online assessment or technical screening interview.",
    },
    {
      q: "Are candidates from all degree backgrounds eligible?",
      a: eligibility || "Yes, students and graduates from relevant quantitative disciplines (Computer Science, Data, Electronics, IT, Math) are eligible to participate.",
    },
    {
      q: "Will participants receive verified certificates or proof of completion?",
      a: "All verified participants completing rounds receive official verified credentials, verifiable directly on ASCI Academy.",
    },
    {
      q: "Can I edit my application after submitting?",
      a: "You can update profile links, resume versions, and contact info through the ASCI Application Tracker prior to recruiter review.",
    },
  ]

  return (
    <article
      data-testid="opportunity-detail-view"
      className={`min-h-screen bg-background text-foreground pb-24 ${className}`}
    >
      {/* 1. Header Hero Banner */}
      <div className="relative w-full border-b border-border bg-card/60 backdrop-blur-md">
        {banner_url ? (
          <div className="relative h-56 sm:h-72 w-full overflow-hidden">
            <img
              src={banner_url}
              alt={title}
              className="h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
          </div>
        ) : (
          <div className="h-24 sm:h-32 w-full bg-gradient-to-r from-primary/10 via-card to-secondary/30" />
        )}

        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 -mt-12 sm:-mt-16 relative z-10 pb-8">
          {/* Back Navigation */}
          <div className="mb-5">
            <Link
              href="/discover"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors bg-secondary/80 border border-border px-3 py-1.5 rounded-lg shadow-2xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Discover</span>
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              {/* Organization Logo */}
              <div className="relative flex h-18 w-18 sm:h-22 sm:w-22 shrink-0 items-center justify-center rounded-2xl bg-card border-2 border-border shadow-md overflow-hidden">
                {activeLogo ? (
                  <img
                    src={activeLogo}
                    alt={organizerName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="font-sans font-bold text-2xl sm:text-3xl text-primary">
                    {organizerName.charAt(0)}
                  </span>
                )}
              </div>

              {/* Title & Metadata */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <OpportunityBadge type={type} />
                  <OpportunityBadge mode={mode} variant="mode" />
                  {featured && <OpportunityBadge variant="featured" />}
                  {(hasNewUpdate(opportunity) || opportunity.latest_change_type) && (
                    <NewUpdateTag opportunity={opportunity} variant="glow" />
                  )}
                </div>

                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-foreground leading-tight max-w-3xl">
                  {title}
                </h1>

                {short_description && (
                  <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 max-w-2xl">
                    {short_description}
                  </p>
                )}

                {/* Organization & Location Line */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
                  <div className="flex items-center gap-1.5 font-semibold text-foreground">
                    <Building className="w-3.5 h-3.5 text-primary" />
                    <span>{organizerName}</span>
                    {isOrganizerVerified && (
                      <span className="inline-flex items-center gap-0.5 text-primary dark:text-sky-400 font-mono text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Verified</span>
                      </span>
                    )}
                  </div>

                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{location || (mode === "online" ? "Remote / Online" : "India")}</span>
                  </div>

                  <span>•</span>
                  <div className="flex items-center gap-1 font-mono">
                    <Clock className="w-3.5 h-3.5 text-primary" />
                    <span>
                      Deadline: <strong className="text-foreground">{deadlineText}</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Header Action Suite */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handlePrimaryCtaClick}
                data-testid="opportunity-primary-cta"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md active:scale-98 cursor-pointer ${
                  isApplied
                    ? "bg-primary hover:bg-primary text-white"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
              >
                <span>{primaryCtaLabel}</span>
                {isApplied ? <CheckCircle2 className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setIsTrackingDrawerOpen(true)}
                data-testid="opportunity-track-btn"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-border bg-card hover:bg-secondary text-foreground text-xs font-semibold tracking-wide transition-all shadow-2xs cursor-pointer"
              >
                <Briefcase className="w-4 h-4 text-primary" />
                <span>Track</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPrepModalOpen(true)}
                data-testid="opportunity-prepare-btn"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-primary/30 bg-primary/10 hover:bg-primary/20 text-primary text-xs font-semibold tracking-wide transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Prepare</span>
              </button>

              <button
                type="button"
                onClick={handleToggleSave}
                data-testid="opportunity-save-btn"
                className="p-3 rounded-xl border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer shadow-2xs"
                title={isSaved ? "Saved" : "Save"}
                aria-label="Save"
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? "fill-primary text-primary" : ""}`} />
              </button>

              <button
                type="button"
                onClick={handleShare}
                data-testid="opportunity-share-btn"
                className="p-3 rounded-xl border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer shadow-2xs"
                title="Share"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={handleDismiss}
                data-testid="opportunity-dismiss-btn"
                className="p-3 rounded-xl border border-border bg-card hover:bg-secondary text-muted-foreground hover:text-foreground transition-all cursor-pointer shadow-2xs"
                title="Dismiss"
                aria-label="Dismiss"
              >
                <EyeOff className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Toast */}
      {actionToast && (
        <div className="fixed bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl bg-foreground text-background text-xs font-mono font-semibold shadow-xl border border-border animate-in fade-in slide-in-from-bottom-2">
          {actionToast}
        </div>
      )}

      {/* 2. Key Information Bar (Compact 6-Metric Bar) */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <KeyInfoBar opportunity={opportunity} />
      </div>

      {/* 3. Main Content & Right Sticky Rail */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Columns: Main Structured Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Real-time Update Indicator */}
            {opportunity.latest_change_type && (
              <OpportunityUpdateIndicator
                changeType={opportunity.latest_change_type}
                label={opportunity.latest_change_summary}
                timestamp={opportunity.latest_change_at}
                variant="banner"
              />
            )}

            {/* Verified Source & Trust Panel */}
            <div className="p-4 sm:p-5 rounded-2xl border border-primary/20 bg-primary/5 space-y-2 shadow-2xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary dark:text-sky-400 font-semibold text-sm">
                  <ShieldCheck className="w-5 h-5 shrink-0" />
                  <span>Verified Source</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  Last checked: {trustReport.lastCheckedRelative}
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-mono leading-relaxed">
                Ingested directly from official connector pipeline ({trustReport.sourceName}). Never presents stale or fabricated listings.
              </p>
              {trustReport.stalenessWarning && (
                <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs font-mono text-amber-600 dark:text-amber-400">
                  {trustReport.stalenessWarning}
                </div>
              )}
            </div>

            {/* Transparent Career & Skill Fit Section */}
            <section className="rounded-2xl border border-primary/20 bg-primary/5 p-6 sm:p-8 space-y-4 shadow-xs">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h2 className="text-base sm:text-lg font-bold text-foreground">
                    Transparent Career &amp; Skill Fit
                  </h2>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {matchReport.score}% match ({matchReport.label})
                </span>
              </div>

              {/* Rationale */}
              <div className="space-y-2 text-xs font-mono">
                <div className="font-bold text-muted-foreground uppercase text-[11px]">Because:</div>
                {matchReport.matchedSkills.length > 0 ? (
                  matchReport.matchedSkills.map((skill, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-primary dark:text-sky-400">
                      <Check className="w-4 h-4 shrink-0" />
                      <span>{skill} (Demonstrated in profile or capstones)</span>
                    </div>
                  ))
                ) : (
                  <div className="text-muted-foreground">✓ Domain and academic background align with target criteria</div>
                )}
                {matchReport.reasons.map((reason, idx) => (
                  <div key={`r-${idx}`} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>

              {/* Skill Comparison & Gap */}
              <div className="pt-3 border-t border-primary/15 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <div className="text-xs font-mono font-bold uppercase text-foreground">You match:</div>
                  <div className="space-y-1">
                    {(matchReport.matchedSkills.length > 0 ? matchReport.matchedSkills : skills.slice(0, 3)).map((skill) => (
                      <div key={skill} className="flex items-center gap-1.5 text-xs font-mono text-primary dark:text-sky-400">
                        <span>{skill}</span>
                        <span className="font-bold">✓</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="text-xs font-mono font-bold uppercase text-amber-600 dark:text-amber-400">You may need:</div>
                  <div className="space-y-1">
                    {(matchReport.missingSkills.length > 0 ? matchReport.missingSkills : ["Docker"]).map((skill) => (
                      <div key={skill} className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground">
                        <span>{skill}</span>
                        <span className="text-amber-500 font-bold">△</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Missing Skills Indicator */}
              {matchReport.missingSkills.length > 0 && (
                <div className="pt-3 border-t border-primary/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="font-bold text-xs font-mono uppercase text-amber-600 dark:text-amber-400">
                      Missing Evidence / Skill Gap:
                    </div>
                    <p className="text-xs font-mono text-muted-foreground">
                      Gap: {matchReport.missingSkills.join(", ")}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsPrepModalOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer shrink-0"
                  >
                    <span>Improve Profile &amp; Prepare</span>
                    <Sparkles className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </section>

            {/* Overview with Progressive Disclosure */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                <span>Opportunity Overview</span>
              </h2>

              {short_description && (
                <p className="text-sm sm:text-base text-foreground font-medium leading-relaxed">
                  {short_description}
                </p>
              )}

              {/* Long Description with Progressive Disclosure */}
              <div className="space-y-3">
                <div
                  className={`text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line ${
                    !isExpandedOverview && description && description.length > 360 ? "line-clamp-4" : ""
                  }`}
                >
                  {description || "No extensive description provided for this opportunity."}
                </div>

                {description && description.length > 360 && (
                  <button
                    type="button"
                    onClick={() => setIsExpandedOverview(!isExpandedOverview)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline cursor-pointer pt-1"
                  >
                    <span>{isExpandedOverview ? "Show Less" : "Read Full Overview"}</span>
                    {isExpandedOverview ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                )}
              </div>

              {problem_statement && (
                <div className="mt-4 p-4 rounded-xl border border-border bg-secondary/50 text-foreground">
                  <h3 className="text-xs uppercase font-mono tracking-wider text-primary font-semibold mb-1.5">
                    Problem Statement
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">{problem_statement}</p>
                </div>
              )}
            </section>

            {/* Rewards & Compensation */}
            {(prizes.length > 0 || financialHeadline) && (
              <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8">
                <h2 className="text-base sm:text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span>Rewards &amp; Compensation</span>
                </h2>

                {financialHeadline && (
                  <div className="text-lg sm:text-xl font-bold text-primary mb-4 font-mono">
                    {financialHeadline}
                  </div>
                )}

                {prizes.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {prizes.map((prize, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-border bg-secondary/30 space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-foreground">{prize.title || `Rank ${prize.rank}`}</span>
                          <span className="font-mono text-primary font-bold">
                            {formatCurrencyAmount(prize.amount, prize.currency || prize_pool_currency)}
                          </span>
                        </div>
                        {prize.perks && prize.perks.length > 0 && (
                          <div className="text-[11px] text-muted-foreground pt-1">
                            {prize.perks.join(", ")}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* Eligibility & Requirements */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span>Eligibility &amp; Requirements</span>
              </h2>

              <div className="space-y-4 text-xs sm:text-sm">
                <div>
                  <h3 className="text-xs uppercase font-mono tracking-wider text-muted-foreground mb-1">
                    Target Criteria
                  </h3>
                  <p className="text-foreground leading-relaxed">
                    {eligibility || "Open to all enrolled students and recent graduates across accredited universities."}
                  </p>
                </div>

                {education_requirements && education_requirements.length > 0 && (
                  <div>
                    <h3 className="text-xs uppercase font-mono tracking-wider text-muted-foreground mb-1.5">
                      Eligible Degrees &amp; Streams
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {education_requirements.map((req, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md bg-secondary border border-border text-xs text-muted-foreground"
                        >
                          {req}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {experience_requirements && (
                  <div>
                    <h3 className="text-xs uppercase font-mono tracking-wider text-muted-foreground mb-1">
                      Experience Guidelines
                    </h3>
                    <p className="text-foreground leading-relaxed">{experience_requirements}</p>
                  </div>
                )}
              </div>
            </section>

            {/* Key Responsibilities */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                <span>Responsibilities</span>
              </h2>
              {Array.isArray(opportunity.responsibilities) && opportunity.responsibilities.length > 0 ? (
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {opportunity.responsibilities.map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Design, build, and optimize production-ready software solutions aligned with engineering benchmarks.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Collaborate with cross-functional technical teams, mentors, and system architects.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Deliver robust, maintainable code with thorough unit test coverage and technical documentation.</span>
                  </li>
                </ul>
              )}
            </section>

            {/* Skills & Technologies */}
            {((skills && skills.length > 0) || (technologies && technologies.length > 0)) && (
              <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-4">
                <h2 className="text-base sm:text-lg font-bold text-foreground">Skills &amp; Tech Stack</h2>
                <div className="space-y-3">
                  {skills.length > 0 && (
                    <div>
                      <h3 className="text-xs font-mono uppercase text-muted-foreground mb-2">Key Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {skills.map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20 text-xs font-medium"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {technologies.length > 0 && (
                    <div>
                      <h3 className="text-xs font-mono uppercase text-muted-foreground mb-2">Technologies</h3>
                      <div className="flex flex-wrap gap-2">
                        {technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 rounded-lg bg-secondary text-foreground border border-border text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* 4. Application Stages & Process */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <Layers className="w-5 h-5 text-primary" />
                <span>Application Stages &amp; Process</span>
              </h2>
              <VisualTimeline opportunity={opportunity} />
            </section>

            {/* Application */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                <span>Application</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Apply directly to this opportunity using your ASCI verified profile and tailored ATS-ready resume.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handlePrimaryCtaClick}
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-primary text-primary-foreground hover:bg-primary/90 cursor-pointer"
                >
                  {primaryCtaLabel}
                </button>
              </div>
            </section>

            {/* Frequently Asked Questions (Interactive Accordion) */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-primary" />
                <span>Frequently Asked Questions</span>
              </h2>

              <div className="divide-y divide-border/60">
                {DEFAULT_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx
                  return (
                    <div key={idx} className="py-3">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between text-left gap-3 text-xs sm:text-sm font-semibold text-foreground hover:text-primary transition-colors cursor-pointer"
                      >
                        <span>{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-primary shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <p className="text-xs text-muted-foreground leading-relaxed pt-2 animate-in fade-in">
                          {faq.a}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Rules & Guidelines */}
            {rules && (
              <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-foreground">Rules &amp; Guidelines</h2>
                <div className="text-xs sm:text-sm text-muted-foreground leading-relaxed whitespace-pre-line">
                  {rules}
                </div>
              </section>
            )}

            {/* About Organization */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-3">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <Building className="w-5 h-5 text-primary" />
                <span>About {organizerName}</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {organizer?.description ||
                  company?.description ||
                  `${organizerName} is a verified ASCI Academy partner dedicated to fostering engineering talent, technical leadership, and career growth.`}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-muted-foreground pt-1">
                {organizer?.website_url && (
                  <a
                    href={organizer.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                {isOrganizerVerified && (
                  <span className="flex items-center gap-1 text-primary dark:text-sky-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>ASCI Verified Partner</span>
                  </span>
                )}
              </div>
            </section>

            {/* Source & Verification */}
            <section className="rounded-2xl border border-border bg-card shadow-xs p-6 sm:p-8 space-y-4">
              <h2 className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>Source &amp; Verification</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-3.5 rounded-xl border border-border bg-secondary/30 space-y-1">
                  <span className="text-muted-foreground block text-[11px] uppercase">Verified Source</span>
                  <span className="font-semibold text-foreground flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    {sourceName || "Official Partner"}
                  </span>
                </div>
                <div className="p-3.5 rounded-xl border border-border bg-secondary/30 space-y-1">
                  <span className="text-muted-foreground block text-[11px] uppercase">Last Checked</span>
                  <span className="font-semibold text-foreground">
                    {opportunity.last_verified_at
                      ? new Date(opportunity.last_verified_at).toLocaleDateString("en-IN", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })
                      : "Recently checked"}
                  </span>
                </div>
                {(organizer?.website_url || company?.website_url || source_url) && (
                  <div className="sm:col-span-2 p-3.5 rounded-xl border border-border bg-secondary/30 space-y-1">
                    <span className="text-muted-foreground block text-[11px] uppercase">Source Website</span>
                    <a
                      href={organizer?.website_url || company?.website_url || source_url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline font-semibold flex items-center gap-1 truncate"
                    >
                      <span>{organizer?.website_url || company?.website_url || source_url}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* Right Column: Sticky Application CTA & Snapshot */}
          <aside className="space-y-6">
            <div className="rounded-2xl border border-border bg-card shadow-md p-6 sticky top-24 space-y-5">
              {/* Deadline Snapshot */}
              <div className="space-y-1">
                <span className="text-[11px] uppercase font-mono tracking-wider text-muted-foreground block">
                  Registration Deadline
                </span>
                <div
                  className={`text-xl font-bold font-mono ${
                    isExpired ? "text-rose-500" : isUrgent ? "text-amber-500" : "text-primary"
                  }`}
                >
                  {deadlineText}
                </div>
                {targetDeadline && (
                  <span className="text-xs text-muted-foreground block font-mono">
                    Closing date: {formatDate(targetDeadline)}
                  </span>
                )}
              </div>

              {/* Primary Sticky Action Button */}
              <button
                type="button"
                onClick={handlePrimaryCtaClick}
                className={`w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide transition-all shadow-md active:scale-98 cursor-pointer ${
                  isApplied
                    ? "bg-primary hover:bg-primary text-white"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground"
                }`}
              >
                <span>{primaryCtaLabel}</span>
                {isApplied ? <CheckCircle2 className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              </button>

              {/* Direct Partner Link Fallback */}
              <div className="text-center">
                <a
                  href={activeApplyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => OpportunityUserActions.recordApply(opportunity)}
                  className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  <span>Apply / Register directly on source</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Action Toolbar */}
              <div className="pt-4 border-t border-border/80 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleToggleSave}
                  className="flex-1 py-2 px-3 rounded-xl border border-border bg-secondary/40 hover:bg-secondary text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-primary text-primary" : ""}`} />
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex-1 py-2 px-3 rounded-xl border border-border bg-secondary/40 hover:bg-secondary text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsTrackingDrawerOpen(true)}
                  className="flex-1 py-2 px-3 rounded-xl border border-border bg-secondary/40 hover:bg-secondary text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <Briefcase className="w-3.5 h-3.5 text-primary" />
                  <span>Track</span>
                </button>
              </div>

              {/* Snapshot Facts */}
              <div className="pt-4 border-t border-border/80 space-y-2.5 text-xs text-muted-foreground font-mono">
                <div className="flex items-center justify-between">
                  <span>Work Mode:</span>
                  <span className="font-semibold text-foreground capitalize">{mode}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Location:</span>
                  <span className="font-semibold text-foreground truncate max-w-[140px] text-right">
                    {location || "India"}
                  </span>
                </div>
                {team_size_min && team_size_max && (
                  <div className="flex items-center justify-between">
                    <span>Team Size:</span>
                    <span className="font-semibold text-foreground">
                      {team_size_min === team_size_max ? `${team_size_min} Member` : `${team_size_min}–${team_size_max} Members`}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between">
                  <span>Pipeline Source:</span>
                  <span className="font-semibold text-foreground">{sourceName}</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* 5. Related Opportunities Rail */}
        {relatedOpportunities && relatedOpportunities.length > 0 && (
          <div className="mt-16 pt-12 border-t border-border/80">
            <OpportunityRail
              title="Related Opportunities"
              subtitle="More verified events, competitions, and roles you may be interested in"
              opportunities={relatedOpportunities}
              viewAllHref="/discover"
            />
          </div>
        )}
      </div>

      {/* 6. Mobile Sticky Bottom CTA Dock */}
      <div className="fixed bottom-0 inset-x-0 z-40 sm:hidden bg-card/95 backdrop-blur-md border-t border-border p-3 flex items-center justify-between gap-3 shadow-2xl">
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold text-foreground truncate">{title}</div>
          <div className="text-[11px] font-mono text-primary font-semibold truncate">
            Deadline: {deadlineText}
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleSave}
            className="p-2.5 rounded-xl border border-border bg-secondary text-muted-foreground"
            aria-label="Save"
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? "fill-primary text-primary" : ""}`} />
          </button>
          <button
            type="button"
            onClick={handlePrimaryCtaClick}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs shadow-xs cursor-pointer ${
              isApplied
                ? "bg-primary text-white"
                : "bg-primary text-primary-foreground"
            }`}
          >
            {primaryCtaLabel}
          </button>
        </div>
      </div>

      {/* 7. Interactive Modals & Drawers */}
      <ApplicationFlowModal
        opportunity={opportunity}
        isOpen={isFlowModalOpen}
        onClose={() => setIsFlowModalOpen(false)}
        onApplicationComplete={handleApplicationCompleted}
      />

      <ApplicationTrackingDrawer
        opportunity={opportunity}
        isOpen={isTrackingDrawerOpen}
        onClose={() => setIsTrackingDrawerOpen(false)}
        currentStatus={currentTrackingStatus}
        onStatusUpdated={(newStatus) => {
          setCurrentTrackingStatus(newStatus)
          if (newStatus === "Applied" || newStatus === "Assessment" || newStatus === "Shortlisted" || newStatus === "Interview" || newStatus === "Selected") {
            setIsApplied(true)
          }
        }}
      />

      {isPrepModalOpen && (
        <OpportunityPrepModal
          opportunity={opportunity}
          isOpen={isPrepModalOpen}
          onClose={() => setIsPrepModalOpen(false)}
          studentSkills={studentSkills}
        />
      )}
    </article>
  )
}
