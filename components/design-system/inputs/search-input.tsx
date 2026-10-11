"use client"

import * as React from "react"
import { Search, X, Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SearchInputProps
  extends Omit<React.ComponentProps<"input">, "size"> {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  shortcut?: string
  onClear?: () => void
  inputSize?: "sm" | "md" | "lg"
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      className,
      value,
      onChange,
      onClear,
      label,
      description,
      error,
      loading = false,
      disabled = false,
      shortcut = "⌘K",
      inputSize = "md",
      id,
      placeholder = "Search...",
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
    const hasError = Boolean(error)
    const errorMessage = typeof error === "string" ? error : undefined

    const hasValue = value !== undefined && value !== null && String(value).length > 0

    const sizeClasses = {
      sm: "h-8 pl-8 pr-12 text-xs rounded-[6px]",
      md: "h-9 pl-9 pr-14 text-sm rounded-[8px]",
      lg: "h-10 pl-10 pr-16 text-base rounded-[8px]",
    }

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="asci-label text-foreground font-semibold flex items-center justify-between"
          >
            <span>{label}</span>
          </label>
        )}

        <div className="relative flex items-center w-full">
          <div className="absolute left-3 flex items-center pointer-events-none text-muted-foreground [&_svg]:size-4">
            <Search className="h-4 w-4" />
          </div>

          <input
            id={inputId}
            type="search"
            ref={ref}
            value={value}
            onChange={onChange}
            disabled={disabled || loading}
            placeholder={placeholder}
            aria-invalid={hasError ? "true" : undefined}
            className={cn(
              "w-full min-w-0 border bg-card text-foreground shadow-subtle transition-all outline-none",
              "placeholder:text-muted-foreground",
              sizeClasses[inputSize],
              hasError
                ? "border-destructive focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
                : "border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
              "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
              "[&::-webkit-search-cancel-button]:hidden",
              className
            )}
            {...props}
          />

          <div className="absolute right-2.5 flex items-center gap-1">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : hasValue && onClear ? (
              <button
                type="button"
                onClick={onClear}
                aria-label="Clear search"
                className="size-5 rounded-[4px] flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : shortcut ? (
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-[4px] border border-border bg-secondary/80 text-[10px] font-mono text-muted-foreground font-semibold">
                {shortcut}
              </kbd>
            ) : null}
          </div>
        </div>

        {description && !hasError && (
          <p id={`${inputId}-desc`} className="asci-caption text-muted-foreground">
            {description}
          </p>
        )}

        {errorMessage && (
          <p
            id={`${inputId}-error`}
            className="asci-caption text-destructive font-medium flex items-center gap-1 mt-1"
          >
            <AlertCircle className="h-3 w-3 shrink-0" />
            <span>{errorMessage}</span>
          </p>
        )}
      </div>
    )
  }
)
SearchInput.displayName = "SearchInput"
