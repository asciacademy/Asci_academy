"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Briefcase,
  Target,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ArrowRight,
  TrendingUp,
  MapPin,
  Building2,
  SlidersHorizontal,
  Sparkles,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  ShieldAlert,
  GraduationCap,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"
import type { MatchedJobOpportunity } from "@/types/career-intelligence-system"

export function CareerOpportunitiesTab() {
  const { jobs, selectedJobId, setSelectedJobId, setActiveTab } = useCareerIntelligenceStore()
  const [filterMode, setFilterMode] = useState<"all" | "high_match" | "remote">("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredJobs = jobs.filter((job) => {
    if (filterMode === "high_match" && job.matchScore < 88) return false
    if (filterMode === "remote" && job.workMode !== "remote") return false
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      return (
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q)
      )
    }
    return true
  })

  const activeJob = jobs.find((j) => j.id === selectedJobId) || jobs[0]

  return (
    <div className="space-y-6">
      {/* Header & Strategic Statement */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider uppercase bg-primary/10 text-primary border border-primary/20">
              Personalized Matching Engine
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              {jobs.length} Verified Roles
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-1.5 font-display">
            Target Job Match & Readiness Diagnostics
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Every match is directly derived from your resume evidence, demonstrated projects, and ASCI course credentials. Compare match criteria, inspect missing evidence, and decide whether to apply immediately or bridge gaps first.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-border bg-card p-1 text-xs font-medium">
            <button
              onClick={() => setFilterMode("all")}
              className={`px-3 py-1 rounded-md transition-all ${
                filterMode === "all"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              All Roles ({jobs.length})
            </button>
            <button
              onClick={() => setFilterMode("high_match")}
              className={`px-3 py-1 rounded-md transition-all ${
                filterMode === "high_match"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              High Match (88%+)
            </button>
            <button
              onClick={() => setFilterMode("remote")}
              className={`px-3 py-1 rounded-md transition-all ${
                filterMode === "remote"
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Remote
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Left Job List / Right Deep-Dive Decision Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Job Cards */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center justify-between">
            <span>Opportunity Queue</span>
            <span>Sorted by Match Strength</span>
          </div>

          {filteredJobs.map((job) => {
            const isSelected = activeJob?.id === job.id
            return (
              <div
                key={job.id}
                onClick={() => setSelectedJobId(job.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer text-left relative ${
                  isSelected
                    ? "bg-card border-primary ring-1 ring-primary/40"
                    : "bg-card/70 border-border/80 hover:bg-card hover:border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-foreground">
                        {job.company}
                      </span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted text-muted-foreground uppercase">
                        {job.workMode}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-foreground">
                      {job.title}
                    </h3>
                  </div>

                  {/* Match score pill */}
                  <div className="text-right shrink-0">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-bold">
                      <Target className="size-3" />
                      <span>{job.matchScore}%</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground font-mono mt-0.5">
                      Ready: {job.applicationReadiness}%
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground pt-2 border-t border-border/50 font-mono">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3 text-muted-foreground" />
                    {job.location}
                  </span>
                  <span>{job.compensation}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Column: Deep-Dive Opportunity Intelligence */}
        {activeJob && (
          <div className="lg:col-span-7 space-y-5">
            <div className="p-6 rounded-2xl bg-card border border-border space-y-6">
              {/* Job Banner Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border/60 pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-primary">
                      {activeJob.company}
                    </span>
                    <span className="text-muted-foreground text-xs">•</span>
                    <span className="text-xs text-muted-foreground font-mono">
                      {activeJob.location} ({activeJob.workMode})
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground font-display mt-0.5">
                    {activeJob.title}
                  </h3>
                  <div className="text-xs font-mono text-muted-foreground mt-1 flex items-center gap-3">
                    <span>Comp: <strong className="text-foreground">{activeJob.compensation}</strong></span>
                    <span>Deadline: <strong className="text-foreground">{activeJob.deadlineDays} days remaining</strong></span>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center gap-2 font-mono">
                    <span className="text-xs text-muted-foreground">Match:</span>
                    <span className="text-lg font-bold">{activeJob.matchScore}%</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-mono mt-1">
                    Readiness: {activeJob.applicationReadiness}%
                  </span>
                </div>
              </div>

              {/* WHY YOU'RE A STRONG MATCH */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="size-3.5 text-primary" />
                  Why You&apos;re a Strong Match
                </h4>
                <div className="space-y-2">
                  {activeJob.whyStrongMatch.map((reason, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-primary/5 border border-primary/15 text-xs text-foreground flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* POTENTIAL GAPS */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="size-3.5 text-amber-500" />
                  Potential Gaps & Missing Evidence
                </h4>
                <div className="space-y-2">
                  {activeJob.potentialGaps.map((gap, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs text-foreground flex items-start gap-2.5"
                    >
                      <AlertTriangle className="size-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>{gap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* APPLICATION READINESS BREAKDOWN */}
              <div className="p-4 rounded-xl bg-muted/30 border border-border/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase font-bold text-foreground">
                    Application Readiness Checklist
                  </span>
                  <span className="text-xs font-mono text-primary font-bold">
                    {activeJob.applicationReadiness}% Ready
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                  <div className="p-2 rounded bg-card border border-border/60 flex items-center justify-between">
                    <span className="text-muted-foreground">Resume</span>
                    <span className="font-mono text-primary font-bold">✓ Ready</span>
                  </div>
                  <div className="p-2 rounded bg-card border border-border/60 flex items-center justify-between">
                    <span className="text-muted-foreground">Skills</span>
                    <span className="font-mono text-primary font-bold">✓ Ready</span>
                  </div>
                  <div className="p-2 rounded bg-card border border-border/60 flex items-center justify-between">
                    <span className="text-muted-foreground">Projects</span>
                    <span className="font-mono text-amber-500 font-bold">△ Needs Metric</span>
                  </div>
                  <div className="p-2 rounded bg-card border border-border/60 flex items-center justify-between">
                    <span className="text-muted-foreground">Experience</span>
                    <span className="font-mono text-primary font-bold">✓ Ready</span>
                  </div>
                  <div className="p-2 rounded bg-card border border-border/60 flex items-center justify-between">
                    <span className="text-muted-foreground">Keywords</span>
                    <span className="font-mono text-primary font-bold">✓ Ready</span>
                  </div>
                  <div className="p-2 rounded bg-card border border-border/60 flex items-center justify-between">
                    <span className="text-muted-foreground">Testing Proof</span>
                    <span className="font-mono text-amber-500 font-bold">△ Missing</span>
                  </div>
                </div>
              </div>

              {/* APPLICATION STRATEGY (OPTION A vs OPTION B) */}
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-primary">
                    Application Strategy Recommendation
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-primary text-primary-foreground">
                    {activeJob.strategyRecommendation}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-card border border-border/70 space-y-1">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <span className="size-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">A</span>
                      <span>Option A: Apply Now</span>
                    </div>
                    <p className="text-muted-foreground text-[11px]">
                      Your profile matches {activeJob.matchScore}% of target competencies. You are well above the hiring review threshold.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg bg-card border border-border/70 space-y-1">
                    <div className="font-semibold text-foreground flex items-center gap-1.5">
                      <span className="size-4 rounded-full bg-amber-500/10 text-amber-500 flex items-center justify-center text-[10px] font-bold">B</span>
                      <span>Option B: Improve First</span>
                    </div>
                    <p className="text-muted-foreground text-[11px]">
                      Invest ~{activeJob.learningBridgingPath.estimatedHours} to bridge {activeJob.learningBridgingPath.skillsToClose.join(", ")} before submitting.
                    </p>
                  </div>
                </div>
              </div>

              {/* LEARNING BRIDGING PATH */}
              <div className="p-4 rounded-xl bg-card border border-border/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-wider font-bold text-foreground flex items-center gap-1.5">
                    <GraduationCap className="size-3.5 text-primary" />
                    Recommended Skill Bridging Path
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground">
                    ~{activeJob.learningBridgingPath.estimatedHours}
                  </span>
                </div>

                <p className="text-xs text-muted-foreground">
                  Closing missing competencies will lift your expected skill coverage from <strong>{activeJob.matchScore}% → {activeJob.learningBridgingPath.expectedCoveragePostLearning}%</strong>.
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {activeJob.learningBridgingPath.skillsToClose.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-muted text-[11px] font-mono text-foreground border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                <Link
                  href="/career/resume-analyzer"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted/70 text-xs font-semibold text-center transition-all flex items-center justify-center gap-2"
                >
                  <span>Fine-Tune Resume for this Role</span>
                </Link>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveTab("recommendations")}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>View Step-by-Step Plan</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
