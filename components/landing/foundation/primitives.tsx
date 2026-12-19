"use client"

import React, { forwardRef } from "react"
import Link from "next/link"
import { Search as SearchIcon, Loader2, ArrowRight, CheckCircle2, ChevronRight, Terminal as TerminalIcon } from "lucide-react"
import {
  ASCI_BRAND,
  ASCI_COLORS,
  ASCI_STYLES,
  ASCI_RADIUS,
  ASCI_SHADOWS,
} from "@/lib/asci-design-system"

// ============================================================================
// 1. PAGE GRID CONTAINERS & SECTIONS
// Maximum content width: 1200–1280px (1240px canonical)
// 12-column desktop grid with intentional whitespace
// ============================================================================

export interface LandingContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  wide?: boolean
  asGrid?: boolean
}

export const LandingContainer = forwardRef<HTMLDivElement, LandingContainerProps>(
  ({ className = "", wide = false, asGrid = false, children, ...props }, ref) => {
    const base = wide ? ASCI_STYLES.containerWide : ASCI_STYLES.container
    const gridClasses = asGrid
      ? "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8"
      : ""
    return (
      <div ref={ref} className={`${base} ${gridClasses} ${className}`} {...props}>
        {children}
      </div>
    )
  }
)
LandingContainer.displayName = "LandingContainer"
export const AsciContainer = LandingContainer

export interface LandingSectionProps extends React.HTMLAttributes<HTMLElement> {
  compact?: boolean
  variant?: "default" | "secondary" | "dark" | "white"
  bgWhite?: boolean
}

export const LandingSection = forwardRef<HTMLElement, LandingSectionProps>(
  ({ className = "", compact = false, variant = "default", bgWhite = false, children, ...props }, ref) => {
    let sectionStyle = compact ? ASCI_STYLES.sectionCompact : ASCI_STYLES.section
    if (variant === "secondary") sectionStyle = ASCI_STYLES.sectionSecondary
    else if (variant === "dark") sectionStyle = ASCI_STYLES.sectionDark
    else if (variant === "white" || bgWhite) sectionStyle = "py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#E7E7E3]"

    return (
      <section ref={ref} className={`${sectionStyle} ${className}`} {...props}>
        {children}
      </section>
    )
  }
)
LandingSection.displayName = "LandingSection"
export const AsciSection = LandingSection

// ============================================================================
// 2. SECTION HEADER (Editorial Instrument Serif + Technical JetBrains Mono Eyebrow)
// ============================================================================

export interface LandingSectionHeaderProps {
  eyebrow: string
  headline: string
  supportingText: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
  align?: "left" | "center" | "split"
  dark?: boolean
  className?: string
}

