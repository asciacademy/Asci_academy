"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Clock,
  Sparkles,
  GitCompare,
  Sliders,
  ExternalLink,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"

export function CareerResumeModuleTab() {
  const {
    positiveInsights,
    negativeRisks,
    resumeTimeline,
    changeComparison,
  } = useCareerIntelligenceStore()

  const [selectedScoreExplainer, setSelectedScoreExplainer] = useState<string | null>(null)

  const scores = [
    { label: "ATS Compatibility", score: 95, note: "Zero parser-breaking anomalies; standard headings." },
    { label: "Technical Strength", score: 89, note: "Go, Rust, and systems primitives well-represented." },
    { label: "Quantified Impact", score: 82, note: "4/11 bullets have scale; 7 remain qualitative." },
    { label: "Job Relevance", score: 94, note: "Direct alignment with Google & Razorpay requirements." },
    { label: "Readability", score: 96, note: "Average 18 words/bullet in 6-sec scanning window." },
    { label: "Project Strength", score: 88, note: "RaftKV state machine provides exceptional evidence." },
    { label: "Keyword Alignment", score: 91, note: "High match against backend competency taxonomies." },
    { label: "Evidence Quality", score: 84, note: "Zero unverified claims; Jepsen test suite cited." },
  ]

  return (
    <div className="space-y-8 animate-in fade-in-0 duration-200">
      {/* Header with 1-Click Launch into Full 3-Column Studio */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="size-3.5" />
            <span>Living Resume Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Resume Intelligence &amp; Evidence Audit
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mt-1">
            Multi-dimensional evaluation of your master engineering resume. Honest evidence diagnostics with zero fake precision.
          </p>
        </div>

        <Link
          href="/career/resume-analyzer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shrink-0"
        >
          <span>Open Full 3-Column Workspace</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {/* 1. RESUME HEALTH OVERVIEW (8 DIMENSIONS) */}
      <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Overall Evaluation
            </div>
            <h2 className="text-lg font-bold text-foreground">Resume Health Score</h2>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-mono font-bold text-primary">91</span>
            <span className="text-sm text-muted-foreground font-mono">/ 100</span>
            <span className="text-xs font-mono font-bold text-foreground px-2 py-0.5 rounded-full bg-muted ml-2">
              Tier-1 Ready
            </span>
          </div>
        </div>

        {/* 8 Clickable Dimension Scores */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          {scores.map((s) => (
            <div
              key={s.label}
              onClick={() =>
                setSelectedScoreExplainer(
                  selectedScoreExplainer === s.label ? null : s.label
                )
              }
              className={`p-3 rounded-xl border transition-all cursor-pointer space-y-1 ${
                selectedScoreExplainer === s.label
                  ? "bg-primary/10 border-primary ring-1 ring-primary/40"
                  : "bg-muted/30 border-border/60 hover:bg-muted/50"
              }`}
            >
              <div className="flex justify-between items-center">
                <span className="text-[11px] text-muted-foreground truncate">{s.label}</span>
                <span className="font-mono font-bold text-foreground">{s.score}</span>
              </div>
              <p className="text-[10px] text-muted-foreground line-clamp-2 leading-tight">
                {s.note}
              </p>
            </div>
          ))}
        </div>

        {/* Score Explainer Drawer when clicked */}
        {selectedScoreExplainer && (
          <div className="p-4 rounded-xl bg-muted/40 border border-border/80 space-y-2 text-xs animate-in fade-in-0">
            <div className="flex items-center justify-between font-bold text-foreground">
              <span>Detailed Rationale: {selectedScoreExplainer}</span>
              <button
                onClick={() => setSelectedScoreExplainer(null)}
                className="text-muted-foreground hover:text-foreground text-[11px]"
              >
                Close
              </button>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Calculated using verifiable citations from your active project bullets and work history. Click &ldquo;Open Full 3-Column Workspace&rdquo; to review inline token-level diagnostics.
            </p>
          </div>
        )}
      </div>

      {/* 2. POSITIVE ANALYSIS ("WHAT'S WORKING") & NEGATIVE RISKS ("WHAT'S HOLDING YOU BACK") */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* WHAT'S WORKING */}
        <div className="p-6 rounded-2xl border border-border bg-card space-y-4 text-xs">
          <div className="flex items-center gap-2 border-b border-border/70 pb-3">
            <CheckCircle2 className="size-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider font-mono">
              What&apos;s Working (Positive Analysis)
            </h2>
          </div>

          <div className="space-y-3.5">
            {positiveInsights.map((pos) => (
              <div key={pos.id} className="p-3.5 rounded-xl bg-muted/30 border border-border/50 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-foreground">{pos.title}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-primary/10 text-primary">
                    {pos.category}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {pos.description}
                </p>
                <div className="text-[10px] text-foreground font-mono pt-1">
                  <strong className="text-primary">Evidence: </strong>
                  {pos.evidence}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* WHAT IS HOLDING YOU BACK */}
        <div className="p-6 rounded-2xl border border-border bg-card space-y-4 text-xs">
          <div className="flex items-center gap-2 border-b border-border/70 pb-3">
            <AlertTriangle className="size-4 text-amber-500" />
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider font-mono">
              What Is Holding You Back (Risk Audit)
            </h2>
          </div>

          <div className="space-y-3.5">
            {negativeRisks.map((neg) => (
              <div key={neg.id} className="p-3.5 rounded-xl bg-muted/30 border border-border/50 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-foreground">{neg.title}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 font-bold">
                    {neg.severity}
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {neg.observation}
                </p>
                <div className="p-2 rounded-lg bg-card border border-border/60 text-[10px] space-y-0.5">
                  <div><strong className="text-foreground">Why it matters: </strong>{neg.whyItMatters}</div>
                  <div><strong className="text-foreground">Evidence: </strong>{neg.evidence}</div>
                </div>
                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[10px] text-primary font-medium">
                    Action: {neg.suggestedAction}
                  </span>
                  <Link
                    href="/career/resume-analyzer"
                    className="px-2.5 py-1 rounded bg-primary text-primary-foreground font-semibold text-[11px] hover:bg-primary/90"
                  >
                    {neg.quickActionLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. RESUME HEALTH TIMELINE & CHANGE DETECTION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RESUME HEALTH TIMELINE */}
        <div className="p-6 rounded-2xl border border-border bg-card space-y-4 text-xs">
          <div className="flex items-center gap-2 border-b border-border/70 pb-3">
            <Clock className="size-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground uppercase tracking-wider font-mono">
              Resume Health Timeline
            </h2>
          </div>

          <div className="space-y-3">
            {resumeTimeline.map((item) => (
              <div key={item.id} className="p-3 rounded-xl bg-muted/30 border border-border/50 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground">{item.title}</span>
                  <span className="text-[10px] font-mono text-muted-foreground">{item.dateLabel}</span>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                {item.metricDelta && (
                  <div className="text-[10px] font-mono font-bold text-primary pt-0.5">
                    {item.metricDelta}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RESUME CHANGE DETECTION (BEFORE vs AFTER) */}
        <div className="p-6 rounded-2xl border border-border bg-card space-y-4 text-xs">
          <div className="flex items-center justify-between border-b border-border/70 pb-3">
            <div className="flex items-center gap-2">
              <GitCompare className="size-4 text-primary" />
              <h2 className="text-sm font-bold text-foreground uppercase tracking-wider font-mono">
                Change Detection: {changeComparison.previousVersionTag} → {changeComparison.currentVersionTag}
              </h2>
            </div>
            <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-mono font-bold">
              Automatic Diff
            </span>
          </div>

          {/* Metrics Delta Grid */}
          <div className="grid grid-cols-4 gap-2 text-center font-mono">
            <div className="p-2 rounded-lg bg-muted/40">
              <div className="text-[9px] text-muted-foreground">ATS</div>
              <div className="font-bold text-foreground">{changeComparison.metrics.ats.before} → {changeComparison.metrics.ats.after}</div>
            </div>
            <div className="p-2 rounded-lg bg-muted/40">
              <div className="text-[9px] text-muted-foreground">Relevance</div>
              <div className="font-bold text-foreground">{changeComparison.metrics.technicalRelevance.before} → {changeComparison.metrics.technicalRelevance.after}</div>
            </div>
            <div className="p-2 rounded-lg bg-muted/40">
              <div className="text-[9px] text-muted-foreground">Match</div>
              <div className="font-bold text-primary">{changeComparison.metrics.jobMatch.before}% → {changeComparison.metrics.jobMatch.after}%</div>
            </div>
            <div className="p-2 rounded-lg bg-muted/40">
              <div className="text-[9px] text-muted-foreground">Impact</div>
              <div className="font-bold text-foreground">{changeComparison.metrics.impact.before} → {changeComparison.metrics.impact.after}</div>
            </div>
          </div>

          {/* Improvements & Risks lists */}
          <div className="space-y-2">
            <span className="font-semibold text-foreground text-[11px]">Detected Improvements:</span>
            {changeComparison.improvements.map((imp, idx) => (
              <div key={idx} className="text-[11px] text-primary font-medium">
                {imp}
              </div>
            ))}
          </div>

          {changeComparison.newRisks.length > 0 && (
            <div className="space-y-1">
              <span className="font-semibold text-foreground text-[11px]">New Formatting Signals:</span>
              {changeComparison.newRisks.map((risk, idx) => (
                <div key={idx} className="text-[11px] text-muted-foreground">
                  {risk}
                </div>
              ))}
            </div>
          )}

          {/* Overall recommendation */}
          <div className="p-3 rounded-xl bg-card border border-border/70 space-y-1">
            <div className="font-bold text-foreground text-xs">{changeComparison.overallRecommendation}</div>
            <div className="text-[11px] text-muted-foreground">
              Next Step: {changeComparison.nextHighestValueStep}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
