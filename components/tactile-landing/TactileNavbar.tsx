'use client';

import UnifiedNavbar from '@/components/navigation/UnifiedNavbar';

export default function TactileNavbar({ signedIn }: { signedIn?: boolean }) {
  return <UnifiedNavbar signedIn={signedIn} />;
}