export function LandingSectionHeader({
  eyebrow,
  headline,
  supportingText,
  action,
  align = "left",
  dark = false,
  className = "",
}: LandingSectionHeaderProps) {
  const eyebrowClass = dark ? "text-[#F59E0B]" : ASCI_STYLES.techLabel
  const headlineClass = dark
    ? "font-sans font-bold text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.08] tracking-[-0.02em] text-[#EDEDED]"
    : ASCI_STYLES.sectionHeading
  const supportingClass = dark ? "text-[#A1A1A1]" : ASCI_STYLES.bodyText

  if (align === "split") {
    return (
      <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 ${className}`}>
        <div className="max-w-3xl space-y-3">
          <div className={eyebrowClass}>{eyebrow}</div>
          <h2 className={headlineClass}>{headline}</h2>
          <p className={supportingClass}>{supportingText}</p>
        </div>

        {action && (
          <div className="shrink-0">
            {action.href ? (
              <Link
                href={action.href}
                className={dark ? ASCI_STYLES.buttonDark : ASCI_STYLES.buttonSecondary}
              >
                <span>{action.label}</span>
                <ArrowRight className="w-4 h-4 text-[#8A8A8A]" />
              </Link>
            ) : (
              <button
                onClick={action.onClick}
                className={dark ? ASCI_STYLES.buttonDark : ASCI_STYLES.buttonSecondary}
              >
                <span>{action.label}</span>
                <ArrowRight className="w-4 h-4 text-[#8A8A8A]" />
              </button>
            )}
          </div>
        )}
      </div>
    )
  }

  const isCenter = align === "center"
  return (
    <div className={`space-y-3 mb-12 sm:mb-16 ${isCenter ? "text-center max-w-2xl mx-auto" : "max-w-3xl"} ${className}`}>
      <div className={eyebrowClass}>{eyebrow}</div>
      <h2 className={headlineClass}>{headline}</h2>
      <p className={supportingClass}>{supportingText}</p>

      {action && (
        <div className={`pt-2 ${isCenter ? "flex justify-center" : ""}`}>
          {action.href ? (
            <Link
              href={action.href}
              className={dark ? ASCI_STYLES.buttonDark : ASCI_STYLES.buttonSecondary}
            >
              <span>{action.label}</span>
              <ArrowRight className="w-4 h-4 text-[#8A8A8A]" />
            </Link>
          ) : (
            <button
              onClick={action.onClick}
              className={dark ? ASCI_STYLES.buttonDark : ASCI_STYLES.buttonSecondary}
            >
              <span>{action.label}</span>
              <ArrowRight className="w-4 h-4 text-[#8A8A8A]" />
            </button>
          )}
        </div>
      )}
    </div>
  )
}
export const AsciSectionHeader = LandingSectionHeader

// ============================================================================
// 3. BUTTONS (STRICTLY 8–10px radius: rounded-[9px]. Never full pill!)
// ============================================================================

export interface LandingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "ghost" | "dark" | "icon"
  isLoading?: boolean
  href?: string
}

export const LandingButton = forwardRef<HTMLButtonElement, LandingButtonProps>(
  ({ variant = "primary", isLoading = false, children, className = "", href, disabled, ...props }, ref) => {
    let baseClass = ASCI_STYLES.buttonPrimary
    if (variant === "secondary") baseClass = ASCI_STYLES.buttonSecondary
    if (variant === "accent") baseClass = ASCI_STYLES.buttonAccent
    if (variant === "ghost") baseClass = ASCI_STYLES.buttonGhost
    if (variant === "dark") baseClass = ASCI_STYLES.buttonDark
    if (variant === "icon") {
      baseClass =
        "w-9 h-9 rounded-[9px] bg-[#FFFFFF] hover:bg-[#F7F7F5] text-[#151515] border border-[#E7E7E3] flex items-center justify-center transition-all duration-150 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
    }

    const content = (
      <>
        {isLoading && <Loader2 className="w-4 h-4 animate-spin text-current" />}
        {children}
      </>
    )

    if (href && !disabled) {
      return (
        <Link href={href} className={`${baseClass} ${className}`}>
          {content}
        </Link>
      )
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`${baseClass} ${className}`}
        {...props}
      >
        {content}
      </button>
    )
  }
)
LandingButton.displayName = "LandingButton"
export const AsciButton = LandingButton

// ============================================================================
// 4. CARDS & FEATURE CONTAINERS (Cards: 12–16px, Large Containers: 20px)
// ============================================================================

export interface LandingCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "subtle" | "interactive" | "terminal" | "feature" | "featureDark"
}

export const LandingCard = forwardRef<HTMLDivElement, LandingCardProps>(
  ({ variant = "default", className = "", children, ...props }, ref) => {
    let base = ASCI_STYLES.card
    if (variant === "subtle") base = ASCI_STYLES.cardSubtle
    if (variant === "interactive") base = ASCI_STYLES.cardInteractive
    if (variant === "terminal") base = ASCI_STYLES.terminal
    if (variant === "feature") base = ASCI_STYLES.featureContainer
    if (variant === "featureDark") base = ASCI_STYLES.featureContainerDark

    return (
      <div ref={ref} className={`${base} ${className}`} {...props}>
        {children}
      </div>
    )
  }
)
LandingCard.displayName = "LandingCard"
export const AsciCard = LandingCard

// ============================================================================
// 5. PILLS & TAGS (STRICTLY RESERVED for tags, status, categories, filters: rounded-full)
// ============================================================================

export interface LandingBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "eyebrow" | "tag" | "status" | "accent" | "dark" | "emerald" | "sapphire" | "violet"
}

export function LandingBadge({ variant = "tag", className = "", children, ...props }: LandingBadgeProps) {
  let base: string = ASCI_STYLES.pillTag
  if (variant === "eyebrow") base = ASCI_STYLES.techLabel
  if (variant === "status") base = ASCI_STYLES.pillStatusActive
  if (variant === "accent") base = ASCI_STYLES.pillAccent
  if (variant === "dark") base = ASCI_STYLES.pillDark
  if (variant === "emerald" || variant === "sapphire") base = "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-[12px] font-mono font-medium text-primary"
  if (variant === "violet") base = "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F5] border border-[#E7E7E3] text-[12px] font-mono font-medium text-[#151515]"

  return (
    <span className={`${base} ${className}`} {...props}>
      {children}
    </span>
  )
}
export const AsciTag = LandingBadge

export function LandingPill({
  variant = "tag",
  className = "",
  children,
  ...props
}: {
  variant?: "tag" | "status" | "accent" | "dark"
} & React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <LandingBadge variant={variant} className={className} {...props}>
      {children}
    </LandingBadge>
  )
}
export const AsciStatusPill = LandingPill

// ============================================================================
// 6. FORM CONTROLS (8px radius, technical monochrome icons)
// ============================================================================

export const LandingInput = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className = "", ...props }, ref) => {
    return <input ref={ref} className={`${ASCI_STYLES.input} ${className}`} {...props} />
  }
)
LandingInput.displayName = "LandingInput"
export const AsciInput = LandingInput

export const LandingSearch = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className = "", ...props }, ref) => {
    return (
      <div className="relative w-full">
        <SearchIcon className="w-4 h-4 text-[#8A8A8A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input ref={ref} className={`${ASCI_STYLES.search} ${className}`} {...props} />
      </div>
    )
  }
)
LandingSearch.displayName = "LandingSearch"
export const AsciSearch = LandingSearch

// ============================================================================
// 7. TABS, PROGRESS, AVATAR, & BRAND LOGO
// ============================================================================

export interface LandingTabsProps {
  tabs: { id: string; label: string; badge?: string }[]
  activeTab: string
  onChange: (id: string) => void
  className?: string
}

export function LandingTabs({ tabs, activeTab, onChange, className = "" }: LandingTabsProps) {
  return (
    <div className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-[10px] bg-[#F7F7F5] border border-[#E7E7E3] ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`px-3 py-1.5 rounded-[8px] text-[13px] font-medium transition-all duration-150 cursor-pointer focus:outline-hidden active:scale-[0.98] flex items-center gap-1.5 ${
              isActive
                ? "bg-[#FFFFFF] text-[#151515] border border-[#E7E7E3] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                : "text-[#666666] hover:text-[#151515] hover:bg-[#FFFFFF]/60"
            }`}
          >
            <span>{tab.label}</span>
            {tab.badge && (
              <span
                className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                  isActive ? "bg-[#151515] text-[#FFFFFF]" : "bg-[#E7E7E3] text-[#666666]"
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
export const AsciTabs = LandingTabs

export function LandingProgress({
  value = 0,
  max = 100,
  className = "",
}: {
  value?: number
  max?: number
  className?: string
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className={`w-full h-1.5 rounded-full bg-[#F7F7F5] border border-[#E7E7E3] overflow-hidden ${className}`}>
      <div
        className="h-full bg-[#F59E0B] rounded-full transition-all duration-300"
        style={{ width: `${percent}%` }}
      />
    </div>
  )
}

export function LandingAvatar({ text = "A", className = "" }: { text?: string; className?: string }) {
  return (
    <div
      className={`w-8 h-8 rounded-[8px] bg-[#151515] text-[#FFFFFF] flex items-center justify-center font-mono font-medium text-[12px] shrink-0 border border-[#262626] ${className}`}
    >
      {text}
    </div>
  )
}

export function LandingLogo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 group cursor-pointer ${className}`}>
      <div className="w-8 h-8 rounded-[8px] bg-[#151515] flex items-center justify-center text-[#FFFFFF] font-mono font-bold text-[13px] border border-[#262626] shadow-[0_1px_2px_rgba(0,0,0,0.1)]">
        A
      </div>
      <div className="flex flex-col">
        <span className="font-sans font-semibold text-[15px] tracking-tight text-[#151515] leading-none group-hover:text-[#F59E0B] transition-colors">
          ASCI Academy
        </span>
        <span className="text-[10.5px] text-[#8A8A8A] font-mono tracking-wider uppercase mt-0.5">
          Software Craft &amp; Intelligence
        </span>
      </div>
    </Link>
  )
}
export const AsciLogo = LandingLogo

export function LandingNavItem({
  label,
  href,
  isActive = false,
}: {
  label: string
  href: string
  isActive?: boolean
}) {
  return (
    <Link
      href={href}
      className={`px-3 py-1.5 rounded-[8px] text-[13.5px] font-medium transition-all duration-150 ${
        isActive
          ? "text-[#151515] bg-[#F7F7F5] border border-[#E7E7E3]"
          : "text-[#666666] hover:text-[#151515] hover:bg-[#F7F7F5]"
      }`}
    >
      {label}
    </Link>
  )
}

// ============================================================================
// 8. TECHNICAL PRODUCT UI FRAMES (Editorial + Product + Engineering)
// ============================================================================

export interface AsciCodeTerminalProps {
  filename?: string
  code: string
  language?: string
  className?: string
}

export function AsciCodeTerminal({
  filename = "solution.rs",
  code,
  language = "rust",
  className = "",
}: AsciCodeTerminalProps) {
  return (
    <div className={`${ASCI_STYLES.terminal} ${className}`}>
      <div className={ASCI_STYLES.terminalHeader}>
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-3.5 h-3.5 text-[#8A8A8A]" />
          <span className="font-mono text-[11.5px] text-[#EDEDED]">{filename}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#8A8A8A] px-1.5 py-0.5 rounded-[4px] bg-[#262626]">
            {language}
          </span>
          <div className="w-2 h-2 rounded-full bg-[#0D6EFD]" />
        </div>
      </div>
      <pre className="p-4 sm:p-5 text-[12.5px] leading-[1.65] font-mono text-[#EDEDED] overflow-x-auto selection:bg-[#F59E0B] selection:text-[#151515]">
        <code>{code}</code>
      </pre>
    </div>
  )
}

// ============================================================================
// 9. COMPOUND FOUNDATION CARDS (Opportunity, Course, Path)
// ============================================================================

export interface LandingOpportunityCardProps {
  role: string
  company: string
  packageBand: string
  location: string
  skills: string[]
  isVerified?: boolean
  onApply?: () => void
}

export function LandingOpportunityCard({
  role,
  company,
  packageBand,
  location,
  skills,
  isVerified = true,
  onApply,
}: LandingOpportunityCardProps) {
  return (
    <LandingCard className="flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11.5px] font-mono font-semibold text-[#8A8A8A] uppercase tracking-wider">
            {company}
          </span>
          <span className="font-mono text-[11px] font-medium text-[#151515] px-2.5 py-0.5 rounded-full bg-[#F7F7F5] border border-[#E7E7E3]">
            {packageBand}
          </span>
        </div>

        <div>
          <h3 className="text-[16px] font-semibold text-[#151515] tracking-tight">{role}</h3>
          <span className="text-[12.5px] text-[#666666] font-mono mt-0.5 block">{location}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {skills.map((skill) => (
            <span
              key={skill}
              className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#F7F7F5] text-[#666666] border border-[#E7E7E3]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#E7E7E3] flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-[11.5px] font-mono text-[#151515]">
          <CheckCircle2 className="w-3.5 h-3.5 text-[#0D6EFD]" />
          <span>Verified Role</span>
        </div>

        <button
          onClick={onApply}
          className="text-[12.5px] font-mono font-medium text-[#151515] hover:text-[#F59E0B] flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Apply with Proof</span>
          <ArrowRight className="w-3 h-3 text-[#8A8A8A]" />
        </button>
      </div>
    </LandingCard>
  )
}

export interface LandingCourseCardProps {
  title: string
  track: string
  duration: string
  level: string
  lessonsCount: number
  skills: string[]
  href?: string
}

export function LandingCourseCard({
  title,
  track,
  duration,
  level,
  lessonsCount,
  skills,
  href = "/courses",
}: LandingCourseCardProps) {
  return (
    <LandingCard className="flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-[11.5px] font-mono font-semibold text-[#8A8A8A] uppercase tracking-wider">{track}</span>
          <span className="text-[11px] font-mono text-[#666666] px-2 py-0.5 rounded-full bg-[#F7F7F5] border border-[#E7E7E3]">
            {level}
          </span>
        </div>

        <h3 className="text-[16px] font-semibold text-[#151515] leading-snug tracking-tight">{title}</h3>

        <div className="flex items-center gap-2 text-[12.5px] font-mono text-[#666666]">
          <span>{duration}</span>
          <span>•</span>
          <span>{lessonsCount} Modules</span>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {skills.map((s) => (
            <span key={s} className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-[#F7F7F5] border border-[#E7E7E3] text-[#666666]">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 border-t border-[#E7E7E3] flex items-center justify-between">
        <span className="text-[11.5px] font-mono text-[#666666]">100% Compiler-Backed</span>
        <Link href={href} className="text-[12.5px] font-mono font-medium text-[#151515] hover:text-[#F59E0B] flex items-center gap-1 transition-colors">
          <span>Inspect Track</span>
          <ChevronRight className="w-3.5 h-3.5 text-[#8A8A8A]" />
        </Link>
      </div>
    </LandingCard>
  )
}

export interface LandingPathCardProps {
  number: string
  title: string
  targetRole: string
  timeline: string
  milestones: string[]
  href?: string
}

export function LandingPathCard({
  number,
  title,
  targetRole,
  timeline,
  milestones,
  href = "/courses",
}: LandingPathCardProps) {
  return (
    <LandingCard className="flex flex-col justify-between space-y-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between font-mono">
          <span className="text-[11px] font-bold text-[#151515] px-2 py-0.5 rounded-[6px] bg-[#F7F7F5] border border-[#E7E7E3]">
            TRACK {number}
          </span>
          <span className="text-[12px] text-[#8A8A8A]">{timeline}</span>
        </div>

        <div>
          <h3 className="text-[17px] font-semibold text-[#151515] tracking-tight">{title}</h3>
          <span className="text-[12.5px] font-mono text-[#666666] font-normal block mt-0.5">
            Role: {targetRole}
          </span>
        </div>

        <ul className="space-y-1.5 text-[12.5px] text-[#666666] font-mono pt-1">
          {milestones.map((m, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#151515]" />
              <span>{m}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-[#E7E7E3]">
        <Link
          href={href}
          className="w-full py-2.5 rounded-[9px] bg-[#F7F7F5] hover:bg-[#E7E7E3]/60 text-[#151515] text-[13px] font-medium transition-colors flex items-center justify-center gap-1.5 border border-[#E7E7E3]"
        >
          <span>Enter Track</span>
          <ArrowRight className="w-3.5 h-3.5 text-[#8A8A8A]" />
        </Link>
      </div>
    </LandingCard>
  )
}
