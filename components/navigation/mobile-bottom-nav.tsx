"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Home,
  BookOpen,
  Code2,
  GraduationCap,
  User,
} from "lucide-react"
import { useAuth } from "@/context/auth-context"

function useAuthSafe() {
  try {
    return useAuth()
  } catch {
    return { user: null, profile: null }
  }
}

/**
 * ASCI Authenticated Mobile Bottom Navigation
 * 
 * Strict Ergonomic Architecture:
 * Exactly five primary destinations:
 * 1. Home (/dashboard)
 * 2. Tutorials (/tutorials)
 * 3. Courses (/courses)
 * 4. Practice (/practice)
 * 5. Profile (/profile)
 * 
 * Secondary sections (Career, Community, Saved, Certificates, Settings)
 * live within contextual page menus and the slide-out navigation drawer.
 * 
 * - Active navigation: Action blue with explicit current-page semantics
 * - Safe area insets for iOS/Android home indicators
 * - 48px+ touch targets
 * - Hides on full-screen IDEs and deep exercise views where sticky controls take priority
 */
export function MobileBottomNav() {
  const pathname = usePathname()
  const { user, profile } = useAuthSafe()

  // Mobile bottom nav yields on /, /dashboard* (which renders DashboardShell's role-aware bottom nav), and unauthenticated pages
  if (!user || !pathname || pathname === "/" || pathname.startsWith("/dashboard")) {
    return null
  }

  const avatarUrl = profile?.avatar_url || user?.user_metadata?.avatar_url || user?.user_metadata?.picture || null

  const isDetailPageOrIde =
    (pathname?.startsWith("/competitions/") && pathname.split("/").length > 2) ||
    (pathname?.startsWith("/projects/") && pathname.split("/").length > 2) ||
    (pathname?.startsWith("/career/") && pathname.split("/").length > 2) ||
    (pathname?.startsWith("/courses/") && pathname.split("/").length > 2) ||
     (pathname?.startsWith("/learn/lesson/")) ||
     (pathname?.startsWith("/practice/")) ||
    (pathname?.startsWith("/dsa/problem/")) ||
    (pathname?.startsWith("/dsa/") && pathname.split("/").length > 2)

  if (isDetailPageOrIde) {
    return null
  }

  // Exactly five canonical mobile destinations
  const navItems = [
    {
      id: "home",
      label: "Home",
      href: "/dashboard",
      icon: Home,
      isActive: pathname === "/" || pathname === "/dashboard",
    },
    {
      id: "tutorials",
      label: "Tutorials",
      href: "/tutorials",
      icon: BookOpen,
      isActive: pathname.startsWith("/tutorials") || pathname === "/learn",
    },
    {
      id: "learn",
      label: "Courses",
      href: "/courses",
      icon: GraduationCap,
      isActive:
        pathname.startsWith("/courses") ||
        pathname.startsWith("/paths"),
    },
    {
      id: "practice",
      label: "Practice",
      href: "/practice",
      icon: Code2,
      isActive: pathname.startsWith("/practice") || pathname.startsWith("/dsa"),
    },
    {
      id: "profile",
      label: "Profile",
      href: "/profile",
      icon: User,
      isActive: pathname.startsWith("/profile") || pathname.startsWith("/u/"),
    },
  ]

  return (
    <>
      <div className="h-16 md:hidden" aria-hidden="true" />
      <nav
        aria-label="Mobile Bottom Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--ds-border)] bg-white/85 dark:bg-black/85 px-2 py-1 pb-[calc(env(safe-area-inset-bottom)+0.25rem)] backdrop-blur-xl select-none"
      >
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon
          const active = item.isActive

          return (
            <Link
              key={item.id}
               href={item.href}
               aria-current={active ? "page" : undefined}
              className={`flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 rounded-xl text-[10.5px] transition-colors ${
                active
                  ? "text-[var(--ds-primary-text)] font-semibold"
                  : "text-[var(--ds-text-muted)] font-medium hover:text-[var(--ds-heading)]"
              }`}
            >
              {item.id === "profile" && avatarUrl ? (
                <div
                  className={`size-5 mb-0.5 rounded-full overflow-hidden border transition-transform ${
                    active
                      ? "border-[var(--ds-primary)] ring-2 ring-[var(--ds-primary)]/20 scale-105"
                      : "border-[var(--ds-border)]"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={avatarUrl}
                    alt="Account Profile"
                    className="size-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : (
                <Icon
                  className={`size-5 mb-0.5 transition-all ${
                    active ? "text-[var(--ds-primary-text)] stroke-[2.2]" : "text-[var(--ds-text-muted)]"
                  }`}
                />
              )}

              <span className="truncate max-w-[64px] tracking-tight">{item.label}</span>

              {active && (
                <span className="mt-0.5 size-1 rounded-full bg-[var(--ds-primary-text)]" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
    </>
  )
}
