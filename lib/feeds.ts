import 'server-only';
import { unstable_cache } from 'next/cache';
import type { OpportunityKind } from '@/lib/types';

/** A listing pulled live from a public API. Never stored; apply happens on the source site. */
export interface FeedListing {
  id: string;
  kind: OpportunityKind;
  title: string;
  company: string;
  location: string | null;
  tags: string[];
  meta: string | null; // salary, prize or time left
  date: string | null; // ISO: posted (jobs) or starts (contests)
  url: string;
  logoUrl?: string | null;
  verified?: boolean;
  source: 'Remotive' | 'Arbeitnow' | 'Devpost' | 'Codeforces';
}

const HOUR = 3600;

async function get<T>(url: string): Promise<T> {
  const res = await fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(4500) });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return (await res.json()) as T;
}

const cached = (key: string, fn: () => Promise<FeedListing[]>) => {
  const c = unstable_cache(fn, ['feed-v5', key], { revalidate: HOUR });
  return () => c().catch(() => [] as FeedListing[]); // a dead feed must never break the page
};

const isIntern = (s: string) => /\bintern(ship)?\b|werkstudent|praktik(um|ant)|apprentice/i.test(s);
const isNonTechNoise = (s: string) =>
  /\b(office assistant|customer service|customer support|sales|copywriter|content writer|freelance writer|recruiter|account executive|human resources|marketing|social media|executive assistant|bookkeeper|patient care|administration|solar|videograf|operations manager)\b/i.test(s);
const isTechRole = (s: string) =>
  !isNonTechNoise(s) &&
  /\b(software|developer|engineer|engineering|entwickler|frontend|backend|fullstack|full[- ]stack|data scientist|data engineer|analytics|machine learning|ml|ai|cloud|devops|sre|cybersecurity|security|qa|ios|android|python|react|node\.?js|java|typescript|golang|rust|systems|it[- ]risk|it operations|rails|wordpress)\b/i.test(s);

function cleanText(raw?: string | null): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#36;/g, '$')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

const normUrl = (u?: string | null) => {
  if (!u) return null;
  const trimmed = u.trim();
  if (trimmed.startsWith('//')) return `https:${trimmed}`;
  return trimmed.startsWith('http') ? trimmed : null;
};

const remotive = cached('remotive', async (): Promise<FeedListing[]> => {
  type R = {
    jobs: {
      id: number;
      url: string;
      title: string;
      category?: string;
      company_name: string;
      company_logo?: string;
      company_logo_url?: string;
      tags: string[];
      job_type: string;
      publication_date: string;
      candidate_required_location: string;
      salary: string;
    }[];
  };
  const d = await get<R>('https://remotive.com/api/remote-jobs?limit=100');
  const raw = (d?.jobs ?? []).filter((j) => Boolean(j.title && j.url && j.company_name));
  const pool = raw.filter(
    (j) => isTechRole(j.title) || /software development|devops|data/i.test(j.category ?? ''),
  );

  return pool
    .map((j) => ({
      id: `remotive-${j.id}`,
      kind: isIntern(`${j.title} ${j.job_type}`) ? 'internship' : 'job',
      title: cleanText(j.title),
      company: cleanText(j.company_name),
      location: `Remote · ${cleanText(j.candidate_required_location) || 'Worldwide'}`,
      tags: (j.tags ?? []).map(cleanText).filter(Boolean).slice(0, 3),
      meta: cleanText(j.salary) || null,
      date: j.publication_date,
      url: j.url,
      logoUrl: normUrl(j.company_logo || j.company_logo_url),
      verified: true,
      source: 'Remotive',
    }));
});

const arbeitnow = cached('arbeitnow', async (): Promise<FeedListing[]> => {
  type A = {
    data: {
      slug: string;
      title: string;
      company_name: string;
      remote: boolean;
      url: string;
      tags: string[];
      job_types: string[];
      location: string;
      created_at: number;
    }[];
  };
  const d = await get<A>('https://www.arbeitnow.com/api/job-board-api');
  const raw = (d?.data ?? []).filter((j) => Boolean(j.title && j.url && j.company_name));
  const pool = raw.filter((j) => isTechRole(j.title));

  return pool.slice(0, 60).map((j) => ({
    id: `arbeitnow-${j.slug}`,
    kind: isIntern(`${j.title} ${(j.job_types ?? []).join(' ')}`) ? 'internship' : 'job',
    title: cleanText(j.title),
    company: cleanText(j.company_name),
    location: j.remote ? `Remote · ${cleanText(j.location)}` : cleanText(j.location),
    tags: (j.tags ?? []).map(cleanText).filter(Boolean).slice(0, 3),
    meta: j.remote ? 'Remote role' : null,
    date: new Date(j.created_at * 1000).toISOString(),
    url: j.url,
    logoUrl: null,
    verified: false,
    source: 'Arbeitnow',
  }));
});

