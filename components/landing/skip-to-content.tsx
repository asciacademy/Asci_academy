import React from "react"
import { cn } from "@/lib/utils"

export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className={cn(
        "sr-only focus:not-sr-only",
        "focus:fixed focus:top-4 focus:left-4 focus:z-[100]",
        "focus:px-4 focus:py-2.5 focus:rounded-[8px]",
        "focus:bg-[#0D6EFD] focus:text-white focus:font-ui focus:text-sm focus:font-semibold",
        "focus:shadow-[0_8px_20px_rgba(0,115,230,0.35)]",
        "focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#0B0E14]",
        "transition-all duration-150"
      )}
    >
      Skip to main content
    </a>
  )
}
