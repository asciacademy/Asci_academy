import { BRAND } from '@/lib/brand';

const sizes = {
  sm: { text: 'text-[17px]', mark: 'w-7 h-7', icon: 'h-3.5 w-3.5', dot: 'h-1.5 w-1.5' },
  md: { text: 'text-[19px]', mark: 'w-8 h-8', icon: 'h-4 w-4', dot: 'h-2 w-2' },
  lg: { text: 'text-[23px]', mark: 'w-10 h-10', icon: 'h-5 w-5', dot: 'h-2 w-2' },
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
        className={`relative grid place-items-center rounded-[10px] border transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] ${s.mark} ${
          inverted
            ? 'border-white/25 bg-[#0073E6] text-white'
            : 'border-[#005BB8] bg-[#0073E6] text-white shadow-[0_3px_10px_-2px_rgba(0,115,230,0.45)]'
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" className={s.icon} aria-hidden="true">
          <path
            d="M8 7L3.5 12L8 17M16 7L20.5 12L16 17M13.5 5.5L10.5 18.5"
            stroke="currentColor"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          className={`absolute -right-0.5 -top-0.5 rounded-full border border-white bg-[#FFC700] ${s.dot}`}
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
              inverted ? 'text-[#93C5FD]' : 'text-[var(--ds-primary)]'
            }`}
          >
            Academy
          </span>
        )}
      </span>
    </span>
  );
}
