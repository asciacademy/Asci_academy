import React, { type ReactNode } from 'react';

/**
 * DisplayHeading / HeroHeading — Crisp executive Inter display headline.
 */
export function DisplayHeading({
  children,
  as: Tag = 'h1',
  className = '',
}: {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}) {
  return (
    <Tag
      className={`font-display text-balance text-[clamp(2.15rem,4.2vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-[#0F172A] ${className}`}
    >
      {children}
    </Tag>
  );
}

export function HeroHeading({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <DisplayHeading as="h1" className={className}>{children}</DisplayHeading>;
}

/**
 * BrushHighlight / BrushHighlightText — Cobalt blue or yellow highlight accent.
 */
export function BrushHighlight({
  children,
  tone = 'blue',
  className = '',
}: {
  children: ReactNode;
  tone?: 'blue' | 'yellow' | 'red' | 'coral' | 'green' | 'mint' | 'black';
  variant?: 'swash' | 'sweep' | 'pill';
  animate?: boolean;
  heroTiming?: boolean;
  className?: string;
}) {
  const accentCls =
    tone === 'red' || tone === 'coral'
      ? 'text-[#DC2626]'
      : tone === 'green' || tone === 'mint'
        ? 'text-[#059669]'
        : tone === 'yellow'
          ? 'underline decoration-[#FDE047] decoration-[5px] underline-offset-4'
          : 'text-[#0D6EFD]';

  return <span className={`${accentCls} ${className}`}>{children}</span>;
}

export const BrushHighlightText = BrushHighlight;

/**
 * Annotation / HandwrittenLabel — Clean eyebrow badge/callout.
 */
export function Annotation({
  children,
  color = 'text-[#0D6EFD]',
  className = '',
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-[13px] font-semibold ${color} ${className}`}>
      {children}
    </span>
  );
}

export const HandwrittenLabel = Annotation;

/**
 * SectionHeading — Consistent section header with crisp Inter display title & clean subtitle.
 */
export function SectionHeading({
  note,
  title,
  as: Tag = 'h2',
  subtitle,
  align = 'left',
  action,
  className = '',
}: {
  note?: string;
  title: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  subtitle?: string;
  underlineColor?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}) {
  const centered = align === 'center';
  return (
    <div
      className={`flex flex-wrap items-end justify-between gap-4 ${
        centered ? 'flex-col items-center text-center' : ''
      } ${className}`}
    >
      <div className="max-w-[660px]">
        {note && (
          <p className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-0.5 text-[11.5px] font-semibold tracking-[0.01em] text-[#0D6EFD]">
            {note}
          </p>
        )}
        <Tag className="font-display text-balance text-[clamp(1.65rem,2.6vw,2.15rem)] font-bold leading-[1.14] tracking-[-0.028em] text-[#0F172A]">
          {title}
        </Tag>
        {subtitle && (
          <p className={`mt-2 max-w-[60ch] text-pretty text-[15px] leading-[1.6] text-[#475569] ${centered ? 'mx-auto' : ''}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/**
 * CodeText / CodeTypography — Monospace inline/block typography token.
 */
export function CodeText({
  children,
  tone = 'light',
  className = '',
}: {
  children: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const toneClasses =
    tone === 'dark'
      ? 'border-white/15 bg-white/10 text-[#93C5FD]'
      : 'border-[#DBEAFE] bg-[#F5F9FF] text-[#0D6EFD]';

  return (
    <code
      className={`tl-mono rounded-md border px-1.5 py-0.5 text-[0.875em] font-medium ${toneClasses} ${className}`}
    >
      {children}
    </code>
  );
}

export const CodeTypography = CodeText;

/**
 * InlineCodeText — Renders inline backtick-quoted segments (`code`) as monospace chips.
 */
export function InlineCodeText({
  text,
  tone = 'light',
  codeClassName = '',
}: {
  text: string;
  tone?: 'light' | 'dark';
  codeClassName?: string;
}) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((part, idx) =>
        part.startsWith('`') && part.endsWith('`') && part.length > 2 ? (
          <CodeText key={idx} tone={tone} className={codeClassName}>
            {part.slice(1, -1)}
          </CodeText>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}
