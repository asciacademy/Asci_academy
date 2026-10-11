"use client"

import React from "react"

const STATS = [
  { value: "14,280+", label: "Engineers Placed", subtext: "Directly through ASCI Diagnostic fast-track pass", color: "text-primary" },
  { value: "₹14.8 LPA", label: "Average CTC", subtext: "Across Tier 1/2 cohorts in 2025-2026", color: "text-on-surface" },
  { value: "₹45.0 LPA", label: "Highest Grant", subtext: "Offered by Gravit AI Labs & Global Partners", color: "text-tertiary" },
  { value: "4,800+", label: "Verified Tech Roles", subtext: "Active job listings with direct recruiter callbacks", color: "text-primary" },
  { value: "474+", label: "DSA Problems", subtext: "With automated test suites & CallStack visualizers", color: "text-on-surface" },
  { value: "100%", label: "Free Open Access", subtext: "Complete standard curriculum & problem sheets free", color: "text-secondary" },
]

export function StitchLandingStats() {
  return (
    <section className="py-16 sm:py-20 bg-surface-container-low/60 dark:bg-card/30 border-y border-outline-variant/20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold font-mono">
            MEASURABLE IMPACT
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-on-surface tracking-tight">
            Proof in Outcomes, Not Just Completion Percentages.
          </h2>
          <p className="text-xs sm:text-sm text-on-surface-variant">
            Every problem solved, hackathon sprint completed, and milestone cleared contributes directly to verified hiring outcomes.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-surface-container-lowest dark:bg-card p-5 rounded-2xl shadow-xs border border-outline-variant/30 flex flex-col justify-between hover:-translate-y-0.5 transition-transform"
            >
              <div>
                <span className={`text-2xl sm:text-3xl font-black tracking-tight ${stat.color} block`}>
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm font-bold text-on-surface mt-1 block">
                  {stat.label}
                </span>
              </div>
              <p className="text-[11px] text-on-surface-variant mt-2 leading-snug">
                {stat.subtext}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
