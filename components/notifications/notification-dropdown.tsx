"use client"

import React, { useState, useEffect, useRef, useMemo } from "react"
import Link from "next/link"
import {
  Bell,
  CheckCheck,
  Calendar,
  Briefcase,
  BookOpen,
  Sparkles,
  MessageSquare,
  ArrowRight,
  Settings2,
  AlertCircle,
} from "lucide-react"
import {
  useNotifications,
  type NotificationPriority,
  type NotificationType,
} from "@/lib/notifications-data"
import { NotificationPreferencesModal } from "./notification-preferences-modal"

const TYPE_ICONS: Record<NotificationType, React.ComponentType<{ className?: string }>> = {
  application: Briefcase,
  deadline: Calendar,
  learning: BookOpen,
  opportunity: Sparkles,
  community: MessageSquare,
  system: AlertCircle,
}

export function NotificationDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"all" | "unread">("all")
  const [showPreferences, setShowPreferences] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
  } = useNotifications()

  // Click outside and Escape key listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside)
      document.addEventListener("keydown", handleKeyDown)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [isOpen])

  // Filter items by active tab (All shows latest 8, Unread shows all unread)
  const displayedNotifications = useMemo(() => {
    if (activeTab === "unread") {
      return notifications.filter((n) => !n.read)
    }
    return notifications.slice(0, 8)
  }, [notifications, activeTab])

  const getPriorityBadge = (priority: NotificationPriority) => {
    switch (priority) {
      case "critical":
        return (
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full font-bold bg-destructive/15 text-destructive border border-destructive/25 inline-flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-destructive animate-pulse" />
            <span>Critical</span>
          </span>
        )
      case "normal":
        return (
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full font-medium bg-primary/10 text-primary border border-primary/20">
            Normal
          </span>
        )
      case "low":
        return (
          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full font-medium bg-secondary text-muted-foreground">
            Low
          </span>
        )
    }
  }

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      {/* Bell Trigger Button */}
      <button
        type="button"
        data-testid="notification-dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label="Open notifications menu"
        className="relative grid h-9 w-9 place-items-center rounded-lg text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors cursor-pointer group"
      >
        <Bell className="w-[18px] h-[18px] transition-transform" />
        {unreadCount > 0 && (
          <span
            data-testid="notification-unread-badge"
            className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#0D6EFD] text-white font-mono text-[10px] font-bold flex items-center justify-center ring-2 ring-white shadow-xs pointer-events-none"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Popover */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Notifications Dropdown"
          data-testid="notification-dropdown"
          className="fixed inset-x-3 top-[72px] sm:inset-x-auto sm:absolute sm:right-0 sm:top-full sm:mt-2 sm:w-96 rounded-2xl border border-[#CBD5E1] bg-white shadow-[0_20px_48px_-12px_rgba(15,23,42,0.18)] overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[calc(100dvh-88px)] sm:max-h-[80vh]"
        >
          {/* ── 1. HEADER ── */}
          <div className="px-4 py-3.5 border-b border-border/70 flex items-center justify-between bg-secondary/30 shrink-0">
            <div className="flex items-center gap-2">
              <span className="font-sans font-bold text-sm text-foreground">Notifications</span>
              {unreadCount > 0 ? (
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {unreadCount} unread
                </span>
              ) : (
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border/60">
                  All caught up
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  type="button"
                  data-testid="mark-all-read-btn"
                  onClick={markAllAsRead}
                  title="Mark all as read"
                  className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5 text-primary" />
                  <span className="text-[11px] hidden sm:inline">Mark read</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  setShowPreferences(true)
                }}
                title="Preferences"
                className="p-1 rounded-lg text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
              >
                <Settings2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* ── 2. QUICK TABS (ALL / UNREAD) ── */}
          <div className="px-4 py-2 border-b border-border/60 flex items-center gap-1.5 bg-background/50 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "all"
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>All</span>
              <span className="ml-1 text-[10px] font-mono opacity-80">({notifications.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("unread")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "unread"
                  ? "bg-primary text-primary-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <span>Unread</span>
              <span className="ml-1 text-[10px] font-mono opacity-80">({unreadCount})</span>
            </button>
          </div>

          {/* ── 3. NOTIFICATIONS LIST ── */}
          <div
            data-testid="notification-dropdown-list"
            className="overflow-y-auto divide-y divide-border/60 flex-1 max-h-[360px]"
          >
            {displayedNotifications.length === 0 ? (
              <div className="p-8 text-center space-y-2 text-xs text-muted-foreground">
                <Bell className="w-8 h-8 text-muted-foreground/40 mx-auto" />
                <p className="font-medium text-foreground">
                  {activeTab === "unread" ? "No unread notifications" : "All caught up"}
                </p>
                <p>
                  {activeTab === "unread"
                    ? "You have reviewed all active alerts."
                    : "No notifications right now."}
                </p>
              </div>
            ) : (
              displayedNotifications.map((item) => {
                const Icon = TYPE_ICONS[item.type] || Bell
                const isCritical = item.priority === "critical"

                return (
                  <div
                    key={item.id}
                    data-testid={`notification-item-${item.id}`}
                    onClick={() => markAsRead(item.id)}
                    className={`p-3.5 transition-colors flex items-start gap-3 text-xs cursor-pointer ${
                      !item.read
                        ? "bg-primary/5 hover:bg-primary/10"
                        : "hover:bg-secondary/40 opacity-80"
                    } ${isCritical ? "border-l-2 border-l-destructive" : ""}`}
                  >
                    {/* Category Icon */}
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                        isCritical
                          ? "bg-destructive/15 text-destructive"
                          : item.type === "application"
                          ? "bg-blue-500/10 text-blue-600 dark:text-blue-400"
                          : item.type === "learning"
                          ? "bg-primary/10 text-primary dark:text-sky-400"
                          : "bg-secondary text-primary"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>

                    {/* Content & Action */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-foreground text-xs truncate">
                          {item.title}
                        </span>
                        <div className="shrink-0">{getPriorityBadge(item.priority)}</div>
                      </div>

                      <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">
                        {item.message}
                      </p>

                      {/* Actionable Button if available */}
                      {item.action && (
                        <div className="pt-1">
                          <Link
                            href={item.action.href}
                            onClick={(e) => {
                              e.stopPropagation()
                              markAsRead(item.id)
                              setIsOpen(false)
                            }}
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all shadow-2xs ${
                              isCritical
                                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                : "bg-card border border-border text-foreground hover:bg-secondary"
                            }`}
                          >
                            <span>{item.action.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        </div>
                      )}

                      <div className="text-[10px] font-mono text-muted-foreground/75 pt-0.5 flex items-center justify-between">
                        <span>{item.timeAgo}</span>
                        {!item.read && (
                          <span className="size-1.5 rounded-full bg-primary" title="Unread" />
                        )}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          {/* ── 4. FOOTER: "VIEW ALL" ── */}
          <div className="p-3 border-t border-border/70 bg-secondary/30 text-center shrink-0">
            <Link
              href="/notifications"
              data-testid="notification-dropdown-view-all"
              onClick={() => setIsOpen(false)}
              className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>View all in Notification Center</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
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
