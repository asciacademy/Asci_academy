import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"

export type NavbarSkeletonProps = React.HTMLAttributes<HTMLElement>

export function NavbarSkeleton({ className, ...props }: NavbarSkeletonProps) {
  return (
    <header
      aria-busy="true"
      aria-label="Loading navigation"
      className={cn(
        "sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-white select-none",
        className
      )}
      {...props}
    >
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand + Text Nav Placeholders */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2.5">
            <Skeleton className="h-7 w-7 rounded-[9px]" />
            <Skeleton className="h-4 w-24 sm:w-28 rounded-sm" />
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <Skeleton className="h-4 w-14 rounded-sm" />
            <Skeleton className="h-4 w-12 rounded-sm" />
            <Skeleton className="h-4 w-14 rounded-sm" />
            <Skeleton className="h-4 w-14 rounded-sm" />
            <Skeleton className="h-4 w-12 rounded-sm" />
            <Skeleton className="h-4 w-16 rounded-sm" />
          </div>
        </div>

        {/* Right: Search Icon + Auth CTAs + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <div className="hidden sm:block h-4 w-px bg-[#E2E8F0] mx-1" />
          <div className="hidden sm:flex items-center gap-2">
            <Skeleton className="h-9 w-14 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
          </div>
          <Skeleton className="flex lg:hidden h-9 w-9 rounded-lg" />
        </div>
      </div>
    </header>
  )
}
