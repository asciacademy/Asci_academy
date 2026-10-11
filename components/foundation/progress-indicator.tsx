import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type ProgressSize = "sm" | "md" | "lg"
export type ProgressVariant = "accent" | "sapphire" | "success"

export interface ProgressIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number // 0 to 100
  max?: number
  label?: string
  showValueText?: boolean
  indeterminate?: boolean
  size?: ProgressSize
  variant?: ProgressVariant
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE PROGRESS INDICATOR
 * ============================================================================
 * 
 * Accessible, deterministic progress metric for paths, courses, and tasks.
 * - Semantic accessibility: role="progressbar", aria-valuenow, aria-valuemin, aria-valuemax
 * - Monospace JetBrains Mono tabular percentage readout
 * - Sizes: sm (4px), md (6px), lg (8px)
 * - Variants: accent (#F59E0B), sapphire (#0073E6), success (#16A34A)
 */
export const ProgressIndicator = forwardRef<HTMLDivElement, ProgressIndicatorProps>(
  (
    {
      value = 0,
      max = 100,
      label,
      showValueText = true,
      indeterminate = false,
      size = "md",
      variant = "accent",
      className,
      ...props
    },
    ref
  ) => {
    const rawPercent = max > 0 ? (value / max) * 100 : 0
    const clampedValue = Math.min(100, Math.max(0, Math.round(rawPercent)))

    const heightStyles: Record<ProgressSize, string> = {
      sm: "h-1 rounded-[2px]",
      md: "h-1.5 rounded-[3px]",
      lg: "h-2.5 rounded-[4px]",
    }

    const fillVariantStyles: Record<ProgressVariant, string> = {
      accent: "bg-[#F59E0B]",
      sapphire: "bg-[#0073E6]",
      success: "bg-[#0073E6]",
    }

    return (
      <div ref={ref} className={cn("w-full space-y-1.5", className)} {...props}>
        {(label || showValueText) && (
          <div className="flex items-center justify-between text-[11px] sm:text-[11.5px] font-mono select-none">
            {label && (
              <span className="text-[#666666] dark:text-[#94A3B8] uppercase tracking-wider font-medium">
                {label}
              </span>
            )}
            {showValueText && !indeterminate && (
              <span className="text-[#151515] dark:text-[#EDEDED] font-semibold [font-feature-settings:'tnum'_1] ml-auto">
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
          aria-label={label || "Progress indicator"}
          className={cn(
            "w-full bg-[#E7E7E3] dark:bg-[#262626] overflow-hidden relative",
            heightStyles[size]
          )}
        >
          {indeterminate ? (
            <div
              className={cn(
                "h-full w-1/3 rounded-full animate-[progress-indeterminate_1.5s_infinite_linear]",
                fillVariantStyles[variant]
              )}
            />
          ) : (
            <div
              className={cn(
                "h-full transition-all duration-300 ease-out rounded-full",
                fillVariantStyles[variant]
              )}
              style={{ width: `${clampedValue}%` }}
            />
          )}
        </div>
      </div>
    )
  }
)
ProgressIndicator.displayName = "ProgressIndicator"
