'use client';

import { useState } from 'react';
import { Download, FileText, Lock } from 'lucide-react';
import { lessonFileUrl } from '@/lib/course-actions';

export default function LessonDownloads({ files, locked }: { files: { id: string; label: string }[]; locked: boolean }) {
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const open = async (id: string) => {
    setBusy(id);
    setError(null);
    const res = await lessonFileUrl(id);
    setBusy(null);
    if (res.url) window.location.assign(res.url);
    else setError(res.error ?? 'Could not open the file.');
  };

  return (
    <section aria-label="Downloads" className="mt-6 rounded-2xl border border-navy-border bg-white p-5">
      <h2 className="text-[15px] font-extrabold text-navy">Downloads</h2>
      <ul className="mt-3 space-y-2">
        {files.map((f) => (
          <li key={f.id}>
            {locked ? (
              <span className="flex items-center gap-2.5 text-[14px] text-navy-muted">
                <Lock className="h-4 w-4" aria-hidden /> {f.label} <span className="text-[12px]">· with the Course Pass</span>
              </span>
            ) : (
              <button type="button" onClick={() => open(f.id)} disabled={busy === f.id}
                className="flex items-center gap-2.5 text-[14px] font-semibold text-blue hover:underline disabled:opacity-60">
                <FileText className="h-4 w-4" aria-hidden /> {f.label} <Download className="h-3.5 w-3.5" aria-hidden />
              </button>
            )}
          </li>
        ))}
      </ul>
      {error && <p role="alert" className="mt-2 text-[13px] font-semibold text-[#b91c1c]">{error}</p>}
    </section>
  );
}
