import { redirect } from 'next/navigation';
import { safeNext } from '@/lib/auth';

export default async function LegacyLoginRedirect({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; redirect?: string; error?: string }>;
}) {
  const params = await searchParams;
  const nextRaw = params.next || params.redirect;
  const query = new URLSearchParams();
  if (nextRaw) query.set('next', safeNext(nextRaw));
  if (params.error) query.set('error', params.error);
  const qs = query.toString();
  redirect(qs ? `/auth/login?${qs}` : '/auth/login');
}
