/**
 * ASCI Academy — Neo-Brutalist Design System Tokens & Foundations
 * 
 * Aesthetic: Apple restraint × Unstop accessibility × Modern editorial × Neo-brutalism
 * 
 * Rules:
 * - 80% Neutral: Crisp white (#FFFFFF), Light neutral canvas (#F4F3EF), Dark ink (#0A0A0A), Muted text (#666666)
 * - 15% Dark / Structural: High-contrast ink surfaces, exposed 1px/2px borders
 * - 5% Accent: ASCI Blue (#1C49C2) as primary accent, ASCI Orange (#FF6B00) sparingly for CTAs/active markers, Purple (#7C3AED) for surprise
 * - Border radius: 0–8px (strict)
 * - Grid: 12-column desktop, 8-column tablet, 4-column mobile
 */

export const NEO_BRUTALIST = {
  colors: {
    primary: "#FFFFFF",
    ink: "#0A0A0A",
    blue: "#1C49C2",
    orange: "#FF6B00",
    purple: "#7C3AED",
    neutralLight: "#F4F3EF",
    muted: "#666666",
    border: "#0A0A0A",
    borderSubtle: "rgba(10, 10, 10, 0.12)",
    borderStrong: "rgba(10, 10, 10, 0.9)",
  },
  typography: {
    display: "var(--font-inter), -apple-system, sans-serif",
    mono: "var(--font-jetbrains-mono), monospace",
    scale: {
      hero: "text-[clamp(52px,8.5vw,130px)] leading-[0.92] tracking-[-0.04em] font-extrabold uppercase",
      sectionHeading: "text-[clamp(36px,6vw,84px)] leading-[0.96] tracking-[-0.035em] font-bold uppercase",
      subheading: "text-[clamp(22px,3.5vw,42px)] leading-[1.08] tracking-[-0.025em] font-semibold",
      bodyLarge: "text-[18px] sm:text-[20px] leading-[1.45] text-[#0A0A0A]/80",
      body: "text-[15px] sm:text-[16px] leading-[1.5] text-[#0A0A0A]/70",
      meta: "font-mono text-[11px] sm:text-[12px] tracking-[0.08em] uppercase text-[#666666]",
    },
  },
  geometry: {
    radius: "rounded-none", // Default brutalist is 0, max 8px
    radiusSm: "rounded-[4px]",
    radiusMd: "rounded-[8px]",
    borderWidth: "border-[1.5px] border-[#0A0A0A]",
    borderThin: "border border-[#0A0A0A]/15",
    borderBottomThin: "border-b border-[#0A0A0A]/15",
  },
  meta: {
    platformVersion: "v2.5.0",
    statusText: "SYSTEM OPERATIONAL",
    locationTag: "37.7749° N, 122.4194° W",
    systemLatency: "12ms",
    coreSectionsCount: 7,
  },
} as const
