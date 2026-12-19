import * as React from 'react'
import { Loader2, Check } from 'lucide-react'

import { cn } from '@/lib/utils'

export interface InputProps extends React.ComponentProps<'input'> {
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  error?: boolean | string
  helperText?: string
  loading?: boolean
  success?: boolean
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type,
      leftIcon,
      rightIcon,
      error,
      helperText,
      loading = false,
      success = false,
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || (props.name ? `input-${props.name}` : undefined)
    const hasError = Boolean(error)
    const errorMessage = typeof error === 'string' ? error : helperText

    // Compute effective right icon if not overridden
    let effectiveRightIcon = rightIcon
    if (loading) {
      effectiveRightIcon = <Loader2 className="size-4 animate-spin text-muted-foreground" />
    } else if (success && !rightIcon) {
      effectiveRightIcon = <Check className="size-4 text-primary animate-in zoom-in-50 duration-150" />
    }

    return (
      <div className="w-full space-y-1">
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
            data-slot="input"
            aria-invalid={hasError ? 'true' : undefined}
            aria-busy={loading ? 'true' : undefined}
            aria-describedby={hasError && inputId ? `${inputId}-error` : undefined}
            className={cn(
              'h-11 w-full min-w-0 rounded-[10px] border bg-card px-3.5 py-2 text-sm text-foreground transition-[border-color,box-shadow] duration-150 outline-none',
              'placeholder:text-muted-foreground',
              'active:border-primary/80',
              leftIcon && 'pl-10',
              effectiveRightIcon && 'pr-10',
              hasError
                ? 'border-destructive focus-visible:border-destructive focus-visible:ring-2 focus-visible:ring-destructive/20'
                : success
                ? 'border-emerald-500 focus-visible:border-emerald-500 focus-visible:ring-2 focus-visible:ring-emerald-500/20'
                : 'border-border hover:border-border-hover focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/20',
              'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
              'file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground',
              className,
            )}
            {...props}
          />
          {effectiveRightIcon && (
            <div className="absolute right-3 flex items-center text-muted-foreground [&_svg]:size-4">
              {effectiveRightIcon}
            </div>
          )}
        </div>
        {errorMessage && (
          <p
            id={inputId ? `${inputId}-error` : undefined}
            className={cn(
              'text-xs font-mono',
              hasError ? 'text-destructive font-medium' : 'text-muted-foreground'
            )}
          >
            {errorMessage}
          </p>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
