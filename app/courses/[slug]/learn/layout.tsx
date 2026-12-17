import { requireUser } from '@/lib/auth';
import { CourseLearnShell } from '@/components/learn/CourseLearnShell';

export default async function CourseLearnLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await requireUser({
    mode: 'redirect',
    loginPath: '/auth/login',
    next: `/courses/${slug}/learn`,
  });

  return <CourseLearnShell slug={slug}>{children}</CourseLearnShell>;
}
