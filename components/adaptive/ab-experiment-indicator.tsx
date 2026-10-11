"use client"

import React, { useState } from "react"
import { FlaskConical, ChevronDown, Check } from "lucide-react"
import { ABTestingEngine, ACTIVE_EXPERIMENTS } from "@/lib/adaptive-dashboard/ab-testing-engine"
import type { ABExperimentId } from "@/lib/adaptive-dashboard/types"

export function ABExperimentIndicator() {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedExp, setSelectedExp] = useState<ABExperimentId>("section_ordering")

  const exp = ACTIVE_EXPERIMENTS[selectedExp]
  const currentVariant = ABTestingEngine.getVariant(selectedExp)

  const handleSelectVariant = (variantId: string) => {
    ABTestingEngine.setVariantOverride(selectedExp, variantId)
    // Trigger reload or state change
    if (typeof window !== "undefined") {
      window.location.reload()
    }
  }

  const handleReset = () => {
    ABTestingEngine.setVariantOverride(selectedExp, null)
    if (typeof window !== "undefined") {
      window.location.reload()
    }
  }

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-border/70 bg-card/90 backdrop-blur-md hover:bg-secondary text-[11px] font-mono text-muted-foreground hover:text-foreground shadow-sm transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-primary outline-none"
          title="A/B Experiment Inspector"
        >
          <FlaskConical className="w-3.5 h-3.5 text-primary" />
          <span>A/B: {currentVariant.label}</span>
          <ChevronDown className="w-3 h-3" />
        </button>

        {isOpen && (
          <div className="absolute bottom-full left-0 mb-2 w-72 rounded-2xl border border-border bg-card p-4 shadow-xl space-y-3 z-50 text-xs font-mono animate-in fade-in zoom-in-95 duration-100">
            <div className="flex items-center justify-between border-b border-border/50 pb-2">
              <span className="font-semibold text-foreground">Experiment Controls</span>
              <button
                type="button"
                onClick={handleReset}
                className="text-[10px] text-primary hover:underline cursor-pointer"
              >
                Reset Default
              </button>
            </div>

            {/* Experiment selector */}
            <div className="space-y-1">
              <span className="text-[10px] uppercase text-muted-foreground font-semibold">
                Experiment:
              </span>
              <select
                value={selectedExp}
                onChange={(e) => setSelectedExp(e.target.value as ABExperimentId)}
                className="w-full px-2 py-1.5 rounded-lg border border-border bg-secondary text-foreground text-xs font-mono outline-none"
              >
                {Object.keys(ACTIVE_EXPERIMENTS).map((key) => (
                  <option key={key} value={key}>
                    {ACTIVE_EXPERIMENTS[key as ABExperimentId].name}
                  </option>
                ))}
              </select>
            </div>

            {/* Variants */}
            <div className="space-y-1 pt-1">
              <span className="text-[10px] uppercase text-muted-foreground font-semibold">
                Variants:
              </span>
              <div className="space-y-1">
                {exp.variants.map((v) => {
                  const isActive = v.id === currentVariant.id
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => handleSelectVariant(v.id)}
                      className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                        isActive
                          ? "bg-primary/10 text-primary font-semibold border border-primary/20"
                          : "hover:bg-secondary text-muted-foreground"
                      }`}
                    >
                      <span className="truncate">{v.label}</span>
                      {isActive && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  )
                })}
              </div>
            </div>

            <p className="text-[10px] text-muted-foreground pt-1 border-t border-border/40">
              Hypothesis: {exp.hypothesis}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
