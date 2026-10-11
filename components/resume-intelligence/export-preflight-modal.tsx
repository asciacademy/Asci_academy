"use client"

import React, { useState } from "react"
import {
  X,
  CheckCircle2,
  AlertTriangle,
  Download,
  FileCheck,
  Printer,
  Sparkles,
  ShieldCheck,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import { runPreflightVerification } from "@/lib/export/preflight"

export function ExportPreflightModal() {
  const isPreflightOpen = useResumeIntelligenceStore((state) => state.isPreflightOpen)

  return isPreflightOpen ? <ExportPreflightContent /> : null
}

function ExportPreflightContent() {
  const {
    setPreflightOpen,
    document,
    atsReport,
  } = useResumeIntelligenceStore()

  const preflight = runPreflightVerification(document, atsReport)
  const [customFilename, setCustomFilename] = useState(preflight.suggestedFilename)
  const [isExporting, setIsExporting] = useState(false)

  const handleTriggerPrint = () => {
    setIsExporting(true)
    setTimeout(() => {
      window.print()
      setIsExporting(false)
      setPreflightOpen(false)
    }, 400)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xs">
      <div className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-5 animate-in fade-in-0 zoom-in-95 text-xs">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border/80 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <FileCheck className="size-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Pre-Flight Export Engine
              </div>
              <h3 className="text-base font-bold text-foreground mt-0.5">
                Export ATS-Optimized Vector PDF
              </h3>
            </div>
          </div>
          <button
            onClick={() => setPreflightOpen(false)}
            className="p-1 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* PRE-FLIGHT CHECKLIST */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-[11px] font-mono text-muted-foreground">
            <span>FINAL PRE-FLIGHT QUALITY CHECKS</span>
            <span className="font-bold text-primary">
              {preflight.readyForExport ? "100% READY" : "WARNINGS DETECTED"}
            </span>
          </div>

          <div className="space-y-1.5 p-3.5 rounded-xl bg-muted/30 border border-border/60">
            {preflight.checks.map((chk) => (
              <div key={chk.id} className="flex items-start gap-2 text-foreground">
                {chk.status === "pass" ? (
                  <CheckCircle2 className="size-3.5 text-primary shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="size-3.5 text-amber-500 shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold">{chk.label}: </span>
                  <span className="text-muted-foreground">{chk.message}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DOCUMENT CONFIGURATION */}
        <div className="space-y-3 p-3.5 rounded-xl bg-card border border-border/80">
          <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
            PDF Specifications
          </div>
          <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-muted-foreground">
            <div>✓ Searchable text layer (UTF-8)</div>
            <div>✓ Embedded font subsets</div>
            <div>✓ 0.5in clean margins</div>
            <div>✓ Target: {preflight.estimatedPageCount} page layout</div>
          </div>

          <div className="space-y-1 pt-1">
            <label className="font-mono text-[10px] uppercase text-muted-foreground">
              Filename
            </label>
            <input
              type="text"
              value={customFilename}
              onChange={(e) => setCustomFilename(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg border border-border bg-background text-foreground font-mono text-xs"
            />
          </div>
        </div>

        {/* FOOTER ACTIONS */}
        <div className="flex items-center justify-between pt-2 border-t border-border/80">
          <button
            type="button"
            onClick={() => setPreflightOpen(false)}
            className="px-3.5 py-2 rounded-xl text-muted-foreground hover:bg-muted"
          >
            Cancel
          </button>

          <button
            onClick={handleTriggerPrint}
            disabled={isExporting}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-all shadow-xs"
          >
            <Printer className="size-4" />
            <span>{isExporting ? "Generating PDF..." : "Download Vector PDF"}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
