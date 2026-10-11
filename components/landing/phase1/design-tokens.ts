/**
 * ============================================================================
 * ASCI ACADEMY — PHASE 0 DESIGN SYSTEM SPECIFICATION & TOKENS
 * ============================================================================
 *
 * Core Principle: "Simple components, strong hierarchy, precise alignment."
 *
 * Rules:
 *   - No excessive gradients, glassmorphism, or floating elements.
 *   - Master Container: max 1280px (expand to 1360px), 32px tablet, 20px mobile.
 *   - Strict 12-column grid with 24px gutters.
 *   - Controlled vertical scale: 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120.
 *   - Typography: Display 72-88px, H1 56-72px, H2 40-48px, H3 24-32px, Body 16-18px.
 *   - Text widths: Hero paragraph max 560px, Section description max 620px.
 *   - Cards: 16px radius, neutral 1px border, subtle elevation, 16:9 thumbnails.
 *   - Badges: BESTSELLER, NEW, BEGINNER, INTERMEDIATE, ADVANCED, FREE, FEATURED.
 *   - Buttons: 3 variants (Primary, Secondary, Tertiary), 44-48px height.
 */

// ─── COLOR PALETTE (Rule 15) ────────────────────────────────────────────────

export const colors = {
  // Primary
  nearBlack: "#0B0B0F",
  canvasDark: "#08080A",
  white: "#FFFFFF",

  // Accent & Secondary
  accentPurple: "#7C3AED",
  accentVioletHover: "#6D28D9",
  secondaryMagenta: "#FF2EFF",
  secondaryPink: "#D946EF",

  // Neutrals & Surfaces (Light & Dark)
  neutral: {
    50: "#F9FAFB",
    100: "#F3F4F6",
    200: "#E5E7EB",
    300: "#D1D5DB",
    400: "#9CA3AF",
    500: "#6B7280",
    600: "#4B5563",
    700: "#374151",
    800: "#1F2937",
    900: "#111827",
  },

  // Surfaces
  surface: {
    base: "#08080A",
    card: "#121217",
    cardHover: "#16161D",
    cardBorder: "#262630",
    cardBorderHover: "#3E3E4C",
    subtle: "#101015",
  },

  // Typography Colors
  text: {
    primary: "#F3F4F6",
    secondary: "#9CA3AF",
    muted: "#6B7280",
    inverse: "#0B0B0F",
    accent: "#C084FC",
  },

  // Status Indicators
  status: {
    success: "#10B981",
    warning: "#F59E0B",
    error: "#EF4444",
    info: "#7C3AED",
  },
} as const

// ─── MASTER CONTAINER & LAYOUT (Rules 02 & 03) ──────────────────────────────

export const layout = {
  /**
   * Rule 02: Master Container
   * Desktop: max-width 1280px, w-[calc(100%-48px)]
   * Large Desktop: allow expansion up to 1360px
   * Tablet: horizontal padding 32px (md:px-8)
   * Mobile: horizontal padding 20px (px-5)
   */
  container: "w-full max-w-[1280px] xl:max-w-[1360px] mx-auto px-5 md:px-8 lg:px-6",

  /**
   * Rule 03: 12-Column Grid System
   * Desktop: 12 columns, 24px gutters (gap-6)
   * Tablet: 8 columns
   * Mobile: 4 columns
   */
  grid12: "grid grid-cols-4 md:grid-cols-8 lg:grid-cols-12 gap-6",
  grid3Cards: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
  grid4Cards: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
  grid2Cards: "grid grid-cols-1 lg:grid-cols-2 gap-6",
} as const

// ─── VERTICAL RHYTHM SCALE (Rule 04) ────────────────────────────────────────

export const spacing = {
  scale: [4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 120] as const,

  /** Major section vertical padding: 80–120px desktop, 48–72px mobile */
  section: {
    standard: "py-12 sm:py-16 lg:py-24", // 48px/64px/96px
    large: "py-16 sm:py-20 lg:py-28",    // 64px/80px/112px
    compact: "py-10 sm:py-12 lg:py-16",  // 40px/48px/64px
  },

  /** Card internal gap system (Rule 08) */
  cardInternal: {
    afterImage: "mt-4",         // 16px gap
    afterCategory: "mt-2",      // 8px gap
    afterTitle: "mt-2",         // 8px gap
    afterDescription: "mt-4",   // 16px gap
    afterMetadata: "mt-3",      // 12px gap
  },
} as const

// ─── TYPOGRAPHIC HIERARCHY (Rule 05 & 06) ───────────────────────────────────

export const typography = {
  // Display: 72–88px desktop
  display: "text-4xl sm:text-6xl lg:text-[76px] font-bold tracking-tight leading-[1.05]",

  // H1: 56–72px desktop
  h1: "text-3xl sm:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.08]",

  // H2: 40–48px desktop
  h2: "text-2xl sm:text-4xl lg:text-[40px] font-bold tracking-tight leading-[1.15]",

  // H3: 24–32px desktop
  h3: "text-xl sm:text-2xl lg:text-[26px] font-semibold tracking-tight leading-snug",

  // Body: 16–18px
  body: "text-base lg:text-[17px] leading-relaxed text-[#9CA3AF]",

  // Small: 14px
  small: "text-sm leading-normal text-[#9CA3AF]",

  // Metadata: 12–13px
  metadata: "text-xs font-medium tracking-wide uppercase text-[#6B7280]",

  // Controlled text widths (Rule 06)
  heroParagraph: "max-w-[560px]",
  sectionDescription: "max-w-[620px]",
} as const

// ─── CARD SYSTEM (Rule 07, 08, 09, 10) ──────────────────────────────────────

export const cards = {
  default: "bg-[#121217] border border-[#262630] rounded-2xl overflow-hidden shadow-sm transition-all duration-200 hover:border-[#3E3E4C]",
  featured: "bg-[#16161D] border border-[#3E3E4C] rounded-[20px] overflow-hidden shadow-sm",
  ratios: {
    courseThumbnail: "aspect-[16/9]",
    instructorPortrait: "aspect-square",
    projectPreview: "aspect-[16/9]",
    learningPathArtwork: "aspect-[16/10]",
  },
} as const

// ─── BUTTON SYSTEM (Rule 18) ────────────────────────────────────────────────

export const buttons = {
  heights: {
    desktop: "h-11 sm:h-12 min-h-[44px]",
    small: "h-9 sm:h-10 min-h-[36px]",
  },
  variants: {
    primary: "bg-[#7C3AED] hover:bg-[#6D28D9] text-white shadow-xs",
    secondary: "bg-white/[0.04] hover:bg-white/[0.08] text-white border border-[#2E2E38] hover:border-[#3E3E4C]",
    tertiary: "bg-transparent text-[#9CA3AF] hover:text-white",
  },
  base: "inline-flex items-center justify-center font-semibold rounded-xl px-5 text-sm transition-colors duration-150 gap-2 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED]",
} as const

// ─── BADGES (Rule 14) ───────────────────────────────────────────────────────

export const validBadges = [
  "BESTSELLER",
  "NEW",
  "BEGINNER",
  "INTERMEDIATE",
  "ADVANCED",
  "FREE",
  "FEATURED",
] as const

export type ValidBadgeType = typeof validBadges[number]
