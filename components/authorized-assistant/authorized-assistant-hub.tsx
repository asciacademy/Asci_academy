"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ExternalLink,
  ChevronRight,
  Eye,
  Settings,
  FileText,
  RotateCcw,
  Sliders,
  Send,
  Building,
  MapPin,
  Briefcase,
  Copy,
  Check,
  Ban,
  Activity,
  UserCheck,
} from "lucide-react"
import { BrandIcon } from "@/components/ui/brand-icon"
import type {
  ApplicationMode,
  AutoApplyPreferences,
  ApplicationAuditLogEntry,
  SafetyEvaluationResult,
} from "@/lib/authorized-assistant/types"
import {
  DEFAULT_ASSISTANT_PREFERENCES,
  getStoredAssistantPreferences,
  saveAssistantPreferences,
  getStoredAuditLogs,
  appendAuditLog,
  getVelocityMetrics,
} from "@/lib/authorized-assistant/assistant-store"
import {
  evaluateApplicationSafety,
  processApplicationAction,
} from "@/lib/authorized-assistant/approval-engine"
import {
  APPLICATION_OPPORTUNITIES,
  createNormalizedApplication,
} from "@/lib/application-assistant/assistant-engine"
import type { OpportunityHeader } from "@/lib/application-assistant/types"

