'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Gate = { animated: boolean };

const EASE = [0.16, 1, 0.3, 1] as const;

const SPARKLE_PATH =
  'M12 0c1.6 9 5.1 13.4 17 16-11.9 2.6-15.4 7-17 16-1.6-9-5.1-13.4-17-16C6.9 13.4 10.4 9 12 0z';

/**
 * 0–400ms ENTRANCE + INDEPENDENT IDLE GLOW:
 * Soft ambient sun glow behind the original artwork.
 * Fades into view during the first 400ms, then breathes in an independent 5s cycle.
 * Never obscures or touches the original artwork.
 */
export function AxelAmbientGlow({ animated }: Gate) {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-[6%] top-[6%] h-[78%] w-[88%] rounded-full bg-sun/30 blur-[75px]"
      initial={{ opacity: 0, scale: 0.88 }}
      animate={
        animated
          ? { opacity: [0.85, 0.45, 0.85], scale: [1, 1.05, 1] }
          : { opacity: 0.55, scale: 1 }
      }
      transition={
        animated
          ? {
              opacity: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
              scale: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
            }
          : { duration: 0.4, ease: EASE }
      }
    />
  );
}

/**
 * STATE B: TYPING
 * - Independent transparent overlay around the keyboard area
 * - Subtle keyboard key highlights with staggered short intervals
 * - Small typing indicators and subtle keystroke sparkles
 * - Gentle laptop-area screen glow interaction
 * - Sleek typing status indicator pill near the laptop
 * - Preserves hands and original character completely intact
 */
