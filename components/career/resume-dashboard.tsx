"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Clock,
  Download,
  Upload,
  ArrowRight,
  ExternalLink,
  History,
  Sparkles,
  BarChart3,
  FileCheck,
} from "lucide-react"

export interface ResumeVersion {
  version: string
  filename: string
  uploadDate: string
  atsScore: number
  isActive: boolean
  fileSize: string
}

const DEFAULT_VERSIONS: ResumeVersion[] = [
  {
    version: "v3.2",
    filename: "Alex_Carter_AI_Systems_Engineer.pdf",
    uploadDate: "September 25, 2026",
    atsScore: 88,
    isActive: true,
    fileSize: "1.8 MB",
  },
  {
    version: "v3.1",
    filename: "Alex_Carter_ML_Engineer_Resume.pdf",
    uploadDate: "September 10, 2026",
    atsScore: 82,
    isActive: false,
    fileSize: "1.7 MB",
  },
  {
    version: "v2.0",
    filename: "Alex_Carter_Software_Engineer.pdf",
    uploadDate: "August 14, 2026",
    atsScore: 74,
    isActive: false,
    fileSize: "1.5 MB",
  },
]

export interface ResumeDashboardProps {
  className?: string
}

export function ResumeDashboard({ className = "" }: ResumeDashboardProps) {
  const [versions, setVersions] = useState<ResumeVersion[]>(DEFAULT_VERSIONS)
  const currentResume = versions.find((v) => v.isActive) || versions[0]

  return (
    <div
      data-testid="resume-dashboard"
      className={`space-y-8 ${className}`}
    >
      {/* ── TOP HERO: CURRENT RESUME & ATS SCORE ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Current Resume Overview */}
        <div className="lg:col-span-2 rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-6 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border/60">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-bold">
                  Active Document
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-foreground">
                  Current Resume
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-border bg-secondary hover:bg-secondary/80 text-foreground text-xs font-semibold cursor-pointer transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF</span>
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-2xs cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Version</span>
              </button>
            </div>
          </div>

          {/* Current Resume Metadata */}
          <div className="p-4 rounded-2xl bg-secondary/30 border border-border/70 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="font-mono text-sm font-bold text-foreground truncate">
                {currentResume.filename}
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20 text-[11px] font-mono font-bold w-fit">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Parsed &amp; Validated</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono pt-1 text-muted-foreground">
              <div>
                <span className="text-[10px] uppercase tracking-wider block">Version</span>
                <strong className="text-foreground">{currentResume.version} (Active)</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider block">File Size</span>
                <strong className="text-foreground">{currentResume.fileSize}</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider block">Format</span>
                <strong className="text-foreground">PDF / Text-layer</strong>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider block">Last Updated</span>
                <strong className="text-foreground">{currentResume.uploadDate}</strong>
              </div>
            </div>
          </div>

          {/* Analysis Summary */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5 text-primary" />
                <span>Resume Analysis &amp; Keyword Alignment</span>
              </h3>
              <span className="text-xs font-mono text-primary font-bold">
                92% Target Match
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl border border-border/70 bg-card space-y-1">
                <div className="text-[11px] font-mono text-muted-foreground">Keywords Matched</div>
                <div className="text-base font-bold text-foreground">18 / 20 Core</div>
                <p className="text-[10px] text-muted-foreground">Python, PyTorch, Docker, FastAPI</p>
              </div>

              <div className="p-3.5 rounded-xl border border-border/70 bg-card space-y-1">
                <div className="text-[11px] font-mono text-muted-foreground">Formatting Score</div>
                <div className="text-base font-bold text-primary">96 / 100</div>
                <p className="text-[10px] text-muted-foreground">Single column, clean hierarchy</p>
              </div>

              <div className="p-3.5 rounded-xl border border-border/70 bg-card space-y-1">
                <div className="text-[11px] font-mono text-muted-foreground">Impact Metrics</div>
                <div className="text-base font-bold text-primary">84% Quantified</div>
                <p className="text-[10px] text-muted-foreground">Uses XYZ metric formulas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: ATS Score Gauge Card */}
        <div className="rounded-3xl border border-border/80 bg-gradient-to-br from-card via-card to-primary/5 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-xs">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground">
                ATS Compatibility
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold font-mono text-foreground">
                {currentResume.atsScore}
              </span>
              <span className="text-lg font-mono text-muted-foreground">/ 100</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary dark:text-sky-400 border border-primary/20 text-xs font-mono font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>High Pass Probability</span>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed pt-2">
              Your resume successfully passes automated screening parsers across Greenhouse, Lever, and Workday.
            </p>
          </div>

          {/* Missing Keywords Suggestion */}
          <div className="p-4 rounded-xl bg-secondary/40 border border-border/60 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
              Keywords to add for 95+ score:
            </div>
            <div className="flex flex-wrap gap-1">
              {["vLLM", "TensorRT-LLM", "Distributed Tracing"].map((kw) => (
                <span
                  key={kw}
                  className="px-2 py-0.5 rounded-md bg-card border border-border text-[10px] font-mono text-primary font-medium"
                >
                  +{kw}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/career/resume-analyzer"
            className="w-full py-2.5 px-4 rounded-xl bg-primary text-primary-foreground font-bold text-xs text-center shadow-2xs hover:bg-primary/90 transition-colors block"
          >
            Launch Deep ATS Optimizer
          </Link>
        </div>
      </div>

      {/* ── RESUME VERSIONS HISTORY ── */}
      <section className="rounded-3xl border border-border/80 bg-card p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex items-center justify-between pb-3 border-b border-border/60">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-primary" />
            <h3 className="text-base font-bold text-foreground">
              Resume Versions &amp; Archive
            </h3>
          </div>
          <span className="text-xs font-mono text-muted-foreground">
            {versions.length} versions tracked
          </span>
        </div>

        <div className="space-y-3">
          {versions.map((ver) => (
            <div
              key={ver.version}
              className={`p-4 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-colors ${
                ver.isActive
                  ? "border-primary/40 bg-primary/5"
                  : "border-border/70 bg-card hover:bg-secondary/20"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 font-mono text-xs font-bold ${
                    ver.isActive
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-muted-foreground"
                  }`}
                >
                  {ver.version}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-xs sm:text-sm text-foreground truncate">
                      {ver.filename}
                    </span>
                    {ver.isActive && (
                      <span className="text-[10px] font-mono uppercase font-bold text-primary px-2 py-0.5 rounded-md bg-primary/10">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-muted-foreground mt-0.5">
                    Uploaded on {ver.uploadDate} · {ver.fileSize}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <span className="text-[10px] font-mono text-muted-foreground block">ATS Score</span>
                  <span className="text-sm font-bold font-mono text-foreground">{ver.atsScore}/100</span>
                </div>

                <button
                  type="button"
                  className="p-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                  title="Download Version"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
