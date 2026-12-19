'use client';

import { useActionState, useState, type KeyboardEvent } from 'react';
import { useFormStatus } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Globe, GraduationCap, Link2, Linkedin, Save, Sparkles, User, X, FileText, Check } from 'lucide-react';
import { updateProfile } from '../actions';
import { Notice } from '@/components/ui';
import type { Profile } from '@/lib/types';

function SaveBtn() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="doodle-btn doodle-btn-primary">
      {pending ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Save className="h-4 w-4" />}
      {pending ? 'Saving…' : 'Save profile'}
    </button>
  );
}

const label = 'mb-1.5 block text-[13.5px] font-bold text-navy';
const hint = 'mt-1 text-[12px] text-navy-muted';

export default function ProfileForm({ p }: { p: Profile }) {
  const isStudent = p.role === 'student';
  const [state, action] = useActionState(updateProfile, null);
  const [v, setV] = useState({
    full_name: p.full_name ?? '',
    headline: p.headline ?? '',
    college: p.college ?? '',
    graduation_year: p.graduation_year ? String(p.graduation_year) : '',
    location: p.location ?? '',
    bio: p.bio ?? '',
    resume_url: p.resume_url ?? '',
    github_url: p.github_url ?? '',
    linkedin_url: p.linkedin_url ?? '',
    portfolio_url: p.portfolio_url ?? '',
  });
  const [skills, setSkills] = useState<string[]>(p.skills ?? []);
  const [draft, setDraft] = useState('');
  const set = (k: keyof typeof v) => (e: { target: { value: string } }) => setV((s) => ({ ...s, [k]: e.target.value }));

  const addSkill = (raw: string) => {
    const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
    if (!parts.length) return;
    setSkills((cur) => {
      const lower = new Set(cur.map((c) => c.toLowerCase()));
      return [...cur, ...parts.filter((x) => !lower.has(x.toLowerCase()))].slice(0, 20);
    });
    setDraft('');
  };
  const onSkillKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill(draft);
    } else if (e.key === 'Backspace' && !draft && skills.length) {
      setSkills((s) => s.slice(0, -1));
    }
  };

  const checks = isStudent
    ? [
        { k: 'Headline', ok: !!v.headline },
        { k: 'College', ok: !!v.college },
        { k: 'Skills (3+)', ok: skills.length >= 3 },
        { k: 'A link', ok: !!(v.resume_url || v.github_url || v.portfolio_url) },
        { k: 'Bio', ok: !!v.bio },
      ]
    : [];
  const pct = checks.length ? Math.round((checks.filter((c) => c.ok).length / checks.length) * 100) : 100;
  const initials = (v.full_name || 'U').split(/\s+/).map((n) => n[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[1fr_320px]">
      <form action={action} className="space-y-5">
        <input type="hidden" name="skills" value={skills.join(', ')} />

        <section className="doodle-card space-y-4 p-6">
          <h2 className="flex items-center gap-2 text-[16px] font-black text-navy"><User className="h-4 w-4 text-blue" /> The basics</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="full_name" className={label}>Full name <span className="text-coral">*</span></label>
              <input id="full_name" name="full_name" required value={v.full_name} onChange={set('full_name')} className="doodle-input" autoComplete="name" />
            </div>
            <div>
              <label htmlFor="email" className={label}>Email</label>
              <input id="email" value={p.email ?? ''} disabled className="doodle-input cursor-not-allowed bg-paper-2 text-navy-muted" />
            </div>
          </div>
          <div>
            <label htmlFor="headline" className={label}>Headline</label>
            <input id="headline" name="headline" maxLength={160} value={v.headline} onChange={set('headline')} className="doodle-input"
              placeholder={isStudent ? 'Final-year CS student · frontend + design' : 'Talent partner at …'} />
          </div>
        </section>

        {isStudent && (
          <section className="doodle-card space-y-4 p-6">
            <h2 className="flex items-center gap-2 text-[16px] font-black text-navy"><GraduationCap className="h-4 w-4 text-mint-dark" /> Education & location</h2>
            <div className="grid gap-4 sm:grid-cols-[1.4fr_0.8fr_1fr]">
              <div>
                <label htmlFor="college" className={label}>College</label>
                <input id="college" name="college" value={v.college} onChange={set('college')} className="doodle-input" />
              </div>
              <div>
                <label htmlFor="graduation_year" className={label}>Grad year</label>
                <input id="graduation_year" name="graduation_year" type="number" min={1950} max={2100} value={v.graduation_year} onChange={set('graduation_year')} className="doodle-input" />
              </div>
              <div>
                <label htmlFor="location" className={label}>City</label>
                <input id="location" name="location" value={v.location} onChange={set('location')} className="doodle-input" autoComplete="address-level2" />
              </div>
            </div>
          </section>
        )}

        <section className="doodle-card space-y-4 p-6">
          <h2 className="flex items-center gap-2 text-[16px] font-black text-navy"><Sparkles className="h-4 w-4 text-lilac" /> {isStudent ? 'Skills & bio' : 'About you'}</h2>
          {isStudent && (
            <div>
              <label htmlFor="skill-input" className={label}>Skills</label>
              <div className="doodle-input flex min-h-[46px] flex-wrap items-center gap-1.5 !py-1.5 focus-within:border-navy focus-within:shadow-[0_10px_28px_rgba(16,29,58,0.12)]">
                <AnimatePresence initial={false}>
                  {skills.map((s) => (
                    <motion.span key={s} layout initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }}
                      className="inline-flex items-center gap-1 rounded-lg border border-navy-border bg-yellow-soft py-0.5 pl-2 pr-1 text-[12.5px] font-bold text-navy">
                      {s}
                      <button type="button" onClick={() => setSkills((cur) => cur.filter((x) => x !== s))} aria-label={`Remove ${s}`} className="grid h-4 w-4 place-items-center rounded hover:bg-navy/10">
                        <X className="h-3 w-3" />
                      </button>
                    </motion.span>
                  ))}
                </AnimatePresence>
                <input id="skill-input" value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={onSkillKey} onBlur={() => addSkill(draft)}
                  placeholder={skills.length ? '' : 'Type a skill, press Enter'} className="min-w-[140px] flex-1 bg-transparent py-1 text-[14px] focus:outline-none" />
              </div>
              <p className={hint}>Press Enter or comma to add. Up to 20. These power your “skill match” on listings.</p>
            </div>
          )}
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="bio" className={label}>Bio</label>
              <span className="text-[11.5px] font-bold tabular-nums text-navy-subtle">{v.bio.length}/2000</span>
            </div>
            <textarea id="bio" name="bio" rows={4} maxLength={2000} value={v.bio} onChange={set('bio')} className="doodle-textarea"
              placeholder="What do you like building? What are you looking for next?" />
          </div>
        </section>

        {isStudent && (
          <section className="doodle-card space-y-4 p-6">
            <h2 className="flex items-center gap-2 text-[16px] font-black text-navy"><Link2 className="h-4 w-4 text-[#b45309]" /> Links</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {([
                ['resume_url', 'Résumé', 'https://drive.google.com/…', FileText],
                ['github_url', 'GitHub', 'https://github.com/you', Github],
                ['linkedin_url', 'LinkedIn', 'https://linkedin.com/in/you', Linkedin],
                ['portfolio_url', 'Portfolio', 'https://you.dev', Globe],
              ] as const).map(([k, l, ph, Icon]) => (
                <div key={k}>
                  <label htmlFor={k} className={`${label} flex items-center gap-1.5`}><Icon className="h-3.5 w-3.5 text-navy-muted" /> {l}</label>
                  <input id={k} name={k} type="url" inputMode="url" value={v[k]} onChange={set(k)} placeholder={ph} className="doodle-input" />
                </div>
              ))}
            </div>
          </section>
        )}

        <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-3 rounded-2xl border border-navy-border bg-white/95 p-3 shadow-[0_8px_24px_rgba(16,29,58,0.10)] backdrop-blur">
          <SaveBtn />
          <div className="min-w-0 flex-1">
            {state?.error && <Notice tone="error" className="!py-2">{state.error}</Notice>}
            {state?.message && <Notice tone="success" className="!py-2">{state.message}</Notice>}
          </div>
        </div>
      </form>

      <aside className="space-y-4 lg:sticky lg:top-24">
        <p className="text-[12px] font-bold uppercase tracking-[0.07em] text-blue">How employers see you</p>
        <div className="doodle-card space-y-3 p-5">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-navy-border bg-blue-soft text-[15px] font-black text-blue">{initials}</span>
            <div className="min-w-0">
              <p className="truncate text-[16px] font-extrabold text-navy">{v.full_name || 'Your name'}</p>
              <p className="truncate text-[12px] text-navy-muted">
                {v.college || (isStudent ? 'College' : p.email)}
                {v.graduation_year ? ` · ’${v.graduation_year.slice(2)}` : ''}
              </p>
            </div>
          </div>
          {v.headline && <p className="line-clamp-2 text-[13px] leading-relaxed text-navy-soft">{v.headline}</p>}
          {skills.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {skills.slice(0, 6).map((s) => <span key={s} className="rounded-md bg-paper-2 px-1.5 py-0.5 text-[11px] font-bold text-navy-soft">{s}</span>)}
              {skills.length > 6 && <span className="text-[11px] font-bold text-navy-subtle">+{skills.length - 6}</span>}
            </div>
          )}
        </div>
        {isStudent && (
          <div className="doodle-card p-5">
            <div className="flex items-center justify-between text-[13px] font-extrabold text-navy">
              <span>Profile strength</span><span>{pct}%</span>
            </div>
            <div className="mt-2 h-3 overflow-hidden rounded-full border border-navy-border bg-white">
              <motion.div className="h-full bg-[repeating-linear-gradient(-45deg,var(--color-blue)_0_8px,#2f80f0_8px_16px)]" animate={{ width: `${pct}%` }} transition={{ duration: 0.5 }} />
            </div>
            <ul className="mt-3 space-y-1.5">
              {checks.map((c) => (
                <li key={c.k} className={`flex items-center gap-2 text-[12.5px] font-semibold ${c.ok ? 'text-navy-subtle line-through' : 'text-navy'}`}>
                  <span className={`grid h-4 w-4 place-items-center rounded border ${c.ok ? 'border-mint-dark bg-mint text-white' : 'border-navy/30'}`}>{c.ok && <Check className="h-3 w-3" />}</span>
                  {c.k}
                </li>
              ))}
            </ul>
          </div>
        )}
      </aside>
    </div>
  );
}
