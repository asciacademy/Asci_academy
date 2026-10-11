/**
 * ASCI Academy Centralized Design Tokens
 * 
 * Source of Truth: Unstop Light Design System Specification (version: alpha)
 * 
 * Master Principles:
 * 1. Primary: #0073E6 (Electric Blue) - primary CTAs, active states, key emphasis
 * 2. Secondary: #174073 (Deep Navy Blue) - supporting brand tone, trust-oriented UI
 * 3. Surface: #FFFFFF (Crisp White Canvas for cards, panels, content regions)
 * 4. Background: #DEEDFC (Pale Sky Blue page backdrop) | Mobile (<1023px) #FFFFFF
 * 5. Text / On-Surface: #1F1F1F / #383838 (Neutral body text) | Muted: #727272
 * 6. Border / Tertiary: #E2E2E2 (Hairline dividers and card outlines)
 * 7. Accent-soft: #DCEBFE (Gentle blue tint fill for secondary buttons & pills)
 * 8. Success: #2E9E5B | Warning: #F2B705 | Error: #D64545
 * 9. Typography: Inter exclusively across all headlines, body, buttons, and labels
 * 10. Shape: Full Pill (9999px) for buttons, inputs, chips; 12px-16px for cards
 * 11. Elevation: Mostly flat, subtle borders and tonal fills
 */

export const UNSTOP_LIGHT_TOKENS = {
  version: "alpha",
  name: "Unstop Light",
  description: "A bright, career-platform UI system with rounded cards, blue accent moments, and approachable enterprise polish.",
  colors: {
    primary: "#0073E6",
    secondary: "#174073",
    tertiary: "#E2E2E2",
    neutral: "#383838",
    surface: "#FFFFFF",
    background: "#DEEDFC",
    onSurface: "#1F1F1F",
    muted: "#727272",
    border: "#E2E2E2",
    success: "#2E9E5B",
    warning: "#F2B705",
    error: "#D64545",
    accentSoft: "#DCEBFE",
  },
  typography: {
    headlineDisplay: {
      fontFamily: "Inter",
      fontSize: "46px",
      fontWeight: "800",
      lineHeight: "55px",
      letterSpacing: "0px",
    },
    headlineLg: {
      fontFamily: "Inter",
      fontSize: "35px",
      fontWeight: "600",
      lineHeight: "42px",
      letterSpacing: "0px",
    },
    headlineMd: {
      fontFamily: "Inter",
      fontSize: "27px",
      fontWeight: "600",
      lineHeight: "32px",
      letterSpacing: "0px",
    },
    headlineSm: {
      fontFamily: "Inter",
      fontSize: "21px",
      fontWeight: "600",
      lineHeight: "25px",
      letterSpacing: "0px",
    },
    bodyLg: {
      fontFamily: "Inter",
      fontSize: "16px",
      fontWeight: "400",
      lineHeight: "24px",
      letterSpacing: "0px",
    },
    bodyMd: {
      fontFamily: "Inter",
      fontSize: "14px",
      fontWeight: "400",
      lineHeight: "21px",
      letterSpacing: "0px",
    },
    bodySm: {
      fontFamily: "Inter",
      fontSize: "13px",
      fontWeight: "400",
      lineHeight: "20px",
      letterSpacing: "0px",
    },
    labelLg: {
      fontFamily: "Inter",
      fontSize: "16px",
      fontWeight: "600",
      lineHeight: "24px",
      letterSpacing: "0px",
    },
    labelMd: {
      fontFamily: "Inter",
      fontSize: "13px",
      fontWeight: "500",
      lineHeight: "20px",
      letterSpacing: "0px",
    },
    labelSm: {
      fontFamily: "Inter",
      fontSize: "10px",
      fontWeight: "400",
      lineHeight: "14px",
      letterSpacing: "0px",
    },
    caption: {
      fontFamily: "Inter",
      fontSize: "12px",
      fontWeight: "400",
      lineHeight: "18px",
      letterSpacing: "0px",
    },
  },
  rounded: {
    none: "0px",
    sm: "4px",
    md: "12px",
    lg: "16px",
    xl: "24px",
    full: "9999px",
  },
  spacing: {
    xs: "8px",
    sm: "16px",
    md: "24px",
    lg: "34px",
    xl: "58px",
    gutter: "24px",
    section: "58px",
  },
  components: {
    buttonPrimary: {
      backgroundColor: "#0073E6",
      textColor: "#FFFFFF",
      typography: "label-md",
      rounded: "9999px",
      padding: "14px 18px",
      height: "40px",
    },
    buttonSecondary: {
      backgroundColor: "#DCEBFE",
      textColor: "#174073",
      typography: "label-md",
      rounded: "9999px",
      padding: "14px 18px",
      height: "40px",
    },
    buttonTertiary: {
      backgroundColor: "transparent",
      textColor: "#0073E6",
      typography: "label-md",
      rounded: "9999px",
      padding: "0px",
      height: "32px",
    },
    card: {
      backgroundColor: "#FFFFFF",
      textColor: "#1F1F1F",
      rounded: "16px",
      padding: "16px",
    },
    cardSoft: {
      backgroundColor: "#DCEBFE",
      textColor: "#1F1F1F",
      rounded: "16px",
      padding: "16px",
    },
    input: {
      backgroundColor: "#FFFFFF",
      textColor: "#1F1F1F",
      rounded: "9999px",
      padding: "12px 16px",
      height: "40px",
    },
    chip: {
      backgroundColor: "#FFFFFF",
      textColor: "#383838",
      rounded: "9999px",
      padding: "8px 12px",
    },
    navItemActive: {
      backgroundColor: "#E2E2E2",
      textColor: "#1F1F1F",
      rounded: "12px",
      padding: "10px 12px",
    },
    navItem: {
      backgroundColor: "transparent",
      textColor: "#383838",
      rounded: "12px",
      padding: "10px 12px",
    },
  },
} as const;

