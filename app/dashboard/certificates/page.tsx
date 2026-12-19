import Link from 'next/link';
import { Award, ShieldAlert } from 'lucide-react';
import { ButtonLink, EmptyState, PageHeader, formatDate } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import type { Certificate } from '@/lib/types';

export const metadata = { title: 'Certificates' };

export default async function MyCertificatesPage() {
  const { supabase, profile } = await requireProfile();
  const { data } = await supabase.from('certificates').select('*').eq('user_id', profile.id).order('issued_at', { ascending: false });
  const certs = (data ?? []) as Certificate[];

  return (
    <>
      <PageHeader
        title="Certificates"
        subtitle="Each certificate has a public link anyone can open to check it is real."
      />
      {certs.length === 0 ? (
        <EmptyState
          title="No certificates yet"
          icon={<Award className="h-6 w-6" />}
          action={<ButtonLink href="/dashboard/learning" variant="primary">Go to my learning</ButtonLink>}
        >
          Earn a verifiable certificate when you complete every required lesson and quiz in a course with a Course Pass.
        </EmptyState>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {certs.map((c) => (
            <li key={c.id}>
              <Link
                href={`/verify/${c.code}`}
                className="us-card us-card-hover flex h-full items-start gap-4 p-5"
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border ${
                    c.revoked_at
                      ? 'border-[var(--ds-danger)]/30 bg-[var(--ds-danger-soft)] text-[var(--ds-danger)]'
                      : 'border-[#FDE68A] bg-[var(--us-tint-amber)] text-[#B45309] dark:text-[#FCD34D]'
                  }`}
                >
                  {c.revoked_at ? <ShieldAlert className="h-5 w-5" /> : <Award className="h-5 w-5" />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--ds-primary)]">
                    {c.kind === 'path' ? 'Learning path' : 'Course'}
                  </p>
                  <p className="font-display mt-0.5 text-[16px] font-bold leading-snug text-[var(--ds-heading)]">{c.title}</p>
                  <p className="mt-1 text-[13px] text-[var(--ds-text-muted)]">
                    {c.revoked_at ? `Revoked ${formatDate(c.revoked_at)}` : `Issued ${formatDate(c.issued_at)}`} ·{' '}
                    <span className="font-mono font-semibold text-[var(--ds-primary)]">{c.code}</span>
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
