'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AxelHairBack, AxelHairFront } from './AxelHair';
import { AxelFaceBase, AxelEyes, AxelEyebrows, AxelMouth } from './AxelFace';
import { STATE_SPRING, IDLE_MOTION } from './axelVariants';
import type { AxelStateConfig } from './axelVariants';

export function AxelHead({ config, animated }: { config: AxelStateConfig; animated: boolean }) {
  return (
    <motion.g
      id="head"
      style={{ originX: '430px', originY: '268px' }}
      animate={{ rotate: config.headTilt, y: config.headShift }}
      transition={STATE_SPRING}
    >
      <motion.g
        animate={animated ? { rotate: [0, 0.6, 0, -0.5, 0] } : { rotate: 0 }}
        transition={animated ? IDLE_MOTION.hairDrift.transition : undefined}
        style={{ originX: '430px', originY: '210px' }}
      >
        <AxelHairBack />
      </motion.g>

      <AxelFaceBase />
      <AxelEyebrows pose={config.eyebrows} />
      <AxelEyes pose={config.eyes} animated={animated} />
      <AxelMouth pose={config.mouth} />

      <motion.g
        animate={animated ? { rotate: [0, -0.8, 0, 0.6, 0] } : { rotate: 0 }}
        transition={animated ? { ...IDLE_MOTION.hairDrift.transition, delay: 0.15 } : undefined}
        style={{ originX: '430px', originY: '190px' }}
      >
        <AxelHairFront />
      </motion.g>
    </motion.g>
  );
}
