"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  Sparkles,
  Briefcase,
  MapPin,
  ArrowRight,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import { PersonalizationControlsModal } from "@/components/personalization"

export function PersonalizedCareerBar() {
  const { preferences, isOnboarded } = useCareerIntelligence()
  const [showPersonalizationModal, setShowPersonalizationModal] = useState(false)

  return (
    <>
      <div className="w-full bg-gradient-to-r from-primary/10 via-secondary/40 to-primary/5 border border-primary/25 rounded-2xl p-4 sm:p-5 shadow-xs transition-all">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          {/* Left: Intelligence Status & Targets */}
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-primary text-primary-foreground shadow-2xs">
                <Sparkles className="w-3 h-3" />
                Continuous Career Intelligence
              </span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Adaptive Learning Active
              </span>
            </div>

            <div className="text-sm sm:text-base font-medium text-foreground">
              {isOnboarded ? (
                <span>
                  Targeting{" "}
                  <strong className="text-primary font-semibold">
                    {(preferences.targetRoles || []).join(", ") || "AI Engineer"}
                  </strong>{" "}
                  in{" "}
                  <strong className="text-foreground">
                    {(preferences.preferredLocations || []).join(", ") || "India & Remote"}
                  </strong>
                </span>
              ) : (
                <span>
                  Personalize your ASCI experience: Match engineering courses, capstones, and hiring pipelines to your career goals.
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-primary" />
                Prioritizing {(preferences.lookingFor || ["Internships & Jobs"]).join(" · ")}
              </span>
              <span className="hidden sm:inline text-muted/40">•</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                {(preferences.preferredWorkModes || ["Remote", "Hybrid"]).join(" / ")}
              </span>
            </div>
          </div>

          {/* Right: Quick Actions */}
          <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 border-border/50 pt-3 sm:pt-0">
            {isOnboarded ? (
              <>
                <button
                  type="button"
                  onClick={() => setShowPersonalizationModal(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-card border border-border text-foreground hover:bg-secondary text-xs font-semibold cursor-pointer transition-all"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
                  <span>Update Preferences</span>
                </button>
                <Link
                  href="/career"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold shadow-xs transition-all"
                >
                  <span>Matched Roles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            ) : (
              <Link
                href="/onboarding"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs sm:text-sm font-semibold shadow-xs transition-all"
              >
                <span>Setup Career Profile (2 mins)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Comprehensive Personalization Controls Modal with Reset */}
      <PersonalizationControlsModal
        isOpen={showPersonalizationModal}
        onClose={() => setShowPersonalizationModal(false)}
      />
    </>
  )
}
