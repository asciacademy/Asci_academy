"use client"

import React from "react"
import { X, CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, Sparkles, Sliders } from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import type { QualityDimensionScore } from "@/types/ats"

export function ScoreBreakdownModal() {
  const {
    selectedScoreDetail,
    setSelectedScoreDetail,
    qualityReport,
    atsReport,
    jobMatchReport,
  } = useResumeIntelligenceStore()

  if (!selectedScoreDetail) return null

  // Resolve which dimension was clicked
  let title = "Resume Quality Architecture"
  let score = qualityReport.overallScore
  let definition =
    "Composite score derived across ATS machine-readability, quantified engineering metrics, technical depth, and role alignment."
  let strengths = [
    "High-throughput systems architecture evidenced across experience and projects.",
    "Zero ATS parser-breaking layout anomalies detected.",
    "Strong technical action verb ratio across all bullets.",
  ]
  let weaknesses = [
    "2 project bullets lack explicit scale or throughput metrics.",
    "Certain required target skills (e.g. Linux, Testing) lack explicit project proof.",
  ]
  let actions = [
    "Add measurable scale (e.g. request volumes or latency drops) to your primary project.",
    "Demonstrate testing and fault-tolerance methodology.",
    "Condense professional summary to 2 lines for 6-second recruiter scanning.",
  ]

  const dim = (qualityReport as any)[selectedScoreDetail] as QualityDimensionScore | undefined
  if (dim) {
    title = dim.label
    score = dim.score
    definition = dim.definition
    strengths = dim.strengths
    weaknesses = dim.weaknesses
    actions = dim.recommendedActions
  } else if (selectedScoreDetail === "atsCompatibility") {
    title = "ATS Compatibility Diagnostics"
    score = atsReport.score
    definition =
      "Measures parsing predictability across enterprise Applicant Tracking Systems (Workday, Greenhouse, Lever, Taleo, iCIMS)."
    strengths = atsReport.parsingChecks.filter((c) => c.detected).map((c) => c.details)
    weaknesses = atsReport.formattingRisks
      .filter((r) => r.detected)
      .map((r) => `${r.name}: ${r.description}`)
    actions = atsReport.formattingRisks
      .filter((r) => r.detected)
      .map((r) => r.fixRecommendation)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5 animate-in fade-in-0 zoom-in-95">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border/80 pb-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
              Score Diagnostics
            </div>
            <h3 className="text-lg font-bold text-foreground mt-0.5">{title}</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-2xl font-mono font-bold text-primary">{score}</span>
              <span className="text-xs text-muted-foreground"> / 100</span>
            </div>
            <button
              onClick={() => setSelectedScoreDetail(null)}
              className="p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Definition */}
        <div className="p-3.5 rounded-xl bg-muted/40 border border-border/60 text-xs text-muted-foreground leading-relaxed">
          <span className="font-semibold text-foreground">Dimension Definition: </span>
          {definition}
        </div>

        {/* Breakdown: Strengths, Weaknesses, Actions */}
        <div className="space-y-4 text-xs">
          {/* Strengths */}
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-primary font-bold">
              {strengths.length} Detected Strengths
            </div>
            <div className="space-y-1.5">
              {strengths.map((str, idx) => (
                <div key={idx} className="flex items-start gap-2 text-foreground">
                  <CheckCircle2 className="size-3.5 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{str}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Weaknesses */}
          {weaknesses.length > 0 && (
            <div className="space-y-2">
              <div className="font-mono text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-400 font-bold">
                {weaknesses.length} Areas Worth Improving
              </div>
              <div className="space-y-1.5">
                {weaknesses.map((weak, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-muted-foreground">
                    <AlertTriangle className="size-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{weak}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Recommended Actions */}
          <div className="space-y-2">
            <div className="font-mono text-[10px] uppercase tracking-wider text-foreground font-bold">
              Actionable Recommendations
            </div>
            <div className="space-y-1.5">
              {actions.map((act, idx) => (
                <div key={idx} className="flex items-start gap-2 text-foreground">
                  <ArrowRight className="size-3.5 text-primary shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{act}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 flex justify-end border-t border-border/80">
          <button
            onClick={() => setSelectedScoreDetail(null)}
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
