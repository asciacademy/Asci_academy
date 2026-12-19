import { redirect } from 'next/navigation';

// The review step now lives inside the single-page apply wizard.
export default async function ApplyReviewRedirect({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  redirect(`/dashboard/opportunities/${id}/apply`);
}
