"use client"

import * as React from "react"
import { Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface SwitchProps {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: string | boolean
  loading?: boolean
  disabled?: boolean
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  id?: string
  className?: string
}

export function Switch({
  label,
  description,
  error,
  loading = false,
  disabled = false,
  checked,
  defaultChecked = false,
  onChange,
  id,
  className,
}: SwitchProps) {
  const generatedId = React.useId()
  const switchId = id || generatedId
  const [isChecked, setIsChecked] = React.useState(defaultChecked)

  const isControlled = checked !== undefined
  const activeChecked = isControlled ? checked : isChecked

  const hasError = Boolean(error)
  const errorMessage = typeof error === "string" ? error : undefined

  const toggle = () => {
    if (disabled || loading) return
    const next = !activeChecked
    if (!isControlled) setIsChecked(next)
    onChange?.(next)
  }

  return (
    <div className={cn("space-y-1", className)}>
      <div className="flex items-center justify-between gap-3">
        {(label || description) && (
          <div className="space-y-0.5 select-none cursor-pointer" onClick={toggle}>
            {label && (
              <label
                htmlFor={switchId}
                className="asci-body font-medium text-foreground text-sm cursor-pointer block leading-tight"
              >
                {label}
              </label>
            )}
            {description && (
              <p className="asci-caption text-muted-foreground leading-normal">
                {description}
              </p>
            )}
          </div>
        )}

        <button
          type="button"
          role="switch"
          id={switchId}
          aria-checked={activeChecked}
          disabled={disabled || loading}
          onClick={toggle}
          className={cn(
            "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out outline-none",
            activeChecked ? "bg-primary" : "bg-muted-foreground/30",
            "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1",
            (disabled || loading) && "opacity-50 cursor-not-allowed pointer-events-none",
            hasError && "ring-1 ring-destructive/40"
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none inline-block size-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out",
              activeChecked ? "translate-x-4" : "translate-x-0"
            )}
          />
        </button>
      </div>

      {loading && (
        <div className="flex items-center gap-1.5 text-xs text-primary pt-0.5">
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
