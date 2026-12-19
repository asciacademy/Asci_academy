"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Home,
  LayoutDashboard,
  BookOpen,
  Code2,
  Layers,
  Compass,
  Target,
  FileCheck,
  FileCheck2,
  Users,
  Bookmark,
  Award,
  Bell,
  Settings,
  User,
  PanelLeftClose,
  PanelLeft,
  LogOut,
  Search,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { AsciLogo } from "@/components/asci-logo"
import { ThemeToggle } from "@/components/theme-toggle"
import { SearchCommandDialog } from "@/components/search-command-dialog"
import { NotificationDropdown } from "@/components/notifications/notification-dropdown"
import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover"
import { Badge } from "@/components/ui/badge"

export type ShellNavId =
  | "home"
  | "courses"
  | "dsa"
  | "projects"
  | "career"
  | "community"
  | "applications"
  | "saved"
  | "certificates"
  | "notifications"
  | "settings"
  | "profile"
  // Legacy / alias compatibility:
  | "learn"
  | "discover"
  | "practice"
  | "build"
  | "opportunities"
  | "achievements"
  | "progress"
  | "help"

export interface NavItemConfig {
  id: ShellNavId
  label: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  badge?: string | number
  hasNotification?: boolean
  description?: string
}

/**
 * PRIMARY NAVIGATION (Canonical Core Pillars)
 * Dashboard, Curriculum, Practice Arena, Projects, Career Radar, Community
 */
export const PRIMARY_SHELL_NAV: NavItemConfig[] = [
  { id: "home", label: "Home", href: "/", icon: LayoutDashboard },
  { id: "courses", label: "Learn", href: "/courses", icon: BookOpen },
  { id: "dsa", label: "Discover", href: "/dsa", icon: Compass },
  { id: "career", label: "Career", href: "/career", icon: Target },
  { id: "applications", label: "Applications", href: "/applications", icon: FileCheck2 },
  { id: "community", label: "Community", href: "/community", icon: Users },
]

/**
 * SECONDARY NAVIGATION
 * Saved, Certificates, Notifications
 */
export const SECONDARY_SHELL_NAV: NavItemConfig[] = [
  { id: "saved", label: "Saved", href: "/applications?tab=saved", icon: Bookmark },
  { id: "certificates", label: "Certificates", href: "/certificates", icon: Award },
  { id: "notifications", label: "Notifications", href: "/notifications", icon: Bell },
]

export interface DashboardShellProps {
  children: React.ReactNode
  activeNavId?: ShellNavId | string
  onNavSelect?: (id: ShellNavId) => void
  user?: {
    name?: string
    email?: string
    avatar?: string | null
    rank?: string
    xp?: number
    streak?: number
  }
  onSignOut?: () => void
  contextualAction?: React.ReactNode
  rightPanel?: React.ReactNode
  rightPanelOpen?: boolean
  onToggleRightPanel?: () => void
  breadcrumbs?: { label: string; href?: string }[]
  className?: string
}

/**
 * ASCI Authenticated Application Shell
 * 
 * Simple, calm, technical, and ergonomic shell adhering strictly to breakpoints:
 * - Desktop (1440+): Left Sidebar + Top Header + Main Content
 * - Laptop (1024–1439): Left Sidebar + Top Header + Main Content
 * - Tablet (768–1023): Collapsible Sidebar + Top Header
 * - Mobile (320–767): Top Header + Bottom Navigation
 */
