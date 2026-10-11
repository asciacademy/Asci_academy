"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Sliders,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  BookOpen,
  Code2,
  FileText,
  Briefcase,
  UserCheck,
  Calendar,
  ShieldCheck,
  Star,
  Layers,
  ChevronRight,
  ExternalLink,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"

type CategoryFilter = "all" | "resume" | "learning" | "projects" | "career" | "profile"

export function CareerRecommendationsCenterTab() {
  const {
    recommendedCourses,
    recommendedProjects,
    topImprovements,
    actionPlan,
    markDayTaskDone,
    applyCourseSkillsToResume,
    setActiveTab,
  } = useCareerIntelligenceStore()

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("all")
  const [syncedCourses, setSyncedCourses] = useState<Record<string, boolean>>({})

  const handleSyncCourse = (courseId: string) => {
    applyCourseSkillsToResume(courseId)
    setSyncedCourses((prev) => ({ ...prev, [courseId]: true }))
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider uppercase bg-primary/10 text-primary border border-primary/20">
              Prioritized Execution
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              Formula: Job Demand × Skill Gap × Career Relevance
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-1.5 font-display">
            Career Recommendation Engine
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            High-leverage actions to maximize your hiring readiness. Every recommendation explains the exact evidence, expected effort, and target role impact before you commit time.
          </p>
        </div>

        {/* Category Pill Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "all", label: "All Actions" },
              { id: "learning", label: "Learning", icon: BookOpen },
              { id: "projects", label: "Projects", icon: Code2 },
              { id: "resume", label: "Resume", icon: FileText },
              { id: "career", label: "Applications", icon: Briefcase },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* SECTION 1: 7-DAY EXECUTION PLAN (Your Next 7 Days) */}
      <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Calendar className="size-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground font-mono">
              Your Next 7 Days Execution Plan
            </h3>
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            {actionPlan.filter((d) => d.status === "done").length} of 7 Completed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {actionPlan.map((item) => {
            const isDone = item.status === "done"
            const isNext = item.status === "next"
            return (
              <div
                key={item.dayOfWeek}
                className={`p-3 rounded-xl border flex flex-col justify-between min-h-[130px] transition-all ${
                  isDone
                    ? "bg-primary/5 border-primary/20 text-foreground"
                    : isNext
                    ? "bg-card border-primary ring-1 ring-primary/40"
                    : "bg-card/60 border-border/70 text-muted-foreground"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span
                      className={`font-bold ${
                        isNext ? "text-primary font-extrabold" : "text-muted-foreground"
                      }`}
                    >
                      {item.dayOfWeek}
                    </span>
                    <button
                      onClick={() => markDayTaskDone(item.dayOfWeek)}
                      title={isDone ? "Completed" : "Mark as done"}
                      className={`size-5 rounded flex items-center justify-center transition-colors ${
                        isDone
                          ? "bg-primary text-primary-foreground"
                          : "border border-border hover:border-primary text-transparent hover:text-muted-foreground"
                      }`}
                    >
                      <CheckCircle2 className="size-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-foreground font-medium mt-2 leading-snug">
                    {item.task}
                  </p>
                </div>

                <div className="pt-2 text-[10px] font-mono flex items-center justify-between">
                  <span className="uppercase text-muted-foreground">
                    {item.category}
                  </span>
                  {item.href && (
                    <Link
                      href={item.href}
                      className="text-primary hover:underline flex items-center gap-0.5"
                    >
                      <span>Go</span>
                      <ChevronRight className="size-2.5" />
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* SECTION 2: LEARNING RECOMMENDATIONS (Job Demand × Skill Gap Priority) */}
      {(activeCategory === "all" || activeCategory === "learning") && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground font-display flex items-center gap-2">
              <BookOpen className="size-4 text-primary" />
              Prioritized Curriculum Paths
            </h3>
            <span className="text-xs font-mono text-muted-foreground">
              Based on 12 matched engineering descriptions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedCourses.map((course, idx) => {
              const isSynced = syncedCourses[course.id]
              return (
                <div
                  key={course.id}
                  className="p-5 rounded-xl bg-card border border-border/80 flex flex-col justify-between hover:border-primary/50 transition-all"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-primary/10 text-primary border border-primary/20">
                        Rank #{idx + 1} • {course.relevance}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        ~{course.estimatedHours} hrs
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-foreground leading-snug">
                      {course.title}
                    </h4>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {course.whyRecommended}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {course.skillsTaught.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded bg-muted text-[10px] font-mono text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Course-to-Resume Connection Callout */}
                    {course.resumeConnectSuggestion && (
                      <div className="p-3 rounded-lg bg-primary/5 border border-primary/15 text-xs text-foreground space-y-1.5 mt-2">
                        <div className="font-semibold text-primary flex items-center gap-1 font-mono text-[11px]">
                          <FileText className="size-3" />
                          Resume Connection
                        </div>
                        <p className="text-muted-foreground text-[11px] leading-relaxed">
                          {course.resumeConnectSuggestion.recommendedBulletAddition}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between gap-2">
                    <Link
                      href={course.actionHref}
                      className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all flex items-center gap-1.5"
                    >
                      <span>Start Course</span>
                      <ArrowRight className="size-3" />
                    </Link>

                    {course.resumeConnectSuggestion && (
                      <button
                        onClick={() => handleSyncCourse(course.id)}
                        disabled={isSynced}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                          isSynced
                            ? "bg-primary/10 text-primary border-primary/20 cursor-default"
                            : "bg-card border-border hover:bg-muted text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {isSynced ? "✓ Synced" : "Sync Skills"}
                      </button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* SECTION 3: PROJECT RECOMMENDATIONS (Bridge to Production Proof) */}
      {(activeCategory === "all" || activeCategory === "projects") && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground font-display flex items-center gap-2">
              <Code2 className="size-4 text-primary" />
              Recommended Guided Engineering Projects
            </h3>
            <span className="text-xs font-mono text-muted-foreground">
              Learning → Practice → Project → Resume → Job
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedProjects.map((project) => (
              <div
                key={project.id}
                className="p-5 rounded-xl bg-card border border-border/80 flex flex-col justify-between hover:border-primary/50 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-muted text-foreground border border-border">
                      {project.category}
                    </span>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {[...Array(project.careerValueStars)].map((_, i) => (
                        <Star key={i} className="size-3 fill-amber-500 text-amber-500" />
                      ))}
                      <span className="text-[10px] font-mono text-muted-foreground ml-1">
                        Career Value
                      </span>
                    </div>
                  </div>

                  <h4 className="text-base font-bold text-foreground">
                    {project.title}
                  </h4>
                  <p className="text-xs text-muted-foreground font-mono">
                    {project.tagline}
                  </p>

                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {project.whyRecommended}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold">
                      Skills Evidenced:
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {project.skillsDeveloped.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded bg-muted text-[10px] font-mono text-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Sample verified bullet */}
                  <div className="p-3 rounded-lg bg-muted/40 border border-border/60 text-xs space-y-1">
                    <span className="text-[10px] font-mono uppercase text-muted-foreground font-bold">
                      Target Resume Bullet:
                    </span>
                    <p className="text-[11px] text-foreground font-mono leading-relaxed">
                      &quot;{project.sampleResumeBullet}&quot;
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-border/60 flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground">
                    Est. {project.estimatedHours} ({project.milestonesCount} Milestones)
                  </span>
                  <Link
                    href={project.actionHref}
                    className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all flex items-center gap-1.5"
                  >
                    <span>Start Project</span>
                    <ArrowRight className="size-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 4: RESUME & CRITICAL IMPROVEMENTS */}
      {(activeCategory === "all" || activeCategory === "resume") && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-foreground font-display flex items-center gap-2">
              <FileText className="size-4 text-primary" />
              High-Impact Resume Improvements
            </h3>
            <span className="text-xs font-mono text-muted-foreground">
              Directly lifts Technical & Impact dimensions
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {topImprovements.map((imp) => (
              <div
                key={imp.id}
                className="p-5 rounded-xl bg-card border border-border/80 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="font-mono text-xs text-primary font-bold">
                    0{imp.rank} Priority
                  </div>
                  <h4 className="text-sm font-bold text-foreground">
                    {imp.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {imp.whyItMatters}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-border/60">
                  <Link
                    href={imp.actionHref || "/career/resume-analyzer"}
                    className="w-full px-3 py-1.5 rounded-lg bg-card border border-border text-foreground hover:bg-muted text-xs font-semibold text-center transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>{imp.actionLabel}</span>
                    <ChevronRight className="size-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 5: APPLICATION PREPARATION (Option A vs B) */}
      {(activeCategory === "all" || activeCategory === "career") && (
        <div className="p-6 rounded-2xl bg-primary/5 border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-foreground font-display">
              Ready to Submit Target Applications?
            </h4>
            <p className="text-xs text-muted-foreground max-w-xl">
              Your overall profile readiness is currently <strong>82/100</strong>. Google SWE Intern and Gravit AI Labs applications are within your competitive hiring threshold.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveTab("jobs")}
              className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all"
            >
              Open Job Matcher
            </button>
            <button
              onClick={() => setActiveTab("internships")}
              className="px-4 py-2 rounded-lg border border-border bg-card text-foreground hover:bg-muted text-xs font-semibold transition-all"
            >
              Review Internships
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
