"use client"

import React from "react"
import { SearchX } from "lucide-react"
import type { Opportunity } from "@/types/opportunities"
import { OpportunityCard } from "./opportunity-card"

export interface OpportunityListProps {
  opportunities: Opportunity[]
  emptyTitle?: string
  emptyMessage?: string
  className?: string
}

export function OpportunityList({
  opportunities = [],
  emptyTitle = "No opportunities found",
  emptyMessage = "There are currently no verified opportunities matching your criteria. New verified opportunities are published continuously.",
  className = "",
}: OpportunityListProps) {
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

  return (
    <div
      data-testid="opportunities-list"
      className={`flex flex-col space-y-3.5 ${className}`}
    >
      {opportunities.map((opportunity) => (
        <OpportunityCard
          key={opportunity.id}
          opportunity={opportunity}
          variant="list"
        />
      ))}
    </div>
  )
}
