"use client"

import React from "react"
import {
  RotateCcw,
  SlidersHorizontal,
  MapPin,
  Sparkles,
  Building,
  Clock,
  GraduationCap,
  Coins,
  Briefcase,
  Users,
  Trophy,
  Award,
  Check,
} from "lucide-react"
import { DiscoverFilterState, DiscoverTabId } from "./types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export interface FilterRailProps {
  filters: DiscoverFilterState
  onChange: (updated: Partial<DiscoverFilterState>) => void
  onReset: () => void
  activeCategory: DiscoverTabId
  className?: string
}

const COMMON_LOCATIONS = ["Bengaluru", "Remote", "Hyderabad", "Delhi NCR", "Pune", "Mumbai"]
const COMMON_SKILLS = ["Python", "FastAPI", "ML", "PyTorch", "React", "Next.js", "Docker", "Go", "SQL", "C++"]
const COMMON_ORGS = ["Acme Labs", "Microsoft", "Google Cloud", "Razorpay", "NASA Space Apps", "AnitaB.org", "OpenAI"]

export function FilterRail({
  filters,
  onChange,
  onReset,
  activeCategory,
  className = "",
}: FilterRailProps) {
  const toggleArrayItem = <K extends keyof DiscoverFilterState>(
    key: K,
    val: string
  ) => {
    const arr = (filters[key] as unknown as string[]) || []
    const next = arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val]
    onChange({ [key]: next } as Partial<DiscoverFilterState>)
  }

  // Count active filters (excluding category and search)
  const activeCount =
    filters.locations.length +
    (filters.remoteOnly ? 1 : 0) +
    filters.skills.length +
    filters.organizations.length +
    (filters.deadline !== "all" ? 1 : 0) +
    filters.eligibility.length +
    (filters.stipendMin ? 1 : 0) +
    (filters.paidOnly ? 1 : 0) +
    filters.duration.length +
    filters.internshipMode.length +
    (filters.salaryMin ? 1 : 0) +
    filters.experience.length +
    filters.employmentType.length +
    filters.teamSize.length +
    filters.hackathonMode.length +
    filters.themes.length +
    filters.prizeType.length +
    filters.competitionCategory.length +
    filters.difficulty.length +
    filters.competitionEligibility.length

  return (
    <div className={`space-y-6 text-xs ${className}`}>
      {/* Header with Active Count & Clear All */}
      <div className="flex items-center justify-between pb-3 border-b border-border/80">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="size-3.5 text-primary" />
          <span className="font-bold text-foreground">Filters</span>
          {activeCount > 0 && (
            <Badge variant="secondary" className="text-[10px] font-mono px-1.5 py-0">
              {activeCount}
            </Badge>
          )}
        </div>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="text-[11px] font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer transition-colors"
          >
            <RotateCcw className="size-3" />
            <span>Clear all</span>
          </button>
        )}
      </div>

      {/* ── 1. GENERAL FILTERS (Always Present) ── */}
      <div className="space-y-5">
        {/* Remote Toggle */}
        <div className="flex items-center justify-between p-2.5 rounded-xl border border-border/80 bg-secondary/30">
          <span className="font-medium text-foreground">Remote Only</span>
          <button
            type="button"
            role="switch"
            aria-checked={filters.remoteOnly}
            onClick={() => onChange({ remoteOnly: !filters.remoteOnly })}
            className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
              filters.remoteOnly ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`size-3.5 rounded-full bg-white transition-transform absolute top-0.5 left-0.5 ${
                filters.remoteOnly ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {/* Location Filter */}
        <div className="space-y-2">
          <label className="font-semibold text-foreground flex items-center gap-1.5">
            <MapPin className="size-3.5 text-muted-foreground" />
            <span>Location</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {COMMON_LOCATIONS.map((loc) => {
              const active = filters.locations.includes(loc)
              return (
                <button
                  key={loc}
                  type="button"
                  onClick={() => toggleArrayItem("locations", loc)}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${
                    active
                      ? "bg-primary/10 border-primary text-primary font-semibold"
                      : "border-border/70 bg-card hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  {active && <Check className="size-3 inline mr-1" />}
                  {loc}
                </button>
              )
            })}
          </div>
        </div>

        {/* Skills Filter */}
        <div className="space-y-2">
          <label className="font-semibold text-foreground flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-muted-foreground" />
            <span>Skills Required</span>
          </label>
          <div className="flex flex-wrap gap-1.5">
            {COMMON_SKILLS.map((skill) => {
              const active = filters.skills.includes(skill)
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleArrayItem("skills", skill)}
                  className={`text-[11px] font-mono px-2 py-0.5 rounded-md border transition-colors cursor-pointer ${
                    active
                      ? "bg-primary/10 border-primary text-primary font-semibold"
                      : "border-border/70 bg-card hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  {active && <Check className="size-3 inline mr-1" />}
                  {skill}
                </button>
              )
            })}
          </div>
        </div>

        {/* Deadline Urgency */}
        <div className="space-y-2">
          <label className="font-semibold text-foreground flex items-center gap-1.5">
            <Clock className="size-3.5 text-muted-foreground" />
            <span>Deadline</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              { id: "all", label: "Anytime" },
              { id: "closing_today", label: "Closing < 24h" },
              { id: "this_week", label: "This Week" },
              { id: "this_month", label: "This Month" },
            ].map((dl) => (
              <button
                key={dl.id}
                type="button"
                onClick={() => onChange({ deadline: dl.id })}
                className={`text-[11px] p-2 rounded-lg border text-center transition-colors cursor-pointer ${
                  filters.deadline === dl.id
                    ? "bg-primary/10 border-primary text-primary font-semibold"
                    : "border-border/70 bg-card hover:bg-secondary text-muted-foreground"
                }`}
              >
                {dl.label}
              </button>
            ))}
          </div>
        </div>

        {/* Organizations */}
        <div className="space-y-2">
          <label className="font-semibold text-foreground flex items-center gap-1.5">
            <Building className="size-3.5 text-muted-foreground" />
            <span>Organization</span>
          </label>
          <div className="space-y-1">
            {COMMON_ORGS.map((org) => {
              const active = filters.organizations.includes(org)
              return (
                <button
                  key={org}
                  type="button"
                  onClick={() => toggleArrayItem("organizations", org)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg border text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-primary/10 border-primary text-primary font-semibold"
                      : "border-border/60 bg-card hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  <span className="truncate">{org}</span>
                  {active && <Check className="size-3 text-primary shrink-0" />}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── 2. ADAPTIVE CATEGORY FILTERS ── */}

      {/* A. INTERNSHIP ADAPTIVE FILTERS */}
      {(activeCategory === "internships" || activeCategory === "all") && (
        <div className="pt-4 border-t border-border/80 space-y-4">
          <div className="flex items-center gap-1.5 font-bold text-foreground">
            <Coins className="size-3.5 text-primary" />
            <span>Internship Filters</span>
          </div>

          {/* Paid Only Switch */}
          <div className="flex items-center justify-between p-2 rounded-lg border border-border/70 bg-card">
            <span className="text-[11px] text-foreground">Stipend Available</span>
            <button
              type="button"
              role="switch"
              aria-checked={filters.paidOnly}
              onClick={() => onChange({ paidOnly: !filters.paidOnly })}
              className={`w-8 h-4.5 rounded-full transition-colors relative cursor-pointer ${
                filters.paidOnly ? "bg-primary" : "bg-muted"
              }`}
            >
              <span
                className={`size-3 rounded-full bg-white transition-transform absolute top-0.5 left-0.5 ${
                  filters.paidOnly ? "translate-x-3.5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Duration */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-muted-foreground">Duration</span>
            <div className="flex flex-wrap gap-1.5">
              {["1–3 Months", "3–6 Months", "6+ Months"].map((dur) => {
                const active = filters.duration.includes(dur)
                return (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => toggleArrayItem("duration", dur)}
                    className={`text-[10px] px-2 py-1 rounded border transition-colors cursor-pointer ${
                      active
                        ? "bg-primary/10 border-primary text-primary dark:text-sky-400 font-semibold"
                        : "border-border/60 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {active && <Check className="size-2.5 inline mr-1" />}
                    {dur}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* B. JOB ADAPTIVE FILTERS */}
      {(activeCategory === "jobs" || activeCategory === "all") && (
        <div className="pt-4 border-t border-border/80 space-y-4">
          <div className="flex items-center gap-1.5 font-bold text-foreground">
            <Briefcase className="size-3.5 text-blue-500" />
            <span>Job Filters</span>
          </div>

          {/* Salary Minimum */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-muted-foreground">Minimum Salary</span>
            <div className="grid grid-cols-3 gap-1">
              {[
                { min: 600000, label: "6+ LPA" },
                { min: 1200000, label: "12+ LPA" },
                { min: 2000000, label: "20+ LPA" },
              ].map((sal) => (
                <button
                  key={sal.min}
                  type="button"
                  onClick={() => onChange({ salaryMin: filters.salaryMin === sal.min ? null : sal.min })}
                  className={`text-[10px] py-1 px-1.5 rounded border text-center transition-colors cursor-pointer ${
                    filters.salaryMin === sal.min
                      ? "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-bold"
                      : "border-border/60 bg-card hover:bg-secondary text-muted-foreground"
                  }`}
                >
                  {sal.label}
                </button>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-muted-foreground">Experience</span>
            <div className="flex flex-wrap gap-1.5">
              {["Entry Level (0-1 yr)", "1-2 Years", "2-3 Years"].map((exp) => {
                const active = filters.experience.includes(exp)
                return (
                  <button
                    key={exp}
                    type="button"
                    onClick={() => toggleArrayItem("experience", exp)}
                    className={`text-[10px] px-2 py-1 rounded border transition-colors cursor-pointer ${
                      active
                        ? "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-semibold"
                        : "border-border/60 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {active && <Check className="size-2.5 inline mr-1" />}
                    {exp}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* C. HACKATHON ADAPTIVE FILTERS */}
      {(activeCategory === "hackathons" || activeCategory === "all") && (
        <div className="pt-4 border-t border-border/80 space-y-4">
          <div className="flex items-center gap-1.5 font-bold text-foreground">
            <Trophy className="size-3.5 text-amber-500" />
            <span>Hackathon Filters</span>
          </div>

          {/* Team Size */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-muted-foreground">Team Size</span>
            <div className="flex flex-wrap gap-1.5">
              {["Solo (1)", "2–4 Members", "5+ Members"].map((team) => {
                const active = filters.teamSize.includes(team)
                return (
                  <button
                    key={team}
                    type="button"
                    onClick={() => toggleArrayItem("teamSize", team)}
                    className={`text-[10px] px-2 py-1 rounded border transition-colors cursor-pointer ${
                      active
                        ? "bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400 font-semibold"
                        : "border-border/60 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {active && <Check className="size-2.5 inline mr-1" />}
                    {team}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Theme */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-muted-foreground">Themes</span>
            <div className="flex flex-wrap gap-1.5">
              {["AI/ML", "Web3", "FinTech", "Open Innovation"].map((th) => {
                const active = filters.themes.includes(th)
                return (
                  <button
                    key={th}
                    type="button"
                    onClick={() => toggleArrayItem("themes", th)}
                    className={`text-[10px] px-2 py-1 rounded border transition-colors cursor-pointer ${
                      active
                        ? "bg-amber-500/10 border-amber-500 text-amber-600 dark:text-amber-400 font-semibold"
                        : "border-border/60 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {active && <Check className="size-2.5 inline mr-1" />}
                    {th}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* D. COMPETITION ADAPTIVE FILTERS */}
      {(activeCategory === "competitions" || activeCategory === "all") && (
        <div className="pt-4 border-t border-border/80 space-y-4">
          <div className="flex items-center gap-1.5 font-bold text-foreground">
            <Award className="size-3.5 text-purple-500" />
            <span>Competition Filters</span>
          </div>

          {/* Difficulty */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold text-muted-foreground">Difficulty</span>
            <div className="grid grid-cols-3 gap-1">
              {["Beginner", "Intermediate", "Advanced"].map((diff) => {
                const active = filters.difficulty.includes(diff)
                return (
                  <button
                    key={diff}
                    type="button"
                    onClick={() => toggleArrayItem("difficulty", diff)}
                    className={`text-[10px] py-1 px-1 rounded border text-center transition-colors cursor-pointer ${
                      active
                        ? "bg-purple-500/10 border-purple-500 text-purple-600 dark:text-purple-400 font-semibold"
                        : "border-border/60 bg-card hover:bg-secondary text-muted-foreground"
                    }`}
                  >
                    {diff}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
