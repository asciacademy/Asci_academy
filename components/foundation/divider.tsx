import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export interface DividerProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: "horizontal" | "vertical"
  label?: string
}

/**
 * ============================================================================
 * ASCI ACADEMY REUSABLE DIVIDER
 * ============================================================================
 * 
 * 1px structural hairline divider with optional monospaced metadata label.
 * - Semantic accessibility: role="separator" and aria-orientation
 * - Colors: #E7E7E3 subtle border (light) / #262626 (dark)
 */
export const Divider = forwardRef<HTMLDivElement, DividerProps>(
  ({ orientation = "horizontal", label, className, ...props }, ref) => {
    if (orientation === "vertical") {
      return (
        <div
          ref={ref}
          role="separator"
          aria-orientation="vertical"
          className={cn("w-[1px] h-full bg-[#E7E7E3] dark:bg-[#262626] self-stretch shrink-0", className)}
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
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-[#E7E7E3] dark:border-[#262626]" />
          </div>
          <div className="relative px-3 bg-[#FFFFFF] dark:bg-[#0B0E14] text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#8A8A8A] font-semibold select-none">
            {label}
          </div>
        </div>
      )
    }

    return (
      <hr
        ref={ref as any}
        className={cn(
          "w-full border-0 border-t border-[#E7E7E3] dark:border-[#262626] my-6",
          className
        )}
        {...props}
      />
    )
  }
)
Divider.displayName = "Divider"
