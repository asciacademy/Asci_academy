"use client"

import React, { useState } from "react"
import {
  Globe,
  Sparkles,
  Bell,
  Check,
  ShieldCheck,
  FolderGit2,
  Award,
} from "lucide-react"

export interface PortfolioSectionProps {
  className?: string
}

export function PortfolioSection({ className = "" }: PortfolioSectionProps) {
  const [notified, setNotified] = useState(false)

  const handleNotifyMe = () => {
    setNotified(true)
    setTimeout(() => setNotified(false), 3000)
  }

  return (
    <div
      data-testid="career-portfolio-section"
      className={`rounded-3xl border border-dashed border-border/80 bg-card/60 p-8 sm:p-12 lg:p-16 text-center max-w-2xl mx-auto space-y-6 ${className}`}
    >
      {/* Icon */}
      <div className="w-16 h-16 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-inner">
        <Globe className="w-8 h-8" />
      </div>

      {/* Main Copy strictly honoring user requirement */}
      <div className="space-y-2">
        <span className="px-3 py-1 rounded-full bg-secondary text-muted-foreground text-xs font-mono font-semibold border border-border/60 inline-block">
          Future-Ready Developer Profile
        </span>
        <h2 className="text-2xl sm:text-3xl font-sans font-bold font-normal text-foreground">
          Portfolio builder — Coming soon
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-md mx-auto">
          We are engineering an authenticated portfolio generator with custom subdomains, verifiable cryptographic certificate embeds, and automated GitHub code proof indexing.
        </p>
      </div>

      {/* Feature teaser badges */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-secondary/40 border border-border/60 text-xs font-mono text-muted-foreground">
          <ShieldCheck className="w-3.5 h-3.5 text-primary" />
          <span>Verifiable Credentials</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-secondary/40 border border-border/60 text-xs font-mono text-muted-foreground">
          <FolderGit2 className="w-3.5 h-3.5 text-primary" />
          <span>GitHub Code Proofs</span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-secondary/40 border border-border/60 text-xs font-mono text-muted-foreground">
          <Globe className="w-3.5 h-3.5 text-indigo-500" />
          <span>Custom asci.dev/name Domain</span>
        </div>
      </div>

      {/* Action: Early access notify */}
      <div className="pt-4">
        <button
          type="button"
          onClick={handleNotifyMe}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold shadow-xs transition-colors cursor-pointer"
        >
          {notified ? (
            <>
              <Check className="w-4 h-4 text-sky-300" />
              <span>You&apos;re on the Early Access list!</span>
            </>
          ) : (
            <>
              <Bell className="w-4 h-4" />
              <span>Notify Me When Ready</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
