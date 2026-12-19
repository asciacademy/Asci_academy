import MarketplaceExplorer, {
  type MarketplaceParams,
} from '@/components/marketplace/MarketplaceExplorer';

export const metadata = {
  title: 'Opportunities',
  description: 'Internships, jobs, hackathons, competitions, scholarships and workshops in one place.',
};

// One tabbed page for every kind (the old /dashboard/internships etc. redirect here with ?kind=).
const HEADINGS: Record<string, { title: string; subtitle: string }> = {
  internship: { title: 'Internships', subtitle: 'Paid and unpaid internships for students and freshers, remote and on-site.' },
  job: { title: 'Jobs', subtitle: 'Full-time early-career roles in engineering, design and data.' },
  competition: { title: 'Competitions', subtitle: 'Coding contests, quizzes and case challenges.' },
  hackathon: { title: 'Hackathons', subtitle: 'Build something with a team over a weekend.' },
  scholarship: { title: 'Scholarships', subtitle: 'Grants and scholarships for students.' },
  workshop: { title: 'Workshops', subtitle: 'Short, hands-on sessions run by organisations.' },
};

export default async function OpportunitiesPage({
  searchParams,
}: {
  searchParams: Promise<MarketplaceParams>;
}) {
  const params = await searchParams;
  const heading = HEADINGS[params.kind ?? ''] ?? {
    title: 'Opportunities',
    subtitle: 'Internships, jobs, hackathons and competitions — put what you learn to work.',
  };

  return (
    <MarketplaceExplorer
      initialKind=""
      title={heading.title}
      subtitle={heading.subtitle}
      params={params}
      basePath="/dashboard/opportunities"
    />
  );
}
