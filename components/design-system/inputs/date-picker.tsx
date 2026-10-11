"use client"

import * as React from "react"
import { Calendar as CalendarIcon, Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface DatePickerProps {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  disabled?: boolean
  value?: string
  onChange: (value: string) => void
  min?: string
  max?: string
  placeholder?: string
  className?: string
}

export function DatePicker({
  label,
  description,
  error,
  loading = false,
  disabled = false,
  value = "",
  onChange,
  min,
  max,
  placeholder = "Select date...",
  className,
}: DatePickerProps) {
  const generatedId = React.useId()
  const hasError = Boolean(error)
  const errorMessage = typeof error === "string" ? error : undefined

  return (
    <div className={cn("w-full space-y-1.5", className)}>
      {label && (
        <label
          htmlFor={generatedId}
          className="asci-label text-foreground font-semibold flex items-center justify-between"
        >
          <span>{label}</span>
        </label>
      )}

      <div className="relative flex items-center w-full">
        <div className="absolute left-3 flex items-center pointer-events-none text-muted-foreground [&_svg]:size-4">
          <CalendarIcon className="h-4 w-4" />
        </div>

        <input
          id={generatedId}
          type="date"
          value={value}
          min={min}
          max={max}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled || loading}
          aria-invalid={hasError ? "true" : undefined}
          className={cn(
            "h-9 w-full pl-9 pr-8 rounded-[8px] border bg-card text-sm text-foreground shadow-subtle transition-all outline-none cursor-pointer",
            hasError
              ? "border-destructive focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
              : "border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
            "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
            !value && "text-muted-foreground"
          )}
        />

        {loading && (
          <div className="absolute right-3 pointer-events-none text-primary animate-spin">
            <Loader2 className="h-4 w-4" />
          </div>
        )}
      </div>

      {description && !hasError && (
        <p className="asci-caption text-muted-foreground">{description}</p>
      )}

      {errorMessage && (
        <p className="asci-caption text-destructive font-medium flex items-center gap-1 mt-1">
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  )
}
