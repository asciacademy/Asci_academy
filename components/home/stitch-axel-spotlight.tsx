"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useAxel } from "@/context/axel-context"
import { useAuth } from "@/context/auth-context"

export function StitchAxelSpotlight() {
  const { openFocus, sendMessage } = useAxel?.() || {}
  const { profile } = useAuth()
  const xpPoints = profile?.xp || 2450
  const streakCount = 7
  const [activeMode, setActiveMode] = useState<"socratic" | "eli10" | "planner">("socratic")

  const handleQuickAsk = (text: string) => {
    if (openFocus) openFocus()
    if (sendMessage) sendMessage(text)
  }

  return (
    <section className="relative w-full rounded-2xl bg-surface-container-lowest dark:bg-card p-6 lg:p-8 shadow-sm overflow-hidden border border-outline-variant/30">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Axel Avatar + Interaction Panel */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-container to-primary-fixed flex items-center justify-center shadow-md">
              <span className="material-symbols-outlined text-white text-[32px]">
                smart_toy
              </span>
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-tertiary" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-on-surface">Axel 3D AI Companion</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed/40 text-tertiary text-xs font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                  <span>Online (Neural Mentor)</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-on-surface-variant">
                Socratic AI Mentor calibrated for DSA, Systems & Live Coding
              </p>
            </div>
          </div>

          {/* Mode Selectors */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs text-on-surface-variant mr-1 font-medium">Modes:</span>
            <button
              type="button"
              onClick={() => setActiveMode("socratic")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                activeMode === "socratic"
                  ? "bg-primary-container text-white"
                  : "bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant"
              }`}
            >
              💡 Socratic Hints
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("eli10")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                activeMode === "eli10"
                  ? "bg-primary-container text-white"
                  : "bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant"
              }`}
            >
              🧒 ELI10 Mode
            </button>
            <button
              type="button"
              onClick={() => setActiveMode("planner")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                activeMode === "planner"
                  ? "bg-primary-container text-white"
                  : "bg-surface-container-low hover:bg-surface-container-high text-on-surface-variant"
              }`}
            >
              ⏱️ 30-Min Study Planner
            </button>
          </div>

          {/* Live Ask Prompt Box */}
          <div className="mt-1 p-3.5 rounded-xl bg-surface-container-low dark:bg-muted/50 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border border-outline-variant/20">
            <div className="flex items-center gap-2 min-w-0">
              <span className="material-symbols-outlined text-primary text-[20px] shrink-0">
                psychology
              </span>
              <span className="text-xs sm:text-sm font-mono text-on-surface truncate">
                Ask Axel: &quot;Walk me through Dijkstra vs A* memory overhead in RAMInspector&quot;
              </span>
            </div>
            <button
              type="button"
              onClick={() =>
                handleQuickAsk(
                  "Walk me through Dijkstra vs A* memory overhead in RAMInspector with Socratic step-by-step guidance."
                )
              }
              className="px-4 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-semibold shrink-0 transition-transform active:scale-95 flex items-center justify-center gap-1.5 shadow-xs"
            >
              <span>Query Axel</span>
              <span className="material-symbols-outlined text-[16px]">send</span>
            </button>
          </div>
        </div>

        {/* Right Column: Rank & Gamification Preview */}
        <div className="lg:col-span-5 bg-surface-container-low dark:bg-muted/40 p-5 rounded-2xl flex flex-col justify-between space-y-4 border border-outline-variant/20">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-on-surface-variant font-bold">
                Progression Status
              </span>
              <div className="text-base font-bold text-on-surface mt-0.5">Specialist Rank</div>
            </div>
            <div className="px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">stars</span>
              <span>{xpPoints.toLocaleString()} XP</span>
            </div>
          </div>

          {/* Rank Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-on-surface-variant font-medium">
                Next: <strong>Architect (5,000 XP)</strong>
              </span>
              <span className="text-primary font-semibold">
                {Math.min(100, Math.round((xpPoints / 5000) * 100))}% Completed
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
              <div
                className="h-full bg-primary-container rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, Math.round((xpPoints / 5000) * 100))}%`,
                }}
              />
            </div>
          </div>

          {/* Streak and Stats row */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-container-lowest dark:bg-card shadow-xs border border-outline-variant/30">
              <span className="text-base">🔥</span>
              <span className="text-xs font-bold text-on-surface">
                {streakCount}-Day Flame Streak
              </span>
            </div>
            <span className="text-xs text-tertiary font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]">bolt</span>
              <span>+250 XP Weekend Boost</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
