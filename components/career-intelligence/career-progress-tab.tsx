"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  TrendingUp,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ArrowRight,
  BookOpen,
  Code2,
  Calendar,
  Sparkles,
  Layers,
  ChevronRight,
  Clock,
  Target,
  FileText,
  ShieldCheck,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"
import type { CareerGapMapNode } from "@/types/career-intelligence-system"

export function CareerProgressTab() {
  const {
    readiness,
    progressHistory,
    gapMap,
    personalizedPath,
    weeklyBrief,
    setActiveTab,
  } = useCareerIntelligenceStore()

  const [selectedNodeId, setSelectedNodeId] = useState<string>(gapMap[0]?.id || "")

  const activeNode = gapMap.find((n) => n.id === selectedNodeId) || gapMap[0]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider uppercase bg-primary/10 text-primary border border-primary/20">
              Trajectory & Growth Map
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              Continuous Loop: Learn → Project → Resume → Progress
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-1.5 font-display">
            Career Progress & Competency Gap Map
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Track your month-over-month trajectory, trace your dynamic learning path toward {readiness.targetRole}, and diagnose active competency gaps with verified evidence.
          </p>
        </div>

        {/* Readiness Badge */}
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-card border border-border flex items-center gap-3">
            <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-mono font-extrabold text-lg">
              {readiness.overallScore}
            </div>
            <div>
              <div className="text-xs font-bold text-foreground">
                Readiness Index
              </div>
              <div className="text-[11px] text-primary font-mono font-semibold">
                +{readiness.monthlyChange} pts this month
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 1: WEEKLY CAREER BRIEF */}
      <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="size-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground font-mono">
              Your Weekly Career Update ({weeklyBrief.weekDateRange})
            </h3>
          </div>
          <span className="text-xs font-mono text-primary font-bold">
            Executive Summary
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left: What Was Accomplished */}
          <div className="md:col-span-7 space-y-2.5">
            <span className="text-xs font-mono uppercase text-muted-foreground font-bold">
              Accomplishments Logged This Week:
            </span>
            <div className="space-y-1.5">
              {weeklyBrief.completedAchievements.map((item, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-lg bg-primary/5 border border-primary/10 text-xs text-foreground flex items-center gap-2.5"
                >
                  <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Key Observation & Next Action */}
          <div className="md:col-span-5 flex flex-col justify-between p-4 rounded-xl bg-muted/30 border border-border space-y-3">
            <div>
              <span className="text-xs font-mono uppercase text-amber-500 font-bold flex items-center gap-1.5">
                <AlertTriangle className="size-3.5" />
                Strategic Observation
              </span>
              <p className="text-xs text-foreground/90 mt-1.5 leading-relaxed">
                {weeklyBrief.keyGapObservation}
              </p>
            </div>

            <div className="pt-2 border-t border-border/50">
              <span className="text-[10px] font-mono uppercase text-muted-foreground font-bold">
                Recommended Next Step:
              </span>
              <p className="text-xs font-semibold text-foreground mt-0.5">
                {weeklyBrief.recommendedNextAction}
              </p>

              <Link
                href={weeklyBrief.actionHref}
                className="mt-3 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all inline-flex items-center gap-1.5"
              >
                <span>Execute Recommendation</span>
                <ArrowRight className="size-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION 2: MONTHLY TRAJECTORY & METRICS DELTAS */}
      <div className="p-6 rounded-2xl bg-card border border-border space-y-5">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="size-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground font-mono">
              Monthly Trajectory Breakdown
            </h3>
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            3-Month Continuous Growth
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {progressHistory.map((item, idx) => (
            <div
              key={item.month}
              className={`p-4 rounded-xl border flex flex-col justify-between ${
                idx === progressHistory.length - 1
                  ? "bg-primary/5 border-primary/30"
                  : "bg-muted/20 border-border/70"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-foreground">
                    {item.month}
                  </span>
                  <span className="text-base font-extrabold font-mono text-primary">
                    {item.readinessScore} / 100
                  </span>
                </div>

                <div className="mt-4 space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Skills Gained:</span>
                    <span className="text-primary font-bold">+{item.skillsGained}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Projects Added:</span>
                    <span className="text-foreground font-bold">+{item.projectsCompleted}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Resume Delta:</span>
                    <span className="text-primary font-bold">+{item.resumeDelta} pts</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/40">
                    <span className="text-muted-foreground">Job Match Delta:</span>
                    <span className="text-primary font-bold">+{item.jobMatchDelta}%</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Courses Completed:</span>
                    <span className="text-foreground font-bold">+{item.coursesCompleted}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: VISUAL CAREER GAP MAP (Tree Navigation) */}
      <div className="p-6 rounded-2xl bg-card border border-border space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <GitBranch className="size-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground font-mono">
              Competency Gap Map: {readiness.targetRole}
            </h3>
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            Click any node to inspect evidence &amp; learning paths
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Tree Nodes List */}
          <div className="lg:col-span-5 space-y-2">
            <div className="text-[11px] font-mono uppercase text-muted-foreground font-bold pb-1">
              Required Core Competencies ({gapMap.length})
            </div>

            {gapMap.map((node) => {
              const isSelected = activeNode.id === node.id
              return (
                <div
                  key={node.id}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "bg-card border-primary ring-1 ring-primary/40"
                      : "bg-card/70 border-border hover:bg-card"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {node.status === "mastered" ? (
                      <CheckCircle2 className="size-4 text-primary shrink-0" />
                    ) : node.status === "developing" ? (
                      <AlertTriangle className="size-4 text-amber-500 shrink-0" />
                    ) : (
                      <XCircle className="size-4 text-muted-foreground shrink-0" />
                    )}
                    <span className="text-xs font-semibold text-foreground">
                      {node.name}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded capitalize ${
                      node.status === "mastered"
                        ? "bg-primary/10 text-primary font-bold"
                        : node.status === "developing"
                        ? "bg-amber-500/10 text-amber-500 font-bold"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {node.status}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Right: Selected Node Inspection Box */}
          {activeNode && (
            <div className="lg:col-span-7 p-5 rounded-xl bg-muted/20 border border-border space-y-4">
              <div className="flex items-center justify-between border-b border-border/50 pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-primary font-bold">
                    Competency Details
                  </span>
                  <h4 className="text-base font-bold text-foreground">
                    {activeNode.name}
                  </h4>
                </div>
                <span
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold capitalize ${
                    activeNode.status === "mastered"
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : activeNode.status === "developing"
                      ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                      : "bg-muted text-muted-foreground border border-border"
                  }`}
                >
                  {activeNode.status}
                </span>
              </div>

              {/* Evidence Level */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold">
                  Current Profile Evidence:
                </span>
                <p className="text-xs text-foreground bg-card p-2.5 rounded-lg border border-border/60">
                  {activeNode.evidenceLevel}
                </p>
              </div>

              {/* Job Relevance */}
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold">
                  Hiring Market Demand:
                </span>
                <p className="text-xs text-muted-foreground">
                  {activeNode.targetJobRelevance}
                </p>
              </div>

              {/* Related Courses */}
              {activeNode.relatedCourses.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold flex items-center gap-1">
                    <BookOpen className="size-3 text-primary" />
                    Related ASCI Courses:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.relatedCourses.map((c, i) => (
                      <Link
                        key={i}
                        href={c.href}
                        className="px-2.5 py-1 rounded bg-card border border-border hover:border-primary text-xs font-medium text-foreground flex items-center gap-1 transition-all"
                      >
                        <span>{c.title}</span>
                        <ChevronRight className="size-3 text-muted-foreground" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Projects */}
              {activeNode.relatedProjects.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="text-[11px] font-mono uppercase text-muted-foreground font-bold flex items-center gap-1">
                    <Code2 className="size-3 text-primary" />
                    Reinforcing Guided Projects:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeNode.relatedProjects.map((p, i) => (
                      <Link
                        key={i}
                        href={p.href}
                        className="px-2.5 py-1 rounded bg-card border border-border hover:border-primary text-xs font-medium text-foreground flex items-center gap-1 transition-all"
                      >
                        <span>{p.title}</span>
                        <ChevronRight className="size-3 text-muted-foreground" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* SECTION 4: 10-STEP PERSONALIZED LEARNING PATH */}
      <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <div className="flex items-center gap-2">
            <Layers className="size-4 text-primary" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-foreground font-mono">
              Dynamic 10-Step Career Learning Path
            </h3>
          </div>
          <span className="text-xs font-mono text-primary font-bold">
            5 of 10 Mastered (50%)
          </span>
        </div>

        <div className="space-y-2">
          {personalizedPath.map((step) => {
            const isDone = step.status === "completed"
            const isInProg = step.status === "in_progress"
            return (
              <div
                key={step.step}
                className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all ${
                  isDone
                    ? "bg-primary/5 border-primary/20"
                    : isInProg
                    ? "bg-card border-primary ring-1 ring-primary/40"
                    : "bg-card/50 border-border/60 opacity-80"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`size-7 rounded-lg flex items-center justify-center font-mono text-xs font-bold ${
                      isDone
                        ? "bg-primary text-primary-foreground"
                        : isInProg
                        ? "bg-primary/20 text-primary border border-primary/30"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {isDone ? "✓" : step.step}
                  </div>

                  <div>
                    <div className="text-xs font-bold text-foreground flex items-center gap-2">
                      <span>{step.title}</span>
                      {isInProg && (
                        <span className="px-1.5 py-0.2 rounded text-[10px] font-mono bg-primary text-primary-foreground font-bold">
                          Active
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {step.skills.map((s, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.2 rounded bg-muted text-[10px] font-mono text-muted-foreground"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  {step.estimatedTime && (
                    <span className="text-xs font-mono text-muted-foreground">
                      {step.estimatedTime}
                    </span>
                  )}

                  {step.href && (
                    <Link
                      href={step.href}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all flex items-center gap-1 ${
                        isDone
                          ? "bg-card border border-border text-foreground hover:bg-muted"
                          : isInProg
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-muted text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      <span>{isDone ? "Review" : "Continue"}</span>
                      <ChevronRight className="size-3" />
                    </Link>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
