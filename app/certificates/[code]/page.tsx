import { cache } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, BadgeCheck, ShieldAlert } from 'lucide-react';
import Logo from '@/components/Logo';
import { getOrigin, getSession } from '@/lib/auth';
import PrintButton from './PrintButton';

type Cert = {
  code: string;
  kind: 'course' | 'path';
  recipient_name: string;
  title: string;
  issuer_name: string | null;
  issued_at: string;
  revoked_at: string | null;
  course_slug: string | null;
  path_slug: string | null;
};

const load = cache(async (code: string) => {
  const { supabase, userId } = await getSession();
  const { data } = await supabase.rpc('get_certificate', { p_code: code });
  const cert = ((data ?? []) as Cert[])[0];
  if (!cert) return null;
  // Owners see the share tools; everyone else just sees the verification.
  const { data: mine } = userId
    ? await supabase.from('certificates').select('id').eq('code', cert.code).eq('user_id', userId).maybeSingle()
    : { data: null };
  return { cert, isOwner: Boolean(mine) };
});

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }) {
  const data = await load((await params).code);
  if (!data) return { title: 'Certificate not found' };
  return {
    title: `${data.cert.recipient_name} — ${data.cert.title}`,
    description: `ASCI Academy certificate for ${data.cert.title}, issued to ${data.cert.recipient_name}.`,
  };
}

export default async function CertificatePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const data = await load(code);
  if (!data) notFound();
  const { cert, isOwner } = data;
  const issued = new Date(cert.issued_at);
  const issuedText = issued.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const url = `${await getOrigin()}/certificates/${cert.code}`;
  const linkedIn =
    'https://www.linkedin.com/profile/add?' +
    new URLSearchParams({
      startTask: 'CERTIFICATION_NAME',
      name: cert.title,
      organizationName: 'ASCI Academy',
      issueYear: String(issued.getFullYear()),
      issueMonth: String(issued.getMonth() + 1),
      certUrl: url,
      certId: cert.code,
    }).toString();
  const subjectHref = cert.kind === 'course' ? (cert.course_slug ? `/courses/${cert.course_slug}` : null) : cert.path_slug ? `/paths/${cert.path_slug}` : null;

  return (
    <div className="tl-page min-h-screen bg-white px-4 py-8 text-[#0A192D] print:bg-white print:p-0 sm:py-12">
      <div className="mx-auto max-w-[960px]">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="ASCI Academy home">
              <Logo size="sm" />
            </Link>
            <Link
              href="/explore"
              className="hidden items-center gap-1 text-[13px] font-semibold text-[#475569] transition-colors hover:text-[#0D6EFD] sm:inline-flex"
            >
              <span>Explore platform</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
          {cert.revoked_at ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E94438]/30 bg-[#FDECEB] px-3.5 py-1.5 text-[13px] font-bold text-[#B91C1C]">
              <ShieldAlert className="h-4 w-4" /> Revoked on{' '}
              {new Date(cert.revoked_at).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
              })}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#049A51]/30 bg-[#DEF7EB] px-3.5 py-1.5 text-[13px] font-bold text-[#03743D]">
              <BadgeCheck className="h-4 w-4" /> Verified credential
            </span>
          )}
        </div>

        <article
          aria-label="Certificate"
          className={`relative overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white p-8 shadow-[0_12px_32px_-8px_rgba(15,23,42,0.08)] print:rounded-none print:border print:shadow-none sm:p-14 ${cert.revoked_at ? 'opacity-65' : ''}`}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-4 rounded-xl border border-[#E2E8F0] print:inset-4"
          />

          <div className="relative text-center">
            <div className="flex justify-center">
              <Logo size="md" />
            </div>
            <p className="mt-8 inline-flex items-center gap-2 rounded-md border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 font-mono text-[12px] font-semibold text-[#0D6EFD]">
              {cert.kind === 'path' ? 'Learning path certificate' : 'Certificate of completion'}
            </p>
            <p className="mt-8 text-[15px] font-medium text-[#475569]">This certifies that</p>
            <p className="tl-display mt-2 text-balance text-[32px] font-bold tracking-[-0.025em] text-[#0F172A] sm:text-[42px]">
              {cert.recipient_name}
            </p>
            <p className="mt-4 text-[15px] font-medium text-[#475569]">
              {cert.kind === 'path'
                ? 'has completed every course in the learning path'
                : 'has successfully completed the course'}
            </p>
            <p className="mt-2 text-balance text-[22px] font-bold text-[#0D6EFD] sm:text-[26px]">
              {cert.title}
            </p>
            <p className="mx-auto mt-3 max-w-[560px] text-[13.5px] text-[#475569]">
              including all required lessons, practical labs, and graded assessments on ASCI Academy.
            </p>

            <div className="mt-12 grid gap-6 border-t border-[#E2E8F0] pt-6 text-left sm:grid-cols-3">
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                  Issued
                </p>
                <p className="mt-1 text-[14.5px] font-bold text-[#0A192D]">{issuedText}</p>
              </div>
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                  {cert.kind === 'path' ? 'Issued by' : 'Instructor'}
                </p>
                <p className="mt-1 text-[14.5px] font-bold text-[#0A192D]">
                  {cert.issuer_name ?? 'ASCI Academy'}
                </p>
              </div>
              <div>
                <p className="text-[11.5px] font-bold uppercase tracking-[0.08em] text-[#64748B]">
                  Certificate ID
                </p>
                <p className="mt-1 font-mono text-[14.5px] font-bold text-[#0D6EFD]">{cert.code}</p>
              </div>
            </div>
            <p className="mt-6 break-all font-mono text-[12px] text-[#64748B]">
              Verify authenticity at {url}
            </p>
          </div>
        </article>

        <div className="mt-6 flex flex-wrap items-center gap-3 print:hidden">
          {isOwner && !cert.revoked_at && (
            <>
              <PrintButton />
              <a
                href={linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="doodle-btn doodle-btn-sm"
              >
                Add to LinkedIn
              </a>
            </>
          )}
          {subjectHref && (
            <Link href={subjectHref} className="doodle-btn doodle-btn-sm">
              About this {cert.kind}
            </Link>
          )}
        </div>
        {cert.revoked_at && (
          <p className="mt-4 text-[14px] text-[#4A5568] print:hidden">
            This certificate is no longer valid. If you think this is a mistake, contact{' '}
            <a href="mailto:support@asci.academy" className="font-semibold text-[#0D6EFD] underline">
              support@asci.academy
            </a>
            .
          </p>
        )}
      </div>
    </div>
  );
}
