import React from 'react';
import { AXEL_COLORS as C } from './axelVariants';

/** The backpack's main volume, sitting behind the torso on Axel's back shoulder */
export function AxelBackpackBody() {
  return (
    <g id="backpack-body">
      <path
        d="M492 306c6-22 26-34 48-30 24 4 38 22 40 46l4 102c1 18-12 32-30 33l-62 2z"
        fill={C.blueSecondary}
        stroke={C.outline}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <path
        d="M500 318c6-14 22-20 38-16 17 4 27 17 28 34"
        fill="none"
        stroke={C.outline}
        strokeWidth={2.2}
        strokeLinecap="round"
        opacity={0.45}
      />
      <rect x="518" y="352" width="32" height="40" rx="9" fill={C.lavender} stroke={C.outline} strokeWidth={2.4} />
      <path d="M526 372h16" stroke={C.navy} strokeWidth={3} strokeLinecap="round" opacity={0.5} />
    </g>
  );
}

/** Shoulder straps rendered after the hoodie so they cross the chest convincingly */
export function AxelBackpackStraps() {
  return (
    <g id="backpack-straps">
      <path d="M386 302c-8 30-9 64-4 92" fill="none" stroke={C.outline} strokeWidth={15} strokeLinecap="round" />
      <path d="M386 302c-8 30-9 64-4 92" fill="none" stroke={C.blueSecondary} strokeWidth={10} strokeLinecap="round" />
      <rect x="373" y="352" width="17" height="14" rx="4" fill={C.lavender} stroke={C.outline} strokeWidth={2} />

      <path d="M474 302c9 28 10 62 5 90" fill="none" stroke={C.outline} strokeWidth={15} strokeLinecap="round" />
      <path d="M474 302c9 28 10 62 5 90" fill="none" stroke={C.blueSecondary} strokeWidth={10} strokeLinecap="round" />
      <rect x="470" y="352" width="17" height="14" rx="4" fill={C.lavender} stroke={C.outline} strokeWidth={2} />
    </g>
  );
}

/** Hoodie torso: body, hood collar, drawstrings and the ASCI chest print */
export function AxelTorso() {
  return (
    <g id="hoodie-torso">
      {/* neck */}
      <path d="M404 272h52v32c0 10-12 16-26 16s-26-6-26-16z" fill={C.white} stroke={C.outline} strokeWidth={3} />

      {/* hood draped behind the neck and shoulders */}
      <path
        d="M352 300c8-26 32-44 78-44s70 18 78 44c-14 14-42 22-78 22s-64-8-78-22z"
        fill={C.lavenderLight}
        stroke={C.outline}
        strokeWidth={2.8}
        strokeLinejoin="round"
      />

      {/* main torso */}
      <path
        d="M330 300c-30 10-54 36-62 74-7 36-7 78-2 108h316c6-30 6-72-1-108-8-38-32-64-62-74-18 12-40 18-62 18-32 0-60-7-127-18z"
        fill={C.white}
        stroke={C.outline}
        strokeWidth={3.2}
      />
      <path
        d="M330 300c22 11 50 18 82 18 22 0 44-6 62-18"
        fill="none"
        stroke={C.outline}
        strokeWidth={2.6}
        opacity={0.55}
      />

      {/* zipper + drawstrings */}
      <path d="M430 320v108" stroke={C.lavender} strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      <path d="M402 318l-4 22" stroke={C.outline} strokeWidth={2.4} strokeLinecap="round" fill="none" />
      <path d="M458 318l4 22" stroke={C.outline} strokeWidth={2.4} strokeLinecap="round" fill="none" />
      <circle cx="397" cy="343" r="2.6" fill={C.sun} />
      <circle cx="463" cy="343" r="2.6" fill={C.sun} />

      {/* ASCI print + sparkle badge, matching the reference chest graphic */}
      <path
        d="M414 356l2.4 7.2 7.2 2.4-7.2 2.4-2.4 7.2-2.4-7.2-7.2-2.4 7.2-2.4z"
        fill={C.blueSecondary}
      />
      <text
        x="430"
        y="382"
        textAnchor="middle"
        fontFamily="var(--font-sans, system-ui), sans-serif"
        fontWeight={800}
        fontSize="13.5"
        letterSpacing="1.5"
        fill={C.navy}
      >
        ASCI
      </text>

      {/* cuffs peeking at the sides */}
      <path d="M332 452c10 4 22 4 32 0" stroke={C.outline} strokeWidth={2.2} strokeLinecap="round" fill="none" opacity={0.45} />
      <path d="M528 452c-10 4-22 4-32 0" stroke={C.outline} strokeWidth={2.2} strokeLinecap="round" fill="none" opacity={0.45} />
    </g>
  );
}
