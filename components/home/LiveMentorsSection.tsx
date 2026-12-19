import Link from 'next/link';
import { Bell, Calendar, CheckCircle2, Clock, MessagesSquare, Video } from 'lucide-react';

export default function LiveMentorsSection({ signedIn }: { signedIn: boolean }) {
  const cards = [
    {
      icon: Video,
      badge: 'Free cohorts',
      title: 'Live classes',
      body: 'Scheduled sessions you can join from anywhere. Register to save a seat; the join link opens 10 minutes before start.',
      href: signedIn ? '/dashboard/live-classes' : '/auth/signup',
      cta: signedIn ? 'See the schedule' : 'Sign up to register',
      preview: (
        <div className="w-full space-y-3 border-2 border-[var(--hm-ink)] bg-white p-4">
          <div className="flex items-center justify-between text-[12.5px] font-bold text-[var(--hm-muted)]">
            <span>Class flow</span>
            <span className="text-[var(--hm-ink)]">Free to join</span>
          </div>
          <ol className="space-y-2 border-t-2 border-[var(--hm-ink)] pt-3 text-[13px] font-medium text-[var(--hm-ink)]">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--hm-blue)]" strokeWidth={2} aria-hidden />
              <span>Pick a session on the calendar</span>
            </li>
            <li className="flex items-center gap-2.5 text-[var(--hm-ink-2)]">
              <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
              <span>Seat saved to your dashboard</span>
            </li>
            <li className="flex items-center gap-2.5 text-[var(--hm-ink-2)]">
              <Clock className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden />
              <span>Join link opens 10 min early</span>
            </li>
          </ol>
        </div>
      ),
    },
    {
      icon: MessagesSquare,
      badge: '1:1 guidance',
      title: '1:1 mentor sessions',
      body: 'Book an open slot for a resume review, career advice or a mock interview. The meeting link reaches you by notification.',
      href: signedIn ? '/dashboard/mentors' : '/auth/signup',
      cta: signedIn ? 'Book a mentor' : 'Sign up to book',
      preview: (
        <div className="w-full space-y-3 border-2 border-[var(--hm-ink)] bg-white p-4">
          <div className="flex items-center justify-between text-[12.5px] font-bold text-[var(--hm-muted)]">
            <span>Session formats</span>
            <Bell className="h-4 w-4 text-[var(--hm-blue)]" strokeWidth={2} aria-hidden />
          </div>
          <div className="space-y-1.5 border-t-2 border-[var(--hm-ink)] pt-3 text-[13px]">
            <div className="flex items-center justify-between border border-[var(--hm-ink)] bg-[var(--hm-yellow)] px-2.5 py-1.5 font-bold text-[var(--hm-ink)]">
              <span>Mock interview</span>
              <span className="hm-num text-[12px]">1:1</span>
            </div>
            <div className="flex items-center justify-between border border-[var(--hm-rule)] bg-[var(--hm-paper-3)] px-2.5 py-1.5 font-medium text-[var(--hm-ink)]">
              <span>Resume and portfolio review</span>
              <span className="hm-num text-[12px] text-[var(--hm-muted)]">1:1</span>
            </div>
            <div className="flex items-center justify-between border border-[var(--hm-rule)] bg-[var(--hm-paper-3)] px-2.5 py-1.5 font-medium text-[var(--hm-ink)]">
              <span>Career advice</span>
              <span className="hm-num text-[12px] text-[var(--hm-muted)]">1:1</span>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="live" className="cv-section scroll-mt-20 border-t-[3px] border-[var(--hm-ink)] bg-[var(--hm-paper)] py-16 sm:py-24">
      <div className="hm-container">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <h2 className="hm-display text-[clamp(2rem,2.8vw+0.8rem,3.25rem)] text-[var(--hm-ink)] lg:col-span-6">
            Live classes and 1:1 mentoring
          </h2>
          <p className="max-w-[52ch] text-[16px] leading-relaxed text-[var(--hm-ink-2)] lg:col-span-6">
            Self-paced courses paired with real engineers when you want feedback, code review, or interview practice.
          </p>
        </div>

        <div data-stagger className="mt-10 grid gap-6 lg:grid-cols-2">
          {cards.map((c) => (
            <article
              key={c.title}
              className="hm-box-heavy grid overflow-hidden sm:grid-cols-[1fr_256px]"
            >
              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="hm-display flex items-center gap-2.5 text-[22px] text-[var(--hm-ink)]">
                    <c.icon className="h-5 w-5 shrink-0 text-[var(--hm-blue)]" strokeWidth={2} aria-hidden />
                    <span>{c.title}</span>
                  </h3>
                  <p className="mt-1.5 text-[13px] font-semibold text-[var(--hm-muted)]">
                    {c.badge}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-[var(--hm-ink-2)]">
                    {c.body}
                  </p>
                </div>

                <Link
                  href={c.href}
                  className="hm-link mt-6 inline-block w-fit text-[14.5px] font-bold text-[var(--hm-ink)]"
                >
                  {c.cta}
                </Link>
              </div>

              <div className="hidden place-items-center border-l-2 border-[var(--hm-ink)] bg-[var(--hm-paper)] p-4 sm:grid">
                {c.preview}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
