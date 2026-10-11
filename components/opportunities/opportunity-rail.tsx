"use client"

import React, { useRef } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { OpportunityCard } from "./opportunity-card"

export interface OpportunityRailProps {
  title: string
  subtitle?: string
  opportunities: Opportunity[]
  viewAllHref?: string
  className?: string
}

export function OpportunityRail({
  title,
  subtitle,
  opportunities = [],
  viewAllHref,
  className = "",
}: OpportunityRailProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const offset = direction === "left" ? -380 : 380
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" })
    }
  }

  return (
    <section className={`py-6 ${className}`} data-testid="opportunity-rail">
      {/* Header with Title and Scroll Controls */}
      <div className="flex items-end justify-between mb-5">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-muted-foreground mt-1">
              {subtitle}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 transition-colors mr-2"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}

          {opportunities.length > 0 && (
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scroll("left")}
                aria-label="Scroll left"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scroll("right")}
                aria-label="Scroll right"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content Rail */}
      {opportunities.length === 0 ? (
        <div
          data-testid="opportunities-empty-state"
          className="p-8 rounded-2xl border border-border bg-card text-center text-muted-foreground text-sm"
        >
          No opportunities found in this category.
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="flex gap-5 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory scroll-smooth -mx-4 px-4 sm:-mx-0 sm:px-0"
        >
          {opportunities.map((opportunity) => (
            <div
              key={opportunity.id}
              className="w-[300px] sm:w-[350px] shrink-0 snap-start"
            >
              <OpportunityCard opportunity={opportunity} variant="card" />
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
