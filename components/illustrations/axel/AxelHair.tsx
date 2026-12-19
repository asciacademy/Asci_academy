import React from 'react';
import { AXEL_COLORS as C } from './axelVariants';

/** Hair silhouette behind the face — the full tousled volume of the head */
export function AxelHairBack() {
  return (
    <g id="hair-back">
      <path
        d="M430 96c58 0 94 40 92 96-1 28-7 50-16 66-10 18-24 26-38 26h-76c-14 0-28-8-38-26-9-16-15-38-16-66-2-56 34-96 92-96z"
        fill={C.navy}
      />
      {/* loose strands falling past the jaw */}
      <path d="M344 200c-8 24-8 48 2 70 6-18 10-36 12-52z" fill={C.navy} />
      <path d="M516 200c8 24 8 48-2 70-6-18-10-36-12-52z" fill={C.navy} />
    </g>
  );
}

/** Tousled fringe, side tufts and cowlick — drawn over the face and eyes */
export function AxelHairFront() {
  return (
    <g id="hair-front">
      {/* cowlick sweeping up and across off the crown */}
      <path
        d="M438 100c22-26 50-38 82-34-26 6-44 18-54 34 16-2 30 2 42 10-24 2-42 8-54 18z"
        fill={C.navy}
      />

      {/* main fringe with pointed tufts along the hairline */}
      <path
        d="M348 222c-6-50 8-92 44-114 14-9 30-13 46-12 46 2 78 36 82 86 2 18 1 32-2 44
           -8-18-16-30-28-38 2 20-2 34-10 44-6-20-16-34-30-42 0 22-6 38-16 48
           -8-20-20-34-36-40-2 20-10 34-24 42-6-14-14-22-24-26-2 10-2 20-2 28z"
        fill={C.navy}
      />

      {/* lavender highlight streak inside the fringe */}
      <path
        d="M378 176c4-24 16-42 36-52-14 14-20 32-20 54-6 1-11 0-16-2z"
        fill={C.lavender}
        opacity={0.7}
      />
    </g>
  );
}
