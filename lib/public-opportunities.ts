import 'server-only';
import type { TactileOpportunityItem } from '@/components/tactile';
import { getSession } from '@/lib/auth';
import { getFeedListings } from '@/lib/feeds';
import type { OpportunityKind } from '@/lib/types';

type DbOppRow = {
  id: string;
  kind: OpportunityKind;
  title: string;
  location: string | null;
  mode: string | null;
  tags: string[] | null;
  compensation: string | null;
  deadline: string | null;
  eligibility: string | null;
  organization: { id: string; name: string; logo_text: string | null; verified: boolean } | null;
};

/**
 * Loads combined opportunities for public & signed-in discovery pages:
 * - Always merges live public feeds (Remotive, Arbeitnow, Devpost, Codeforces).
 * - When signed in, merges published database opportunities from verified ASCI partners.
 */
export async function getUnifiedOpportunities(
  kind: OpportunityKind | 'all' = 'all',
  limit = 60,
): Promise<{ signedIn: boolean; items: TactileOpportunityItem[] }> {
  const feedsPromise = getFeedListings(kind, '', limit).catch(() => []);
  const { supabase, userId } = await getSession();

  let dbRows: DbOppRow[] = [];
  if (userId) {
    let q = supabase
      .from('opportunities')
      .select(
        'id, kind, title, location, mode, tags, compensation, deadline, eligibility, organization:organizations(id, name, logo_text, verified)',
      )
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(40);
    if (kind !== 'all') q = q.eq('kind', kind);
    const { data } = await q;
    dbRows = (data ?? []) as unknown as DbOppRow[];
  }

  const feeds = await feedsPromise;

  const dbMapped: TactileOpportunityItem[] = dbRows.map((o) => ({
    id: `db-${o.id}`,
    kind: o.kind,
    title: o.title,
    company: o.organization?.name ?? 'ASCI Partner',
    location: o.location ?? o.mode ?? 'India / Remote',
    tags: o.tags ?? [],
    meta: o.compensation ?? (o.deadline ? `Apply by ${o.deadline}` : null),
    date: o.deadline,
    eligibility: o.eligibility,
    url: `/dashboard/opportunities/${o.id}`,
    verified: Boolean(o.organization?.verified),
    source: 'ASCI',
    external: false,
    statusLabel: o.organization?.verified ? 'Verified partner' : 'ASCI listing',
  }));

  const feedMapped: TactileOpportunityItem[] = feeds.map((f) => ({
    ...f,
    external: true,
    statusLabel: `Live · ${f.source}`,
  }));

  return {
    signedIn: Boolean(userId),
    items: [...dbMapped, ...feedMapped],
  };
}