const devpost = cached('devpost', async (): Promise<FeedListing[]> => {
  type D = {
    hackathons: {
      id: number;
      title: string;
      url: string;
      organization_name: string;
      thumbnail_url?: string;
      displayed_location: { location: string };
      themes: { name: string }[];
      prize_amount: string;
      time_left_to_submission: string;
    }[];
  };
  const d = await get<D>('https://devpost.com/api/hackathons?status[]=upcoming&status[]=open&order_by=deadline');
  return (d?.hackathons ?? [])
    .filter((h) => Boolean(h.title && h.url))
    .map((h) => {
      const prize = cleanText(h.prize_amount);
      const timeLeft = cleanText(h.time_left_to_submission);
      return {
        id: `devpost-${h.id}`,
        kind: 'hackathon',
        title: cleanText(h.title),
        company: cleanText(h.organization_name) || 'Devpost',
        location: cleanText(h.displayed_location?.location) || 'Online',
        tags: (h.themes ?? []).map((t) => cleanText(t.name)).filter(Boolean).slice(0, 3),
        meta: [prize, timeLeft].filter(Boolean).join(' · ') || 'Open registration',
        date: null,
        url: h.url,
        logoUrl: normUrl(h.thumbnail_url),
        verified: true,
        source: 'Devpost',
      };
    });
});

const codeforces = cached('codeforces', async (): Promise<FeedListing[]> => {
  type C = {
    result: {
      id: number;
      name: string;
      type: string;
      phase: string;
      durationSeconds: number;
      startTimeSeconds: number;
    }[];
  };
  const d = await get<C>('https://codeforces.com/api/contest.list?gym=false');
  return (d?.result ?? [])
    .filter((c) => c.phase === 'BEFORE')
    .sort((a, b) => a.startTimeSeconds - b.startTimeSeconds)
    .map((c) => ({
      id: `codeforces-${c.id}`,
      kind: 'competition',
      title: cleanText(c.name),
      company: 'Codeforces',
      location: 'Online',
      tags: [c.type, `${Math.round((c.durationSeconds / 3600) * 10) / 10}h`],
      meta: `${Math.round((c.durationSeconds / 3600) * 10) / 10}h rated round`,
      date: new Date(c.startTimeSeconds * 1000).toISOString(),
      url: `https://codeforces.com/contests/${c.id}`,
      logoUrl: null,
      verified: true,
      source: 'Codeforces',
    }));
});

const SOURCES: Record<OpportunityKind, (() => Promise<FeedListing[]>)[]> = {
  internship: [remotive, arbeitnow],
  job: [remotive, arbeitnow],
  hackathon: [devpost],
  competition: [codeforces],
};

/** Live listings for one kind, or all kinds; optional keyword filter. */
export async function getFeedListings(kind?: OpportunityKind | 'all', q = '', limit = 24): Promise<FeedListing[]> {
  const kinds = !kind || kind === 'all' ? (Object.keys(SOURCES) as OpportunityKind[]) : [kind];
  const fns = [...new Set(kinds.flatMap((k) => SOURCES[k]))];
  const all = (await Promise.all(fns.map((f) => f()))).flat().filter((l) => kinds.includes(l.kind));
  const needle = q.toLowerCase();
  const hits = needle
    ? all.filter((l) => `${l.title} ${l.company} ${l.tags.join(' ')}`.toLowerCase().includes(needle))
    : all;
  if (kinds.length === 1) return hits.slice(0, limit);
  // Round-robin across kinds so "All" isn't just the first feed.
  const byKind = kinds.map((k) => hits.filter((l) => l.kind === k));
  const out: FeedListing[] = [];
  for (let i = 0; out.length < limit && byKind.some((b) => i < b.length); i++) {
    for (const b of byKind) if (b[i] && out.length < limit) out.push(b[i]);
  }
  return out;
}
