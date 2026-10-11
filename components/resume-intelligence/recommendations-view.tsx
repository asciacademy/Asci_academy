"use client"

import React, { useState } from "react"
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Filter,
  Check,
  Zap,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import type { PrioritizedRecommendation } from "@/types/recommendation"

export function RecommendationsView() {
  const {
    allRecommendations,
    topRecommendations,
    setActiveView,
    selectBullet,
    document,
  } = useResumeIntelligenceStore()

  const [filterPriority, setFilterPriority] = useState<string>("all")

  const filtered =
    filterPriority === "all"
      ? allRecommendations
      : allRecommendations.filter((r) => r.priority === filterPriority)

  const handleExecuteRecommendation = (rec: PrioritizedRecommendation) => {
    if (rec.targetBulletId && document.projects[0]) {
      const targetProj =
        document.projects.find((p) => p.id === rec.targetItemId) || document.projects[0]
      const targetBullet =
        targetProj.bullets.find((b) => b.id === rec.targetBulletId) || targetProj.bullets[0]
      selectBullet({
        section: "projects",
        itemId: targetProj.id,
        bulletId: targetBullet.id,
        text: targetBullet.text,
        analysis: targetBullet.analysis,
      })
      setActiveView("workspace")
    } else {
      setActiveView("workspace")
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-8 max-w-5xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary font-semibold uppercase tracking-wider mb-2">
            <Sliders className="size-3.5" />
            <span>Decision Support System</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Recommendation Center
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mt-1">
            Prioritized actions ranked by <code className="text-xs bg-muted px-1.5 py-0.5 rounded font-mono">Impact × Relevance × Confidence ÷ Effort</code>.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1.5 bg-muted/50 p-1 rounded-xl border border-border/60 text-xs">
          <button
            onClick={() => setFilterPriority("all")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              filterPriority === "all"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Actions ({allRecommendations.length})
          </button>
          <button
            onClick={() => setFilterPriority("HIGH IMPACT")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              filterPriority === "HIGH IMPACT"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            High Impact
          </button>
          <button
            onClick={() => setFilterPriority("MEDIUM")}
            className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
              filterPriority === "MEDIUM"
                ? "bg-background text-foreground shadow-xs font-semibold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Medium
          </button>
        </div>
      </div>

      {/* TOP 3 SUMMARY BANNER */}
      <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
            Highest Leverage Focus (Top 3 Recommendations)
          </div>
          <span className="text-[11px] text-muted-foreground font-mono">
            Optimized for 6-second recruiter scans
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {topRecommendations.map((r, i) => (
            <div
              key={r.id}
              onClick={() => handleExecuteRecommendation(r)}
              className="p-3 rounded-xl bg-card border border-border/70 hover:border-primary/50 cursor-pointer transition-all space-y-1 text-xs"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground">
                <span>0{i + 1} · {r.priority}</span>
                <span>Effort: {r.effort}</span>
              </div>
              <div className="font-semibold text-foreground line-clamp-1">{r.title}</div>
              <div className="text-[11px] text-muted-foreground line-clamp-2">{r.problem}</div>
            </div>
          ))}
        </div>
      </div>

      {/* FULL DETAILED RECOMMENDATIONS LIST */}
      <div className="space-y-4">
        {filtered.map((rec) => (
          <div
            key={rec.id}
            className="p-5 rounded-2xl border border-border bg-card shadow-xs space-y-4 text-xs transition-all hover:border-border"
          >
            {/* Top row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="font-mono font-bold text-sm text-primary">
                  0{rec.rank}
                </span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    rec.priority === "HIGH IMPACT"
                      ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {rec.priority}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground font-mono text-[11px]">
                  Category: {rec.category}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
                <span>Impact: <strong className="text-foreground">{rec.impact}</strong></span>
                <span>•</span>
                <span>Effort: <strong className="text-foreground">{rec.effort}</strong></span>
                <span>•</span>
                <span>Confidence: <strong className="text-foreground">{rec.confidence}</strong></span>
              </div>
            </div>

            {/* Title & Problem */}
            <div>
              <h3 className="text-sm font-bold text-foreground">{rec.title}</h3>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                {rec.problem}
              </p>
            </div>

            {/* Evidence & Why it Matters Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 p-3.5 rounded-xl bg-muted/40 border border-border/60">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Why This Matters
                </span>
                <p className="text-[11.5px] text-foreground leading-relaxed">
                  {rec.whyItMatters}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                  Concrete Evidence Detected
                </span>
                <p className="text-[11.5px] font-mono text-muted-foreground leading-relaxed">
                  {rec.evidence}
                </p>
              </div>
            </div>

            {/* Suggested Action & Expected Effect */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <div className="space-y-0.5 max-w-xl">
                <div className="text-[11.5px] text-foreground font-medium">
                  <span className="text-primary font-bold">Suggested Action: </span>
                  {rec.suggestedAction}
                </div>
                <div className="text-[10px] font-mono text-muted-foreground">
                  Expected effect: {rec.expectedEffect}
                </div>
              </div>

              <button
                onClick={() => handleExecuteRecommendation(rec)}
                className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-all shadow-xs shrink-0"
              >
                <span>{rec.quickActionLabel}</span>
                <ArrowRight className="size-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
