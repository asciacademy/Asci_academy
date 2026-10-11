"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"
import { Icons } from "../icons"

export interface CredentialCardProps extends React.HTMLAttributes<HTMLDivElement> {
  credentialTitle: string
  trackDiscipline: string
  sha256Hash: string
  credentialId: string
  issuedToArchetype: string
  verifiedCompetencies: string[]
  verificationUrl?: string
}

/**
 * ============================================================================
 * CREDENTIAL CARD (Cryptographic Verification of Mastery)
 * ============================================================================
 * Distinct appearance:
 * - Restrained Imperial Gold accent top rule (2px)
 * - Cryptographic SHA-256 fingerprint string in JetBrains Mono
 * - Tamper-evident verification badge
 * - Demonstrable proof of capability, not marketing fluff
 */
export const CredentialCard = forwardRef<HTMLDivElement, CredentialCardProps>(
  (
    {
      credentialTitle,
      trackDiscipline,
      sha256Hash,
      credentialId,
      issuedToArchetype,
      verifiedCompetencies,
      verificationUrl = "#",
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative flex flex-col justify-between rounded-[12px] p-6 sm:p-7 border-t-2 border-t-imperial-gold transition-all duration-200",
          // Light Mode
          "bg-white border-x border-b border-pearl-border hover:border-action-sapphire/40",
          // Dark Mode
          "dark:bg-obsidian-surface dark:border-x-obsidian-border dark:border-b-obsidian-border dark:hover:border-action-sapphire/50",
          className
        )}
        {...props}
      >
        <div>
          {/* Top Seal & Hash */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Icons.ShieldCheck size="small" color="gold" />
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold text-imperial-gold">
                CRYPTOGRAPHICALLY VERIFIED
              </span>
            </div>
            <span className="font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8] [font-feature-settings:'tnum'_1]">
              ID: {credentialId}
            </span>
          </div>

          {/* Title & Track */}
          <h3 className="font-ui text-[20px] font-semibold text-obsidian dark:text-pearl tracking-[-0.015em] leading-[1.3]">
            {credentialTitle}
          </h3>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.04em] text-action-sapphire font-medium">
            {trackDiscipline}
          </p>

          {/* SHA-256 Fingerprint Block */}
          <div className="mt-4 p-3 rounded-[8px] bg-obsidian text-pearl border border-obsidian-border">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] uppercase tracking-[0.04em] mb-1">
              <span>SHA-256 VERIFICATION HASH</span>
              <Icons.Lock size="micro" />
            </div>
            <p className="font-mono text-[11px] text-pearl/90 truncate [font-feature-settings:'tnum'_1]">
              {sha256Hash}
            </p>
          </div>

          {/* Verified Competencies */}
          <div className="mt-4 pt-3 border-t border-pearl-border/60 dark:border-obsidian-border/60">
            <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-[#94A3B8] dark:text-[#64748B] mb-2 font-semibold">
              VERIFIED CORE CAPABILITIES:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {verifiedCompetencies.map((comp, idx) => (
                <span
                  key={idx}
                  className="font-mono text-[11px] px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-obsidian text-[#334155] dark:text-[#CBD5E1] border border-pearl-border dark:border-obsidian-border"
                >
                  {comp}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-pearl-border/60 dark:border-obsidian-border/50 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#64748B]">
            Public Key Ledger
          </span>
          <a
            href={verificationUrl}
            className="inline-flex items-center gap-1.5 font-ui text-[13px] font-medium text-imperial-gold hover:text-amber-600 dark:hover:text-amber-400 group-hover:translate-x-0.5 transition-all"
          >
            <span>Inspect Hash Proof</span>
            <Icons.ExternalLink size="micro" />
          </a>
        </div>
      </div>
    )
  }
)
CredentialCard.displayName = "CredentialCard"
