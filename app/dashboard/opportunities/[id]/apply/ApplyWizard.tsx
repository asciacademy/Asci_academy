'use client';

import Link from 'next/link';
import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, FileText, Github, Globe, Pencil, Send, User } from 'lucide-react';
import { applyToOpportunity } from '@/app/dashboard/actions';
import { Notice } from '@/components/ui';

type ProfileSnap = {
  full_name: string | null;
  email: string | null;
  headline: string | null;
  college: string | null;
  skills: string[];
  resume_url: string | null;
  github_url: string | null;
  portfolio_url: string | null;
};

const STEPS = ['Your profile', 'Your note', 'Review & send'];
const MAX_NOTE = 1500;

function SendButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={disabled || pending} className="doodle-btn doodle-btn-primary min-w-[170px]">
      {pending ? (
        <>
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Sending…
        </>
      ) : (
        <>
          <Send className="h-4 w-4" /> Send application
        </>
      )}
    </button>
  );
}

export default function ApplyWizard({ oppId, oppTitle, orgName, profile }: { oppId: string; oppTitle: string; orgName: string; profile: ProfileSnap }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [note, setNote] = useState('');
  const [resume, setResume] = useState(profile.resume_url ?? '');
  const [agree, setAgree] = useState(false);
  const [state, formAction] = useActionState(applyToOpportunity, null);

  const resumeValid = !resume || /^https?:\/\/\S+\.\S+/.test(resume);
  const go = (n: number) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  const missing = [
    !profile.headline && 'headline',
    !profile.college && 'college',
    (profile.skills?.length ?? 0) < 1 && 'skills',
  ].filter(Boolean) as string[];

  const slide = reduce
    ? {}
    : {
        initial: { opacity: 0, x: dir * 28 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: dir * -28 },
        transition: { duration: 0.24, ease: [0.23, 1, 0.32, 1] as const },
      };

  return (
    <div className="space-y-6">
      <ol className="flex items-center gap-2" aria-label="Progress">
        {STEPS.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2">
            <span
              aria-current={i === step ? 'step' : undefined}
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[13px] font-black transition-colors ${
                i < step ? 'border-navy bg-mint text-white' : i === step ? 'border-navy bg-yellow text-navy shadow-[0_8px_24px_rgba(16,29,58,0.10)]' : 'border-navy/20 bg-white text-navy-subtle'
              }`}
            >
              {i < step ? <Check className="h-4 w-4" /> : i + 1}
            </span>
            <span className={`hidden text-[13px] font-extrabold sm:block ${i === step ? 'text-navy' : 'text-navy-muted'}`}>{label}</span>
            {i < STEPS.length - 1 && (
              <span className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-navy/10">
                <motion.span className="absolute inset-y-0 left-0 bg-navy" animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.35 }} />
              </span>
            )}
          </li>
        ))}
      </ol>

      <form action={formAction} className="doodle-card relative overflow-hidden p-6 sm:p-8">
        <input type="hidden" name="opportunity_id" value={oppId} />
        <input type="hidden" name="cover_note" value={note} />
        <input type="hidden" name="resume_url" value={resume} />
        <input type="hidden" name="redirect_to_confirmation" value="1" />

        <AnimatePresence mode="wait" initial={false}>
          {step === 0 && (
            <motion.div key="s0" {...slide} className="space-y-5">
              <div>
                <h2 className="text-[20px] font-black text-navy">This is what {orgName} will see</h2>
                <p className="mt-1 text-[13.5px] text-navy-muted">Your ASCI profile is attached to every application.</p>
              </div>
              <div className="rounded-2xl border border-navy/10 bg-canvas p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-navy-border bg-blue-soft text-[15px] font-black text-blue">
                    {(profile.full_name || '?').split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase()}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[16px] font-extrabold text-navy">{profile.full_name || 'Your name'}</p>
                    <p className="text-[13px] text-navy-muted">{profile.headline || <em>No headline yet</em>}</p>
                    <p className="text-[12.5px] text-navy-muted">{profile.college || <em>No college added</em>}</p>
                  </div>
                </div>
                {profile.skills?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {profile.skills.slice(0, 10).map((s) => (
                      <span key={s} className="rounded-lg border border-navy/12 bg-white px-2 py-0.5 text-[12px] font-bold text-navy-soft">{s}</span>
                    ))}
                  </div>
                )}
                <div className="mt-4 flex flex-wrap gap-3 text-[12.5px] font-bold">
                  {profile.github_url && <span className="inline-flex items-center gap-1 text-navy-soft"><Github className="h-3.5 w-3.5" /> GitHub</span>}
                  {profile.portfolio_url && <span className="inline-flex items-center gap-1 text-navy-soft"><Globe className="h-3.5 w-3.5" /> Portfolio</span>}
                </div>
              </div>
              {missing.length > 0 && (
                <Notice tone="info">
                  Your profile is missing a {missing.join(', ')}. Applications with complete profiles get read first.{' '}
                  <Link href="/dashboard/profile" className="font-extrabold underline">Update profile</Link>
                </Notice>
              )}
              <div className="flex justify-end">
                <button type="button" onClick={() => go(1)} className="doodle-btn doodle-btn-primary">
                  Looks good <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div key="s1" {...slide} className="space-y-5">
              <div>
                <h2 className="text-[20px] font-black text-navy">Say why you’re a fit</h2>
                <p className="mt-1 text-[13.5px] text-navy-muted">Optional, but a few honest lines go a long way.</p>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label htmlFor="note" className="text-[14px] font-bold text-navy">Note to {orgName}</label>
                  <span className={`text-[12px] font-bold tabular-nums ${note.length > MAX_NOTE * 0.9 ? 'text-coral' : 'text-navy-subtle'}`}>{note.length}/{MAX_NOTE}</span>
                </div>
                <textarea
                  id="note"
                  rows={7}
                  maxLength={MAX_NOTE}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={`Hi ${orgName} team — I’d love to work on ${oppTitle} because…`}
                  className="doodle-textarea"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="resume" className="flex items-center gap-1.5 text-[14px] font-bold text-navy"><FileText className="h-4 w-4 text-blue" /> Résumé link</label>
                <input
                  id="resume"
                  type="url"
                  inputMode="url"
                  value={resume}
                  onChange={(e) => setResume(e.target.value.trim())}
                  placeholder="https://drive.google.com/…"
                  aria-invalid={!resumeValid}
                  className="doodle-input"
                />
                <p className={`text-[12px] ${resumeValid ? 'text-navy-muted' : 'font-bold text-coral'}`}>
                  {resumeValid ? 'A shareable Google Drive, Dropbox or website link. Saved to your profile if you don’t have one yet.' : 'That doesn’t look like a full link — start with https://'}
                </p>
              </div>
              <div className="flex justify-between">
                <button type="button" onClick={() => go(0)} className="doodle-btn doodle-btn-ghost"><ArrowLeft className="h-4 w-4" /> Back</button>
                <button type="button" disabled={!resumeValid} onClick={() => go(2)} className="doodle-btn doodle-btn-primary">
                  Review <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" {...slide} className="space-y-5">
              <div>
                <h2 className="text-[20px] font-black text-navy">One last look</h2>
                <p className="mt-1 text-[13.5px] text-navy-muted">You can’t edit an application after sending, but you can withdraw it.</p>
              </div>
              <dl className="divide-y divide-line rounded-2xl border border-navy/10">
                {[
                  { k: 'Applying for', v: `${oppTitle} · ${orgName}`, edit: null },
                  { k: 'Profile', v: profile.full_name || '—', edit: null, icon: <User className="h-3.5 w-3.5" /> },
                  { k: 'Note', v: note || 'No note', edit: 1 },
                  { k: 'Résumé', v: resume || 'Not attached', edit: 1 },
                ].map((r) => (
                  <div key={r.k} className="flex items-start gap-3 p-4">
                    <dt className="w-24 shrink-0 text-[12px] font-extrabold uppercase tracking-wider text-navy-subtle">{r.k}</dt>
                    <dd className="min-w-0 flex-1 whitespace-pre-line break-words text-[13.5px] text-navy-soft line-clamp-6">{r.v}</dd>
                    {r.edit !== null && (
                      <button type="button" onClick={() => go(r.edit!)} className="shrink-0 text-blue" aria-label={`Edit ${r.k}`}><Pencil className="h-4 w-4" /></button>
                    )}
                  </div>
                ))}
              </dl>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-paper-2/60 p-3.5 text-[13px] font-semibold text-navy-soft">
                <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 h-4 w-4 accent-[var(--color-blue)]" />
                The details in my profile and this application are accurate, and I’m happy for {orgName} to contact me about it.
              </label>
              {state?.error && <Notice tone="error">{state.error}</Notice>}
              <div className="flex justify-between">
                <button type="button" onClick={() => go(1)} className="doodle-btn doodle-btn-ghost"><ArrowLeft className="h-4 w-4" /> Back</button>
                <SendButton disabled={!agree} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </form>
    </div>
  );
}
