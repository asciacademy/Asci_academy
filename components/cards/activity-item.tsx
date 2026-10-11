"use client"

import * as React from "react"
import Link from "next/link"
import {
  CheckCircle2,
  Flame,
  Trophy,
  GitCommit,
  Briefcase,
  BookOpen,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

export type ActivityType =
  | "lesson"
  | "project"
  | "challenge"
  | "application"
  | "badge"
  | "streak"
  | "general"

export interface ActivityItemProps {
  id: string
  title: string
  description?: string
  timestamp: string
  type?: ActivityType
  xp?: number
  href?: string
  icon?: React.ComponentType<{ className?: string }>
  className?: string
}

export function ActivityItem({
  title,
  description,
  timestamp,
  type = "general",
  xp,
  href,
  icon: CustomIcon,
  className,
}: ActivityItemProps) {
  const getDefaultIcon = () => {
    switch (type) {
      case "lesson":
        return <BookOpen className="size-3.5 text-primary" />
      case "project":
        return <GitCommit className="size-3.5 text-foreground" />
      case "challenge":
        return <CheckCircle2 className="size-3.5 text-[var(--success)]" />
      case "application":
        return <Briefcase className="size-3.5 text-accent" />
      case "badge":
        return <Trophy className="size-3.5 text-amber-500" />
      case "streak":
        return <Flame className="size-3.5 text-orange-500 fill-orange-500/20" />
      default:
        return <Zap className="size-3.5 text-muted-foreground" />
    }
  }

  const content = (
    <div
      data-slot="activity-item"
      className={cn(
        "group flex items-start justify-between gap-3 py-3 px-3.5 rounded-lg border border-transparent transition-colors hover:border-border hover:bg-secondary/30",
        className
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-secondary mt-0.5">
          {CustomIcon ? <CustomIcon className="size-3.5 text-foreground" /> : getDefaultIcon()}
        </div>

        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-medium text-foreground tracking-tight line-clamp-1 group-hover:text-primary transition-colors">
            {title}
          </p>
          {description && (
            <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
              {description}
            </p>
          )}
          <span className="text-[11px] font-mono text-muted-foreground mt-1 inline-block">
            {timestamp}
          </span>
        </div>
      </div>

      {typeof xp === "number" && xp > 0 && (
        <span className="shrink-0 inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
          +{xp} XP
        </span>
      )}
    </div>
  )

  if (href) {
    return (
      <Link href={href} className="block no-underline">
        {content}
      </Link>
    )
  }

  return content
}
