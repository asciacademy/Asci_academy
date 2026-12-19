"use client"

import {
  BookOpen,
  Compass,
  GraduationCap,
  Award,
  Code2,
  Target,
  Cpu,
  FolderGit2,
  Sparkles,
  Trophy,
  Briefcase,
  Building,
  FileText,
  Users,
  Zap,
} from "lucide-react"
import UnifiedNavbar from "@/components/navigation/UnifiedNavbar"

/**
 * Canonical Primary Navigation Pillars (used for test specs and ecosystem alignment)
 */
export const PRIMARY_NAV = [
  { label: "Learn", href: "/learn", match: ["/learn", "/courses", "/paths"] },
  { label: "Practice", href: "/dsa", match: ["/dsa", "/practice"] },
  { label: "Compete", href: "/discover?tab=competitions", match: ["/discover", "/competitions"] },
  { label: "Career", href: "/career", match: ["/career", "/jobs", "/internships", "/applications", "/resume"] },
]

/**
 * Full Student Portal Ecosystem Navigation Destinations
 */
export const STUDENT_PORTAL_NAV = [
  { label: "Home", href: "/", match: ["/"] },
  { label: "Learn", href: "/learn", match: ["/learn", "/courses"] },
  { label: "Discover", href: "/discover", match: ["/discover"] },
  { label: "Career", href: "/career", match: ["/career", "/jobs"] },
  { label: "Applications", href: "/applications", match: ["/applications"] },
  { label: "Community", href: "/community", match: ["/community"] },
]

/**
 * High-Priority Visible Desktop & Mobile Nav Links
 */
export const CORE_NAV_LINKS = [
  { label: "Curriculum", href: "/courses", match: ["/courses", "/learn", "/paths"] },
  { label: "Practice", href: "/dsa", match: ["/dsa", "/practice"] },
  { label: "Projects", href: "/projects", match: ["/projects", "/build"] },
  { label: "Career", href: "/career", match: ["/career", "/jobs", "/internships", "/applications", "/resume"] },
  { label: "Community", href: "/community", match: ["/community", "/competitions", "/discover"] },
]

/**
 * 5 Canonical Mega Menu Pillars (ASCI Design System & Architecture Specification)
 */
