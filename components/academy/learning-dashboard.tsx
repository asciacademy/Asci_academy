import Link from "next/link"
import { ArrowRight, BookOpen, BriefcaseBusiness, Check, ChevronRight, Code2, FolderCode, RefreshCw, Sparkles } from "lucide-react"
import { LEARNING_LANGUAGES } from "@/lib/academy/catalog"
import { dashboardNextAction, type DashboardActivityDay, type DashboardEnrollment } from "@/lib/academy/dashboard-data"
import { AcademyJourneyNav, AcademyPageHeader, AcademyState } from "./academy-primitives"

interface LearningDashboardData {
  enrollments: DashboardEnrollment[]
  weeklyActivity: DashboardActivityDay[]
  recentLogs?: { title: string; category: string; time: string }[]
  profile?: { name?: string | null; email?: string | null; rank?: string | null }
  gamificationStats?: {
    streakCount?: number | null
    completedLessonsCount?: number
    coursesCompleted?: number
  }
}

const card = "rounded-2xl border border-[#E2E8F0] bg-white shadow-xs dark:border-[#232D3F] dark:bg-[#111722]"
const focus = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D6EFD] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111722]"
const textLink = `inline-flex min-h-11 touch-manipulation items-center gap-1.5 rounded-lg text-sm font-semibold text-[#0F172A] hover:text-[#0D6EFD] transition-colors dark:text-white dark:hover:text-[#60A5FA] ${focus}`
const primaryLink = `inline-flex min-h-11 touch-manipulation items-center justify-center gap-2 rounded-xl bg-[#0D6EFD] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#0B5ED7] active:scale-[0.98] ${focus}`

function recordedMinutes(seconds: number) {
  if (seconds > 0 && seconds < 60) return "<1"
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(seconds / 60)
}

