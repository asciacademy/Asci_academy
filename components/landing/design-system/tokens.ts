/**
 * ============================================================================
 * ASCI ACADEMY LANDING-PAGE DESIGN SYSTEM TOKENS
 * ============================================================================
 * 
 * Strict architectural tokens based on:
 * - Light-first interface (#FFFFFF, #FAFAFA, #F7F7F7)
 * - ASCI Orange accent (#FF6A00, hover #E85D00)
 * - Semantic text (#171717, #404040, #737373)
 * - Subtle borders (#E5E5E5, #EEEEEE)
 * - Modern sans-serif (Inter / Geist) + JetBrains Mono for technical metadata
 * - 1280–1320px centralized container system
 * - Clean radius scale (6px, 8px, 12px, 16px, 9999px)
 */

// 1. EXACT ASCI COLOR PALETTE
export const COLOR_TOKENS = {
  // Surfaces
  background: "#FFFFFF",
  backgroundSecondary: "#FAFAFA",
  surfaceSoft: "#F7F7F7",
  card: "#FFFFFF",

  // Text & Ink
  primaryText: "#171717",
  secondaryText: "#404040",
  mutedText: "#737373",

  // Borders
  border: "#E5E5E5",
  borderSubtle: "#EEEEEE",

  // Primary Accent (Orange Accent - used purposefully, not everywhere)
  primary: "#FF6A00",
  primaryHover: "#E85D00",
  primarySubtle: "rgba(255, 106, 0, 0.08)",

  // Status & Feedback
  success: "#16A34A",
  warning: "#F59E0B",
  error: "#DC2626",
} as const

export type ColorTokenKey = keyof typeof COLOR_TOKENS

// 2. TYPOGRAPHY SYSTEM
export const TYPOGRAPHY_TOKENS = {
  fonts: {
    display: "var(--font-display, 'Instrument Serif', Georgia, serif)",
    body: "var(--font-ui, var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)",
    uiSecondary: "var(--font-plus-jakarta, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif)",
    technical: "var(--font-mono, var(--font-jetbrains-mono), Menlo, Monaco, Consolas, monospace)",
  },
  roles: {
    instrumentSerif: "editorial emphasis only",
    inter: "primary interface/body",
    plusJakartaSans: "secondary option for UI",
    jetbrainsMono: "technical metadata only",
  },
  definitions: {
    display: {
      fontFamily: "var(--font-display, 'Instrument Serif', Georgia, serif)",
      fontSize: "clamp(48px, 5.2vw, 68px)",
      lineHeight: "1.06",
      letterSpacing: "-0.025em",
      fontWeight: "400",
      description: "Editorial display headlines with editorial emphasis (Instrument Serif)",
    },
    hero: {
      fontFamily: "var(--font-ui, var(--font-inter), sans-serif)",
      fontSize: "clamp(36px, 4.2vw, 52px)",
      lineHeight: "1.12",
      letterSpacing: "-0.03em",
      fontWeight: "700",
      description: "Primary landing value proposition above the fold",
    },
    h1: {
      fontFamily: "var(--font-ui, var(--font-inter), sans-serif)",
      fontSize: "clamp(30px, 3.4vw, 42px)",
      lineHeight: "1.16",
      letterSpacing: "-0.025em",
      fontWeight: "700",
      description: "Primary page-level headings",
    },
    h2: {
      fontFamily: "var(--font-ui, var(--font-inter), sans-serif)",
      fontSize: "clamp(24px, 2.8vw, 34px)",
      lineHeight: "1.2",
      letterSpacing: "-0.02em",
      fontWeight: "600",
      description: "Major chapter and section titles across the page",
    },
    h3: {
      fontFamily: "var(--font-ui, var(--font-inter), sans-serif)",
      fontSize: "clamp(18px, 2.2vw, 24px)",
      lineHeight: "1.35",
      letterSpacing: "-0.015em",
      fontWeight: "600",
      description: "Sub-section headings, card group titles, and modal headers",
    },
    body: {
      fontFamily: "var(--font-ui, var(--font-inter), sans-serif)",
      fontSize: "16px",
      lineHeight: "1.6",
      letterSpacing: "-0.011em",
      fontWeight: "400",
      description: "Default narrative reading prose and explanation paragraphs",
    },
    small: {
      fontFamily: "var(--font-ui, var(--font-inter), sans-serif)",
      fontSize: "14px",
      lineHeight: "1.5",
      letterSpacing: "-0.006em",
      fontWeight: "500",
      description: "Secondary labels, card secondary text, and control text",
    },
    caption: {
      fontFamily: "var(--font-ui, var(--font-inter), sans-serif)",
      fontSize: "12px",
      lineHeight: "1.45",
      letterSpacing: "0",
      fontWeight: "400",
      description: "Auxiliary details, helper hints, and tertiary notes",
    },
    technical: {
      fontFamily: "var(--font-mono, var(--font-jetbrains-mono), monospace)",
      fontSize: "11.5px",
      lineHeight: "1.4",
      letterSpacing: "0.05em",
      fontWeight: "600",
      textTransform: "uppercase" as const,
      fontFeatureSettings: "'tnum' 1",
      description: "Technical metadata, eyebrows, hashes, durations, complexity bounds",
    },
    code: {
      fontFamily: "var(--font-mono, var(--font-jetbrains-mono), monospace)",
      fontSize: "13px",
      lineHeight: "1.55",
      letterSpacing: "0",
      fontWeight: "400",
      fontFeatureSettings: "'tnum' 1",
      description: "Executable snippets, filepaths, types, functions, and terminal text",
    },
  },
} as const

