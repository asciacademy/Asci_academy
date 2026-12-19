'use client';

import { useActionState, useState } from 'react';
import { updateSiteSettings } from '../../actions';
import { Notice } from '@/components/ui';
import { SubmitButton } from '@/components/forms';

export default function SettingsForm({ signupsOpen, announcement }: { signupsOpen: boolean; announcement: string }) {
  const [state, action] = useActionState(updateSiteSettings, null);
  const [text, setText] = useState(announcement);
  const [open, setOpen] = useState(signupsOpen);
  return (
    <form action={action} className="space-y-5">
      <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-navy/10 p-4">
        <span>
          <span className="block text-[14px] font-extrabold text-navy">Open sign-ups</span>
          <span className="block text-[12.5px] text-navy-muted">When off, the email sign-up form refuses new accounts. Existing users can still log in.</span>
        </span>
        <span className="relative mt-1 inline-flex shrink-0">
          <input type="checkbox" name="signups_open" checked={open} onChange={(e) => setOpen(e.target.checked)} className="peer sr-only" />
          <span className="h-6 w-11 rounded-full border border-navy-border bg-paper-2 transition-colors peer-checked:bg-mint peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-blue" />
          <span className="absolute left-1 top-1 h-4 w-4 rounded-full border border-navy-border bg-white transition-transform peer-checked:translate-x-5" />
        </span>
      </label>

      <div className="rounded-2xl border border-navy/10 p-4">
        <div className="flex items-center justify-between">
          <label htmlFor="announcement" className="text-[14px] font-extrabold text-navy">Dashboard announcement</label>
          <span className="text-[11.5px] font-bold tabular-nums text-navy-subtle">{text.length}/280</span>
        </div>
        <p className="text-[12.5px] text-navy-muted">Shown as a banner at the top of every signed-in page. Leave empty to hide.</p>
        <textarea id="announcement" name="announcement" rows={2} maxLength={280} value={text} onChange={(e) => setText(e.target.value)}
          placeholder="e.g. New hackathons just dropped — check the Hackathons tab!" className="doodle-textarea mt-2" />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton>Save settings</SubmitButton>
        {state?.error && <Notice tone="error" className="!py-2">{state.error}</Notice>}
        {state?.message && <Notice tone="success" className="!py-2">{state.message}</Notice>}
      </div>
    </form>
  );
}
