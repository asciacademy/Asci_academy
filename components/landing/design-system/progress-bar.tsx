"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type ProgressSize = "sm" | "md" | "lg"

export interface ProgressBarProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number // 0 to 100
  label?: string
  showValueText?: boolean
  indeterminate?: boolean
  size?: ProgressSize
}

/**
 * ============================================================================
 * ASCI ACADEMY PROGRESS BAR
 * ============================================================================
 * Deterministic progress metric.
 * - Track: Pearl border / Obsidian surface
 * - Fill: Action Sapphire (#0D6EFD)
 * - JetBrains Mono tabular percentage display
 */
export const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  (
    {
      value = 0,
      label,
      showValueText = true,
      indeterminate = false,
      size = "md",
      className,
      ...props
    },
    ref
  ) => {
    const clampedValue = Math.min(100, Math.max(0, value))

    const heightStyles: Record<ProgressSize, string> = {
      sm: "h-1.5 rounded-[4px]",
      md: "h-2 rounded-[6px]",
      lg: "h-3 rounded-[8px]",
    }

    return (
      <div ref={ref} className={cn("w-full space-y-1.5", className)} {...props}>
        {(label || showValueText) && (
          <div className="flex items-center justify-between text-[11px] font-mono select-none">
            {label && (
              <span className="text-[#64748B] dark:text-[#94A3B8] uppercase tracking-wider font-medium">
                {label}
              </span>
            )}
            {showValueText && !indeterminate && (
              <span className="text-obsidian dark:text-pearl font-semibold [font-feature-settings:'tnum'_1]">
                {clampedValue}%
              </span>
            )}
          </div>
        )}

        <div
          role="progressbar"
          aria-valuenow={indeterminate ? undefined : clampedValue}
          aria-valuemin={0}
          aria-valuemax={100}
          className={cn(
            "w-full bg-[#E2E8F0] dark:bg-[#111722] overflow-hidden relative",
            heightStyles[size]
          )}
        >
          {indeterminate ? (
            <div className="h-full bg-action-sapphire w-1/3 rounded-full animate-[progress-indeterminate_1.5s_infinite_linear]" />
          ) : (
            <div
              className="h-full bg-action-sapphire transition-all duration-300 ease-out rounded-full"
              style={{ width: `${clampedValue}%` }}
            />
          )}
        </div>
      </div>
    )
  }
)
ProgressBar.displayName = "ProgressBar"
