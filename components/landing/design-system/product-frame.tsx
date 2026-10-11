"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export type ProductFrameVariant = "browser" | "terminal" | "editor"

export interface ProductFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: ProductFrameVariant
  path?: string
  statusBadge?: string
  statusPulse?: boolean
}

/**
 * ============================================================================
 * ASCI ACADEMY PRODUCT FRAME
 * ============================================================================
 * Realistic engineering window frame.
 * - Window control pips
 * - Monospaced path/route identifier
 * - Real-time status indicator (COMPILER: READY)
 * - Variants: browser, terminal, editor
 */
export const ProductFrame = forwardRef<HTMLDivElement, ProductFrameProps>(
  (
    {
      variant = "browser",
      path = "asci.academy/workspace",
      statusBadge = "COMPILER: READY",
      statusPulse = true,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[12px] border border-pearl-border dark:border-obsidian-border bg-white dark:bg-obsidian-surface",
          "shadow-[0_1px_3px_0_rgba(11,14,20,0.04)] dark:shadow-none overflow-hidden transition-all duration-150",
          className
        )}
        {...props}
      >
        {/* Window Top Chrome Bar */}
        <div className="px-4 py-2.5 bg-[#F8FAFC] dark:bg-obsidian border-b border-pearl-border dark:border-obsidian-border flex items-center justify-between gap-3 select-none">
          {/* Traffic light pips */}
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]" />
          </div>

          {/* Central Path Indicator */}
          <div className="px-3 py-0.5 rounded-[4px] bg-white dark:bg-obsidian-surface border border-pearl-border/80 dark:border-obsidian-border/80 font-mono text-[10.5px] text-[#64748B] dark:text-[#94A3B8] tracking-tight truncate max-w-[200px] xs:max-w-[280px] sm:max-w-[380px]">
            {path}
          </div>

          {/* Right Status Badge */}
          {statusBadge && (
            <div className="flex items-center gap-1.5 font-mono text-[10px] text-action-sapphire font-semibold shrink-0">
              {statusPulse && (
                <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire animate-pulse" />
              )}
              <span className="hidden xs:inline uppercase">{statusBadge}</span>
            </div>
          )}
        </div>

        {/* Viewport Content */}
        <div className="relative w-full overflow-hidden">
          {children}
        </div>
      </div>
    )
  }
)
ProductFrame.displayName = "ProductFrame"
