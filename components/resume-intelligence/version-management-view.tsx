"use client"

import React, { useState } from "react"
import {
  Copy,
  Trash2,
  GitCompare,
  Plus,
  ArrowRight,
  CheckCircle2,
  FileText,
  Clock,
  Sparkles,
  Download,
} from "lucide-react"
import { useResumeIntelligenceStore } from "@/lib/resume-intelligence/store"
import type { ResumeVersionSummary } from "@/types/resume"

export function VersionManagementView() {
  const {
    versions,
    activeVersionId,
    switchVersion,
    createVersion,
    duplicateCurrentVersion,
    deleteVersion,
    setActiveView,
    setPreflightOpen,
  } = useResumeIntelligenceStore()

  const [compareSourceId, setCompareSourceId] = useState<string>(
    versions[1]?.id || versions[0]?.id || ""
  )
  const [compareTargetId, setCompareTargetId] = useState<string>(
    versions[0]?.id || ""
  )
  const [isNewVersionModalOpen, setIsNewVersionModalOpen] = useState(false)
  const [newVersionName, setNewVersionName] = useState("")
  const [newVersionCompany, setNewVersionCompany] = useState("")
  const [newVersionRole, setNewVersionRole] = useState("")

  const sourceVer = versions.find((v) => v.id === compareSourceId) || versions[1] || versions[0]
  const targetVer = versions.find((v) => v.id === compareTargetId) || versions[0]

  const handleCreateNewVersion = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newVersionName) return
    createVersion(
      newVersionName,
      newVersionCompany || "Target Tech",
      newVersionRole || "Software Engineer"
    )
    setIsNewVersionModalOpen(false)
    setNewVersionName("")
    setNewVersionCompany("")
    setNewVersionRole("")
  }

  // Delta calculations
  const atsDelta = targetVer.atsScore - sourceVer.atsScore
  const matchDelta = targetVer.jobMatchScore - sourceVer.jobMatchScore
  const impactDelta = targetVer.impactScore - sourceVer.impactScore

  return (
    <div className="flex-1 overflow-y-auto bg-background p-4 sm:p-8 max-w-6xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[11px] font-mono text-primary font-semibold uppercase tracking-wider mb-2">
            <Clock className="size-3.5" />
            <span>Multi-Version Management</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Resume Version History &amp; Comparative Diffs
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl mt-1">
            Maintain tailored resumes calibrated for specific companies without losing your master baseline.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => duplicateCurrentVersion()}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold text-foreground transition-colors"
          >
            <Copy className="size-3.5" />
            <span>Duplicate Active</span>
          </button>
          <button
            onClick={() => setIsNewVersionModalOpen(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-xs"
          >
            <Plus className="size-3.5" />
            <span>Create Version</span>
          </button>
        </div>
      </div>

      {/* VERSION CARDS GRID */}
      <div className="space-y-3">
        <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold">
          Active Saved Versions ({versions.length})
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {versions.map((v) => {
            const isActive = v.id === activeVersionId
            return (
              <div
                key={v.id}
                onClick={() => switchVersion(v.id)}
                className={`p-4 rounded-2xl border text-xs cursor-pointer transition-all space-y-3 relative ${
                  isActive
                    ? "bg-card border-primary ring-1 ring-primary/40 shadow-sm"
                    : "bg-card/70 border-border hover:border-border hover:bg-muted/30"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {v.versionTag}
                    </span>
                    <h3 className="font-bold text-foreground text-sm line-clamp-1 mt-0.5">
                      {v.name}
                    </h3>
                  </div>
                  {isActive && (
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-mono font-semibold">
                      Active
                    </span>
                  )}
                </div>

                <div className="text-[11px] text-muted-foreground">
                  <div>Target: {v.targetCompany}</div>
                  <div>Updated: {v.updatedAt}</div>
                </div>

                {/* Score Pills */}
                <div className="grid grid-cols-3 gap-1.5 pt-1 text-center font-mono">
                  <div className="p-1.5 rounded-md bg-muted/60">
                    <div className="text-[9px] text-muted-foreground">ATS</div>
                    <div className="font-bold text-foreground">{v.atsScore}</div>
                  </div>
                  <div className="p-1.5 rounded-md bg-muted/60">
                    <div className="text-[9px] text-muted-foreground">Match</div>
                    <div className="font-bold text-primary">{v.jobMatchScore}%</div>
                  </div>
                  <div className="p-1.5 rounded-md bg-muted/60">
                    <div className="text-[9px] text-muted-foreground">Impact</div>
                    <div className="font-bold text-foreground">{v.impactScore}</div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-2 border-t border-border/60 text-[11px]">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      switchVersion(v.id)
                      setActiveView("workspace")
                    }}
                    className="text-primary hover:underline font-semibold"
                  >
                    Open in Editor →
                  </button>
                  {versions.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteVersion(v.id)
                      }}
                      className="text-muted-foreground hover:text-rose-500 transition-colors"
                      title="Delete version"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* VERSION COMPARISON ENGINE */}
      <div className="p-6 rounded-2xl border border-border bg-card shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/70 pb-4">
          <div className="flex items-center gap-2">
            <GitCompare className="size-4 text-primary" />
            <h2 className="text-sm font-bold text-foreground">
              Side-by-Side Version Comparison
            </h2>
          </div>

          {/* Source and Target Selectors */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground font-mono">Compare:</span>
            <select
              value={compareSourceId}
              onChange={(e) => setCompareSourceId(e.target.value)}
              className="px-2.5 py-1 rounded-lg border border-border bg-background text-foreground"
            >
              {versions.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.versionTag})
                </option>
              ))}
            </select>
            <ArrowRight className="size-3 text-muted-foreground" />
            <select
              value={compareTargetId}
              onChange={(e) => setCompareTargetId(e.target.value)}
              className="px-2.5 py-1 rounded-lg border border-border bg-background text-foreground font-semibold"
            >
              {versions.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name} ({v.versionTag})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Delta Scores Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl border border-border/70 bg-muted/30 text-center space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              ATS Compatibility
            </div>
            <div className="text-2xl font-mono font-bold text-foreground">
              {sourceVer.atsScore} → {targetVer.atsScore}
            </div>
            <div
              className={`text-xs font-mono font-bold ${
                atsDelta >= 0 ? "text-primary" : "text-rose-500"
              }`}
            >
              {atsDelta >= 0 ? `+${atsDelta}` : atsDelta} pts
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/30 text-center space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Target Job Match
            </div>
            <div className="text-2xl font-mono font-bold text-foreground">
              {sourceVer.jobMatchScore}% → {targetVer.jobMatchScore}%
            </div>
            <div
              className={`text-xs font-mono font-bold ${
                matchDelta >= 0 ? "text-primary" : "text-rose-500"
              }`}
            >
              {matchDelta >= 0 ? `+${matchDelta}%` : `${matchDelta}%`}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-border/70 bg-muted/30 text-center space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
              Quantified Impact
            </div>
            <div className="text-2xl font-mono font-bold text-foreground">
              {sourceVer.impactScore} → {targetVer.impactScore}
            </div>
            <div
              className={`text-xs font-mono font-bold ${
                impactDelta >= 0 ? "text-primary" : "text-rose-500"
              }`}
            >
              {impactDelta >= 0 ? `+${impactDelta}` : impactDelta} pts
            </div>
          </div>
        </div>

        {/* Changes Summary Checklist */}
        <div className="p-4 rounded-xl border border-border/70 bg-muted/20 space-y-3 text-xs">
          <div className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">
            Key Changes &amp; Refinements in {targetVer.name} ({targetVer.versionTag})
          </div>
          <div className="space-y-1.5">
            {targetVer.changesSummary.map((change, idx) => (
              <div key={idx} className="flex items-start gap-2 text-foreground">
                <CheckCircle2 className="size-3.5 text-primary shrink-0 mt-0.5" />
                <span>{change}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CREATE NEW VERSION MODAL */}
      {isNewVersionModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xs">
          <form
            onSubmit={handleCreateNewVersion}
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-4 text-xs"
          >
            <h3 className="text-sm font-bold text-foreground">
              Create Tailored Resume Version
            </h3>
            <p className="text-muted-foreground text-[11px]">
              Clones your active document and configures tailored targeting.
            </p>

            <div className="space-y-1">
              <label className="font-mono text-[10px] uppercase text-muted-foreground">
                Version Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Google SWE Intern v5.1"
                value={newVersionName}
                onChange={(e) => setNewVersionName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase text-muted-foreground">
                  Target Company
                </label>
                <input
                  type="text"
                  placeholder="e.g. Google"
                  value={newVersionCompany}
                  onChange={(e) => setNewVersionCompany(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                />
              </div>
              <div className="space-y-1">
                <label className="font-mono text-[10px] uppercase text-muted-foreground">
                  Target Role
                </label>
                <input
                  type="text"
                  placeholder="e.g. SWE Intern"
                  value={newVersionRole}
                  onChange={(e) => setNewVersionRole(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-border/80">
              <button
                type="button"
                onClick={() => setIsNewVersionModalOpen(false)}
                className="px-3 py-1.5 rounded-lg text-muted-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-lg bg-primary text-primary-foreground font-semibold"
              >
                Create
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}
