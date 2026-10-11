"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Target,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  BookOpen,
  Briefcase,
  TrendingUp,
  Award,
  ChevronRight,
  Building,
  MapPin,
  Clock,
} from "lucide-react"
import { MARKETPLACE_OPPORTUNITIES } from "@/lib/opportunities/marketplace-data"
import { CURRICULUM_COURSES } from "@/lib/curriculum-data"
import { formatCurrencyAmount, formatDeadlineCountdown } from "@/components/opportunities/opportunity-meta"

export interface CareerGoalSectionProps {
  className?: string
  initialTargetRole?: string
}

export function CareerGoalSection({
  className = "",
  initialTargetRole = "AI Engineer",
}: CareerGoalSectionProps) {
  const [targetRole, setTargetRole] = useState(initialTargetRole)

  // Target role configuration & readiness calculation
  const isAIEngineer = targetRole === "AI Engineer"

  const readinessScore = isAIEngineer ? 68 : 74

  const skillsRequired = isAIEngineer
    ? [
        "Python",
        "SQL",
        "Machine Learning",
        "Deep Learning",
        "LLMs",
        "AI Agents",
        "PyTorch",
        "Docker",
        "Model Evaluation",
      ]
    : [
        "TypeScript",
        "React",
        "Node.js",
        "PostgreSQL",
        "Docker",
        "System Architecture",
        "GraphQL",
        "Redis",
      ]

  const skillsOwned = isAIEngineer
    ? ["Python", "SQL", "Docker", "Git", "REST APIs"]
    : ["TypeScript", "React", "Node.js", "Docker"]

  const skillGaps = isAIEngineer
    ? [
        { name: "Machine Learning", current: 58, target: 85, severity: "Moderate" },
        { name: "Deep Learning", current: 32, target: 90, severity: "Critical" },
        { name: "LLMs", current: 20, target: 85, severity: "Critical" },
        { name: "AI Agents", current: 5, target: 80, severity: "High Priority" },
      ]
    : [
        { name: "System Architecture", current: 45, target: 85, severity: "High Priority" },
        { name: "Redis Caching", current: 30, target: 80, severity: "Moderate" },
      ]

  // Recommended learning courses
  const recommendedCourses = CURRICULUM_COURSES.filter((c) =>
    isAIEngineer
      ? ["ai-ml", "deep-learning", "python", "data-science"].some((slug) => c.slug.includes(slug))
      : ["fullstack", "webdev", "dsa"].some((slug) => c.slug.includes(slug))
  ).slice(0, 3)

  // Recommended opportunities
  const recommendedOpportunities = MARKETPLACE_OPPORTUNITIES.slice(0, 3)

  return (
    <div
      data-testid="career-goal-section"
      className={`space-y-8 ${className}`}
    >
      {/* ── TOP HERO: TARGET ROLE & READINESS ── */}
      <div className="rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/5 p-6 sm:p-8 lg:p-10 shadow-xs space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-border/60">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20 text-xs font-mono font-bold uppercase">
                Active Career Target
              </span>
              <span className="text-xs font-mono text-muted-foreground">
                Calibrated against 2026 hiring benchmarks
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-2xl sm:text-3xl font-sans font-bold text-foreground">
                Target Role: <strong className="text-primary font-bold">{targetRole}</strong>
              </h2>

              <select
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                aria-label="Select Target Role"
                className="text-xs font-mono py-1.5 px-3.5 rounded-full bg-secondary border border-border text-foreground focus:outline-hidden focus:border-primary cursor-pointer shadow-2xs"
              >
                <option value="AI Engineer">AI Engineer</option>
                <option value="Full Stack Systems Architect">Full Stack Systems Architect</option>
                <option value="Cloud & DevOps Lead">Cloud &amp; DevOps Lead</option>
                <option value="Data Infrastructure Engineer">Data Infrastructure Engineer</option>
              </select>
            </div>

            <p className="text-xs sm:text-sm text-muted-foreground max-w-2xl leading-relaxed">
              Design, optimize, and deploy production foundation model pipelines, RAG systems, and autonomous agent loops.
            </p>
          </div>

          {/* Current Readiness Gauge */}
          <div className="flex items-center gap-5 p-5 rounded-2xl bg-card border border-border shrink-0 shadow-2xs">
            <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center rounded-full border-4 border-primary/20">
              <div
                className="absolute inset-0 rounded-full border-4 border-primary transition-all duration-700"
                style={{
                  clipPath: `polygon(0 0, 100% 0, 100% 100%, 0 ${100 - readinessScore}%)`,
                }}
              />
              <span className="text-xl sm:text-2xl font-bold font-mono text-foreground">
                {readinessScore}%
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Current Readiness
              </div>
              <div className="text-sm font-bold text-foreground">
                Tier-1 Qualified (Level 3)
              </div>
              <div className="text-[11px] font-mono text-primary font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>5 of 9 Core Skills Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── SKILLS REQUIRED vs SKILLS OWNED ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Skills Required */}
          <div className="p-5 rounded-2xl bg-secondary/40 border border-border/80 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-primary" />
                <span>Skills Required for {targetRole}</span>
              </h3>
              <span className="text-[11px] font-mono text-muted-foreground">
                {skillsRequired.length} Skills Total
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {skillsRequired.map((skill) => {
                const isOwned = skillsOwned.includes(skill)
                return (
                  <span
                    key={skill}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono border ${
                      isOwned
                        ? "bg-card text-foreground border-primary/30"
                        : "bg-secondary text-muted-foreground border-border/60"
                    }`}
                  >
                    <span>{skill}</span>
                    {isOwned && <CheckCircle2 className="w-3 h-3 text-primary" />}
                  </span>
                )
              })}
            </div>
          </div>

          {/* Skills Owned */}
          <div className="p-5 rounded-2xl bg-primary/5 border border-primary/20 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-primary dark:text-sky-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Skills Owned (Mastered)</span>
              </h3>
              <span className="text-[11px] font-mono text-primary dark:text-sky-400 font-bold">
                {skillsOwned.length} Verified
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {skillsOwned.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-card text-foreground border border-primary/30 text-xs font-mono shadow-2xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                  <span className="font-semibold">{skill} ✓</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── SKILL GAPS ── */}
        <div className="p-5 rounded-2xl bg-card border border-border space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border/60">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-rose-500 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>Identified Skill Gaps</span>
            </h3>
            <span className="text-xs font-mono text-muted-foreground">
              Prioritized by industry hiring impact
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {skillGaps.map((gap) => (
              <div
                key={gap.name}
                className="p-3.5 rounded-xl border border-border/70 bg-secondary/30 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-foreground">{gap.name}</span>
                  <span
                    className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                      gap.severity === "Critical"
                        ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                        : "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                    }`}
                  >
                    {gap.severity}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-muted-foreground">Current: {gap.current}%</span>
                    <span className="text-foreground font-bold">Target: {gap.target}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${gap.current}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── RECOMMENDED LEARNING ── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-border/60">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-primary" />
            <h3 className="text-lg font-bold font-sans text-foreground">
              Recommended Learning Tracks
            </h3>
          </div>
          <Link
            href="/learn"
            className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
          >
            <span>Explore All Tracks</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendedCourses.map((course) => (
            <div
              key={course.id || course.slug}
              className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-colors shadow-2xs flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono font-bold uppercase">
                    {course.category}
                  </span>
                  <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{course.duration_hours || 40}h</span>
                  </span>
                </div>
                <h4 className="text-base font-bold text-foreground leading-snug line-clamp-2">
                  {course.title}
                </h4>
                <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="pt-3 border-t border-border/60 flex items-center justify-between">
                <span className="text-xs font-mono text-primary font-semibold">
                  Closes {isAIEngineer ? "AI & ML" : "Systems"} Gap
                </span>
                <Link
                  href={`/courses/${course.slug}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-bold hover:bg-primary-hover transition-colors shadow-2xs"
                >
                  <span>Start Track</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── RECOMMENDED OPPORTUNITIES ── */}
      <section className="space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-border/60">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            <h3 className="text-lg font-bold font-sans text-foreground">
              Recommended Opportunities Matching Target Role
            </h3>
          </div>
          <Link
            href="/discover"
            className="text-xs font-mono text-primary hover:underline flex items-center gap-1"
          >
            <span>Browse Discovery Hub</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendedOpportunities.map((opp) => {
            const orgName = opp.organizer?.name || opp.company?.name || "Verified Partner"
            const { text: deadlineText } = formatDeadlineCountdown(
              opp.registration_deadline || opp.application_deadline
            )
            const detailUrl = `/opportunities/${opp.slug || opp.id}`

            return (
              <div
                key={opp.id}
                className="p-5 rounded-2xl border border-border/80 bg-card hover:border-primary/40 transition-colors shadow-2xs flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-mono truncate max-w-[150px]">
                      {orgName}
                    </span>
                    <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-secondary text-foreground uppercase">
                      {opp.mode}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-foreground line-clamp-2">
                    {opp.title}
                  </h4>

                  <div className="flex flex-wrap gap-1">
                    {(opp.skills || ["Python", "PyTorch"]).slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-0.5 rounded-full bg-secondary/80 text-[10px] font-mono text-foreground"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between text-xs">
                  <span className="text-[11px] font-mono text-muted-foreground">
                    {deadlineText}
                  </span>
                  <Link
                    href={detailUrl}
                    className="inline-flex items-center gap-1 text-primary font-bold hover:underline"
                  >
                    <span>Apply</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
