"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  Sparkles,
  ArrowRight,
  Target,
  FileText,
  Compass,
  CheckCircle2,
  AlertCircle,
  Briefcase,
  Layers,
  GraduationCap,
  Code2,
  Clock,
  ShieldCheck,
  Building,
  MapPin,
  TrendingUp,
  FileCheck,
  HelpCircle,
  SlidersHorizontal,
  ChevronRight,
  Award,
  Zap,
} from "lucide-react"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import { useAuth } from "@/context/auth-context"
import { getStoredApplications, calculateTrackerMetrics } from "@/lib/application-tracker/tracker-store"
import { getPersonalizationState } from "@/lib/personalization/store"
import {
  WhySeeingThisModal,
  RecommendationFeedbackMenu,
  GoalAdaptationBanner,
  PersonalizationControlsModal,
} from "@/components/personalization"
import { CareerActivityAuditModal } from "@/components/security/career-activity-audit-modal"
import { buildWhySeeingThisExplanation } from "@/lib/personalization/explanation-builder"
import { CareerProfileReadinessView } from "./career-profile-readiness-view"

interface RecommendedJobItem {
  id: string
  title: string
  company: string
  location: string
  salary: string
  roleCategory: "ai" | "backend" | "frontend" | "general"
  matchTier: "Strong match" | "Good match" | "Emerging match"
  matchReason: string
  skills: string[]
  href: string
}

const FEATURED_OPPORTUNITIES: RecommendedJobItem[] = [
  {
    id: "rec-1",
    title: "AI Systems & Inference Engineer",
    company: "Google",
    location: "Bengaluru / Hybrid",
    salary: "₹32 - 45 LPA",
    roleCategory: "ai",
    matchTier: "Strong match",
    matchReason: "Direct match for your AI Engineering target role",
    skills: ["Python", "Machine Learning", "Inference", "Docker"],
    href: "/career/workspace",
  },
  {
    id: "rec-2",
    title: "AI/ML Engineering Intern",
    company: "Amazon",
    location: "Hyderabad / Remote",
    salary: "₹95,000 / mo",
    roleCategory: "ai",
    matchTier: "Strong match",
    matchReason: "Targets Python and LLM prompt/orchestration capabilities",
    skills: ["Python", "PyTorch", "LLMs", "Algorithms"],
    href: "/career/workspace",
  },
  {
    id: "rec-3",
    title: "Backend Platform Engineer",
    company: "Razorpay",
    location: "Bengaluru",
    salary: "₹22 - 30 LPA",
    roleCategory: "backend",
    matchTier: "Good match",
    matchReason: "Requires Go and High-Concurrency services",
    skills: ["Go", "Distributed Systems", "SQL", "APIs"],
    href: "/career/workspace",
  },
]

