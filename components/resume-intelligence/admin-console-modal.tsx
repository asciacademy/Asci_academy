"use client"

import React, { useState } from "react"
import {
  Sliders,
  X,
  Plus,
  Save,
  Check,
  Code2,
  Settings,
  Scale,
  ShieldCheck,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"

export function AdminConsoleModal() {
  const activeView = useResumeIntelligenceStore((state) => state.activeView)

  return activeView === "admin" ? <AdminConsoleContent /> : null
}

function AdminConsoleContent() {
  const {
    setActiveView,
    adminConfig,
    updateAdminConfig,
  } = useResumeIntelligenceStore()

  const [atsWeight, setAtsWeight] = useState(adminConfig.atsWeight)
  const [impactWeight, setImpactWeight] = useState(adminConfig.impactWeight)
  const [techWeight, setTechWeight] = useState(adminConfig.techWeight)
  const [keywordWeight, setKeywordWeight] = useState(adminConfig.keywordWeight)
  const [readabilityWeight, setReadabilityWeight] = useState(adminConfig.readabilityWeight)
  const [quantPct, setQuantPct] = useState(adminConfig.requireQuantificationPct)

  const [rules, setRules] = useState([
    {
      id: "rule-1",
      condition: "project_count >= 2 AND quantified_bullets < 40%",
      recommendation: "Add measurable impact to project bullets",
      priority: "HIGH",
    },
    {
      id: "rule-2",
      condition: "has_testing_methodology == false",
      recommendation: "Incorporate automated testing & verification",
      priority: "MEDIUM",
    },
    {
      id: "rule-3",
      condition: "summary_characters > 280",
      recommendation: "Condense summary to 2 lines",
      priority: "POLISH",
    },
  ])

  const [savedSuccess, setSavedSuccess] = useState(false)

  const handleSave = () => {
    updateAdminConfig({
      atsWeight,
      impactWeight,
      techWeight,
      keywordWeight,
      readabilityWeight,
      requireQuantificationPct: quantPct,
    })
    setSavedSuccess(true)
    setTimeout(() => setSavedSuccess(false), 2000)
  }

  return (
    <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-8 max-w-5xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-neutral-500/10 border border-neutral-500/20 text-[11px] font-mono text-foreground font-semibold uppercase tracking-wider mb-2">
            <Settings className="size-3.5" />
            <span>Platform Governance &amp; Scoring Admin</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Scoring Weights &amp; Rule Configuration Console
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mt-1">
            Configure multi-dimensional weights, benchmark calibration thresholds, and heuristic decision rules.
          </p>
        </div>

        <button
          onClick={() => setActiveView("workspace")}
          className="px-3.5 py-1.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground"
        >
          Exit Admin Console
        </button>
      </div>

      {/* 1. SCORING WEIGHTS CONFIGURATION */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-5 text-xs">
        <div className="flex items-center justify-between">
          <div className="font-mono text-xs uppercase tracking-wider text-foreground font-bold flex items-center gap-2">
            <Scale className="size-4 text-primary" />
            <span>Quality Dimension Weighting Distribution</span>
          </div>
          <span className="font-mono text-xs text-muted-foreground">
            Total: {atsWeight + impactWeight + techWeight + keywordWeight + readabilityWeight}%
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5 p-3 rounded-xl bg-muted/30 border border-border/60">
            <div className="flex justify-between font-medium">
              <span>ATS Parse &amp; Layout Compatibility</span>
              <span className="font-mono font-bold text-primary">{atsWeight}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={atsWeight}
              onChange={(e) => setAtsWeight(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div className="space-y-1.5 p-3 rounded-xl bg-muted/30 border border-border/60">
            <div className="flex justify-between font-medium">
              <span>Quantified Impact Weight</span>
              <span className="font-mono font-bold text-primary">{impactWeight}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={impactWeight}
              onChange={(e) => setImpactWeight(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div className="space-y-1.5 p-3 rounded-xl bg-muted/30 border border-border/60">
            <div className="flex justify-between font-medium">
              <span>Technical Depth &amp; Systems Rigor</span>
              <span className="font-mono font-bold text-primary">{techWeight}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={techWeight}
              onChange={(e) => setTechWeight(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>

          <div className="space-y-1.5 p-3 rounded-xl bg-muted/30 border border-border/60">
            <div className="flex justify-between font-medium">
              <span>Job Keyword Alignment</span>
              <span className="font-mono font-bold text-primary">{keywordWeight}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={30}
              value={keywordWeight}
              onChange={(e) => setKeywordWeight(Number(e.target.value))}
              className="w-full accent-primary"
            />
          </div>
        </div>
      </div>

      {/* 2. RULE BUILDER */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-4 text-xs">
        <div className="font-mono text-xs uppercase tracking-wider text-foreground font-bold flex items-center gap-2">
          <Code2 className="size-4 text-primary" />
          <span>Active Heuristic Recommendation Rules</span>
        </div>

        <div className="space-y-2">
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="p-3.5 rounded-xl border border-border/70 bg-muted/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="font-mono text-[11px] text-primary">
                  IF <span className="text-foreground font-semibold">{rule.condition}</span>
                </div>
                <div className="text-muted-foreground text-[11px]">
                  THEN recommend: <strong className="text-foreground">&ldquo;{rule.recommendation}&rdquo;</strong>
                </div>
              </div>
              <span className="px-2.5 py-1 rounded bg-muted text-muted-foreground font-mono text-[10px] font-bold self-start sm:self-auto">
                PRIORITY = {rule.priority}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-3 pt-2">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary/90 transition-all shadow-xs"
        >
          {savedSuccess ? (
            <>
              <Check className="size-4" />
              <span>Weights Saved Successfully</span>
            </>
          ) : (
            <>
              <Save className="size-4" />
              <span>Apply Platform Configuration</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
