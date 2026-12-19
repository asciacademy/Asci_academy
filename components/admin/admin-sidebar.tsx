"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { createClient } from "@/utils/supabase/client"
import {
    LayoutDashboard, Users, BookOpen, MessageSquare, Settings,
    Megaphone, ChevronLeft, ChevronRight, LogOut, Shield, ExternalLink,
    Menu, X, Briefcase, CreditCard, Video, Trophy, FolderGit2,
    GraduationCap, Award, BarChart3, FileCode, Sparkles, TrendingUp,
    UserCheck, Building2, UserPlus, Flame, Presentation, Gift, Target,
    Search, CheckSquare, Send
} from "lucide-react"

export const GROWTH_NAV_LINKS = [
    { name: "Growth OS", href: "/admin/growth", icon: TrendingUp, badge: "OS" },
    { name: "Leads", href: "/admin/growth/leads", icon: UserCheck },
    { name: "Colleges", href: "/admin/growth/colleges", icon: Building2 },
    { name: "Ambassadors", href: "/admin/growth/ambassadors", icon: UserPlus },
    { name: "Campaigns", href: "/admin/growth/campaigns", icon: Flame },
    { name: "Masterclasses", href: "/admin/growth/masterclasses", icon: Presentation },
    { name: "Payments & UTR", href: "/admin/payments", icon: CreditCard },
    { name: "Rewards Ledger", href: "/admin/growth/rewards", icon: Gift },
    { name: "Analytics", href: "/admin/growth/analytics", icon: BarChart3 },
    { name: "Tasks & Follow-ups", href: "/admin/growth/tasks", icon: CheckSquare },
    { name: "Communications", href: "/admin/growth/communications", icon: Send },
    { name: "Campus Portal", href: "/campus", icon: ExternalLink, isExternal: true },
]

export const ADMIN_NAV_LINKS = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard, exact: true },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Courses", href: "/admin/courses", icon: BookOpen },
    { name: "Lessons", href: "/admin/lessons", icon: FileCode },
    { name: "Competitions", href: "/admin/competitions", icon: Trophy },
    { name: "Projects", href: "/admin/projects", icon: FolderGit2 },
    { name: "Jobs", href: "/admin/jobs", icon: Briefcase },
    { name: "Internships", href: "/admin/internships", icon: GraduationCap },
    { name: "Certificates", href: "/admin/certificates", icon: Award },
    { name: "Live Classes", href: "/admin/live-classes", icon: Video },
    { name: "Payments", href: "/admin/payments", icon: CreditCard },
    { name: "Announcements", href: "/admin/announcements", icon: Megaphone },
    { name: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { name: "Settings", href: "/admin/settings", icon: Settings },
]

