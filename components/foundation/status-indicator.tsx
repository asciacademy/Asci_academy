import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type StatusType = "live" | "active" | "idle" | "offline" | "warning"
export type StatusSize = "sm" | "md" | "lg"

export interface StatusIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: StatusType
  label?: string
  size?: StatusSize
  showBeacon?: boolean
  hideLabelOnMobile?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE STATUS INDICATOR
 * ============================================================================
 * 
 * Accessible real-time operational status token.
 * - Live: Pulsing beacon for active live studio sessions
 * - Active: Stable green for compiler or pipeline readiness
 * - Idle / Offline: Neutral cues
 * - Reduced-motion compliant (disables pulse/ping when requested)
 * - Accessible screen reader text
 */
export const StatusIndicator = forwardRef<HTMLSpanElement, StatusIndicatorProps>(
  (
    {
      status = "live",
      label,
      size = "md",
      showBeacon = true,
      hideLabelOnMobile = false,
      className,
      ...props
    },
    ref
  ) => {
    const sizeConfig: Record<StatusSize, { dot: string; text: string; gap: string }> = {
      sm: { dot: "w-1.5 h-1.5", text: "text-[11px]", gap: "gap-1.5" },
      md: { dot: "w-2 h-2", text: "text-[12px]", gap: "gap-2" },
      lg: { dot: "w-2.5 h-2.5", text: "text-[13px]", gap: "gap-2.5" },
    }

    const statusConfig: Record<StatusType, { color: string; pingColor: string; defaultLabel: string }> = {
      live: {
        color: "bg-[#0073E6]",
        pingColor: "bg-[#0073E6]/60",
        defaultLabel: "Live Studio",
      },
      active: {
        color: "bg-[#0073E6]",
        pingColor: "bg-[#0073E6]/60",
        defaultLabel: "Active",
      },
      idle: {
        color: "bg-[#F59E0B]",
        pingColor: "bg-[#F59E0B]/60",
        defaultLabel: "Upcoming",
      },
      offline: {
        color: "bg-[#8A8A8A]",
        pingColor: "bg-[#8A8A8A]/40",
        defaultLabel: "Offline",
      },
      warning: {
        color: "bg-[#DC2626]",
        pingColor: "bg-[#DC2626]/60",
        defaultLabel: "Action Required",
      },
    }

    const { dot, text, gap } = sizeConfig[size]
    const { color, pingColor, defaultLabel } = statusConfig[status]
    const displayLabel = label !== undefined ? label : defaultLabel

    return (
      <span
        ref={ref}
        role="status"
        aria-label={`Status: ${displayLabel}`}
        className={cn(
          "inline-flex items-center select-none font-mono font-medium leading-none shrink-0",
          gap,
          text,
          className
        )}
        {...props}
      >
        <span className="relative flex items-center justify-center shrink-0" aria-hidden="true">
          {showBeacon && (status === "live" || status === "active") && (
            <span
              className={cn(
                "absolute rounded-full animate-ping motion-reduce:animate-none opacity-75",
                dot,
                pingColor
              )}
            />
          )}
          <span className={cn("relative rounded-full shrink-0", dot, color)} />
        </span>

        {displayLabel && (
          <span
            className={cn(
              "text-[#151515] dark:text-[#EDEDED] tracking-[0.03em] uppercase",
              hideLabelOnMobile && "hidden sm:inline"
            )}
          >
            {displayLabel}
          </span>
        )}
      </span>
    )
  }
)
StatusIndicator.displayName = "StatusIndicator"
