"use client"

import React from "react"
import Link from "next/link"
import {
  TrendingUp,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Compass,
  FileText,
  Target,
  Briefcase,
  Layers,
  GraduationCap,
  Calendar,
  Clock,
  ShieldCheck,
  Zap,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"

export function CareerOverviewTab() {
  const {
    readiness,
    nextAction,
    topImprovements,
    jobs,
    internships,
    weeklyBrief,
    actionPlan,
    markDayTaskDone,
    setActiveTab,
  } = useCareerIntelligenceStore()

  const highMatchCount =
    jobs.filter((j) => j.matchScore >= 88).length +
    internships.filter((i) => i.matchScore >= 88).length

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-200">
      {/* 1. PERSONALIZED GREETING BANNER */}
      <div className="border-b border-border/80 pb-6 space-y-1">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider">
          <span>Candidate Intelligence</span>
          <span>•</span>
          <span className="text-primary font-bold">ASCI Fellow #2026</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Good morning, Theja.
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          Your career profile is becoming stronger. You&apos;re 3 strategic actions away from the top 10th percentile for Tier-1 engineering roles.
        </p>
      </div>

      {/* 2. CORE READINESS HERO GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: CAREER READINESS & DIMENSIONS */}
        <div className="lg:col-span-2 p-6 rounded-2xl border border-border bg-card space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
                Career Operating Metric
              </div>
              <h2 className="text-lg font-bold text-foreground">Career Readiness</h2>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-mono font-bold text-primary">
                {readiness.overallScore}
              </span>
              <span className="text-sm text-muted-foreground font-mono">/ 100</span>
              <span className="text-xs font-mono font-bold text-primary px-2 py-0.5 rounded-full bg-primary/10 ml-2">
                ↑ +{readiness.monthlyChange} this month
              </span>
            </div>
          </div>

          {/* 6 Dimension Gauges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
            {[
              { label: "Resume Health", score: readiness.dimensions.resume, tab: "resume" as const },
              { label: "Skills Evidence", score: readiness.dimensions.skills, tab: "gap-map" as const },
              { label: "Projects Scale", score: readiness.dimensions.projects, tab: "recommendations" as const },
              { label: "Experience Scope", score: readiness.dimensions.experience, tab: "resume" as const },
              { label: "Job Alignment", score: readiness.dimensions.jobMatch, tab: "jobs" as const },
              { label: "Interview Prep", score: readiness.dimensions.interview, tab: "overview" as const },
            ].map((dim) => (
              <div
                key={dim.label}
                onClick={() => setActiveTab(dim.tab)}
                className="p-3 rounded-xl bg-muted/30 border border-border/60 hover:bg-muted/50 cursor-pointer transition-all space-y-1.5"
              >
                <div className="flex justify-between items-center text-xs">
                  <span className="text-muted-foreground text-[11px] truncate">{dim.label}</span>
                  <span className="font-mono font-bold text-foreground">{dim.score}</span>
                </div>
                <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${dim.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Matched Opportunities Strip */}
          <div className="pt-3 border-t border-border/60 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-4 text-muted-foreground font-medium">
              <span>Matched Opportunities:</span>
              <span className="text-foreground font-bold">12 Jobs</span>
              <span>•</span>
              <span className="text-foreground font-bold">8 Internships</span>
              <span>•</span>
              <span className="text-primary font-bold">{highMatchCount} High Match</span>
            </div>

            <button
              onClick={() => setActiveTab("jobs")}
              className="text-primary hover:underline font-semibold flex items-center gap-1"
            >
              <span>Explore Matched Roles</span>
              <ArrowRight className="size-3" />
            </button>
          </div>
        </div>

        {/* Right Col: DOMINANT "YOUR NEXT BEST ACTION" CARD */}
        <div className="p-6 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-mono font-bold uppercase tracking-wider">
                Priority Action
              </span>
              <span className="text-[11px] font-mono text-muted-foreground">
                {nextAction.estimatedTime}
              </span>
            </div>

            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Recommended Next Focus
              </div>
              <h3 className="text-base font-bold text-foreground mt-0.5">
                {nextAction.title}
              </h3>
            </div>

            <div className="p-3 rounded-xl bg-card border border-border/70 text-xs text-muted-foreground space-y-1">
              <span className="font-semibold text-foreground">Why this action?</span>
              <p className="leading-relaxed">{nextAction.rationale}</p>
            </div>

            <div className="text-[11px] font-mono text-primary flex items-center gap-1.5">
              <Zap className="size-3.5" />
              <span>{nextAction.evidenceStat}</span>
            </div>
          </div>

          <Link
            href={nextAction.actionHref}
            className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs text-center hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5"
          >
            <span>{nextAction.actionLabel}</span>
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* 3. THREE THINGS TO IMPROVE (DECISION SUPPORT) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
            3 High-Impact Leverage Opportunities
          </h2>
          <span className="text-xs text-muted-foreground">
            Ranked by impact on interview invitation rates
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topImprovements.map((imp) => (
            <div
              key={imp.id}
              className="p-4 rounded-xl border border-border bg-card space-y-3 text-xs flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <span className="font-mono font-bold text-sm text-primary">
                  0{imp.rank}
                </span>
                <h3 className="font-bold text-foreground text-xs leading-snug">
                  {imp.title}
                </h3>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {imp.whyItMatters}
                </p>
              </div>

              <div className="pt-2 border-t border-border/50">
                <Link
                  href={imp.actionHref || "/career/resume-analyzer"}
                  className="text-primary hover:underline font-semibold flex items-center gap-1 text-[11px]"
                >
                  <span>{imp.actionLabel}</span>
                  <ArrowRight className="size-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. WEEKLY BRIEF & 7-DAY ACTION PLAN */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Weekly Brief Card */}
        <div className="p-5 rounded-2xl border border-border bg-card space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <div>
              <div className="font-mono text-[10px] uppercase text-muted-foreground">
                Weekly Career Brief
              </div>
              <h3 className="font-bold text-foreground mt-0.5">{weeklyBrief.weekDateRange}</h3>
            </div>
            <Clock className="size-4 text-muted-foreground" />
          </div>

          <div className="space-y-2">
            <span className="font-semibold text-foreground text-[11px]">This Week&apos;s Progress:</span>
            <div className="space-y-1.5">
              {weeklyBrief.completedAchievements.slice(0, 3).map((ach, idx) => (
                <div key={idx} className="flex items-start gap-2 text-muted-foreground">
                  <CheckCircle2 className="size-3.5 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{ach}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Urgent Alert Banner */}
          {weeklyBrief.alerts[0] && (
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-400 space-y-1">
              <div className="font-bold text-[11px] flex items-center gap-1.5">
                <AlertTriangle className="size-3.5" />
                <span>{weeklyBrief.alerts[0].title}</span>
              </div>
              <p className="text-[10px] text-muted-foreground">{weeklyBrief.alerts[0].detail}</p>
            </div>
          )}
        </div>

        {/* 7-Day Action Plan Schedule */}
        <div className="lg:col-span-2 p-5 rounded-2xl border border-border bg-card space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <div>
              <div className="font-mono text-[10px] uppercase text-muted-foreground">
                Execution System
              </div>
              <h3 className="font-bold text-foreground mt-0.5">Your Next 7 Days</h3>
            </div>
            <span className="text-[11px] font-mono text-primary font-bold">
              High-Velocity Rhythm
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {actionPlan.map((day) => (
              <div
                key={day.dayOfWeek}
                onClick={() => markDayTaskDone(day.dayOfWeek)}
                className={`p-2.5 rounded-xl border text-center cursor-pointer transition-all flex flex-col justify-between space-y-2 ${
                  day.status === "done"
                    ? "bg-primary/5 border-primary/30 text-foreground"
                    : day.status === "next"
                    ? "bg-primary/10 border-primary ring-1 ring-primary/40 text-foreground font-semibold"
                    : "bg-muted/30 border-border/60 text-muted-foreground hover:bg-muted/50"
                }`}
              >
                <div>
                  <span
                    className={`font-mono text-[10px] font-bold block ${
                      day.status === "next" ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {day.dayOfWeek}
                  </span>
                  <p className="text-[10px] mt-1 line-clamp-2 leading-tight">
                    {day.task}
                  </p>
                </div>

                <div className="text-[9px] font-mono">
                  {day.status === "done" ? (
                    <span className="text-primary font-bold">✓ Done</span>
                  ) : day.status === "next" ? (
                    <span className="text-primary font-bold">→ Next</span>
                  ) : (
                    <span>Planned</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
