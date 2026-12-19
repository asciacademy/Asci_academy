import { CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { requireProfile } from '@/lib/auth';
import SettingsForm from './SettingsForm';

export const metadata = { title: 'Platform settings' };

export default async function AdminSettingsPage() {
  const { supabase } = await requireProfile(['admin']);
  const { data: s } = await supabase.from('site_settings').select('signups_open, announcement, updated_at').maybeSingle();

  const env = [
    { label: 'Supabase URL', ok: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) },
    { label: 'Supabase anon key', ok: Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) },
    { label: 'Public site URL (auth emails)', ok: Boolean(process.env.NEXT_PUBLIC_SITE_URL) },
  ];

  return (
    <>
      <PageHeader handwrittenBadge="Configuration" title="Platform settings" subtitle="Settings here take effect for everyone immediately." />
      <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
        <section className="doodle-card p-6">
          {s ? (
            <SettingsForm signupsOpen={s.signups_open} announcement={s.announcement ?? ''} />
          ) : (
            <p className="text-[13.5px] text-navy-muted">Settings table not found — apply the latest Supabase migration.</p>
          )}
          {s?.updated_at && <p className="mt-4 text-[12px] text-navy-subtle">Last saved {new Date(s.updated_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST</p>}
        </section>
        <aside className="doodle-card space-y-3 p-5">
          <h2 className="text-[15px] font-black text-navy">Environment</h2>
          <ul className="space-y-2">
            {env.map((e) => (
              <li key={e.label} className="flex items-center gap-2 text-[13px] font-semibold text-navy-soft">
                {e.ok ? <CheckCircle2 className="h-4 w-4 text-mint-dark" /> : <AlertTriangle className="h-4 w-4 text-[#b45309]" />}
                {e.label}
                <span className="ml-auto text-[11.5px] font-bold text-navy-subtle">{e.ok ? 'set' : 'missing'}</span>
              </li>
            ))}
          </ul>
          <a href="https://supabase.com/dashboard" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[12.5px] font-extrabold text-blue hover:underline">
            Supabase dashboard <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </aside>
      </div>
    </>
  );
}
