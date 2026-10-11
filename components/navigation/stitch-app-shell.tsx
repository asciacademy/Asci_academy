"use client"

import React, { useState } from "react"
import { StitchSidebar } from "@/components/navigation/stitch-sidebar"
import { StitchHeader } from "@/components/navigation/stitch-header"

interface StitchAppShellProps {
  children: React.ReactNode
  className?: string
  activeNav?: string
}

export function StitchAppShell({ children, className = "", activeNav }: StitchAppShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-surface dark:bg-background text-on-surface">
      {/* Desktop Persistent Left Sidebar */}
      <StitchSidebar className="hidden lg:flex" />

      {/* Mobile Sidebar Overlay Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={() => setSidebarOpen(false)}
          />
          <StitchSidebar
            className="w-72 max-w-[85vw] shadow-2xl animate-in slide-in-from-left duration-200"
            onClose={() => setSidebarOpen(false)}
          />
        </div>
      )}

      {/* Top Header */}
      <StitchHeader onToggleSidebar={() => setSidebarOpen((prev) => !prev)} />

      {/* Main Dynamic Viewport Container */}
      <div className="lg:pl-64 pt-16 min-h-screen flex flex-col">
        <main className={`flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-10 ${className}`}>
          {children}
        </main>
      </div>
    </div>
  )
}
