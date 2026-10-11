"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  Bell,
  CheckCheck,
  Calendar,
  Briefcase,
  BookOpen,
  Sparkles,
  MessageSquare,
  AlertCircle,
  ArrowRight,
  SlidersHorizontal,
  Settings2,
  Trash2,
  Check,
  Filter,
  ExternalLink,
} from "lucide-react"
import {
  useNotifications,
  type NotificationPriority,
  type NotificationType,
} from "@/lib/notifications-data"
import { NotificationPreferencesModal } from "./notification-preferences-modal"

// Required tabs from the specification
export type NotificationTab =
  | "all"
  | "unread"
  | "applications"
  | "learning"
  | "opportunities"

const TYPE_ICONS: Record<NotificationType, React.ComponentType<{ className?: string }>> = {
  application: Briefcase,
  deadline: Calendar,
  learning: BookOpen,
  opportunity: Sparkles,
  community: MessageSquare,
  system: AlertCircle,
}

export function NotificationCenter() {
  const {
    notifications,
    unreadCount,
    toggleRead: handleToggleRead,
    markAllAsRead: handleMarkAllRead,
    deleteNotification: handleDelete,
  } = useNotifications()

  const [activeTab, setActiveTab] = useState<NotificationTab>("all")
  const [priorityFilter, setPriorityFilter] = useState<"all" | NotificationPriority>("all")
  const [showPreferences, setShowPreferences] = useState(false)

  // Tab counts for badge display
  const tabCounts = useMemo(() => {
    return {
      all: notifications.length,
      unread: notifications.filter((n) => !n.read).length,
      applications: notifications.filter((n) => n.type === "application").length,
      learning: notifications.filter((n) => n.type === "learning").length,
      opportunities: notifications.filter(
        (n) => n.type === "opportunity" || n.type === "deadline"
      ).length,
    }
  }, [notifications])

  // Filtered notifications by active tab and optional priority
  const filteredNotifications = useMemo(() => {
    let list = notifications

    // Filter by Tab
    if (activeTab === "unread") {
      list = list.filter((n) => !n.read)
    } else if (activeTab === "applications") {
      list = list.filter((n) => n.type === "application")
    } else if (activeTab === "learning") {
      list = list.filter((n) => n.type === "learning")
    } else if (activeTab === "opportunities") {
      list = list.filter((n) => n.type === "opportunity" || n.type === "deadline")
    }

    // Filter by Priority
    if (priorityFilter !== "all") {
      list = list.filter((n) => n.priority === priorityFilter)
    }

    return list
  }, [notifications, activeTab, priorityFilter])

  const getPriorityBadge = (priority: NotificationPriority) => {
    switch (priority) {
      case "critical":
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-destructive/15 text-destructive border border-destructive/25 inline-flex items-center gap-1.5 shadow-2xs">
            <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
            <span>Critical Priority</span>
          </span>
        )
      case "normal":
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-medium bg-primary/10 text-primary border border-primary/20">
            Normal Priority
          </span>
        )
      case "low":
        return (
          <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-medium bg-secondary text-muted-foreground border border-border">
            Low Priority
          </span>
        )
    }
  }

  return (
    <div className="space-y-8 max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* ─────────────────────────────────────────────────────────────
          1. HEADER & ACTIONS
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b border-border/80">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
              Personalized Alerts
            </span>
            <span className="text-xs text-muted-foreground">• Actionable Feed</span>
          </div>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl font-normal tracking-tight text-foreground">
            Notifications <span className="text-muted-foreground/60 text-xl font-normal font-sans">Center</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Useful alerts for application changes, approaching deadlines, assessments, and learning updates.
          </p>
        </div>

        {/* Global Actions */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          {unreadCount > 0 && (
            <button
              type="button"
              data-testid="center-mark-all-read-btn"
              onClick={handleMarkAllRead}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-foreground transition-colors cursor-pointer shadow-2xs"
            >
              <CheckCheck className="w-3.5 h-3.5 text-primary" />
              <span>Mark all as read</span>
            </button>
          )}

          <button
            type="button"
            data-testid="center-preferences-btn"
            onClick={() => setShowPreferences(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-card hover:bg-secondary text-xs font-semibold text-foreground transition-colors cursor-pointer shadow-2xs"
          >
            <Settings2 className="w-3.5 h-3.5 text-muted-foreground" />
            <span>Preferences</span>
          </button>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          2. SPECIFICATION TABS: All, Unread, Applications, Learning, Opportunities
      ───────────────────────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        {/* Required Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none" data-testid="notification-tabs">
          {[
            { id: "all" as NotificationTab, label: "All", extraText: "All Updates", count: tabCounts.all },
            { id: "unread" as NotificationTab, label: "Unread", extraText: "Unread", count: tabCounts.unread },
            { id: "applications" as NotificationTab, label: "Applications", extraText: "Applications", count: tabCounts.applications },
            { id: "learning" as NotificationTab, label: "Learning", extraText: "Learning & Badges", count: tabCounts.learning },
            { id: "opportunities" as NotificationTab, label: "Opportunities", extraText: "🎯 Opportunities", count: tabCounts.opportunities },
          ].map((tab) => {
            const isTabActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                data-testid={`tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  isTabActive
                    ? "bg-primary text-primary-foreground shadow-2xs"
                    : "bg-card text-muted-foreground hover:text-foreground border border-border hover:border-primary/40"
                }`}
              >
                <span>{tab.label}</span>
                <span className="sr-only"> {tab.extraText}</span>
                {tab.count > 0 && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.2 rounded-full ${
                      isTabActive
                        ? "bg-primary-foreground/20 text-primary-foreground"
                        : "bg-secondary text-foreground"
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Priority Filter */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <span className="text-xs font-mono text-muted-foreground uppercase flex items-center gap-1">
            <Filter className="w-3 h-3 text-primary" />
            <span>Priority:</span>
          </span>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as any)}
            className="bg-card text-xs font-mono font-medium rounded-xl border border-border px-3 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer shadow-2xs"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical Only</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          3. NOTIFICATIONS STREAM / EMPTY STATE
      ───────────────────────────────────────────────────────────── */}
      {filteredNotifications.length === 0 ? (
        <div
          data-testid="notification-empty-state"
          className="p-12 text-center rounded-3xl border border-border bg-card space-y-4 shadow-2xs max-w-md mx-auto"
        >
          <div className="w-14 h-14 rounded-3xl bg-secondary border border-border flex items-center justify-center text-muted-foreground mx-auto shadow-2xs">
            <Bell className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="font-sans font-bold text-lg font-bold text-foreground">No notifications</h3>
            <p className="text-xs text-muted-foreground">
              {activeTab === "unread"
                ? "You have caught up with all your unread alerts."
                : `No notifications found in ${activeTab}.`}
            </p>
          </div>
          {activeTab !== "all" && (
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-xs hover:bg-primary/90 transition-colors cursor-pointer"
            >
              View All Notifications
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-3" data-testid="notification-feed">
          {filteredNotifications.map((item) => {
            const Icon = TYPE_ICONS[item.type] || Bell
            const isCritical = item.priority === "critical"

            return (
              <div
                key={item.id}
                data-testid={`notification-card-${item.id}`}
                className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs ${
                  !item.read
                    ? "bg-card border-primary/30 ring-1 ring-primary/10 shadow-xs"
                    : "bg-card border-border hover:bg-secondary/20"
                } ${isCritical ? "border-l-4 border-l-destructive" : ""}`}
              >
                {/* Left Side: Icon + Message */}
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 ${
                      isCritical
                        ? "bg-destructive/15 text-destructive"
                        : item.type === "application"
                        ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                        : item.type === "learning"
                        ? "bg-primary/10 text-primary dark:text-sky-400"
                        : item.type === "deadline"
                        ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                        : "bg-secondary text-primary"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-sm font-bold text-foreground">
                        {item.title}
                      </h2>
                      {getPriorityBadge(item.priority)}
                      {!item.read && (
                        <span className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {item.message}
                    </p>

                    <div className="flex items-center gap-3 text-[11px] font-mono text-muted-foreground/80 pt-0.5">
                      <span>{item.timeAgo}</span>
                      {item.metadata?.company && (
                        <span>• {item.metadata.company}</span>
                      )}
                      {item.metadata?.deadlineDate && (
                        <span className="text-amber-600 dark:text-amber-400 font-semibold">
                          • Closes {item.metadata.deadlineDate}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Right Side: Actionable Button (Required) + Controls */}
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                  {item.action && (
                    <Link
                      href={item.action.href}
                      onClick={() => handleToggleRead(item.id)}
                      data-testid={`notification-action-${item.id}`}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs ${
                        isCritical
                          ? "bg-primary text-primary-foreground hover:bg-primary/90"
                          : "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                      }`}
                    >
                      <span>{item.action.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => handleToggleRead(item.id)}
                    title={item.read ? "Mark as unread" : "Mark as read"}
                    className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <Check className={`w-4 h-4 ${item.read ? "text-primary font-bold" : ""}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    title="Dismiss alert"
                    className="p-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-secondary transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Preferences Modal */}
      <NotificationPreferencesModal
        isOpen={showPreferences}
        onClose={() => setShowPreferences(false)}
      />
    </div>
  )
}
