import type { ReactNode } from "react"
import Link from "next/link"
import { AlertCircle, BadgeCheck, BookOpen, BriefcaseBusiness, Code2, FolderGit2, LoaderCircle } from "lucide-react"

/** The shared learning path used by the public and authenticated Academy shells. */
export const ACADEMY_JOURNEY = [
  { href: "/learn", label: "Learn", description: "Understand the fundamentals", icon: BookOpen, routes: ["/tutorials", "/learn", "/learning", "/courses", "/paths"] },
  { href: "/practice", label: "Practice", description: "Put each idea into code", icon: Code2, routes: ["/practice", "/dsa", "/sandbox"] },
  { href: "/projects", label: "Build", description: "Create a project", icon: FolderGit2, routes: ["/projects"] },
  { href: "/certificates", label: "Prove", description: "Show your progress", icon: BadgeCheck, routes: ["/certificates", "/verify", "/achievements"] },
  { href: "/career", label: "Get Hired", description: "Prepare for opportunities", icon: BriefcaseBusiness, routes: ["/career", "/jobs", "/internships", "/opportunities", "/resume", "/applications"] },
] as const

export function isAcademyRouteCurrent(pathname: string | null | undefined, routes: readonly string[]) {
  return routes.some(route => pathname === route || pathname?.startsWith(`${route}/`))
}

export const ACADEMY_FOCUS_CLASS = "academy-focus"

type AcademyPageHeaderProps = {
  eyebrow?: ReactNode
  title: ReactNode
  description?: ReactNode
  actions?: ReactNode
  children?: ReactNode
  className?: string
}

export function AcademyPageHeader({ eyebrow, title, description, actions, children, className = "" }: AcademyPageHeaderProps) {
  return (
    <header className={`academy-page-header ${className}`}>
      <div className="min-w-0">
        {eyebrow && <p className="academy-eyebrow">{eyebrow}</p>}
        <h1 className="academy-page-title">{title}</h1>
        {description && <p className="academy-page-description">{description}</p>}
      </div>
      {actions && <div className="academy-page-actions">{actions}</div>}
      {children}
    </header>
  )
}

export function AcademyCardMeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`academy-card-meta ${className}`}>{children}</div>
}

type AcademyStateProps = {
  variant: "empty" | "error" | "loading"
  title: string
  message: ReactNode
  action?: ReactNode
  className?: string
  role?: string
  ariaLabel?: string
  "aria-label"?: string
}

export function AcademyState({ variant, title, message, action, className = "", role: customRole, ariaLabel, "aria-label": ariaLabelProp }: AcademyStateProps) {
  const Icon = variant === "loading" ? LoaderCircle : variant === "error" ? AlertCircle : BookOpen
  const role = customRole || (variant === "error" ? "alert" : variant === "loading" ? "status" : undefined)
  const label = ariaLabel || ariaLabelProp

  return (
    <section
      className={`academy-state academy-state-${variant} ${className}`}
      role={role}
      aria-label={label}
      aria-live={variant === "empty" ? "polite" : undefined}
      aria-busy={variant === "loading" ? true : undefined}
    >
      <span className="academy-state-icon" aria-hidden="true"><Icon className="size-5" /></span>
      <div>
        <h2 className="academy-state-title">{title}</h2>
        <p className="academy-state-message">{message}</p>
        {action && <div className="academy-state-action">{action}</div>}
      </div>
    </section>
  )
}

type AcademyJourneyNavProps = {
  currentPath?: string | null
  compact?: boolean
  className?: string
}

export function AcademyJourneyNav({ currentPath, compact = false, className = "" }: AcademyJourneyNavProps) {
  return (
    <nav aria-label="Learning path" className={`academy-journey-nav ${compact ? "academy-journey-nav-compact" : ""} ${className}`}>
      <ul>
        {ACADEMY_JOURNEY.map(({ href, label, description, icon: Icon, routes }) => {
          const current = isAcademyRouteCurrent(currentPath, routes)
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={ACADEMY_FOCUS_CLASS}
              >
                <Icon aria-hidden="true" className="academy-journey-icon" />
                <span>
                  <strong>{label}</strong>
                  {!compact && <small>{description}</small>}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