export const ASCI_TOKENS = {
  colors: {
    primary: {
      base: "#0073E6",       // Interactive Action Blue
      hover: "#005CB8",      // Hover Action Blue
      active: "#004C99",     // Active Action Blue
      container: "#DEEDFC",  // Soft Light Blue Tint / Container
      foreground: "#FFFFFF", // High-contrast White Text
    },

    // 2. Base Canvas & Surfaces
    surface: {
      canvasDesktop: "#DEEDFC", // Desktop Background
      canvasMobile: "#FFFFFF",  // Mobile (<1023px) Background
      surface: "#FFFFFF",       // Card / Modal / Popover Surface
      card: "#FFFFFF",
      subtle: "#F2F8FE",        // Soft hover / active pill background
      elevated: "#FFFFFF",
      border: "#E2E2E2",        // Standard 1px card/divider hairline
      borderSubdued: "#EDEDED", // Input border
      borderHover: "#C5D9F2",   // Border hover highlight
    },

    // 3. Text & Ink Hierarchy
    text: {
      primary: "#383838",       // High contrast primary text
      secondary: "#727272",     // Metadata, author, organizer details
      muted: "#757575",         // Standard muted text
      tertiary: "#999999",      // Disabled states, timestamps, placeholder text
      inverse: "#FFFFFF",       // White text on primary/dark
    },

    // 4. Secondary & Semantic Accents
    accents: {
      // Secondary Gold: highlights, Free badges, achievements, celebrations, rarity moments
      gold: {
        base: "#FFDD66",
        tint: "#FFF8DE",
        foreground: "#383838",
      },
      // Tertiary Green: success, verified, online, completed, easy difficulty
      green: {
        base: "#05C165",
        tint: "#DEEDFC",
        foreground: "#FFFFFF",
      },
      // Warning: medium difficulty, caution, warning, Axel shocked state
      warning: {
        base: "#F6B10A",
        tint: "#FEF7E6",
        foreground: "#383838",
      },
      // Error: validation errors, destructive states, urgent deadlines, hard difficulty
      error: {
        base: "#D63500",
        tint: "#FDEBE5",
        foreground: "#FFFFFF",
      },
    },

    // 5. Dark Mode Workspace
    dark: {
      canvas: "#0B0E14",
      surface: "#111722",
      surfaceSubtle: "#161D2B",
      surfaceElevated: "#182030",
      textPrimary: "#F3F4F6",
      textSecondary: "#D1D5DB",
      textMuted: "#9CA3AF",
      border: "rgba(255, 255, 255, 0.08)",
      borderHover: "rgba(255, 255, 255, 0.16)",
      primary: "#0073E6",
      primaryHover: "#338FEA",
    },
  },

  // 8px-based Spacing System Tokens
  spacing: {
    1: "4px",    // space-1 (4px)
    2: "8px",    // space-2 (8px - base)
    3: "12px",   // space-3 (12px - primary value)
    4: "16px",   // space-4 (16px)
    5: "20px",   // space-5 (20px)
    6: "24px",   // space-6 (24px - primary value)
    8: "32px",   // space-8 (32px)
    10: "40px",  // space-10 (40px - primary value)
    12: "48px",  // space-12 (48px)
    16: "64px",  // space-16 (64px - primary value)
    gutterDesktop: "24px",
    gutterTablet: "12px",
    gutterMobile: "8px",
    maxContentWidth: "1280px",
  },

  // Typography Scale (Inter exclusively throughout product)
  typography: {
    display: {
      fontSize: "2.25rem",     // 36px
      lineHeight: "2.75rem",   // 44px
      fontWeight: "700",
      letterSpacing: "-0.025em",
    },
    headlineLg: {
      fontSize: "1.5rem",      // 24px
      lineHeight: "2rem",      // 32px
      fontWeight: "600",
      letterSpacing: "-0.02em",
    },
    headlineMd: {
      fontSize: "1.25rem",     // 20px
      lineHeight: "1.75rem",   // 28px
      fontWeight: "600",
      letterSpacing: "-0.015em",
    },
    titleLg: {
      fontSize: "1rem",        // 16px
      lineHeight: "1.5rem",    // 24px
      fontWeight: "600",
      letterSpacing: "-0.01em",
    },
    bodyLg: {
      fontSize: "1rem",        // 16px
      lineHeight: "1.5rem",    // 24px
      fontWeight: "400",
      letterSpacing: "-0.005em",
    },
    bodyMd: {
      fontSize: "0.875rem",    // 14px
      lineHeight: "1.25rem",   // 20px
      fontWeight: "400",
      letterSpacing: "-0.005em",
    },
    bodySm: {
      fontSize: "0.8125rem",   // 13px
      lineHeight: "1.125rem",  // 18px
      fontWeight: "400",
      letterSpacing: "0",
    },
    labelMd: {
      fontSize: "0.875rem",    // 14px
      lineHeight: "1.25rem",   // 20px
      fontWeight: "500",
      letterSpacing: "0",
    },
    labelSm: {
      fontSize: "0.75rem",     // 12px
      lineHeight: "1rem",      // 16px
      fontWeight: "500",
      letterSpacing: "0",
    },
    micro: {
      fontSize: "0.6875rem",   // 11px
      lineHeight: "0.875rem",  // 14px
      fontWeight: "600",
      letterSpacing: "0.02em",
      textTransform: "uppercase" as const,
    },
  },

  // Shape Language: FULL PILL for interactive & chips; 16px for cards
  shape: {
    button: "9999px",          // FULL PILL
    input: "9999px",           // FULL PILL
    search: "9999px",          // FULL PILL
    chip: "9999px",            // FULL PILL
    badge: "9999px",           // FULL PILL
    card: "16px",              // 16px radius
    modal: "16px",             // 16px radius
    popover: "16px",           // 16px radius
    pill: "9999px",
  },

  // Elevation: default md, hover lg, never exceed lg
  elevation: {
    default: "0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px rgba(0, 0, 0, 0.04)",
    hover: "0 6px 16px rgba(0, 0, 0, 0.08), 0 2px 4px rgba(0, 0, 0, 0.04)",
    dropdown: "0 4px 16px rgba(0, 0, 0, 0.10)",
    modal: "0 12px 32px rgba(0, 0, 0, 0.16)",
  },

  // Standard Iconography
  icons: {
    sm: 14,
    md: 16,
    lg: 20,
    xl: 24,
    strokeWidth: 2,
  },

  // Breakpoints
  breakpoints: {
    mobile: "1023px",
    desktop: "1024px",
    wide: "1280px",
  },
} as const

export type AsciTokens = typeof ASCI_TOKENS
export type UnstopLightTokens = typeof UNSTOP_LIGHT_TOKENS

/**
 * Semantic tokens for the active ASCI Academy shell.
 * Keep these values aligned with the ASCI brand palette instead of styling
 * individual shell components with one-off colors.
 */
export const ACADEMY_SEMANTIC_TOKENS = {
  color: {
    action: "#0073E6",
    brand: "#1C49C2",
    accent: "#F05A00",
    secondary: "#7C3AED",
    canvas: "#FAFAF8",
    surface: "#FFFFFF",
    ink: "#111827",
    muted: "#64748B",
    border: "#E2E8F0",
    actionSurface: "#EFF6FF",
    accentSurface: "#FFF7ED",
    secondarySurface: "#F5F3FF",
  },
  shape: {
    control: "0.75rem",
    card: "1rem",
  },
  focus: {
    width: "3px",
    offset: "3px",
  },
} as const
