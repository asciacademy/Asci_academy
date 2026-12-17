import { requireRole } from '@/lib/auth';

export default async function DashboardAdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole('admin', {
    mode: 'redirect',
    loginPath: '/auth/login',
    next: '/dashboard/admin',
    requireOnboarded: true,
    forbiddenRedirect: '/dashboard',
  });
  return <>{children}</>;
}
