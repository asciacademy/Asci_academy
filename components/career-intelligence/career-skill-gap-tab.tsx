"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Plus,
  ArrowRight,
  BookOpen,
  FolderGit2,
  Sparkles,
  Zap,
  Check,
  Star,
  ExternalLink,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"

export function CareerSkillGapTab() {
  const {
    skills,
    recommendedCourses,
    recommendedProjects,
    applyCourseSkillsToResume,
    setActiveTab,
  } = useCareerIntelligenceStore()

  const [filterCategory, setFilterCategory] = useState<string>("all")
  const [syncedCourses, setSyncedCourses] = useState<Record<string, boolean>>({})

  const strongSkills = skills.filter((s) => s.level === "strong_evidence" || s.level === "proficient")
  const developingSkills = skills.filter((s) => s.level === "developing")
  const missingSkills = skills.filter((s) => s.level === "not_detected" || s.level === "weak_evidence")

  const handleSyncCourse = (courseId: string) => {
    applyCourseSkillsToResume(courseId)
    setSyncedCourses((prev) => ({ ...prev, [courseId]: true }))
  }

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-200">
      {/* Header */}
      <div className="border-b border-border/80 pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary font-semibold uppercase tracking-wider">
          <GitBranch className="size-3.5" />
          <span>Continuous Skill Graph</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Skill Gap Analysis &amp; Learning-to-Resume Engine
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          ASCI links your verified skills to courses, guided projects, and real resume bullets. Zero keyword fabrication.
        </p>
      </div>

      {/* 1. SKILL PROFILE TRIAGE MATRIX */}
      <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Target Competency Profile
            </div>
            <h2 className="text-lg font-bold text-foreground">Backend &amp; Systems Engineering</h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">
              {strongSkills.length} Strong
            </span>
            <span className="px-2 py-0.5 rounded bg-muted text-foreground">
              {developingSkills.length} Developing
            </span>
            <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
              {missingSkills.length} Missing / Weak
            </span>
          </div>
        </div>

        {/* 3 Columns: Strong vs Developing vs Missing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* STRONG SKILLS */}
          <div className="p-4 rounded-xl bg-muted/30 border border-border/60 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-border/60">
              <span className="font-mono text-xs uppercase font-bold text-primary flex items-center gap-1.5">
                <CheckCircle2 className="size-3.5" />
                <span>Strong Evidence ({strongSkills.length})</span>
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">Verified</span>
            </div>
            <div className="space-y-2">
              {strongSkills.map((s) => (
                <div key={s.id} className="p-2 rounded-lg bg-card border border-border/50 text-xs space-y-1">
                  <div className="flex justify-between items-center font-bold text-foreground">
                    <span>{s.name}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{s.category}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground line-clamp-2 leading-tight">
                    {s.evidenceNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* DEVELOPING SKILLS */}
          <div className="p-4 rounded-xl bg-muted/30 border border-border/60 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-border/60">
              <span className="font-mono text-xs uppercase font-bold text-foreground flex items-center gap-1.5">
                <HelpCircle className="size-3.5 text-muted-foreground" />
                <span>Developing ({developingSkills.length})</span>
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">Partial Proof</span>
            </div>
            <div className="space-y-2">
              {developingSkills.map((s) => (
                <div key={s.id} className="p-2 rounded-lg bg-card border border-border/50 text-xs space-y-1">
                  <div className="flex justify-between items-center font-bold text-foreground">
                    <span>{s.name}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">{s.category}</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground line-clamp-2 leading-tight">
                    {s.evidenceNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* MISSING / WEAK EVIDENCE SKILLS */}
          <div className="p-4 rounded-xl bg-muted/30 border border-border/60 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-border/60">
              <span className="font-mono text-xs uppercase font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1.5">
                <AlertTriangle className="size-3.5 text-amber-500" />
                <span>Missing / Weak ({missingSkills.length})</span>
              </span>
              <span className="text-[10px] font-mono text-amber-600 dark:text-amber-400">Target Gap</span>
            </div>
            <div className="space-y-2">
              {missingSkills.map((s) => (
                <div key={s.id} className="p-2 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs space-y-1">
                  <div className="flex justify-between items-center font-bold text-foreground">
                    <span>{s.name}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">In {s.jobDemandFrequency} Jobs</span>
                  </div>
                  <p className="text-[10px] text-muted-foreground line-clamp-2 leading-tight">
                    {s.evidenceNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 2. COURSE RECOMMENDATION ENGINE (PRIORITIZED) */}
      <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Dynamic Curricular Routing
            </div>
            <h2 className="text-lg font-bold text-foreground">
              Prioritized Course Recommendations
            </h2>
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            Rank = Job Demand × Skill Gap × Role Relevance
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendedCourses.map((crs) => {
            const isSynced = syncedCourses[crs.id]
            return (
              <div
                key={crs.id}
                className="p-5 rounded-2xl border border-border/80 bg-muted/20 flex flex-col justify-between space-y-4 text-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-primary/10 text-primary">
                      {crs.relevance} Priority
                    </span>
                    <span className="text-muted-foreground font-mono text-[11px]">
                      {crs.estimatedHours} hrs
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-foreground leading-snug">
                    {crs.title}
                  </h3>

                  <p className="text-[11px] text-muted-foreground leading-relaxed">
                    {crs.whyRecommended}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {crs.skillsTaught.map((sk, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-muted text-[10px] font-mono text-foreground"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>

                  {/* Course -> Resume Connection Card */}
                  {crs.resumeConnectSuggestion && (
                    <div className="p-3 rounded-xl bg-card border border-border/60 text-[10px] space-y-1.5">
                      <div className="font-semibold text-foreground flex items-center gap-1">
                        <Sparkles className="size-3 text-primary" />
                        <span>Resume Update Link:</span>
                      </div>
                      <p className="text-muted-foreground">
                        {crs.resumeConnectSuggestion.recommendedBulletAddition}
                      </p>
                      <button
                        onClick={() => handleSyncCourse(crs.id)}
                        disabled={isSynced}
                        className={`w-full py-1 rounded text-[10px] font-semibold transition-colors ${
                          isSynced
                            ? "bg-primary/20 text-primary cursor-default"
                            : "bg-muted hover:bg-primary hover:text-primary-foreground text-foreground"
                        }`}
                      >
                        {isSynced ? "✓ Synced to Career Profile" : "+ Add Course Skills to Profile"}
                      </button>
                    </div>
                  )}
                </div>

                <div className="pt-2 border-t border-border/60">
                  <Link
                    href={crs.actionHref}
                    className="w-full py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Start Course</span>
                    <ArrowRight className="size-3.5" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* 3. COURSE -> GUIDED PROJECT RECOMMENDATION (LEARNING -> PRACTICE -> PROJECT) */}
      <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Proof-of-Competency Production
            </div>
            <h2 className="text-lg font-bold text-foreground">
              Recommended Guided Engineering Projects
            </h2>
          </div>
          <span className="text-xs text-muted-foreground">
            Bridges learning modules into verifiable GitHub repositories
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
          {recommendedProjects.map((proj) => (
            <div
              key={proj.id}
              className="p-5 rounded-2xl border border-border/80 bg-muted/20 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-primary/10 text-primary font-bold">
                    {proj.category}
                  </span>
                  <div className="flex items-center text-amber-500 gap-0.5">
                    {[...Array(proj.careerValueStars)].map((_, i) => (
                      <Star key={i} className="size-3 fill-amber-500" />
                    ))}
                    <span className="text-[10px] font-mono ml-1 text-muted-foreground">Career Value</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-foreground">{proj.title}</h3>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
                    {proj.tagline}
                  </p>
                </div>

                <p className="text-[11.5px] text-foreground leading-relaxed">
                  <strong className="text-primary">Why: </strong>
                  {proj.whyRecommended}
                </p>

                <div className="flex flex-wrap gap-1">
                  {proj.skillsDeveloped.map((sk, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-muted text-[10px] font-mono text-foreground"
                    >
                      {sk}
                    </span>
                  ))}
                </div>

                {/* Sample Resume Bullet Provided Once Built */}
                <div className="p-3 rounded-xl bg-card border border-border/60 text-[11px] space-y-1">
                  <span className="text-[10px] font-mono uppercase text-muted-foreground font-semibold">
                    Sample Output Resume Bullet:
                  </span>
                  <p className="font-mono text-muted-foreground leading-relaxed text-[10.5px]">
                    &ldquo;{proj.sampleResumeBullet}&rdquo;
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-border/60">
                <Link
                  href={proj.actionHref}
                  className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-primary/90 transition-all"
                >
                  <span>Start Guided Project ({proj.milestonesCount} Milestones)</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