export const EXPLORE_MEGA_MENU = [
  {
    category: "LEARN",
    subtitle: "Curricula & tracks",
    dotColor: "bg-[#0D6EFD]",
    icon: BookOpen,
    items: [
      {
        label: "Courses",
        href: "/courses",
        description: "12 engineering tracks: Systems, AI & Web",
        icon: BookOpen,
        iconColor: "text-[#0D6EFD]",
        badge: "12 Tracks",
      },
      {
        label: "Learning Paths",
        href: "/paths",
        description: "Guided zero-to-production curricula",
        icon: Compass,
        iconColor: "text-[#0D6EFD]",
      },
      {
        label: "Tutorials",
        href: "/tutorials",
        description: "Language syntax & step-by-step guides",
        icon: GraduationCap,
        iconColor: "text-[#0D6EFD]",
      },
      {
        label: "Live Classes",
        href: "/live-classes",
        description: "Interactive mentor cohort sessions",
        icon: Sparkles,
        iconColor: "text-[#0D6EFD]",
        badge: "Cohorts",
      },
      {
        label: "Certificates",
        href: "/certificates",
        description: "Verifiable credentials of skill competence",
        icon: Award,
        iconColor: "text-[#0D6EFD]",
      },
      {
        label: "Skills",
        href: "/courses",
        description: "Targeted skill mastery modules",
        icon: Zap,
        iconColor: "text-[#0D6EFD]",
      },
    ],
  },
  {
    category: "PRACTICE",
    subtitle: "Code sandboxes & DSA",
    dotColor: "bg-[#0D6EFD]",
    icon: Code2,
    items: [
      {
        label: "DSA",
        href: "/dsa",
        description: "474 problems · Striver A2Z sheet",
        icon: Code2,
        iconColor: "text-[#0D6EFD]",
        badge: "474 Qs",
      },
      {
        label: "Challenges",
        href: "/practice",
        description: "Algorithmic speed challenges & editor",
        icon: Target,
        iconColor: "text-[#0D6EFD]",
      },
      {
        label: "Assessments",
        href: "/practice",
        description: "Diagnostic skill clearances",
        icon: Target,
        iconColor: "text-[#0D6EFD]",
      },
      {
        label: "RAM Inspector",
        href: "/dsa/ram-inspector",
        description: "Live memory byte visualizer",
        icon: Cpu,
        iconColor: "text-[#0D6EFD]",
        badge: "Live",
      },
    ],
  },
  {
    category: "BUILD",
    subtitle: "Production systems",
    dotColor: "bg-[#10B981]",
    icon: FolderGit2,
    items: [
      {
        label: "Projects",
        href: "/projects",
        description: "Production engineering systems & apps",
        icon: FolderGit2,
        iconColor: "text-[#10B981]",
      },
      {
        label: "Simulators",
        href: "/sandbox/call-stack",
        description: "Interactive system design architecture",
        icon: Cpu,
        iconColor: "text-[#10B981]",
        badge: "Interactive",
      },
      {
        label: "Capstones",
        href: "/projects",
        description: "Portfolio-ready enterprise engines",
        icon: Sparkles,
        iconColor: "text-[#10B981]",
      },
    ],
  },
  {
    category: "COMPETE",
    subtitle: "Contests & hackathons",
    dotColor: "bg-[#F59E0B]",
    icon: Trophy,
    items: [
      {
        label: "Hackathons",
        href: "/compete?kind=hackathon",
        description: "Prize pools & squad collaboration",
        icon: Trophy,
        iconColor: "text-[#F59E0B]",
        badge: "Prizes",
      },
      {
        label: "Competitions",
        href: "/compete",
        description: "Timed algorithmic contests & rankings",
        icon: Award,
        iconColor: "text-[#F59E0B]",
      },
      {
        label: "Quizzes",
        href: "/practice",
        description: "Rapid conceptual checks",
        icon: Sparkles,
        iconColor: "text-[#F59E0B]",
      },
    ],
  },
  {
    category: "CAREER",
    subtitle: "Hiring & ATS resume",
    dotColor: "bg-[#8B5CF6]",
    icon: Briefcase,
    items: [
      {
        label: "Jobs",
        href: "/jobs",
        description: "Roles matched directly to your skills",
        icon: Briefcase,
        iconColor: "text-[#8B5CF6]",
      },
      {
        label: "Internships",
        href: "/internships",
        description: "Summer & winter early-career openings",
        icon: Building,
        iconColor: "text-[#8B5CF6]",
      },
      {
        label: "Hiring Challenges",
        href: "/competitions",
        description: "Company fast-track contests",
        icon: Target,
        iconColor: "text-[#8B5CF6]",
        badge: "Hiring",
      },
      {
        label: "Mentorship",
        href: "/career",
        description: "1-on-1 industry guidance",
        icon: Users,
        iconColor: "text-[#8B5CF6]",
      },
      {
        label: "Resume & ATS",
        href: "/resume",
        description: "Real-time technical resume scoring",
        icon: FileText,
        iconColor: "text-[#8B5CF6]",
        badge: "ATS AI",
      },
      {
        label: "Applications",
        href: "/applications",
        description: "Track recruitment pipeline",
        icon: Briefcase,
        iconColor: "text-[#8B5CF6]",
      },
    ],
  },
]

/**
 * Top-Level Primary Navigation Pillars
 */
export const MASTER_NAV_ITEMS = [
  {
    label: "Home",
    href: "/",
    routes: ["/"],
  },
  {
    label: "Learn",
    href: "/courses",
    routes: ["/courses", "/tutorials", "/learn", "/paths"],
  },
  {
    label: "Practice",
    href: "/practice",
    routes: ["/practice", "/dsa", "/sandbox"],
  },
  {
    label: "Projects",
    href: "/projects",
    routes: ["/projects", "/build"],
  },
  {
    label: "Career",
    href: "/career",
    routes: ["/career", "/jobs", "/internships", "/resume", "/applications"],
  },
] as const

export function Navbar({
  signedIn,
  skipTarget,
}: {
  signedIn?: boolean
  skipTarget?: string
} = {}) {
  return <UnifiedNavbar signedIn={signedIn} skipTarget={skipTarget} />
}
