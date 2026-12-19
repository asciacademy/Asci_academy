'use client';

import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';

/** Copies the current page URL. Falls back silently if the clipboard is blocked. */
export default function CopyLinkButton({ className = '' }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {}
      }}
      className={`doodle-btn doodle-btn-sm ${className}`}
      aria-live="polite"
    >
      {copied ? <Check className="h-4 w-4 text-mint-dark" /> : <Link2 className="h-4 w-4" />}
      {copied ? 'Copied' : 'Copy link'}
    </button>
  );
}
