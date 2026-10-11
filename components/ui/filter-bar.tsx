"use client"

import * as React from "react"
import { X, Search } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FilterItem {
  id: string
  label: string
  count?: number
  icon?: React.ComponentType<{ className?: string }>
}

export interface FilterBarProps extends React.HTMLAttributes<HTMLDivElement> {
  filters: FilterItem[]
  activeFilter: string
  onFilterChange: (id: string) => void
  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  totalResults?: number
  onReset?: () => void
  showReset?: boolean
}

export function FilterBar({
  filters,
  activeFilter,
  onFilterChange,
  searchValue,
  onSearchChange,
  searchPlaceholder = "Filter items...",
  totalResults,
  onReset,
  showReset,
  className,
  ...props
}: FilterBarProps) {
  const hasActiveModifiers =
    (activeFilter && activeFilter !== "all" && activeFilter !== filters[0]?.id) ||
    Boolean(searchValue && searchValue.trim().length > 0)

  return (
    <div
      data-slot="filter-bar"
      className={cn("flex flex-col gap-3 w-full", className)}
      {...props}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Scrollable Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter options"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id
            const Icon = filter.icon

            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onFilterChange(filter.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all select-none cursor-pointer border",
                  isActive
                    ? "bg-foreground text-background border-foreground font-semibold shadow-xs"
                    : "bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                )}
              >
                {Icon && <Icon className="size-3.5 shrink-0 opacity-70" />}
                <span>{filter.label}</span>
                {typeof filter.count === "number" && (
                  <span
                    className={cn(
                      "px-1.5 py-0.5 rounded-full text-[10px] font-mono leading-none tabular-nums",
                      isActive
                        ? "bg-background/20 text-background"
                        : "bg-secondary text-muted-foreground"
                    )}
                  >
                    {filter.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Search & Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {onSearchChange && (
            <div className="relative flex items-center min-w-[200px] w-full sm:w-auto">
              <Search className="absolute left-2.5 size-3.5 text-muted-foreground pointer-events-none" />
              <input
                type="text"
                value={searchValue || ""}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={searchPlaceholder}
                className="h-8 w-full sm:w-48 pl-8 pr-7 text-xs bg-card border border-border rounded-md text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all"
              />
              {searchValue && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  className="absolute right-2 p-0.5 text-muted-foreground hover:text-foreground cursor-pointer rounded"
                  aria-label="Clear filter search"
                >
                  <X className="size-3" />
                </button>
              )}
            </div>
          )}

          {typeof totalResults === "number" && (
            <span className="hidden md:inline-block text-[11px] font-mono text-muted-foreground tabular-nums whitespace-nowrap">
              {totalResults} {totalResults === 1 ? "result" : "results"}
            </span>
          )}

          {(showReset || hasActiveModifiers) && onReset && (
            <button
              type="button"
              onClick={onReset}
              className="text-xs text-muted-foreground hover:text-primary transition-colors cursor-pointer px-1.5 py-1 whitespace-nowrap"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
