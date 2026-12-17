import { requireRole } from '@/lib/auth';

export default async function DashboardEmployerLayout({ children }: { children: React.ReactNode }) {
  await requireRole('employer', {
    mode: 'redirect',
    loginPath: '/auth/login',
    next: '/dashboard/employer',
    requireOnboarded: true,
    forbiddenRedirect: '/dashboard',
  });
  return <>{children}</>;
}
