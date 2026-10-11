import * as React from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "../Skeleton"

export interface NavbarSkeletonProps extends React.HTMLAttributes<HTMLElement> {}

export function NavbarSkeleton({ className, ...props }: NavbarSkeletonProps) {
  return (
    <header
      aria-busy="true"
      aria-label="Loading navigation"
      className={cn(
        "sticky top-0 z-50 w-full border-b border-[#EAEAEA] dark:border-white/10 bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md transition-all select-none",
        className
      )}
      {...props}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-3 md:gap-5">
        {/* 1. Brand Logo geometry */}
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <Skeleton className="h-5 w-24 sm:w-28 rounded-sm" />
        </div>

        {/* 2. Desktop Navigation Links geometry */}
        <div className="hidden lg:flex items-center gap-2">
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
          <Skeleton className="h-8 w-16 rounded-lg" />
        </div>

        {/* 3. Search input geometry */}
        <div className="hidden md:flex flex-1 max-w-[240px] lg:max-w-[280px]">
          <Skeleton className="h-9 w-full rounded-lg" />
        </div>

        {/* 4. Right Action Controls */}
        <div className="flex items-center gap-2">
          {/* Notification / Theme toggle */}
          <Skeleton className="h-9 w-9 rounded-lg" />
          <Skeleton className="h-9 w-9 rounded-lg" />

          {/* Divider */}
          <div className="hidden sm:block h-5 w-px bg-border/60 mx-1" />

          {/* Auth CTAs */}
          <div className="hidden sm:flex items-center gap-2">
            <Skeleton className="h-9 w-16 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
          </div>

          {/* Mobile hamburger */}
          <Skeleton className="flex lg:hidden h-9 w-9 rounded-lg" />
        </div>
      </div>
    </header>
  )
}
