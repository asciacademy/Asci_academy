"use client"

import React from "react"
import { SearchX, Sparkles } from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { OpportunityCard } from "./opportunity-card"

export interface OpportunityGridProps {
  opportunities: Opportunity[]
  emptyTitle?: string
  emptyMessage?: string
  columns?: 2 | 3 | 4
  className?: string
}

export function OpportunityGrid({
  opportunities = [],
  emptyTitle = "No opportunities found",
  emptyMessage = "There are currently no verified opportunities matching your criteria. New verified opportunities are published continuously.",
  columns = 3,
  className = "",
}: OpportunityGridProps) {
  // Empty State: Strict enforcement of "No opportunities found rather than inventing cards"
  if (!opportunities || opportunities.length === 0) {
    return (
      <div
        data-testid="opportunities-empty-state"
        className="flex flex-col items-center justify-center p-12 sm:p-16 rounded-3xl border border-border bg-card text-center my-6 shadow-xs"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary border border-border text-muted-foreground mb-4">
          <SearchX className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold text-foreground tracking-tight mb-2">
          {emptyTitle}
        </h3>
        <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
          {emptyMessage}
        </p>
      </div>
    )
  }

  // Column styling
  const colClass =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

  return (
    <div
      data-testid="opportunities-grid"
      className={`grid ${colClass} gap-6 ${className}`}
    >
      {opportunities.map((opportunity) => (
        <OpportunityCard
          key={opportunity.id}
          opportunity={opportunity}
          variant="card"
        />
      ))}
    </div>
  )
}