// 3. EXACT SPACING SCALE
// 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160
export const SPACING_SCALE = {
  4: "4px",
  8: "8px",
  12: "12px",
  16: "16px",
  20: "20px",
  24: "24px",
  32: "32px",
  40: "40px",
  48: "48px",
  64: "64px",
  80: "80px",
  96: "96px",
  120: "120px",
  160: "160px",
} as const

export type SpacingUnit = keyof typeof SPACING_SCALE

// 4. GRID & LAYOUT TOKENS
export const GRID_TOKENS = {
  // Desktop 12 columns
  desktopColumns: 12,
  
  // Constrained container width: 1200–1280px
  container: {
    min: "1200px",
    max: "1280px",
    canonical: "1240px",
    tailwindMax: "max-w-[1280px]",
  },

  // Page Gutters
  pageGutter: {
    mobile: "16px",     // px-4
    tablet: "24px",     // px-6
    desktop: "32px",    // px-8
    wide: "40px",       // px-10
  },

  // Column Gaps
  columnGap: {
    compact: "16px",    // gap-4
    standard: "24px",   // gap-6
    wide: "32px",       // gap-8
  },

  // Section Spacing (from mathematical spacing scale)
  sectionSpacing: {
    compact: "64px",    // py-16
    standard: "80px",   // py-20
    generous: "96px",   // py-24
    hero: "120px",       // py-30
    monumental: "160px",// py-40
  },

  // Content Text Width (Prose readability bound)
  textWidth: {
    proseNarrow: "560px",  // ~55 characters max
    proseStandard: "640px",// ~65 characters max (golden typography ratio)
    proseWide: "768px",    // ~75 characters max
  },

  // Card Width Ratios on 12-Column Grid
  cardWidth: {
    full: "col-span-12",
    half: "col-span-12 lg:col-span-6",
    third: "col-span-12 md:col-span-6 lg:col-span-4",
    quarter: "col-span-12 sm:col-span-6 lg:col-span-3",
    twoThirds: "col-span-12 lg:col-span-8",
  },
} as const

// 5. RADIUS SCALE
// 8px, 10px, 12px, 16px (Strictly restrained — no heavy circular pills)
export const RADIUS_TOKENS = {
  sm: "8px",   // Controls, badges, code chips, tooltips
  md: "10px",  // Buttons, standard inputs, small cards
  lg: "12px",  // Standard interactive cards, preview windows
  xl: "16px",  // Major modal surfaces, hero code sandboxes
} as const

// 6. THIN STRUCTURAL BORDERS
// Thin 1px structural borders preferred to large shadows
export const BORDER_TOKENS = {
  hairline: "1px solid",
  light: {
    default: "#E2E8F0",  // Pearl Border
    subtle: "#F1F5F9",
    strong: "#CBD5E1",
    action: "#0073E6",
  },
  dark: {
    default: "#232D3F",  // Obsidian Border
    subtle: "#18212F",
    strong: "#334155",
    action: "#0073E6",
  },
} as const

// 7. PURPOSEFUL SHADOWS
// Used ONLY where elevation is functionally meaningful
export const SHADOW_TOKENS = {
  none: "none",
  // Subtle card hover separation
  subtle: "0 1px 2px 0 rgba(11, 14, 20, 0.04)",
  // Dropdowns, popovers, floating state menus
  elevated: "0 4px 12px 0 rgba(11, 14, 20, 0.08)",
  // Modals, command palletes, focused dialog overlays
  overlay: "0 12px 32px -4px rgba(11, 14, 20, 0.16)",
} as const
