import type { LiveClass } from '@/lib/types';

const JOIN_EARLY_MS = 10 * 60_000;

export function classState(c: LiveClass, now = Date.now()) {
  const start = new Date(c.starts_at).getTime();
  const end = start + c.duration_min * 60_000;
  if (c.status === 'cancelled') return { label: 'Cancelled', tone: 'pill-coral', live: false, past: true };
  if (now > end) return { label: 'Ended', tone: '', live: false, past: true };
  if (now >= start - JOIN_EARLY_MS) return { label: 'Live now', tone: 'pill-mint', live: true, past: false };
  const days = Math.floor((start - now) / 86_400_000);
  const hrs = Math.ceil((start - now) / 3_600_000);
  return { label: days >= 1 ? `Coming soon · in ${days}d` : `Coming soon · in ${hrs}h`, tone: 'pill-sun', live: false, past: false };
}

export const istDate = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) + ' IST';
