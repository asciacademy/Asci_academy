"use client"

import React from "react"
import { AsciIcon, IconSize } from "./asci-icon"
import { Asci3DIcon } from "./asci-3d-icon"
import { ThreeDSize } from "./3d/3d-base"
import { cn } from "@/lib/utils"

export type AchievementTier = "bronze" | "silver" | "gold" | "emerald"

export interface AchievementIconProps {
  tier?: AchievementTier
  mode?: "2d" | "3d"
  size?: IconSize
  size3d?: ThreeDSize | number
  isUnlocked?: boolean
  className?: string
}

const TIER_CONTAINER_CLASSES: Record<AchievementTier, string> = {
  bronze: "bg-blue-950/20 border-blue-800/40 text-blue-500",
  silver: "bg-slate-900/20 border-slate-700/40 text-slate-300",
  gold: "bg-[#F2B705]/15 border-[#F2B705]/40 text-[#F2B705]",
  emerald: "bg-primary/20 border-primary/40 text-primary",
}

/**
 * AchievementIcon — Standardized Achievement & Honors Icon Component
 */
export function AchievementIcon({
  tier = "gold",
  mode = "2d",
  size = "md",
  size3d = "md",
  isUnlocked = true,
  className = "",
}: AchievementIconProps) {
  if (mode === "3d") {
    return (
      <Asci3DIcon
        name={isUnlocked ? "empty-badge" : "empty-badge"}
        size={size3d}
        className={cn(!isUnlocked && "opacity-40 grayscale", className)}
        alt={`${tier} Achievement Badge`}
      />
    )
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl border p-2 transition-transform",
        isUnlocked ? TIER_CONTAINER_CLASSES[tier] : "bg-muted/40 border-hairline text-muted-foreground opacity-50",
        className
      )}
    >
      <AsciIcon name="trophy" size={size} tone="inherit" />
    </div>
  )
}
