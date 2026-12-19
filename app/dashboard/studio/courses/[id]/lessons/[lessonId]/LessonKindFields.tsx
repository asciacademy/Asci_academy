'use client';

import { useState } from 'react';
import { Code2, FileText, ListChecks, PlayCircle } from 'lucide-react';
import { videoEmbedUrl } from '@/lib/courses';

/** Lesson type switch + the video link field (with a live embed check). */
export default function LessonKindFields({ kind: initial, videoUrl }: { kind: 'video' | 'reading' | 'quiz' | 'code'; videoUrl: string }) {
  const [kind, setKind] = useState(initial);
  const [url, setUrl] = useState(videoUrl);
  const embed = videoEmbedUrl(url);

  const option = (value: 'video' | 'reading' | 'quiz' | 'code', label: string, Icon: typeof FileText) => (
    <label
      className={`flex flex-1 cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-[14px] font-bold ${
        kind === value ? 'border-blue bg-blue-soft text-navy' : 'border-navy-border bg-white text-navy-soft hover:border-navy/30'
      }`}
    >
      <input type="radio" name="kind" value={value} checked={kind === value} onChange={() => setKind(value)} className="sr-only" />
      <Icon className="h-4 w-4 text-blue" /> {label}
    </label>
  );

  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="mb-1.5 text-[14px] font-bold text-ink">Lesson type</legend>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {option('reading', 'Reading', FileText)}
          {option('video', 'Video', PlayCircle)}
          {option('quiz', 'Quiz', ListChecks)}
          {option('code', 'Coding', Code2)}
        </div>
      </fieldset>
      {kind === 'video' && (
        <div className="space-y-1.5">
          <label htmlFor="video_url" className="block text-[14px] font-bold text-ink">
            YouTube or Vimeo link <span className="text-coral">*</span>
          </label>
          <input
            id="video_url" name="video_url" type="url" value={url} onChange={(e) => setUrl(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=…" className="doodle-input" required
          />
          <p className="text-[12.5px] text-navy-muted">
            Use an unlisted or public video. {url && !embed && <span className="font-bold text-coral">This link can&apos;t be embedded.</span>}
          </p>
          {embed && (
            <div className="mt-2 aspect-video max-w-[480px] overflow-hidden rounded-xl border border-navy-border bg-navy-deep">
              <iframe src={embed} title="Video preview" className="h-full w-full" allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
