"use client"

import React from "react"

/**
 * ============================================================================
 * ASCI TECHNICAL GRID SYSTEM & SECTION ANNOTATION PRIMITIVES
 * ============================================================================
 * Subtle engineering drawing aesthetic:
 * - 8px / 16px rhythm
 * - Thin structural lines (1px neutral #E6E6E3)
 * - Corner registration marks (+)
 * - Monospace coordinate annotations
 * - ZERO green tokens (ASCI Orange #F05A00 + Sapphire Blue #0073E6)
 */

export function TechnicalGrid({
  className = "",
  opacity = "opacity-[0.35]",
  showCoordinates = false,
  coordinateLabel = "SYS:ASC-2026 // 28.6139° N, 77.2090° E",
}: {
  className?: string
  opacity?: string
  showCoordinates?: boolean
  coordinateLabel?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none select-none overflow-hidden ${opacity} ${className}`}
    >
      {/* 24px/48px Engineering blueprint grid */}
      <svg
        className="w-full h-full text-[#E6E6E3] dark:text-[#1F293D]"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern id="asci-blueprint-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="currentColor" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#asci-blueprint-grid)" />
      </svg>

      {/* Coordinate & System annotation watermark */}
      {showCoordinates && (
        <div className="absolute top-3 right-4 font-mono text-[9px] uppercase tracking-wider text-[#98A2B3] dark:text-[#64748B] flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0073E6]/60" />
          <span>{coordinateLabel}</span>
        </div>
      )}
    </div>
  )
}

/**
 * SectionHeaderTag: Section Transition Identifier
 * e.g. "01 / EXPLORE", "ASCI-ENG-001", "SYSTEM / CURRICULUM"
 */
export function SectionHeaderTag({
  number,
  label,
  code = "ASCI-SYS-001",
  accent = "orange",
  className = "",
}: {
  number: string
  label: string
  code?: string
  accent?: "orange" | "blue"
  className?: string
}) {
  const dotColor = accent === "orange" ? "bg-[#F05A00]" : "bg-[#0073E6]"
  const textColor = accent === "orange" ? "text-[#F05A00]" : "text-[#0073E6]"

  return (
    <div className={`flex items-center gap-2 mb-3.5 ${className}`}>
      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-white dark:bg-[#111722] border border-[#E6E6E3] dark:border-[#232D3F] shadow-3xs font-mono text-[11px]">
        <span className={`w-1.5 h-1.5 rounded-full ${dotColor} animate-pulse`} />
        <span className="font-bold text-[#171717] dark:text-white">{number}</span>
        <span className="text-[#98A2B3]">/</span>
        <span className={`font-semibold tracking-wider uppercase ${textColor}`}>{label}</span>
      </div>

      <span className="hidden sm:inline-block font-mono text-[10px] text-[#98A2B3] dark:text-[#64748B] tracking-wider uppercase">
        {code}
      </span>
    </div>
  )
}
