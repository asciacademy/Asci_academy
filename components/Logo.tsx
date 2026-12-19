import { BRAND } from '@/lib/brand';

const sizes = {
  sm: { text: 'text-[17px]', mark: 'h-8 w-8', imgPad: 'p-0' },
  md: { text: 'text-[19px]', mark: 'h-9 w-9', imgPad: 'p-0' },
  lg: { text: 'text-[23px]', mark: 'h-11 w-11', imgPad: 'p-0' },
} as const;

export default function Logo({
  size = 'md',
  compact = false,
  inverted = false,
}: {
  size?: keyof typeof sizes;
  compact?: boolean;
  inverted?: boolean;
}) {
  const s = sizes[size];
  return (
    <span className="inline-flex items-center gap-2.5 select-none" title={BRAND.fullName}>
      <span
        aria-hidden="true"
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] ${s.mark} ${
          inverted
            ? 'bg-white p-[3px] ring-1 ring-white/25'
            : 'bg-white p-[2px] ring-1 ring-black/8 dark:bg-white dark:ring-white/15'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={BRAND.logo}
          alt=""
          width={44}
          height={44}
          className="h-full w-full object-contain"
        />
      </span>
      <span
        className={`font-display font-bold tracking-[-0.03em] leading-none ${
          inverted ? 'text-white' : 'text-[var(--ds-heading)]'
        } ${s.text}`}
      >
        {BRAND.short}
        {!compact && (
          <span
            className={`ml-1 font-semibold tracking-[-0.02em] ${
              inverted ? 'text-[#29BFFB]' : 'text-[var(--ds-primary-text,var(--ds-primary))]'
            }`}
          >
            Academy
          </span>
        )}
      </span>
    </span>
  );
}
