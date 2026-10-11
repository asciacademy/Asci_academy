import React from "react"
import { Container } from "@/components/foundation/container"

/**
 * Simple horizontal stats bar — replaces the old IndustryTrustStrip
 * with concrete, useful numbers instead of marketing copy.
 */
const STATS = [
  { value: "12+", label: "Learning Tracks" },
  { value: "474", label: "Coding Problems" },
  { value: "8", label: "Languages" },
  { value: "Live", label: "Weekly Classes" },
] as const

export function SimpleStatsBar() {
  return (
    <section
      aria-label="Platform statistics"
      className="bg-[#F7F7F5] dark:bg-[#07090E] border-y border-[#E7E7E3] dark:border-[#232D3F] py-6"
    >
      <Container size="standard">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-0.5">
              <div className="text-2xl sm:text-3xl font-bold font-sans text-[#151515] dark:text-[#EDEDED] tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs font-mono text-[#8A8A8A] uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