export function AxelTypingOverlay({ show, animated }: { show: boolean } & Gate) {
  // Key positions arranged naturally across the laptop keyboard deck
  const KEY_HIGHLIGHTS = [
    { x: '12%', y: '36%', delay: 0.05 },
    { x: '28%', y: '32%', delay: 0.32 },
    { x: '45%', y: '38%', delay: 0.16 },
    { x: '62%', y: '34%', delay: 0.44 },
    { x: '80%', y: '40%', delay: 0.22 },
    { x: '20%', y: '58%', delay: 0.48 },
    { x: '38%', y: '62%', delay: 0.10 },
    { x: '55%', y: '56%', delay: 0.38 },
    { x: '72%', y: '64%', delay: 0.26 },
  ];

  const KEYSTROKE_SPARKLES = [
    { x: '24%', y: '28%', delay: 0.15 },
    { x: '50%', y: '34%', delay: 0.42 },
    { x: '76%', y: '32%', delay: 0.68 },
  ];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 pointer-events-none overflow-visible"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Gentle laptop screen illumination interaction */}
          <motion.div
            aria-hidden
            className="absolute left-[44%] top-[60%] h-[18%] w-[22%] rounded-xl bg-cyan/25 blur-lg"
            animate={
              animated
                ? { opacity: [0.3, 0.75, 0.4, 0.8, 0.3] }
                : { opacity: 0.5 }
            }
            transition={
              animated
                ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.3 }
            }
          />

          {/* Keyboard deck overlay area: exactly over the laptop base (X: ~38-66%, Y: ~72-88%) */}
          <div className="absolute left-[37%] top-[71%] h-[17%] w-[29%]">
            {/* Ambient keyboard deck glow */}
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-2xl bg-sun/30 blur-md"
              animate={animated ? { opacity: [0.35, 0.7, 0.35] } : { opacity: 0.5 }}
              transition={animated ? { duration: 1, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
            />

            {/* Staggered keyboard key highlights */}
            {KEY_HIGHLIGHTS.map((k, i) => (
              <motion.span
                key={i}
                aria-hidden
                className="absolute block h-[16%] w-[9%] rounded-[2px] bg-white/90 shadow-[0_0_6px_rgba(255,213,79,0.8)]"
                style={{ left: k.x, top: k.y }}
                initial={{ opacity: 0.2, scale: 0.7 }}
                animate={
                  animated
                    ? {
                        opacity: [0.2, 0.95, 0.2],
                        scale: [0.7, 1.05, 0.7],
                      }
                    : { opacity: 0.6, scale: 0.9 }
                }
                transition={
                  animated
                    ? {
                        duration: 0.7,
                        repeat: Infinity,
                        repeatDelay: 0.1,
                        ease: 'easeInOut',
                        delay: k.delay,
                      }
                    : { duration: 0.3 }
                }
              />
            ))}

            {/* Keystroke micro-sparkles */}
            {KEYSTROKE_SPARKLES.map((s, i) => (
              <motion.svg
                key={`sparkle-${i}`}
                viewBox="0 0 24 24"
                className="absolute h-[18%] w-[18%] text-sun"
                style={{ left: s.x, top: s.y }}
                initial={{ opacity: 0, scale: 0 }}
                animate={
                  animated
                    ? {
                        opacity: [0, 1, 0],
                        scale: [0.4, 1.1, 0.3],
                        y: [0, -6, -10],
                      }
                    : { opacity: 0.8, scale: 0.9 }
                }
                transition={
                  animated
                    ? {
                        duration: 0.85,
                        repeat: Infinity,
                        repeatDelay: 0.3,
                        ease: 'easeOut',
                        delay: s.delay,
                      }
                    : { duration: 0.3 }
                }
              >
                <path d={SPARKLE_PATH} fill="currentColor" stroke="#101D5A" strokeWidth={1} />
              </motion.svg>
            ))}

            {/* Typing status indicator near laptop */}
            <motion.div
              className="absolute -right-4 -top-8 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-white/95 px-2.5 py-1 shadow-soft-xs backdrop-blur"
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.9 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <motion.span
                className="h-2 w-2 rounded-full bg-mint"
                animate={animated ? { scale: [1, 1.3, 1], opacity: [1, 0.6, 1] } : { opacity: 1 }}
                transition={animated ? { duration: 0.8, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
              />
              <span className="font-mono text-[10.5px] font-extrabold tracking-tight text-ink">Typing…</span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * STATE C: THINKING
 * - Question-mark doodle floating above character
 * - Soft scale & opacity entrance transition
 * - Subtle yellow thinking rays radiating behind the question doodle
 * - Gentle floating motion
 * - Preserves original facial expression untouched
 */
export function AxelThinkingOverlay({ show, animated }: { show: boolean } & Gate) {
  const RAYS = [-35, -18, 0, 18, 35];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute left-[47%] top-[2%] h-[22%] w-[22%] pointer-events-none"
          initial={{ opacity: 0, y: 12, scale: 0.65 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.7 }}
          transition={{ duration: 0.35, ease: EASE }}
        >
          {/* Subtle yellow thinking rays fanning out */}
          {RAYS.map((rot, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="absolute left-1/2 top-[12%] h-[42%] w-[7%] origin-bottom rounded-full bg-sun/75 shadow-[0_0_8px_rgba(255,213,79,0.5)]"
              style={{ transform: `translateX(-50%) rotate(${rot}deg)` }}
              initial={{ opacity: 0, scaleY: 0 }}
              animate={
                animated
                  ? {
                      opacity: [0.4, 0.95, 0.5, 0.95],
                      scaleY: [0.7, 1.15, 0.85, 1.15],
                    }
                  : { opacity: 0.8, scaleY: 1 }
              }
              transition={
                animated
                  ? {
                      duration: 1.6,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      ease: 'easeInOut',
                      delay: i * 0.08,
                    }
                  : { duration: 0.3 }
              }
            />
          ))}

          {/* Question mark doodle badge */}
          <motion.div
            className="absolute inset-x-0 bottom-0 top-[15%] flex items-center justify-center"
            animate={animated ? { y: [-2, -8, -2], rotate: [-1, 2, -1] } : { y: -4 }}
            transition={animated ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
          >
            <svg
              viewBox="0 0 40 40"
              className="h-[80%] w-[80%] drop-shadow-[0_8px_16px_rgba(11,34,89,0.22)]"
            >
              {/* White badge background with navy border */}
              <circle cx="20" cy="20" r="18" fill="#FFFFFF" stroke="#101D5A" strokeWidth={2.4} />
              {/* Question mark doodle curve */}
              <path
                d="M13.5 15c0-4.2 3.4-7 7.5-7 4.1 0 7.5 2.8 7.5 6.3 0 3-1.8 4.6-4 6-2 1.3-3 2.2-3 4.2"
                stroke="#0a5cff"
                strokeWidth={2.8}
                strokeLinecap="round"
                fill="none"
              />
              {/* Question dot */}
              <circle cx="21" cy="28.5" r="1.8" fill="#0a5cff" />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const CODE_GLYPHS = [
  { x: '30%', y: '48%', glyph: '</>', color: 'text-blue' },
  { x: '68%', y: '44%', glyph: '{ }', color: 'text-indigo-600' },
  { x: '74%', y: '66%', glyph: '=>', color: 'text-cyan-700' },
  { x: '24%', y: '68%', glyph: '01', color: 'text-blue-500' },
  { x: '62%', y: '36%', glyph: '// build', color: 'text-mint-dark' },
];

/**
 * STATE D: LEARNING
 * - Subtle animated highlight near the laptop
 * - Tiny code symbols floating gently around the laptop
 * - Gentle floating sparks and decorative elements
 * - Maintains original illustration
 */
export function AxelLearningOverlay({ show, animated }: { show: boolean } & Gate) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Screen glow highlight near the laptop */}
          <motion.div
            aria-hidden
            className="absolute left-[40%] top-[54%] h-[24%] w-[28%] rounded-2xl bg-cyan/25 blur-xl"
            animate={animated ? { opacity: [0.35, 0.75, 0.35], scale: [0.95, 1.05, 0.95] } : { opacity: 0.5 }}
            transition={animated ? { duration: 2.4, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
          />

          {/* Floating code symbols */}
          {CODE_GLYPHS.map((g, i) => (
            <motion.span
              key={g.glyph + i}
              className={`absolute font-mono text-[11px] font-extrabold sm:text-[13px] ${g.color} drop-shadow-sm`}
              style={{ left: g.x, top: g.y }}
              initial={{ opacity: 0, y: 8, scale: 0.8 }}
              animate={
                animated
                  ? {
                      opacity: [0, 1, 1, 0],
                      y: [8, -4, -12, -22],
                      scale: [0.8, 1, 1, 0.9],
                    }
                  : { opacity: 0.8, y: -6 }
              }
              transition={
                animated
                  ? {
                      duration: 3.2,
                      repeat: Infinity,
                      ease: 'easeOut',
                      delay: i * 0.45,
                    }
                  : { duration: 0.3 }
              }
            >
              {g.glyph}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const STAR_POS = [
  { x: '14%', y: '16%', size: 'w-7 h-7' },
  { x: '82%', y: '12%', size: 'w-8 h-8' },
  { x: '88%', y: '42%', size: 'w-6 h-6' },
  { x: '9%', y: '52%', size: 'w-6 h-6' },
  { x: '44%', y: '5%', size: 'w-7 h-7' },
  { x: '70%', y: '80%', size: 'w-6 h-6' },
];

const CONFETTI = [
  { x: '16%', color: 'bg-sun', delay: 0 },
  { x: '28%', color: 'bg-blue', delay: 0.15 },
  { x: '42%', color: 'bg-mint', delay: 0.3 },
  { x: '58%', color: 'bg-lilac', delay: 0.08 },
  { x: '72%', color: 'bg-coral', delay: 0.22 },
  { x: '86%', color: 'bg-sun', delay: 0.35 },
  { x: '92%', color: 'bg-blue', delay: 0.18 },
];

/**
 * STATE E: CELEBRATING
 * - Yellow stars around Axel
 * - Animated small confetti elements drifting downward
 * - Temporary success sparkle burst
 * - Character gently lifts (orchestrated in AxelMotionController)
 * - Returns smoothly to idle
 */
export function AxelCelebratingOverlay({ show, animated }: { show: boolean } & Gate) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 overflow-visible pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Yellow twinkling stars */}
          {STAR_POS.map((s, i) => (
            <motion.svg
              key={`star-${i}`}
              viewBox="0 0 24 24"
              className={`absolute ${s.size} text-sun drop-shadow-[0_2px_8px_rgba(255,213,79,0.6)]`}
              style={{ left: s.x, top: s.y }}
              initial={{ opacity: 0, scale: 0 }}
              animate={
                animated
                  ? {
                      opacity: [0, 1, 1, 0],
                      scale: [0, 1.15, 1, 0.7],
                      rotate: [0, 15, -15, 0],
                    }
                  : { opacity: 1, scale: 1 }
              }
              transition={
                animated
                  ? {
                      duration: 1.8,
                      repeat: Infinity,
                      repeatDelay: 0.4,
                      ease: 'easeInOut',
                      delay: i * 0.14,
                    }
                  : { duration: 0.3 }
              }
            >
              <path
                d={SPARKLE_PATH}
                fill="currentColor"
                stroke="#101D5A"
                strokeWidth={1.2}
                strokeLinejoin="round"
              />
            </motion.svg>
          ))}

          {/* Falling confetti pieces */}
          {animated &&
            CONFETTI.map((c, i) => (
              <motion.span
                key={`confetti-${i}`}
                aria-hidden
                className={`absolute top-0 h-3 w-1.5 rounded-[1px] ${c.color} shadow-xs`}
                style={{ left: c.x }}
                initial={{ y: '-8%', opacity: 0, rotate: 0 }}
                animate={{
                  y: '115%',
                  opacity: [0, 1, 1, 0],
                  rotate: [0, 180, 360],
                  x: [0, (i % 2 === 0 ? 12 : -12), 0],
                }}
                transition={{
                  duration: 1.8 + (i % 3) * 0.25,
                  repeat: Infinity,
                  repeatDelay: 0.3,
                  ease: 'easeIn',
                  delay: c.delay,
                }}
              />
            ))}

          {/* Temporary success sparkle burst */}
          <motion.div
            aria-hidden
            className="absolute left-[48%] top-[14%] h-[16%] w-[16%] rounded-full bg-sun/65 blur-lg"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: [0, 0.85, 0], scale: [0.3, 1.8, 2.2] }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * STATE F: POINTING
 * - Subtle hand-drawn curved indicator arrow pointing toward the CTA / code snippet
 * - Accent sparkle at the target area
 */
export function AxelPointingOverlay({ show, animated }: { show: boolean } & Gate) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="absolute inset-0 overflow-visible pointer-events-none z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Target doodle arrow pointing towards the CTA / programming window */}
          <motion.div
            className="absolute left-[2%] top-[34%]"
            initial={{ scale: 0.8, x: 10, opacity: 0 }}
            animate={
              animated
                ? { scale: [0.95, 1.05, 0.95], x: [0, -6, 0], opacity: 1 }
                : { scale: 1, x: 0, opacity: 1 }
            }
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <svg width="48" height="36" viewBox="0 0 48 36" fill="none">
              <path
                d="M44 18 C32 18 16 20 6 18 M6 18 L16 10 M6 18 L16 26"
                stroke="#FFCA3A"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

