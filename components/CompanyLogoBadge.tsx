'use client';

import { useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { CompanyLogo } from './CompanyLogos';

const BOX_SIZE = {
  sm: 'h-9 w-9 rounded-lg p-1',
  md: 'h-11 w-11 rounded-xl p-1.5',
  lg: 'h-12 w-12 rounded-xl p-1.5',
} as const;

const LOGO_SIZE = {
  sm: 'md',
  md: 'lg',
  lg: 'lg',
} as const;

export function CompanyLogoBadge({
  company,
  logoUrl,
  size = 'md',
  className = '',
}: {
  company?: string | null;
  logoUrl?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const label = (company || 'ASCI Partner').trim();
  const useRemoteImg = Boolean(logoUrl) && !failed;

  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden border border-[#E2E2E2] bg-white shadow-2xs ${BOX_SIZE[size]} ${className}`}
    >
      {useRemoteImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={logoUrl!}
          alt={`${label} logo`}
          width={36}
          height={36}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full rounded-md object-contain"
        />
      ) : (
        <CompanyLogo name={label} size={LOGO_SIZE[size]} />
      )}
    </span>
  );
}

export function VerifiedOrgIcon({ verified }: { verified?: boolean }) {
  if (!verified) return null;
  return (
    <BadgeCheck
      aria-label="Verified organisation"
      className="h-4 w-4 shrink-0 text-[#0073E6]"
    />
  );
}
