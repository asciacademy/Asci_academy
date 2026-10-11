"use client"

import React, { forwardRef, useState } from "react"
import { Search as SearchIcon, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SearchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  shortcut?: string
  loading?: boolean
  onClear?: () => void
}

/**
 * ============================================================================
 * ASCI ACADEMY SEARCH COMPONENT
 * ============================================================================
 * - SearchIcon left
 * - Optional shortcut token (⌘K)
 * - Clear action button
 * - Loading spinner
 * - States: default, hover, active, focus, disabled, loading
 */
export const Search = forwardRef<HTMLInputElement, SearchProps>(
  (
    {
      value,
      defaultValue,
      shortcut = "⌘K",
      loading = false,
      disabled = false,
      onClear,
      onChange,
      className,
      placeholder = "Search courses, topics, or code challenges...",
      ...props
    },
    ref
  ) => {
    const [internalVal, setInternalVal] = useState(defaultValue || "")
    const isControlled = value !== undefined
    const currentVal = isControlled ? String(value) : String(internalVal)
    const hasValue = currentVal.length > 0
    const isActuallyDisabled = disabled || loading

    const handleClear = () => {
      if (!isControlled) setInternalVal("")
      onClear?.()
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalVal(e.target.value)
      onChange?.(e)
    }

    return (
      <div className="relative flex items-center w-full">
        <span className="absolute left-3.5 text-[#64748B] dark:text-[#94A3B8] pointer-events-none flex items-center justify-center shrink-0">
          <SearchIcon size={16} />
        </span>

        <input
          ref={ref}
          type="text"
          value={isControlled ? value : internalVal}
          disabled={isActuallyDisabled}
          aria-busy={loading}
          onChange={handleChange}
          placeholder={placeholder}
          className={cn(
            "w-full h-[40px] pl-10 pr-16 rounded-[10px] font-ui text-[14px] transition-all duration-150",
            "bg-white dark:bg-obsidian-surface text-obsidian dark:text-pearl placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B]",
            "border border-pearl-border dark:border-obsidian-border",
            "hover:border-action-sapphire/40 dark:hover:border-action-sapphire/50",
            "focus:outline-none focus:border-action-sapphire focus:ring-2 focus:ring-action-sapphire/20 dark:focus:ring-action-sapphire/30",
            isActuallyDisabled && "opacity-50 pointer-events-none cursor-not-allowed bg-[#F8FAFC] dark:bg-[#0B0E14]",
            className
          )}
          {...props}
        />

        <div className="absolute right-3 flex items-center gap-1.5">
          {loading ? (
            <svg
              className="animate-spin h-4 w-4 text-action-sapphire"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-label="Loading"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          ) : hasValue ? (
            <button
              type="button"
              aria-label="Clear search input"
              onClick={handleClear}
              className="p-1 rounded-[4px] text-[#64748B] hover:text-obsidian dark:hover:text-pearl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              <X size={14} />
            </button>
          ) : (
            shortcut && (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-[#0B0E14] border border-pearl-border dark:border-obsidian-border font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] select-none">
                {shortcut}
              </kbd>
            )
          )}
        </div>
      </div>
    )
  }
)
Search.displayName = "Search"
