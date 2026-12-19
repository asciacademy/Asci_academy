import { useState, useEffect, useCallback, useMemo } from "react"

export type NotificationType =
  | "application"
  | "deadline"
  | "learning"
  | "opportunity"
  | "community"
  | "system"

export type NotificationPriority = "critical" | "normal" | "low"

export interface NotificationAction {
  label: string
  href: string
  variant?: "primary" | "secondary" | "critical"
}

export interface NotificationItem {
  id: string
  type: NotificationType
  priority: NotificationPriority
  title: string
  message: string
  createdAt: string
  timeAgo: string
  read: boolean
  action?: NotificationAction
  metadata?: {
    company?: string
    courseName?: string
    roleTitle?: string
    deadlineDate?: string
    assessmentType?: string
  }
}

export interface NotificationPreferences {
  // Delivery Channels
  email: boolean
  push: boolean
  inApp: boolean

  // Specific Notification Controls
  deadlineReminders: boolean
  opportunityRecommendations: boolean
  applicationUpdates: boolean
  learningUpdates: boolean
  communityActivity: boolean
  systemAnnouncements: boolean
}

export const DEFAULT_NOTIFICATION_PREFERENCES: NotificationPreferences = {
  email: true,
  push: true,
  inApp: true,
  deadlineReminders: true,
  opportunityRecommendations: true,
  applicationUpdates: true,
  learningUpdates: true,
  communityActivity: false,
  systemAnnouncements: true,
}

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  // ── CRITICAL 1: Assessment due (Actionable: [Start Assessment]) ──
  {
    id: "notif-crit-1",
    type: "deadline",
    priority: "critical",
    title: "Assessment due tomorrow",
    message: "Your Technical Assessment for Razorpay Core Platform Engineer is due in 24 hours. Complete 3 coding challenges.",
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45m ago
    timeAgo: "45m ago",
    read: false,
    action: {
      label: "Start Assessment",
      href: "/career/assessments/razorpay-core-platform",
      variant: "primary",
    },
    metadata: {
      company: "Razorpay",
      assessmentType: "Coding Challenge (Algorithms & Concurrency)",
      deadlineDate: "Tomorrow, 11:59 PM",
    },
  },

  // ── CRITICAL 2: Application change (Actionable: [View Application]) ──
  {
    id: "notif-crit-2",
    type: "application",
    priority: "critical",
    title: "Application Shortlisted: Google DeepMind SWE Intern",
    message: "Congratulations! You have been moved to Round 2: Systems Architecture Interview. Select your preferred interview slot.",
    createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(), // 2h ago
    timeAgo: "2h ago",
    read: false,
    action: {
      label: "View Application",
      href: "/applications/google-deepmind-swe",
      variant: "primary",
    },
    metadata: {
      company: "Google DeepMind",
      roleTitle: "Software Engineer Intern",
    },
  },

  // ── CRITICAL 3: Deadline approaching (Actionable: [Register Now]) ──
  {
    id: "notif-crit-3",
    type: "deadline",
    priority: "critical",
    title: "Deadline approaching: ASCI National Algorithm Grand Prix",
    message: "Registration and team formation close tonight at 11:59 PM. ₹5,00,000 prize pool hosted by Zerodha Tech.",
    createdAt: new Date(Date.now() - 1000 * 60 * 240).toISOString(), // 4h ago
    timeAgo: "4h ago",
    read: false,
    action: {
      label: "Register Now",
      href: "/competitions/algo-grand-prix-2026",
      variant: "primary",
    },
    metadata: {
      company: "Zerodha",
      deadlineDate: "Tonight, 11:59 PM",
    },
  },

  // ── NORMAL 1: Course update (Actionable: [Continue Learning]) ──
  {
    id: "notif-norm-1",
    type: "learning",
    priority: "normal",
    title: "Course update: Module 03 Unlocked",
    message: "Distributed Consensus & Raft visualizer is now unlocked in Full-Stack Web & Systems Engineering.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(), // 14h ago
    timeAgo: "14h ago",
    read: true,
    action: {
      label: "Continue Learning",
      href: "/learn?tab=courses",
      variant: "secondary",
    },
    metadata: {
      courseName: "Full-Stack Web & Systems Engineering",
    },
  },

  // ── NORMAL 2: New recommendation (Actionable: [View Opportunity]) ──
  {
    id: "notif-norm-2",
    type: "opportunity",
    priority: "normal",
    title: "New recommendation: Anthropic AI Safety Fellowship",
    message: "Matched 94% with your career goal (AI Engineer) and Python + LangChain skills.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(), // 22h ago
    timeAgo: "22h ago",
    read: false,
    action: {
      label: "View Opportunity",
      href: "/discover?category=hackathons",
      variant: "secondary",
    },
    metadata: {
      company: "Anthropic",
      roleTitle: "AI Safety Fellow",
    },
  },

  // ── NORMAL 3: New recommendation (Actionable: [Explore Roles]) ──
  {
    id: "notif-norm-3",
    type: "opportunity",
    priority: "normal",
    title: "New recommendation: Uber Distributed Platform Engineer",
    message: "Uber Mobility Bengaluru platform opened 15 roles matching your Go and Kafka stack.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(), // 1d ago
    timeAgo: "1d ago",
    read: true,
    action: {
      label: "Explore Roles",
      href: "/discover?category=jobs",
      variant: "secondary",
    },
    metadata: {
      company: "Uber",
      roleTitle: "Platform Engineer",
    },
  },

  // ── LOW 1: Community activity (Actionable: [View Discussion]) ──
  {
    id: "notif-low-1",
    type: "community",
    priority: "low",
    title: "Sarah Chen replied to your thread in #systems-craft",
    message: "\"Great explanation of monotonic deques for sliding window problems! The ASCII diagrams helped a ton.\"",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2d ago
    timeAgo: "2d ago",
    read: true,
    action: {
      label: "View Discussion",
      href: "/community",
      variant: "secondary",
    },
  },

  // ── LOW 2: System announcement (Actionable: [Explore Platform]) ──
  {
    id: "notif-low-2",
    type: "system",
    priority: "low",
    title: "ASCI Platform Update: Obsidian & Pearl Design System Live",
    message: "Enjoy faster navigation, editorial emerald styling, and seamless universal opportunity discovery.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3d ago
    timeAgo: "3d ago",
    read: true,
    action: {
      label: "Explore Platform",
      href: "/",
      variant: "secondary",
    },
  },

  // ── SPEC OPPORTUNITY ALERTS ──
  {
    id: "notif-opp-hackathon",
    type: "opportunity",
    priority: "normal",
    title: "New AI hackathon matches your skills",
    message: "Matches your skills in Python, AI, and Cloud. Registration is open now.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    timeAgo: "5h ago",
    read: false,
    action: {
      label: "View Opportunity",
      href: "/competitions/ai-hackathon",
      variant: "primary",
    },
  },
  {
    id: "notif-opp-deadline",
    type: "deadline",
    priority: "normal",
    title: "Your saved opportunity deadline changed",
    message: "The deadline has been extended to Nov 15. Make sure to complete your submission.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    timeAgo: "8h ago",
    read: false,
    action: {
      label: "View Details",
      href: "/opportunities/saved-opp",
      variant: "secondary",
    },
  },
  {
    id: "notif-opp-bookmark",
    type: "deadline",
    priority: "critical",
    title: "A bookmarked opportunity closes tomorrow",
    message: "Complete Application before the portal closes at 11:59 PM.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    timeAgo: "10h ago",
    read: false,
    action: {
      label: "Complete Application",
      href: "/career/apply/bookmarked",
      variant: "primary",
    },
  },
  {
    id: "notif-opp-internship",
    type: "opportunity",
    priority: "normal",
    title: "A new internship matches your profile",
    message: "Matches your career goal in AI/ML Engineering and system programming.",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    timeAgo: "12h ago",
    read: false,
    action: {
      label: "Explore Internship",
      href: "/discover?category=internships",
      variant: "secondary",
    },
  },
]

