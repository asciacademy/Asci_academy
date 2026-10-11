/**
 * ASCI Academy Landing Page — Design System Bridge
 * Re-exports the canonical Phase 0 Global Design System from @/lib/asci-design-system
 * with backward-compatible aliases for previously defined variables.
 */

export * from "./asci-design-system"

import {
  ASCI_BRAND,
  ASCI_COLORS,
  ASCI_TYPOGRAPHY,
  ASCI_LAYOUT,
  ASCI_RADIUS,
  ASCI_SHADOWS,
  ASCI_MOTION,
  ASCI_STYLES as CANONICAL_STYLES,
} from "./asci-design-system"

export const ASCI_DESIGN_TOKENS = {
  colors: {
    // Phase 0 Canonical Palette
    canvas: ASCI_COLORS.canvasMain,
    canvasSecondary: ASCI_COLORS.canvasSecondary,
    card: ASCI_COLORS.cardBg,
    primaryText: ASCI_COLORS.textPrimary,
    secondaryText: ASCI_COLORS.textSecondary,
    mutedText: ASCI_COLORS.textMuted,
    border: ASCI_COLORS.borderSubtle,
    borderStrong: ASCI_COLORS.borderStrong,
    primaryAccent: ASCI_COLORS.accentPrimary,
    accentHighlight: ASCI_COLORS.accentHighlight,
    darkSection: ASCI_COLORS.darkSection,
    darkSecondary: ASCI_COLORS.darkSecondary,

    // Legacy compatibility aliases
    primaryBlue: ASCI_COLORS.textPrimary,
    electricBlue: ASCI_COLORS.textPrimary,
    softBlue: ASCI_COLORS.canvasSecondary,
    lightBlue: ASCI_COLORS.canvasSecondary,
    achievementAmber: ASCI_COLORS.accentPrimary,
    successEmerald: ASCI_COLORS.statusSuccess,
    aiViolet: ASCI_COLORS.accentPrimary,
  },
  geometry: {
    cardRadius: ASCI_RADIUS.card,
    pillRadius: ASCI_RADIUS.pill,
    controlRadius: ASCI_RADIUS.control,
    buttonRadius: ASCI_RADIUS.button,
    largeRadius: ASCI_RADIUS.largeContainer,
    badgeRadius: ASCI_RADIUS.pill,
    borderWidth: "border",
    shadowMinimal: "shadow-2xs",
    shadowHover: "shadow-xs",
  },
  spacing: {
    base: 8,
    scale: {
      4: "0.25rem",
      8: "0.5rem",
      12: "0.75rem",
      16: "1rem",
      24: "1.5rem",
      32: "2rem",
      40: "2.5rem",
      48: "3rem",
      64: "4rem",
      80: "5rem",
      96: "6rem",
      120: "7.5rem",
    },
    sectionMajor: ASCI_LAYOUT.sectionPadding,
    sectionCompact: ASCI_LAYOUT.sectionPaddingCompact,
    cardPadding: "p-6",
    mobileSectionSpacing: "py-12 sm:py-16",
  },
  grid: {
    containerMaxWidth: "max-w-[1240px]",
    largeDesktopMaxWidth: "max-w-[1280px]",
    gutters: "px-4 sm:px-6 lg:px-8",
    desktopColumns: "grid-cols-12",
    tabletColumns: "grid-cols-6",
    mobileColumns: "grid-cols-1",
    gap: "gap-4 sm:gap-6 lg:gap-8",
  },
  typography: {
    hero: CANONICAL_STYLES.heroHeading,
    sectionTitle: CANONICAL_STYLES.sectionHeading,
    subheading: CANONICAL_STYLES.subheading,
    cardTitle: "text-[16px] sm:text-[18px] font-semibold tracking-[-0.01em] text-[#151515]",
    body: CANONICAL_STYLES.bodyText,
    bodyMuted: CANONICAL_STYLES.bodyTextMuted,
    metadata: CANONICAL_STYLES.techLabel,
    microLabel: CANONICAL_STYLES.techLabel,
    technical: "font-mono font-medium tracking-tight",
  },
} as const

export const ASCI_STYLES = {
  ...CANONICAL_STYLES,

  // Legacy component aliases mapped to clean Phase 0 rules
  sectionMajor: "py-20 sm:py-24 lg:py-28 bg-[#FDFDFC] border-b border-[#E7E7E3]",
  sectionMajorWhite: "py-20 sm:py-24 lg:py-28 bg-[#FFFFFF] border-b border-[#E7E7E3]",
  sectionCompactWhite: "py-12 sm:py-16 bg-[#FFFFFF] border-b border-[#E7E7E3]",

  badgeEyebrow: CANONICAL_STYLES.techLabel,
  badgeEmerald: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0073E6]/10 border border-[#0073E6]/25 text-[#0073E6] text-[11px] font-mono font-medium",
  badgeAmber: CANONICAL_STYLES.pillAccent,
  badgeViolet: "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#F7F7F5] border border-[#E7E7E3] text-[#151515] text-[11px] font-mono font-medium",
  pillNeutral: CANONICAL_STYLES.pillTag,

  cardSoft: CANONICAL_STYLES.cardSubtle,
  cardTerminal: CANONICAL_STYLES.terminal,
  navItem: "px-3 py-1.5 rounded-[8px] text-[13px] font-medium text-[#666666] hover:text-[#151515] hover:bg-[#F7F7F5] transition-all cursor-pointer",
  navItemActive: "px-3 py-1.5 rounded-[8px] text-[13px] font-medium text-[#151515] bg-[#F7F7F5] border border-[#E7E7E3]",
  progressTrack: "w-full h-1.5 rounded-full bg-[#F7F7F5] border border-[#E7E7E3] overflow-hidden",
  progressFill: "h-full bg-[#F59E0B] rounded-full transition-all duration-300",
  avatar: "w-8 h-8 rounded-[8px] bg-[#151515] text-[#FDFDFC] flex items-center justify-center font-mono font-semibold text-[11px] shrink-0",
}
