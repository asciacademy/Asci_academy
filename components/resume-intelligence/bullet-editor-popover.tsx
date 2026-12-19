"use client"

import React, { useState } from "react"
import {
  Sparkles,
  X,
  Check,
  AlertTriangle,
  HelpCircle,
  TrendingUp,
  Sliders,
  RotateCcw,
  CheckCircle2,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"

export function BulletEditorPopover() {
  const selectedBullet = useResumeIntelligenceStore((state) => state.selectedBullet)

  if (!selectedBullet) return null

  return (
    <BulletEditorContent
      key={`${selectedBullet.section}:${selectedBullet.itemId}:${selectedBullet.bulletId}`}
      selectedBullet={selectedBullet}
    />
  )
}

function BulletEditorContent({ selectedBullet }: {
  selectedBullet: NonNullable<ReturnType<typeof useResumeIntelligenceStore.getState>["selectedBullet"]>
}) {
  const {
    closeBulletEditor,
    updateBulletText,
    removeBullet,
    document,
  } = useResumeIntelligenceStore()

  const [editText, setEditText] = useState(selectedBullet.text)
  const [metricPromptInput, setMetricPromptInput] = useState("")
  const [metricType, setMetricType] = useState<"metric" | "scale" | "tech" | "business">("metric")

  const analysis = selectedBullet.analysis || {
    impact: "Medium",
    specificity: "Medium",
    technicalDepth: "Strong",
    quantification: selectedBullet.text.match(/\d+[%xXkKMm]/) ? "Present" : "Missing",
    detectedMetrics: [],
    actionVerbs: [],
    technologiesUsed: [],
  }

  const isQuantified = analysis.quantification === "Present" || /\d+[%xXkKMm]/.test(editText)

  // Guided enhancement helper without fabricating metrics
  const applyMetricEnhancement = () => {
    if (!metricPromptInput.trim()) return

    let enhanced = editText.trim()
    if (metricType === "metric") {
      // E.g. "reducing latency by 42%"
      enhanced = `${enhanced.replace(/\.$/, "")}, achieving ${metricPromptInput.trim()}.`
    } else if (metricType === "scale") {
      // E.g. "serving 120K+ daily requests across 4 nodes"
      enhanced = `${enhanced.replace(/\.$/, "")} under production scale of ${metricPromptInput.trim()}.`
    } else if (metricType === "tech") {
      enhanced = `${enhanced.replace(/\.$/, "")} leveraging ${metricPromptInput.trim()}.`
    } else {
      enhanced = `${enhanced.replace(/\.$/, "")}, resulting in ${metricPromptInput.trim()}.`
    }

    setEditText(enhanced)
    setMetricPromptInput("")
  }

  const handleSave = () => {
    updateBulletText(
      selectedBullet.section,
      selectedBullet.itemId,
      selectedBullet.bulletId,
      editText
    )
    closeBulletEditor()
  }

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-[460px] bg-card border-l border-border shadow-2xl flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border/80 flex items-center justify-between bg-muted/20">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-primary/10 text-primary">
            <Sliders className="size-4" />
          </div>
          <div>
            <h3 className="text-xs font-mono font-bold tracking-wider uppercase text-foreground">
              INTELLIGENT BULLET INSPECTOR
            </h3>
            <p className="text-[11px] text-muted-foreground">
              Evidence analysis &amp; truthful quantification
            </p>
          </div>
        </div>
        <button
          onClick={closeBulletEditor}
          className="p-1 rounded-md hover:bg-muted text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" />
        </button>
      </div>

      {/* Body Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {/* 1. CURRENT BULLET EDITOR */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono text-muted-foreground uppercase tracking-wider">
            Active Bullet Text
          </label>
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows={3}
            className="w-full text-xs leading-relaxed p-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary font-sans"
          />
          <div className="flex justify-between items-center text-[10px] text-muted-foreground font-mono">
            <span>{editText.split(/\s+/).filter(Boolean).length} words</span>
            <span>Target: 15–25 words</span>
          </div>
        </div>

        {/* 2. AI EVIDENCE ANALYSIS MATRIX */}
        <div className="rounded-xl border border-border/70 bg-muted/30 p-3 space-y-2.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
            Quality Signals Breakdown
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2 rounded-lg bg-card border border-border/50">
              <div className="text-[10px] text-muted-foreground">Quantified Impact</div>
              <div className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                {isQuantified ? (
                  <>
                    <CheckCircle2 className="size-3 text-primary" />
                    <span>Present (Measurable)</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="size-3 text-amber-500" />
                    <span className="text-amber-600 dark:text-amber-400">Missing Metrics</span>
                  </>
                )}
              </div>
            </div>

            <div className="p-2 rounded-lg bg-card border border-border/50">
              <div className="text-[10px] text-muted-foreground">Technical Depth</div>
              <div className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                <CheckCircle2 className="size-3 text-primary" />
                <span>{analysis.technicalDepth}</span>
              </div>
            </div>

            <div className="p-2 rounded-lg bg-card border border-border/50">
              <div className="text-[10px] text-muted-foreground">Action Specificity</div>
              <div className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                <span>{analysis.specificity}</span>
              </div>
            </div>

            <div className="p-2 rounded-lg bg-card border border-border/50">
              <div className="text-[10px] text-muted-foreground">Overall Impact Signal</div>
              <div className="font-semibold text-foreground flex items-center gap-1.5 mt-0.5">
                <span className={isQuantified ? "text-primary" : "text-amber-600 dark:text-amber-400"}>
                  {isQuantified ? "Strong" : "Moderate"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. TRUTHFUL QUANTIFICATION PROMPT */}
        {!isQuantified && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3.5 space-y-2.5">
            <div className="flex items-start gap-2">
              <AlertTriangle className="size-4 text-amber-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-foreground text-xs">
                  Evidence Missing: Provide Real Metrics
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
                  You describe what was implemented, but top engineering hiring managers need measurable evidence. We will not fabricate fake statistics.
                </p>
              </div>
            </div>

            {/* Metric dimension selection buttons */}
            <div className="flex flex-wrap gap-1 pt-1">
              <button
                type="button"
                onClick={() => setMetricType("metric")}
                className={`px-2 py-1 rounded text-[10px] font-medium border transition-colors ${
                  metricType === "metric"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:bg-muted text-foreground"
                }`}
              >
                + Add Metric (% drop, req/s)
              </button>
              <button
                type="button"
                onClick={() => setMetricType("scale")}
                className={`px-2 py-1 rounded text-[10px] font-medium border transition-colors ${
                  metricType === "scale"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:bg-muted text-foreground"
                }`}
              >
                + Add Scale (nodes, TPS)
              </button>
              <button
                type="button"
                onClick={() => setMetricType("tech")}
                className={`px-2 py-1 rounded text-[10px] font-medium border transition-colors ${
                  metricType === "tech"
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:bg-muted text-foreground"
                }`}
              >
                + Add Technical Detail
              </button>
            </div>

            {/* Input prompt */}
            <div className="flex gap-1.5 pt-1">
              <input
                type="text"
                value={metricPromptInput}
                onChange={(e) => setMetricPromptInput(e.target.value)}
                placeholder={
                  metricType === "metric"
                    ? "e.g. 42% latency reduction under peak load"
                    : metricType === "scale"
                    ? "e.g. 120,000+ daily requests across 4 nodes"
                    : "e.g. zero-copy byte buffers and gossip protocol"
                }
                className="flex-1 px-2.5 py-1.5 text-xs rounded-lg border border-border bg-card text-foreground focus:outline-hidden focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                onClick={applyMetricEnhancement}
                disabled={!metricPromptInput.trim()}
                className="px-3 py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold text-xs disabled:opacity-50 hover:bg-primary/90 transition-all shrink-0"
              >
                Apply
              </button>
            </div>
          </div>
        )}

        {/* 4. RECOMMENDED REWRITE (Zero-Fabrication Example) */}
        <div className="rounded-xl border border-border bg-card p-3.5 space-y-2">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center justify-between">
            <span>Engineering Example Rewrite</span>
            <span className="text-primary font-bold">Standard</span>
          </div>
          <div className="text-xs p-2.5 rounded-lg bg-muted/40 border border-border/50 text-foreground leading-relaxed font-mono">
            &ldquo;Engineered {selectedBullet.text.replace(/^(\w+)\s/, "").slice(0, 50)}... sustaining [Measure scale, e.g. 25,000 req/sec] under sub-millisecond p99 latency.&rdquo;
          </div>
          <p className="text-[10px] text-muted-foreground leading-relaxed">
            Note: Replace bracketed placeholders with your actual measured benchmark data before applying.
          </p>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-3.5 border-t border-border/80 bg-muted/20 flex items-center justify-between">
        <button
          onClick={() => {
            removeBullet(
              selectedBullet.section,
              selectedBullet.itemId,
              selectedBullet.bulletId
            )
          }}
          className="text-xs text-rose-500 hover:text-rose-600 font-medium px-2 py-1 rounded hover:bg-rose-500/10 transition-colors"
        >
          Delete Bullet
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={closeBulletEditor}
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-xs"
          >
            Save Bullet
          </button>
        </div>
      </div>
    </div>
  )
}
