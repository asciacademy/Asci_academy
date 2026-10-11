"use client"

import React from "react"
import { Skeleton } from "./Skeleton"

export function NavbarSkeleton() {
  return (
    <header
      aria-busy="true"
      aria-label="Loading navigation"
      className="sticky top-0 z-50 w-full h-[68px] border-b border-[#EAEAEA] dark:border-white/10 bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md px-4 sm:px-6 lg:px-8 select-none"
    >
      <div className="max-w-[1240px] mx-auto h-full flex items-center justify-between gap-3 md:gap-5">
        {/* Left: ASCI Brand Logo */}
        <div className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <Skeleton className="h-5 w-24 rounded hidden sm:block" />
        </div>

        {/* Center: Navigation Links */}
        <div className="hidden lg:flex items-center gap-2">
          <Skeleton className="h-8 w-20 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
          <Skeleton className="h-8 w-18 rounded-lg" />
        </div>

        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-[240px] lg:max-w-[280px]">
          <Skeleton className="h-9 w-full rounded-lg" />
        </div>

        {/* Right: Actions, Theme, Auth */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-9 w-9 rounded-lg" />
          <Skeleton className="h-9 w-9 rounded-lg" />
          <div className="hidden sm:flex items-center gap-2">
            <Skeleton className="h-9 w-16 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
          </div>
          <Skeleton className="h-9 w-9 rounded-lg lg:hidden" />
        </div>
      </div>
    </header>
  )
}
