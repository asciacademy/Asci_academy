"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Briefcase,
  Clock,
  Sparkles,
  MapPin,
  CheckCircle2,
  AlertTriangle,
  Flame,
  ArrowRight,
  ShieldCheck,
  Search,
  SlidersHorizontal,
  Banknote,
  GraduationCap,
} from "lucide-react"
import { useCareerIntelligenceStore } from "@/lib/career-intelligence/system-store"
import type { MatchedInternshipOpportunity } from "@/types/career-intelligence-system"

export function CareerInternshipsTab() {
  const { internships, internshipFilters, setInternshipFilters, setActiveTab } =
    useCareerIntelligenceStore()

  const [selectedInternshipId, setSelectedInternshipId] = useState<string>(
    internships[0]?.id || ""
  )

  const filteredInternships = internships.filter((intern) => {
    if (internshipFilters.remoteOnly && !intern.isRemote) return false
    if (internshipFilters.paidOnly && !intern.isPaid) return false
    if (internshipFilters.urgentOnly && !intern.isUrgent) return false
    if (internshipFilters.search.trim()) {
      const q = internshipFilters.search.toLowerCase()
      return (
        intern.title.toLowerCase().includes(q) ||
        intern.company.toLowerCase().includes(q) ||
        intern.location.toLowerCase().includes(q) ||
        intern.skillsRequired.some((s) => s.toLowerCase().includes(q))
      )
    }
    return true
  })

  const activeIntern =
    internships.find((i) => i.id === selectedInternshipId) || internships[0]

  const urgentCount = internships.filter((i) => i.isUrgent).length

  return (
    <div className="space-y-6">
      {/* 72h Deadline Urgency Banner */}
      {urgentCount > 0 && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-start sm:items-center gap-2.5">
            <Flame className="size-4 text-amber-500 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <span className="font-bold text-foreground">
                Urgent Deadline Alert:
              </span>{" "}
              <span className="text-muted-foreground">
                {urgentCount} saved high-match internships close applications within 72 hours.
              </span>
            </div>
          </div>
          <button
            onClick={() =>
              setInternshipFilters({ urgentOnly: !internshipFilters.urgentOnly })
            }
            className="px-3 py-1.5 rounded-lg bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-all text-xs shrink-0"
          >
            {internshipFilters.urgentOnly ? "Show All Internships" : "Filter Urgent (≤72h)"}
          </button>
        </div>
      )}

      {/* Header & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-border/60 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider uppercase bg-primary/10 text-primary border border-primary/20">
              Curated Opportunities
            </span>
            <span className="text-xs text-muted-foreground font-mono">
              Summer 2026 & Off-Campus Cohorts
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground mt-1.5 font-display">
            Engineering Internships & Co-ops
          </h2>
          <p className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Verified internship programs matching your skill profile and academic calendar. Every listing breaks down requirement coverage and missing evidence.
          </p>
        </div>

        {/* Search & Fast Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="size-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Filter by role, skill, company..."
              value={internshipFilters.search}
              onChange={(e) => setInternshipFilters({ search: e.target.value })}
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground/70 focus:outline-hidden focus:ring-1 focus:ring-primary w-48 sm:w-60"
            />
          </div>

          <button
            onClick={() =>
              setInternshipFilters({ remoteOnly: !internshipFilters.remoteOnly })
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              internshipFilters.remoteOnly
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Remote
          </button>

          <button
            onClick={() =>
              setInternshipFilters({ paidOnly: !internshipFilters.paidOnly })
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              internshipFilters.paidOnly
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-card border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Paid Only
          </button>
        </div>
      </div>

      {/* Grid: Left Internship Feed / Right Match Deep-Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Internship Cards */}
        <div className="lg:col-span-5 space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center justify-between">
            <span>Active Listings ({filteredInternships.length})</span>
            <span>Match %</span>
          </div>

          {filteredInternships.map((intern) => {
            const isSelected = activeIntern?.id === intern.id
            return (
              <div
                key={intern.id}
                onClick={() => setSelectedInternshipId(intern.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer text-left ${
                  isSelected
                    ? "bg-card border-primary ring-1 ring-primary/40"
                    : "bg-card/70 border-border/80 hover:bg-card hover:border-border"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm text-foreground">
                        {intern.company}
                      </span>
                      {intern.fullTimeConversion && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-primary/10 text-primary border border-primary/20">
                          PPO Eligible
                        </span>
                      )}
                      {intern.isUrgent && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 flex items-center gap-1 font-bold">
                          <Flame className="size-2.5" />
                          {intern.deadlineHours}h left
                        </span>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-foreground">
                      {intern.title}
                    </h3>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-primary font-mono text-xs font-bold">
                      <span>{intern.matchScore}%</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground pt-2 border-t border-border/50 font-mono">
                  <span className="flex items-center gap-1">
                    <MapPin className="size-3" />
                    {intern.isRemote ? "Remote" : intern.location}
                  </span>
                  <span>{intern.stipend}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right Column: Deep-Dive Opportunity Intelligence */}
        {activeIntern && (
          <div className="lg:col-span-7 space-y-5">
            <div className="p-6 rounded-2xl bg-card border border-border space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-border/60 pb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-primary">
                      {activeIntern.company}
                    </span>
                    <span className="text-muted-foreground text-xs">•</span>
                    <span className="text-xs text-muted-foreground font-mono">
                      {activeIntern.location}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground font-display mt-0.5">
                    {activeIntern.title}
                  </h3>
                  <div className="text-xs font-mono text-muted-foreground mt-1 flex flex-wrap items-center gap-3">
                    <span>Stipend: <strong className="text-foreground">{activeIntern.stipend}</strong></span>
                    <span>Duration: <strong className="text-foreground">{activeIntern.duration}</strong></span>
                    <span>PPO: <strong className="text-foreground">{activeIntern.fullTimeConversion ? "Yes" : "No"}</strong></span>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center gap-2 font-mono">
                    <span className="text-xs text-muted-foreground">Match:</span>
                    <span className="text-lg font-bold">{activeIntern.matchScore}%</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground font-mono mt-1">
                    Closing: {activeIntern.deadlineHours}h
                  </span>
                </div>
              </div>

              {/* Requirement Match Bar */}
              <div className="p-4 rounded-xl bg-muted/30 border border-border/80 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-foreground font-bold">
                    Requirement Coverage
                  </span>
                  <span className="text-primary font-bold">
                    {activeIntern.matchScore}% Met
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${activeIntern.matchScore}%` }}
                  />
                </div>
                <p className="text-[11px] text-muted-foreground pt-1">
                  Your profile matches <strong>{activeIntern.matchScore}%</strong> of the verified technical requirements.
                </p>
              </div>

              {/* Strong Match Items */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="size-3.5 text-primary" />
                  Strong Match Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeIntern.strongMatchItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-primary/5 border border-primary/15 text-xs text-foreground flex items-center gap-2 font-mono"
                    >
                      <CheckCircle2 className="size-3.5 text-primary shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Missing Evidence Items */}
              <div className="space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 font-bold">
                  <AlertTriangle className="size-3.5 text-amber-500" />
                  Missing Evidence / Skills to Highlight
                </h4>
                <div className="space-y-2">
                  {activeIntern.missingEvidenceItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20 text-xs text-foreground flex items-start gap-2.5"
                    >
                      <AlertTriangle className="size-4 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <div className="font-semibold">{item}</div>
                        <p className="text-muted-foreground text-[11px] mt-0.5">
                          Not explicitly demonstrated in current project bullets. Add supporting coursework or deploy proof before applying.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Required Skills Badges */}
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-bold">
                  Evaluated Competencies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeIntern.skillsRequired.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md bg-card border border-border text-xs font-mono text-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-border/60">
                <Link
                  href="/career/resume-analyzer"
                  className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-border bg-card text-foreground hover:bg-muted/70 text-xs font-semibold text-center transition-all"
                >
                  Fine-Tune Resume Bullets
                </Link>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveTab("recommendations")}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>View Bridging Action</span>
                    <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