export function DashboardShell({
  children,
  activeNavId,
  onNavSelect,
  user = {
    name: "Student",
    rank: "Recruit",
    xp: 0,
  },
  onSignOut,
  contextualAction,
  rightPanel,
  rightPanelOpen = false,
  onToggleRightPanel,
  breadcrumbs,
  className,
}: DashboardShellProps) {
  const pathname = usePathname()
  const router = useRouter()

  // Sidebar collapsed state (desktop / tablet)
  const [isCollapsed, setIsCollapsed] = React.useState(false)
  // Mobile drawer open state
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false)
  // Global search command palette
  const [searchOpen, setSearchOpen] = React.useState(false)

  // Restore sidebar collapse preference from localStorage
  React.useEffect(() => {
    if (typeof window === "undefined") return
    let active = true
    const stored = localStorage.getItem("asci_sidebar_collapsed")
    if (stored === "true") {
      queueMicrotask(() => { if (active) setIsCollapsed(true) })
    }
    return () => { active = false }
  }, [])

  // Close mobile drawer on route change
  React.useEffect(() => {
    let active = true
    queueMicrotask(() => { if (active) setMobileDrawerOpen(false) })
    return () => { active = false }
  }, [pathname])

  const toggleSidebar = React.useCallback(() => {
    setIsCollapsed((prev) => {
      const next = !prev
      if (typeof window !== "undefined") {
        localStorage.setItem("asci_sidebar_collapsed", String(next))
      }
      return next
    })
  }, [])

  // Keyboard shortcut: Cmd+[ or Cmd+B to toggle sidebar, Cmd+K for search
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === "b" || e.key === "[") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        toggleSidebar()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [toggleSidebar])

  // Determine active nav ID based on pathname
  const resolvedActiveId = React.useMemo(() => {
    if (activeNavId) {
      if (activeNavId === "learn") return "courses"
      if (activeNavId === "practice") return "dsa"
      if (activeNavId === "build" || activeNavId === "discover") return "projects"
      return activeNavId
    }
    if (pathname === "/dashboard" || pathname === "/" || pathname === "/home") return "home"
    if (pathname.startsWith("/courses") || pathname.startsWith("/learn") || pathname.startsWith("/paths")) return "courses"
    if (pathname.startsWith("/dsa") || pathname.startsWith("/practice")) return "dsa"
    if (pathname.startsWith("/projects") || pathname.startsWith("/build")) return "projects"
    if (pathname.startsWith("/career") || pathname.startsWith("/jobs") || pathname.startsWith("/internships") || pathname.startsWith("/resume")) return "career"
    if (pathname.startsWith("/community")) return "community"
    if (pathname.startsWith("/applications")) return "applications"
    if (pathname.startsWith("/saved")) return "saved"
    if (pathname.startsWith("/certificates") || pathname.startsWith("/achievements")) return "certificates"
    if (pathname.startsWith("/notifications")) return "notifications"
    if (pathname.startsWith("/profile")) return "profile"
    if (pathname.startsWith("/settings")) return "settings"
    return "home"
  }, [activeNavId, pathname])

  const currentNavLabel = React.useMemo(() => {
    const all = [...PRIMARY_SHELL_NAV, ...SECONDARY_SHELL_NAV, { id: "settings" as ShellNavId, label: "Settings", href: "/settings", icon: Settings }, { id: "profile" as ShellNavId, label: "Profile", href: "/profile", icon: User }]
    const item = all.find((n) => n.id === resolvedActiveId)
    return item?.label || "Home"
  }, [resolvedActiveId])

  const handleNavClick = (item: NavItemConfig) => {
    setMobileDrawerOpen(false)
    if (onNavSelect) {
      onNavSelect(item.id)
    } else {
      router.push(item.href)
    }
  }

  // Breadcrumbs rule: Do NOT display breadcrumbs on simple dashboard pages
  const isSimpleDashboard = pathname === "/dashboard" || pathname === "/" || pathname === "/home"
  const showBreadcrumbs = !isSimpleDashboard && breadcrumbs && breadcrumbs.length > 1

  return (
    <TooltipProvider delayDuration={150}>
      <div className={cn("min-h-screen bg-[var(--ds-canvas)] text-[var(--ds-text)] flex antialiased", className)}>
        {/* Global Search Dialog */}
        <SearchCommandDialog open={searchOpen} onOpenChange={setSearchOpen} />

        {/* Mobile Backdrop Overlay */}
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs md:hidden"
            onClick={() => setMobileDrawerOpen(false)}
            aria-hidden="true"
          />
        )}

        {/* ══════════════════════════════════════════════════════
            SIDEBAR (Desktop Fixed / Tablet Collapsible / Mobile Drawer)
        ══════════════════════════════════════════════════════ */}
        <aside
          data-slot="dashboard-sidebar"
          aria-label="Application Navigation"
          className={cn(
            "fixed top-0 left-0 h-screen z-40 border-r border-[var(--ds-border)] bg-[var(--ds-surface)] flex flex-col justify-between shrink-0 transition-[width,transform] duration-200 ease-in-out select-none",
            isCollapsed ? "w-[68px]" : "w-64",
            mobileDrawerOpen ? "translate-x-0 shadow-2xl z-50 max-w-[80vw]" : "-translate-x-full md:translate-x-0"
          )}
        >
          {/* Top Brand Header + Toggle */}
          <div className="h-14 border-b border-border/70 px-3.5 flex items-center justify-between shrink-0">
            <Link
              href="/"
              onClick={() => setMobileDrawerOpen(false)}
              className="flex items-center gap-2.5 overflow-hidden"
              title="ASCI Academy"
            >
              <AsciLogo size={26} showText={!isCollapsed} showBadge={false} />
            </Link>

            {/* Desktop / Tablet Collapse Trigger */}
            <button
              type="button"
              onClick={toggleSidebar}
              className="hidden md:inline-flex p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors cursor-pointer"
              title={isCollapsed ? "Expand sidebar (⌘[)" : "Collapse sidebar (⌘[)"}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {isCollapsed ? <PanelLeft className="size-4" /> : <PanelLeftClose className="size-4" />}
            </button>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(false)}
              className="md:hidden p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary cursor-pointer"
              aria-label="Close sidebar"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Nav List: Primary + Secondary */}
          <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-6 custom-scrollbar">
            {/* Primary Section */}
            <div className="space-y-1">
              {!isCollapsed && (
                <div className="px-2.5 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/70 font-medium">
                  Primary
                </div>
              )}
              {PRIMARY_SHELL_NAV.map((item) => {
                const isActive = resolvedActiveId === item.id
                const Icon = item.icon

                const content = (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer group relative",
                      isActive
                        ? "bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] font-semibold border border-[var(--ds-border)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60 border border-transparent",
                      isCollapsed && "justify-center px-0 py-1.5 border-transparent bg-transparent"
                    )}
                  >
                    {/* Subtle active accent indicator bar */}
                    {isActive && !isCollapsed && (
                      <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full bg-[var(--ds-primary)]" />
                    )}

                    {/* Redesigned Icon Badge Container */}
                    <div
                      className={cn(
                        "rounded-lg flex items-center justify-center shrink-0 transition-all duration-150",
                        isCollapsed ? "size-9" : "size-7",
                        isActive
                          ? "bg-[var(--ds-primary)] text-white"
                          : "bg-secondary/60 text-muted-foreground group-hover:bg-secondary group-hover:text-foreground group-hover:scale-105"
                      )}
                    >
                      <Icon
                        className={cn(
                          "shrink-0 transition-transform duration-150",
                          isCollapsed ? "size-4" : "size-3.5",
                          isActive ? "stroke-[2.2]" : "group-hover:scale-105"
                        )}
                      />
                    </div>

                    {!isCollapsed && (
                      <span className={cn("truncate tracking-tight flex-1 text-left", isActive ? "text-[var(--ds-primary-text)] font-semibold" : "text-foreground/90")}>
                        {item.label}
                      </span>
                    )}

                    {!isCollapsed && item.badge !== undefined && (
                      <span className="ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-secondary text-muted-foreground border border-border/60">
                        {item.badge}
                      </span>
                    )}

                    {/* Notification badge */}
                    {item.hasNotification && (
                      <span
                        className={cn(
                          "size-1.5 rounded-full bg-[var(--ds-primary)] shrink-0",
                          isCollapsed ? "absolute top-1.5 right-1.5" : "ml-auto"
                        )}
                        aria-label="New update"
                      />
                    )}
                  </button>
                )

                if (isCollapsed) {
                  return (
                    <Tooltip key={item.id}>
                      <TooltipTrigger asChild>{content}</TooltipTrigger>
                      <TooltipContent side="right" sideOffset={12}>
                        <span className="font-semibold text-xs">{item.label}</span>
                      </TooltipContent>
                    </Tooltip>
                  )
                }

                return content
              })}
            </div>

            {/* Secondary Section */}
            <div className="space-y-1 pt-4 border-t border-border/60">
              {!isCollapsed && (
                <div className="px-2.5 pb-1.5 text-[10px] font-mono uppercase tracking-wider text-muted-foreground/70 font-medium">
                  Secondary
                </div>
              )}
              {SECONDARY_SHELL_NAV.map((item) => {
                const isActive = resolvedActiveId === item.id
                const Icon = item.icon

                const content = (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={cn(
                      "w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer group relative",
                      isActive
                        ? "bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] font-semibold border border-[var(--ds-border)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60 border border-transparent",
                      isCollapsed && "justify-center px-0 py-1.5 border-transparent bg-transparent"
                    )}
                  >
                    {/* Subtle active accent bar */}
                    {isActive && !isCollapsed && (
                      <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full bg-[var(--ds-primary)]" />
                    )}

                    {/* Redesigned Icon Badge Container */}
                    <div
                      className={cn(
                        "rounded-lg flex items-center justify-center shrink-0 transition-all duration-150",
                        isCollapsed ? "size-9" : "size-7",
                        isActive
                          ? "bg-[var(--ds-primary)] text-white"
                          : "bg-secondary/60 text-muted-foreground group-hover:bg-secondary group-hover:text-foreground group-hover:scale-105"
                      )}
                    >
                      <Icon
                        className={cn(
                          "shrink-0 transition-transform duration-150",
                          isCollapsed ? "size-4" : "size-3.5",
                          isActive ? "stroke-[2.2]" : "group-hover:scale-105"
                        )}
                      />
                    </div>

                    {!isCollapsed && (
                      <span className={cn("truncate tracking-tight flex-1 text-left", isActive ? "text-[var(--ds-primary-text)] font-semibold" : "text-foreground/90")}>
                        {item.label}
                      </span>
                    )}

                    {!isCollapsed && item.badge !== undefined && (
                      <span className="ml-auto px-1.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-secondary text-muted-foreground border border-border/60">
                        {item.badge}
                      </span>
                    )}
                  </button>
                )

                if (isCollapsed) {
                  return (
                    <Tooltip key={item.id}>
                      <TooltipTrigger asChild>{content}</TooltipTrigger>
                      <TooltipContent side="right" sideOffset={12}>
                        <span className="font-semibold text-xs">{item.label}</span>
                      </TooltipContent>
                    </Tooltip>
                  )
                }

                return content
              })}
            </div>
          </div>

          {/* Bottom Section: Settings & Profile */}
          <div className="p-2 border-t border-border/70 shrink-0 space-y-1.5 bg-secondary/15">
            {/* Settings link */}
            {(() => {
              const isActive = resolvedActiveId === "settings"
              const settingsBtn = (
                <Link
                  href="/settings"
                  onClick={() => setMobileDrawerOpen(false)}
                  className={cn(
                    "flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-all duration-150 group relative cursor-pointer",
                    isActive
                      ? "bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] font-semibold border border-[var(--ds-border)]"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/60 border border-transparent",
                    isCollapsed && "justify-center px-0 py-1.5 border-transparent bg-transparent"
                  )}
                >
                  {isActive && !isCollapsed && (
                    <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full bg-[var(--ds-primary)]" />
                  )}
                  <div
                    className={cn(
                      "rounded-lg flex items-center justify-center shrink-0 transition-all duration-150",
                      isCollapsed ? "size-9" : "size-7",
                      isActive
                        ? "bg-[var(--ds-primary)] text-white"
                        : "bg-secondary/60 text-muted-foreground group-hover:bg-secondary group-hover:text-foreground group-hover:scale-105"
                    )}
                  >
                    <Settings className={cn("shrink-0", isCollapsed ? "size-4" : "size-3.5", isActive ? "stroke-[2.2]" : "")} />
                  </div>
                  {!isCollapsed && <span className="truncate flex-1">Settings</span>}
                </Link>
              )

              if (isCollapsed) {
                return (
                  <Tooltip>
                    <TooltipTrigger asChild>{settingsBtn}</TooltipTrigger>
                    <TooltipContent side="right" sideOffset={12}>
                      <span className="font-semibold text-xs">Settings</span>
                    </TooltipContent>
                  </Tooltip>
                )
              }
              return settingsBtn
            })()}

            {/* Profile Card / Quick Menu */}
            <div
              className={cn(
                "flex items-center justify-between gap-2 p-1.5 rounded-lg border border-border/60 bg-card",
                isCollapsed && "justify-center p-1"
              )}
            >
              <Link
                href="/profile"
                onClick={() => setMobileDrawerOpen(false)}
                className="flex items-center gap-2 min-w-0 flex-1 hover:opacity-85 transition-opacity"
                title="View Profile"
              >
                <div className="size-7 rounded-full bg-[var(--ds-primary-soft)] border border-[var(--ds-border)] flex items-center justify-center text-xs font-semibold text-[var(--ds-primary-text)] shrink-0 overflow-hidden">
                  {user.avatar ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={user.avatar} alt={user.name || "Student"} className="size-full object-cover" />
                  ) : (
                    <span>{(user.name || "S").charAt(0).toUpperCase()}</span>
                  )}
                </div>
                {!isCollapsed && (
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-foreground truncate leading-tight">
                      {user.name}
                    </p>
                    <p className="text-[10px] font-mono text-muted-foreground truncate leading-tight mt-0.5">
                      {user.rank} · {user.xp ?? 0} XP
                    </p>
                  </div>
                )}
              </Link>

              {!isCollapsed && onSignOut && (
                <button
                  type="button"
                  onClick={onSignOut}
                  className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-secondary cursor-pointer transition-colors"
                  title="Sign out of account"
                  aria-label="Sign out"
                >
                  <LogOut className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </aside>

        {/* ══════════════════════════════════════════════════════
            MAIN CONTENT AREA
        ══════════════════════════════════════════════════════ */}
        <div
          className={cn(
            "flex-1 flex flex-col min-w-0 transition-[margin-left] duration-200 ease-in-out",
            isCollapsed ? "md:ml-[68px]" : "md:ml-64"
          )}
        >
          {/* Top Header */}
          <header
            data-slot="dashboard-topbar"
            className="sticky top-0 z-30 h-16 border-b border-[var(--ds-border)] bg-white/80 dark:bg-black/80 backdrop-blur-xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 shrink-0"
          >
            {/* Left: Mobile Menu + Breadcrumb / Page Title */}
            <div className="flex items-center gap-3 min-w-0">
              {/* Mobile Drawer Trigger */}
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="md:hidden p-1.5 rounded-lg border border-border/80 bg-card hover:bg-secondary text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
                aria-label="Open navigation menu"
              >
                <Menu className="size-4" />
              </button>

              {/* Mobile Brand Logo */}
              <div className="md:hidden flex items-center shrink-0">
                <Link href="/" className="flex items-center">
                  <AsciLogo size={24} showText={false} showBadge={false} />
                </Link>
              </div>

              {/* Page Title / Breadcrumbs */}
              <div className="flex items-center gap-1.5 min-w-0">
                {showBreadcrumbs ? (
                  <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-muted-foreground min-w-0">
                    <Link href="/" className="hover:text-foreground transition-colors truncate">
                      Home
                    </Link>
                    <ChevronRight className="size-3 text-muted-foreground/50 shrink-0" />
                    {breadcrumbs.map((bc, idx) => (
                      <React.Fragment key={bc.label + idx}>
                        {idx > 0 && <ChevronRight className="size-3 text-muted-foreground/50 shrink-0" />}
                        {bc.href && idx < breadcrumbs.length - 1 ? (
                          <Link href={bc.href} className="hover:text-foreground transition-colors truncate">
                            {bc.label}
                          </Link>
                        ) : (
                          <span className="font-semibold text-foreground truncate">{bc.label}</span>
                        )}
                      </React.Fragment>
                    ))}
                  </nav>
                ) : (
                  <h1 className="text-sm font-semibold text-foreground tracking-tight truncate">
                    {currentNavLabel}
                  </h1>
                )}
              </div>
            </div>

            {/* Center: Global Search Trigger */}
            <div className="flex items-center justify-center flex-1 max-w-md mx-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="w-full h-9 px-4 rounded-full border border-border bg-secondary/35 hover:bg-secondary/70 text-xs text-muted-foreground flex items-center justify-between gap-2 transition-all cursor-pointer group"
                aria-label="Open global search (⌘K)"
              >
                <div className="flex items-center gap-2 truncate">
                  <Search className="size-3.5 shrink-0 group-hover:text-foreground transition-colors" />
                  <span className="truncate hidden sm:inline">
                    Search courses, skills, practice, career...
                  </span>
                  <span className="truncate sm:hidden">Search...</span>
                </div>
                <div className="flex items-center gap-1 px-2 py-0.5 rounded-full border border-border bg-background text-[10px] font-mono text-muted-foreground shrink-0 select-none">
                  <span>⌘K</span>
                </div>
              </button>
            </div>

            {/* Right: Telemetry Badges + Notifications + Theme + Profile Menu */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Quick Streak & XP Badges */}
              <div className="hidden sm:flex items-center gap-1.5 mr-1">
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--ds-primary-soft)] text-[var(--ds-primary-text)] border border-[var(--ds-border)] text-xs font-mono font-semibold" title="Daily Streak Active">
                  <span>{user?.streak ?? 0}d streak</span>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--ds-surface-muted)] text-[var(--ds-text)] border border-[var(--ds-border)] text-xs font-mono font-semibold" title="Total XP">
                  <span>{user?.xp ?? 0} XP</span>
                </div>
              </div>

              {/* Optional Contextual Action Slot */}
              {contextualAction && (
                <div className="hidden lg:flex items-center">{contextualAction}</div>
              )}

              {/* Notifications Dropdown (Latest 5 + View all) */}
              <NotificationDropdown />

              {/* Theme Switcher */}
              <ThemeToggle />

              {/* Profile Avatar Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    className="flex items-center gap-1.5 p-1 rounded-md hover:bg-secondary cursor-pointer transition-colors focus:outline-none"
                    aria-label="Open user profile menu"
                  >
                    <div className="size-7 rounded-full bg-[var(--ds-primary-soft)] border border-[var(--ds-border)] flex items-center justify-center text-xs font-semibold text-[var(--ds-primary-text)] overflow-hidden">
                      {user.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.avatar} alt={user.name || "Student"} className="size-full object-cover" />
                      ) : (
                        <span>{(user.name || "S").charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <ChevronDown className="size-3 text-muted-foreground hidden sm:inline" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 border-border" align="end">
                  <DropdownMenuLabel className="font-normal p-3 pb-2">
                    <p className="text-xs font-semibold text-foreground truncate">{user.name}</p>
                    <p className="text-[11px] text-muted-foreground truncate">{user.email || "student@asci.edu"}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {user.rank}
                      </Badge>
                      <span className="text-[10px] font-mono text-muted-foreground">{user.xp ?? 0} XP</span>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="cursor-pointer">
                      <User className="size-3.5 mr-2" />
                      <span>Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/applications?tab=saved" className="cursor-pointer">
                      <Bookmark className="size-3.5 mr-2" />
                      <span>Saved Items</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/certificates" className="cursor-pointer">
                      <Award className="size-3.5 mr-2" />
                      <span>Certificates</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/settings" className="cursor-pointer">
                      <Settings className="size-3.5 mr-2" />
                      <span>Account Settings</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {onSignOut ? (
                    <DropdownMenuItem onClick={onSignOut} className="text-destructive cursor-pointer">
                      <LogOut className="size-3.5 mr-2" />
                      <span>Sign Out</span>
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem asChild>
                      <Link href="/logout" className="text-destructive cursor-pointer">
                        <LogOut className="size-3.5 mr-2" />
                        <span>Sign Out</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* ══════════════════════════════════════════════════════
              MAIN CONTENT CONTAINER (Controlled Width)
          ══════════════════════════════════════════════════════ */}
          <main className="flex-1 flex overflow-x-hidden">
            <div className="flex-1 min-w-0">
              <div className="w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-8 transition-opacity duration-150 ease-out">
                {children}
              </div>
            </div>

            {/* Optional Contextual Right Panel */}
            {rightPanel && rightPanelOpen && (
              <aside
                data-slot="dashboard-right-panel"
                className="hidden xl:block w-80 2xl:w-96 border-l border-border bg-card/50 p-6 overflow-y-auto shrink-0"
              >
                {rightPanel}
              </aside>
            )}
          </main>
        </div>
      </div>
    </TooltipProvider>
  )
}