export function CareerOperatingSystemView() {
  const { preferences, isOnboarded, careerProfile } = useCareerIntelligence()
  const { user } = useAuth()

  // State for modals
  const [activeWhyOpp, setActiveWhyOpp] = useState<RecommendedJobItem | null>(null)
  const [showPreferencesModal, setShowPreferencesModal] = useState(false)
  const [showAuditModal, setShowAuditModal] = useState(false)
  const [applications, setApplications] = useState(getStoredApplications())

  useEffect(() => {
    let active = true
    queueMicrotask(() => { if (active) setApplications(getStoredApplications()) })
    return () => { active = false }
  }, [])

  const targetRole = useMemo(() => {
    return preferences.targetRoles?.[0] || careerProfile?.target_roles?.[0] || "AI Engineer"
  }, [preferences.targetRoles, careerProfile?.target_roles])

  const metrics = useMemo(() => calculateTrackerMetrics(applications), [applications])

  // Active Next Action Calculation: "The user should understand their next action within seconds."
  const nextActionSummary = useMemo(() => {
    if (metrics.pendingActionCount > 0) {
      const topAction = metrics.actionItems[0]
      return {
        badge: "Application Follow-up Due",
        headline: `${metrics.pendingActionCount} applications need follow-up this week`,
        description: `Top priority: Follow up with ${topAction.company} regarding ${topAction.role}.`,
        ctaLabel: "Open Application Tracker",
        ctaHref: "/career/applications",
      }
    }

    return {
      badge: "Skill Readiness",
      headline: `Address 2 skill gaps for your target ${targetRole} role`,
      description: "PyTorch & Docker are missing from your demonstrated profile. Complete learning module to unlock top matches.",
      ctaLabel: "Bridge Skill Gaps",
      ctaHref: "/career/goal-engine",
    }
  }, [metrics, targetRole])

  return (
    <div className="max-w-[1360px] mx-auto space-y-12 sm:space-y-16 py-6 sm:py-10">
      {/* ── 01. HERO SECTION ── */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
          <Sparkles className="w-3.5 h-3.5 text-[#F2B705]" />
          <span>The ASCI Personal Career Operating System</span>
        </div>

        <h1 className="font-sans font-bold text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-foreground leading-[1.1]">
          Find the right opportunity. Build the right skills. Apply with confidence.
        </h1>

        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
          ASCI continuously matches verified engineering roles to your current profile, identifies exact skill gaps,
          and assists your applications with user-authorized automation.
        </p>

        {/* Quick Toolbar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setShowAuditModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-foreground cursor-pointer transition-colors shadow-2xs"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            <span>What ASCI did on my behalf</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPreferencesModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
            <span>Preferences &amp; Reset</span>
          </button>
        </div>
      </div>

      {/* ── 02. GOAL ADAPTATION PROMPT ── */}
      <GoalAdaptationBanner />

      {/* ── 03. INSTANT NEXT ACTION HERO CARD (Understand in seconds) ── */}
      <div className="p-6 sm:p-7 rounded-3xl border border-primary/30 bg-gradient-to-r from-primary/15 via-secondary/40 to-primary/5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20">
                Recommended Next Step
              </span>
              <span className="text-xs text-muted-foreground">• Target: {targetRole}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-sans font-bold font-normal text-foreground">
              {nextActionSummary.headline}
            </h2>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              {nextActionSummary.description}
            </p>
          </div>

          <Link
            href={nextActionSummary.ctaHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-primary text-primary-foreground text-xs sm:text-sm font-semibold hover:bg-primary/90 transition-all shadow-sm shrink-0 cursor-pointer self-start md:self-center"
          >
            <span>{nextActionSummary.ctaLabel}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* ── 04. CAREER PROFILE READINESS & ROLE GAP ANALYSIS (PHASE 6) ── */}
      <CareerProfileReadinessView initialRole={targetRole} />

      {/* ── 04B. SUMMARY QUICK LINKS ── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Resume Health */}
        <div className="p-5 sm:p-6 rounded-3xl border border-border bg-card space-y-4 shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-primary" />
                <span>Resume Health</span>
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                88 / 100 Score
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">ATS Parseability</span>
                <span className="font-semibold text-foreground">100% (Standard)</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Technical Skills Extracted</span>
                <span className="font-semibold text-foreground">14 Skills Validated</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Measurable Impact Metrics</span>
                <span className="font-semibold text-foreground">3 Detected</span>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed pt-1 border-t border-border">
              Your master resume is recruiter-ready for entry and mid-level roles.
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Link
              href="/career/resume-analyzer"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Analyze New Resume</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/resume/optimizer"
              className="text-xs font-mono text-muted-foreground hover:text-foreground"
            >
              Role Optimizer →
            </Link>
          </div>
        </div>

        {/* Card 2: Skill Gaps Engine */}
        <div className="p-5 sm:p-6 rounded-3xl border border-border bg-card space-y-4 shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Target className="w-4 h-4 text-[#0D6EFD]" />
                <span>Skill Gaps ({targetRole})</span>
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                2 Missing
              </span>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-medium text-foreground">Demonstrated Skills:</div>
              <div className="flex flex-wrap gap-1.5">
                {["Python", "Machine Learning", "SQL", "APIs", "Git"].map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 text-[11px] font-mono"
                  >
                    ✓ {s}
                  </span>
                ))}
              </div>

              <div className="text-xs font-medium text-foreground pt-1">Missing for Top Matches:</div>
              <div className="flex flex-wrap gap-1.5">
                {["PyTorch", "Docker"].map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 text-[11px] font-mono"
                  >
                    ⚠ {s} (Gap)
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Link
              href="/career/goal-engine"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Explore Goal Gap Pathways</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Card 3: Active Applications */}
        <div className="p-5 sm:p-6 rounded-3xl border border-border bg-card space-y-4 shadow-xs flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <FileCheck className="w-4 h-4 text-primary" />
                <span>Application Tracker</span>
              </span>
              <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-secondary border border-border text-foreground">
                {metrics.totalApplications} Active
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-secondary/50 border border-border">
                <span className="text-[10px] font-mono text-muted-foreground block uppercase">Interviews</span>
                <span className="text-lg font-bold text-foreground">{metrics.interviewsCount}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-secondary/50 border border-border">
                <span className="text-[10px] font-mono text-muted-foreground block uppercase">Assessments</span>
                <span className="text-lg font-bold text-foreground">{metrics.assessmentsCount}</span>
              </div>
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              {metrics.pendingActionCount > 0 ? (
                <strong className="text-amber-600 dark:text-amber-400 font-bold block">
                  {metrics.pendingActionCount} applications need follow-up action.
                </strong>
              ) : (
                "All pipeline milestones and follow-ups are up to date."
              )}
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/career/applications"
              className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>Manage Application Pipeline</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── 05. PERSONALIZED OPPORTUNITIES (Top Verified Roles) ── */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-border pb-3">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-2xl font-sans font-bold font-normal text-foreground">
                Personalized Opportunities
              </h2>
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                Matches Your Profile
              </span>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Verified engineering openings with explainable match tiers and direct ATS preparation.
            </p>
          </div>

          <Link
            href="/opportunities"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>View All Opportunities</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {FEATURED_OPPORTUNITIES.map((opp) => (
            <div
              key={opp.id}
              className="p-5 rounded-3xl border border-border bg-card hover:border-primary/40 transition-all space-y-3.5 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-foreground">{opp.company}</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                      {opp.matchTier}
                    </span>
                    <RecommendationFeedbackMenu
                      opportunityId={opp.id}
                      opportunityTitle={opp.title}
                      company={opp.company}
                      role={opp.title}
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-foreground line-clamp-1">{opp.title}</h3>
                  <div className="text-xs font-mono font-bold text-primary mt-0.5">{opp.salary}</div>
                </div>

                <div className="p-2.5 rounded-xl bg-secondary/50 border border-border text-[11px] space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">{opp.matchReason}</span>
                    <button
                      type="button"
                      onClick={() => setActiveWhyOpp(opp)}
                      className="text-[10px] font-mono text-primary hover:underline shrink-0 ml-1 cursor-pointer"
                    >
                      Why?
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1">
                  {opp.skills.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded-md bg-secondary text-muted-foreground text-[10px] font-mono"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-border flex items-center justify-between text-xs">
                <span className="text-muted-foreground flex items-center gap-1 text-[11px]">
                  <MapPin className="w-3 h-3" />
                  {opp.location}
                </span>

                <Link
                  href={`/career/workspace`}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-xl bg-primary text-primary-foreground font-semibold text-xs transition-all shadow-xs"
                >
                  <span>Prepare</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 06. RECOMMENDED LEARNING (Close Skill Gaps) ── */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div>
            <h2 className="text-2xl font-sans font-bold font-normal text-foreground">
              Recommended Learning
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              Curriculum pathways designed to close your detected skill gaps in {targetRole}.
            </p>
          </div>

          <Link
            href="/courses"
            className="text-xs font-semibold text-primary hover:underline inline-flex items-center gap-1"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="p-5 rounded-3xl border border-border bg-card space-y-3 shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
              Closes Gap: PyTorch
            </span>
            <h3 className="font-semibold text-base text-foreground">
              Machine Learning Foundations &amp; Deep Learning
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Build and train neural networks, computer vision transformers, and reasoning models from scratch with PyTorch.
            </p>
            <div className="pt-2">
              <Link
                href="/courses/deep-learning-specialization"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <span>Start Learning Track</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="p-5 rounded-3xl border border-border bg-card space-y-3 shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
              Closes Gap: Docker &amp; Cloud
            </span>
            <h3 className="font-semibold text-base text-foreground">
              Cloud Native &amp; Containerization Sprints
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Multi-stage Docker builds, Kubernetes manifests, and low-latency API container orchestration.
            </p>
            <div className="pt-2">
              <Link
                href="/courses/docker-essentials"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <span>Start Learning Track</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="p-5 rounded-3xl border border-border bg-card space-y-3 shadow-xs">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
              Interview Proof: Algorithms
            </span>
            <h3 className="font-semibold text-base text-foreground">
              Data Structures &amp; Algorithms Sprint
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Master graph traversals, dynamic programming, and concurrency problems tailored to tech screening rounds.
            </p>
            <div className="pt-2">
              <Link
                href="/dsa"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                <span>Start Practice Sprints</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── 07. CAREER ROADMAP & FINAL PRODUCT LOOP ── */}
      <div className="p-7 sm:p-8 rounded-3xl border border-border bg-gradient-to-b from-card via-card/80 to-secondary/30 space-y-6 shadow-xs">
        <div className="max-w-2xl space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-primary">
            <TrendingUp className="w-4 h-4" />
            <span>The 12-Step Career Product Loop</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-sans font-bold font-normal text-foreground">
            How ASCI Operates as Your Career Partner
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            From initial goal discovery to verified employment, ASCI closes the loop through continuous feedback.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-xs">
          {[
            { step: "01", title: "Discover Goal", desc: "Define target roles & desired stack", href: "/career/goal-engine" },
            { step: "02", title: "Build Profile", desc: "Education, skills & work mode", href: "/profile" },
            { step: "03", title: "Analyze Resume", desc: "Extract facts & identify gaps", href: "/career/resume-analyzer" },
            { step: "04", title: "Learn & Practice", desc: "Close gaps via courses & DSA", href: "/courses" },
            { step: "05", title: "Find & Match", desc: "Explainable opportunity matching", href: "/opportunities" },
            { step: "06", title: "Apply & Track", desc: "Authorized apply & follow-ups", href: "/career/applications" },
          ].map((item) => (
            <Link
              key={item.step}
              href={item.href}
              className="p-3.5 rounded-2xl border border-border bg-card/60 hover:bg-secondary hover:border-primary/40 transition-all space-y-1.5 group"
            >
              <span className="text-[10px] font-mono font-bold text-primary group-hover:underline">
                Step {item.step}
              </span>
              <div className="font-semibold text-foreground text-xs">{item.title}</div>
              <div className="text-[10px] text-muted-foreground leading-tight">{item.desc}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* "Why am I seeing this?" Modal */}
      {activeWhyOpp && (
        <WhySeeingThisModal
          isOpen={Boolean(activeWhyOpp)}
          onClose={() => setActiveWhyOpp(null)}
          onOpenPreferences={() => {
            setActiveWhyOpp(null)
            setShowPreferencesModal(true)
          }}
          details={buildWhySeeingThisExplanation({
            id: activeWhyOpp.id,
            title: activeWhyOpp.title,
            organization: activeWhyOpp.company,
            roleCategory: activeWhyOpp.roleCategory,
            skills: activeWhyOpp.skills,
            location: activeWhyOpp.location,
          })}
          opportunityTitle={activeWhyOpp.title}
        />
      )}

      {/* Preferences & Reset Modal */}
      <PersonalizationControlsModal
        isOpen={showPreferencesModal}
        onClose={() => setShowPreferencesModal(false)}
      />

      {/* Audit & Privacy Modal */}
      <CareerActivityAuditModal
        isOpen={showAuditModal}
        onClose={() => setShowAuditModal(false)}
      />
    </div>
  )
}
