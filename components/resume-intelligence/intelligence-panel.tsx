"use client"

import React from "react"
import {
  ShieldCheck,
  Target,
  ArrowRight,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Info,
  ExternalLink,
  Wrench,
  FileCheck,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import type { QualityDimensionScore } from "@/types/ats"

export function IntelligencePanel() {
  const {
    atsReport,
    jobMatchReport,
    qualityReport,
    topRecommendations,
    setSelectedScoreDetail,
    setActiveView,
    activeTargetJob,
    selectBullet,
    document,
  } = useResumeIntelligenceStore()

  return (
    <aside className="w-full flex flex-col h-full bg-card/60 border-l border-border/80 select-none overflow-y-auto">
      {/* Header */}
      <div className="p-3.5 border-b border-border/80 flex items-center justify-between">
        <div>
          <h2 className="text-xs font-mono font-bold tracking-wider uppercase text-foreground">
            INTELLIGENCE PANEL
          </h2>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            4-Question Decision Support
          </p>
        </div>
        <button
          onClick={() => setActiveView("recommendations")}
          className="text-[11px] text-primary hover:underline font-medium flex items-center gap-0.5"
        >
          <span>All Actions</span>
          <ChevronRight className="size-3" />
        </button>
      </div>

      <div className="p-4 space-y-5">
        {/* QUESTION 1: HOW STRONG IS MY RESUME? */}
        <section className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              01 · Resume Quality
            </span>
            <span className="text-[10px] font-mono text-primary font-bold">
              {qualityReport.overallRating}
            </span>
          </div>

          <div
            onClick={() => setSelectedScoreDetail("overall")}
            className="group p-3.5 rounded-xl border border-border/70 bg-card hover:bg-muted/40 cursor-pointer transition-all space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold font-mono tracking-tight text-foreground">
                  {qualityReport.overallScore}
                  <span className="text-xs text-muted-foreground font-normal"> / 100</span>
                </div>
                <div className="text-[11px] text-muted-foreground mt-0.5">
                  Multi-dimensional evaluated quality
                </div>
              </div>
              <div className="size-8 rounded-full border border-primary/20 bg-primary/10 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                <ChevronRight className="size-4" />
              </div>
            </div>

            {/* Clickable Dimension Pills Grid */}
            <div className="grid grid-cols-2 gap-1.5 pt-1 text-[11px]">
              <div
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedScoreDetail("atsCompatibility")
                }}
                className="p-1.5 rounded-md bg-muted/50 hover:bg-muted border border-border/40 flex items-center justify-between"
              >
                <span className="text-muted-foreground truncate">ATS Parse</span>
                <span className="font-mono font-bold text-foreground">
                  {qualityReport.atsCompatibility.score}
                </span>
              </div>
              <div
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedScoreDetail("quantifiedImpact")
                }}
                className="p-1.5 rounded-md bg-muted/50 hover:bg-muted border border-border/40 flex items-center justify-between"
              >
                <span className="text-muted-foreground truncate">Impact</span>
                <span className="font-mono font-bold text-foreground">
                  {qualityReport.quantifiedImpact.score}
                </span>
              </div>
              <div
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedScoreDetail("technicalDepth")
                }}
                className="p-1.5 rounded-md bg-muted/50 hover:bg-muted border border-border/40 flex items-center justify-between"
              >
                <span className="text-muted-foreground truncate">Tech Depth</span>
                <span className="font-mono font-bold text-foreground">
                  {qualityReport.technicalDepth.score}
                </span>
              </div>
              <div
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedScoreDetail("keywordAlignment")
                }}
                className="p-1.5 rounded-md bg-muted/50 hover:bg-muted border border-border/40 flex items-center justify-between"
              >
                <span className="text-muted-foreground truncate">Keywords</span>
                <span className="font-mono font-bold text-foreground">
                  {qualityReport.keywordAlignment.score}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* QUESTION 2: WILL ATS SYSTEMS PARSE IT CORRECTLY? */}
        <section className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              02 · ATS Compatibility
            </span>
            <span className="text-[10px] font-mono text-primary font-bold">
              {atsReport.overallRating}
            </span>
          </div>

          <div
            onClick={() => setSelectedScoreDetail("atsCompatibility")}
            className="p-3.5 rounded-xl border border-border/70 bg-card hover:bg-muted/40 cursor-pointer transition-all space-y-2 text-xs"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-primary" />
                <span className="font-semibold text-foreground">Machine Readability</span>
              </div>
              <span className="font-mono font-bold text-foreground">{atsReport.score}/100</span>
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              {atsReport.summary}
            </p>

            {/* Checkpoints */}
            <div className="space-y-1 pt-1 text-[11.5px]">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <CheckCircle2 className="size-3 text-primary shrink-0" />
                <span>Standard single-column section hierarchy</span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <CheckCircle2 className="size-3 text-primary shrink-0" />
                <span>Normalized dates &amp; machine-readable text</span>
              </div>
              {atsReport.potentialIssuesCount > 0 && (
                <div className="flex items-start gap-1.5 text-amber-600 dark:text-amber-400 font-medium">
                  <AlertTriangle className="size-3 shrink-0 mt-0.5" />
                  <span>1 potential issue: Project tech tags grouping</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* QUESTION 3: HOW WELL DOES IT MATCH MY TARGET JOB? */}
        <section className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              03 · Target Job Match
            </span>
            <span className="text-[10px] font-mono text-primary font-bold">
              {jobMatchReport.overallAssessment}
            </span>
          </div>

          <div
            onClick={() => setActiveView("job-match")}
            className="p-3.5 rounded-xl border border-border/70 bg-card hover:bg-muted/40 cursor-pointer transition-all space-y-2.5 text-xs"
          >
            <div className="flex items-center justify-between">
              <div>
                <span className="font-bold text-foreground">{activeTargetJob.company}</span>
                <span className="text-muted-foreground text-[11px] block">
                  {activeTargetJob.title}
                </span>
              </div>
              <div className="text-right">
                <span className="text-lg font-mono font-bold text-primary">
                  {jobMatchReport.matchScore}%
                </span>
                <span className="text-[10px] text-muted-foreground block">Match</span>
              </div>
            </div>

            {/* Keyword mini tags */}
            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] text-muted-foreground font-mono">
                Matched ({jobMatchReport.matchedKeywords.length}):
              </div>
              <div className="flex flex-wrap gap-1">
                {jobMatchReport.matchedKeywords.slice(0, 5).map((k) => (
                  <span
                    key={k.id}
                    className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-medium"
                  >
                    ✓ {k.name}
                  </span>
                ))}
              </div>

              {jobMatchReport.missingKeywords.length > 0 && (
                <>
                  <div className="text-[10px] text-amber-600 dark:text-amber-400 font-mono pt-1">
                    Missing ({jobMatchReport.missingKeywords.length}):
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {jobMatchReport.missingKeywords.slice(0, 3).map((k) => (
                      <span
                        key={k.id}
                        className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-medium"
                      >
                        ⚠ {k.name}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* QUESTION 4: EXACTLY WHAT SHOULD I CHANGE? (TOP 3 PRIORITIZED RECOMMENDATIONS) */}
        <section className="space-y-2">
          <div className="flex items-baseline justify-between">
            <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              04 · Top Improvements
            </span>
            <span className="text-[10px] font-mono text-muted-foreground">
              Rank: Impact × Rel ÷ Effort
            </span>
          </div>

          <div className="space-y-2">
            {topRecommendations.map((rec) => (
              <div
                key={rec.id}
                className="p-3 rounded-xl border border-border/70 bg-card hover:border-primary/40 transition-all space-y-2 text-xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-amber-600 dark:text-amber-400">
                    0{rec.rank} · {rec.priority}
                  </span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-muted text-muted-foreground">
                    Effort: {rec.effort}
                  </span>
                </div>

                <h4 className="font-semibold text-foreground leading-snug">
                  {rec.title}
                </h4>

                <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                  {rec.problem}
                </p>

                <div className="pt-1 flex items-center justify-between border-t border-border/50">
                  <span className="text-[10px] text-muted-foreground font-mono">
                    {rec.category}
                  </span>
                  <button
                    onClick={() => {
                      if (rec.targetBulletId && document.projects[0]) {
                        const targetProj = document.projects.find((p) => p.id === rec.targetItemId) || document.projects[0]
                        const targetBullet = targetProj.bullets.find((b) => b.id === rec.targetBulletId) || targetProj.bullets[0]
                        selectBullet({
                          section: "projects",
                          itemId: targetProj.id,
                          bulletId: targetBullet.id,
                          text: targetBullet.text,
                          analysis: targetBullet.analysis,
                        })
                      } else {
                        setActiveView("recommendations")
                      }
                    }}
                    className="text-[11px] font-semibold text-primary hover:underline flex items-center gap-1"
                  >
                    <span>{rec.quickActionLabel}</span>
                    <ArrowRight className="size-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </aside>
  )
}
