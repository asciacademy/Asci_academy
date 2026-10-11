"use client"

import React, { forwardRef } from "react"
import { cn } from "@/lib/utils"
import { Icons } from "../icons"

export interface ProductCardProps extends React.HTMLAttributes<HTMLDivElement> {
  instrumentName: string
  title: string
  subtitle: string
  statusText?: string
  capabilities: string[]
  previewSnippet?: React.ReactNode
  href?: string
}

/**
 * ============================================================================
 * PRODUCT CARD (Platform Interactive Instrument)
 * ============================================================================
 * Distinct appearance:
 * - Instrument workbench framing
 * - Mini interactive preview container or status viewport
 * - Focus on capabilities of the engine (e.g. Socratic Hinting, Memory Visualizer)
 * - Deterministic status indicator
 */
export const ProductCard = forwardRef<HTMLDivElement, ProductCardProps>(
  (
    {
      instrumentName,
      title,
      subtitle,
      statusText = "DETERMINISTIC",
      capabilities,
      previewSnippet,
      href = "#",
      className,
      ...props
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "group relative flex flex-col justify-between rounded-[12px] p-6 sm:p-7 transition-all duration-200",
          // Light Mode
          "bg-white border border-pearl-border hover:border-action-sapphire/40",
          // Dark Mode
          "dark:bg-obsidian-surface dark:border-obsidian-border dark:hover:border-action-sapphire/50",
          className
        )}
        {...props}
      >
        <div>
          {/* Top Status & Instrument Label */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] font-bold text-action-sapphire">
              {instrumentName}
            </span>
            <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] dark:bg-obsidian border border-pearl-border dark:border-obsidian-border font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
              <span className="h-1.5 w-1.5 rounded-full bg-action-sapphire" />
              <span>{statusText}</span>
            </div>
          </div>

          {/* Heading */}
          <h3 className="font-ui text-[20px] font-semibold text-obsidian dark:text-pearl tracking-[-0.02em] leading-[1.25]">
            {title}
          </h3>
          <p className="mt-2 font-ui text-[14px] leading-[1.55] text-[#475569] dark:text-[#94A3B8]">
            {subtitle}
          </p>

          {/* Optional Code / State Viewport Snippet */}
          {previewSnippet && (
            <div className="my-5 rounded-[8px] bg-obsidian text-pearl p-3.5 border border-obsidian-border font-mono text-[12px] overflow-hidden">
              {previewSnippet}
            </div>
          )}

          {/* Capabilities List */}
          <div className="mt-4 space-y-2">
            {capabilities.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-[13px] text-[#334155] dark:text-[#CBD5E1]">
                <Icons.CheckCircle size="micro" color="sapphire" className="mt-0.5" />
                <span className="font-ui">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-pearl-border/60 dark:border-obsidian-border/50 flex items-center justify-between">
          <span className="font-mono text-[11px] text-[#64748B] dark:text-[#64748B]">
            Interactive Module
          </span>
          <a
            href={href}
            className="inline-flex items-center gap-1.5 font-ui text-[13px] font-medium text-action-sapphire hover:text-brand-sapphire group-hover:translate-x-0.5 transition-all"
          >
            <span>Explore Instrument</span>
            <Icons.ArrowRight size="small" />
          </a>
        </div>
      </div>
    )
  }
)
ProductCard.displayName = "ProductCard"
