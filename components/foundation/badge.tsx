import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type BadgeVariant = "neutral" | "accent" | "success" | "warning" | "error" | "outline" | "dark"
export type BadgeSize = "sm" | "md" | "lg"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  dotPulse?: boolean
  isPill?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE BADGE
 * ============================================================================
 * 
 * Compact status, category, and technical metadata token.
 * - Restrained radius (6–8px standard, or rounded-full if isPill is true)
 * - Monospace JetBrains Mono with tabular numbers
 * - Optional status dot with pulse animation
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "neutral",
      size = "md",
      dot = false,
      dotPulse = false,
      isPill = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const sizeStyles: Record<BadgeSize, string> = {
      sm: "text-[10.5px] px-2 py-0.5 gap-1",
      md: "text-[11.5px] px-2.5 py-0.5 gap-1.5",
      lg: "text-[12.5px] px-3 py-1 gap-2",
    }

    const radiusClass = isPill ? "rounded-full" : size === "sm" ? "rounded-[6px]" : "rounded-[8px]"

    const variantStyles: Record<BadgeVariant, { container: string; dot: string }> = {
      neutral: {
        container: "bg-[#F7F7F5] dark:bg-[#181818] text-[#666666] dark:text-[#A1A1A1] border border-[#E7E7E3] dark:border-[#262626]",
        dot: "bg-[#8A8A8A]",
      },
      accent: {
        container: "bg-[#F59E0B]/10 text-[#D97706] dark:text-[#F59E0B] border border-[#F59E0B]/25 font-semibold",
        dot: "bg-[#F59E0B]",
      },
      success: {
        container: "bg-[#0073E6]/10 text-[#0073E6] dark:text-[#38BDF8] border border-[#0073E6]/25 font-semibold",
        dot: "bg-[#0073E6]",
      },
      warning: {
        container: "bg-[#F59E0B]/10 text-[#B45309] dark:text-[#FBBF24] border border-[#F59E0B]/25 font-semibold",
        dot: "bg-[#F59E0B]",
      },
      error: {
        container: "bg-[#DC2626]/10 text-[#B91C1C] dark:text-[#F87171] border border-[#DC2626]/25 font-semibold",
        dot: "bg-[#DC2626]",
      },
      outline: {
        container: "bg-transparent text-[#666666] dark:text-[#A1A1A1] border border-[#E7E7E3] dark:border-[#262626]",
        dot: "bg-[#8A8A8A]",
      },
      dark: {
        container: "bg-[#181818] text-[#EDEDED] border border-[#262626]",
        dot: "bg-[#0073E6]",
      },
    }

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center font-mono font-medium tracking-[0.04em] uppercase select-none [font-feature-settings:'tnum'_1] leading-none shrink-0",
          sizeStyles[size],
          radiusClass,
          variantStyles[variant].container,
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full shrink-0",
              variantStyles[variant].dot,
              dotPulse && "animate-pulse motion-reduce:animate-none"
            )}
            aria-hidden="true"
          />
        )}
        <span>{children}</span>
      </span>
    )
  }
)
Badge.displayName = "Badge"
