/**
 * ============================================================================
 * ASCI ACADEMY GLOBAL DESIGN SYSTEM (PHASE 0)
 * Academy of Software Craft & Intelligence
 *
 * Positioning:
 * A practical technology learning and career platform that helps students move
 * from concepts to technical capability through learning, practice, projects,
 * simulations, assessments, and opportunities.
 *
 * Design Philosophy: Editorial + Product + Engineering
 * Character: Intelligent, Precise, Calm, Premium, Technical, Human, Modern, Trustworthy.
 * ============================================================================
 */

export const ASCI_BRAND = {
  name: "ASCI Academy",
  fullName: "Academy of Software Craft & Intelligence",
  shortTagline: "Learn. Practice. Build.",
  positioning:
    "A practical technology learning and career platform that helps students move from concepts to technical capability through learning, practice, projects, simulations, assessments, and opportunities.",
  philosophy: "Editorial + Product + Engineering",
  aestheticTraits: [
    "Intelligent",
    "Precise",
    "Calm",
    "Premium",
    "Technical",
    "Human",
    "Modern",
    "Trustworthy",
  ],
} as const

/**
 * COLOR SYSTEM — Light-First Architecture
 * Proportional Balance:
 * - 80% Neutral (Canvases, Borders, White, Grays)
 * - 15% Dark (Technical sections, Code surfaces, High-contrast anchors)
 * - 80% Neutral (#FFFFFF, #FAFAF8, #171717, #667085, #E6E6E3)
 * - 15% Dark (#111111, #1C1C1C)
 * - 5% Accent (ASCI Orange #F05A00 — strictly restrained to ~5% visual budget)
 */
export const ASCI_COLORS = {
  // Light Canvases
  canvasMain: "#FFFFFF",
  canvasSecondary: "#FAFAF8",
  cardBg: "#FFFFFF",

  // Text Hierarchy
  textPrimary: "#171717",
  textSecondary: "#667085",
  textMuted: "#8C95A6",

  // Borders & Structure
  borderSubtle: "#E6E6E3",
  borderStrong: "#D0D0CB",

  // Primary Accent (ASCI Orange — restrained to ~5% visual budget)
  accentPrimary: "#F05A00",
  accentHighlight: "#D94F00",
  accentSubtle: "rgba(240, 90, 0, 0.08)",
  accentBorder: "rgba(240, 90, 0, 0.25)",

  // Dark Sections & Engineering Surfaces (~15% budget)
  darkSection: "#111111",
  darkSecondary: "#1C1C1C",
  darkBorder: "#2A2A2A",
  darkTextPrimary: "#EDEDED",
  darkTextSecondary: "#A1A1A1",
  darkTextMuted: "#666666",

  // Status & Utility Colors
  statusSuccess: "#10B981",
  statusError: "#EF4444",
  statusInfo: "#667085",
} as const

/**
 * TYPOGRAPHY HIERARCHY & SCALES
 * Unified single font family: Inter
 * Technical/Code: JetBrains Mono / monospace
 */
export const ASCI_TYPOGRAPHY = {
  fonts: {
    display: "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    body: "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    tech: "var(--font-jetbrains-mono), Menlo, Monaco, Consolas, monospace",
  },
  scale: {
    desktop: {
      hero: {
        fontSize: "clamp(48px, 4.5vw, 56px)",
        lineHeight: "1.12",
        letterSpacing: "-0.025em",
        fontWeight: "700",
      },
      sectionHeading: {
        fontSize: "clamp(32px, 3vw, 38px)",
        lineHeight: "1.20",
        letterSpacing: "-0.02em",
        fontWeight: "700",
      },
      subheading: {
        fontSize: "clamp(20px, 1.8vw, 24px)",
        lineHeight: "1.35",
        letterSpacing: "-0.015em",
        fontWeight: "500",
      },
      cardHeading: {
        fontSize: "19px",
        lineHeight: "1.30",
        letterSpacing: "-0.01em",
        fontWeight: "600",
      },
      body: {
        fontSize: "16px",
        lineHeight: "1.55",
        letterSpacing: "normal",
        fontWeight: "400",
      },
      bodySmall: {
        fontSize: "14px",
        lineHeight: "1.50",
        fontWeight: "400",
      },
      metadata: {
        fontSize: "13.5px",
        lineHeight: "1.40",
        letterSpacing: "0.01em",
        fontWeight: "500",
      },
      techLabel: {
        fontSize: "12px",
        lineHeight: "1.4",
        letterSpacing: "0.04em",
        fontWeight: "600",
      },
    },
    mobile: {
      hero: {
        fontSize: "clamp(36px, 8vw, 44px)",
        lineHeight: "1.15",
        letterSpacing: "-0.02em",
        fontWeight: "700",
      },
      sectionHeading: {
        fontSize: "clamp(26px, 6vw, 32px)",
        lineHeight: "1.22",
        letterSpacing: "-0.015em",
        fontWeight: "700",
      },
      cardHeading: {
        fontSize: "18px",
        lineHeight: "1.30",
        fontWeight: "600",
      },
      body: {
        fontSize: "15px",
        lineHeight: "1.5",
        fontWeight: "400",
      },
    },
  },
} as const

