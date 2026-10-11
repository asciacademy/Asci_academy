"use client"

import * as React from "react"
import { ChevronDown, Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps extends Omit<React.ComponentProps<"select">, "size"> {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  options?: SelectOption[]
  inputSize?: "sm" | "md" | "lg"
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      className,
      children,
      label,
      description,
      error,
      loading = false,
      disabled = false,
      options,
      inputSize = "md",
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const selectId = id || generatedId
    const hasError = Boolean(error)
    const errorMessage = typeof error === "string" ? error : undefined

    const sizeClasses = {
      sm: "h-8 px-2.5 text-xs rounded-[6px]",
      md: "h-9 px-3 text-sm rounded-[8px]",
      lg: "h-10 px-3.5 text-base rounded-[8px]",
    }

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="asci-label text-foreground font-semibold flex items-center justify-between"
          >
            <span>{label}</span>
            {props.required && <span className="text-destructive">*</span>}
          </label>
        )}

        <div className="relative flex items-center w-full">
          <select
            id={selectId}
            ref={ref}
            disabled={disabled || loading}
            aria-invalid={hasError ? "true" : undefined}
            aria-describedby={
              hasError
                ? `${selectId}-error`
                : description
                ? `${selectId}-desc`
                : undefined
            }
            className={cn(
              "w-full appearance-none border bg-card text-foreground shadow-subtle transition-all outline-none pr-8 cursor-pointer",
              sizeClasses[inputSize],
              hasError
                ? "border-destructive focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
                : "border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
              "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            {...props}
          >
            {options
              ? options.map((opt) => (
                  <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                    {opt.label}
                  </option>
                ))
              : children}
          </select>

          <div className="absolute right-2.5 pointer-events-none text-muted-foreground flex items-center">
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin text-primary" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </div>
        </div>

        {description && !hasError && (
          <p id={`${selectId}-desc`} className="asci-caption text-muted-foreground">
            {description}
          </p>
        )}

        {errorMessage && (
          <p
            id={`${selectId}-error`}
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
Select.displayName = "Select"
