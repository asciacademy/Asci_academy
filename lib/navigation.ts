import type { ComponentType } from "react"
import {
  Award,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckSquare,
  Clock,
  Code2,
  Compass,
  FileText,
  FolderKanban,
  Home,
  IndianRupee,
  Library,
  PenTool,
  PlusCircle,
  Presentation,
  Receipt,
  Route,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  Trophy,
  User,
  UserCheck,
  Users,
  Video,
} from "lucide-react"
import type { Role } from "@/lib/types"

export type NavItem = {
  href: string
  label: string
  icon: ComponentType<{ className?: string }>
  badge?: string
  special?: boolean
}

export type NavGroup = {
  title?: string
  items: NavItem[]
}

export type SimpleNavLink = {
  label: string
  href: string
  description?: string
}

export type FooterColumn = {
  heading: string
  links: SimpleNavLink[]
}

/** Canonical public top navigation (Phase 4). */
export const PUBLIC_HEADER_NAV: SimpleNavLink[] = [
  { label: "Learn", href: "/courses", description: "Courses, paths, and tutorials" },
  { label: "Practice", href: "/practice", description: "Interactive drills and DSA sheet" },
  { label: "Build", href: "/projects", description: "Guided projects and portfolios" },
  { label: "Career", href: "/opportunities", description: "Jobs, internships, and career tools" },
]

/** Canonical mobile bottom navigation bar (Phase 4). */
export const MOBILE_BAR_NAV: NavItem[] = [
  { label: "Home", href: "/", icon: Home },
  { label: "Learn", href: "/courses", icon: BookOpen },
  { label: "Practice", href: "/practice", icon: Code2 },
  { label: "Career", href: "/opportunities", icon: Briefcase },
  { label: "Profile", href: "/profile", icon: User },
]