function WeeklyActivity({ days }: { days: DashboardActivityDay[] }) {
  const lessons = days.reduce((sum, day) => sum + day.lessonsCompleted, 0)
  const seconds = days.reduce((sum, day) => sum + day.recordedSeconds, 0)
  const timedLessons = days.reduce((sum, day) => sum + day.timedLessons, 0)
  const maxLessons = Math.max(1, ...days.map(day => day.lessonsCompleted))

  return (
    <section aria-labelledby="dashboard-activity" className={`${card} p-5 sm:p-6`}>
      <h2 id="dashboard-activity" className="text-lg font-bold text-[#0F172A] dark:text-white">Your week in learning</h2>
      <p className="mt-1 text-sm text-[#667085] dark:text-[#A7B0BF]">Last 7 days · UTC</p>
      <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
        <p><strong className="block text-2xl font-bold tabular-nums text-[#0F172A] dark:text-white">{lessons}</strong><span className="text-sm text-[#667085] dark:text-[#A7B0BF]">lessons completed</span></p>
        <p><strong className="block text-2xl font-bold tabular-nums text-[#0F172A] dark:text-white">{timedLessons ? `${recordedMinutes(seconds)} min` : "—"}</strong><span className="text-sm text-[#667085] dark:text-[#A7B0BF]">{timedLessons ? "recorded learning time" : "learning time not recorded"}</span></p>
      </div>
      <ul aria-label="Daily lesson completions" className="mt-6 grid grid-cols-7 gap-2">
        {days.map(day => (
          <li key={day.dateStr} className="min-w-0 text-center">
            <span className="sr-only">{day.dateStr}: </span>
            <span className="text-xs font-mono font-medium tabular-nums text-[#667085] dark:text-[#A7B0BF]">{day.lessonsCompleted}<span className="sr-only"> lessons completed</span></span>
            <div aria-hidden="true" className="mt-2 flex h-16 items-end justify-center">
              <div className={`w-full max-w-7 rounded-t-md transition-all duration-300 ${day.lessonsCompleted ? "bg-[#0D6EFD]" : "bg-[#E2E8F0] dark:bg-[#232D3F]"}`} style={{ height: day.lessonsCompleted ? `${day.lessonsCompleted / maxLessons * 100}%` : "3px" }} />
            </div>
            <span aria-hidden="true" className="mt-2 block font-mono text-xs text-[#667085] dark:text-[#A7B0BF]">{day.day}</span>
            <span className="sr-only">; {day.timedLessons ? `${recordedMinutes(day.recordedSeconds)} minutes recorded` : "time not recorded"}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs leading-relaxed text-[#667085] dark:text-[#A7B0BF]">
        {lessons === 0 ? "No lesson completions recorded this week. Your next lesson is a good place to start." : "Completion records show lessons finished, not coding test results."}
        {lessons > timedLessons && lessons > 0 ? " Some completed lessons have no recorded duration." : ""}
      </p>
    </section>
  )
}

function EnrolledCourse({ course }: { course: DashboardEnrollment }) {
  const complete = course.progressAvailable && course.completedLessons === course.totalLessons
  const inactive = ["cancelled", "revoked"].includes(course.status)
  const canContinue = course.continueHref && !inactive
  return (
    <li className={`${card} p-5 sm:p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md`}>
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0D6EFD] dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]">
          {complete ? <Check className="size-5" aria-hidden="true" /> : <BookOpen className="size-5" aria-hidden="true" />}
        </span>
        <div className="min-w-0">
          <p className="text-xs font-mono font-medium text-[#667085] dark:text-[#A7B0BF]">{inactive ? "Enrollment inactive" : complete ? "Completed" : "Enrolled course"}</p>
          <h3 className="mt-1 text-base font-bold leading-snug text-[#0F172A] dark:text-white">{course.title}</h3>
        </div>
      </div>
      {course.progressAvailable ? (
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between gap-3 text-xs text-[#667085] dark:text-[#A7B0BF]">
            <span>{course.completedLessons} of {course.totalLessons} lessons completed</span>
            <span className="font-semibold tabular-nums text-[#0F172A] dark:text-white">{course.progressPercent}%</span>
          </div>
          <div role="progressbar" aria-label={`${course.title} lesson completion`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={course.progressPercent} aria-valuetext={`${course.completedLessons} of ${course.totalLessons} lessons completed`} className="h-2 overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#232D3F]">
            <div className="h-full rounded-full bg-[#0D6EFD] transition-all duration-300" style={{ width: `${course.progressPercent}%` }} />
          </div>
        </div>
      ) : <p className="mt-5 text-sm text-[#667085] dark:text-[#A7B0BF]">Lesson totals are unavailable for this course.</p>}
      <Link href={canContinue ? course.continueHref! : course.href} className={`${textLink} mt-3`}>
        {complete ? "Review course" : canContinue ? course.completedLessons ? "Continue course" : "Start course" : course.href === "/courses" ? "Browse available courses" : "View course"}
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </li>
  )
}

export function LearningDashboard({ data, greetingName }: { data: LearningDashboardData | null; greetingName: string | null }) {
  const nextAction = data ? dashboardNextAction(data.enrollments) : null
  const starters = LEARNING_LANGUAGES.filter(language => ["python", "javascript", "java", "cpp"].includes(language.slug)).slice(0, 4)

  return (
    <div className="mx-auto w-full max-w-[1240px] space-y-8 px-4 py-8 text-slate-900 sm:px-6 sm:py-10 lg:px-8 dark:text-slate-100">
      <AcademyPageHeader
        eyebrow="My learning"
        title={greetingName ? `Welcome back, ${greetingName}` : "Welcome to your learning space"}
        description="A little learning, every day. Pick up your course or try something new."
      />
      <AcademyJourneyNav currentPath="/dashboard" compact />

      {!data ? (
        <AcademyState
          variant="error"
          role="status"
          title="Your learning data is unavailable"
          message="We couldn’t load your account’s courses and activity. Try again to see your saved progress. You can still explore tutorials and practice below."
          action={<a href="/dashboard" className={primaryLink}><RefreshCw className="size-4" aria-hidden="true" />Try again</a>}
        />
      ) : nextAction && (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <section aria-labelledby="dashboard-next-lesson" className="flex flex-col justify-center rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 sm:p-8 dark:border-[#0D6EFD]/30 dark:bg-[#0D6EFD]/10">
            <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-white text-[#0D6EFD] shadow-xs dark:bg-[#111722] dark:text-[#60A5FA]"><BookOpen className="size-6" aria-hidden="true" /></span>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#0952BD] dark:text-[#60A5FA]">Your next step</p>
            <h2 id="dashboard-next-lesson" className="mt-2 max-w-xl text-2xl font-bold leading-tight text-[#0F172A] sm:text-3xl dark:text-white">{nextAction.title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#667085] dark:text-[#A7B0BF]">{nextAction.description}</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link href={nextAction.href} className={primaryLink}>{nextAction.label}<ArrowRight className="size-4" aria-hidden="true" /></Link>
              <Link href="/practice" className={textLink}>Try a practice exercise<ChevronRight className="size-4" aria-hidden="true" /></Link>
            </div>
          </section>
          <WeeklyActivity days={data.weeklyActivity} />
        </div>
      )}

      {data && (
        <section aria-labelledby="dashboard-courses">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="dashboard-courses" className="text-xl font-bold text-[#0F172A] dark:text-white">Your courses</h2>
            <Link href="/courses" className={textLink}>Explore courses<ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
          {data.enrollments.length ? (
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{data.enrollments.map(course => <EnrolledCourse key={course.enrollmentId} course={course} />)}</ul>
          ) : (
            <div className={`${card} flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center sm:justify-between`}>
              <div><h3 className="font-bold text-[#0F172A] dark:text-white">No enrolled courses yet</h3><p className="mt-1 text-sm leading-relaxed text-[#667085] dark:text-[#A7B0BF]">Choose your first course. Account-saved lesson progress will appear here.</p></div>
              <Link href="/courses" className={`${textLink} shrink-0`}>Find a course<ArrowRight className="size-4" aria-hidden="true" /></Link>
            </div>
          )}
        </section>
      )}

      {data && data.recentLogs && data.recentLogs.length > 0 && (
        <section aria-labelledby="dashboard-recent-activity" className={`${card} p-5 sm:p-6`}>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 id="dashboard-recent-activity" className="text-lg font-bold text-[#0F172A] dark:text-white">Recent activity</h2>
            <span className="text-xs text-[#667085] dark:text-[#A7B0BF]">Latest lesson records</span>
          </div>
          <ul className="divide-y divide-[#E2E8F0] dark:divide-[#232D3F]">
            {data.recentLogs.map((log, idx) => (
              <li key={idx} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0D6EFD] dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]">
                    <Check className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A] dark:text-white">{log.title}</p>
                    <p className="text-xs text-[#667085] dark:text-[#A7B0BF]">{log.category}</p>
                  </div>
                </div>
                <span className="text-xs font-mono text-[#667085] dark:text-[#A7B0BF]">{log.time}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="dashboard-starters">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div><h2 id="dashboard-starters" className="text-xl font-bold text-[#0F172A] dark:text-white">Start with a language</h2><p className="mt-1 text-sm text-[#667085] dark:text-[#A7B0BF]">Short tutorials, clear examples, and hands-on practice.</p></div>
          <Link href="/tutorials" className={textLink}>All tutorials<ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {starters.map(language => (
            <li key={language.slug} className={`${card} flex flex-col p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-md`}>
              <span aria-hidden="true" className="flex h-11 w-fit min-w-11 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] px-2.5 font-mono text-sm font-bold text-[#0F172A] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:text-white">{language.shortLabel}</span>
              <h3 className="mt-4 font-bold text-[#0F172A] dark:text-white">{language.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[#667085] dark:text-[#A7B0BF]">{language.description}</p>
              <div className="mt-4 flex flex-wrap justify-between gap-x-3">
                <Link href={language.tutorialHref} aria-label={`Learn ${language.name}`} className={textLink}>Learn<ArrowRight className="size-4" aria-hidden="true" /></Link>
                <Link href={language.practiceHref} aria-label={`Practice ${language.name}`} className={textLink}>Practice<Code2 className="size-4" aria-hidden="true" /></Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="dashboard-ai-assistant" className={`${card} p-5 sm:p-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0D6EFD] dark:bg-[#0D6EFD]/10 dark:text-[#60A5FA]">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="dashboard-ai-assistant" className="text-lg font-bold text-[#0F172A] dark:text-white">
                Axel Learning Assistant
              </h2>
              <p className="mt-1 text-sm text-[#667085] dark:text-[#A7B0BF]">
                On-demand guidance for structuring study sessions, understanding concepts, and choosing tracks.
              </p>
            </div>
          </div>
          <Link
            href="/practice"
            className={`${textLink} shrink-0`}
          >
            Ask in Practice Arena
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section aria-labelledby="dashboard-beyond-lessons" className={`${card} p-5 sm:p-6`}>
        <h2 id="dashboard-beyond-lessons" className="text-lg font-bold text-[#0F172A] dark:text-white">Put your learning to work</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <Link href="/projects" className={`flex min-h-20 touch-manipulation items-center gap-4 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] p-4 transition-all hover:border-[#CBD5E1] hover:bg-white hover:shadow-xs active:bg-[#F2F2EF] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:hover:bg-[#141C2B] ${focus}`}>
            <FolderCode className="size-6 shrink-0 text-[#0D6EFD]" aria-hidden="true" /><span><strong className="block text-sm font-bold text-[#0F172A] dark:text-white">Build a project</strong><span className="mt-1 block text-sm text-[#667085] dark:text-[#A7B0BF]">Apply a concept to something you can share.</span></span><ArrowRight className="ml-auto size-4 shrink-0 text-[#8C95A6]" aria-hidden="true" />
          </Link>
          <Link href="/practice" className={`flex min-h-20 touch-manipulation items-center gap-4 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] p-4 transition-all hover:border-[#CBD5E1] hover:bg-white hover:shadow-xs active:bg-[#F2F2EF] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:hover:bg-[#141C2B] ${focus}`}>
            <Code2 className="size-6 shrink-0 text-[#0D6EFD]" aria-hidden="true" /><span><strong className="block text-sm font-bold text-[#0F172A] dark:text-white">Practice arena</strong><span className="mt-1 block text-sm text-[#667085] dark:text-[#A7B0BF]">Interactive coding challenges and algorithms.</span></span><ArrowRight className="ml-auto size-4 shrink-0 text-[#8C95A6]" aria-hidden="true" />
          </Link>
          <Link href="/career" className={`flex min-h-20 touch-manipulation items-center gap-4 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] p-4 transition-all hover:border-[#CBD5E1] hover:bg-white hover:shadow-xs active:bg-[#F2F2EF] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:hover:bg-[#141C2B] ${focus}`}>
            <BriefcaseBusiness className="size-6 shrink-0 text-[#0D6EFD]" aria-hidden="true" /><span><strong className="block text-sm font-bold text-[#0F172A] dark:text-white">Explore your career</strong><span className="mt-1 block text-sm text-[#667085] dark:text-[#A7B0BF]">Find opportunities and prepare your next step.</span></span><ArrowRight className="ml-auto size-4 shrink-0 text-[#8C95A6]" aria-hidden="true" />
          </Link>
          <Link href="/certificates" className={`flex min-h-20 touch-manipulation items-center gap-4 rounded-xl border border-[#E2E8F0] bg-[#F5F9FF] p-4 transition-all hover:border-[#CBD5E1] hover:bg-white hover:shadow-xs active:bg-[#F2F2EF] dark:border-[#232D3F] dark:bg-[#0B0E14] dark:hover:bg-[#141C2B] ${focus}`}>
            <BookOpen className="size-6 shrink-0 text-[#0D6EFD]" aria-hidden="true" /><span><strong className="block text-sm font-bold text-[#0F172A] dark:text-white">Certificates</strong><span className="mt-1 block text-sm text-[#667085] dark:text-[#A7B0BF]">Verified credentials for completed courses.</span></span><ArrowRight className="ml-auto size-4 shrink-0 text-[#8C95A6]" aria-hidden="true" />
          </Link>
        </div>
      </section>
      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">Course progress here comes from your signed-in account. Lessons saved only in this browser are separate.</p>
    </div>
  )
}
