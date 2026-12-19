import type { Metadata } from 'next';
import { StitchAxelCredentials } from '@/components/axel/stitch-axel-credentials';

export const metadata: Metadata = {
  title: 'Axel Companion | Dashboard',
  description: 'Real-time Socratic engineering companion and skill ledger inside your ASCI dashboard.',
};

export default function DashboardAxelPage() {
  return <StitchAxelCredentials />;
}
