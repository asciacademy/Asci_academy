"use client"

import React, { createContext, useContext, useState, useCallback, useEffect } from "react"
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react"
import { cn } from "@/lib/utils"

export interface ConciseToastItem {
  id: string
  message: string // e.g. "Project saved.", "Opportunity added to applications."
  type?: "success" | "info" | "error"
  duration?: number
}

interface ConciseToastContextType {
  toast: (message: string, type?: "success" | "info" | "error", duration?: number) => void
  success: (message: string) => void
  error: (message: string) => void
  info: (message: string) => void
}

const ConciseToastContext = createContext<ConciseToastContextType | undefined>(undefined)

// Global event bus for non-react calls
const TOAST_EVENT = "asci:concise-toast"

export function showConciseToast(message: string, type: "success" | "info" | "error" = "success") {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(TOAST_EVENT, { detail: { message, type } }))
  }
}

export function ConciseToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ConciseToastItem[]>([])

  const addToast = useCallback(
    (message: string, type: "success" | "info" | "error" = "success", duration: number = 2200) => {
      const id = Math.random().toString(36).slice(2, 9)
      const newToast: ConciseToastItem = { id, message, type, duration }

      setToasts((prev) => [...prev.slice(-2), newToast]) // keep at most 3

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id))
      }, duration)
    },
    []
  )

  useEffect(() => {
    const handleEvent = (e: Event) => {
      const customEvent = e as CustomEvent<{ message: string; type?: "success" | "info" | "error" }>
      if (customEvent.detail) {
        addToast(customEvent.detail.message, customEvent.detail.type || "success")
      }
    }

    window.addEventListener(TOAST_EVENT, handleEvent)
    return () => window.removeEventListener(TOAST_EVENT, handleEvent)
  }, [addToast])

  const success = useCallback((message: string) => addToast(message, "success"), [addToast])
  const error = useCallback((message: string) => addToast(message, "error"), [addToast])
  const info = useCallback((message: string) => addToast(message, "info"), [addToast])

  return (
    <ConciseToastContext.Provider value={{ toast: addToast, success, error, info }}>
      {children}

      {/* Floating Container (Bottom Right) */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              "pointer-events-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border shadow-lg backdrop-blur-md select-none transition-all duration-150 animate-in slide-in-from-bottom-2 fade-in",
              t.type === "success" && "bg-card/95 border-primary/30 text-foreground",
              t.type === "error" && "bg-card/95 border-destructive/30 text-foreground",
              t.type === "info" && "bg-card/95 border-primary/30 text-foreground"
            )}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              {t.type === "success" && <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />}
              {t.type === "error" && <AlertCircle className="w-4 h-4 text-destructive shrink-0" />}
              {t.type === "info" && <Info className="w-4 h-4 text-primary shrink-0" />}
              <span className="text-xs font-semibold text-foreground truncate">{t.message}</span>
            </div>

            <button
              type="button"
              onClick={() => setToasts((prev) => prev.filter((item) => item.id !== t.id))}
              className="p-0.5 rounded-md text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              aria-label="Dismiss toast"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </ConciseToastContext.Provider>
  )
}

export function useConciseToast() {
  const context = useContext(ConciseToastContext)
  if (!context) {
    return {
      toast: showConciseToast,
      success: (msg: string) => showConciseToast(msg, "success"),
      error: (msg: string) => showConciseToast(msg, "error"),
      info: (msg: string) => showConciseToast(msg, "info"),
    }
  }
  return context
}
