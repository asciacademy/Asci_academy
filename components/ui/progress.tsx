'use client'

import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'

import { cn } from '@/lib/utils'

interface ProgressProps extends React.ComponentProps<typeof ProgressPrimitive.Root> {
  indicatorClassName?: string
  variant?: 'default' | 'accent' | 'success' | 'warning' | 'danger'
}

function Progress({
  className,
  value,
  indicatorClassName,
  variant = 'default',
  ...props
}: ProgressProps) {
  const variantIndicatorStyles: Record<NonNullable<ProgressProps['variant']>, string> = {
    default: 'bg-primary',
    accent: 'bg-accent',
    success: 'bg-[var(--success)]',
    warning: 'bg-[var(--warning)]',
    danger: 'bg-[var(--danger)]',
  }

  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        'bg-secondary relative h-2 w-full overflow-hidden rounded-full border border-border/40',
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          'h-full w-full flex-1 transition-all duration-300 ease-out',
          variantIndicatorStyles[variant],
          indicatorClassName
        )}
        style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
      />
    </ProgressPrimitive.Root>
  )
}

interface LabeledProgressProps extends ProgressProps {
  label?: React.ReactNode
  showValue?: boolean
  valuePrefix?: string
  valueSuffix?: string
  size?: 'sm' | 'md' | 'lg'
}

function LabeledProgress({
  label,
  value = 0,
  showValue = true,
  valuePrefix = '',
  valueSuffix = '%',
  size = 'md',
  className,
  ...props
}: LabeledProgressProps) {
  const heightClass = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-2.5',
  }[size]

  return (
    <div className="w-full space-y-1.5">
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-medium text-foreground">{label}</span>}
          {showValue && (
            <span className="font-mono text-[11px] text-muted-foreground ml-auto tabular-nums">
              {valuePrefix}{Math.round(value ?? 0)}{valueSuffix}
            </span>
          )}
        </div>
      )}
      <Progress value={value} className={cn(heightClass, className)} {...props} />
    </div>
  )
}

export { Progress, LabeledProgress }
