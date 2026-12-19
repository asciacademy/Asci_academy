import Link from 'next/link';
import { Receipt } from 'lucide-react';
import { ButtonLink, EmptyState, PageHeader, formatDate } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import { formatPaise } from '@/lib/courses';

export const metadata = { title: 'Purchases' };

const STATUS: Record<string, string> = { paid: 'Paid', refunded: 'Refunded', failed: 'Failed', created: 'Not completed' };

type Row = {
  id: string;
  status: string;
  amount_paise: number;
  source: string;
  paid_at: string | null;
  created_at: string;
  razorpay_payment_id: string | null;
  course: { slug: string; title: string } | null;
};

export default async function PurchasesPage() {
  const { supabase, profile } = await requireProfile();
  const { data } = await supabase
    .from('course_passes')
    .select('id, status, amount_paise, source, paid_at, created_at, razorpay_payment_id, course:courses(slug, title)')
    .eq('user_id', profile.id)
    .in('status', ['paid', 'refunded'])
    .order('created_at', { ascending: false });
  const rows = (data ?? []) as unknown as Row[];

  return (
    <>
      <PageHeader title="Purchases" subtitle="Your Course Passes. Razorpay emails a receipt for every payment." />
      {rows.length === 0 ? (
        <EmptyState title="No purchases yet" icon={<Receipt className="h-6 w-6" />} action={<ButtonLink href="/dashboard/courses" variant="primary">Browse courses</ButtonLink>}>
          Every lesson is free. A Course Pass unlocks a course&apos;s quizzes, exercises, PDFs, a mentor session and the certificate.
        </EmptyState>
      ) : (
        <ul className="divide-y divide-navy-border overflow-hidden rounded-2xl border border-navy-border bg-white">
          {rows.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
              <div className="min-w-0 flex-1">
                {r.course ? (
                  <Link href={`/courses/${r.course.slug}`} className="text-[15px] font-bold text-navy hover:text-blue">Course Pass · {r.course.title}</Link>
                ) : (
                  <span className="text-[15px] font-bold text-navy">Course Pass</span>
                )}
                <p className="text-[13px] text-navy-muted">
                  {formatDate(r.paid_at ?? r.created_at)}
                  {r.source === 'grant' ? ' · Granted by ASCI' : r.razorpay_payment_id ? ` · ${r.razorpay_payment_id}` : ''}
                </p>
              </div>
              <span className="text-[15px] font-extrabold text-navy">{r.source === 'grant' ? 'Free' : formatPaise(r.amount_paise)}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${r.status === 'paid' ? 'bg-mint-soft text-mint-dark' : 'bg-paper-2 text-navy-muted'}`}>
                {STATUS[r.status] ?? r.status}
              </span>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-[13px] text-navy-muted">Questions about a payment or a refund? Email support@asci.academy.</p>
    </>
  );
}