const NOTIFS_STORAGE_KEY = "asci_notifications_v3"
const PREFS_STORAGE_KEY = "asci_notification_preferences_v3"

export const NOTIFICATIONS_UPDATED_EVENT = "asci_notifications_updated"

export function notifyNotificationsChanged(items: NotificationItem[]): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(NOTIFICATIONS_UPDATED_EVENT, { detail: items }))
  }
}

export function getStoredNotifications(): NotificationItem[] {
  if (typeof window === "undefined") return INITIAL_NOTIFICATIONS
  try {
    const raw = localStorage.getItem(NOTIFS_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed) && parsed.length > 0) return parsed
    }
  } catch {
    // fallback
  }
  return INITIAL_NOTIFICATIONS
}

export function saveStoredNotifications(items: NotificationItem[]): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(NOTIFS_STORAGE_KEY, JSON.stringify(items))
    notifyNotificationsChanged(items)
  } catch {
    // fallback
  }
}

/**
 * Universal reactive hook for notifications across the entire application.
 * Automatically synchronizes between Topbar Bell Dropdown, Dashboard Shell,
 * and Notifications Center in real-time across tabs and windows.
 */
export function useNotifications() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(() => getStoredNotifications())

  useEffect(() => {
    // Client-side hydration sync
    let active = true
    queueMicrotask(() => {
      if (active) setNotifications(getStoredNotifications())
    })

    const handleUpdate = () => {
      setNotifications(getStoredNotifications())
    }

    window.addEventListener(NOTIFICATIONS_UPDATED_EVENT, handleUpdate)
    window.addEventListener("storage", handleUpdate)

    return () => {
      active = false
      window.removeEventListener(NOTIFICATIONS_UPDATED_EVENT, handleUpdate)
      window.removeEventListener("storage", handleUpdate)
    }
  }, [])

  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications]
  )

  const markAsRead = useCallback(
    (id: string) => {
      const updated = notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
      setNotifications(updated)
      saveStoredNotifications(updated)
    },
    [notifications]
  )

  const toggleRead = useCallback(
    (id: string) => {
      const updated = notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
      setNotifications(updated)
      saveStoredNotifications(updated)
    },
    [notifications]
  )

  const markAllAsRead = useCallback(() => {
    const updated = notifications.map((n) => ({ ...n, read: true }))
    setNotifications(updated)
    saveStoredNotifications(updated)
  }, [notifications])

  const deleteNotification = useCallback(
    (id: string) => {
      const updated = notifications.filter((n) => n.id !== id)
      setNotifications(updated)
      saveStoredNotifications(updated)
    },
    [notifications]
  )

  const clearAll = useCallback(() => {
    setNotifications([])
    saveStoredNotifications([])
  }, [])

  return {
    notifications,
    unreadCount,
    markAsRead,
    toggleRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    setNotifications: (updated: NotificationItem[]) => {
      setNotifications(updated)
      saveStoredNotifications(updated)
    },
  }
}

export function getStoredNotificationPreferences(): NotificationPreferences {
  if (typeof window === "undefined") return DEFAULT_NOTIFICATION_PREFERENCES
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY)
    if (raw) {
      return { ...DEFAULT_NOTIFICATION_PREFERENCES, ...JSON.parse(raw) }
    }
  } catch {
    // fallback
  }
  return DEFAULT_NOTIFICATION_PREFERENCES
}

export function saveStoredNotificationPreferences(prefs: NotificationPreferences): void {
  if (typeof window === "undefined") return
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs))
  } catch {
    // fallback
  }
}
