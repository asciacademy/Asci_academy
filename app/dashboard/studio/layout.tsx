import { requireRole } from '@/lib/auth';

export default async function DashboardStudioLayout({ children }: { children: React.ReactNode }) {
  await requireRole(['instructor', 'admin'], {
    mode: 'redirect',
    loginPath: '/auth/login',
    next: '/dashboard/studio',
    requireOnboarded: true,
    forbiddenRedirect: '/dashboard',
  });
  return <>{children}</>;
}
