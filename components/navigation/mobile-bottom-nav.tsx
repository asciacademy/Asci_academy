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

  // Mobile bottom nav is strictly for authenticated users inside the portal
  if (!user || !pathname || pathname === "/") {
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
    <nav
      aria-label="Mobile Bottom Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 border-t border-border backdrop-blur-xl px-2 py-1 pb-[calc(env(safe-area-inset-bottom)+0.25rem)] select-none"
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
              className={`flex-1 flex flex-col items-center justify-center min-h-[48px] py-1 rounded-xl text-[10px] font-medium transition-colors ${
                active
                   ? "text-[#0073E6] dark:text-blue-300 font-semibold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.id === "profile" && avatarUrl ? (
                <div
                  className={`size-5 mb-0.5 rounded-full overflow-hidden border transition-transform ${
                    active
                      ? "border-primary ring-2 ring-primary/20 scale-105"
                      : "border-border/80"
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
                    active ? "text-[#0073E6] dark:text-blue-300 stroke-[2.2]" : "text-muted-foreground"
                  }`}
                />
              )}

              <span className="truncate max-w-[64px] tracking-tight">{item.label}</span>

              {/* Subtle active ASCI indicator dot */}
              {active && (
                  <span className="size-1 rounded-full bg-[#0073E6] mt-0.5" />
              )}
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
