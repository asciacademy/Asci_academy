"use client"

import * as React from "react"
import Link from "next/link"
import { Award, BookOpen, Target, ExternalLink, ShieldCheck } from "lucide-react"
import { cn } from "@/lib/utils"
import { BaseCard } from "./base-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export interface ProfileCardProps {
  name: string
  headline?: string
  targetRole?: string
  avatarUrl?: string
  readinessScore?: number
  coursesCount?: number
  certificatesCount?: number
  verified?: boolean
  profileHref?: string
  portfolioHref?: string
  className?: string
}

export function ProfileCard({
  name,
  headline = "Software Engineering Fellow",
  targetRole = "Full-Stack AI Systems",
  avatarUrl,
  readinessScore = 78,
  coursesCount = 4,
  certificatesCount = 2,
  verified = true,
  profileHref = "/profile",
  portfolioHref = "/portfolio",
  className,
}: ProfileCardProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <BaseCard className={cn("space-y-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12 rounded-[8px] border border-border">
            <AvatarImage src={avatarUrl} alt={name} />
            <AvatarFallback className="rounded-[8px] font-semibold text-sm bg-secondary text-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="asci-h4 font-semibold text-foreground line-clamp-1">{name}</h4>
              {verified && (
                <ShieldCheck className="h-4 w-4 text-primary dark:text-sky-400 shrink-0" />
              )}
            </div>
            <p className="asci-small text-muted-foreground line-clamp-1">{headline}</p>
          </div>
        </div>

        <Button size="xs" variant="outline" asChild>
          <Link href={profileHref}>Settings</Link>
        </Button>
      </div>

      {/* Target Goal Pill */}
      {targetRole && (
        <div className="flex items-center gap-2 p-2 rounded-[6px] bg-secondary/50 border border-border/50 text-xs">
          <Target className="h-3.5 w-3.5 text-primary shrink-0" />
          <span className="text-muted-foreground">Target Role:</span>
          <span className="font-semibold text-foreground font-mono truncate">{targetRole}</span>
        </div>
      )}

      {/* 3 Metric Counters */}
      <div className="grid grid-cols-3 gap-2 pt-1 border-t border-border/50 text-center">
        <div className="p-2 rounded-[6px] bg-card border border-border/40">
          <span className="text-[11px] font-mono text-muted-foreground block">Readiness</span>
          <span className="text-sm font-bold font-mono text-primary dark:text-sky-400">
            {readinessScore}%
          </span>
        </div>
        <div className="p-2 rounded-[6px] bg-card border border-border/40">
          <span className="text-[11px] font-mono text-muted-foreground block">Courses</span>
          <span className="text-sm font-bold font-mono text-foreground">{coursesCount}</span>
        </div>
        <div className="p-2 rounded-[6px] bg-card border border-border/40">
          <span className="text-[11px] font-mono text-muted-foreground block">Certificates</span>
          <span className="text-sm font-bold font-mono text-primary">{certificatesCount}</span>
        </div>
      </div>

      {/* View Portfolio Action */}
      {portfolioHref && (
        <div className="pt-1">
          <Button size="sm" variant="secondary" className="w-full" asChild>
            <Link href={portfolioHref} className="flex items-center justify-center gap-1.5">
              <span>View Public Portfolio</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      )}
    </BaseCard>
  )
}
