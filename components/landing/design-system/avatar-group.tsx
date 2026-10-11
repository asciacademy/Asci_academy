"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export interface AvatarGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  max?: number
  totalCount?: number
}

/**
 * ============================================================================
 * ASCI ACADEMY AVATAR GROUP
 * ============================================================================
 * Overlapping cluster of avatars with overflow badge.
 * - Negative space overlap (-space-x-2)
 * - Ring separation (ring-2 ring-white dark:ring-obsidian)
 */
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  ({ max = 4, totalCount, className, children, ...props }, ref) => {
    const childrenArray = React.Children.toArray(children)
    const visibleChildren = childrenArray.slice(0, max)
    const excessCount = totalCount ? totalCount - max : childrenArray.length - max

    return (
      <div
        ref={ref}
        className={cn("flex items-center -space-x-2 overflow-hidden py-1", className)}
        {...props}
      >
        {visibleChildren.map((child, idx) => (
          <div
            key={idx}
            className="relative z-10 transition-transform hover:z-20 hover:scale-105 ring-2 ring-white dark:ring-obsidian rounded-full"
          >
            {child}
          </div>
        ))}

        {excessCount > 0 && (
          <div className="relative z-0 ring-2 ring-white dark:ring-obsidian rounded-full">
            <span className="w-8 h-8 rounded-full bg-[#F1F5F9] dark:bg-[#111722] border border-pearl-border dark:border-obsidian-border flex items-center justify-center font-mono text-[10.5px] font-semibold text-[#475569] dark:text-[#94A3B8] [font-feature-settings:'tnum'_1]">
              +{excessCount}
            </span>
          </div>
        )}
      </div>
    )
  }
)
AvatarGroup.displayName = "AvatarGroup"