/**
 * LAYOUT GEOMETRY
 * Strict 1200–1280px maximum content width.
 * 12-column desktop grid with intentional whitespace.
 */
export const ASCI_LAYOUT = {
  maxWidth: "1240px",
  containerClass: "max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8",
  containerWideClass: "max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8",
  grid12: "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8",
  sectionPadding: "py-20 sm:py-24 lg:py-28",
  sectionPaddingCompact: "py-12 sm:py-16",
} as const

/**
 * BORDER RADIUS RULES
 * - Small controls: 8px
 * - Buttons: 8–10px
 * - Cards: 12–16px (Default: 14px)
 * - Large feature containers: 20px
 * - Full Pill (9999px): STRICTLY RESERVED for tags, status, categories, and filters.
 */
export const ASCI_RADIUS = {
  control: "rounded-[8px]",
  button: "rounded-[9px]",
  card: "rounded-[14px]",
  largeContainer: "rounded-[20px]",
  pill: "rounded-full",
} as const

/**
 * SHADOW SYSTEM
 * Extremely subtle. Never rely on heavy floating shadows.
 * Rely on border + background contrast.
 */
export const ASCI_SHADOWS = {
  subtle: "shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
  card: "shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
  hover: "shadow-[0_2px_8px_rgba(0,0,0,0.05)]",
  dropdown: "shadow-[0_4px_16px_rgba(0,0,0,0.06)]",
} as const

/**
 * MOTION SYSTEM
 * Duration: 150–500ms
 * Easing: Precision cubic-bezier
 * Allowed: fade, slide, reveal, scale 0.98 -> 1, subtle hover transitions.
 * Prohibited: spinning, continuous floating, bouncy gimmicks, parallax.
 */
export const ASCI_MOTION = {
  durationFast: "150ms",
  durationNormal: "250ms",
  durationSlow: "400ms",
  ease: "cubic-bezier(0.16, 1, 0.3, 1)",
} as const

/**
 * COMPONENT CSS CLASSES DICTIONARY
 * Pre-compiled Tailwind classes applying the ASCI Academy design system.
 */
