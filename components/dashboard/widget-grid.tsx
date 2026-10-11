"use client"

import React, { useState, useMemo } from "react"
import { WidgetCard } from "./widget-card"
import { EmptyState } from "@/components/ui/empty-state"
import type { DashboardWidget, WidgetCategory } from "@/lib/widgets/widget-types"
import { cn } from "@/lib/utils"
import { LayoutGrid, SlidersHorizontal, Layers } from "lucide-react"

export interface WidgetGridProps {
  widgets: DashboardWidget[]
  onAction?: (actionId: string, payload?: any) => void
  renderWidgetContent?: (widget: DashboardWidget) => React.ReactNode
  showCategoryFilter?: boolean
  className?: string
}

const CATEGORY_TABS: { id: "all" | WidgetCategory; label: string }[] = [
  { id: "all", label: "All Modules" },
  { id: "career", label: "Career & Goals" },
  { id: "learning", label: "Learning" },
  { id: "opportunities", label: "Opportunities" },
  { id: "practice", label: "Practice" },
  { id: "tools", label: "Tools & Integrations" },
]

/**
 * ASCI Academy Modular Widget Bento Grid
 * Dynamically resolves, orders, and isolates dashboard widgets.
 */
export function WidgetGrid({
  widgets,
  onAction,
  renderWidgetContent,
  showCategoryFilter = false,
  className,
}: WidgetGridProps) {
  const [activeCategory, setActiveCategory] = useState<"all" | WidgetCategory>("all")

  // Filter and sort widgets by priority descending
  const visibleWidgets = useMemo(() => {
    return widgets
      .filter((w) => w.visibility !== false)
      .filter((w) => activeCategory === "all" || w.category === activeCategory)
      .sort((a, b) => b.priority - a.priority)
  }, [widgets, activeCategory])

  return (
    <div className={cn("space-y-6 w-full", className)}>
      {/* Category Pills (Optional) */}
      {showCategoryFilter && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {CATEGORY_TABS.map((tab) => {
            const isActive = activeCategory === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={cn(
                  "px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all select-none cursor-pointer border active:scale-[0.96] outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                  isActive
                    ? "bg-foreground text-background border-foreground font-semibold shadow-xs"
                    : "bg-card text-muted-foreground border-border hover:bg-secondary hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      )}

      {/* Grid Container */}
      {visibleWidgets.length > 0 ? (
        <div
          data-testid="modular-widget-grid"
          className="grid grid-cols-12 gap-4 sm:gap-6 w-full"
        >
          {visibleWidgets.map((widget) => (
            <WidgetCard key={widget.id} widget={widget}>
              {renderWidgetContent ? renderWidgetContent(widget) : widget.data?.content || null}
            </WidgetCard>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Layers}
          title="No modules visible"
          description="All modules in this category are currently hidden or completed."
          action={{
            label: "Show All Modules",
            onClick: () => setActiveCategory("all"),
          }}
          compact
        />
      )}
    </div>
  )
}
