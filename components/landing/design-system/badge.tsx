"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type BadgeVariant = "neutral" | "sapphire" | "gold" | "outline"
export type BadgeSize = "sm" | "md"

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  dot?: boolean
  dotPulse?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY BADGE
 * ============================================================================
 * Compact status and metadata token.
 * - Restrained radius (6px / 8px) — strictly NOT a giant pill.
 * - JetBrains Mono text with tabular numbers.
 * - Variants: neutral, sapphire, gold (verification only), outline.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      variant = "neutral",
      size = "md",
      dot = false,
      dotPulse = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const sizeStyles: Record<BadgeSize, string> = {
      sm: "text-[10px] px-2 py-0.5 rounded-[6px] gap-1",
      md: "text-[11px] px-2.5 py-0.5 rounded-[8px] gap-1.5",
    }

    const variantStyles: Record<BadgeVariant, { container: string; dot: string }> = {
      neutral: {
        container: "bg-[#F1F5F9] dark:bg-[#111722] text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border",
        dot: "bg-[#64748B]",
      },
      sapphire: {
        container: "bg-[#0D6EFD]/10 text-action-sapphire border border-[#0D6EFD]/25 font-semibold",
        dot: "bg-action-sapphire",
      },
      gold: {
        container: "bg-[#F59E0B]/10 text-[#D97706] dark:text-imperial-gold border border-[#F59E0B]/30 font-semibold",
        dot: "bg-imperial-gold",
      },
      outline: {
        container: "bg-transparent text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border",
        dot: "bg-[#64748B]",
      },
    }

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center font-mono font-medium tracking-[0.04em] uppercase select-none [font-feature-settings:'tnum'_1]",
          sizeStyles[size],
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
              dotPulse && "animate-pulse"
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