export const ASCI_STYLES: Record<string, string> = {
  // Page Canvases
  mainCanvas: "bg-[#FDFDFC] text-[#151515]",
  secondaryCanvas: "bg-[#F7F7F5] text-[#151515]",
  darkCanvas: "bg-[#111111] text-[#EDEDED]",

  // Layout Containers
  container: "max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full",
  containerWide: "max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full",
  section: "py-20 sm:py-24 lg:py-28 border-b border-[#E7E7E3]",
  sectionSecondary: "py-20 sm:py-24 lg:py-28 bg-[#F7F7F5] border-b border-[#E7E7E3]",
  sectionDark: "py-20 sm:py-24 lg:py-28 bg-[#111111] border-b border-[#262626] text-[#EDEDED]",
  sectionCompact: "py-12 sm:py-16 border-b border-[#E7E7E3]",

  // Typography Utilities
  heroHeading:
    "font-serif text-[44px] sm:text-[64px] lg:text-[84px] leading-[1.04] tracking-[-0.025em] text-[#151515]",
  sectionHeading:
    "font-serif text-[34px] sm:text-[46px] lg:text-[56px] leading-[1.08] tracking-[-0.02em] text-[#151515]",
  subheading:
    "font-sans text-[22px] sm:text-[26px] lg:text-[30px] leading-[1.28] tracking-[-0.015em] font-medium text-[#151515]",
  bodyText:
    "font-sans text-[16px] lg:text-[17px] leading-[1.65] text-[#666666] font-normal",
  bodyTextMuted:
    "font-sans text-[14px] lg:text-[15px] leading-[1.6] text-[#8A8A8A] font-normal",
  smallText:
    "font-sans text-[13px] sm:text-[14px] leading-[1.5] text-[#666666]",
  techLabel:
    "font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.06em] uppercase text-[#8A8A8A]",
  techLabelAccent:
    "font-mono text-[11px] sm:text-[12px] font-semibold tracking-[0.06em] uppercase text-[#F59E0B]",
  codeSnippet:
    "font-mono text-[13px] leading-relaxed text-[#151515] bg-[#F7F7F5] px-1.5 py-0.5 rounded-[4px] border border-[#E7E7E3]",

  // Buttons (STRICTLY 8–10px radius: rounded-[9px]. Never full pill!)
  buttonPrimary:
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[9px] bg-[#151515] hover:bg-[#262626] active:bg-[#000000] text-[#FDFDFC] text-[14px] font-medium transition-all duration-150 shadow-[0_1px_2px_rgba(0,0,0,0.06)] active:scale-[0.98] focus:outline-hidden focus:ring-2 focus:ring-[#151515] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  buttonAccent:
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[9px] bg-[#F59E0B] hover:bg-[#FFB547] active:bg-[#D97706] text-[#151515] text-[14px] font-semibold transition-all duration-150 shadow-[0_1px_2px_rgba(245,158,11,0.2)] active:scale-[0.98] focus:outline-hidden focus:ring-2 focus:ring-[#F59E0B] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  buttonSecondary:
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[9px] bg-[#FDFDFC] hover:bg-[#F7F7F5] text-[#151515] border border-[#E7E7E3] hover:border-[#D8D8D3] text-[14px] font-medium transition-all duration-150 shadow-[0_1px_2px_rgba(0,0,0,0.02)] active:scale-[0.98] focus:outline-hidden focus:ring-2 focus:ring-[#151515] focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  buttonGhost:
    "inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[9px] bg-transparent hover:bg-[#F7F7F5] text-[#666666] hover:text-[#151515] text-[14px] font-medium transition-all duration-150 active:scale-[0.98] focus:outline-hidden focus:ring-2 focus:ring-[#151515] disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
  buttonDark:
    "inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[9px] bg-[#181818] hover:bg-[#262626] text-[#EDEDED] border border-[#262626] text-[14px] font-medium transition-all duration-150 active:scale-[0.98] focus:outline-hidden focus:ring-2 focus:ring-[#EDEDED] disabled:opacity-50 cursor-pointer",

  // Cards & Containers (Cards: 12–16px, Large Containers: 20px)
  card:
    "rounded-[14px] bg-[#FFFFFF] border border-[#E7E7E3] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-[#D8D8D3] transition-all duration-200",
  cardSubtle:
    "rounded-[14px] bg-[#F7F7F5] border border-[#E7E7E3] p-6 transition-all duration-200",
  cardInteractive:
    "rounded-[14px] bg-[#FFFFFF] border border-[#E7E7E3] p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:border-[#D8D8D3] hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)] transition-all duration-200 cursor-pointer",
  featureContainer:
    "rounded-[20px] bg-[#F7F7F5] border border-[#E7E7E3] p-8 sm:p-10",
  featureContainerDark:
    "rounded-[20px] bg-[#111111] border border-[#262626] p-8 sm:p-10 text-[#EDEDED]",

  // Pills (STRICTLY for tags, status, categories, and filters: rounded-full)
  pillTag:
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F7F5] border border-[#E7E7E3] text-[12px] font-mono font-medium text-[#666666]",
  pillStatusActive:
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDFDFC] border border-[#E7E7E3] text-[12px] font-mono font-medium text-[#151515]",
  pillAccent:
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(245,158,11,0.1)] border border-[rgba(245,158,11,0.25)] text-[12px] font-mono font-medium text-[#D97706]",
  pillDark:
    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#181818] border border-[#262626] text-[12px] font-mono font-medium text-[#A1A1A1]",

  // Form Controls (8px radius)
  input:
    "w-full px-3.5 py-2.5 rounded-[8px] bg-[#FFFFFF] border border-[#E7E7E3] text-[14px] text-[#151515] placeholder:text-[#8A8A8A] transition-all focus:outline-hidden focus:border-[#151515] focus:ring-1 focus:ring-[#151515]",
  search:
    "w-full pl-9 pr-3.5 py-2.5 rounded-[8px] bg-[#FFFFFF] border border-[#E7E7E3] text-[14px] text-[#151515] placeholder:text-[#8A8A8A] transition-all focus:outline-hidden focus:border-[#151515] focus:ring-1 focus:ring-[#151515]",

  // Terminal / Engineering Code Frame
  terminal:
    "rounded-[14px] bg-[#111111] border border-[#262626] text-[#EDEDED] font-mono text-[13px] shadow-[0_4px_20px_rgba(0,0,0,0.15)] overflow-hidden",
  terminalHeader:
    "flex items-center justify-between px-4 py-3 bg-[#181818] border-b border-[#262626] text-[#A1A1A1] text-[12px]",
}

/**
 * Backward compatibility alias for existing code references
 */
export const ASCI_DESIGN_TOKENS = {
  colors: ASCI_COLORS,
  geometry: ASCI_RADIUS,
  typography: ASCI_TYPOGRAPHY,
  layout: ASCI_LAYOUT,
  shadows: ASCI_SHADOWS,
  motion: ASCI_MOTION,
} as const
