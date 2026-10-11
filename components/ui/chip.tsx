"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

const chipVariants = cva(
  "inline-flex items-center justify-center rounded-full font-medium transition-all select-none border gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:ring-offset-1 shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-border bg-card text-foreground hover:bg-secondary/80 hover:border-border-hover",
        primary:
          "border-primary/20 bg-primary/10 text-primary hover:bg-primary/20",
        secondary:
          "border-border/80 bg-secondary text-secondary-foreground hover:bg-secondary/90",
        outline:
          "border-border bg-transparent text-foreground hover:bg-secondary/60 hover:border-border-hover",
        gold:
          "border-amber-300/40 bg-[var(--secondary-gold,#FFDD66)] text-[#383838] font-semibold hover:bg-amber-300/80",
        success:
          "border-[var(--tertiary-action,#0073E6)]/20 bg-[var(--tertiary-action,#0073E6)]/10 text-[var(--tertiary-action,#0073E6)] hover:bg-[var(--tertiary-action,#0073E6)]/20",
        warning:
          "border-[var(--warning,#F6B10A)]/25 bg-[var(--warning,#F6B10A)]/10 text-amber-700 dark:text-amber-400 hover:bg-[var(--warning,#F6B10A)]/20",
        destructive:
          "border-[var(--error,#D63500)]/20 bg-[var(--error,#D63500)]/10 text-[var(--error,#D63500)] hover:bg-[var(--error,#D63500)]/20",
      },
      size: {
        sm: "h-6 px-2.5 text-[11px]",
        md: "h-7 px-3 text-xs",
        lg: "h-8 px-3.5 text-sm",
      },
      active: {
        true: "bg-primary text-primary-foreground border-primary shadow-xs hover:bg-[var(--primary-hover,#005CB8)]",
        false: "",
      },
      disabled: {
        true: "opacity-50 pointer-events-none cursor-not-allowed",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
      active: false,
      disabled: false,
    },
  }
)

export interface ChipProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof chipVariants> {
  icon?: React.ReactNode
  onDelete?: () => void
  deleteLabel?: string
  clickable?: boolean
  selected?: boolean
  disabled?: boolean
}

export const Chip = React.forwardRef<HTMLDivElement, ChipProps>(
  (
    {
      className,
      variant,
      size,
      active,
      selected,
      disabled = false,
      icon,
      onDelete,
      deleteLabel = "Remove",
      clickable = false,
      children,
      onClick,
      onKeyDown,
      ...props
    },
    ref
  ) => {
    const isInteractive = clickable || !!onClick || selected !== undefined
    const isActive = active || selected

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (isInteractive && !disabled && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault()
        onClick?.(e as any)
      }
      onKeyDown?.(e)
    }

    return (
      <div
        ref={ref}
        role={isInteractive ? "button" : undefined}
        tabIndex={isInteractive && !disabled ? 0 : undefined}
        aria-pressed={isInteractive ? !!isActive : undefined}
        aria-disabled={disabled ? "true" : undefined}
        onClick={disabled ? undefined : onClick}
        onKeyDown={handleKeyDown}
        className={cn(
          chipVariants({
            variant: isActive ? undefined : variant,
            size,
            active: isActive,
            disabled,
          }),
          isInteractive && "cursor-pointer active:scale-[0.98]",
          className
        )}
        {...props}
      >
        {icon && <span className="shrink-0 [&_svg]:size-3.5">{icon}</span>}
        <span className="truncate">{children}</span>
        {onDelete && (
          <button
            type="button"
            aria-label={deleteLabel}
            disabled={disabled}
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            className="ml-0.5 -mr-1 p-0.5 rounded-full hover:bg-black/10 dark:hover:bg-white/20 transition-colors cursor-pointer text-inherit"
          >
            <X className="size-3" />
          </button>
        )}
      </div>
    )
  }
)

Chip.displayName = "Chip"
