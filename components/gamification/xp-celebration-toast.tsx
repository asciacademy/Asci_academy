"use client"

import React, { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Award, X } from "lucide-react"

export interface XpCelebrationData {
  amount: number
  reason: string
  badgeTitle?: string
}

export function XpCelebrationToast() {
  const [toastData, setToastData] = useState<XpCelebrationData | null>(null)

  useEffect(() => {
    const handleEvent = (event: any) => {
      if (event.detail && typeof event.detail.amount === "number") {
        setToastData({
          amount: event.detail.amount,
          reason: event.detail.reason || "Progress Milestone Achieved",
          badgeTitle: event.detail.badgeTitle,
        })
      }
    }

    window.addEventListener("asci-award-xp", handleEvent)
    return () => window.removeEventListener("asci-award-xp", handleEvent)
  }, [])

  useEffect(() => {
    if (!toastData) return
    const timer = setTimeout(() => {
      setToastData(null)
    }, 3500)
    return () => clearTimeout(timer)
  }, [toastData])

  return (
    <AnimatePresence>
      {toastData && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          className="fixed bottom-6 right-6 z-50 pointer-events-auto"
          role="status"
          aria-live="polite"
        >
          <div className="relative overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-[#0F172A] shadow-lg dark:border-[#232D3F] dark:bg-[#111722] dark:text-white max-w-sm flex items-center gap-3">
            {/* Clean Icon Medallion */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0D6EFD] dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]">
              {toastData.badgeTitle ? (
                <Trophy className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Award className="h-4 w-4" aria-hidden="true" />
              )}
            </div>

            {/* Message Body */}
            <div className="flex-1 min-w-0 pr-1">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-xs font-bold text-[#0D6EFD]">
                  +{toastData.amount} XP
                </span>
                <span className="text-[10px] font-mono text-[#667085] dark:text-[#A7B0BF] uppercase tracking-wider">
                  Awarded
                </span>
              </div>
              <p className="text-xs font-medium text-[#667085] dark:text-[#A7B0BF] truncate mt-0.5">
                {toastData.badgeTitle
                  ? `Badge: ${toastData.badgeTitle}`
                  : toastData.reason}
              </p>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setToastData(null)}
              aria-label="Dismiss XP notification"
              className="p-1 text-[#667085] hover:text-[#0F172A] dark:hover:text-white transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