/** Canonical footer columns driven by the same config. */
export const FOOTER_NAV_COLUMNS: FooterColumn[] = [
  {
    heading: "Learn",
    links: [
      { label: "Courses", href: "/courses" },
      { label: "Learning Paths", href: "/paths" },
      { label: "Tutorials", href: "/tutorials" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    heading: "Practice & Build",
    links: [
      { label: "Practice", href: "/practice" },
      { label: "DSA Sheet", href: "/practice/dsa" },
      { label: "Projects", href: "/projects" },
      { label: "Ask Axel", href: "/axel" },
    ],
  },
  {
    heading: "Career",
    links: [
      { label: "Opportunities", href: "/opportunities" },
      { label: "Career Workspace", href: "/career" },
      { label: "Resume Tools", href: "/career/resume" },
      { label: "Applications", href: "/career/applications" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Verify Certificate", href: "/verify" },
      { label: "Teach on ASCI", href: "/teach" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms", href: "/legal/terms" },
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Refunds", href: "/legal/refunds" },
      { label: "Cookies", href: "/legal/cookies" },
      { label: "Code of Conduct", href: "/legal/conduct" },
    ],
  },
]

/** Command palette entries derived from canonical routes. */
export const COMMAND_PALETTE_LINKS: SimpleNavLink[] = [
  ...PUBLIC_HEADER_NAV,
  { label: "Learning Paths", href: "/paths" },
  { label: "Tutorials", href: "/tutorials" },
  { label: "DSA Sheet", href: "/practice/dsa" },
  { label: "Career Goals", href: "/career/goals" },
  { label: "Resume", href: "/career/resume" },
  { label: "Applications", href: "/career/applications" },
  { label: "Verify Certificate", href: "/verify" },
  { label: "Pricing", href: "/pricing" },
  { label: "Dashboard", href: "/dashboard" },
]

/** One shared role-based sidebar menu across Student, Studio, Employer, Admin & Growth CRM. */
export const ROLE_SIDEBAR_NAV: Record<Role, NavGroup[]> = {
  student: [
    {
      title: "Learning",
      items: [
        { href: "/dashboard", label: "Overview", icon: Home },
        { href: "/dashboard/learning", label: "Continue learning", icon: BookOpen },
        { href: "/dashboard/practice", label: "Practice", icon: Code2 },
        { href: "/dashboard/opportunities", label: "Deadlines & opportunities", icon: Compass },
        { href: "/dashboard/certificates", label: "Certificates", icon: Award },
      ],
    },
    {
      title: "Explore & Build",
      items: [
        { href: "/dashboard/courses", label: "Browse courses", icon: Library },
        { href: "/dashboard/paths", label: "Learning paths", icon: Route },
        { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
        { href: "/dashboard/live-classes", label: "Live classes", icon: Video },
        { href: "/dashboard/mentors", label: "1:1 Mentors", icon: UserCheck },
        { href: "/career/applications", label: "Applications", icon: Clock },
        { href: "/dashboard/saved", label: "Saved", icon: Bookmark },
      ],
    },
    {
      title: "Account",
      items: [
        { href: "/dashboard/purchases", label: "Billing & purchases", icon: Receipt },
        { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/profile", label: "Profile & settings", icon: Settings },
        { href: "/dashboard/teach", label: "Teach on ASCI", icon: Presentation },
      ],
    },
  ],
  instructor: [
    {
      title: "Instructor studio",
      items: [
        { href: "/studio", label: "My courses", icon: PenTool },
        { href: "/studio/courses/new", label: "New draft course", icon: PlusCircle },
        { href: "/studio/live", label: "Live classes", icon: Video },
      ],
    },
    {
      title: "Learner view",
      items: [
        { href: "/dashboard/learning", label: "My learning", icon: BookOpen },
        { href: "/dashboard/courses", label: "Browse courses", icon: Library },
        { href: "/dashboard/certificates", label: "Certificates", icon: Award },
      ],
    },
    {
      title: "Account",
      items: [
        { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/profile", label: "Profile & settings", icon: Settings },
      ],
    },
  ],
  employer: [
    {
      title: "Recruitment",
      items: [
        { href: "/employer", label: "Overview", icon: Home },
        { href: "/employer/listings", label: "Listings", icon: Briefcase },
        { href: "/employer/listings/new", label: "Post listing", icon: PlusCircle },
        { href: "/employer/applicants", label: "Applicants", icon: Users },
        { href: "/employer/interviews", label: "Interviews", icon: Calendar },
        { href: "/employer/analytics", label: "Analytics", icon: BarChart3 },
      ],
    },
    {
      title: "Organization",
      items: [
        { href: "/employer/organization", label: "Organization profile", icon: Building2 },
        { href: "/employer/settings", label: "Settings", icon: Settings },
        { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
      ],
    },
  ],
  admin: [
    {
      title: "Operations",
      items: [
        { href: "/admin", label: "Overview", icon: Home },
        { href: "/admin/users", label: "Users", icon: Users },
        { href: "/admin/payments", label: "Payments & UTR queue", icon: IndianRupee },
        { href: "/admin/audit-log", label: "Audit log", icon: Shield },
      ],
    },
    {
      title: "Moderation & content",
      items: [
        { href: "/dashboard/admin/courses", label: "Review courses", icon: BookOpen },
        { href: "/dashboard/admin/instructors", label: "Instructor apps", icon: Presentation },
        { href: "/dashboard/admin/listings", label: "Review listings", icon: CheckSquare },
        { href: "/admin/opportunities", label: "Opportunities", icon: Compass },
        { href: "/dashboard/admin/organizations", label: "Verify orgs", icon: ShieldCheck },
        { href: "/admin/courses", label: "Manage courses", icon: PenTool },
        { href: "/admin/certificates", label: "Certificates", icon: Award },
      ],
    },
    {
      title: "Growth CRM",
      items: [
        { href: "/admin/growth", label: "Overview", icon: Sparkles },
        { href: "/admin/growth/colleges", label: "Colleges", icon: Building2 },
        { href: "/admin/growth/leads", label: "Leads", icon: UserCheck },
        { href: "/admin/growth/ambassadors", label: "Ambassadors", icon: Users },
        { href: "/admin/growth/campaigns", label: "Campaigns", icon: Trophy },
        { href: "/admin/growth/masterclasses", label: "Masterclasses", icon: Video },
        { href: "/admin/growth/rewards", label: "Rewards", icon: Receipt },
        { href: "/admin/growth/tasks", label: "Tasks", icon: FileText },
        { href: "/admin/growth/analytics", label: "Analytics", icon: BarChart3 },
      ],
    },
    {
      title: "System",
      items: [
        { href: "/admin/settings", label: "Settings", icon: Settings },
        { href: "/studio", label: "Course studio", icon: PenTool },
      ],
    },
  ],
}

export const ROLE_BADGE: Record<Role, { label: string; tone: string }> = {
  student: { label: "Student", tone: "bg-[var(--ds-primary-soft)] text-[var(--ds-primary)] border-[var(--ds-border)]" },
  employer: { label: "Employer", tone: "bg-[#F59E0B]/15 text-[#0F172A] border-[#F59E0B]/40" },
  admin: { label: "Admin", tone: "bg-[var(--ds-success-soft)] text-[var(--ds-success)] border-[var(--ds-success)]/30" },
  instructor: { label: "Instructor", tone: "bg-[#6D28D9]/10 text-[#6D28D9] border-[#6D28D9]/25" },
}
