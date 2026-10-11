"use client"

import React from "react"

const PARTNERS = [
  { name: "Google", role: "Hiring Partner" },
  { name: "Amazon", role: "Cloud Labs" },
  { name: "Microsoft", role: "Azure Credits" },
  { name: "GRAVIT", role: "Founding Sponsor", highlight: true },
  { name: "IIT Madras", role: "Campus Chapter" },
  { name: "BITS Pilani", role: "Hackathon Node" },
  { name: "NVIDIA", role: "Inception Hub" },
  { name: "OpenAI", role: "API Cohorts" },
]

export function StitchTrustFooter() {
  return (
    <section className="rounded-2xl bg-surface-container-lowest dark:bg-card p-6 lg:p-8 shadow-xs border border-outline-variant/30 space-y-6">
      <div className="text-center max-w-xl mx-auto space-y-1">
        <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
          Ecosystem Trust
        </span>
        <h3 className="text-lg sm:text-xl font-bold text-on-surface">
          Trusted by Top Tech Employers & Premier Campuses
        </h3>
        <p className="text-xs sm:text-sm text-on-surface-variant">
          Our graduates lead engineering squads and research labs across the world
        </p>
      </div>

      {/* Company & University Logo Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 items-center justify-items-center pt-2">
        {PARTNERS.map((p) => (
          <div
            key={p.name}
            className={`flex flex-col items-center gap-1 transition-colors ${
              p.highlight
                ? "text-primary-container hover:text-primary"
                : "text-on-surface-variant hover:text-on-surface"
            }`}
          >
            <span
              className={`text-base sm:text-lg tracking-tight ${
                p.highlight ? "font-extrabold" : "font-bold"
              }`}
            >
              {p.name}
            </span>
            <span className="text-[11px] text-on-surface-variant font-medium text-center">
              {p.role}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
