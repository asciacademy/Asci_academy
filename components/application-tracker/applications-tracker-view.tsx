"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  Briefcase,
  Building,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Filter,
  Plus,
  RefreshCw,
  Search,
  ExternalLink,
  ChevronDown,
  ChevronRight,
  FileText,
  MessageSquare,
  Award,
  TrendingUp,
  ShieldCheck,
  ShieldAlert,
  Sparkles,
  UserCheck,
  Eye,
  Trash2,
  Edit3,
  CalendarDays,
  BellRing,
  HelpCircle,
  LayoutGrid,
  LayoutList,
} from "lucide-react"
import type {
  ApplicationRecord,
  ApplicationTrackingStatus,
  ApplicationTimelineEvent,
  NewApplicationInput,
} from "@/lib/application-tracker/types"
import { ALL_APPLICATION_STATUSES } from "@/lib/application-tracker/types"
import {
  getStoredApplications,
  saveApplications,
  addApplicationRecord,
  updateApplicationStatus,
  updateApplicationNotesAndAction,
  addTimelineEvent,
  deleteApplicationRecord,
  calculateTrackerMetrics,
} from "@/lib/application-tracker/tracker-store"
import { syncApplicationStatus, canSyncSource } from "@/lib/application-tracker/sync-engine"
import { APPLICATION_OPPORTUNITIES } from "@/lib/application-assistant/assistant-engine"