export function AdminSidebar({ userName, userRole }: { userName: string; userRole: string }) {
    const pathname = usePathname()
    const [collapsed, setCollapsed] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)

    const isActive = (href: string, exact?: boolean) => {
        if (exact) return pathname === href
        return pathname.startsWith(href)
    }

    const handleSignOut = async () => {
        const supabase = createClient()
        await supabase.auth.signOut()
        window.location.href = "/"
    }

    const isExpanded = !collapsed || mobileOpen

    return (
        <>
            {/* Mobile Top Bar */}
            <div className="md:hidden fixed top-0 left-0 right-0 h-14 bg-[#141413] border-b border-white/10 z-40 flex items-center px-4 gap-3 text-[#FDFBF7]">
                <button
                    onClick={() => setMobileOpen(true)}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-[#FDFBF7] hover:bg-white/5 transition-colors cursor-pointer"
                    aria-label="Open sidebar"
                >
                    <Menu className="h-5 w-5" />
                </button>
                <Link href="/admin" className="font-sans font-bold text-lg text-[#FDFBF7]">
                    ASCI
                </Link>
                <span className="text-[10px] font-mono uppercase tracking-widest px-1.5 py-0.5 rounded bg-primary/20 text-primary border border-primary/30">
                    Admin
                </span>
                <div className="ml-auto flex items-center gap-1">
                    {ADMIN_NAV_LINKS.slice(0, 4).map(l => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className={`p-2 rounded-lg transition-colors ${
                                isActive(l.href, l.exact)
                                    ? "text-primary bg-white/5"
                                    : "text-zinc-400 hover:text-[#FDFBF7]"
                            }`}
                            title={l.name}
                        >
                            <l.icon className="h-4 w-4" />
                        </Link>
                    ))}
                </div>
            </div>

            {/* Mobile Overlay Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-xs z-50 md:hidden transition-opacity"
                    onClick={() => setMobileOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar (Desktop Sticky + Mobile Slide-out Drawer) */}
            <aside
                className={`fixed top-0 left-0 h-screen flex flex-col bg-[#141413] border-r border-white/10 z-50 transition-all duration-300 ease-in-out w-64 max-w-[85vw] ${
                    collapsed ? "md:w-[68px]" : "md:w-64"
                } ${
                    mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"
                }`}
            >
                {/* Brand Header */}
                <div className="flex items-center justify-between px-4 h-16 border-b border-white/10 flex-shrink-0">
                    <Link
                        href="/"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 min-w-0"
                    >
                        <span className="font-sans font-bold text-xl tracking-tight text-[#FDFBF7]">
                            ASCI
                        </span>
                        {isExpanded && (
                            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                                Admin
                            </span>
                        )}
                    </Link>
                    <div className="flex items-center gap-1">
                        {/* Mobile Close Button */}
                        <button
                            onClick={() => setMobileOpen(false)}
                            className="md:hidden text-zinc-400 hover:text-[#FDFBF7] transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
                            aria-label="Close sidebar"
                        >
                            <X className="h-4 w-4" />
                        </button>
                        {/* Desktop Collapse Button */}
                        <button
                            onClick={() => setCollapsed(v => !v)}
                            className="hidden md:flex text-zinc-400 hover:text-[#FDFBF7] transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
                            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
                        >
                            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                {/* User Identity Pill */}
                {isExpanded && (
                    <div className="mx-3 mt-4 mb-2 p-3 bg-white/5 border border-white/10 rounded-xl">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-lg bg-primary/20 text-primary border border-primary/30 flex items-center justify-center font-mono text-xs font-bold shrink-0">
                                {(userName?.[0] || "A").toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                                <div className="text-xs font-medium text-[#FDFBF7] truncate">{userName}</div>
                                <div className="text-[10px] font-mono text-primary uppercase tracking-wider flex items-center gap-1">
                                    <Shield className="h-2.5 w-2.5" />
                                    {userRole}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation Menu */}
                <div className="flex-1 px-3 py-3 space-y-4 overflow-y-auto custom-scrollbar">
                    {/* Growth OS Section */}
                    <div className="space-y-1">
                        {isExpanded && (
                            <div className="px-3 py-1 flex items-center justify-between">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500/90 font-bold">
                                    Growth OS
                                </span>
                                <span className="text-[9px] font-mono bg-amber-500/15 text-amber-400 border border-amber-500/30 px-1.5 py-0.2 rounded">
                                    CRM
                                </span>
                            </div>
                        )}
                        {GROWTH_NAV_LINKS.map(link => {
                            const active = isActive(link.href, false)
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                                        active
                                            ? "bg-amber-500 text-black font-semibold shadow-xs"
                                            : "text-zinc-400 hover:text-[#FDFBF7] hover:bg-white/5"
                                    }`}
                                    title={collapsed ? link.name : undefined}
                                >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                        <link.icon className={`h-4 w-4 shrink-0 ${active ? "text-black" : "text-amber-500/80"}`} />
                                        {isExpanded && <span className="truncate">{link.name}</span>}
                                    </div>
                                    {isExpanded && link.badge && (
                                        <span className={`text-[9px] font-mono px-1.5 py-0.2 rounded uppercase font-semibold ${
                                            active ? "bg-black/20 text-black" : "bg-white/10 text-amber-400"
                                        }`}>
                                            {link.badge}
                                        </span>
                                    )}
                                </Link>
                            )
                        })}
                    </div>

                    {/* LMS & Operations Section */}
                    <div className="space-y-1 pt-2 border-t border-white/5">
                        {isExpanded && (
                            <div className="px-3 py-1">
                                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 font-bold">
                                    LMS Platform
                                </span>
                            </div>
                        )}
                        {ADMIN_NAV_LINKS.map(link => {
                            const active = isActive(link.href, link.exact)
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                                        active
                                            ? "bg-primary text-primary-foreground font-semibold shadow-xs"
                                            : "text-zinc-400 hover:text-[#FDFBF7] hover:bg-white/5"
                                    }`}
                                    title={collapsed ? link.name : undefined}
                                >
                                    <link.icon className={`h-4 w-4 shrink-0 ${active ? "text-primary-foreground" : "text-zinc-400"}`} />
                                    {isExpanded && <span className="truncate">{link.name}</span>}
                                </Link>
                            )
                        })}
                    </div>
                </div>

                {/* Footer Controls */}
                <div className="p-3 border-t border-white/10 flex flex-col gap-1">
                    <Link
                        href="/"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-[#FDFBF7] hover:bg-white/5 transition-colors"
                        title={collapsed ? "Public Site" : undefined}
                    >
                        <ExternalLink className="h-4 w-4 shrink-0" />
                        {isExpanded && <span>View Public Site</span>}
                    </Link>
                    <button
                        onClick={handleSignOut}
                        className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-red-400 hover:bg-red-500/10 transition-colors w-full text-left cursor-pointer"
                        title={collapsed ? "Sign Out" : undefined}
                    >
                        <LogOut className="h-4 w-4 shrink-0" />
                        {isExpanded && <span>Sign Out</span>}
                    </button>
                </div>
            </aside>
        </>
    )
}
