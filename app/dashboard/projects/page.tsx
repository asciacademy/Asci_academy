import type { Metadata } from 'next';
import { BuildHome } from '@/components/build/build-home';
import { GUIDED_PROJECTS } from '@/lib/projects-data';

export const metadata: Metadata = {
  title: 'Build Projects | Dashboard',
  description: 'Build real software systems and capstones directly from your ASCI dashboard.',
};

export default function DashboardProjectsPage() {
  return <BuildHome initialProjects={GUIDED_PROJECTS} embedded />;
}
