import type { TargetAndTransition, Transition } from 'framer-motion';

/**
 * Framer Motion presets for ASCI Academy 2.0 Design System
 * Subtle, purposeful animations (80% clean UI, 20% personality)
 * Automatically respects prefers-reduced-motion
 */

export const TRANSITIONS: Record<string, Transition> = {
  snappy: { type: 'spring', stiffness: 450, damping: 32 },
  gentle: { type: 'spring', stiffness: 280, damping: 24 },
  smooth: { duration: 0.22, ease: [0.16, 1, 0.3, 1] },
  bounce: { type: 'spring', stiffness: 400, damping: 15 },
  pulse: { duration: 2.4, repeat: Infinity, ease: 'easeInOut' },
};

export const MOTION_PRESETS = {
  // Fade In
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
    transition: { duration: 0.2 },
  },

  // Fade Up Entrance
  fadeUp: {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
  },

  // Pop In (Cards, Modals, Badges)
  popIn: {
    initial: { opacity: 0, scale: 0.94 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.94 },
    transition: { type: 'spring', stiffness: 400, damping: 28 },
  },

  // Staggered Container for Lists and Grids
  staggerContainer: (staggerChildren = 0.06, delayChildren = 0.02) => ({
    initial: {},
    animate: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  }),

  // Stagger Item Child
  staggerItem: {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.24, ease: [0.16, 1, 0.3, 1] } },
  },

  // Button & Card Micro-Interactions
  hoverLift: {
    whileHover: { y: -2, transition: { duration: 0.15 } },
    whileTap: { y: 1, transition: { duration: 0.08 } },
  },

  buttonTap: {
    whileTap: { scale: 0.98, transition: { duration: 0.08 } },
  },

  // SVG Line Art Doodle Draw In
  doodleDraw: {
    initial: { pathLength: 0, opacity: 0 },
    animate: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeInOut' },
    },
  },

  // Axel Mascot Idle Float
  mascotFloat: {
    animate: {
      y: [0, -4, 0],
      transition: {
        duration: 3.5,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    } as TargetAndTransition,
  },

  // Axel Antenna Pulse
  antennaPulse: {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.8, 1, 0.8],
      transition: {
        duration: 1.8,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    } as TargetAndTransition,
  },

  // Axel Arm Wave
  armWave: {
    animate: {
      rotate: [0, -18, 12, -18, 0],
      transition: {
        duration: 1.4,
        repeat: Infinity,
        repeatDelay: 2,
        ease: 'easeInOut',
      },
    } as TargetAndTransition,
  },
};
