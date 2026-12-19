import { redirect } from 'next/navigation';
import { safeNext } from '@/lib/auth';

export default async function LegacySignupRedirect({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; redirect?: string }>;
}) {
  const params = await searchParams;
  const nextRaw = params.next || params.redirect;
  const qs = nextRaw ? `?next=${encodeURIComponent(safeNext(nextRaw))}` : '';
  redirect(`/auth/signup${qs}`);
}
