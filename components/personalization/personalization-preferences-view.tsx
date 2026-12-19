"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import {
  Sparkles,
  SlidersHorizontal,
  RotateCcw,
  Target,
  Briefcase,
  MapPin,
  Check,
  Shield,
  HelpCircle,
  ThumbsDown,
  TrendingUp,
  BrainCircuit,
  Eye,
  History,
  Info,
} from "lucide-react"
import { useCareerIntelligence } from "@/lib/career-intelligence"
import {
  getPersonalizationState,
  resetPersonalization,
  confirmSuggestedGoalShift,
  dismissSuggestedGoalShift,
  PERSONALIZATION_EVENT_NAME,
} from "@/lib/personalization/store"
import { ONBOARDING_TARGET_ROLES, ONBOARDING_LOCATIONS } from "@/types/career-profile"
import { GoalAdaptationBanner } from "./goal-adaptation-banner"

export function PersonalizationPreferencesView() {
  const { preferences, updatePreferences, isOnboarded } = useCareerIntelligence()
  const [state, setState] = useState(getPersonalizationState())
  const [targetRoles, setTargetRoles] = useState<string[]>(preferences.targetRoles || ["AI Engineer"])
  const [locations, setLocations] = useState<string[]>(preferences.preferredLocations || ["India", "Remote"])
  const [modes, setModes] = useState<string[]>(preferences.preferredWorkModes || ["remote", "hybrid"])
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [resetSuccess, setResetSuccess] = useState(false)

  useEffect(() => {
    const handleUpdate = () => setState(getPersonalizationState())
    window.addEventListener(PERSONALIZATION_EVENT_NAME, handleUpdate)
    return () => window.removeEventListener(PERSONALIZATION_EVENT_NAME, handleUpdate)
  }, [])

  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      if (preferences.targetRoles) setTargetRoles(preferences.targetRoles)
      if (preferences.preferredLocations) setLocations(preferences.preferredLocations)
      if (preferences.preferredWorkModes) setModes(preferences.preferredWorkModes)
    })
    return () => { active = false }
  }, [preferences])

  const handleToggleRole = (role: string) => {
    setTargetRoles((prev) => (prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]))
  }

  const handleToggleLocation = (loc: string) => {
    setLocations((prev) => (prev.includes(loc) ? prev.filter((l) => l !== loc) : [...prev, loc]))
  }

  const handleToggleMode = (mode: string) => {
    setModes((prev) => (prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]))
  }

  const handleSave = () => {
    updatePreferences({
      targetRoles: targetRoles.length ? targetRoles : ["AI Engineer"],
      preferredLocations: locations.length ? locations : ["India", "Remote"],
      preferredWorkModes: modes.length ? modes : ["remote", "hybrid"],
    })
    setSaveSuccess(true)
    setTimeout(() => setSaveSuccess(false), 2500)
  }

  const handleReset = () => {
    const fresh = resetPersonalization()
    setState(fresh)
    setResetSuccess(true)
    setTimeout(() => setResetSuccess(false), 3000)
  }

  const learnedRoleEntries = Object.entries(state.affinities.roleWeights || {})

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4 sm:py-6">
      {/* Header */}
      <div className="space-y-2 border-b border-border pb-5">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
          <BrainCircuit className="w-3.5 h-3.5" />
          <span>Continuous Personalization Engine</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-sans font-bold font-normal text-foreground">
          Recommendation Preferences & Adaptation
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed">
          ASCI continuously adapts your feed based on your verified learning, project builds, and opportunities.
          You retain complete control over your preferences, and career goals are never changed without your confirmation.
        </p>
      </div>

      {/* Suggested Goal Shift (if any) */}
      <GoalAdaptationBanner />

      {/* 1. Transparent Recommendation Explainer */}
      <div className="p-6 rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/10 via-secondary/30 to-primary/5 space-y-3 shadow-xs">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-primary" />
          <h2 className="font-semibold text-sm sm:text-base text-foreground">
            How ASCI Personalizes Your Feed (&ldquo;Why am I seeing this?&rdquo;)
          </h2>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          When you see recommendations on your homepage or opportunity rails, every item is matched against 10 verified signals:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="p-3 rounded-2xl border border-border bg-card/60 space-y-1">
            <span className="font-semibold text-foreground flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-primary" /> Target Career Roles
            </span>
            <p className="text-muted-foreground text-[11px]">Primary anchor for relevant job listings and tracks.</p>
          </div>

          <div className="p-3 rounded-2xl border border-border bg-card/60 space-y-1">
            <span className="font-semibold text-foreground flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-primary" /> Completed Courses
            </span>
            <p className="text-muted-foreground text-[11px]">Proof of knowledge in ML, Backend, or Web foundations.</p>
          </div>

          <div className="p-3 rounded-2xl border border-border bg-card/60 space-y-1">
            <span className="font-semibold text-foreground flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5 text-primary" /> DSA & Capstone Activity
            </span>
            <p className="text-muted-foreground text-[11px]">Algorithmic benchmarks & verified portfolio projects.</p>
          </div>
        </div>

        {/* Example Quote */}
        <div className="p-3 rounded-xl bg-card border border-primary/20 text-xs font-mono text-primary flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>
            Example: &ldquo;You&apos;re seeing this because you selected AI Engineering as a target role and completed Machine Learning Foundations.&rdquo;
          </span>
        </div>
      </div>

      {/* 2. Target Role & Work Preferences (Update My Preferences) */}
      <div className="p-6 rounded-3xl border border-border bg-card space-y-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="space-y-0.5">
            <h2 className="text-lg font-sans font-bold font-normal text-foreground">
              Update My Career Preferences
            </h2>
            <p className="text-xs text-muted-foreground">
              Directly tune the roles, work modes, and geographies you want ASCI to prioritize.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold cursor-pointer shadow-xs transition-colors"
          >
            {saveSuccess ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Saved!</span>
              </>
            ) : (
              <span>Save Changes</span>
            )}
          </button>
        </div>

        {/* Roles Selection */}
        <div className="space-y-2.5">
          <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-primary" />
            <span>Target Roles</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {ONBOARDING_TARGET_ROLES.map((role) => {
              const roleLabel = role.label
              const isSelected = targetRoles.includes(roleLabel)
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

        {/* Work Modes & Locations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="space-y-2.5">
            <label className="text-xs font-mono uppercase tracking-wider text-muted-foreground font-semibold flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-primary" />
              <span>Work Modes</span>
            </label>
            <div className="flex flex-wrap gap-2">
              {["remote", "hybrid", "in-office"].map((mode) => {
                const isSelected = modes.includes(mode)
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
              {ONBOARDING_LOCATIONS.slice(0, 8).map((loc) => {
                const locLabel = loc.label
                const isSelected = locations.includes(locLabel)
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
      </div>

      {/* 3. Behavioral Learning & Adaptation Dashboard */}
      <div className="p-6 rounded-3xl border border-border bg-card space-y-4 shadow-xs">
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="space-y-0.5">
            <h2 className="text-lg font-sans font-bold font-normal text-foreground">
              Learned Behavioral Signals
            </h2>
            <p className="text-xs text-muted-foreground">
              Signals automatically observed from your engagement with courses, DSA benchmarks, and searches.
            </p>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-secondary border border-border text-muted-foreground">
            {state.affinities.totalActionsCount || 0} events observed
          </span>
        </div>

        {learnedRoleEntries.length > 0 ? (
          <div className="space-y-3">
            <div className="text-xs font-medium text-foreground">Role Affinity Weights:</div>
            <div className="flex flex-wrap gap-2">
              {(learnedRoleEntries as [string, number][]).map(([role, weight]) => (
                <div
                  key={role}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-2 ${
                    weight > 0
                      ? "bg-primary/10 border-primary/30 text-primary"
                      : "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  <span className="font-semibold">{role}</span>
                  <span className="text-[10px] opacity-80">
                    {weight > 0 ? `+${weight} affinity` : `${weight} penalized`}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="p-6 rounded-2xl border border-dashed border-border/80 text-center text-xs text-muted-foreground italic">
            No behavioral shifts detected yet. The engine adapts automatically as you explore courses and opportunities.
          </div>
        )}

        {/* Feedback History Review */}
        {state.feedbackHistory.length > 0 && (
          <div className="pt-3 border-t border-border space-y-2">
            <div className="text-xs font-medium text-foreground flex items-center gap-1.5">
              <History className="w-3.5 h-3.5 text-primary" />
              <span>Recent Feedback Given ({state.feedbackHistory.length})</span>
            </div>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {state.feedbackHistory.slice(0, 5).map((fb: any) => (
                <div
                  key={fb.id}
                  className="p-2 rounded-xl bg-secondary/50 border border-border/60 text-xs flex items-center justify-between"
                >
                  <span className="truncate max-w-[260px] text-foreground font-medium">
                    {fb.opportunityTitle}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-card border border-border text-muted-foreground">
                    {fb.reason}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 4. Privacy Guard Guarantee & Personalization Reset */}
      <div className="p-6 rounded-3xl border border-destructive/25 bg-destructive/5 space-y-4 shadow-xs">
        <div className="flex items-center gap-2 text-destructive">
          <RotateCcw className="w-4 h-4" />
          <h2 className="text-base font-semibold">Personalization Reset</h2>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed max-w-2xl">
          Resetting clears all learned behavioral weights, search query logs, and recommendation dismissals, restoring
          your feed to baseline.
          <strong className="text-foreground">
            {" "}Your student account, completed course progress, DSA problem completions, and cryptographic certificates remain completely safe and untouched.
          </strong>
        </p>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-destructive/40 hover:bg-destructive text-destructive hover:text-white text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Recommendation Preferences</span>
          </button>

          {resetSuccess && (
            <span className="text-xs font-mono text-primary flex items-center gap-1.5">
              <Check className="w-4 h-4" />
              <span>Personalization reset! All behavioral weights restored to clean baseline.</span>
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
