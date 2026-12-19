'use client';

import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { AxelSVG } from './AxelSVG';
import type { AxelState } from './axelVariants';

/**
 * Drives Axel's named states. `play` switches to a state and, when a hold is given,
 * returns to the base state afterwards — so states only change for a reason.
 */
export function useAxelState(base: AxelState = 'idle') {
  const [state, setState] = useState<AxelState>(base);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = useCallback(() => {
    if (timer.current) {
      clearTimeout(timer.current);
      timer.current = null;
    }
  }, []);

  const play = useCallback(
    (next: AxelState, holdMs?: number) => {
      clear();
      setState(next);
      if (holdMs) {
        timer.current = setTimeout(() => setState(base), holdMs);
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

export interface AxelControllerProps {
  state: AxelState;
  /** character loops (breathing, blinking, floating) */
  animated: boolean;
  /** decorative loops (crown, rocket, blob, steam) — switched off on small screens */
  decorative?: boolean;
  className?: string;
}

/** Memoised so hero re-renders don't restart Axel's animation loops */
export const AxelController = memo(function AxelController({
  state,
  animated,
  decorative,
  className,
}: AxelControllerProps) {
  return <AxelSVG state={state} animated={animated} decorative={decorative} className={className} />;
});
