'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FileText, Trash2, Upload } from 'lucide-react';
import { addLessonFile, deleteLessonFile } from '@/lib/course-actions';
import { browserSupabase } from '@/lib/supabase/browser';

export type LessonFile = { id: string; label: string };

/** PDFs attached to a lesson. Uploads go straight from the browser to the private bucket. */
export default function LessonFiles({ courseId, lessonId, files }: { courseId: string; lessonId: string; files: LessonFile[] }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [label, setLabel] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async () => {
    const file = input.current?.files?.[0];
    if (!file) return setError('Choose a PDF first.');
    if (file.type !== 'application/pdf') return setError('Only PDF files can be attached.');
    if (file.size > 20 * 1024 * 1024) return setError('PDFs can be up to 20 MB.');
    setBusy(true);
    setError(null);
    const path = `${courseId}/${lessonId}/${crypto.randomUUID()}.pdf`;
    const { error: upErr } = await browserSupabase().storage.from('course-files').upload(path, file, { contentType: 'application/pdf' });
    const res = upErr ? { error: upErr.message } : await addLessonFile(lessonId, courseId, label || file.name.replace(/\.pdf$/i, ''), path);
    setBusy(false);
    if (res.error) return setError(res.error);
    setLabel('');
    if (input.current) input.current.value = '';
    router.refresh();
  };

  return (
    <div className="mt-6 max-w-[880px] rounded-2xl border border-navy-border bg-white p-6">
      <h2 className="text-[17px] font-extrabold text-navy">Downloadable PDFs</h2>
      <p className="mt-1 text-[13.5px] text-navy-muted">On priced courses, PDFs download only for Course Pass holders.</p>
      {files.length > 0 && (
        <ul className="mt-4 divide-y divide-navy-border rounded-xl border border-navy-border">
          {files.map((f) => (
            <li key={f.id} className="flex items-center gap-3 px-4 py-2.5">
              <FileText className="h-4 w-4 shrink-0 text-blue" aria-hidden />
              <span className="min-w-0 flex-1 truncate text-[14px] font-semibold text-navy">{f.label}</span>
              <form action={deleteLessonFile}>
                <input type="hidden" name="id" value={f.id} />
                <input type="hidden" name="course_id" value={courseId} />
                <button type="submit" aria-label={`Delete ${f.label}`} className="grid h-8 w-8 place-items-center rounded-lg text-navy-muted hover:bg-coral-soft hover:text-coral">
                  <Trash2 className="h-4 w-4" />
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <label htmlFor="pdf-file" className="sr-only">PDF file</label>
        <input id="pdf-file" ref={input} type="file" accept="application/pdf" className="text-[13.5px]" />
        <label htmlFor="pdf-label" className="sr-only">Title</label>
        <input id="pdf-label" value={label} onChange={(e) => setLabel(e.target.value)} maxLength={160} placeholder="Title (optional)" className="doodle-input min-w-[180px] flex-1 py-2 text-[14px]" />
        <button type="button" onClick={upload} disabled={busy} className="doodle-btn doodle-btn-sm">
          <Upload className="h-4 w-4" /> {busy ? 'Uploading…' : 'Upload PDF'}
        </button>
      </div>
      {error && <p role="alert" className="mt-2 text-[13px] font-semibold text-[#b91c1c]">{error}</p>}
    </div>
  );
}
