import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { Loader2, Check, AlertCircle } from 'lucide-react'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-[13px] font-medium leading-[20px] transition-[color,background-color,border-color,transform] duration-150 ease-out active:scale-[0.98] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive select-none cursor-pointer group touch-manipulation min-h-[44px] sm:min-h-0",
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
        primary:
          'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-muted border border-border transition-colors',
        tertiary:
          'bg-transparent text-primary hover:bg-primary-subtle border-transparent transition-colors',
        ghost:
          'text-muted-foreground hover:text-foreground hover:bg-muted',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90 focus-visible:ring-destructive/30',
        outline:
          'border border-border bg-card text-foreground hover:bg-secondary hover:border-border-hover',
        icon:
          'border border-border bg-card text-foreground hover:bg-secondary hover:border-border-hover p-0',
        link: 'text-primary underline-offset-4 hover:underline p-0 h-auto font-normal',
        accent:
          'bg-primary-subtle text-primary border border-primary/20 hover:bg-primary-container',
      },
      size: {
        default: 'h-9 px-4 py-2 has-[>svg]:px-3.5 text-[13px] rounded-full',
        xs: 'h-7 rounded-[8px] gap-1 px-2.5 text-xs',
        sm: 'h-8 rounded-[8px] gap-1.5 px-3 has-[>svg]:px-2.5 text-xs',
        lg: 'h-10 rounded-[10px] px-6 has-[>svg]:px-5 text-sm font-semibold',
        icon: 'size-9 rounded-[9px]',
        'icon-sm': 'size-8 rounded-[8px]',
        'icon-xs': 'size-7 rounded-[8px]',
        pill: 'h-9 px-4 rounded-full text-[13px] font-medium',
        'pill-sm': 'h-8 px-3.5 rounded-full text-xs font-medium',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ComponentProps<'button'>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
  loading?: boolean
  loadingText?: string
  success?: boolean
  successText?: string
  error?: boolean
  errorText?: string
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  loading = false,
  loadingText,
  success = false,
  successText,
  error = false,
  errorText,
  disabled,
  children,
  ...props
}: ButtonProps) {
  if (asChild) {
    return (
      <Slot
        data-slot="button"
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      >
        {children}
      </Slot>
    )
  }

  if (error) {
    return (
      <button
        data-slot="button"
        className={cn(
          buttonVariants({ variant, size, className }),
          "bg-destructive hover:bg-destructive/90 text-destructive-foreground border-destructive transition-all duration-150"
        )}
        disabled={disabled}
        aria-invalid="true"
        {...props}
      >
        <AlertCircle className="size-4 shrink-0 animate-in zoom-in duration-150" />
        <span>{errorText || children}</span>
      </button>
    )
  }

  if (success) {
    return (
      <button
        data-slot="button"
        className={cn(
          buttonVariants({ variant, size, className }),
          "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 transition-colors duration-150"
        )}
        disabled={disabled}
        {...props}
      >
        <Check className="size-4 shrink-0 text-white animate-in zoom-in duration-150" />
        <span>{successText || children}</span>
      </button>
    )
  }

  return (
    <button
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      aria-busy={loading ? 'true' : undefined}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="size-4 animate-spin shrink-0 text-current" />
          <span>{loadingText || children}</span>
        </>
      ) : (
        children
      )}
    </button>
  )
}

export { Button, buttonVariants }
