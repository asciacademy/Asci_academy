"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
  label?: string
}

/**
 * ============================================================================
 * ASCI ACADEMY DIVIDER
 * ============================================================================
 * 1px structural hairline divider with optional monospaced metadata label.
 */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = "horizontal", label, className, ...props }, ref) => {
    if (orientation === "vertical") {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="vertical"
          className={cn("w-[1px] h-full bg-pearl-border dark:bg-obsidian-border self-stretch", className)}
          {...props}
        />
      )
    }

    if (label) {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="horizontal"
          className={cn("relative flex items-center justify-center my-6 w-full", className)}
          {...props}
        >
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-pearl-border dark:border-obsidian-border" />
          </div>
          <div className="relative px-3 bg-[#F8FAFC] dark:bg-[#0B0E14] text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#64748B] dark:text-[#94A3B8] font-medium select-none">
            {label}
          </div>
        </div>
      )
    }

    return (
      <hr
        ref={ref as any}
        className={cn(
          "w-full border-0 border-t border-pearl-border dark:border-obsidian-border my-6",
          className
        )}
        {...props}
      />
    )
  }
)
Divider.displayName = "Divider"
