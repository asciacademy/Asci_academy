"use client"

import * as React from "react"
import { Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface RadioOption {
  value: string
  label: React.ReactNode
  description?: React.ReactNode
  disabled?: boolean
}

export interface RadioGroupProps {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  disabled?: boolean
  options: RadioOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  name?: string
  className?: string
}

export function RadioGroup({
  label,
  description,
  error,
  loading = false,
  disabled = false,
  options = [],
  value,
  defaultValue,
  onChange,
  name,
  className,
}: RadioGroupProps) {
  const generatedName = React.useId()
  const radioGroupName = name || generatedName
  const [internalValue, setInternalValue] = React.useState(defaultValue || options[0]?.value)

  const isControlled = value !== undefined
  const activeValue = isControlled ? value : internalValue

  const hasError = Boolean(error)
  const errorMessage = typeof error === "string" ? error : undefined

  const selectOption = (val: string) => {
    if (disabled || loading) return
    if (!isControlled) setInternalValue(val)
    onChange?.(val)
  }

  return (
    <div className={cn("space-y-2", className)} role="radiogroup">
      {label && (
        <span className="asci-label text-foreground font-semibold block">
          {label}
        </span>
      )}

      {description && (
        <p className="asci-caption text-muted-foreground">{description}</p>
      )}

      <div className="space-y-2 pt-0.5">
        {options.map((opt) => {
          const isSelected = activeValue === opt.value
          const isDisabled = disabled || loading || opt.disabled

          return (
            <div
              key={opt.value}
              role="radio"
              aria-checked={isSelected}
              tabIndex={isDisabled ? -1 : 0}
              onClick={() => !isDisabled && selectOption(opt.value)}
              onKeyDown={(e) => {
                if (e.key === " " || e.key === "Enter") {
                  e.preventDefault()
                  !isDisabled && selectOption(opt.value)
                }
              }}
              className={cn(
                "flex items-start gap-2.5 p-2.5 rounded-[6px] border transition-all cursor-pointer select-none",
                isSelected
                  ? "bg-secondary/40 border-primary/50 ring-1 ring-primary/20"
                  : "bg-card border-border hover:border-border-hover",
                isDisabled && "opacity-50 cursor-not-allowed pointer-events-none"
              )}
            >
              <div className="relative flex items-center pt-0.5">
                <div
                  className={cn(
                    "size-4 rounded-full border flex items-center justify-center transition-all",
                    isSelected
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card",
                    hasError && "border-destructive"
                  )}
                >
                  {isSelected && (
                    <div className="size-1.5 rounded-full bg-primary-foreground" />
                  )}
                </div>
              </div>

              <div className="space-y-0.5">
                <span className="asci-body font-medium text-foreground text-sm block leading-tight">
                  {opt.label}
                </span>
                {opt.description && (
                  <p className="asci-caption text-muted-foreground leading-normal">
                    {opt.description}
                  </p>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {loading && (
        <div className="flex items-center gap-1.5 text-xs text-primary pt-1">
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
          <span>Updating...</span>
        </div>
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
