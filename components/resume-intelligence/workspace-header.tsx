"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ShieldCheck,
  Download,
  Target,
  Sparkles,
  Layers,
  ChevronDown,
  Plus,
  Copy,
  Trash2,
  FileText,
  Sliders,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import { CURATED_TARGET_JOBS } from "@/lib/job-match/jobs-data"

export function WorkspaceHeader() {
  const {
    activeView,
    setActiveView,
    document,
    activeTargetJob,
    setTargetJob,
    versions,
    activeVersionId,
    switchVersion,
    duplicateCurrentVersion,
    atsReport,
    jobMatchReport,
    qualityReport,
    setPreflightOpen,
  } = useResumeIntelligenceStore()

  const [isVersionDropdownOpen, setIsVersionDropdownOpen] = useState(false)
  const [isJobDropdownOpen, setIsJobDropdownOpen] = useState(false)

  const activeVersion = versions.find((v) => v.id === activeVersionId)

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1720px] items-center justify-between px-4 sm:px-6">
        {/* Left: Branding & Breadcrumbs */}
        <div className="flex items-center gap-3">
          <Link
            href="/career"
            className="flex items-center gap-2 text-foreground hover:opacity-85 transition-opacity"
          >
            <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 border border-primary/20 text-primary">
              <ShieldCheck className="size-4" />
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono font-bold tracking-wider uppercase text-foreground leading-none">
                ASCI INTEL
              </span>
              <span className="text-[10px] text-muted-foreground font-medium">Resume Intelligence</span>
            </div>
          </Link>

          <div className="h-4 w-px bg-border/80 hidden sm:block" />

          {/* Primary View Navigation Switcher */}
          <nav className="hidden md:flex items-center gap-1 bg-muted/40 p-1 rounded-lg border border-border/60 text-xs font-medium">
            <button
              onClick={() => setActiveView("workspace")}
              className={`px-3 py-1 rounded-md transition-all ${
                activeView === "workspace"
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Workspace
            </button>
            <button
              onClick={() => setActiveView("job-match")}
              className={`px-3 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                activeView === "job-match"
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Job Match
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-primary/10 text-primary">
                {jobMatchReport.matchScore}%
              </span>
            </button>
            <button
              onClick={() => setActiveView("recommendations")}
              className={`px-3 py-1 rounded-md transition-all flex items-center gap-1.5 ${
                activeView === "recommendations"
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Recommendations
              <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-amber-500/15 text-amber-600 dark:text-amber-400">
                Top 3
              </span>
            </button>
            <button
              onClick={() => setActiveView("benchmark")}
              className={`px-3 py-1 rounded-md transition-all ${
                activeView === "benchmark"
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Benchmark
            </button>
            <button
              onClick={() => setActiveView("versions")}
              className={`px-3 py-1 rounded-md transition-all ${
                activeView === "versions"
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Versions ({versions.length})
            </button>
            <button
              onClick={() => setActiveView("templates")}
              className={`px-3 py-1 rounded-md transition-all ${
                activeView === "templates"
                  ? "bg-background text-foreground shadow-xs font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Templates
            </button>
            <button
              onClick={() => setActiveView("admin")}
              className={`px-2.5 py-1 rounded-md transition-all text-muted-foreground hover:text-foreground ${
                activeView === "admin" ? "bg-background text-foreground shadow-xs font-semibold" : ""
              }`}
              title="Admin & Rule Weights"
            >
              <Sliders className="size-3.5" />
            </button>
          </nav>
        </div>

        {/* Center / Right: Target Role Selector & Version Switcher & Export */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Target Role Dropdown */}
          <div className="relative">
            <button
              onClick={() => {
                setIsJobDropdownOpen(!isJobDropdownOpen)
                setIsVersionDropdownOpen(false)
              }}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-muted/40 transition-colors text-xs"
            >
              <div className="size-2 rounded-full bg-primary" />
              <div className="flex items-center gap-1.5 text-left">
                <span className="font-semibold text-foreground">{activeTargetJob.company}</span>
                <span className="text-muted-foreground hidden lg:inline">·</span>
                <span className="text-muted-foreground truncate max-w-[130px] hidden lg:inline">
                  {activeTargetJob.title}
                </span>
              </div>
              <ChevronDown className="size-3 text-muted-foreground" />
            </button>

            {isJobDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-72 rounded-xl border border-border bg-popover p-2 shadow-xl z-50 text-xs">
                <div className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  Select Target Company &amp; Role
                </div>
                <div className="space-y-1 max-h-64 overflow-y-auto">
                  {CURATED_TARGET_JOBS.map((job) => (
                    <button
                      key={job.id}
                      onClick={() => {
                        setTargetJob(job)
                        setIsJobDropdownOpen(false)
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${
                        activeTargetJob.id === job.id
                          ? "bg-primary/10 text-primary font-semibold"
                          : "hover:bg-muted/50 text-foreground"
                      }`}
                    >
                      <div>
                        <div className="font-medium text-foreground">{job.company}</div>
                        <div className="text-[11px] text-muted-foreground">{job.title}</div>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-muted">
                        {job.tier}
                      </span>
                    </button>
                  ))}
                </div>
                <div className="pt-2 mt-1 border-t border-border/60">
                  <button
                    onClick={() => {
                      setIsJobDropdownOpen(false)
                      setActiveView("job-match")
                    }}
                    className="w-full text-center py-1.5 rounded-lg bg-muted text-[11px] font-medium text-foreground hover:bg-muted/80 transition-colors"
                  >
                    + Paste Custom Job Description
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Version Switcher */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => {
                setIsVersionDropdownOpen(!isVersionDropdownOpen)
                setIsJobDropdownOpen(false)
              }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-border/70 bg-card hover:bg-muted/40 transition-colors text-xs font-mono"
            >
              <span className="text-muted-foreground">Ver:</span>
              <span className="font-semibold text-foreground">{document.versionTag}</span>
              <ChevronDown className="size-3 text-muted-foreground" />
            </button>

            {isVersionDropdownOpen && (
              <div className="absolute right-0 mt-1.5 w-64 rounded-xl border border-border bg-popover p-2 shadow-xl z-50 text-xs">
                <div className="px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                  <span>Resume Versions</span>
                  <button
                    onClick={() => duplicateCurrentVersion()}
                    title="Duplicate Current Version"
                    className="hover:text-foreground text-primary flex items-center gap-1"
                  >
                    <Copy className="size-3" />
                    <span>Copy</span>
                  </button>
                </div>
                <div className="space-y-1">
                  {versions.map((ver) => (
                    <button
                      key={ver.id}
                      onClick={() => {
                        switchVersion(ver.id)
                        setIsVersionDropdownOpen(false)
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-left transition-colors ${
                        activeVersionId === ver.id
                          ? "bg-primary/10 text-primary font-semibold"
                          : "hover:bg-muted/50 text-foreground"
                      }`}
                    >
                      <div>
                        <div className="font-medium text-foreground">{ver.name}</div>
                        <div className="text-[10px] text-muted-foreground">
                          {ver.targetCompany} · {ver.updatedAt}
                        </div>
                      </div>
                      <span className="text-[10px] font-mono font-bold text-muted-foreground">
                        {ver.versionTag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Compact Score Badges */}
          <div className="hidden xl:flex items-center gap-2 border-l border-border/70 pl-3">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted/40 border border-border/50 text-xs font-mono">
              <span className="text-muted-foreground">ATS:</span>
              <span className="font-bold text-primary">{atsReport.score}</span>
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-muted/40 border border-border/50 text-xs font-mono">
              <span className="text-muted-foreground">Quality:</span>
              <span className="font-bold text-foreground">{qualityReport.overallScore}</span>
            </div>
          </div>

          {/* Export PDF with Pre-Flight Check */}
          <button
            onClick={() => setPreflightOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-xs"
          >
            <Download className="size-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>
    </header>
  )
}
