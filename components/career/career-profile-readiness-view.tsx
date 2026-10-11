"use client"

import React, { useState, useMemo } from "react"
import Link from "next/link"
import {
  Sparkles,
  Target,
  FileText,
  FolderGit2,
  Users,
  Compass,
  CheckCircle2,
  AlertCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Zap,
  Award,
  BookOpen,
  Code,
  Flame,
  Layers,
} from "lucide-react"
import { CareerReadinessEngine } from "@/lib/career-intelligence/readiness-engine"
import { RoleGapEngine } from "@/lib/career-intelligence/role-gap-engine"
import type { CareerProfileReadiness, RoleGapPathway } from "@/lib/career-intelligence/types"
import { TARGET_ROLE_DEFINITIONS } from "@/lib/career-goal-engine/roles-data"

export interface CareerProfileReadinessViewProps {
  targetRole?: string
  initialRole?: string
  studentSkills?: string[]
  completedProjects?: string[]
  completedLessons?: string[]
  resumeText?: string
  className?: string
}

export function CareerProfileReadinessView({
  targetRole,
  initialRole,
  studentSkills = ["Python", "FastAPI", "Machine Learning", "Git", "PyTorch"],
  completedProjects = ["proj-rag-knowledge-assistant"],
  completedLessons = ["rag-fundamentals"],
  resumeText = "Built RAG systems with FastAPI and Python. Optimized search latency by 45%.",
  className = "",
}: CareerProfileReadinessViewProps) {
  const [selectedRole, setSelectedRole] = useState(targetRole || initialRole || "AI Engineer")
  const [activeTab, setActiveTab] = useState<"overview" | "gaps" | "portfolio" | "interview">("overview")

  // Evaluate 5-Pillar Readiness
  const readiness: CareerProfileReadiness = useMemo(() => {
    return CareerReadinessEngine.evaluateReadiness({
      targetRole: selectedRole,
      studentSkills,
      completedProjectIds: completedProjects,
      completedLessons,
      resumeText,
      resumeMetrics: ["45%"],
    })
  }, [selectedRole, studentSkills, completedProjects, completedLessons, resumeText])

  // Evaluate 4-Step Role Gap Pathway
  const roleGapPathway: RoleGapPathway = useMemo(() => {
    return RoleGapEngine.analyzeRoleGap(selectedRole, {
      skills: studentSkills,
      completedLessons,
      completedProjects,
      resumeKeywords: studentSkills,
    })
  }, [selectedRole, studentSkills, completedLessons, completedProjects])

  return (
    <div className={`space-y-8 ${className}`}>
      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 1. HEADER: TARGET ROLE SWITCHER & OVERALL READINESS SCORE           */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-medium">
              <Target className="w-3.5 h-3.5" />
              <span>Career Intelligence Layer</span>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground flex items-center gap-3">
                <span>Target Role:</span>
                <span className="text-primary">{readiness.targetRole}</span>
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1 max-w-2xl leading-relaxed">
                {readiness.targetRoleDefinition?.headline ||
                  "Continuously evaluating your verified curriculum mastery, portfolio capstones, resume ATS alignment, and interview readiness."}
              </p>
            </div>

            {/* Quick Role Switcher */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs font-mono text-muted-foreground mr-1">Switch Target:</span>
              {TARGET_ROLE_DEFINITIONS.slice(0, 4).map((role) => (
                <button
                  key={role.slug}
                  onClick={() => setSelectedRole(role.role)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                    selectedRole.toLowerCase() === role.role.toLowerCase()
                      ? "bg-primary text-primary-foreground font-bold shadow-xs"
                      : "bg-secondary/60 hover:bg-secondary text-muted-foreground hover:text-foreground border border-border"
                  }`}
                >
                  {role.role}
                </button>
              ))}
            </div>
          </div>

          {/* Overall Readiness Gauge */}
          <div className="flex items-center gap-5 p-5 rounded-2xl border border-border bg-secondary/30 backdrop-blur-xs shrink-0">
            <div className="relative flex items-center justify-center">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="currentColor"
                  strokeWidth="6"
                  className="text-muted/20"
                  fill="transparent"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeDasharray={200}
                  strokeDashoffset={200 - (200 * readiness.overallReadinessScore) / 100}
                  strokeLinecap="round"
                  className="text-primary transition-all duration-1000 ease-out"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xl font-mono font-bold text-foreground">
                  {readiness.overallReadinessScore}%
                </span>
                <span className="text-[9px] font-mono uppercase text-muted-foreground">Ready</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-mono font-semibold uppercase text-muted-foreground">
                Synthesized Status
              </div>
              <div className="text-sm font-bold text-foreground">
                {readiness.overallReadinessScore >= 80
                  ? "Market Competitive"
                  : readiness.overallReadinessScore >= 55
                  ? "Nearly Ready for Placement"
                  : "Foundation In Progress"}
              </div>
              <div className="text-xs text-muted-foreground">
                {readiness.skillReadiness.verifiedCount} of {readiness.skillReadiness.requiredCount} core skills verified
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 2. FIVE PILLARS OF CAREER PROFILE READINESS                         */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Pillar 1: Skill Readiness */}
        <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary">
              <Zap className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold text-primary">
              {readiness.skillReadiness.score}%
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground">Skill Readiness</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {readiness.skillReadiness.level} · {readiness.skillReadiness.verifiedCount}/{readiness.skillReadiness.requiredCount} skills
            </p>
          </div>
          <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-primary h-full rounded-full transition-all duration-500"
              style={{ width: `${readiness.skillReadiness.score}%` }}
            />
          </div>
        </div>

        {/* Pillar 2: Portfolio Readiness */}
        <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400">
              <FolderGit2 className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400">
              {readiness.portfolioReadiness.score}%
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground">Portfolio Readiness</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {readiness.portfolioReadiness.completedProjectsCount} capstones · {readiness.portfolioReadiness.liveDemosCount} live demos
            </p>
          </div>
          <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-purple-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${readiness.portfolioReadiness.score}%` }}
            />
          </div>
        </div>

        {/* Pillar 3: Resume Readiness */}
        <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400">
              <FileText className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
              {readiness.resumeReadiness.score}%
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground">Resume Readiness</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {readiness.resumeReadiness.level} · {readiness.resumeReadiness.metricsFound.length} metrics
            </p>
          </div>
          <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-blue-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${readiness.resumeReadiness.score}%` }}
            />
          </div>
        </div>

        {/* Pillar 4: Interview Readiness */}
        <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400">
              <Users className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
              {readiness.interviewReadiness.score}%
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground">Interview Readiness</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {readiness.interviewReadiness.level} · {readiness.interviewReadiness.completedPracticeCount} drills
            </p>
          </div>
          <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-amber-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${readiness.interviewReadiness.score}%` }}
            />
          </div>
        </div>

        {/* Pillar 5: Application Activity */}
        <div className="p-5 rounded-2xl border border-border bg-card shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="p-2 rounded-xl bg-primary/10 border border-primary/20 text-primary dark:text-sky-400">
              <Compass className="w-4 h-4" />
            </span>
            <span className="text-xs font-mono font-bold text-primary dark:text-sky-400">
              {readiness.applicationActivity.activeApplicationsCount} Active
            </span>
          </div>
          <div>
            <h3 className="font-semibold text-sm text-foreground">Pipeline Activity</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {readiness.applicationActivity.upcomingDeadlinesCount} urgent deadlines
            </p>
          </div>
          <div className="w-full bg-secondary rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-primary h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, readiness.applicationActivity.activeApplicationsCount * 25)}%` }}
            />
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 3. CANONICAL ROLE GAP ANALYSIS PATHWAY                              */}
      {/* Required skills → Student evidence → Missing skills → Recommended action */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <section className="rounded-3xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
                <Layers className="w-4 h-4" />
              </span>
              <h2 className="text-xl font-bold tracking-tight text-foreground">
                Role Gap Analysis Pathway
              </h2>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Required skills → Student evidence → Missing skills → Recommended action
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-secondary border border-border text-foreground font-semibold">
              {roleGapPathway.totalDemonstrated} Demonstrated · {roleGapPathway.totalMissing} Gaps
            </span>
          </div>
        </div>

        {/* Step-by-Step Flow List */}
        <div className="space-y-4">
          {roleGapPathway.steps.map((step, idx) => (
            <div
              key={`gap-step-${idx}`}
              className={`p-5 rounded-2xl border transition-all ${
                step.isMissing
                  ? "border-amber-500/30 bg-amber-500/5 hover:border-amber-500/50"
                  : "border-border bg-secondary/20 hover:border-border/80"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                {/* 1. Required Skill */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    1. Required Skill
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm text-foreground">{step.requiredSkill}</span>
                    <span
                      className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                        step.importance === "mandatory"
                          ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {step.importance}
                    </span>
                  </div>
                </div>

                {/* 2. Student Evidence */}
                <div className="space-y-1 md:col-span-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    2. Student Evidence
                  </div>
                  {step.studentEvidence.hasEvidence ? (
                    <div className="flex items-start gap-1.5 text-xs text-primary dark:text-sky-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{step.studentEvidence.description}</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <AlertCircle className="w-3.5 h-3.5 text-muted-foreground/60 shrink-0" />
                      <span>Not demonstrated in profile</span>
                    </div>
                  )}
                </div>

                {/* 3. Missing Skills Status */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    3. Missing Skills Status
                  </div>
                  {step.isMissing ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                      <span>Action Required</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-primary/10 text-primary dark:text-sky-400 border border-primary/20">
                      <span>Verified ✓</span>
                    </span>
                  )}
                </div>

                {/* 4. Recommended Action */}
                <div className="space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                    4. Recommended Action
                  </div>
                  <Link
                    href={step.recommendedAction.href}
                    className="group inline-flex items-center justify-between w-full p-2.5 rounded-xl border border-primary/20 bg-primary/10 hover:bg-primary/20 text-primary transition-all text-xs font-semibold"
                  >
                    <div className="truncate mr-2">
                      <div className="truncate font-bold">{step.recommendedAction.title}</div>
                      <div className="text-[10px] opacity-80 font-normal truncate">
                        {step.recommendedAction.type.toUpperCase()} · ~{step.recommendedAction.estimatedHours}h
                      </div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* 4. ANTI-FABRICATION INTEGRITY NOTICE                                */}
      {/* ─────────────────────────────────────────────────────────────────── */}
      <div className="p-4 rounded-2xl border border-border/80 bg-secondary/20 flex items-center gap-3 text-xs text-muted-foreground">
        <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
        <p className="leading-relaxed">
          <strong className="text-foreground">Authentic Career Intelligence:</strong> ASCI never fabricates experience, employment histories, or project metrics. All skill readiness rankings and recommended actions are strictly derived from your validated curriculum progress, benchmark submissions, and verified repository code.
        </p>
      </div>
    </div>
  )
}
