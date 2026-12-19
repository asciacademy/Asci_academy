"use client"

import React, { useState, useEffect } from "react"
import {
  Bell,
  Mail,
  Smartphone,
  Calendar,
  Sparkles,
  Briefcase,
  BookOpen,
  MessageSquare,
  Shield,
  X,
  Check,
  RotateCcw,
} from "lucide-react"
import {
  DEFAULT_NOTIFICATION_PREFERENCES,
  getStoredNotificationPreferences,
  saveStoredNotificationPreferences,
  type NotificationPreferences,
} from "@/lib/notifications-data"

export interface NotificationPreferencesModalProps {
  isOpen: boolean
  onClose: () => void
  onSave?: (prefs: NotificationPreferences) => void
}

export function NotificationPreferencesModal({
  isOpen,
  onClose,
  onSave,
}: NotificationPreferencesModalProps) {
  const [preferences, setPreferences] = useState<NotificationPreferences>(
    DEFAULT_NOTIFICATION_PREFERENCES
  )
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setPreferences(getStoredNotificationPreferences())
      setIsSaved(false)
    })
    return () => { active = false }
  }, [isOpen])

  if (!isOpen) return null

  const handleToggle = (key: keyof NotificationPreferences) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const handleSave = () => {
    saveStoredNotificationPreferences(preferences)
    setIsSaved(true)
    onSave?.(preferences)
    setTimeout(() => {
      setIsSaved(false)
      onClose()
    }, 900)
  }

  const handleResetDefaults = () => {
    setPreferences(DEFAULT_NOTIFICATION_PREFERENCES)
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notification-preferences-title"
      data-testid="notification-preferences-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-xl animate-in fade-in duration-200"
    >
      {/* Backdrop */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-xl bg-card border border-border rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-border/70 flex items-center justify-between shrink-0 bg-secondary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h2
                id="notification-preferences-title"
                className="font-sans font-bold text-lg sm:text-xl font-bold text-foreground"
              >
                Notification Preferences
              </h2>
              <p className="text-xs text-muted-foreground">
                Control your delivery channels and filter alerts to stay productive without noise.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close preferences"
            className="p-1.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* ── 1. DELIVERY CHANNELS (Email, Push, In-App) ── */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-primary" />
              <span>Delivery Channels</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {/* In-App */}
              <button
                type="button"
                data-testid="pref-toggle-inapp"
                onClick={() => handleToggle("inApp")}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between text-left ${
                  preferences.inApp
                    ? "bg-primary/10 border-primary/40 shadow-xs"
                    : "bg-secondary/20 border-border hover:bg-secondary/40"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <Bell className="w-4 h-4 text-primary" />
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      preferences.inApp
                        ? "bg-primary text-primary-foreground"
                        : "border border-border"
                    }`}
                  >
                    {preferences.inApp && "✓"}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-foreground">In-App</div>
                  <div className="text-[10px] text-muted-foreground">Header & dropdown</div>
                </div>
              </button>

              {/* Email */}
              <button
                type="button"
                data-testid="pref-toggle-email"
                onClick={() => handleToggle("email")}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between text-left ${
                  preferences.email
                    ? "bg-primary/10 border-primary/40 shadow-xs"
                    : "bg-secondary/20 border-border hover:bg-secondary/40"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      preferences.email
                        ? "bg-primary text-primary-foreground"
                        : "border border-border"
                    }`}
                  >
                    {preferences.email && "✓"}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-foreground">Email</div>
                  <div className="text-[10px] text-muted-foreground">Daily digest & critical</div>
                </div>
              </button>

              {/* Push */}
              <button
                type="button"
                data-testid="pref-toggle-push"
                onClick={() => handleToggle("push")}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between text-left ${
                  preferences.push
                    ? "bg-primary/10 border-primary/40 shadow-xs"
                    : "bg-secondary/20 border-border hover:bg-secondary/40"
                }`}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <Smartphone className="w-4 h-4 text-primary" />
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      preferences.push
                        ? "bg-primary text-primary-foreground"
                        : "border border-border"
                    }`}
                  >
                    {preferences.push && "✓"}
                  </span>
                </div>
                <div>
                  <div className="font-bold text-foreground">Push Alerts</div>
                  <div className="text-[10px] text-muted-foreground">Device notifications</div>
                </div>
              </button>
            </div>
          </div>

          {/* ── 2. NOTIFICATION CATEGORY CONTROLS (Deadlines, Recommendations, etc.) ── */}
          <div className="space-y-3">
            <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              <span>Alert Categories</span>
            </div>

            <div className="space-y-2">
              {/* Deadline Reminders */}
              <div
                data-testid="pref-control-deadlines"
                className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Deadline Reminders</div>
                    <div className="text-[11px] text-muted-foreground">
                      Critical alerts 24h and 2h before applications, hackathons, or assessments close.
                    </div>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={preferences.deadlineReminders}
                    onChange={() => handleToggle("deadlineReminders")}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>

              {/* Opportunity Recommendations */}
              <div
                data-testid="pref-control-opportunities"
                className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Opportunity Recommendations</div>
                    <div className="text-[11px] text-muted-foreground">
                      Curated jobs, internships, and hackathons tailored to your skills and career goals.
                    </div>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={preferences.opportunityRecommendations}
                    onChange={() => handleToggle("opportunityRecommendations")}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>

              {/* Application Updates */}
              <div
                data-testid="pref-control-applications"
                className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Application Updates</div>
                    <div className="text-[11px] text-muted-foreground">
                      Status changes, interview invitations, review remarks, and screening results.
                    </div>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={preferences.applicationUpdates}
                    onChange={() => handleToggle("applicationUpdates")}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>

              {/* Learning Updates */}
              <div
                data-testid="pref-control-learning"
                className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary dark:text-sky-400 flex items-center justify-center shrink-0">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Learning Updates</div>
                    <div className="text-[11px] text-muted-foreground">
                      Course milestone certificates, unlocked modules, and weekly progress summaries.
                    </div>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={preferences.learningUpdates}
                    onChange={() => handleToggle("learningUpdates")}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>

              {/* Community Activity */}
              <div
                data-testid="pref-control-community"
                className="p-3.5 rounded-2xl border border-border bg-card flex items-center justify-between gap-3 shadow-2xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">Community Activity</div>
                    <div className="text-[11px] text-muted-foreground">
                      Thread replies, project feedback, and mentions in discussion boards.
                    </div>
                  </div>
                </div>

                <label className="relative inline-flex items-center cursor-pointer shrink-0">
                  <input
                    type="checkbox"
                    checked={preferences.communityActivity}
                    onChange={() => handleToggle("communityActivity")}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-secondary peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 sm:p-5 border-t border-border/70 bg-secondary/20 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="text-xs font-mono text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-foreground transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              data-testid="save-preferences-btn"
              onClick={handleSave}
              className="px-4 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary/90 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              {isSaved ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved!</span>
                </>
              ) : (
                <span>Save Preferences</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
