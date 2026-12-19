/**
 * ASCI Academy — Central Motion Variants & Physics Library
 * 
 * Handcrafted, smooth, expressive, and intentional animation variants
 * for Framer Motion and SVG transitions.
 */

import type { Variants, Transition } from 'framer-motion';

// ============================================================================
// 1. SPRING & TIMING PRESETS
// ============================================================================

export const MOTION_SPRINGS = {
  /** Gentle, natural spring for characters and large visual elements */
  gentle: {
    type: 'spring',
    stiffness: 120,
    damping: 18,
    mass: 1,
  } as Transition,

  /** Snappy, responsive spring for cards, buttons, and UI controls */
  snappy: {
    type: 'spring',
    stiffness: 340,
    damping: 26,
    mass: 0.8,
  } as Transition,

  /** Bouncy micro-interaction spring for stars, badges, and doodle accents */
  bouncy: {
    type: 'spring',
    stiffness: 400,
    damping: 20,
    mass: 0.6,
  } as Transition,

  /** Smooth floating easing for ambient, non-distracting background motion */
  float: {
    duration: 3.8,
    repeat: Infinity,
    repeatType: 'reverse' as const,
    ease: 'easeInOut',
  } as Transition,
} as const;

export const MOTION_EASE = {
  outExpo: [0.16, 1, 0.3, 1] as const,
  outCubic: [0.33, 1, 0.68, 1] as const,
  inOutSine: [0.37, 0, 0.63, 1] as const,
};

// ============================================================================
// 2. HERO ANIMATION VARIANTS
// ============================================================================

/** Hero Axel entrance with a gentle spring */
export const heroAxelEntranceVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 32,
    scale: 0.94,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 110,
      damping: 17,
      mass: 1,
      delay: 0.2,
    },
  },
};

/** Staggered text container for hero headlines */
export const heroTextStaggerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

export const heroTextItemVariants: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: MOTION_EASE.outExpo,
    },
  },
};

// ============================================================================
// 3. SVG DOODLE & MARKER VARIANTS
// ============================================================================

/** Hand-drawn SVG stroke drawing animation */
export const svgDrawVariants: Variants = {
  hidden: {
    pathLength: 0,
    opacity: 0,
  },
  visible: (customDelay: number = 0) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: 1.1,
        ease: [0.42, 0, 0.58, 1],
        delay: customDelay,
      },
      opacity: {
        duration: 0.3,
        delay: customDelay,
      },
    },
  }),
};

/** Yellow marker highlight that draws itself across text */
export const markerSweepVariants: Variants = {
  hidden: {
    scaleX: 0,
    originX: 0,
    opacity: 0,
  },
  visible: (customDelay: number = 0.35) => ({
    scaleX: 1,
    originX: 0,
    opacity: 1,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
      delay: customDelay,
    },
  }),
};

/** Hand-drawn squiggle underline that sketches itself into place */
export const underlineSketchVariants: Variants = {
  hidden: {
    pathLength: 0,
    opacity: 0,
  },
  visible: (customDelay: number = 0.5) => ({
    pathLength: 1,
    opacity: 1,
    transition: {
      pathLength: {
        duration: 0.85,
        ease: 'easeInOut',
        delay: customDelay,
      },
      opacity: {
        duration: 0.2,
        delay: customDelay,
      },
    },
  }),
};

/** Star appearance with a small scale spring and slight rotation */
export const starPopVariants: Variants = {
  hidden: {
    scale: 0,
    rotate: -30,
    opacity: 0,
  },
  visible: (customDelay: number = 0) => ({
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 380,
      damping: 18,
      delay: customDelay,
    },
  }),
};

// ============================================================================
// 4. CARD & INTERACTION VARIANTS
// ============================================================================

/** Interactive glass card hover physics */
export const interactiveCardVariants: Variants = {
  initial: {
    y: 0,
    boxShadow: '0 4px 16px -2px rgba(16, 29, 58, 0.05)',
    borderColor: 'rgba(255, 255, 255, 0.8)',
  },
  hover: {
    y: -5,
    boxShadow: '0 20px 32px -8px rgba(8, 102, 232, 0.14), 0 0 0 1px rgba(8, 102, 232, 0.25)',
    borderColor: 'rgba(8, 102, 232, 0.3)',
    transition: {
      type: 'spring',
      stiffness: 320,
      damping: 24,
    },
  },
  tap: {
    y: -2,
    scale: 0.99,
  },
};

/** Arrow nudge on card hover */
export const cardArrowVariants: Variants = {
  initial: { x: 0 },
  hover: {
    x: 5,
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 20,
    },
  },
};

/** Micro-animation for illustrations inside cards on hover */
export const cardIllustrationVariants: Variants = {
  initial: { scale: 1, rotate: 0 },
  hover: {
    scale: 1.04,
    rotate: 1.2,
    transition: {
      type: 'spring',
      stiffness: 280,
      damping: 18,
    },
  },
};

// ============================================================================
// 5. NAVIGATION & GLASS INTERACTION VARIANTS
// ============================================================================

/** Glass dropdown menu smooth enter/exit */
export const dropdownGlassVariants: Variants = {
  hidden: {
    opacity: 0,
    y: -8,
    scale: 0.97,
    pointerEvents: 'none' as const,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    pointerEvents: 'auto' as const,
    transition: {
      duration: 0.24,
      ease: MOTION_EASE.outExpo,
    },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.98,
    pointerEvents: 'none' as const,
    transition: {
      duration: 0.16,
      ease: 'easeIn',
    },
  },
};

/** Active navigation indicator underline / background pill */
export const activeNavIndicatorVariants: Variants = {
  initial: { opacity: 0, scaleX: 0.8 },
  animate: {
    opacity: 1,
    scaleX: 1,
    transition: {
      type: 'spring',
      stiffness: 360,
      damping: 28,
    },
  },
  exit: {
    opacity: 0,
    scaleX: 0.8,
    transition: { duration: 0.18 },
  },
};

/** Search input focus highlight and expansion */
export const searchFocusVariants: Variants = {
  blurred: {
    borderColor: 'rgba(16, 29, 58, 0.12)',
    boxShadow: '0 2px 8px 0 rgba(16, 29, 58, 0.04)',
  },
  focused: {
    borderColor: 'rgba(8, 102, 232, 0.45)',
    boxShadow: '0 0 0 4px rgba(8, 102, 232, 0.12), 0 8px 24px -4px rgba(16, 29, 58, 0.08)',
    transition: {
      duration: 0.22,
      ease: 'easeOut',
    },
  },
};

// ============================================================================
// 6. SCROLL REVEAL & VIEWPORT VARIANTS
// ============================================================================

export const scrollStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.05,
    },
  },
};

export const scrollRevealItem: Variants = {
  hidden: {
    opacity: 0,
    y: 28,
    scale: 0.97,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: MOTION_EASE.outCubic,
    },
  },
};

export const logoWaveVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: i * 0.06,
      ease: MOTION_EASE.outExpo,
    },
  }),
};
