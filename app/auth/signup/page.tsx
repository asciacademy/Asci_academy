import { redirect } from 'next/navigation';
import { safeNext } from '@/lib/auth';

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ as?: string; role?: string; next?: string }>;
}) {
  const params = await searchParams;
  const isEmployer = params.as === 'employer' || params.role === 'employer';
  const target = isEmployer ? '/auth/signup/employer' : '/auth/signup/student';
  const next = params.next ? safeNext(params.next) : '';
  redirect(next && next !== '/dashboard' ? `${target}?next=${encodeURIComponent(next)}` : target);
}
