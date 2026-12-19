// Shared community forum helpers (server + client safe).
export const FORUM_TAGS = [
  { id: 'general', label: 'General' },
  { id: 'career', label: 'Career' },
  { id: 'interview', label: 'Interviews' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'help', label: 'Help' },
];

export type ForumPost = {
  id: string;
  author_id: string;
  author_name: string;
  author_role: string;
  title: string;
  body: string;
  tag: string;
  reply_count: number;
  like_count: number;
  created_at: string;
};

export function ago(iso: string) {
  const m = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (m < 60) return `${m}m`;
  if (m < 1440) return `${Math.round(m / 60)}h`;
  if (m < 10080) return `${Math.round(m / 1440)}d`;
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export const roleChip: Record<string, string> = {
  admin: 'bg-mint-soft text-mint-dark',
  employer: 'bg-yellow-soft text-[#8a6500]',
  student: 'bg-blue-soft text-blue',
  instructor: 'bg-lilac-soft text-lilac',
};

