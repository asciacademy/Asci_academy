import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none select-none transition-colors overflow-hidden',
  {
    variants: {
      variant: {
        default:
          'border-primary/20 bg-primary/10 text-primary font-medium [a&]:hover:bg-primary/20',
        accent:
          'border-primary/20 bg-primary/10 text-primary font-medium [a&]:hover:bg-primary/20',
        solid:
          'border-transparent bg-primary text-primary-foreground font-medium [a&]:hover:bg-primary-hover',
        secondary:
          'border-border/80 bg-secondary text-secondary-foreground font-medium [a&]:hover:bg-secondary/90',
        gold:
          'border-amber-300/40 bg-[var(--secondary-gold)] text-[#383838] font-semibold',
        destructive:
          'border-[var(--error)]/20 bg-[var(--error)]/10 text-[var(--error)] font-medium',
        outline:
          'text-foreground border-border bg-transparent [a&]:hover:bg-secondary',
        success:
          'border-[var(--tertiary-action)]/20 bg-[var(--tertiary-action)]/10 text-[var(--tertiary-action)] font-medium rounded-[6px]',
        warning:
          'border-[var(--warning)]/20 bg-[var(--warning)]/10 text-amber-700 dark:text-amber-400 font-medium',
        urgency:
          'border-[var(--error)]/25 bg-[var(--error)]/10 text-[var(--error)] font-semibold',
        category:
          'border border-border/80 bg-secondary/80 text-foreground font-medium',
        info:
          'border-primary/20 bg-primary/10 text-primary font-medium',
      },
      size: {
        default: 'px-2.5 py-0.5 text-xs rounded-full',
        sm: 'px-2 py-0.25 text-[11px] rounded-full',
        pill: 'px-3 py-0.5 text-[11px] rounded-full',
        'pill-sm': 'px-2 py-0.2 text-[10px] rounded-full font-mono uppercase tracking-wider',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export interface BadgeProps
  extends React.ComponentProps<'span'>,
    VariantProps<typeof badgeVariants> {
  asChild?: boolean
  dot?: boolean
  pill?: boolean
}

function Badge({
  className,
  variant,
  size,
  asChild = false,
  dot = false,
  pill = false,
  children,
  ...props
}: BadgeProps) {
  const Comp = asChild ? Slot : 'span'
  const resolvedSize = pill && !size ? 'pill' : size

  const isRestrained = (variant === 'success' || dot) && !pill

  return (
    <Comp
      data-slot="badge"
      className={cn(
        badgeVariants({ variant, size: resolvedSize }),
        isRestrained ? 'rounded-[6px]' : 'rounded-full',
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'size-1.5 rounded-full shrink-0 mr-0.5',
            variant === 'success'
              ? 'bg-primary'
              : variant === 'warning'
              ? 'bg-amber-500'
              : variant === 'destructive' || variant === 'urgency'
              ? 'bg-rose-500'
              : 'bg-primary'
          )}
          aria-hidden="true"
        />
      )}
      {children}
    </Comp>
  )
}

export { Badge, badgeVariants }
