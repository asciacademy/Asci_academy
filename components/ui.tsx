import Link from 'next/link';
import type { ComponentProps, ReactNode } from 'react';
import { Check, CheckCircle2, Clock, AlertCircle, FileText, Lock, XCircle, Info, BookmarkCheck, Inbox } from 'lucide-react';
import CountUp from './motion/CountUp';
import { CompanyLogoBadge } from './CompanyLogoBadge';
import type { ApplicationStatus, CourseStatus, OpportunityStatus, RequestStatus } from '@/lib/types';

type Variant = 'default' | 'primary' | 'sun' | 'danger' | 'outline' | 'ghost';
const btn = (variant: Variant = 'default', size?: 'sm' | 'lg') =>
  [
    'doodle-btn',
    variant !== 'default' && `doodle-btn-${variant}`,
    size === 'sm' && 'doodle-btn-sm',
    size === 'lg' && 'px-5 py-2.5 text-[15px]',
  ].filter(Boolean).join(' ');

export function Button({
  variant,
  size,
  className = '',
  ...props
}: ComponentProps<'button'> & { variant?: Variant; size?: 'sm' | 'lg' }) {
  return <button {...props} className={`${btn(variant, size)} ${className}`} />;
}

export function ButtonLink({
  variant,
  size,
  className = '',
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant; size?: 'sm' | 'lg' }) {
  return <Link {...props} className={`${btn(variant, size)} ${className}`} />;
}

export function Card({
  className = '',
  hover,
  ...props
}: ComponentProps<'div'> & { hover?: boolean }) {
  return <div {...props} className={`doodle-card ${hover ? 'doodle-card-hover' : ''} ${className}`} />;
}

export function PageHeader({
  title,
  subtitle,
  action,
  handwrittenBadge,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
  handwrittenBadge?: string;
}) {
  return (
    <div data-reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
      <div className="min-w-0">
        {handwrittenBadge && (
          <p className="mb-1.5 text-[13px] font-semibold text-[#0D6EFD]">{handwrittenBadge}</p>
        )}
        <h1 className="text-balance text-[26px] font-bold leading-[1.18] tracking-[-0.025em] text-[#0F172A] sm:text-[30px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 max-w-[64ch] text-pretty text-[14.5px] leading-relaxed text-[#475569]">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="flex flex-wrap items-center gap-2.5">{action}</div>}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
  htmlFor,
  required,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
  htmlFor?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label htmlFor={htmlFor} className="block text-[13.5px] font-semibold text-navy">
          {label} {required && <span className="text-coral">*</span>}
        </label>
        {hint && <span className="text-[12px] text-navy-muted">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function Input(props: ComponentProps<'input'>) {
  return <input {...props} className={`doodle-input ${props.className ?? ''}`} />;
}

export function Textarea(props: ComponentProps<'textarea'>) {
  return <textarea rows={4} {...props} className={`doodle-input ${props.className ?? ''}`} />;
}

export function Select(props: ComponentProps<'select'>) {
  return <select {...props} className={`doodle-input pr-8 cursor-pointer ${props.className ?? ''}`} />;
}

export function Chip({
  children,
  className = '',
  icon,
}: {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span className={`doodle-chip ${className}`}>
      {icon && <span className="opacity-80">{icon}</span>}
      {children}
    </span>
  );
}

const STATUS_STYLE: Record<string, { bg: string; icon: ReactNode; text: string }> = {
  published: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Live', icon: <CheckCircle2 className="h-3 w-3" /> },
  hired: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Hired', icon: <Check className="h-3 w-3" /> },
  accepted: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Accepted', icon: <Check className="h-3 w-3" /> },
  pending: { bg: 'bg-yellow-soft text-yellow-dark border-yellow-dark/25', text: 'In review', icon: <Clock className="h-3 w-3" /> },
  applied: { bg: 'bg-blue-soft text-blue border-blue/25', text: 'Applied', icon: <Clock className="h-3 w-3" /> },
  requested: { bg: 'bg-blue-soft text-blue border-blue/25', text: 'Requested', icon: <Clock className="h-3 w-3" /> },
  shortlisted: { bg: 'bg-lilac-soft text-lilac border-lilac/25', text: 'Shortlisted', icon: <BookmarkCheck className="h-3 w-3" /> },
  draft: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Draft', icon: <FileText className="h-3 w-3" /> },
  closed: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Closed', icon: <Lock className="h-3 w-3" /> },
  archived: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Archived', icon: <Lock className="h-3 w-3" /> },
  approved: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Approved', icon: <Check className="h-3 w-3" /> },
  withdrawn: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Withdrawn', icon: <XCircle className="h-3 w-3" /> },
  cancelled: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Cancelled', icon: <XCircle className="h-3 w-3" /> },
  rejected: { bg: 'bg-coral-soft text-coral border-coral/25', text: 'Rejected', icon: <AlertCircle className="h-3 w-3" /> },
  declined: { bg: 'bg-coral-soft text-coral border-coral/25', text: 'Declined', icon: <AlertCircle className="h-3 w-3" /> },
};

export function StatusBadge({
  status,
  className = '',
}: {
  status: OpportunityStatus | ApplicationStatus | RequestStatus | CourseStatus | 'approved';
  className?: string;
}) {
  const meta = STATUS_STYLE[status] ?? { bg: 'bg-paper-2 text-navy border-line-strong', text: status, icon: null };
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-[12px] font-semibold ${meta.bg} ${className}`}>
      {meta.icon}
      {meta.text}
    </span>
  );
}

export function Notice({
  tone = 'info',
  children,
  className = '',
}: {
  tone?: 'info' | 'error' | 'success';
  children: ReactNode;
  className?: string;
}) {
  const config = {
    info: { box: 'bg-blue-soft border-blue/25 text-navy', icon: <Info className="h-4 w-4 text-blue" /> },
    error: { box: 'bg-coral-soft border-coral/30 text-[#b91c1c]', icon: <AlertCircle className="h-4 w-4" /> },
    success: { box: 'bg-mint-soft border-mint-dark/25 text-mint-dark', icon: <CheckCircle2 className="h-4 w-4" /> },
  }[tone];

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-[13.5px] font-medium leading-relaxed ${config.box} ${className}`}
    >
      <span className="mt-0.5 shrink-0">{config.icon}</span>
      <div className="flex-1">{children}</div>
    </div>
  );
}

