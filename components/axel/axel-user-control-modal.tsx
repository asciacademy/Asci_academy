"use client"

import React, { useState } from "react"
import {
  SlidersHorizontal,
  X,
  Target,
  Wrench,
  AlertTriangle,
  EyeOff,
  BellOff,
  Bell,
  Check,
  ShieldCheck,
  RotateCcw,
} from "lucide-react"
import { AxelMemoryStore } from "@/lib/axel-contextual/memory-store"
import { TARGET_ROLE_DEFINITIONS } from "@/lib/career-goal-engine/roles-data"

export interface AxelUserControlModalProps {
  isOpen: boolean
  onClose: () => void
  currentGoal?: string
  activeItemTitle?: string
}

export function AxelUserControlModal({
  isOpen,
  onClose,
  currentGoal = "AI Engineer",
  activeItemTitle = "Current Recommendation",
}: AxelUserControlModalProps) {
  const [activeTab, setActiveTab] = useState<"general" | "goal" | "skill" | "report">("general")
  const [suggestionsEnabled, setSuggestionsEnabled] = useState(AxelMemoryStore.areSuggestionsEnabled())
  const [selectedGoal, setSelectedGoal] = useState(currentGoal)
  const [skillInput, setSkillInput] = useState("")
  const [skillCorrectionType, setSkillCorrectionType] = useState<"known" | "removed" | "prioritized">("known")
  const [reportReason, setReportReason] = useState("Not relevant to my current goal")
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  if (!isOpen) return null

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 2500)
  }

  const handleToggleSuggestions = () => {
    const next = AxelMemoryStore.toggleSuggestions()
    setSuggestionsEnabled(next)
    showToast(next ? "Contextual suggestions enabled." : "Suggestions muted across surfaces.")
  }

  const handleChangeGoal = (newGoal: string) => {
    setSelectedGoal(newGoal)
    AxelMemoryStore.changeCareerGoal(newGoal)
    showToast(`Career goal updated to ${newGoal}!`)
  }

  const handleCorrectSkill = (e: React.FormEvent) => {
    e.preventDefault()
    if (!skillInput.trim()) return
    AxelMemoryStore.correctSkill(skillInput.trim(), skillCorrectionType)
    showToast(`Skill "${skillInput.trim()}" marked as ${skillCorrectionType}.`)
    setSkillInput("")
  }

  const handleReportRecommendation = () => {
    AxelMemoryStore.reportRecommendation(activeItemTitle, reportReason)
    showToast("Feedback submitted. Recommendation dismissed.")
    setTimeout(() => onClose(), 1000)
  }

  const handleClearMemory = () => {
    AxelMemoryStore.clearMemory()
    showToast("Axel pedagogical memory reset.")
  }

  return (
    <div
      data-testid="axel-user-control-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md animate-in fade-in"
    >
      <div className="w-full max-w-lg rounded-3xl border border-border bg-card shadow-2xl overflow-hidden animate-in zoom-in-95">
        {/* Header */}
        <div className="p-6 border-b border-border bg-secondary/30 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary">
              <SlidersHorizontal className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground font-semibold">
                Student Sovereignty &amp; Control
              </div>
              <h2 className="text-lg font-bold text-foreground">
                Axel Intelligence Controls
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl border border-border hover:bg-secondary text-muted-foreground hover:text-foreground text-xs font-mono cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 px-6 pt-3 border-b border-border bg-card text-xs font-semibold overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab("general")}
            className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "general"
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Preferences
          </button>
          <button
            onClick={() => setActiveTab("goal")}
            className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "goal"
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Change Goal
          </button>
          <button
            onClick={() => setActiveTab("skill")}
            className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "skill"
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Correct Skill
          </button>
          <button
            onClick={() => setActiveTab("report")}
            className={`px-3 py-2 border-b-2 transition-all cursor-pointer ${
              activeTab === "report"
                ? "border-primary text-primary font-bold"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Report Item
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {toastMessage && (
            <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-xs font-mono text-primary font-semibold text-center animate-in fade-in">
              {toastMessage}
            </div>
          )}

          {/* TAB 1: PREFERENCES & MEMORY */}
          {activeTab === "general" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl border border-border bg-secondary/30 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-xs text-foreground">Proactive Suggestions</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">
                    Show subtle 1-click contextual nudges across courses, projects, and opportunities.
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleToggleSuggestions}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    suggestionsEnabled
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "bg-secondary text-muted-foreground border border-border"
                  }`}
                >
                  {suggestionsEnabled ? (
                    <>
                      <Bell className="w-3.5 h-3.5" />
                      <span>Enabled</span>
                    </>
                  ) : (
                    <>
                      <BellOff className="w-3.5 h-3.5" />
                      <span>Disabled</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 rounded-2xl border border-border bg-secondary/15 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-foreground">Useful Learning Memory</div>
                  <button
                    type="button"
                    onClick={handleClearMemory}
                    className="text-[10px] font-mono text-muted-foreground hover:text-rose-500 cursor-pointer flex items-center gap-1"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Memory</span>
                  </button>
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed">
                  Axel only retains pedagogical milestones, topics covered, and explicit user dismissals. No behavioral surveillance or commercial profiling.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: CHANGE GOAL */}
          {activeTab === "goal" && (
            <div className="space-y-3">
              <div className="text-xs text-muted-foreground">
                Select your primary career trajectory. Axel recalculates roadmaps and recommendation priorities accordingly.
              </div>

              <div className="grid grid-cols-1 gap-2 pt-1">
                {TARGET_ROLE_DEFINITIONS.slice(0, 5).map((role) => (
                  <button
                    key={role.slug}
                    onClick={() => handleChangeGoal(role.role)}
                    className={`p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center justify-between ${
                      selectedGoal.toLowerCase() === role.role.toLowerCase()
                        ? "border-primary bg-primary/10 text-primary font-bold"
                        : "border-border bg-card hover:bg-secondary/40 text-foreground"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-primary shrink-0" />
                      <span>{role.role}</span>
                    </div>
                    {selectedGoal.toLowerCase() === role.role.toLowerCase() && (
                      <Check className="w-4 h-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: CORRECT SKILL */}
          {activeTab === "skill" && (
            <form onSubmit={handleCorrectSkill} className="space-y-4">
              <div className="text-xs text-muted-foreground leading-relaxed">
                If Axel incorrectly assumed you lack a skill or inferred a skill you don&apos;t have, override it directly:
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground">Skill Name</label>
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  placeholder="e.g. Docker, PyTorch, Kubernetes"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-secondary text-foreground text-xs font-sans placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono uppercase text-muted-foreground">Correction Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "known", label: "Already Know" },
                    { id: "removed", label: "Remove Skill" },
                    { id: "prioritized", label: "Prioritize" },
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setSkillCorrectionType(t.id as any)}
                      className={`p-2 rounded-xl border text-xs text-center transition-all cursor-pointer ${
                        skillCorrectionType === t.id
                          ? "border-primary bg-primary/10 text-primary font-bold"
                          : "border-border bg-card text-muted-foreground"
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                disabled={!skillInput.trim()}
                className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                Save Skill Correction
              </button>
            </form>
          )}

          {/* TAB 4: REPORT RECOMMENDATION */}
          {activeTab === "report" && (
            <div className="space-y-4">
              <div className="text-xs text-muted-foreground leading-relaxed">
                Report recommendation for <strong className="text-foreground">{activeItemTitle}</strong>. Reported items are permanently down-weighted and dismissed.
              </div>

              <div className="space-y-2">
                {[
                  "Not relevant to my current goal",
                  "Already completed or master this concept",
                  "Too advanced / missing prerequisites",
                  "Not interested in this technology",
                ].map((reason) => (
                  <button
                    key={reason}
                    type="button"
                    onClick={() => setReportReason(reason)}
                    className={`w-full p-3 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center justify-between ${
                      reportReason === reason
                        ? "border-primary bg-primary/10 text-primary font-bold"
                        : "border-border bg-card hover:bg-secondary/40 text-foreground"
                    }`}
                  >
                    <span>{reason}</span>
                    {reportReason === reason && <Check className="w-3.5 h-3.5 text-primary" />}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleReportRecommendation}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition-all shadow-xs cursor-pointer"
              >
                Submit Feedback &amp; Dismiss
              </button>
            </div>
          )}

          {/* Non-Creepy Privacy Guarantee Notice */}
          <div className="flex items-center gap-2 p-3 rounded-xl border border-border bg-secondary/30 text-[11px] text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
            <span>Axel assists, not dictates. You have complete control over all recommendations and stored preferences.</span>
          </div>
        </div>
      </div>
    </div>
  )
}
