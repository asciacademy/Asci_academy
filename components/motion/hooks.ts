'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * All 8 primary character states required for Axel and student characters
 */
export type DoodleCharacterState =
  | 'idle'
  | 'blink'
  | 'lookAround'
  | 'think'
  | 'wave'
  | 'point'
  | 'celebrate'
  | 'typing';

export interface UseInteractiveCharacterOptions {
  /** Base rest state, default 'idle' */
  baseState?: DoodleCharacterState;
  /** Whether to enable natural autonomous idle cycles (blinking, looking around) */
  autonomousIdle?: boolean;
  /** Whether element is currently in viewport */
  inView?: boolean;
}

/**
 * Reusable character motion controller hook:
 * Manages all 8 named states, temporary emotion hold times,
 * and natural autonomous micro-interactions (blink, glance) when idle.
 */
export function useInteractiveCharacter({
  baseState = 'idle',
  autonomousIdle = true,
  inView = true,
}: UseInteractiveCharacterOptions = {}) {
  const [state, setState] = useState<DoodleCharacterState>(baseState);
  const isReducedMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idleCycleRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (idleCycleRef.current) {
      clearTimeout(idleCycleRef.current);
      idleCycleRef.current = null;
    }
  }, []);

  /**
   * Play a specific animation state.
   * If holdMs is provided, returns to baseState after that duration.
   */
  const play = useCallback(
    (next: DoodleCharacterState, holdMs?: number) => {
      clearTimers();
      setState(next);
      if (holdMs && holdMs > 0) {
        timerRef.current = setTimeout(() => {
          setState(baseState);
          timerRef.current = null;
        }, holdMs);
      }
    },
    [baseState, clearTimers],
  );

  /**
   * Instantly reset to the base state.
   */
  const reset = useCallback(() => {
    clearTimers();
    setState(baseState);
  }, [baseState, clearTimers]);

  // Autonomous idle cycle (organic blinks and looks around)
  useEffect(() => {
    if (!autonomousIdle || isReducedMotion || !inView || state !== 'idle') {
      return;
    }

    const scheduleNextIdleEvent = () => {
      // Random interval between 3.5s and 6s
      const delay = 3500 + Math.random() * 2500;
      idleCycleRef.current = setTimeout(() => {
        // 75% chance of blink, 25% chance of look around
        const isBlink = Math.random() > 0.25;
        if (isBlink) {
          setState('blink');
          timerRef.current = setTimeout(() => {
            setState('idle');
            scheduleNextIdleEvent();
          }, 320);
        } else {
          setState('lookAround');
          timerRef.current = setTimeout(() => {
            setState('idle');
            scheduleNextIdleEvent();
          }, 1400);
        }
      }, delay);
    };

    scheduleNextIdleEvent();

    return () => clearTimers();
  }, [autonomousIdle, isReducedMotion, inView, state, clearTimers]);

  return {
    state,
    play,
    reset,
    isIdle: state === 'idle',
  };
}

/**
 * Returns decoupled floating motion props for UI cards so they don't move in sync.
 */
export function useDecoupledFloat(index: number = 0) {
  const durations = [3.4, 4.2, 2.9, 3.8];
  const yOffsets = [6, -7, 5, -6];
  const rotates = [0.8, -1, 0.6, -0.7];

  const duration = durations[index % durations.length];
  const y = yOffsets[index % yOffsets.length];
  const rotate = rotates[index % rotates.length];

  return {
    animate: {
      y: [0, y, 0],
      rotate: [0, rotate, 0],
    },
    transition: {
      duration,
      repeat: Infinity,
      ease: 'easeInOut' as const,
      delay: index * 0.35,
    },
  };
}

/**
 * Safe wrapper around prefers-reduced-motion
 */
export function usePrefersReducedMotion(): boolean {
  const reduced = useReducedMotion();
  return Boolean(reduced);
}
