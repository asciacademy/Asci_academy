"use client"

import React, { useState, useEffect } from "react"
import {
  X,
  SlidersHorizontal,
  RotateCcw,
  Sparkles,
  Check,
  AlertTriangle,
  Briefcase,
  MapPin,
  Building,
  ShieldCheck,
  Target,
} from "lucide-react"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import {
  getPersonalizationState,
  resetPersonalization,
  PERSONALIZATION_EVENT_NAME,
} from "@/lib/personalization/store"
import { ONBOARDING_TARGET_ROLES, ONBOARDING_LOCATIONS } from "@/types/career-profile"

export interface PersonalizationControlsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function PersonalizationControlsModal({
  isOpen,
  onClose,
}: PersonalizationControlsModalProps) {
  const { preferences, updatePreferences } = useCareerIntelligence()
  const [personalizationState, setPersonalizationState] = useState(getPersonalizationState())
  const [selectedRoles, setSelectedRoles] = useState<string[]>(preferences.targetRoles || ["AI Engineer"])
  const [selectedLocations, setSelectedLocations] = useState<string[]>(
    preferences.preferredLocations || ["India", "Remote"]
  )
  const [selectedModes, setSelectedModes] = useState<string[]>(
    preferences.preferredWorkModes || ["remote", "hybrid"]
  )

  const [resetSuccess, setResetSuccess] = useState(false)
  const [savedSuccess, setSavedSuccess] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setSelectedRoles(preferences.targetRoles || ["AI Engineer"])
      setSelectedLocations(preferences.preferredLocations || ["India", "Remote"])
      setSelectedModes(preferences.preferredWorkModes || ["remote", "hybrid"])
      setPersonalizationState(getPersonalizationState())
      setResetSuccess(false)
      setSavedSuccess(false)
    })
    return () => { active = false }
  }, [isOpen, preferences])

  if (!isOpen) return null

  const handleToggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    )
  }

  const handleToggleLocation = (loc: string) => {
    setSelectedLocations((prev) =>
      prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]
    )
  }

  const handleToggleMode = (mode: string) => {
    setSelectedModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    )
  }

  const handleSavePreferences = () => {
    updatePreferences({
      targetRoles: selectedRoles.length ? selectedRoles : ["AI Engineer"],
      preferredLocations: selectedLocations.length ? selectedLocations : ["India", "Remote"],
      preferredWorkModes: selectedModes.length ? selectedModes : ["remote", "hybrid"],
    })
    setSavedSuccess(true)
    setTimeout(() => {
      setSavedSuccess(false)
      onClose()
    }, 1200)
  }

  const handleResetPersonalization = () => {
    const updated = resetPersonalization()
    setPersonalizationState(updated)
    setResetSuccess(true)
    setTimeout(() => setResetSuccess(false), 3000)
  }

  const learnedRoleEntries = Object.entries(personalizationState.affinities.roleWeights || {})

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="personalization-settings-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in-50"
    >
      <div className="w-full max-w-2xl bg-card border border-border rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6 relative max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary border border-primary/20">
              <SlidersHorizontal className="w-3 h-3" />
              <span>Recommendation & Adaptation Controls</span>
            </div>
            <h3 id="personalization-settings-title" className="text-xl font-sans font-bold font-normal text-foreground">
              Update My Preferences
            </h3>
            <p className="text-xs text-muted-foreground">
              Control the signals ASCI uses to adapt your curriculum, capstone, and opportunity recommendations.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* 1. Target Roles */}
        <div className="space-y-2.5">
          <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-primary" />
            <span>Target Career Roles</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {ONBOARDING_TARGET_ROLES.map((role) => {
              const roleLabel = role.label
              const isSelected = selectedRoles.includes(roleLabel)
              return (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => handleToggleRole(roleLabel)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                      : "bg-secondary/60 text-muted-foreground hover:text-foreground border-border hover:border-primary/40"
                  }`}
                >
                  {roleLabel} {isSelected && "✓"}
                </button>
              )
            })}
          </div>
        </div>

        {/* 2. Preferred Work Modes & Locations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2.5">
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-primary" />
              <span>Work Mode</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {["remote", "hybrid", "in-office"].map((mode) => {
                const isSelected = selectedModes.includes(mode)
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleToggleMode(mode)}
                    className={`px-3 py-1.5 rounded-xl text-xs capitalize font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                        : "bg-secondary/60 text-muted-foreground hover:text-foreground border-border"
                    }`}
                  >
                    {mode} {isSelected && "✓"}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span>Preferred Locations</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {ONBOARDING_LOCATIONS.slice(0, 6).map((loc) => {
                const locLabel = loc.label
                const isSelected = selectedLocations.includes(locLabel)
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => handleToggleLocation(locLabel)}
                    className={`px-2.5 py-1 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-primary text-primary-foreground border-primary shadow-xs font-semibold"
                        : "bg-secondary/60 text-muted-foreground hover:text-foreground border-border"
                    }`}
                  >
                    {locLabel}
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* 3. Learned Behavioral Affinities Status */}
        <div className="p-4 rounded-2xl border border-border bg-card/60 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" />
              <h4 className="text-xs font-mono uppercase tracking-wider font-semibold text-foreground">
                Active Behavioral Learning Signals
              </h4>
            </div>
            <span className="text-[11px] font-mono text-muted-foreground">
              {personalizationState.affinities.totalActionsCount || 0} events logged
            </span>
          </div>

          <div className="space-y-1.5 text-xs text-muted-foreground">
            {learnedRoleEntries.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {(learnedRoleEntries as [string, number][]).map(([role, weight]) => (
                  <span
                    key={role}
                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] border ${
                      weight > 0
                        ? "bg-primary/10 border-primary/30 text-primary"
                        : "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400"
                    }`}
                  >
                    {role}: {weight > 0 ? `+${weight} affinity` : `${weight} penalized`}
                  </span>
                ))}
              </div>
            ) : (
              <p className="italic">
                No behavioral shifts detected yet. The engine adapts as you explore courses, DSA, and roles.
              </p>
            )}
          </div>
        </div>

        {/* 4. Personalization Reset Section */}
        <div className="p-4 rounded-2xl border border-destructive/30 bg-destructive/5 space-y-2.5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-destructive">
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Recommendation Preferences</span>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            Resetting clears your learned behavioral weights, search history, and recommendation feedback.
            <strong className="text-foreground"> Your account, enrolled courses, and earned certificates will not be affected.</strong>
          </p>

          <div className="pt-1 flex items-center justify-between">
            <button
              type="button"
              onClick={handleResetPersonalization}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-destructive/40 hover:bg-destructive text-destructive hover:text-white text-xs font-semibold cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Personalization Data</span>
            </button>

            {resetSuccess && (
              <span className="text-xs font-mono text-primary flex items-center gap-1">
                <Check className="w-3.5 h-3.5" />
                <span>Personalization data reset successfully!</span>
              </span>
            )}
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-between gap-3 pt-3 border-t border-border">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer transition-colors"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSavePreferences}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold cursor-pointer shadow-xs transition-colors"
          >
            {savedSuccess ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved</span>
              </>
            ) : (
              <span>Save & Apply Preferences</span>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
