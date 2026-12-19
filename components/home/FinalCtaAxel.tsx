'use client';

import { useState } from 'react';
import { AxelMascot } from '@/components/design-system/mascot/AxelMascot';

const CHEERS = [
  'You got this',
  'First lesson takes 5 mins',
  'See you in the labs',
];

export default function FinalCtaAxel() {
  const [clicks, setClicks] = useState(0);

  return (
    <button
      type="button"
      onClick={() => setClicks((c) => c + 1)}
      aria-label="High-five Axel"
      className="mx-auto mb-6 inline-flex items-center gap-3 border-2 border-[var(--hm-ink)] bg-[var(--hm-yellow)] px-3.5 py-1.5 text-left text-[var(--hm-ink)] transition-colors duration-150 hover:bg-[var(--hm-paper-3)] cursor-pointer"
    >
      <AxelMascot
        size={32}
        pose={clicks > 0 ? 'celebrate' : 'wave'}
        expression={clicks > 0 ? 'wink' : 'happy'}
        animated
      />
      <span className="text-[13.5px] font-bold">
        {clicks > 0 ? CHEERS[(clicks - 1) % CHEERS.length] : 'Ready to build? High-five Axel'}
      </span>
    </button>
  );
}
