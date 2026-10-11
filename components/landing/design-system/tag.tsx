"use client"

import React, { forwardRef } from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface TagProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean
  removable?: boolean
  onRemove?: () => void
  leftIcon?: React.ReactNode
}

/**
 * ============================================================================
 * ASCI ACADEMY TAG
 * ============================================================================
 * Interactive and selectable filter token.
 * - Restrained radius (8px) — strictly NOT a giant capsule.
 * - States: default, hover, active, selected, focus, disabled.
 */
export const Tag = forwardRef<HTMLButtonElement, TagProps>(
  (
    {
      selected = false,
      removable = false,
      onRemove,
      disabled = false,
      leftIcon,
      className,
      children,
      onClick,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        aria-pressed={selected}
        onClick={onClick}
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-[8px] font-ui text-[12.5px] font-medium transition-all duration-150 select-none",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire focus-visible:ring-offset-2 dark:focus-visible:ring-offset-obsidian",
          selected
            ? "bg-[#0073E6]/10 text-action-sapphire border border-action-sapphire font-semibold"
            : "bg-[#F8FAFC] dark:bg-[#111722] text-[#475569] dark:text-[#94A3B8] border border-pearl-border dark:border-obsidian-border hover:border-action-sapphire/40 hover:text-obsidian dark:hover:text-pearl active:scale-[0.98]",
          disabled && "opacity-50 pointer-events-none cursor-not-allowed hover:border-pearl-border active:scale-100",
          className
        )}
        {...props}
      >
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {removable && (
          <span
            role="button"
            tabIndex={0}
            aria-label="Remove tag"
            onClick={(e) => {
              e.stopPropagation()
              onRemove?.()
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                e.stopPropagation()
                onRemove?.()
              }
            }}
            className="p-0.5 rounded-[4px] hover:bg-black/10 dark:hover:bg-white/10 text-current transition-colors -mr-1"
          >
            <X size={12} aria-hidden="true" />
          </span>
        )}
      </button>
    )
  }
)
Tag.displayName = "Tag"
