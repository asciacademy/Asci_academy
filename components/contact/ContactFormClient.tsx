'use client';

import { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { PaperCard } from '@/components/tactile';

export default function ContactFormClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Courses & Learning');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [readyMailto, setReadyMailto] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 15) {
      setError('Please include a brief message (at least 15 characters).');
      return;
    }
    setError(null);
    const subject = encodeURIComponent(`[ASCI Support · ${topic}] From ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`,
    );
    const href = `mailto:support@asci.academy?subject=${subject}&body=${body}`;
    setReadyMailto(href);
  };

  return (
    <PaperCard className="p-6 sm:p-8">
      <h2 className="tl-display text-[21px]">Compose a Support Message</h2>
      <p className="mt-1 text-[13.5px] text-[var(--tl-ink-soft)]">
        Validate your inquiry here and open it in your email client addressed to{' '}
        <span className="tl-mono font-semibold text-[var(--tl-ink)]">support@asci.academy</span>.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="block text-[13px] font-semibold text-[var(--tl-ink)]">
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Aarav Sharma"
              className="doodle-input mt-1.5"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[var(--tl-ink)]">
              Email address
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="doodle-input mt-1.5"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-topic" className="block text-[13px] font-semibold text-[var(--tl-ink)]">
            Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="doodle-input mt-1.5 cursor-pointer"
          >
            <option>Courses & Learning</option>
            <option>Certificate Verification</option>
            <option>Employer & Opportunity Listings</option>
            <option>Instructor Application</option>
            <option>Technical Issue</option>
          </select>
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-[13px] font-semibold text-[var(--tl-ink)]">
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share context, course URL, or certificate code if relevant..."
            className="doodle-textarea mt-1.5"
          />
        </div>

        {error && (
          <p role="alert" className="rounded-xl border border-[#E94438]/40 bg-[#FDECEB] px-3.5 py-2 text-[13px] font-semibold text-[#B91C1C]">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="tl-btn tl-btn-primary">
            <Send className="h-4 w-4" aria-hidden />
            <span>Prepare Support Email</span>
          </button>

          {readyMailto && (
            <a href={readyMailto} className="tl-btn tl-btn-yellow">
              <Mail className="h-4 w-4" aria-hidden />
              <span>Open in Mail App</span>
            </a>
          )}
        </div>

        {readyMailto && (
          <p role="status" className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#166B3E]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            Draft ready. Click “Open in Mail App” above or email support@asci.academy directly.
          </p>
        )}
      </form>
    </PaperCard>
  );
}
