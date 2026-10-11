/**
 * ============================================================================
 * ASCI ACADEMY DESIGN SYSTEM FOUNDATION TOKENS
 * ============================================================================
 * 
 * Philosophy: Modern Technology Company + Premium Academy + Excellent Product Design
 * - Neutral warm white / ivory background (#FDFDFC, #F7F7F5)
 * - Near-black primary text (#151515) with high contrast
 * - Neutral gray secondary text (#666666)
 * - Subtle structural borders (#E7E7E3, hover #D8D8D3)
 * - Restrained ASCI accent color (#F59E0B amber / #0073E6 action sapphire)
 * - Crisp white card surfaces (#FFFFFF)
 * - Restrained radius (8-10px buttons, 12-16px cards, pill for tags/badges only)
 */

export const ASCI_FOUNDATION_TOKENS = {
  colors: {
    // Light-first canvases
    canvasMain: "#FDFDFC",
    canvasSecondary: "#F7F7F5",
    cardSurface: "#FFFFFF",

    // Text hierarchy
    textPrimary: "#151515",
    textSecondary: "#666666",
    textMuted: "#8A8A8A",

    // Structural borders
    borderSubtle: "#E7E7E3",
    borderStrong: "#D8D8D3",

    // Primary Accents (Restrained to ~5% visual budget)
    accentAmber: "#F59E0B",
    accentAmberHover: "#D97706",
    accentAmberSubtle: "rgba(245, 158, 11, 0.08)",
    accentAmberBorder: "rgba(245, 158, 11, 0.25)",

    accentSapphire: "#0073E6",
    accentSapphireHover: "#005BB8",
    accentSapphireSubtle: "rgba(0, 115, 230, 0.08)",
    accentSapphireBorder: "rgba(0, 115, 230, 0.25)",

    // Dark technical surfaces (Terminals, code visualizers)
    darkCanvas: "#111111",
    darkSecondary: "#181818",
    darkBorder: "#262626",
    darkTextPrimary: "#EDEDED",
    darkTextSecondary: "#A1A1A1",
    darkTextMuted: "#666666",

    // Status indicators
    statusSuccess: "#16A34A",
    statusWarning: "#F59E0B",
    statusError: "#DC2626",
    statusLive: "#0073E6",
  },

  typography: {
    fonts: {
      sans: "var(--font-inter), -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      display: "var(--font-display, 'Instrument Serif', Georgia, serif)",
      mono: "var(--font-jetbrains-mono), Menlo, Monaco, Consolas, monospace",
    },
    scales: {
      display: "font-serif text-[38px] sm:text-[48px] lg:text-[56px] leading-[1.08] tracking-[-0.02em]",
      h1: "font-sans font-bold text-[30px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.025em]",
      h2: "font-sans font-semibold text-[24px] sm:text-[28px] lg:text-[32px] leading-[1.2] tracking-[-0.02em]",
      h3: "font-sans font-semibold text-[18px] sm:text-[20px] lg:text-[22px] leading-[1.3] tracking-[-0.015em]",
      body: "font-sans text-[15px] sm:text-[16px] leading-[1.65] font-normal",
      bodySmall: "font-sans text-[13.5px] sm:text-[14px] leading-[1.55] font-normal",
      label: "font-sans text-[12px] sm:text-[13px] font-medium leading-[1.4]",
      metadata: "font-mono text-[11px] sm:text-[11.5px] font-semibold tracking-[0.05em] uppercase [font-feature-settings:'tnum'_1]",
      button: "font-sans text-[13.5px] sm:text-[14px] font-medium leading-none tracking-[-0.01em]",
      nav: "font-sans text-[13.5px] font-medium leading-none",
    },
  },

  layout: {
    containerNarrow: "max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8 w-full",
    containerStandard: "max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 w-full",
    containerWide: "max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 w-full",
    grid12: "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8",
    sectionStandard: "py-16 sm:py-20 lg:py-24",
    sectionCompact: "py-10 sm:py-14",
    sectionHero: "py-20 sm:py-28 lg:py-32",
  },

  radius: {
    control: "rounded-[8px]",
    button: "rounded-[9px]",
    card: "rounded-[14px]",
    container: "rounded-[20px]",
    pill: "rounded-full",
  },

  shadows: {
    subtle: "shadow-[0_1px_2px_rgba(0,0,0,0.03)]",
    card: "shadow-[0_1px_3px_rgba(0,0,0,0.04)]",
    hover: "shadow-[0_2px_8px_rgba(0,0,0,0.05)]",
    dropdown: "shadow-[0_4px_16px_rgba(0,0,0,0.08)]",
  },
} as const
