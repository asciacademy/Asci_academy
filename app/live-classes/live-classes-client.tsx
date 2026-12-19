"use client"

import React, { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { format, formatDistanceToNow, isPast } from "date-fns"
import {
  Video, Calendar, Clock, User, Users, Play,
  Sparkles, ExternalLink, Radio, CheckCircle2,
  ChevronRight, CalendarPlus, ShieldCheck, Filter,
  Share2, ArrowRight, Bookmark, Search, Copy, Check
} from "lucide-react"
import { LiveClass, LiveClassStatus } from "@/lib/live-classes-types"
import { TOPIC_PRESETS } from "@/lib/live-classes-data"
import { ZoomMeetingModal } from "@/components/live-classes/zoom-meeting-modal"
import { registerForLiveClass } from "@/app/actions/live-classes"

interface LiveClassesClientProps {
  initialClasses: LiveClass[]
}

export function LiveClassesClient({ initialClasses }: LiveClassesClientProps) {
  const [classes, setClasses] = useState<LiveClass[]>(initialClasses)
  const [activeTab, setActiveTab] = useState<"all" | "live" | "upcoming" | "completed">("all")
  const [selectedTopic, setSelectedTopic] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedClassForZoom, setSelectedClassForZoom] = useState<LiveClass | null>(null)
  const [registeredIds, setRegisteredIds] = useState<Set<string>>(new Set())
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const showToast = (msg: string) => {
    setToastMessage(msg)
    setTimeout(() => setToastMessage(null), 3000)
  }

  // Spotlights: currently live or nearest upcoming session
  const liveClass = useMemo(() => {
    return classes.find(c => c.status === "live") || null
  }, [classes])

  const upcomingClasses = useMemo(() => {
    return classes.filter(c => c.status === "upcoming")
  }, [classes])

  const nextUpcoming = useMemo(() => {
    return upcomingClasses[0] || null
  }, [upcomingClasses])

  // Filtered List
  const filteredClasses = useMemo(() => {
    return classes.filter(c => {
      // Tab filter
      if (activeTab === "live" && c.status !== "live") return false
      if (activeTab === "upcoming" && c.status !== "upcoming") return false
      if (activeTab === "completed" && c.status !== "completed") return false

      // Topic filter
      if (selectedTopic !== "All" && c.topic !== selectedTopic) return false

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchesTitle = c.title.toLowerCase().includes(q)
        const matchesInstructor = c.instructor_name.toLowerCase().includes(q)
        const matchesDesc = c.description.toLowerCase().includes(q)
        const matchesTopic = c.topic.toLowerCase().includes(q)
        if (!matchesTitle && !matchesInstructor && !matchesDesc && !matchesTopic) return false
      }

      return true
    })
  }, [classes, activeTab, selectedTopic, searchQuery])

  const handleRegister = async (c: LiveClass) => {
    if (registeredIds.has(c.id)) {
      showToast("You are already registered for this session!")
      return
    }

    // Optimistic update
    setRegisteredIds(prev => new Set(prev).add(c.id))
    setClasses(prev => prev.map(item => item.id === c.id ? { ...item, attendees_count: (item.attendees_count || 0) + 1 } : item))
    showToast(`Registered for "${c.title}"! Zoom link is ready.`)

    try {
      await registerForLiveClass(c.id)
    } catch (e) {
      console.warn("Registration server action failed:", e)
    }
  }

  const generateGoogleCalendarUrl = (c: LiveClass) => {
    try {
      const startTime = new Date(c.start_time)
      const endTime = new Date(startTime.getTime() + c.duration_minutes * 60 * 1000)
      const formatTime = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, "")
      
      const title = encodeURIComponent(`ASCI Live: ${c.title}`)
      const details = encodeURIComponent(`${c.description}\n\nZoom Meeting URL: ${c.zoom_meeting_url}\nMeeting ID: ${c.zoom_meeting_id || "N/A"}\nPasscode: ${c.zoom_passcode || "N/A"}`)
      const location = encodeURIComponent("Zoom Meeting Online")
      const dates = `${formatTime(startTime)}/${formatTime(endTime)}`

      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`
    } catch {
      return "#"
    }
  }

  return (
    <div className="min-h-screen py-10 sm:py-16">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-2xl bg-card border border-primary/40 text-primary font-mono text-xs uppercase tracking-wider shadow-2xl backdrop-blur-xl">
          <CheckCircle2 className="w-4 h-4 text-primary" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/25">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D6EFD] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D6EFD]"></span>
            </span>
            <Radio className="w-3.5 h-3.5 ml-0.5" /> Interactive Zoom Masterclasses
          </div>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl text-[#151515] dark:text-[#EDEDED] tracking-tight leading-tight">
            Live Engineering Masterclasses &amp; Cohort Studios
          </h1>
          <p className="text-sm sm:text-base text-[#666666] dark:text-[#94A3B8] font-sans leading-relaxed">
            Live coding, distributed systems architecture breakdowns, and algorithmic sprints led by staff engineers and industry architects. Join live Zoom rooms with real-time interactive Q&amp;A.
          </p>
        </div>

        {/* Spotlight Banner: Live Right Now or Imminent Session */}
        {(liveClass || nextUpcoming) && (
          <div className="relative rounded-[18px] overflow-hidden border border-[#E7E7E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] shadow-[0_4px_24px_rgba(0,0,0,0.05)] text-[#151515] dark:text-[#EDEDED] p-6 sm:p-10">
            {/* Ambient Radial Glow */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#0D6EFD]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#F59E0B]/5 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
              {/* Left Info (8 cols) */}
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2.5 flex-wrap">
                  {liveClass ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest font-bold bg-[#0D6EFD]/15 text-[#0D6EFD] border border-[#0D6EFD]/30 shadow-xs">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D6EFD] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D6EFD]"></span>
                      </span>
                      Streaming Live Now
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest font-bold bg-[#0D6EFD]/10 text-[#0D6EFD] border border-[#0D6EFD]/25">
                      <Clock className="w-3.5 h-3.5" /> Next Upcoming Masterclass
                    </span>
                  )}

                  <span className="text-[11px] font-mono text-[#8A8A8A]">
                    {(liveClass || nextUpcoming)?.topic}
                  </span>
                </div>

                <h2 className="font-sans font-bold text-2xl sm:text-3xl lg:text-4xl text-[#151515] dark:text-[#EDEDED] leading-tight">
                  {(liveClass || nextUpcoming)?.title}
                </h2>

                <p className="text-xs sm:text-sm text-[#666666] dark:text-[#94A3B8] font-sans leading-relaxed max-w-2xl">
                  {(liveClass || nextUpcoming)?.description}
                </p>

                {/* Instructor & Meta */}
                <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-[#8A8A8A]">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={(liveClass || nextUpcoming)?.instructor_avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"}
                      alt={(liveClass || nextUpcoming)?.instructor_name}
                      className="w-9 h-9 rounded-full object-cover border border-[#E7E7E3] dark:border-[#232D3F] shrink-0"
                    />
                    <div>
                      <div className="font-medium text-[#151515] dark:text-[#EDEDED] font-sans">{(liveClass || nextUpcoming)?.instructor_name}</div>
                      <div className="text-[10px] font-mono text-[#8A8A8A]">{(liveClass || nextUpcoming)?.instructor_role}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#8A8A8A] border-l border-[#E7E7E3] dark:border-[#232D3F] pl-4 sm:pl-6">
                    <Calendar className="w-3.5 h-3.5 text-[#0D6EFD]" />
                    <span suppressHydrationWarning>{(liveClass || nextUpcoming)?.start_time ? format(new Date((liveClass || nextUpcoming)!.start_time), "EEE, MMM d • h:mm a") : "Schedule TBA"}</span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#8A8A8A]">
                    <Clock className="w-3.5 h-3.5 text-[#0D6EFD]" />
                    <span>{(liveClass || nextUpcoming)?.duration_minutes} Mins</span>
                  </div>
                </div>

                {/* Primary Action Buttons */}
                <div className="pt-3 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => setSelectedClassForZoom(liveClass || nextUpcoming)}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[9px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white text-xs font-mono font-bold uppercase tracking-wider shadow-sm transition-all cursor-pointer group"
                  >
                    <Video className="w-4 h-4 group-hover:scale-110 transition-transform" />
                    <span>{liveClass ? "Join Live Zoom Class" : "View Zoom Credentials"}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <a
                    href={generateGoogleCalendarUrl(liveClass || nextUpcoming!)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 rounded-[9px] bg-[#F7F7F5] dark:bg-[#181818] hover:bg-[#E7E7E3] dark:hover:bg-[#262626] border border-[#E7E7E3] dark:border-[#262626] text-xs font-mono font-medium text-[#151515] dark:text-[#EDEDED] transition-colors cursor-pointer"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-[#0D6EFD]" />
                    <span>Add to Google Calendar</span>
                  </a>
                </div>
              </div>

              {/* Right Media (4 cols) */}
              <div className="lg:col-span-4 relative rounded-[14px] overflow-hidden border border-[#E7E7E3] dark:border-[#232D3F] aspect-video lg:aspect-square bg-[#F7F7F5] dark:bg-[#181818] shadow-md group">
                <img
                  src={(liveClass || nextUpcoming)?.banner_image || "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop"}
                  alt={(liveClass || nextUpcoming)?.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-300">
                    <span className="flex items-center gap-1.5 text-[#38BDF8] font-bold">
                      <Users className="w-3.5 h-3.5" /> {(liveClass || nextUpcoming)?.attendees_count || 140} Enrolled
                    </span>
                    <span className="text-[10px] text-zinc-400 uppercase">
                      Zoom Web & App
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter and Search Bar */}
        <div className="space-y-4 pt-4 border-t border-[#E7E7E3] dark:border-[#232D3F]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            {/* Status Tabs */}
            <div className="flex items-center gap-1.5 bg-[#F7F7F5] dark:bg-[#181818] p-1 rounded-[10px] border border-[#E7E7E3] dark:border-[#262626] overflow-x-auto">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-3.5 py-1.5 rounded-[8px] text-xs font-mono uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === "all" ? "bg-[#151515] dark:bg-white text-white dark:text-[#0B0E14] font-bold shadow-xs" : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
                }`}
              >
                All Sessions ({classes.length})
              </button>
              <button
                onClick={() => setActiveTab("live")}
                className={`px-3.5 py-1.5 rounded-[8px] text-xs font-mono uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                  activeTab === "live" ? "bg-[#0D6EFD] text-white font-bold shadow-xs" : "text-[#666666] dark:text-[#94A3B8] hover:text-[#0D6EFD]"
                }`}
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0D6EFD] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0D6EFD]"></span>
                </span>
                Live Now ({classes.filter(c => c.status === "live").length})
              </button>
              <button
                onClick={() => setActiveTab("upcoming")}
                className={`px-3.5 py-1.5 rounded-[8px] text-xs font-mono uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === "upcoming" ? "bg-[#151515] dark:bg-white text-white dark:text-[#0B0E14] font-bold shadow-xs" : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
                }`}
              >
                Upcoming ({classes.filter(c => c.status === "upcoming").length})
              </button>
              <button
                onClick={() => setActiveTab("completed")}
                className={`px-3.5 py-1.5 rounded-[8px] text-xs font-mono uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                  activeTab === "completed" ? "bg-[#151515] dark:bg-white text-white dark:text-[#0B0E14] font-bold shadow-xs" : "text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
                }`}
              >
                Recordings &amp; Replays ({classes.filter(c => c.status === "completed").length})
              </button>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[#8A8A8A] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search classes or topics..."
                className="w-full bg-white dark:bg-[#111722] border border-[#E7E7E3] dark:border-[#232D3F] rounded-[9px] pl-10 pr-4 py-2 text-xs font-sans text-[#151515] dark:text-[#EDEDED] placeholder:text-[#8A8A8A] focus:outline-hidden focus:border-[#0D6EFD]"
              />
            </div>
          </div>

          {/* Category Topics Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs no-scrollbar">
            <button
              onClick={() => setSelectedTopic("All")}
              className={`px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider border whitespace-nowrap transition-all cursor-pointer ${
                selectedTopic === "All"
                  ? "bg-[#151515] dark:bg-white text-white dark:text-[#0B0E14] font-bold border-[#151515] dark:border-white shadow-xs"
                  : "bg-[#F7F7F5] dark:bg-[#181818] border-[#E7E7E3] dark:border-[#262626] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
              }`}
            >
              All Topics
            </button>
            {TOPIC_PRESETS.map((t, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedTopic(t)}
                className={`px-3 py-1 rounded-full font-mono text-[11px] uppercase tracking-wider border whitespace-nowrap transition-all cursor-pointer ${
                  selectedTopic === t
                    ? "bg-[#151515] dark:bg-white text-white dark:text-[#0B0E14] font-bold border-[#151515] dark:border-white shadow-xs"
                    : "bg-[#F7F7F5] dark:bg-[#181818] border-[#E7E7E3] dark:border-[#262626] text-[#666666] dark:text-[#94A3B8] hover:text-[#151515] dark:hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Classes Cards Grid */}
        {filteredClasses.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-[#E7E7E3] dark:border-[#232D3F] rounded-[18px] bg-[#F7F7F5] dark:bg-[#181818]">
            <Video className="h-10 w-10 text-[#8A8A8A]/40 mx-auto mb-3" />
            <p className="text-[#8A8A8A] text-xs font-mono">No live class sessions match your selected filters.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredClasses.map(c => {
              const isLive = c.status === "live"
              const isCompleted = c.status === "completed"
              const isRegistered = registeredIds.has(c.id)

              return (
                <div
                  key={c.id}
                  className={`flex flex-col rounded-[14px] border bg-white dark:bg-[#111722] overflow-hidden transition-all duration-300 hover:shadow-lg group ${
                    isLive
                      ? "border-[#0D6EFD] ring-1 ring-[#0D6EFD]/30"
                      : "border-[#E7E7E3] dark:border-[#232D3F] hover:border-[#0D6EFD]/50"
                  }`}
                >
                  {/* Poster Image */}
                  <div className="relative h-44 w-full overflow-hidden bg-black/40">
                    <img
                      src={c.banner_image || "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop"}
                      alt={c.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full bg-black/70 border border-white/10 backdrop-blur-md text-[10px] font-mono font-semibold uppercase tracking-wider text-[#38BDF8]">
                        {c.topic}
                      </span>
                      {isLive ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#0D6EFD] text-white font-mono text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-md">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span> Live Now
                        </span>
                      ) : isCompleted ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-black/70 text-zinc-400 font-mono text-[10px] uppercase tracking-wider">
                          Completed
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#2D8CFF]/90 text-white font-mono text-[10px] uppercase font-bold flex items-center gap-1">
                          <Video className="w-3 h-3" /> Zoom
                        </span>
                      )}
                    </div>

                    {/* Date on banner bottom */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-zinc-200">
                      <span className="flex items-center gap-1.5" suppressHydrationWarning>
                        <Calendar className="w-3.5 h-3.5 text-[#0D6EFD]" />
                        {format(new Date(c.start_time), "MMM d, yyyy • h:mm a")}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        {c.duration_minutes} Mins
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <h3 className="font-sans font-bold text-[16px] text-[#151515] dark:text-[#EDEDED] group-hover:text-[#0D6EFD] transition-colors line-clamp-2 leading-snug">
                        {c.title}
                      </h3>
                      <p className="text-xs text-[#666666] dark:text-[#94A3B8] font-sans line-clamp-2 leading-relaxed">
                        {c.description}
                      </p>
                    </div>

                    {/* Instructor Info */}
                    <div className="pt-2 border-t border-[#E7E7E3] dark:border-[#232D3F] flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        {c.instructor_avatar && (
                          <img
                            src={c.instructor_avatar}
                            alt={c.instructor_name}
                            className="w-7 h-7 rounded-full object-cover border border-[#E7E7E3] dark:border-[#232D3F] shrink-0"
                          />
                        )}
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-[#151515] dark:text-[#EDEDED] truncate">{c.instructor_name}</div>
                          <div className="text-[10px] font-mono text-[#8A8A8A] truncate">{c.instructor_role}</div>
                        </div>
                      </div>

                      <div className="text-[10px] font-mono text-[#8A8A8A] shrink-0">
                        {c.attendees_count || 45} attending
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="pt-2 flex items-center gap-2">
                      {isCompleted ? (
                        c.recording_url ? (
                          <a
                            href={c.recording_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-[9px] bg-[#0D6EFD] text-white font-mono text-xs font-semibold uppercase tracking-wider hover:bg-[#0B5ED7] transition-all"
                          >
                            <Play className="w-3.5 h-3.5" /> Watch Replay
                          </a>
                        ) : (
                          <div className="w-full py-2.5 rounded-[9px] bg-[#F7F7F5] dark:bg-[#181818] text-center font-mono text-xs text-[#8A8A8A]">
                            Recording Processing
                          </div>
                        )
                      ) : (
                        <>
                          <button
                            onClick={() => setSelectedClassForZoom(c)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-[9px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-mono text-xs font-bold uppercase tracking-wider shadow-xs transition-all cursor-pointer"
                          >
                            <Video className="w-3.5 h-3.5" />
                            <span>{isLive ? "Join Live" : "Zoom Info"}</span>
                          </button>

                          <button
                            onClick={() => handleRegister(c)}
                            className={`px-3 py-2.5 rounded-[9px] border text-xs font-mono transition-all cursor-pointer ${
                              isRegistered
                                ? "bg-[#0D6EFD]/10 border-[#0D6EFD]/40 text-[#0D6EFD]"
                                : "bg-white dark:bg-[#111722] border-[#E7E7E3] dark:border-[#232D3F] text-[#8A8A8A] hover:text-[#151515] dark:hover:text-[#EDEDED] hover:bg-[#F7F7F5] dark:hover:bg-[#181818]"
                            }`}
                            title={isRegistered ? "Registered" : "Reserve Seat"}
                          >
                            {isRegistered ? <Check className="w-4 h-4 text-[#0D6EFD]" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Zoom Credentials Modal Launcher */}
      <ZoomMeetingModal
        isOpen={Boolean(selectedClassForZoom)}
        onClose={() => setSelectedClassForZoom(null)}
        liveClass={selectedClassForZoom}
      />
    </div>
  )
}
