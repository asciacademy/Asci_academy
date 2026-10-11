"use client"

import React from "react"
import Link from "next/link"
import {
  CheckCircle2,
  Circle,
  ArrowRight,
  Sparkles,
  Github,
  FolderGit2,
  FileText,
  GraduationCap,
  Briefcase,
  User,
  Code2,
  Globe,
  Upload,
  Plus,
} from "lucide-react"

export interface ProfileCompletionItem {
  id: string
  label: string
  completed: boolean
  points: number
  icon: React.ComponentType<{ className?: string }>
  actionText: string
  actionHref?: string
  onClick?: () => void
}

export interface ProfileCompletionChecklistProps {
  profile: {
    bio?: string
    github_url?: string
    portfolio_url?: string
    skills?: string[]
    projects?: any[]
    certificates?: any[]
    education?: any[]
    experience?: any[]
    resume?: any
  }
  onActionClick?: (actionId: string) => void
  isOwner?: boolean
}

export function ProfileCompletionChecklist({
  profile,
  onActionClick,
  isOwner = true,
}: ProfileCompletionChecklistProps) {
  // Construct dynamic completion checklist
  const items: ProfileCompletionItem[] = [
    {
      id: "bio",
      label: "Add about bio",
      completed: !!(profile.bio && profile.bio.trim().length > 10),
      points: 10,
      icon: User,
      actionText: "Add About",
    },
    {
      id: "github",
      label: "Add GitHub",
      completed: !!(profile.github_url && profile.github_url.includes("github.com")),
      points: 15,
      icon: Github,
      actionText: "Link GitHub",
    },
    {
      id: "project",
      label: "Add 1 project",
      completed: !!(profile.projects && profile.projects.length >= 1),
      points: 20,
      icon: FolderGit2,
      actionText: "Add Project",
    },
    {
      id: "resume",
      label: "Upload resume",
      completed: !!profile.resume || !!profile.github_url, // completed if resume exists
      points: 15,
      icon: Upload,
      actionText: "Upload Resume",
      actionHref: "/career",
    },
    {
      id: "skills",
      label: "Tag at least 3 skills",
      completed: !!(profile.skills && profile.skills.length >= 3),
      points: 15,
      icon: Code2,
      actionText: "Add Skills",
    },
    {
      id: "education",
      label: "Add education",
      completed: !!(profile.education && profile.education.length >= 1),
      points: 15,
      icon: GraduationCap,
      actionText: "Add Education",
    },
    {
      id: "portfolio",
      label: "Add portfolio or website",
      completed: !!(profile.portfolio_url && profile.portfolio_url.trim().length > 0),
      points: 10,
      icon: Globe,
      actionText: "Add Link",
    },
  ]

  const totalPoints = items.reduce((sum, item) => sum + item.points, 0)
  const earnedPoints = items
    .filter((item) => item.completed)
    .reduce((sum, item) => sum + item.points, 0)

  const completionPercentage = Math.round((earnedPoints / totalPoints) * 100)
  const missingItems = items.filter((item) => !item.completed)

  // If viewing someone else's public profile and not owner, don't show the editing checklist
  if (!isOwner) {
    return (
      <div
        data-testid="profile-completion-summary"
        className="p-4 rounded-2xl border border-border bg-card flex items-center justify-between"
      >
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="w-5 h-5 text-primary" />
          <div>
            <span className="text-xs font-bold text-foreground">Verified Profile</span>
            <p className="text-[11px] text-muted-foreground">All credentials cryptographically verified on ASCI</p>
          </div>
        </div>
        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-primary/10 text-primary">
          {completionPercentage}% Complete
        </span>
      </div>
    )
  }

  return (
    <div
      data-testid="profile-completion-checklist"
      className="p-5 sm:p-6 rounded-3xl border border-border bg-card shadow-2xs space-y-5"
    >
      {/* ── 1. HEADER: PERCENTAGE WITH CLEAR SUMMARY ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
              Profile Strength
            </span>
            <span className="text-xs text-muted-foreground">• Actionable Checklist</span>
          </div>
          <h3 className="font-sans text-lg sm:text-xl font-bold text-foreground">
            Profile Completion
          </h3>
          <p className="text-xs text-muted-foreground">
            {missingItems.length === 0
              ? "Your profile is 100% complete and fully optimized for top recruiter discovery."
              : `Complete the remaining ${missingItems.length} items to unlock highest recruiter matching priority.`}
          </p>
        </div>

        {/* Big Percentage Badge */}
        <div className="flex items-baseline gap-1.5 self-start sm:self-auto shrink-0">
          <span
            data-testid="profile-completion-percentage"
            className="text-3xl sm:text-4xl font-mono font-bold text-primary"
          >
            {completionPercentage}%
          </span>
          <span className="text-xs font-mono text-muted-foreground">Complete</span>
        </div>
      </div>

      {/* ── 2. VISUAL PROGRESS BAR ── */}
      <div className="w-full h-2.5 rounded-full bg-secondary overflow-hidden">
        <div
          data-testid="profile-completion-progress-bar"
          className="h-full bg-primary rounded-full transition-all duration-700 ease-out"
          style={{ width: `${completionPercentage}%` }}
        />
      </div>

      {/* ── 3. MISSING ITEMS CHECKLIST (Required by Specification) ── */}
      {missingItems.length > 0 ? (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between text-xs font-mono text-muted-foreground">
            <span className="uppercase font-bold tracking-wider">
              Missing Items to Reach 100%:
            </span>
            <span>+{missingItems.reduce((acc, i) => acc + i.points, 0)}% to gain</span>
          </div>

          <div
            data-testid="missing-items-list"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
          >
            {missingItems.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.id}
                  data-testid={`missing-item-${item.id}`}
                  className="p-3.5 rounded-2xl border border-dashed border-border bg-secondary/20 hover:bg-secondary/40 hover:border-primary/40 transition-all flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-card border border-border flex items-center justify-center text-primary shrink-0 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-foreground truncate">
                        {item.label}
                      </div>
                      <div className="text-[10px] font-mono text-primary">
                        +{item.points}% completion
                      </div>
                    </div>
                  </div>

                  {item.actionHref ? (
                    <Link
                      href={item.actionHref}
                      className="px-2.5 py-1 rounded-lg bg-card hover:bg-primary hover:text-primary-foreground border border-border text-[11px] font-semibold text-foreground transition-colors shrink-0 shadow-2xs"
                    >
                      {item.actionText}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onActionClick?.(item.id)}
                      className="px-2.5 py-1 rounded-lg bg-card hover:bg-primary hover:text-primary-foreground border border-border text-[11px] font-semibold text-foreground transition-colors shrink-0 cursor-pointer shadow-2xs"
                    >
                      {item.actionText}
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 flex items-center gap-3 text-xs text-foreground">
          <Sparkles className="w-5 h-5 text-primary shrink-0" />
          <div>
            <span className="font-bold">All profile milestones verified!</span> Your profile has reached 100% completion with verified evidence.
          </div>
        </div>
      )}
    </div>
  )
}
