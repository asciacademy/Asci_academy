/**
 * ASCI Academy · White Unstop + Doodle Design System Tokens
 * Pure White (#FFFFFF) + Unstop Cobalt (#0D6EFD) + Deep Navy Ink (#0A192D) + Marker Gold (#FFC700)
 */

export const COLOR_TOKENS = {
  navy: {
    primary: '#0A192D',
    deep: '#0A192D',
    soft: '#112C4D',
    muted: '#4A5568',
    subtle: '#64748B',
    border: '#E5E9F0',
    borderStrong: '#C2D0E3',
  },
  ink: {
    primary: '#0A192D',
    soft: '#112C4D',
    muted: '#4A5568',
    subtle: '#64748B',
    border: '#E5E9F0',
  },
  blue: {
    academic: '#0D6EFD',
    hover: '#0B5ED7',
    soft: '#E9F4FF',
    border: '#BFDCF9',
  },
  accent: {
    cyan: '#00C8E8',
    cyanSoft: '#E9F4FF',
    yellow: '#FFC700',
    yellowSoft: '#FFF8DE',
    yellowDark: '#854D0E',
    lavender: '#F7F5FE',
    lavenderSubtle: '#F6F8FA',
    lavenderGlow: 'rgba(124, 99, 241, 0.14)',
    mint: '#049A51',
    mintSoft: '#DEF7EB',
    mintDark: '#03743D',
    coral: '#E94438',
    coralSoft: '#FDECEB',
    lilac: '#3C2996',
    lilacSoft: '#EBE7FD',
  },
  surface: {
    canvas: '#FFFFFF',
    whiteWarm: '#FFFFFF',
    paper: '#FFFFFF',
    cream: '#FFFFFF',
    card: '#FFFFFF',
    cardElevated: '#FFFFFF',
    cardLavender: '#F7F5FE',
    borderWhite: '#E5E9F0',
    borderNavy: '#E5E9F0',
  },
} as const;

export const GLASS_TOKENS = {
  surface: {
    base: '#FFFFFF',
    elevated: '#FFFFFF',
    subtle: '#F6F8FA',
    lavender: '#F7F5FE',
    navbar: 'rgba(255, 255, 255, 0.95)',
    modal: '#FFFFFF',
  },
  blur: {
    sm: 'blur(8px)',
    md: 'blur(12px)',
    lg: 'blur(16px)',
    xl: 'blur(24px)',
  },
  border: {
    white: '1px solid #E5E9F0',
    navy: '1px solid #E5E9F0',
    active: '1px solid #BFDCF9',
  },
  highlight: 'none',
} as const;

export const TYPOGRAPHY_TOKENS = {
  fontFamily: {
    sans: 'var(--font-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    display: 'var(--font-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    mono: 'var(--font-mono), "JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  },
  scale: {
    hero: { size: '3.25rem', lineHeight: '1.08', weight: '800' },
    h1: { size: '2rem', lineHeight: '1.16', weight: '700' },
    h2: { size: '1.5rem', lineHeight: '1.24', weight: '700' },
    h3: { size: '1.25rem', lineHeight: '1.3', weight: '700' },
    h4: { size: '1.125rem', lineHeight: '1.35', weight: '600' },
    bodyLarge: { size: '1rem', lineHeight: '1.6', weight: '400' },
    body: { size: '0.9375rem', lineHeight: '1.55', weight: '400' },
    bodySmall: { size: '0.84375rem', lineHeight: '1.45', weight: '400' },
    caption: { size: '0.75rem', lineHeight: '1.4', weight: '500' },
    micro: { size: '0.6875rem', lineHeight: '1.35', weight: '500' },
    displayLarge: { size: '2.25rem', lineHeight: '1.14', weight: '800' },
    displayMedium: { size: '1.5rem', lineHeight: '1.25', weight: '700' },
    displaySmall: { size: '1.125rem', lineHeight: '1.3', weight: '700' },
  },
} as const;

export const SPACING_TOKENS = {
  none: '0',
  '3xs': '2px',
  '2xs': '4px',
  xs: '6px',
  sm: '8px',
  md: '12px',
  base: '16px',
  lg: '20px',
  xl: '24px',
  '2xl': '32px',
  '3xl': '48px',
  '4xl': '64px',
  '5xl': '80px',
} as const;

export const RADIUS_TOKENS = {
  none: '0',
  xs: '4px',
  sm: '6px',
  md: '8px',
  lg: '12px',
  xl: '14px',
  '2xl': '16px',
  '3xl': '20px',
  full: '9999px',
} as const;

export const SHADOW_TOKENS = {
  glassXs: '0 1px 3px rgba(10, 25, 45, 0.04)',
  glassSm: '0 2px 10px rgba(10, 25, 45, 0.05), 0 1px 3px rgba(10, 25, 45, 0.03)',
  glassMd: '0 10px 26px rgba(0, 115, 230, 0.09), 0 4px 10px rgba(10, 25, 45, 0.04)',
  glassLg: '0 18px 40px -8px rgba(10, 25, 45, 0.12), 0 8px 16px -6px rgba(10, 25, 45, 0.05)',
  glassXl: '0 24px 52px -12px rgba(10, 25, 45, 0.16), 0 10px 20px -6px rgba(10, 25, 45, 0.06)',
  glowBlue: '0 4px 14px rgba(0, 115, 230, 0.24)',
  glowYellow: '0 4px 12px rgba(255, 199, 0, 0.30)',
  doodleSm: '2px 2px 0 #0A192D',
  doodle: '3px 4px 0 #0A192D',
  doodleLg: '4px 6px 0 #0A192D',
} as const;

export const BLUR_TOKENS = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  '2xl': '24px',
} as const;

export const BREAKPOINT_TOKENS = {
  xs: '480px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const ICON_SIZE_TOKENS = {
  xs: '14px',
  sm: '16px',
  md: '20px',
  lg: '24px',
  xl: '32px',
  '2xl': '40px',
} as const;

export const MOTION_TOKENS = {
  springGentle: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
  springSnappy: { duration: 0.18, ease: [0.22, 1, 0.36, 1] },
  springBouncy: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  durationQuick: 0.15,
  durationBase: 0.22,
  durationSlow: 0.36,
  easeOutExpo: [0.22, 1, 0.36, 1],
  easeOutBack: [0.22, 1, 0.36, 1],
} as const;
