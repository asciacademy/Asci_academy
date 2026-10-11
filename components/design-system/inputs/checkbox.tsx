"use client"

import * as React from "react"
import { Check, Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CheckboxProps {
  label?: React.ReactNode
  description?: React.ReactNode
  error?: string | boolean
  loading?: boolean
  disabled?: boolean
  checked?: boolean
  defaultChecked?: boolean
  onChange?: (checked: boolean) => void
  id?: string
  name?: string
  className?: string
}

export function Checkbox({
  label,
  description,
  error,
  loading = false,
  disabled = false,
  checked,
  defaultChecked = false,
  onChange,
  id,
  name,
  className,
}: CheckboxProps) {
  const generatedId = React.useId()
  const checkboxId = id || generatedId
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
      <div className="flex items-start gap-2.5">
        <div className="relative flex items-center pt-0.5">
          <button
            type="button"
            role="checkbox"
            id={checkboxId}
            name={name}
            aria-checked={activeChecked}
            disabled={disabled || loading}
            onClick={toggle}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") {
                e.preventDefault()
                toggle()
              }
            }}
            className={cn(
              "size-4.5 rounded-[4px] border flex items-center justify-center transition-all outline-none",
              activeChecked
                ? "bg-primary border-primary text-primary-foreground"
                : "bg-card border-border hover:border-border-hover",
              hasError && "border-destructive ring-1 ring-destructive/30",
              "focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1",
              (disabled || loading) && "opacity-50 cursor-not-allowed pointer-events-none"
            )}
          >
            {loading ? (
              <Loader2 className="h-3 w-3 animate-spin text-primary-foreground" />
            ) : activeChecked ? (
              <Check className="h-3 w-3 stroke-[2.5]" />
            ) : null}
          </button>
        </div>

        {(label || description) && (
          <div className="space-y-0.5 select-none cursor-pointer" onClick={toggle}>
            {label && (
              <label
                htmlFor={checkboxId}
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
      </div>

      {errorMessage && (
        <p className="asci-caption text-destructive font-medium flex items-center gap-1 mt-1 pl-7">
          <AlertCircle className="h-3 w-3 shrink-0" />
          <span>{errorMessage}</span>
        </p>
      )}
    </div>
  )
}