export function EmptyState({
  title,
  children,
  action,
  icon,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  icon?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white px-6 py-12 text-center shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="mx-auto mb-3.5 grid h-11 w-11 place-items-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#0D6EFD]">
        {icon || <Inbox className="h-5 w-5" />}
      </div>
      <p className="text-[16px] font-semibold text-[#0F172A]">{title}</p>
      {children && <div className="mx-auto mt-1.5 max-w-[440px] text-[13.5px] leading-relaxed text-[#475569]">{children}</div>}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

export function OrgMark({
  text,
  logoUrl,
  className = '',
}: {
  text?: string | null;
  logoUrl?: string | null;
  className?: string;
}) {
  return <CompanyLogoBadge company={text} logoUrl={logoUrl} size="md" className={className} />;
}

export function StatTile({
  label,
  value,
  tone = 'bg-white',
  icon,
  trend,
  href,
}: {
  label: string;
  value: ReactNode;
  tone?: string;
  icon?: ReactNode;
  trend?: string;
  href?: string;
}) {
  const body = (
    <>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12.5px] font-semibold text-[#64748B]">{label}</span>
        {icon && <span className="grid h-8 w-8 place-items-center rounded-xl border border-[#E2E2E2] bg-[#F6F8FA] text-[#1C4980]">{icon}</span>}
      </div>
      <div className="mt-2.5 text-[28px] font-bold leading-none tabular-nums tracking-[-0.028em] text-[#1C4980]">
        {typeof value === 'number' ? <CountUp value={value} /> : value}
      </div>
      {trend && <div className="mt-2 text-[12px] font-medium text-[#64748B]">{trend}</div>}
    </>
  );
  const cls = `rounded-2xl border border-[#E2E2E2] ${href ? 'tl-card-interactive' : ''} ${tone} group block p-5`;
  return href ? <Link href={href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>;
}

export function ProgressBar({
  value,
  max = 100,
  label,
  className = '',
}: {
  value: number;
  max?: number;
  label?: string;
  className?: string;
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <div className="flex justify-between text-[12px] font-semibold text-navy">
          <span>{label}</span>
          <span className="font-mono tabular-nums">{percentage}%</span>
        </div>
      )}
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-paper-2">
        <div
          className="h-full rounded-full bg-blue transition-[width] duration-500 ease-out"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function HandwrittenNote({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
  rotate?: number;
}) {
  return (
    <span className={`inline-block text-[13px] font-semibold text-[#0D6EFD] leading-snug ${className}`}>
      {children}
    </span>
  );
}

export function formatDate(d: string | null) {
  if (!d) return null;
  return new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** Deadlines are `date` columns: a listing stays open until the end of that day in IST. */
export function deadlineEnd(deadline: string) {
  return new Date(`${deadline.slice(0, 10)}T23:59:59+05:30`).getTime();
}

/** Whole days remaining (0 = last day, negative = closed). */
export function daysUntil(deadline: string) {
  const end = deadlineEnd(deadline);
  if (end < Date.now()) return -1;
  const todayIST = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  return Math.round((new Date(`${deadline.slice(0, 10)}T00:00:00Z`).getTime() - new Date(`${todayIST}T00:00:00Z`).getTime()) / 86_400_000);
}

/** Today's date in IST as YYYY-MM-DD, for comparing against `date` columns. */
export function todayIST(offsetDays = 0) {
  return new Date(Date.now() + offsetDays * 86_400_000).toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
}

export function daysLeft(deadline: string | null) {
  if (!deadline) return null;
  const days = daysUntil(deadline);
  if (days < 0) return 'Closed';
  if (days === 0) return 'Last day';
  return `${days} day${days === 1 ? '' : 's'} left`;
}
