'use client';

import React, { useState } from 'react';
import {
  TrendingUp, TrendingDown, CheckCircle2, Clock,
  AlertCircle, Check, Ban, ChevronLeft, ChevronRight, ArrowUpDown, Inbox
} from 'lucide-react';

/* ────────────────────────── 1. Cards ────────────────────────── */
export function Card({
  className = '',
  children,
  hover = false,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  hover?: boolean;
  notebook?: boolean;
  tapeText?: string;
}) {
  return (
    <div
      className={`relative rounded-xl border border-line bg-white p-5 shadow-glass-xs transition-[box-shadow,border-color] duration-150 ${hover ? 'hover:border-line-strong hover:shadow-glass-md cursor-pointer' : ''
        } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/* ────────────────────────── 2. Statistics & Metrics ────────────────────────── */
export function StatTile({
  label,
  value,
  trend,
  trendDirection = 'up',
  icon,
  accentColor = 'blue',
  className = '',
}: {
  label: string;
  value: React.ReactNode;
  trend?: string;
  trendDirection?: 'up' | 'down' | 'neutral';
  icon?: React.ReactNode;
  accentColor?: 'blue' | 'mint' | 'sun' | 'lilac' | 'cyan';
  className?: string;
}) {
  const accentBgs = {
    blue: 'bg-blue-soft text-blue border-blue/15',
    mint: 'bg-mint-soft text-mint-dark border-mint-dark/15',
    sun: 'bg-sun-soft text-yellow-dark border-yellow-dark/15',
    lilac: 'bg-lilac-soft text-lilac border-lilac/15',
    cyan: 'bg-cyan-soft text-cyan border-cyan/15',
  }[accentColor];

  return (
    <Card className={`flex flex-col justify-between ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-[12.5px] font-medium text-navy-muted">{label}</span>
        {icon && (
          <div className={`grid h-8 w-8 place-items-center rounded-lg border ${accentBgs} shrink-0`}>
            {icon}
          </div>
        )}
      </div>

      <div className="mt-3">
        <div className="text-[28px] sm:text-[32px] font-semibold text-navy leading-tight tracking-tight tabular-nums">
          {value}
        </div>
        {trend && (
          <div className="mt-1.5 flex items-center gap-1.5 text-[12px] font-medium">
            {trendDirection === 'up' && <TrendingUp className="h-3.5 w-3.5 text-mint-dark" />}
            {trendDirection === 'down' && <TrendingDown className="h-3.5 w-3.5 text-coral" />}
            <span
              className={
                trendDirection === 'up'
                  ? 'text-mint-dark'
                  : trendDirection === 'down'
                    ? 'text-coral'
                    : 'text-navy-muted'
              }
            >
              {trend}
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}

/* ────────────────────────── 3. Progress Bars & Donut ────────────────────────── */
export function ProgressBar({
  value,
  max = 100,
  label,
  showPercentage = true,
  tone = 'blue',
  className = '',
}: {
  value: number;
  max?: number;
  label?: string;
  showPercentage?: boolean;
  tone?: 'blue' | 'mint' | 'sun' | 'coral';
  className?: string;
}) {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));
  const fillColors = {
    blue: 'bg-blue',
    mint: 'bg-mint-dark',
    sun: 'bg-sun',
    coral: 'bg-coral',
  }[tone];

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center text-[12.5px] font-semibold text-navy">
          {label && <span>{label}</span>}
          {showPercentage && <span className="font-mono tabular-nums">{percentage}%</span>}
        </div>
      )}
      <div className="h-2 w-full overflow-hidden rounded-full bg-paper-2">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${fillColors}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export function ProgressDonut({
  percentage = 75,
  size = 72,
  strokeWidth = 6,
  label,
}: {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  label?: string;
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (Math.min(100, Math.max(0, percentage)) / 100) * circumference;

  return (
    <div className="relative inline-flex flex-col items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#0A5CE6"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center font-sans font-semibold text-[14px] tabular-nums text-navy">
        <span>{percentage}%</span>
        {label && <span className="text-[10px] text-navy-muted font-medium -mt-0.5">{label}</span>}
      </div>
    </div>
  );
}

/* ────────────────────────── 4. Pure SVG Micro-Charts ────────────────────────── */
export function Sparkline({
  data = [12, 19, 14, 25, 22, 32, 28, 45, 42, 60],
  width = 140,
  height = 40,
  color = '#0A5CE6',
}: {
  data?: number[];
  width?: number;
  height?: number;
  color?: string;
}) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);

  const points = data.map((d, i) => {
    const x = i * stepX;
    const y = height - ((d - min) / range) * (height - 8) - 4;
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(' L ')}`;
  const areaD = `${pathD} L ${width},${height} L 0,${height} Z`;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`sparkGrad-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <path d={areaD} fill={`url(#sparkGrad-${color.replace('#', '')})`} />
      <path d={pathD} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MicroBarChart({
  values = [40, 65, 80, 50, 95, 75, 88],
  height = 48,
  labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
}: {
  values?: number[];
  height?: number;
  labels?: string[];
}) {
  const max = Math.max(...values) || 100;

  return (
    <div className="flex items-end gap-1.5 h-full" style={{ height }}>
      {values.map((v, i) => {
        const pct = Math.round((v / max) * 100);
        const isHighest = v === max;
        return (
          <div key={i} className="flex flex-col items-center flex-1 h-full justify-end group">
            <div
              className={`w-full rounded-sm transition-colors duration-200 ${isHighest ? 'bg-blue' : 'bg-paper-2 group-hover:bg-blue/40'
                }`}
              style={{ height: `${pct}%` }}
              title={`${labels[i] || ''}: ${v}`}
            />
            {labels[i] && (
              <span className="font-mono text-[10px] font-medium text-navy-muted mt-1 select-none">
                {labels[i]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ────────────────────────── 5. Status Chips & Badges ────────────────────────── */
export type StatusKind =
  | 'published' | 'live'
  | 'hired' | 'accepted'
  | 'pending' | 'in_review'
  | 'applied' | 'requested'
  | 'shortlisted'
  | 'draft' | 'closed'
  | 'rejected' | 'withdrawn';

const STATUS_MAP: Record<string, { bg: string; text: string; icon: React.ReactNode }> = {
  published: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Live', icon: <CheckCircle2 className="h-3 w-3" /> },
  live: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Live', icon: <CheckCircle2 className="h-3 w-3" /> },
  hired: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Hired', icon: <Check className="h-3 w-3" /> },
  accepted: { bg: 'bg-mint-soft text-mint-dark border-mint-dark/25', text: 'Accepted', icon: <Check className="h-3 w-3" /> },
  pending: { bg: 'bg-yellow-soft text-yellow-dark border-yellow-dark/25', text: 'In review', icon: <Clock className="h-3 w-3" /> },
  in_review: { bg: 'bg-yellow-soft text-yellow-dark border-yellow-dark/25', text: 'In review', icon: <Clock className="h-3 w-3" /> },
  applied: { bg: 'bg-blue-soft text-blue border-blue/25', text: 'Applied', icon: <Clock className="h-3 w-3" /> },
  requested: { bg: 'bg-blue-soft text-blue border-blue/25', text: 'Requested', icon: <Clock className="h-3 w-3" /> },
  shortlisted: { bg: 'bg-lilac-soft text-lilac border-lilac/25', text: 'Shortlisted', icon: <CheckCircle2 className="h-3 w-3" /> },
  draft: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Draft', icon: null },
  closed: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Closed', icon: <Ban className="h-3 w-3" /> },
  withdrawn: { bg: 'bg-paper-2 text-navy-muted border-line-strong', text: 'Withdrawn', icon: null },
  rejected: { bg: 'bg-coral-soft text-coral border-coral/25', text: 'Rejected', icon: <AlertCircle className="h-3 w-3" /> },
};

export function StatusChip({
  status,
  className = '',
}: {
  status: string;
  className?: string;
}) {
  const meta = STATUS_MAP[status.toLowerCase()] ?? {
    bg: 'bg-paper-2 text-navy border-line-strong',
    text: status,
    icon: null,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[11.5px] font-semibold border ${meta.bg} ${className}`}
    >
      {meta.icon}
      <span>{meta.text}</span>
    </span>
  );
}

/* ────────────────────────── 6. Avatars & Avatar Group ────────────────────────── */
export function Avatar({
  name,
  src,
  size = 'md',
  status,
  className = '',
}: {
  name: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg';
  status?: 'online' | 'busy' | 'offline';
  className?: string;
}) {
  const sizeStyles = {
    sm: 'h-8 w-8 text-[12px]',
    md: 'h-10 w-10 text-[14px]',
    lg: 'h-12 w-12 text-[16px]',
  }[size];

  const initials = name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={name}
          className={`rounded-lg object-cover border border-line bg-white ${sizeStyles}`}
        />
      ) : (
        <div
          className={`grid place-items-center rounded-lg border border-line bg-blue-soft text-blue font-semibold ${sizeStyles}`}
        >
          {initials}
        </div>
      )}

      {status && (
        <span
          className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white ${status === 'online'
            ? 'bg-mint-dark'
            : status === 'busy'
              ? 'bg-coral'
              : 'bg-navy-subtle'
            }`}
        />
      )}
    </div>
  );
}

export function AvatarGroup({
  avatars,
  max = 3,
}: {
  avatars: { name: string; src?: string }[];
  max?: number;
}) {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((a, i) => (
        <Avatar key={i} name={a.name} src={a.src} size="sm" className="ring-2 ring-white" />
      ))}
      {remaining > 0 && (
        <div className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-paper-2 text-navy text-[11px] font-semibold ring-2 ring-white">
          +{remaining}
        </div>
      )}
    </div>
  );
}

/* ────────────────────────── 7. Data Table ────────────────────────── */
export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
}

export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  keyExtractor,
  pageSize = 5,
}: {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  pageSize?: number;
}) {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(data.length / pageSize) || 1;
  const paginatedData = data.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="rounded-xl border border-line bg-white shadow-glass-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-[14px]">
          <thead className="border-b border-line bg-canvas text-[12px] font-semibold text-navy-muted select-none">
            <tr>
              {columns.map((col) => (
                <th key={col.key} className="px-5 py-3">
                  <div className="flex items-center gap-1.5">
                    <span>{col.header}</span>
                    {col.sortable && <ArrowUpDown className="h-3 w-3 opacity-60" />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line font-normal text-navy">
            {paginatedData.map((row) => (
              <tr key={keyExtractor(row)} className="hover:bg-canvas transition-colors">
                {columns.map((col) => (
                  <td key={col.key} className="px-5 py-3.5">
                    {col.render ? col.render(row) : String(row[col.key] ?? '')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between border-t border-line px-5 py-3 text-[13px] text-navy-muted font-medium">
        <span className="tabular-nums">
          Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, data.length)} of {data.length} entries
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="p-1.5 rounded-lg border border-line text-navy hover:bg-paper-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono tabular-nums text-navy">
            {page} / {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            className="p-1.5 rounded-lg border border-line text-navy hover:bg-paper-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────── 8. Empty State ────────────────────────── */
export function EmptyState({
  title,
  description,
  action,
  icon,
}: {
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-line bg-white px-6 py-12 text-center shadow-glass-xs">
      <div className="mx-auto mb-3.5 flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-canvas text-navy-muted">
        {icon || <Inbox className="h-5 w-5" />}
      </div>
      <h3 className="text-[16px] font-semibold text-navy">{title}</h3>
      {description && (
        <p className="mx-auto mt-1 max-w-[420px] text-[13.5px] text-navy-muted leading-relaxed">
          {description}
        </p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}
