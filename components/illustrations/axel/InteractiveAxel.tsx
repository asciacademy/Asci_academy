'use client';

import React, { useRef } from 'react';
import { useInView } from 'framer-motion';
import { AxelSVG } from './AxelSVG';
import { useInteractiveCharacter, type DoodleCharacterState } from '@/components/motion/hooks';
import type { AxelState } from './axelVariants';

export interface InteractiveAxelProps {
  initialState?: DoodleCharacterState;
  /** Whether to trigger organic blinks and glance cycles when idle */
  autonomousIdle?: boolean;
  size?: number | string;
  className?: string;
  /** Optional interactive controls toolbar */
  showControls?: boolean;
  onStateChange?: (state: DoodleCharacterState) => void;
}

const ALL_STATES: { state: DoodleCharacterState; label: string; icon: string }[] = [
  { state: 'idle', label: 'Idle', icon: '🌱' },
  { state: 'blink', label: 'Blink', icon: '👁️' },
  { state: 'lookAround', label: 'Look Around', icon: '👀' },
  { state: 'think', label: 'Think', icon: '💡' },
  { state: 'wave', label: 'Wave', icon: '👋' },
  { state: 'point', label: 'Point', icon: '👉' },
  { state: 'celebrate', label: 'Celebrate', icon: '🎉' },
  { state: 'typing', label: 'Typing', icon: '💻' },
];

/**
 * InteractiveAxel:
 * Reusable character motion component supporting all 8 required states:
 * Idle, Blink, Look Around, Think, Wave, Point, Celebrate, and Typing.
 * 
 * Includes an autonomous idle engine that performs natural blinks and looks around
 * when resting, with full reduced-motion and in-viewport gating.
 */
export function InteractiveAxel({
  initialState = 'idle',
  autonomousIdle = true,
  size = 360,
  className = '',
  showControls = false,
  onStateChange,
}: InteractiveAxelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: '0px 0px -10% 0px' });

  const { state, play, reset } = useInteractiveCharacter({
    baseState: initialState,
    autonomousIdle,
    inView,
  });

  const handleStateClick = (nextState: DoodleCharacterState) => {
    play(nextState, nextState === 'idle' ? undefined : 3000);
    onStateChange?.(nextState);
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col items-center select-none ${className}`}
    >
      {/* Primary SVG Character with separated groups for head, arms, face, and doodles */}
      <div
        className="w-full flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.01]"
        onClick={() => {
          // Cycle to a fun state on click
          const interactiveStates: DoodleCharacterState[] = ['wave', 'celebrate', 'think', 'point'];
          const randomState = interactiveStates[Math.floor(Math.random() * interactiveStates.length)];
          handleStateClick(randomState);
        }}
        title="Click Axel to interact!"
      >
        <AxelSVG
          state={state as AxelState}
          animated={inView}
          decorative={inView}
          className="max-w-full h-auto"
        />
      </div>

      {/* Optional Debug / Interactive Controls Strip */}
      {showControls && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 p-2 rounded-2xl bg-white/90 border border-navy/10 shadow-glass-xs backdrop-blur-md">
          {ALL_STATES.map((s) => (
            <button
              key={s.state}
              type="button"
              onClick={() => handleStateClick(s.state)}
              className={`px-2.5 py-1 rounded-xl text-[12px] font-bold transition-all min-h-[34px] flex items-center gap-1 cursor-pointer ${
                state === s.state
                  ? 'bg-blue text-white shadow-2xs'
                  : 'bg-transparent text-navy/70 hover:bg-navy/5 hover:text-navy'
              }`}
            >
              <span>{s.icon}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default InteractiveAxel;
