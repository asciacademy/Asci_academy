"use client"

import * as React from "react"
import { Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface TextareaProps extends React.ComponentProps<"textarea"> {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  maxLength?: number
  showCount?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      description,
      error,
      loading = false,
      disabled = false,
      maxLength,
      showCount = false,
      value,
      defaultValue,
      onChange,
      id,
      rows = 4,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const textareaId = id || generatedId
    const hasError = Boolean(error)
    const errorMessage = typeof error === "string" ? error : undefined

    const [currentLength, setCurrentLength] = React.useState(
      value ? String(value).length : defaultValue ? String(defaultValue).length : 0
    )

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setCurrentLength(e.target.value.length)
      onChange?.(e)
    }

    return (
      <div className="w-full space-y-1.5">
        <div className="flex items-center justify-between">
          {label && (
            <label
              htmlFor={textareaId}
              className="asci-label text-foreground font-semibold flex items-center gap-1"
            >
              <span>{label}</span>
              {props.required && <span className="text-destructive">*</span>}
            </label>
          )}

          {showCount && maxLength && (
            <span className="text-[11px] font-mono text-muted-foreground">
              {currentLength} / {maxLength}
            </span>
          )}
        </div>

        <div className="relative w-full">
          <textarea
            id={textareaId}
            ref={ref}
            rows={rows}
            value={value}
            defaultValue={defaultValue}
            maxLength={maxLength}
            onChange={handleChange}
            disabled={disabled || loading}
            aria-invalid={hasError ? "true" : undefined}
            className={cn(
              "w-full rounded-[8px] border bg-card p-3 text-sm text-foreground shadow-subtle transition-all outline-none resize-y",
              "placeholder:text-muted-foreground",
              hasError
                ? "border-destructive focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
                : "border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
              "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            {...props}
          />

          {loading && (
            <div className="absolute top-3 right-3 pointer-events-none text-primary animate-spin">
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
)
Textarea.displayName = "Textarea"
