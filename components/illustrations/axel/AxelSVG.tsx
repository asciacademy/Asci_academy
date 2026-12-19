'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AxelBackpackBody, AxelBackpackStraps, AxelTorso } from './AxelBody';
import { AxelHead } from './AxelHead';
import { AxelArms } from './AxelArms';
import { AxelBooks, AxelLaptopDevice, AxelMug, AxelDeskLine } from './AxelLaptop';
import {
  AxelBackgroundBlob,
  AxelRays,
  AxelCrown,
  AxelRocket,
  AxelStars,
  AxelQuestionMark,
} from './AxelDoodles';
import { AXEL_STATE_CONFIG, ENTRANCE, IDLE_MOTION } from './axelVariants';
import type { AxelState } from './axelVariants';

export interface AxelSVGProps {
  state: AxelState;
  /** false disables every continuous character loop (reduced motion or out of view) */
  animated: boolean;
  /** decorative loops — defaults to `animated`, switched off on small screens */
  decorative?: boolean;
  className?: string;
}

export function AxelSVG({ state, animated, decorative, className }: AxelSVGProps) {
  const config = AXEL_STATE_CONFIG[state];
  const deco = decorative ?? animated;

  return (
    <svg
      viewBox="0 0 820 660"
      className={className}
      role="img"
      aria-label="Axel, the ASCI Academy study companion, thinking at his laptop"
    >
      <g id="background-doodles">
        <AxelBackgroundBlob animated={deco} />
        <AxelRays animated={deco} />
      </g>

      <motion.g
        id="axel-character"
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: ENTRANCE.character.duration, delay: ENTRANCE.character.delay, ease: ENTRANCE.character.ease }}
      >
        <motion.g
          id="axel-idle-float"
          animate={animated ? IDLE_MOTION.floating.animate : { y: 0 }}
          transition={animated ? IDLE_MOTION.floating.transition : undefined}
        >
          <motion.g
            id="axel-breathing"
            style={{ originX: '430px', originY: '420px' }}
            animate={animated ? IDLE_MOTION.breathing.animate : { scaleY: 1, scaleX: 1 }}
            transition={animated ? IDLE_MOTION.breathing.transition : undefined}
          >
            <g id="backpack">
              <AxelBackpackBody />
            </g>

            <g id="body">
              <AxelTorso />
              <AxelBackpackStraps />
            </g>

            <g transform="translate(0, -16)">
              <motion.g
                id="head-entrance"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: ENTRANCE.head.duration, delay: ENTRANCE.head.delay, ease: ENTRANCE.head.ease }}
              >
                <AxelHead config={config} animated={animated} />
              </motion.g>
            </g>

            <g id="foreground-desk">
              <AxelBooks />
              <AxelLaptopDevice />
              <AxelMug animated={deco} />
              <AxelDeskLine />
            </g>

            <g id="arms">
              <AxelArms pose={config.arms} animated={animated} />
            </g>
          </motion.g>
        </motion.g>
      </motion.g>

      <g id="foreground-doodles">
        <AxelCrown animated={deco} />
        <AxelRocket animated={deco} />
        <AxelQuestionMark show={config.showQuestionMark} />
        <AxelStars show={config.showStars} />
      </g>
    </svg>
  );
}
