import { redirect } from 'next/navigation';

// Organisation settings live on the organisation page; this route is kept so old links still work.
export default function EmployerSettingsRedirect() {
  redirect('/dashboard/employer/organization');
}