export function ApplicationsTrackerView() {
  const [mounted, setMounted] = useState(false)
  const [applications, setApplications] = useState<ApplicationRecord[]>([])
  const [activeFilterTab, setActiveFilterTab] = useState<"all" | "active" | "followups" | "interviews" | "offers" | "archived">("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedApplication, setSelectedApplication] = useState<ApplicationRecord | null>(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [viewMode, setViewMode] = useState<"list" | "board">("list")
  const [syncFeedback, setSyncFeedback] = useState<{ id: string; message: string; success: boolean } | null>(null)

  // New Event Form State (inside timeline modal)
  const [newEventTitle, setNewEventTitle] = useState("")
  const [newEventDesc, setNewEventDesc] = useState("")
  const [newEventDate, setNewEventDate] = useState("")

  // Inline Note Edit State
  const [editingNotes, setEditingNotes] = useState(false)
  const [tempNotes, setTempNotes] = useState("")
  const [tempNextAction, setTempNextAction] = useState("")
  const [tempNextActionDate, setTempNextActionDate] = useState("")

  // New Application Form State
  const [newAppCompany, setNewAppCompany] = useState("")
  const [newAppRole, setNewAppRole] = useState("")
  const [newAppSource, setNewAppSource] = useState("Direct")
  const [newAppLocation, setNewAppLocation] = useState("Remote / India")
  const [newAppStatus, setNewAppStatus] = useState<ApplicationTrackingStatus>("Submitted")
  const [newAppNextAction, setNewAppNextAction] = useState("Await recruiter screening update")
  const [newAppNextDate, setNewAppNextDate] = useState("")

  // Load from store on client mount
  useEffect(() => {
    let active = true
    queueMicrotask(() => {
      if (!active) return
      setMounted(true)
      setApplications(getStoredApplications())
    })

    const handleUpdate = () => {
      setApplications(getStoredApplications())
    }
    window.addEventListener("asci_applications_tracker_updated", handleUpdate)
    return () => {
      active = false
      window.removeEventListener("asci_applications_tracker_updated", handleUpdate)
    }
  }, [])

  // Calculate Actionable Metrics
  const metrics = useMemo(() => {
    return calculateTrackerMetrics(applications)
  }, [applications])

  // Filtered Applications List
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      // Tab filter
      if (activeFilterTab === "active") {
        if (["Saved", "Withdrawn", "Closed", "Rejected"].includes(app.status)) return false
      } else if (activeFilterTab === "followups") {
        const isFollowUp = metrics.actionItems.some((item) => item.applicationId === app.id)
        if (!isFollowUp) return false
      } else if (activeFilterTab === "interviews") {
        if (app.status !== "Interview") return false
      } else if (activeFilterTab === "offers") {
        if (app.status !== "Offer") return false
      } else if (activeFilterTab === "archived") {
        if (!["Rejected", "Withdrawn", "Closed"].includes(app.status)) return false
      }

      // Explicit Status Dropdown filter
      if (statusFilter !== "all" && app.status !== statusFilter) return false

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchComp = app.company.toLowerCase().includes(q)
        const matchRole = app.role.toLowerCase().includes(q)
        const matchNotes = app.notes.toLowerCase().includes(q)
        const matchAction = app.next_action.toLowerCase().includes(q)
        return matchComp || matchRole || matchNotes || matchAction
      }

      return true
    })
  }, [applications, activeFilterTab, statusFilter, searchQuery, metrics.actionItems])

  // Status Change Handler
  const handleStatusChange = (appId: string, newStatus: ApplicationTrackingStatus) => {
    const updated = updateApplicationStatus(appId, newStatus)
    if (updated && selectedApplication?.id === appId) {
      setSelectedApplication(updated)
    }
  }

  // Source Sync Handler
  const handleSyncSource = (app: ApplicationRecord) => {
    const result = syncApplicationStatus(app)
    setSyncFeedback({
      id: app.id,
      message: result.message,
      success: result.success,
    })

    if (result.updated && result.timelineEvent && result.newStatus) {
      const current = getStoredApplications()
      const idx = current.findIndex((a) => a.id === app.id)
      if (idx !== -1) {
        current[idx] = {
          ...current[idx],
          status: result.newStatus,
          timeline: [result.timelineEvent, ...current[idx].timeline],
          updated_at: result.syncedAt,
        }
        saveApplications([...current])
        if (selectedApplication?.id === app.id) {
          setSelectedApplication(current[idx])
        }
      }
    }

    setTimeout(() => setSyncFeedback(null), 7000)
  }

  // Add Manual Timeline Event
  const handleAddTimelineEvent = () => {
    if (!selectedApplication || !newEventTitle.trim()) return
    const updated = addTimelineEvent(selectedApplication.id, newEventTitle.trim(), newEventDesc.trim(), newEventDate || undefined)
    if (updated) {
      setSelectedApplication(updated)
      setNewEventTitle("")
      setNewEventDesc("")
      setNewEventDate("")
    }
  }

  // Save Notes and Next Action
  const handleSaveNotesAndAction = () => {
    if (!selectedApplication) return
    const updated = updateApplicationNotesAndAction(
      selectedApplication.id,
      tempNotes,
      tempNextAction,
      tempNextActionDate || null
    )
    if (updated) {
      setSelectedApplication(updated)
      setEditingNotes(false)
    }
  }

  // Submit New Application Modal
  const handleCreateNewApplication = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newAppCompany.trim() || !newAppRole.trim()) return

    const created = addApplicationRecord({
      company: newAppCompany.trim(),
      role: newAppRole.trim(),
      source: newAppSource.trim(),
      location: newAppLocation.trim(),
      status: newAppStatus,
      next_action: newAppNextAction.trim(),
      next_action_date: newAppNextDate || undefined,
    })

    setShowAddModal(false)
    setNewAppCompany("")
    setNewAppRole("")
    setSelectedApplication(created)
  }

  const handleClearAllApplications = () => {
    if (!window.confirm("Delete all tracked applications stored in this browser? This cannot be undone.")) return
    setApplications([])
    setSelectedApplication(null)
    saveApplications([])
  }

  // Open Timeline Inspector
  const handleOpenTimeline = (app: ApplicationRecord) => {
    setSelectedApplication(app)
    setTempNotes(app.notes)
    setTempNextAction(app.next_action)
    setTempNextActionDate(app.next_action_date || "")
    setEditingNotes(false)
  }

  if (!mounted) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 rounded-3xl bg-secondary/50 border border-border" />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-24 rounded-2xl bg-secondary/30" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* ==============================================================
          01. HEADER & ACTIONABLE INTELLIGENCE BANNER
      ============================================================== */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                Career Intelligence
              </span>
              <span className="text-muted-foreground text-xs">•</span>
              <span className="text-xs font-mono text-muted-foreground">
                Lifecycle &amp; Pipeline Management
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-sans font-bold font-normal text-foreground tracking-tight">
              Application Tracker
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Monitor active interview cycles, schedule follow-ups, and review complete application timelines.
            </p>
          </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              href="/career/workspace"
              className="inline-flex min-h-10 items-center gap-1.5 px-3.5 py-2 rounded-[var(--ds-radius-md)] border border-border hover:bg-secondary text-foreground text-xs font-semibold transition-colors cursor-pointer"
            >
              <Briefcase className="w-3.5 h-3.5 text-primary" />
              <span>Workspace</span>
            </Link>

            <Link
              href="/career/auto-apply"
              className="inline-flex min-h-10 items-center gap-1.5 px-3.5 py-2 rounded-[var(--ds-radius-md)] border border-border hover:bg-secondary text-foreground text-xs font-semibold transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-primary" />
              <span>Approval Rules</span>
            </Link>

            {applications.length > 0 && (
              <button
                type="button"
                onClick={handleClearAllApplications}
                className="inline-flex min-h-10 items-center gap-1.5 px-3 py-2 rounded-[var(--ds-radius-md)] border border-[var(--ds-danger)]/40 bg-[var(--ds-danger-soft)] text-[var(--ds-danger)] text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete data</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover text-xs font-semibold transition-all shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Application</span>
            </button>
          </div>
        </div>

        {/* Actionable Follow-up Callout: Focus on useful actions, avoid vanity analytics */}
        {metrics.pendingActionCount > 0 && (
          <div className="p-4 sm:p-5 rounded-2xl border border-amber-500/30 bg-amber-500/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-start sm:items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <BellRing className="w-5 h-5" />
              </div>
              <div className="space-y-0.5">
                <h3 className="font-semibold text-sm text-foreground">
                  {metrics.pendingActionCount} application{metrics.pendingActionCount > 1 ? "s" : ""} need follow-up this week.
                </h3>
                <p className="text-xs text-muted-foreground">
                  {metrics.actionItems.map((item) => `${item.company} (${item.action})`).slice(0, 2).join(" • ")}
                  {metrics.actionItems.length > 2 ? ` and ${metrics.actionItems.length - 2} more.` : ""}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveFilterTab("followups")}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shrink-0 cursor-pointer shadow-xs"
            >
              <span>View Follow-ups ({metrics.pendingActionCount})</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* ==============================================================
          02. ACTIONABLE DASHBOARD METRICS (NO VANITY STATS)
      ============================================================== */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
        <div className="p-4 rounded-2xl border border-border bg-card space-y-1 shadow-2xs">
          <span className="text-[11px] font-mono text-muted-foreground uppercase block">
            Applications
          </span>
          <div className="text-2xl font-sans font-bold text-foreground">
            {metrics.totalApplications}
          </div>
          <span className="text-[10px] font-mono text-muted-foreground block">
            Active in Pipeline
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card space-y-1 shadow-2xs">
          <span className="text-[11px] font-mono text-muted-foreground uppercase block">
            Interviews
          </span>
          <div className="text-2xl font-sans font-bold text-primary">
            {metrics.interviewsCount}
          </div>
          <span className="text-[10px] font-mono text-primary block font-semibold">
            Technical &amp; Panel
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card space-y-1 shadow-2xs">
          <span className="text-[11px] font-mono text-muted-foreground uppercase block">
            Assessments
          </span>
          <div className="text-2xl font-sans font-bold text-amber-600 dark:text-amber-400">
            {metrics.assessmentsCount}
          </div>
          <span className="text-[10px] font-mono text-muted-foreground block">
            Coding Challenges
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card space-y-1 shadow-2xs">
          <span className="text-[11px] font-mono text-muted-foreground uppercase block">
            Offers
          </span>
          <div className="text-2xl font-sans font-bold text-primary">
            {metrics.offersCount}
          </div>
          <span className="text-[10px] font-mono text-primary block font-semibold">
            Written Offers
          </span>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card space-y-1 shadow-2xs col-span-2 sm:col-span-1">
          <span className="text-[11px] font-mono text-muted-foreground uppercase block">
            Response Rate
          </span>
          <div className="text-2xl font-sans font-bold text-foreground">
            {metrics.responseRatePercent}%
          </div>
          <span className="text-[10px] font-mono text-muted-foreground block">
            Definitive Feedback
          </span>
        </div>
      </div>

      {/* ==============================================================
          03. FILTER BAR & APPLICATION PIPELINE LIST
      ============================================================== */}
      <div className="space-y-4">
        {/* Filter Tabs & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-border pb-3">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0 scrollbar-none text-xs font-semibold">
            {[
              { id: "all", label: "All", count: applications.length },
              { id: "active", label: "Active Pipeline", count: applications.filter((a) => !["Saved", "Withdrawn", "Closed", "Rejected"].includes(a.status)).length },
              { id: "followups", label: "Follow-ups Due", count: metrics.pendingActionCount, badgeClass: "bg-amber-500/20 text-amber-700 dark:text-amber-300" },
              { id: "interviews", label: "Interviews", count: metrics.interviewsCount },
              { id: "offers", label: "Offers", count: metrics.offersCount },
              { id: "archived", label: "Archived", count: applications.filter((a) => ["Rejected", "Withdrawn", "Closed"].includes(a.status)).length },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilterTab(tab.id as any)}
                className={`px-3 py-1.5 rounded-xl transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeFilterTab === tab.id
                    ? "bg-foreground text-background font-bold shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${tab.badgeClass || "bg-secondary text-muted-foreground"}`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Status Dropdown */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-1.5 rounded-xl border border-border bg-card text-xs text-foreground font-mono focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All States (11)</option>
              {ALL_APPLICATION_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            {/* View Mode Toggle */}
            <div className="flex items-center rounded-xl border border-border bg-card p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("list")}
                title="List View"
                className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                  viewMode === "list"
                    ? "bg-foreground text-background font-bold shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("board")}
                title="Pipeline Board View"
                className={`p-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                  viewMode === "board"
                    ? "bg-foreground text-background font-bold shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search role, company..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl border border-border bg-card text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary w-44 sm:w-52"
              />
              <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Global Sync Feedback Toast */}
        {syncFeedback && (
          <div
            className={`p-3 rounded-xl border text-xs font-mono flex items-center justify-between gap-2 animate-in fade-in-50 ${
              syncFeedback.success
                ? "bg-primary/10 border-primary/25 text-primary"
                : "bg-secondary border-border text-muted-foreground"
            }`}
          >
            <span>{syncFeedback.message}</span>
            <button
              type="button"
              onClick={() => setSyncFeedback(null)}
              className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* Kanban Board View */}
        {viewMode === "board" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5 overflow-x-auto pb-4">
            {[
              {
                title: "Preparation",
                sub: "Saved / Ready",
                statuses: ["Saved", "Preparing", "Ready"] as ApplicationTrackingStatus[],
                accent: "border-slate-500/25 bg-slate-500/5",
              },
              {
                title: "Applied / Review",
                sub: "Submitted",
                statuses: ["Submitted", "Under Review"] as ApplicationTrackingStatus[],
                accent: "border-sky-500/25 bg-sky-500/5",
              },
              {
                title: "Assessments",
                sub: "Take-homes",
                statuses: ["Assessment"] as ApplicationTrackingStatus[],
                accent: "border-amber-500/25 bg-amber-500/5",
              },
              {
                title: "Interviews",
                sub: "Technical & Panel",
                statuses: ["Interview"] as ApplicationTrackingStatus[],
                accent: "border-primary/25 bg-primary/5",
              },
              {
                title: "Offers",
                sub: "Written CTC",
                statuses: ["Offer"] as ApplicationTrackingStatus[],
                accent: "border-primary/25 bg-primary/5",
              },
              {
                title: "Archived",
                sub: "Closed / Rejected",
                statuses: ["Rejected", "Withdrawn", "Closed"] as ApplicationTrackingStatus[],
                accent: "border-border bg-secondary/30",
              },
            ].map((col) => {
              const colApps = filteredApplications.filter((a) => col.statuses.includes(a.status))

              return (
                <div
                  key={col.title}
                  className={`rounded-2xl border ${col.accent} p-3.5 space-y-3 flex flex-col min-w-[210px]`}
                >
                  <div className="flex items-center justify-between pb-2 border-b border-border/60">
                    <div>
                      <h4 className="font-semibold text-xs text-foreground">{col.title}</h4>
                      <span className="text-[10px] font-mono text-muted-foreground">{col.sub}</span>
                    </div>
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-secondary border border-border text-foreground">
                      {colApps.length}
                    </span>
                  </div>

                  <div className="space-y-2.5 flex-1">
                    {colApps.length === 0 ? (
                      <div className="p-4 rounded-xl border border-dashed border-border/60 text-center text-[11px] text-muted-foreground italic">
                        Empty stage
                      </div>
                    ) : (
                      colApps.map((app) => {
                        const hasFollowUp = metrics.actionItems.some((item) => item.applicationId === app.id)

                        return (
                          <div
                            key={app.id}
                            className={`p-3 rounded-xl border bg-card text-xs space-y-2.5 shadow-2xs hover:border-primary/50 transition-all ${
                              hasFollowUp ? "border-amber-500/50 ring-1 ring-amber-500/20" : "border-border"
                            }`}
                          >
                            <div className="space-y-1">
                              <span className="font-semibold text-foreground text-xs block leading-tight">
                                {app.role}
                              </span>
                              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                                <span className="font-medium text-foreground">{app.company}</span>
                                <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-secondary">
                                  {app.source}
                                </span>
                              </div>
                            </div>

                            {app.next_action && (
                              <div className="p-2 rounded-lg bg-secondary/50 border border-border text-[11px] space-y-0.5">
                                <span className="text-[9px] font-mono uppercase text-muted-foreground block">
                                  Action:
                                </span>
                                <p className="line-clamp-2 text-foreground font-medium">
                                  {app.next_action}
                                </p>
                              </div>
                            )}

                            {app.salary_offered && (
                              <span className="text-[10px] font-mono font-bold text-primary block">
                                ✓ {app.salary_offered}
                              </span>
                            )}

                            <div className="flex items-center justify-between pt-1 border-t border-border/50 text-[11px]">
                              <button
                                type="button"
                                onClick={() => handleOpenTimeline(app)}
                                className="font-semibold text-primary hover:underline cursor-pointer"
                              >
                                Timeline
                              </button>

                              <select
                                value={app.status}
                                onChange={(e) =>
                                  handleStatusChange(app.id, e.target.value as ApplicationTrackingStatus)
                                }
                                className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-border bg-secondary cursor-pointer"
                              >
                                {ALL_APPLICATION_STATUSES.map((st) => (
                                  <option key={st} value={st}>
                                    ➔ {st}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        )
                      })
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          /* Application Cards List */
          <div className="space-y-3">
            {filteredApplications.length === 0 ? (
              <div className="p-12 rounded-3xl border border-border bg-card text-center space-y-3">
                <Briefcase className="w-10 h-10 text-muted-foreground mx-auto" />
                <div className="space-y-1">
                  <h3 className="font-semibold text-base text-foreground">No applications found</h3>
                  <p className="text-xs text-muted-foreground">
                    Try clearing filters or add a new job to start tracking your lifecycle.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Track New Application</span>
                </button>
              </div>
            ) : (
              filteredApplications.map((app) => {
                const latestEvent = app.timeline[0]
                const isSyncSupported = canSyncSource(app.source)
                const hasFollowUpDue = metrics.actionItems.some((item) => item.applicationId === app.id)

                return (
                  <div
                    key={app.id}
                    className={`p-5 rounded-2xl border bg-card transition-all space-y-4 shadow-xs hover:border-primary/40 ${
                      hasFollowUpDue ? "border-amber-500/40 bg-amber-500/5" : "border-border"
                    }`}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      {/* Role & Company Header */}
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-base sm:text-lg text-foreground">
                            {app.role}
                          </span>
                          <span className="text-muted-foreground">•</span>
                          <span className="font-medium text-foreground">{app.company}</span>
                          <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-secondary border border-border text-muted-foreground">
                            {app.source}
                          </span>
                          {app.salary_offered && (
                            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                              {app.salary_offered}
                            </span>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground font-mono">
                          <span>Location: {app.location}</span>
                          <span>•</span>
                          <span>Resume: {app.resume_version.name}</span>
                          {app.submitted_at && (
                            <>
                              <span>•</span>
                              <span>Applied: {new Date(app.submitted_at).toLocaleDateString()}</span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Status Dropdown & Action Controls */}
                      <div className="flex items-center gap-2 shrink-0">
                        {/* State Dropdown */}
                        <div className="relative">
                          <select
                            value={app.status}
                            onChange={(e) => handleStatusChange(app.id, e.target.value as ApplicationTrackingStatus)}
                            className={`appearance-none px-3.5 py-1.5 pr-8 rounded-xl font-mono text-xs font-bold border transition-colors cursor-pointer ${
                              app.status === "Interview"
                                ? "bg-primary/10 text-primary border-primary/30"
                                : app.status === "Assessment"
                                ? "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30"
                                : app.status === "Offer"
                                ? "bg-primary/10 text-primary border-primary/30"
                                : app.status === "Rejected"
                                ? "bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30"
                                : app.status === "Under Review"
                                ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30"
                                : "bg-secondary text-foreground border-border"
                            }`}
                          >
                            {ALL_APPLICATION_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="w-3.5 h-3.5 text-muted-foreground absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>

                        {/* Source Sync Button */}
                        <button
                          type="button"
                          onClick={() => handleSyncSource(app)}
                          title={
                            isSyncSupported
                              ? "Synchronize legitimate status update via supported integration"
                              : "Direct sync unavailable without private portal authorization. Update status manually."
                          }
                          className={`p-2 rounded-xl border text-xs transition-colors cursor-pointer ${
                            isSyncSupported
                              ? "border-primary/30 bg-primary/10 text-primary hover:bg-primary/20"
                              : "border-border bg-secondary text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                        </button>

                        {/* Timeline Inspector Button */}
                        <button
                          type="button"
                          onClick={() => handleOpenTimeline(app)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-foreground cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Timeline ({app.timeline.length})</span>
                        </button>
                      </div>
                    </div>

                    {/* Useful Action Card: Next Action & Follow-up */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-3 border-t border-border text-xs">
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                          <Clock className="w-3 h-3 text-primary" />
                          Next Recommended Action:
                        </span>
                        <p className="font-medium text-foreground">
                          {app.next_action || "Keep monitoring status."}
                        </p>
                        {app.next_action_date && (
                          <span className={`text-[11px] font-mono block ${hasFollowUpDue ? "text-amber-600 dark:text-amber-400 font-bold" : "text-muted-foreground"}`}>
                            Target Date: {app.next_action_date} {hasFollowUpDue ? "• Follow-up due" : ""}
                          </span>
                        )}
                      </div>

                      {/* Latest Timeline Event Preview */}
                      <div className="space-y-1">
                        <span className="text-[11px] font-mono text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Latest Timeline Event:
                        </span>
                        {latestEvent ? (
                          <p className="text-muted-foreground">
                            <strong className="text-foreground">{latestEvent.displayDate}:</strong>{" "}
                            {latestEvent.title}
                            {latestEvent.description ? ` — ${latestEvent.description}` : ""}
                          </p>
                        ) : (
                          <p className="text-muted-foreground italic">No events recorded yet.</p>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        )}
      </div>

      {/* ==============================================================
          04. TIMELINE & NOTES DRAWER MODAL
      ============================================================== */}
      {selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50">
          <div className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-card border border-border rounded-3xl p-6 sm:p-7 shadow-2xl space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-border pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
                    Application Timeline
                  </span>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs font-mono text-muted-foreground">
                    {selectedApplication.source}
                  </span>
                </div>
                <h3 className="text-xl font-sans font-bold font-normal text-foreground mt-0.5">
                  {selectedApplication.role} at {selectedApplication.company}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Current Stage Indicator */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-secondary/40 border border-border">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono text-muted-foreground uppercase">
                  Current Stage
                </span>
                <div className="font-semibold text-foreground text-sm flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                  <span>{selectedApplication.status}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={selectedApplication.status}
                  onChange={(e) => handleStatusChange(selectedApplication.id, e.target.value as ApplicationTrackingStatus)}
                  className="px-3 py-1.5 rounded-xl border border-border bg-card text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  {ALL_APPLICATION_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      Advance to: {st}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => handleSyncSource(selectedApplication)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border hover:bg-secondary text-xs font-semibold text-foreground cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Sync Status</span>
                </button>
              </div>
            </div>

            {/* Chronological Timeline */}
            <div className="space-y-3">
              <h4 className="font-semibold text-xs font-mono uppercase text-muted-foreground tracking-wider">
                Event Timeline ({selectedApplication.timeline.length} events)
              </h4>

              <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                {selectedApplication.timeline.map((evt) => (
                  <div key={evt.id} className="relative space-y-1">
                    {/* Circle marker */}
                    <span className="absolute -left-[27px] top-1 w-3 h-3 rounded-full border-2 border-background bg-primary" />
                    
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-primary">
                        {evt.displayDate}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground uppercase">
                        {evt.source.replace("_", " ")}
                      </span>
                    </div>

                    <h5 className="font-semibold text-sm text-foreground">{evt.title}</h5>
                    {evt.description && (
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {evt.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Manual Timeline Event Adder */}
            <div className="p-4 rounded-2xl bg-secondary/30 border border-border space-y-3 text-xs">
              <span className="font-semibold text-foreground font-mono text-[11px] block">
                + Add Manual Timeline Milestone (e.g. Assessment received, Interview scheduled)
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  placeholder="Event title (e.g. Round 2 System Design)"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="sm:col-span-2 p-2.5 rounded-xl border border-border bg-card text-foreground"
                />
                <input
                  type="date"
                  value={newEventDate}
                  onChange={(e) => setNewEventDate(e.target.value)}
                  className="p-2.5 rounded-xl border border-border bg-card text-foreground font-mono"
                />
              </div>

              <textarea
                rows={2}
                placeholder="Details or notes about this milestone (optional)..."
                value={newEventDesc}
                onChange={(e) => setNewEventDesc(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-border bg-card text-foreground"
              />

              <button
                type="button"
                onClick={handleAddTimelineEvent}
                disabled={!newEventTitle.trim()}
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs disabled:opacity-50 cursor-pointer shadow-xs"
              >
                Log Timeline Event
              </button>
            </div>

            {/* Notes & Next Action Section */}
            <div className="p-4 rounded-2xl border border-border bg-card space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-mono font-bold uppercase text-muted-foreground text-[11px]">
                  Notes &amp; Scheduled Follow-Up
                </span>
                {!editingNotes ? (
                  <button
                    type="button"
                    onClick={() => setEditingNotes(true)}
                    className="inline-flex items-center gap-1 font-semibold text-primary hover:underline cursor-pointer"
                  >
                    <Edit3 className="w-3 h-3" />
                    <span>Edit Action &amp; Notes</span>
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingNotes(false)}
                      className="px-2.5 py-1 rounded-lg border border-border hover:bg-secondary text-muted-foreground cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveNotesAndAction}
                      className="px-3 py-1 rounded-lg bg-primary text-primary-foreground font-semibold cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                )}
              </div>

              {!editingNotes ? (
                <div className="space-y-2">
                  <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                    <span className="font-semibold text-foreground block mb-0.5">
                      Next Action:
                    </span>
                    <p className="text-muted-foreground">
                      {selectedApplication.next_action || "None scheduled."}
                    </p>
                    {selectedApplication.next_action_date && (
                      <span className="text-[11px] font-mono text-primary block mt-1">
                        Due: {selectedApplication.next_action_date}
                      </span>
                    )}
                  </div>

                  <div className="p-3 rounded-xl bg-secondary/40 border border-border">
                    <span className="font-semibold text-foreground block mb-0.5">
                      Interview Notes &amp; Reflections:
                    </span>
                    <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                      {selectedApplication.notes || "No notes added yet."}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-muted-foreground">
                      Next Action:
                    </label>
                    <input
                      type="text"
                      value={tempNextAction}
                      onChange={(e) => setTempNextAction(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-muted-foreground">
                      Action Due Date:
                    </label>
                    <input
                      type="date"
                      value={tempNextActionDate}
                      onChange={(e) => setTempNextActionDate(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground font-mono"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-mono text-muted-foreground">
                      Notes &amp; Reflections:
                    </label>
                    <textarea
                      rows={4}
                      value={tempNotes}
                      onChange={(e) => setTempNotes(e.target.value)}
                      className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground leading-relaxed"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-border text-xs">
              <button
                type="button"
                onClick={() => {
                  if (confirm(`Remove ${selectedApplication.role} at ${selectedApplication.company} from tracking?`)) {
                    deleteApplicationRecord(selectedApplication.id)
                    setSelectedApplication(null)
                  }
                }}
                className="inline-flex items-center gap-1.5 text-rose-500 hover:text-rose-600 font-semibold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove Application</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="px-5 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-semibold cursor-pointer"
              >
                Close Timeline
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==============================================================
          05. ADD APPLICATION MODAL
      ============================================================== */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-in fade-in-50">
          <div className="w-full max-w-xl max-h-[85vh] overflow-y-auto bg-card border border-border rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <span className="text-[10px] font-mono text-primary font-bold uppercase tracking-wider">
                  New Application Record
                </span>
                <h3 className="text-lg font-sans font-bold font-normal text-foreground">
                  Track Any External Job Application
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Quick Prefill from ASCI Opportunities */}
            <div className="p-3.5 rounded-2xl bg-secondary/40 border border-border space-y-2 text-xs">
              <span className="text-muted-foreground font-mono text-[11px] block">
                Quick Select from ASCI Opportunities:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {APPLICATION_OPPORTUNITIES.slice(0, 4).map((opp) => (
                  <button
                    key={opp.id}
                    type="button"
                    onClick={() => {
                      setNewAppCompany(opp.company)
                      setNewAppRole(opp.role)
                      setNewAppSource(opp.sourceName)
                      setNewAppLocation(opp.location)
                    }}
                    className="px-2.5 py-1 rounded-lg bg-card border border-border hover:border-primary/50 text-[11px] text-foreground font-medium cursor-pointer transition-all"
                  >
                    + {opp.company}: {opp.role}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleCreateNewApplication} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-muted-foreground">
                    Company Name: *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google, Microsoft, Startup"
                    value={newAppCompany}
                    onChange={(e) => setNewAppCompany(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-muted-foreground">
                    Role Title: *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. AI Systems Engineer"
                    value={newAppRole}
                    onChange={(e) => setNewAppRole(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-muted-foreground">
                    Source System:
                  </label>
                  <select
                    value={newAppSource}
                    onChange={(e) => setNewAppSource(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground font-mono"
                  >
                    <option value="Direct">Direct</option>
                    <option value="Greenhouse">Greenhouse</option>
                    <option value="Lever">Lever</option>
                    <option value="Workday">Workday</option>
                    <option value="Ashby">Ashby</option>
                    <option value="Unstop">Unstop</option>
                    <option value="LinkedIn">LinkedIn</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-muted-foreground">
                    Location:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru / Remote"
                    value={newAppLocation}
                    onChange={(e) => setNewAppLocation(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-muted-foreground">
                    Current Status:
                  </label>
                  <select
                    value={newAppStatus}
                    onChange={(e) => setNewAppStatus(e.target.value as ApplicationTrackingStatus)}
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground font-mono"
                  >
                    {ALL_APPLICATION_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-muted-foreground">
                    Next Action:
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Follow up on assessment results"
                    value={newAppNextAction}
                    onChange={(e) => setNewAppNextAction(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[11px] font-mono text-muted-foreground">
                    Next Action Due Date:
                  </label>
                  <input
                    type="date"
                    value={newAppNextDate}
                    onChange={(e) => setNewAppNextDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-border bg-secondary/50 text-foreground font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-border">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl border border-border hover:bg-secondary text-muted-foreground cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold cursor-pointer shadow-xs"
                >
                  Create Application Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
