"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  helperText?: string
  error?: string
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
}

/**
 * ============================================================================
 * ASCI ACADEMY INPUT FIELD
 * ============================================================================
 * - Radius: 10px (controlled, no giant pill)
 * - 1px structural border
 * - Focus: 2px Action Sapphire focus ring
 * - States: default, hover, active, focus, disabled, loading, error
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      helperText,
      error,
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      className,
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
    const isActuallyDisabled = disabled || loading

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label
            htmlFor={inputId}
            className="block font-ui text-[13px] font-medium text-obsidian dark:text-pearl select-none"
          >
            {label}
          </label>
        )}

        <div className="relative flex items-center">
          {leftIcon && (
            <span className="absolute left-3.5 text-[#64748B] dark:text-[#94A3B8] pointer-events-none flex items-center justify-center shrink-0">
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            disabled={isActuallyDisabled}
            aria-invalid={!!error}
            aria-busy={loading}
            className={cn(
              "w-full h-[40px] px-3.5 rounded-[10px] font-ui text-[14px] transition-all duration-150",
              "bg-white dark:bg-obsidian-surface text-obsidian dark:text-pearl placeholder:text-[#94A3B8] dark:placeholder:text-[#64748B]",
              "border border-pearl-border dark:border-obsidian-border",
              "hover:border-action-sapphire/40 dark:hover:border-action-sapphire/50",
              "focus:outline-none focus:border-action-sapphire focus:ring-2 focus:ring-action-sapphire/20 dark:focus:ring-action-sapphire/30",
              leftIcon && "pl-10",
              (rightIcon || loading) && "pr-10",
              error && "border-[#EF4444] focus:border-[#EF4444] focus:ring-[#EF4444]/20",
              isActuallyDisabled && "opacity-50 pointer-events-none cursor-not-allowed bg-[#F8FAFC] dark:bg-[#0B0E14]",
              className
            )}
            {...props}
          />

          {loading ? (
            <span className="absolute right-3.5 text-action-sapphire flex items-center justify-center pointer-events-none">
              <svg
                className="animate-spin h-4 w-4"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-label="Loading"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </span>
          ) : (
            rightIcon && (
              <span className="absolute right-3.5 text-[#64748B] dark:text-[#94A3B8] flex items-center justify-center">
                {rightIcon}
              </span>
            )
          )}
        </div>

        {error ? (
          <p className="font-ui text-[12px] text-[#EF4444] leading-tight">{error}</p>
        ) : helperText ? (
          <p className="font-ui text-[12px] text-[#64748B] dark:text-[#94A3B8] leading-tight">{helperText}</p>
        ) : null}
      </div>
    )
  }
)
Input.displayName = "Input"
