'use client'

import * as React from 'react'
import * as AvatarPrimitive from '@radix-ui/react-avatar'

import { cn } from '@/lib/utils'

function Avatar({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root>) {
  return (
    <AvatarPrimitive.Root
      data-slot="avatar"
      className={cn(
        'relative flex size-9 shrink-0 overflow-hidden rounded-full border border-border bg-secondary shadow-xs',
        className,
      )}
      {...props}
    />
  )
}

function AvatarImage({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn('aspect-square size-full object-cover', className)}
      {...props}
    />
  )
}

function AvatarFallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        'bg-secondary text-foreground text-xs font-semibold flex size-full items-center justify-center rounded-full select-none',
        className,
      )}
      {...props}
    />
  )
}

function AvatarGroup({
  children,
  max = 4,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { max?: number }) {
  const childArray = React.Children.toArray(children)
  const visibleAvatars = childArray.slice(0, max)
  const overflow = childArray.length - max

  return (
    <div
      data-slot="avatar-group"
      className={cn(
        'flex items-center -space-x-2.5 *:ring-2 *:ring-background *:transition-transform hover:*:z-10',
        className
      )}
      {...props}
    >
      {visibleAvatars}
      {overflow > 0 && (
        <div
          data-slot="avatar-group-overflow"
          className="relative flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-secondary text-secondary-foreground text-xs font-semibold ring-2 ring-background select-none"
        >
          +{overflow}
        </div>
      )}
    </div>
  )
}

export { Avatar, AvatarImage, AvatarFallback, AvatarGroup }
