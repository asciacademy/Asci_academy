'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AXEL_HERO_STATE_MOTION,
  ENTRANCE_HERO,
  IDLE_FLOAT,
  STATE_SPRING,
  type AxelHeroState,
} from './axelHeroVariants';

/**
 * Reusable React interaction controller hook for Axel's motion states.
 * - `play(state, holdMs?)` transitions to the requested state, optionally reverting to base after `holdMs`.
 * - `reset()` reverts immediately to base state (default 'idle').
 * - Avoids constant rapid switching with clean timer management.
 */
export function useAxelHeroState(base: AxelHeroState = 'idle') {
  const [state, setState] = useState<AxelHeroState>(base);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const play = useCallback(
    (next: AxelHeroState, holdMs?: number) => {
      clear();
      setState(next);
      if (holdMs && holdMs > 0) {
        timer.current = setTimeout(() => {
          setState(base);
          timer.current = null;
        }, holdMs);
      }
    },
    [base, clear],
  );

  const reset = useCallback(() => {
    clear();
    setState(base);
  }, [base, clear]);

  useEffect(() => clear, [clear]);

  return { state, play, reset };
}

export interface AxelMotionControllerProps {
  state: AxelHeroState;
  /** Idle float and transitions active only when in-view and motion permitted */
  animated: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * AxelMotionController:
 * Structured in 3 decoupled motion layers:
 * Layer 1 (Entrance): 300–900ms fade-in and slight upward rise (y: 20 -> 0).
 * Layer 2 (Idle presence): 4-second continuous loop (5-7px vertical float, ±0.3° rotation, breathing scale).
 * Layer 3 (State dynamics): Spring-driven state transitions with typing vertical micro-variation.
 */
export function AxelMotionController({
  state,
  animated,
  children,
  className = '',
}: AxelMotionControllerProps) {
  const target = AXEL_HERO_STATE_MOTION[state];
  const isTyping = state === 'typing';

  return (
    // Layer 1: Entrance sequence with gentle spring
    <motion.div
      className={`relative h-full w-full ${className}`}
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={ENTRANCE_HERO.image}
    >
      {/* Layer 2: Idle presence continuous loop (starts at 1.3s after entrance) */}
      <motion.div
        className="relative h-full w-full"
        animate={
          animated
            ? {
                y: IDLE_FLOAT.animate.y,
                rotate: IDLE_FLOAT.animate.rotate,
                scale: IDLE_FLOAT.animate.scale,
              }
            : { y: 0, rotate: 0, scale: 1 }
        }
        transition={
          animated
            ? {
                ...IDLE_FLOAT.transition,
                delay: ENTRANCE_HERO.idleStart,
              }
            : { duration: 0.3 }
        }
      >
        {/* Layer 3: State-specific motion and micro-variations */}
        <motion.div
          className="relative h-full w-full"
          animate={
            animated && isTyping
              ? {
                  // Micro vertical position variation during typing
                  y: [target.y, target.y + 1.8, target.y],
                  rotate: target.rotate,
                  scale: target.scale,
                }
              : {
                  y: target.y,
                  rotate: target.rotate,
                  scale: target.scale,
                }
          }
          transition={
            animated && isTyping
              ? {
                  y: { duration: 0.45, repeat: Infinity, ease: 'easeInOut' },
                  rotate: STATE_SPRING,
                  scale: STATE_SPRING,
                }
              : STATE_SPRING
          }
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default AxelMotionController;
