"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Trophy, Clock, Users, ArrowRight, X, Sparkles } from "lucide-react"

export function ContestTickerBar() {
  const [isVisible, setIsVisible] = useState(true)
  
  const [timeLeft, setTimeLeft] = useState({
    hours: 2,
    minutes: 45,
    seconds: 30,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else {
          return { hours: 0, minutes: 0, seconds: 0 }
        }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  if (!isVisible) return null

  const formatNum = (n: number) => n.toString().padStart(2, "0")

  return (
    <aside
      aria-label="Live Contest Alert"
      className="w-full bg-[#112C4D] dark:bg-[#0B1727] border-b border-[#1C4980]/40 text-white py-2 px-3 sm:px-6 relative z-30 transition-all shadow-xs"
    >
      <div className="max-w-[1360px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
        {/* Left Side: Live Badge & Contest Title */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0D6EFD]/20 border border-[#0D6EFD]/40 text-[#60A5FA] font-mono text-[11px] font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] animate-ping" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD]" />
            <span>LIVE CONTEST</span>
          </div>

          <span className="font-semibold text-white/95 hidden sm:inline">
            ASCI Starters Round 184
          </span>
          <span className="text-[#94A3B8] hidden md:inline">•</span>
          <span className="text-[#CBD5E1] font-mono text-[11px] hidden md:inline">
            Rated for Div 1, Div 2, Div 3 &amp; Div 4
          </span>

          <div className="inline-flex items-center gap-1 text-[#94A3B8] font-mono text-[11px] hidden lg:flex">
            <Users className="w-3 h-3 text-[#FFC700]" />
            <span>5,482 Coders Registered</span>
          </div>
        </div>

        {/* Right Side: Live Countdown & Unstop Action Blue CTA */}
        <div className="flex items-center gap-3 sm:gap-4 ml-auto sm:ml-0">
          <div className="flex items-center gap-1.5 font-mono text-[11px] text-white/90 bg-[#163863] border border-[#1C4980] px-2.5 py-1 rounded-[6px]">
            <Clock className="w-3 h-3 text-[#FFC700]" />
            <span className="text-[#94A3B8] hidden sm:inline">Ends in:</span>
            <span className="font-bold text-[#FFC700]">
              {formatNum(timeLeft.hours)}h {formatNum(timeLeft.minutes)}m {formatNum(timeLeft.seconds)}s
            </span>
          </div>

          <Link
            href="/competitions"
            className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[8px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-semibold font-sans text-xs transition-colors shadow-xs active:scale-[0.98]"
          >
            <span>Enter Contest</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>

          <button
            onClick={() => setIsVisible(false)}
            aria-label="Dismiss banner"
            className="text-[#94A3B8] hover:text-white p-1 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </aside>
  )
}
