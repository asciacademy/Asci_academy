"use client"

import React from "react"
import {
  Code,
  Trophy,
  Briefcase,
  GraduationCap,
  Globe,
  MapPin,
  Building,
  Sparkles,
  XCircle,
  Clock,
  CheckCircle2,
  Tag,
  Target,
  BookOpen,
  FolderGit2,
  Users,
} from "lucide-react"
import type { OpportunityType, OpportunityMode, OpportunityStatus } from "@/types/opportunities"

export interface OpportunityBadgeProps {
  type?: OpportunityType | string
  mode?: OpportunityMode | string
  status?: OpportunityStatus | string
  label?: string
  variant?: "type" | "mode" | "featured" | "status" | "employment_type" | "department"
  className?: string
}

export function OpportunityBadge({
  type,
  mode,
  status,
  label,
  variant = "type",
  className = "",
}: OpportunityBadgeProps) {
  // Status Badges (Closed, Expired, Verified)
  if (variant === "status" && status) {
    const s = status.toLowerCase()
    if (s === "closed") {
      return (
        <span
          data-testid="badge-status-closed"
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/30 backdrop-blur-xs ${className}`}
        >
          <XCircle className="w-3 h-3 text-rose-400" />
          <span>Position Closed</span>
        </span>
      )
    }
    if (s === "expired") {
      return (
        <span
          data-testid="badge-status-expired"
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-zinc-500/15 text-zinc-300 border border-zinc-500/30 backdrop-blur-xs ${className}`}
        >
          <Clock className="w-3 h-3 text-zinc-400" />
          <span>Expired</span>
        </span>
      )
    }
    if (s === "verified") {
      return (
        <span
          data-testid="badge-status-verified"
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20 backdrop-blur-xs ${className}`}
        >
          <CheckCircle2 className="w-3 h-3 text-primary" />
          <span>Verified</span>
        </span>
      )
    }
  }

  // Employment Type Badge (Full-Time, Contract, etc.)
  if (variant === "employment_type" && label) {
    return (
      <span
        data-testid="badge-employment-type"
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 backdrop-blur-xs ${className}`}
      >
        <Briefcase className="w-3 h-3 text-cyan-400" />
        <span className="capitalize">{label}</span>
      </span>
    )
  }

  // Department Badge
  if (variant === "department" && label) {
    return (
      <span
        data-testid="badge-department"
        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-foreground border border-border backdrop-blur-xs ${className}`}
      >
        <Building className="w-3 h-3 text-muted-foreground" />
        <span>{label}</span>
      </span>
    )
  }
  // Mode Badges
  if (variant === "mode" && mode) {
    const normalizedMode = mode.toLowerCase()
    if (normalizedMode === "online") {
      return (
        <span
          data-testid="badge-mode-online"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-secondary text-muted-foreground border border-border ${className}`}
        >
          <Globe className="w-3 h-3 text-muted-foreground" />
          <span>Online</span>
        </span>
      )
    }

    if (normalizedMode === "hybrid") {
      return (
        <span
          data-testid="badge-mode-hybrid"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-secondary text-muted-foreground border border-border ${className}`}
        >
          <Building className="w-3 h-3 text-muted-foreground" />
          <span>Hybrid</span>
        </span>
      )
    }

    return (
      <span
        data-testid="badge-mode-in-person"
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-secondary text-muted-foreground border border-border ${className}`}
      >
        <MapPin className="w-3 h-3 text-muted-foreground" />
        <span>In-Person</span>
      </span>
    )
  }

  // Featured Badge
  if (variant === "featured") {
    return (
      <span
        data-testid="badge-featured"
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 shadow-2xs ${className}`}
      >
        <Sparkles className="w-3 h-3 text-amber-500" />
        <span>Featured</span>
      </span>
    )
  }

  // Type Badges (Hackathon, Competition, Internship, Job)
  const normalizedType = (type || "hackathon").toLowerCase()

  switch (normalizedType) {
    case "hackathon":
      return (
        <span
          data-testid="badge-type-hackathon"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 ${className}`}
        >
          <Code className="w-3 h-3 text-purple-500" />
          <span>Hackathon</span>
        </span>
      )

    case "competition":
      return (
        <span
          data-testid="badge-type-competition"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 ${className}`}
        >
          <Trophy className="w-3 h-3 text-amber-500" />
          <span>Competition</span>
        </span>
      )

    case "internship":
      return (
        <span
          data-testid="badge-type-internship"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 ${className}`}
        >
          <Briefcase className="w-3 h-3 text-blue-500" />
          <span>Internship</span>
        </span>
      )

    case "job":
      return (
        <span
          data-testid="badge-type-job"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/20 ${className}`}
        >
          <Briefcase className="w-3 h-3 text-primary" />
          <span>Job</span>
        </span>
      )

    case "scholarship":
    case "fellowship":
      return (
        <span
          data-testid="badge-type-scholarship"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 ${className}`}
        >
          <GraduationCap className="w-3 h-3 text-purple-500" />
          <span className="capitalize">{normalizedType}</span>
        </span>
      )

    case "hiring_challenge":
    case "hiring challenge":
      return (
        <span
          data-testid="badge-type-hiring-challenge"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20 ${className}`}
        >
          <Target className="w-3 h-3 text-rose-400" />
          <span>Hiring Challenge</span>
        </span>
      )

    case "learning_program":
    case "learning program":
      return (
        <span
          data-testid="badge-type-learning-program"
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-sky-500/10 text-sky-300 border border-sky-500/20 backdrop-blur-xs ${className}`}
        >
          <BookOpen className="w-3 h-3 text-sky-400" />
          <span>Learning Program</span>
        </span>
      )

    case "project":
      return (
        <span
          data-testid="badge-type-project"
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 backdrop-blur-xs ${className}`}
        >
          <FolderGit2 className="w-3 h-3 text-indigo-400" />
          <span>Project</span>
        </span>
      )

    case "research":
      return (
        <span
          data-testid="badge-type-research"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-teal-500/10 text-teal-600 dark:text-teal-400 border border-teal-500/20 ${className}`}
        >
          <GraduationCap className="w-3 h-3 text-teal-500" />
          <span>Research</span>
        </span>
      )

    case "open_source":
    case "open-source":
    case "open source":
      return (
        <span
          data-testid="badge-type-open-source"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-primary/10 text-primary dark:text-sky-400 border border-primary/20 ${className}`}
        >
          <Code className="w-3 h-3 text-primary" />
          <span>Open Source</span>
        </span>
      )

    case "mentorship":
      return (
        <span
          data-testid="badge-type-mentorship"
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 ${className}`}
        >
          <Users className="w-3 h-3 text-violet-500" />
          <span>Mentorship</span>
        </span>
      )

    default:
      return (
        <span
          data-testid="badge-type-default"
          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/10 text-white/70 border border-white/10 backdrop-blur-xs ${className}`}
        >
          <span className="capitalize">{normalizedType}</span>
        </span>
      )
  }
}
