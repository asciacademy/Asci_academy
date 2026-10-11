"use client"

import * as React from "react"
import type { LucideIcon } from "lucide-react"
import { TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { BaseCard } from "./base-card"

export interface StatCardProps {
  label: string
  value: string | number
  icon?: LucideIcon
  delta?: {
    value: string
    trend?: "up" | "down" | "neutral"
    label?: string
  }
  description?: string
  accent?: boolean
  className?: string
}

export function StatCard({
  label,
  value,
  icon: IconComponent,
  delta,
  description,
  accent = false,
  className,
}: StatCardProps) {
  return (
    <BaseCard
      className={cn(
        "flex flex-col justify-between space-y-3",
        accent && "border-primary/30 ring-1 ring-primary/20",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="asci-label text-muted-foreground font-semibold">{label}</span>
        {IconComponent && (
          <div className="size-8 rounded-[6px] bg-secondary flex items-center justify-center text-muted-foreground">
            <IconComponent className="h-4 w-4" />
          </div>
        )}
      </div>

      <div>
        <div className="text-2xl sm:text-3xl font-bold font-mono text-foreground tracking-tight">
          {value}
        </div>

        {delta && (
          <div className="flex items-center gap-1.5 pt-1.5 text-xs font-mono">
            {delta.trend === "up" && (
              <span className="inline-flex items-center text-primary dark:text-sky-400 font-semibold gap-0.5">
                <TrendingUp className="h-3 w-3" />
                <span>{delta.value}</span>
              </span>
            )}
            {delta.trend === "down" && (
              <span className="inline-flex items-center text-destructive font-semibold gap-0.5">
                <TrendingDown className="h-3 w-3" />
                <span>{delta.value}</span>
              </span>
            )}
            {delta.trend === "neutral" && (
              <span className="text-muted-foreground font-medium">{delta.value}</span>
            )}
            {delta.label && <span className="text-muted-foreground">{delta.label}</span>}
          </div>
        )}

        {description && (
          <p className="asci-caption text-muted-foreground pt-1 line-clamp-1">{description}</p>
        )}
      </div>
    </BaseCard>
  )
}
