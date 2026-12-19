'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AlertCircle, CheckCircle2, ChevronRight, Loader2, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import UnifiedNavbar from '@/components/navigation/UnifiedNavbar';
import UnstopFooter from '@/components/unstop-landing/UnstopFooter';
import { PageHeader } from '@/components/ui/page-header';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error || 'Could not send message. Please try again.');
        return;
      }
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      setError('Network error while sending message. Please email support@asci.academy.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ds-canvas)] text-[var(--ds-text)]">
      <UnifiedNavbar />

      <main id="main-content" className="mx-auto w-full max-w-[1240px] flex-1 space-y-8 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <PageHeader
          breadcrumb={
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5">
              <Link href="/" className="hover:text-[var(--ds-primary)]">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span aria-current="page" className="font-medium text-[var(--ds-text)]">
                Contact
              </span>
            </nav>
          }
          title="Contact ASCI Academy"
          description="Questions about courses, Course Passes, teaching on ASCI, partnerships, or certificates? Send us a message."
        />

        <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
          <div className="space-y-3">
            <a
              href="mailto:support@asci.academy"
              className="flex items-center gap-3.5 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 transition-colors hover:border-[var(--ds-primary)]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-semibold text-[var(--ds-text)]">Email support</div>
                <div className="text-xs text-[var(--ds-text-muted)]">support@asci.academy</div>
              </div>
            </a>

            <Link
              href="/community"
              className="flex items-center gap-3.5 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4 transition-colors hover:border-[var(--ds-primary)]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-semibold text-[var(--ds-text)]">Community</div>
                <div className="text-xs text-[var(--ds-text-muted)]">Peer engineering discussions</div>
              </div>
            </Link>

            <div className="flex items-center gap-3.5 rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[var(--ds-radius-md)] bg-[var(--ds-primary-soft)] text-[var(--ds-primary)]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-sm font-semibold text-[var(--ds-text)]">Location</div>
                <div className="text-xs text-[var(--ds-text-muted)]">Bangalore, India</div>
              </div>
            </div>
          </div>

          <div className="rounded-[var(--ds-radius-lg)] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-6 sm:p-8">
            {submitted ? (
              <div role="status" aria-live="polite" className="space-y-3 py-10 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-[var(--ds-success)]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[var(--ds-text)]">Message sent</h2>
                <p className="mx-auto max-w-sm text-sm leading-6 text-[var(--ds-text-muted)]">
                  Thanks for reaching out. Our team will review your note and reply to your email address.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex min-h-10 cursor-pointer items-center rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-surface)] px-4 text-sm font-medium text-[var(--ds-text)] hover:border-[var(--ds-primary)]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 rounded-[var(--ds-radius-md)] border border-[var(--ds-danger)]/30 bg-[var(--ds-danger-soft)] px-3.5 py-2.5 text-sm text-[var(--ds-danger)]"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-sm font-medium text-[var(--ds-text)]">
                      Your name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ada Lovelace"
                      className="min-h-11 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3.5 text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-focus-ring)]/20"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-sm font-medium text-[var(--ds-text)]">
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ada@example.com"
                      className="min-h-11 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3.5 text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-focus-ring)]/20"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-sm font-medium text-[var(--ds-text)]">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    minLength={2}
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Course question, billing help, or partnership"
                    className="min-h-11 w-full rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3.5 text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-focus-ring)]/20"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-sm font-medium text-[var(--ds-text)]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    minLength={10}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How can we help?"
                    className="w-full resize-y rounded-[var(--ds-radius-md)] border border-[var(--ds-border-strong)] bg-[var(--ds-canvas)] px-3.5 py-2.5 text-sm text-[var(--ds-text)] placeholder:text-[var(--ds-text-muted)] focus:border-[var(--ds-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--ds-focus-ring)]/20"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[var(--ds-radius-md)] bg-[var(--ds-primary)] px-6 text-sm font-semibold text-[var(--ds-primary-fg)] transition-colors hover:bg-[var(--ds-primary-hover)] disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{submitting ? 'Sending…' : 'Send message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>

      <UnstopFooter />
    </div>
  );
}
