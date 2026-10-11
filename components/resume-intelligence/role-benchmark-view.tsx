"use client"

import React from "react"
import {
  TrendingUp,
  ShieldCheck,
  Info,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"

export function RoleBenchmarkView() {
  const { benchmark, activeTargetJob, setActiveView } = useResumeIntelligenceStore()

  return (
    <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-8 max-w-5xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="border-b border-border/80 pb-6 space-y-2">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary font-semibold uppercase tracking-wider">
          <TrendingUp className="size-3.5" />
          <span>Cohort Comparative Diagnostics</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Target Role Benchmark Comparison
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Compare your technical profile against verified engineering cohorts for {benchmark.company} ({benchmark.roleTitle}).
        </p>

        {/* Source Disclaimer Banner */}
        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-muted/40 border border-border/60 text-xs text-muted-foreground mt-3">
          <Info className="size-4 text-primary shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-foreground">Source Transparency: </span>
            <span>{benchmark.sourceLabel} (Aggregated cohort sample size: {benchmark.cohortSampleSize.toLocaleString()} engineers). {benchmark.sourceDisclaimer}</span>
          </div>
        </div>
      </div>

      {/* OVERALL COMPARISON PROGRESS BARS */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-6">
        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
          Overall Engineering Competency Profile
        </div>

        <div className="space-y-4">
          {/* Your Resume */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-foreground font-semibold">Your Resume</span>
              <span className="font-mono text-primary font-bold">{benchmark.candidateOverallScore}%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${benchmark.candidateOverallScore}%` }}
              />
            </div>
          </div>

          {/* Typical Strong Candidate */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">Typical Strong Interviewee</span>
              <span className="font-mono text-muted-foreground font-semibold">{benchmark.typicalStrongScore}%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-muted-foreground/60 rounded-full transition-all duration-500"
                style={{ width: `${benchmark.typicalStrongScore}%` }}
              />
            </div>
          </div>

          {/* Top Benchmark (Offer Receiver) */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-medium">
              <span className="text-muted-foreground">Top 10th Percentile Benchmark</span>
              <span className="font-mono text-muted-foreground font-semibold">{benchmark.topBenchmarkScore}%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-neutral-400 dark:bg-neutral-600 rounded-full transition-all duration-500"
                style={{ width: `${benchmark.topBenchmarkScore}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* DIMENSIONAL COMPARISON TABLE */}
      <div className="space-y-3">
        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
          Dimension Breakdown Table
        </div>

        <div className="overflow-x-auto rounded-2xl border border-border bg-card">
          <table className="w-full text-xs text-left">
            <thead className="bg-muted/50 border-b border-border/80 text-muted-foreground font-mono text-[11px]">
              <tr>
                <th className="py-3 px-4">Dimension</th>
                <th className="py-3 px-4 text-center">You</th>
                <th className="py-3 px-4 text-center">Typical Strong</th>
                <th className="py-3 px-4 text-center">Top 10%</th>
                <th className="py-3 px-4">Observation &amp; Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {benchmark.dimensions.map((dim) => {
                const isAhead = dim.candidateScore >= dim.typicalStrongScore
                return (
                  <tr key={dim.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-foreground">{dim.name}</div>
                      <div className="text-[11px] text-muted-foreground max-w-xs">{dim.description}</div>
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono font-bold text-primary">
                      {dim.candidateScore}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono text-muted-foreground">
                      {dim.typicalStrongScore}
                    </td>
                    <td className="py-3.5 px-4 text-center font-mono text-muted-foreground">
                      {dim.topBenchmarkScore}
                    </td>
                    <td className="py-3.5 px-4 space-y-0.5">
                      <div className="text-foreground">{dim.observation}</div>
                      <div className="text-[11px] text-muted-foreground">
                        <strong className="text-primary">Action: </strong>
                        {dim.recommendation}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* TOP PERCENTILE TRAITS & ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
            Top 10th Percentile Traits ({benchmark.company})
          </div>
          <div className="space-y-2 text-xs">
            {benchmark.topPercentileTraits.map((trait, idx) => (
              <div key={idx} className="flex items-start gap-2 text-muted-foreground">
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{trait}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-foreground">
            Recommended Actionable Bridging Steps
          </div>
          <div className="space-y-2 text-xs">
            {benchmark.recommendedActions.map((act, idx) => (
              <div key={idx} className="flex items-start gap-2 text-foreground">
                <ArrowRight className="size-4 text-primary shrink-0 mt-0.5" />
                <span className="leading-relaxed">{act}</span>
              </div>
            ))}
          </div>
          <div className="pt-2">
            <button
              onClick={() => setActiveView("recommendations")}
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
            >
              <span>View full recommendation queue</span>
              <ArrowRight className="size-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