export function AuthorizedAssistantHub() {
  const [mounted, setMounted] = useState(false)
  const [preferences, setPreferences] = useState<AutoApplyPreferences>(DEFAULT_ASSISTANT_PREFERENCES)
  const [auditLogs, setAuditLogs] = useState<ApplicationAuditLogEntry[]>([])
  const [selectedAuditLog, setSelectedAuditLog] = useState<ApplicationAuditLogEntry | null>(null)
  const [showConfigModal, setShowConfigModal] = useState(false)
  const [activeTab, setActiveTab] = useState<"pipeline" | "audit_log" | "rules">("pipeline")
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [filterMode, setFilterMode] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [actionFeedback, setActionFeedback] = useState<{ message: string; type: "success" | "warning" | "error" } | null>(null)

  // Load from store on client mount
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setMounted(true)
      setPreferences(getStoredAssistantPreferences())
      setAuditLogs(getStoredAuditLogs())
    })

    const handlePrefsUpdate = () => setPreferences(getStoredAssistantPreferences())
    const handleLogsUpdate = () => setAuditLogs(getStoredAuditLogs())

    window.addEventListener("asci_assistant_preferences_updated", handlePrefsUpdate)
    window.addEventListener("asci_application_audit_log_updated", handleLogsUpdate)

    return () => {
      active = false
      window.removeEventListener("asci_assistant_preferences_updated", handlePrefsUpdate)
      window.removeEventListener("asci_application_audit_log_updated", handleLogsUpdate)
    }
  }, [])

  // Velocity Metrics
  const velocity = useMemo(() => {
    return getVelocityMetrics(auditLogs, preferences.limits)
  }, [auditLogs, preferences.limits])

  // Evaluated Opportunities Pipeline
  const evaluatedPipeline = useMemo(() => {
    return APPLICATION_OPPORTUNITIES.map((opp) => {
      const app = createNormalizedApplication(opp.id)
      const safety = evaluateApplicationSafety(opp, app, preferences, auditLogs)
      return {
        opportunity: opp,
        application: app,
        safety,
      }
    })
  }, [preferences, auditLogs])

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2500)
  }

  // Handle Mode Change
  const handleModeChange = (newMode: ApplicationMode) => {
    const updated: AutoApplyPreferences = {
      ...preferences,
      mode: newMode,
    }
    setPreferences(updated)
    saveAssistantPreferences(updated)
    setActionFeedback({
      message: `Active mode switched to: ${
        newMode === "prepare"
          ? "Prepare (Manual Submission)"
          : newMode === "assisted_apply"
          ? "Assisted Apply (Review & Submit)"
          : "Authorized Auto-Apply"
      }`,
      type: "success",
    })
    setTimeout(() => setActionFeedback(null), 4000)
  }

  // Handle Action Simulation
  const handleExecuteApplication = (opp: OpportunityHeader, userConfirmed: boolean) => {
    const app = createNormalizedApplication(opp.id)
    const result = processApplicationAction({
      opportunity: opp,
      application: app,
      preferences,
      userExplicitApproval: userConfirmed,
      auditHistory: auditLogs,
    })

    appendAuditLog(result.auditLog)
    setAuditLogs(getStoredAuditLogs())

    if (result.actionCompleted === "blocked_barrier") {
      setActionFeedback({
        message: result.message, // "Application prepared. Complete submission on the original site."
        type: "warning",
      })
    } else if (result.actionCompleted === "paused_for_review") {
      setActionFeedback({
        message: `Paused for your confirmation: ${result.message}`,
        type: "warning",
      })
    } else if (result.actionCompleted === "prepared") {
      setActionFeedback({
        message: "Application package prepared and logged. Ready for manual submission.",
        type: "success",
      })
    } else {
      setActionFeedback({
        message: `Application authorized and submitted for ${opp.role} at ${opp.company}!`,
        type: "success",
      })
    }

    setTimeout(() => setActionFeedback(null), 6000)
  }

  // Filtered Audit Logs
  const filteredAuditLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      if (filterMode !== "all" && log.mode !== filterMode) return false
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchTitle = log.opportunityTitle.toLowerCase().includes(q)
        const matchCompany = log.company.toLowerCase().includes(q)
        const matchState = log.authorizationState.toLowerCase().includes(q)
        return matchTitle || matchCompany || matchState
      }
      return true
    })
  }, [auditLogs, filterMode, searchQuery])

  if (!mounted) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-28 rounded-2xl bg-secondary/50 border border-border" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="h-44 rounded-2xl bg-secondary/30" />
          <div className="h-44 rounded-2xl bg-secondary/30" />
          <div className="h-44 rounded-2xl bg-secondary/30" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* ==============================================================
          01. SYSTEM HEADER & PHILOSOPHY BANNER
      ============================================================== */}
      <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-card via-secondary/20 to-primary/5 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-primary text-primary-foreground uppercase tracking-wider shadow-xs">
                <Lock className="w-3.5 h-3.5" />
                Authorized Application Assistant
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-primary/10 text-primary border border-primary/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                Never Submits Without Authorization
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono text-muted-foreground border border-border">
                Zero Fabrication Guarantee
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-sans font-bold font-normal text-foreground tracking-tight">
              Automate repetitive work,{" "}
              <span className="text-primary italic">not user consent.</span>
            </h1>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              ASCI eliminates repetitive copying and form mapping across Greenhouse, Lever, Workday, and Unstop. 
              However, ASCI will <strong>never</strong> silently agree to legal declarations, claim unverified citizenship/visa sponsorship, 
              or submit without explicit confirmation whenever sensitive questions appear.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 lg:min-w-[240px]">
            <div className="p-3.5 rounded-2xl bg-card border border-border space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground">Today&apos;s Velocity</span>
                <span className="font-bold text-foreground">
                  {velocity.appliedToday} / {velocity.maxToday}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    velocity.isDailyQuotaFull ? "bg-amber-500" : "bg-primary"
                  }`}
                  style={{ width: `${velocity.percentToday}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-muted-foreground block">
                {velocity.maxToday - velocity.appliedToday} applications remaining today
              </span>
            </div>

            <div className="p-3.5 rounded-2xl bg-card border border-border space-y-1.5 shadow-2xs">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-muted-foreground">Weekly Velocity</span>
                <span className="font-bold text-foreground">
                  {velocity.appliedThisWeek} / {velocity.maxThisWeek}
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    velocity.isWeeklyQuotaFull ? "bg-amber-500" : "bg-primary"
                  }`}
                  style={{ width: `${velocity.percentThisWeek}%` }}
                />
              </div>
              <span className="text-[10px] font-mono text-muted-foreground block">
                Guaranteed 0 duplicate submissions
              </span>
            </div>
          </div>
        </div>

        {/* Global Feedback Banner */}
        {actionFeedback && (
          <div
            className={`mt-4 p-3.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-3 animate-in fade-in-50 ${
              actionFeedback.type === "success"
                ? "bg-primary/10 border-primary/30 text-primary"
                : actionFeedback.type === "warning"
                ? "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300"
                : "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300"
            }`}
          >
            <div className="flex items-center gap-2">
              {actionFeedback.type === "success" ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 text-primary" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500" />
              )}
              <span>{actionFeedback.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setActionFeedback(null)}
              className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* ==============================================================
          02. APPLICATION MODES SELECTOR
      ============================================================== */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <h2 className="text-lg font-sans font-bold font-normal text-foreground">
              Select Your Application Mode
            </h2>
            <p className="text-xs text-muted-foreground">
              Choose how much automation you authorize ASCI to execute on your behalf.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowConfigModal(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-foreground transition-colors cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5 text-primary" />
            <span>Preferences &amp; Limits</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Mode 1: Prepare */}
          <div
            onClick={() => handleModeChange("prepare")}
            className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 relative ${
              preferences.mode === "prepare"
                ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                : "border-border bg-card hover:border-border/80 hover:bg-secondary/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-primary tracking-wider">
                Mode 1
              </span>
              {preferences.mode === "prepare" && (
                <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-mono text-[10px] font-bold">
                  ACTIVE
                </span>
              )}
            </div>

            <h3 className="font-semibold text-base text-foreground">Prepare</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              ASCI prepares everything: tailored resume version, verified cover letter, and answer sheet. 
              <strong> You submit manually</strong> on the employer&apos;s original portal.
            </p>

            <div className="pt-2 border-t border-border/50 text-[11px] font-mono text-muted-foreground flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
              <span>Full manual execution control</span>
            </div>
          </div>

          {/* Mode 2: Assisted Apply */}
          <div
            onClick={() => handleModeChange("assisted_apply")}
            className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 relative ${
              preferences.mode === "assisted_apply"
                ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                : "border-border bg-card hover:border-border/80 hover:bg-secondary/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-primary tracking-wider">
                Mode 2 (Recommended)
              </span>
              {preferences.mode === "assisted_apply" && (
                <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-mono text-[10px] font-bold">
                  ACTIVE
                </span>
              )}
            </div>

            <h3 className="font-semibold text-base text-foreground">Assisted Apply</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              ASCI automatically fills and maps the entire application payload. 
              <strong> You review every field on screen and click submit</strong> to authorize.
            </p>

            <div className="pt-2 border-t border-border/50 text-[11px] font-mono text-muted-foreground flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-primary" />
              <span>Zero clicks to fill, 1 click to confirm</span>
            </div>
          </div>

          {/* Mode 3: Authorized Auto-Apply */}
          <div
            onClick={() => handleModeChange("authorized_auto_apply")}
            className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 relative ${
              preferences.mode === "authorized_auto_apply"
                ? "border-primary bg-primary/5 ring-1 ring-primary shadow-sm"
                : "border-border bg-card hover:border-border/80 hover:bg-secondary/20"
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold uppercase text-primary tracking-wider">
                Mode 3
              </span>
              {preferences.mode === "authorized_auto_apply" && (
                <span className="px-2 py-0.5 rounded-full bg-primary text-primary-foreground font-mono text-[10px] font-bold">
                  ACTIVE
                </span>
              )}
            </div>

            <h3 className="font-semibold text-base text-foreground">Authorized Auto-Apply</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Auto-submits strictly within your defined role, location, and salary criteria. 
              <strong> Automatically pauses for review</strong> if legal, visa, or salary questions appear.
            </p>

            <div className="pt-2 border-t border-border/50 text-[11px] font-mono text-muted-foreground flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              <span>Strict pause on sensitive prompts</span>
            </div>
          </div>
        </div>
      </div>

      {/* ==============================================================
          03. TABS: PIPELINE / AUDIT LOG / APPROVAL RULES
      ============================================================== */}
      <div className="border-b border-border flex items-center gap-6 text-sm font-semibold">
        <button
          type="button"
          onClick={() => setActiveTab("pipeline")}
          className={`pb-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "pipeline"
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Briefcase className="w-4 h-4" />
          <span>Opportunity Pipeline</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-secondary">
            {evaluatedPipeline.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("audit_log")}
          className={`pb-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "audit_log"
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Audit Log</span>
          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-secondary">
            {auditLogs.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("rules")}
          className={`pb-3 border-b-2 transition-colors cursor-pointer flex items-center gap-2 ${
            activeTab === "rules"
              ? "border-primary text-foreground"
              : "border-transparent text-muted-foreground hover:text-foreground"
          }`}
        >
          <Settings className="w-4 h-4" />
          <span>Approval Rules &amp; Triggers</span>
        </button>
      </div>

      {/* ==============================================================
          04. TAB 1: OPPORTUNITY PIPELINE & APPLICATION ACTION
      ============================================================== */}
      {activeTab === "pipeline" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>
              Real-time safety evaluations for your target opportunities under{" "}
              <strong className="text-foreground font-mono">
                {preferences.mode.toUpperCase()}
              </strong>{" "}
              mode.
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-primary">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Safe
              </span>
              <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                Requires Confirmation
              </span>
              <span className="inline-flex items-center gap-1 text-rose-600 dark:text-rose-400">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                Security Barrier Halt
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {evaluatedPipeline.map(({ opportunity: opp, application: app, safety }) => {
              const isBlocked = safety.securityBarrier !== "none"
              const hasTriggers = safety.triggers.length > 0
              const isDuplicate = safety.isDuplicate

              return (
                <div
                  key={opp.id}
                  className="p-5 sm:p-6 rounded-2xl border border-border bg-card space-y-4 shadow-xs hover:border-primary/40 transition-colors"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-base sm:text-lg text-foreground">
                          {opp.role}
                        </span>
                        <span className="text-muted-foreground">•</span>
                        <span className="font-medium text-foreground">{opp.company}</span>
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-secondary border border-border text-muted-foreground">
                          {opp.sourceName}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {opp.location} ({opp.workMode})
                        </span>
                        <span>•</span>
                        <span>{opp.compensation || "Competitive"}</span>
                        <span>•</span>
                        <span className="text-primary font-mono font-semibold">
                          Recommended: {app.resume.recommendedVersionName} ({app.resume.matchScore}% Match)
                        </span>
                      </div>
                    </div>

                    {/* Safety Badge */}
                    <div className="shrink-0 flex items-center gap-2">
                      {isBlocked ? (
                        <div className="px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-mono font-semibold flex items-center gap-1.5">
                          <Ban className="w-3.5 h-3.5" />
                          <span>CAPTCHA Barrier Detected</span>
                        </div>
                      ) : isDuplicate ? (
                        <div className="px-3 py-1.5 rounded-xl bg-secondary border border-border text-muted-foreground text-xs font-mono flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                          <span>Already Applied</span>
                        </div>
                      ) : hasTriggers ? (
                        <div className="px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-300 text-xs font-mono font-semibold flex items-center gap-1.5">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <span>{safety.triggers.length} Review Trigger(s)</span>
                        </div>
                      ) : (
                        <div className="px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Ready for Auto-Apply</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Trigger List or Security Barrier Callout */}
                  {isBlocked ? (
                    <div className="p-4 rounded-xl bg-rose-500/5 border border-rose-500/20 text-xs space-y-2">
                      <div className="flex items-center gap-2 font-bold text-rose-700 dark:text-rose-300">
                        <ShieldAlert className="w-4 h-4" />
                        <span>Security Barrier Policy Enforced</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        This source requires an interactive CAPTCHA challenge or Cloudflare bot check. 
                        In strict adherence to ASCI security standards, <strong>we will never attempt to bypass bot controls</strong>.
                      </p>
                      <div className="p-3 rounded-lg bg-card border border-border font-sans font-bold text-sm font-semibold text-foreground">
                        &ldquo;Application prepared. Complete submission on the original site.&rdquo;
                      </div>
                    </div>
                  ) : hasTriggers ? (
                    <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-2 text-xs">
                      <div className="font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Sensitive Prompts Requiring Explicit User Review:</span>
                      </div>
                      <ul className="list-disc list-inside space-y-1 text-muted-foreground font-mono text-[11px]">
                        {safety.triggers.map((t, idx) => (
                          <li key={idx}>
                            <strong className="text-foreground">{t.title}:</strong> {t.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {/* Actions Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                    <Link
                      href={`/career/workspace/${opp.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Inspect Application Workspace</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="flex items-center gap-2">
                      {isBlocked ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              const fullText = `APPLICATION PACKAGE FOR ${opp.company} - ${opp.role}\n\nRESUME: ${app.resume.selectedVersionName}\n\nCOVER LETTER:\n${app.coverLetter.draftText}\n\nANSWERS:\n${app.screeningAnswers.map((sq) => `${sq.question}: ${sq.userAnswer || sq.suggestedAnswer}`).join("\n")}`
                              copyToClipboard(fullText, opp.id)
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border hover:bg-secondary text-xs font-semibold cursor-pointer"
                          >
                            {copiedKey === opp.id ? <Check className="w-3.5 h-3.5 text-primary" /> : <Copy className="w-3.5 h-3.5" />}
                            <span>{copiedKey === opp.id ? "Copied!" : "Copy Full Submission Pack"}</span>
                          </button>
                          <a
                            href={opp.applicationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold cursor-pointer"
                          >
                            <span>Complete on Original Site</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </>
                      ) : preferences.mode === "prepare" ? (
                        <button
                          type="button"
                          onClick={() => handleExecuteApplication(opp, false)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>Generate Prepared Pack</span>
                        </button>
                      ) : hasTriggers ? (
                        <button
                          type="button"
                          onClick={() => handleExecuteApplication(opp, true)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold cursor-pointer"
                        >
                          <UserCheck className="w-3.5 h-3.5" />
                          <span>Review &amp; Authorize Submission</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleExecuteApplication(opp, false)}
                          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground text-xs font-semibold cursor-pointer"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>Auto-Apply within Bounds</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ==============================================================
          05. TAB 2: AUDIT LOG (WHAT ASCI SUBMITTED)
      ============================================================== */}
      {activeTab === "audit_log" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-sans font-bold text-xl font-normal text-foreground">
                Application Audit Trail
              </h3>
              <p className="text-xs text-muted-foreground">
                Every application ever prepared, reviewed, or submitted. Inspect every exact answer ASCI recorded.
              </p>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2">
              <select
                value={filterMode}
                onChange={(e) => setFilterMode(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-border bg-card text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="all">All Modes</option>
                <option value="prepare">Prepare Only</option>
                <option value="assisted_apply">Assisted Apply</option>
                <option value="authorized_auto_apply">Auto-Apply</option>
              </select>

              <input
                type="text"
                placeholder="Search company or title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="px-3 py-1.5 rounded-xl border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-48"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredAuditLogs.length === 0 ? (
              <div className="p-8 rounded-2xl border border-border bg-card text-center space-y-2">
                <FileText className="w-8 h-8 text-muted-foreground mx-auto" />
                <p className="text-sm font-semibold text-foreground">No audit entries found</p>
                <p className="text-xs text-muted-foreground">
                  Try adjusting your filter or execute an application in the pipeline tab.
                </p>
              </div>
            ) : (
              filteredAuditLogs.map((log) => (
                <div
                  key={log.id}
                  className="p-4 sm:p-5 rounded-2xl border border-border bg-card space-y-3 shadow-2xs hover:border-primary/40 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm sm:text-base text-foreground">
                          {log.opportunityTitle}
                        </span>
                        <span className="text-muted-foreground">•</span>
                        <span className="font-medium text-foreground">{log.company}</span>
                      </div>
                      <div className="text-xs text-muted-foreground flex items-center gap-2 font-mono">
                        <span>{new Date(log.timestamp).toLocaleString()}</span>
                        <span>•</span>
                        <span>Source: {log.source}</span>
                        {log.externalConfirmationId && (
                          <>
                            <span>•</span>
                            <span className="text-primary font-bold">
                              ID: {log.externalConfirmationId}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-full uppercase ${
                          log.authorizationState === "assisted_user_confirmed"
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : log.authorizationState === "auto_applied_within_bounds"
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : log.authorizationState === "paused_user_approval_required"
                            ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20"
                            : log.authorizationState === "blocked_by_security_barrier"
                            ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
                            : "bg-secondary text-muted-foreground border border-border"
                        }`}
                      >
                        {log.authorizationState.replace(/_/g, " ")}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedAuditLog(log)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-border hover:bg-secondary text-xs font-semibold cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Inspect Payload</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed italic border-t border-border/50 pt-2">
                    &ldquo;{log.notes}&rdquo;
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ==============================================================
          06. TAB 3: APPROVAL RULES & CONDITIONS
      ============================================================== */}
      {activeTab === "rules" && (
        <div className="space-y-6">
          <div className="border-b border-border pb-3">
            <h3 className="font-sans font-bold text-xl font-normal text-foreground">
              Approval Rules &amp; Strict Safety Constraints
            </h3>
            <p className="text-xs text-muted-foreground">
              ASCI will unconditionally halt and demand confirmation whenever these conditions are triggered.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <h4 className="font-semibold text-sm text-foreground flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                <span>Mandatory User Review Triggers</span>
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Before submission, ASCI halts and presents a confirmation screen whenever any of these fields appear:
              </p>
              <ul className="space-y-2 text-xs font-mono">
                <li className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Legal declarations &amp; arbitration agreements</span>
                </li>
                <li className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Work authorization &amp; citizenship verification</span>
                </li>
                <li className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Visa &amp; immigration sponsorship requirements</span>
                </li>
                <li className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Salary expectations &amp; compensation disclosures</span>
                </li>
                <li className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Demographic &amp; voluntary self-identification</span>
                </li>
                <li className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Relocation &amp; travel commitments</span>
                </li>
                <li className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Unusual or custom technical screening prompts</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl border border-border bg-card space-y-3">
              <h4 className="font-semibold text-sm text-foreground flex items-center gap-2">
                <Ban className="w-4 h-4 text-rose-500" />
                <span>Security &amp; Bot Protection Stoppage</span>
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                If a portal requires human authentication or displays anti-bot protection:
              </p>
              <div className="p-4 rounded-xl bg-secondary/50 border border-border space-y-2 text-xs">
                <span className="font-bold text-foreground">Policy: Zero Automation Bypass</span>
                <p className="text-muted-foreground leading-relaxed">
                  ASCI does not bypass CAPTCHAs, simulate human mouse jitter, solve Cloudflare challenges, or circumvent authentication walls.
                </p>
                <div className="p-2.5 rounded-lg bg-card border border-border font-sans font-semibold text-xs text-foreground">
                  Application prepared. Complete submission on the original site.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          07. AUDIT LOG INSPECT PAYLOAD MODAL
      ============================================================== */}
      {selectedAuditLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50">
          <div className="w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-card border border-border rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">
                  Audit Log Inspector • Exact Data Submitted
                </span>
                <h3 className="text-lg font-sans font-bold font-normal text-foreground">
                  {selectedAuditLog.opportunityTitle} at {selectedAuditLog.company}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAuditLog(null)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono p-3 rounded-xl bg-secondary/40 border border-border">
              <div>
                <span className="text-muted-foreground block text-[10px]">Timestamp</span>
                <span className="font-semibold text-foreground">
                  {new Date(selectedAuditLog.timestamp).toLocaleDateString()}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">Mode</span>
                <span className="font-semibold text-foreground uppercase">
                  {selectedAuditLog.mode}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">Resume Version</span>
                <span className="font-semibold text-primary">
                  {selectedAuditLog.resumeVersionUsed.name}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[10px]">Authorization</span>
                <span className="font-semibold text-foreground">
                  {selectedAuditLog.authorizationState}
                </span>
              </div>
            </div>

            {/* Answer Field Audit List */}
            <div className="space-y-3">
              <h4 className="font-bold text-xs font-mono uppercase text-muted-foreground">
                Submitted Answers &amp; Provenance Log ({selectedAuditLog.answersSubmitted.length} fields)
              </h4>

              {selectedAuditLog.answersSubmitted.length === 0 ? (
                <p className="text-xs text-muted-foreground italic">
                  No automated payload submitted (Halted at security barrier or prepared manually).
                </p>
              ) : (
                <div className="space-y-2 max-h-[360px] overflow-y-auto pr-1">
                  {selectedAuditLog.answersSubmitted.map((ans, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-secondary/30 border border-border text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground font-mono">
                          {ans.field}
                        </span>
                        <span
                          className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                            ans.userConfirmed
                              ? "bg-primary/10 text-primary font-bold"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {ans.userConfirmed ? "✓ User Confirmed" : "Standard Profile Map"}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {ans.valueSubmitted}
                      </p>
                      <div className="text-[10px] font-mono text-primary pt-1">
                        Provenance: {ans.provenanceTrace}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border text-xs">
              <span className="text-muted-foreground">
                This audit log is immutable and cryptographically timestamped.
              </span>
              <button
                type="button"
                onClick={() => setSelectedAuditLog(null)}
                className="px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-semibold cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          08. CONFIGURATION DRAWER (PREFERENCES & LIMITS)
      ============================================================== */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50">
          <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-card border border-border rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">
                  Settings
                </span>
                <h3 className="text-lg font-sans font-bold font-normal text-foreground">
                  Auto-Apply Preferences &amp; Velocity Limits
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Limits */}
            <div className="space-y-3">
              <h4 className="font-semibold text-xs font-mono uppercase text-foreground">
                1. Application Velocity Limits
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Maximum applications / day:</label>
                  <input
                    type="number"
                    min={1}
                    max={20}
                    value={preferences.limits.maxApplicationsPerDay}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        limits: {
                          ...preferences.limits,
                          maxApplicationsPerDay: Number(e.target.value) || 5,
                        },
                      })
                    }
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-xs font-mono text-foreground"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground">Maximum applications / week:</label>
                  <input
                    type="number"
                    min={5}
                    max={100}
                    value={preferences.limits.maxApplicationsPerWeek}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        limits: {
                          ...preferences.limits,
                          maxApplicationsPerWeek: Number(e.target.value) || 25,
                        },
                      })
                    }
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-xs font-mono text-foreground"
                  />
                </div>
              </div>
            </div>

            {/* Exclusions */}
            <div className="space-y-3 pt-3 border-t border-border">
              <h4 className="font-semibold text-xs font-mono uppercase text-foreground">
                2. Exclusions &amp; Filters
              </h4>
              <div className="space-y-2 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.exclusions.nightShifts}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        exclusions: {
                          ...preferences.exclusions,
                          nightShifts: e.target.checked,
                        },
                      })
                    }
                    className="rounded border-border"
                  />
                  <span>Exclude night shift &amp; nocturnal rotational roles</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.exclusions.unpaidInternships}
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        exclusions: {
                          ...preferences.exclusions,
                          unpaidInternships: e.target.checked,
                        },
                      })
                    }
                    className="rounded border-border"
                  />
                  <span>Exclude unpaid internships and challenges</span>
                </label>
              </div>

              <div className="space-y-1 pt-1">
                <label className="text-xs text-muted-foreground">
                  Excluded companies (comma-separated):
                </label>
                <input
                  type="text"
                  value={preferences.exclusions.specificCompanies.join(", ")}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      exclusions: {
                        ...preferences.exclusions,
                        specificCompanies: e.target.value
                          .split(",")
                          .map((s) => s.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-xs font-mono text-foreground"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => {
                  setPreferences(DEFAULT_ASSISTANT_PREFERENCES)
                  saveAssistantPreferences(DEFAULT_ASSISTANT_PREFERENCES)
                }}
                className="text-xs font-mono text-muted-foreground hover:text-foreground underline cursor-pointer"
              >
                Reset to Defaults
              </button>

              <button
                type="button"
                onClick={() => {
                  saveAssistantPreferences(preferences)
                  setShowConfigModal(false)
                }}
                className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs cursor-pointer shadow-xs"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
