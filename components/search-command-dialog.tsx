"use client"

import * as React from "react"
import { SearchOverlay } from "@/components/search/search-overlay"

export interface SearchCommandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

/**
 * Global Search Command Dialog
 * Wraps the premium SearchOverlay and ensures full backward compatibility with Navbar,
 * DashboardShell, and global Ctrl/Cmd + K keyboard shortcuts.
 */
export function SearchCommandDialog({ open, onOpenChange }: SearchCommandDialogProps) {
  // Global ⌘K / Ctrl+K keyboard shortcut
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <SearchOverlay
      isOpen={open}
      onClose={() => onOpenChange(false)}
    />
  )
}
