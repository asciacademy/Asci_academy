"use client"

import * as React from "react"
import { Loader2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export interface InputProps extends Omit<React.ComponentProps<"input">, "size"> {
  label?: string
  description?: string
  error?: string | boolean
  loading?: boolean
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  inputSize?: "sm" | "md" | "lg"
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = "text",
      label,
      description,
      error,
      loading = false,
      disabled = false,
      leftIcon,
      rightIcon,
      inputSize = "md",
      id,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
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
            htmlFor={inputId}
            className="asci-label text-foreground font-semibold flex items-center justify-between"
          >
            <span>{label}</span>
            {props.required && <span className="text-destructive">*</span>}
          </label>
        )}

        <div className="relative flex items-center w-full">
          {leftIcon && (
            <div className="absolute left-3 flex items-center pointer-events-none text-muted-foreground [&_svg]:size-4">
              {leftIcon}
            </div>
          )}

          <input
            id={inputId}
            type={type}
            ref={ref}
            disabled={disabled || loading}
            aria-invalid={hasError ? "true" : undefined}
            aria-describedby={
              hasError
                ? `${inputId}-error`
                : description
                ? `${inputId}-desc`
                : undefined
            }
            className={cn(
              "w-full min-w-0 border bg-card text-foreground shadow-subtle transition-all outline-none",
              "placeholder:text-muted-foreground",
              sizeClasses[inputSize],
              leftIcon && "pl-9",
              (rightIcon || loading) && "pr-9",
              hasError
                ? "border-destructive focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20"
                : "border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20",
              "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
              className
            )}
            {...props}
          />

          {loading ? (
            <div className="absolute right-3 flex items-center pointer-events-none text-primary animate-spin">
              <Loader2 className="h-4 w-4" />
            </div>
          ) : rightIcon ? (
            <div className="absolute right-3 flex items-center text-muted-foreground [&_svg]:size-4">
              {rightIcon}
            </div>
          ) : null}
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
Input.displayName = "Input"
