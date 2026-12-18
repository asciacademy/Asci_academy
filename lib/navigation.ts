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

/** Role-based sidebar navigation shared by dashboard and role shells. */
export const ROLE_SIDEBAR_NAV: Record<Role, NavGroup[]> = {
  student: [
    {
      title: "Learn & Build",
      items: [
        { href: "/dashboard", label: "Home", icon: Home },
        { href: "/dashboard/learning", label: "My learning", icon: BookOpen },
        { href: "/dashboard/courses", label: "Browse courses", icon: Library },
        { href: "/dashboard/paths", label: "Learning paths", icon: Route },
        { href: "/dashboard/practice", label: "Practice", icon: Code2 },
        { href: "/dashboard/projects", label: "Build projects", icon: FolderKanban },
        { href: "/dashboard/axel", label: "Axel companion", icon: Sparkles },
        { href: "/dashboard/certificates", label: "Certificates", icon: Award },
        { href: "/dashboard/live-classes", label: "Live classes", icon: Video },
        { href: "/dashboard/mentors", label: "1:1 Mentors", icon: UserCheck },
      ],
    },
    {
      title: "Compete & Careers",
      items: [
        { href: "/dashboard/opportunities", label: "Opportunities", icon: Compass },
        { href: "/dashboard/compete", label: "Competitions", icon: Trophy },
        { href: "/dashboard/career", label: "Jobs & Internships", icon: Briefcase },
        { href: "/career/applications", label: "Applications", icon: Clock },
        { href: "/dashboard/saved", label: "Saved", icon: Bookmark },
      ],
    },
    {
      title: "Account",
      items: [
        { href: "/dashboard/community", label: "Community", icon: Users },
        { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/profile", label: "Profile", icon: User },
        { href: "/dashboard/purchases", label: "Purchases", icon: Receipt },
        { href: "/dashboard/teach", label: "Teach on ASCI", icon: Presentation },
      ],
    },
  ],
  instructor: [
    {
      title: "Studio",
      items: [
        { href: "/dashboard/studio", label: "My courses", icon: PenTool },
        { href: "/dashboard/studio/courses/new", label: "New course", icon: PlusCircle },
        { href: "/dashboard/studio/live", label: "My live classes", icon: Video },
      ],
    },
    {
      title: "Learn",
      items: [
        { href: "/dashboard/learning", label: "My learning", icon: BookOpen },
        { href: "/dashboard/courses", label: "Browse courses", icon: Library },
        { href: "/dashboard/certificates", label: "Certificates", icon: Award },
        { href: "/dashboard/live-classes", label: "Live classes", icon: Video },
      ],
    },
    {
      title: "Account",
      items: [
        { href: "/dashboard/notifications", label: "Notifications", icon: Bell },
        { href: "/dashboard/community", label: "Community", icon: Users },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ],
    },
  ],
  employer: [
    {
      items: [
        { href: "/dashboard", label: "Overview", icon: Home },
        { href: "/dashboard/employer/applicants", label: "Applicants", icon: Users },
        { href: "/dashboard/employer/interviews", label: "Interviews", icon: Calendar },
        { href: "/dashboard/employer/analytics", label: "Analytics", icon: BarChart3 },
      ],
    },
    {
      title: "Recruitment",
      items: [
        { href: "/dashboard/employer/listings", label: "All Listings", icon: Briefcase },
        { href: "/dashboard/employer/listings/new", label: "Post New Listing", icon: PlusCircle },
      ],
    },
    {
      title: "Organization",
      items: [
        { href: "/dashboard/employer/organization", label: "Company Profile", icon: Building2 },
        { href: "/dashboard/profile", label: "Recruiter Profile", icon: User },
      ],
    },
  ],
  admin: [
    {
      items: [
        { href: "/dashboard", label: "Overview", icon: Home },
        { href: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
      ],
    },
    {
      title: "Moderation Queue",
      items: [
        { href: "/dashboard/admin/courses", label: "Review Courses", icon: BookOpen },
        { href: "/dashboard/admin/instructors", label: "Instructor Applications", icon: Presentation },
        { href: "/dashboard/admin/listings", label: "Review Listings", icon: CheckSquare },
        { href: "/dashboard/admin/organizations", label: "Verify Orgs", icon: ShieldCheck },
        { href: "/dashboard/admin/applications", label: "Application Oversight", icon: FileText },
      ],
    },
    {
      title: "Management & System",
      items: [
        { href: "/admin/growth", label: "Growth CRM", icon: Sparkles },
        { href: "/dashboard/admin/users", label: "User Directory", icon: Users },
        { href: "/dashboard/admin/roles", label: "Roles & Access", icon: Shield },
        { href: "/dashboard/studio", label: "Course Studio", icon: PenTool },
        { href: "/dashboard/admin/paths", label: "Learning Paths", icon: Route },
        { href: "/dashboard/admin/pricing", label: "Course Pricing", icon: IndianRupee },
        { href: "/dashboard/admin/classes", label: "Live Classes", icon: Video },
        { href: "/dashboard/admin/mentors", label: "Mentors & Slots", icon: UserCheck },
        { href: "/dashboard/admin/settings", label: "Platform Settings", icon: Settings },
      ],
    },
    {
      title: "Student View",
      items: [
        { href: "/dashboard/courses", label: "Course catalog", icon: Library },
        { href: "/dashboard/opportunities", label: "Opportunities", icon: Compass },
      ],
    },
  ],
}

export const ROLE_BADGE: Record<Role, { label: string; tone: string }> = {
  student: { label: "Student", tone: "bg-[#E9F4FF] text-[#0D6EFD] border-[#BFDCF9]" },
  employer: { label: "Recruiter", tone: "bg-[#FFF8DE] text-[#854D0E] border-[#FFE589]" },
  admin: { label: "Administrator", tone: "bg-[#DEF7EB] text-[#03743D] border-[#049A51]/25" },
  instructor: { label: "Instructor", tone: "bg-[#EBE7FD] text-[#3C2996] border-[#D8D1FB]" },
}
