"use client"

import React, { useState, useRef, useEffect } from "react"
import {
  X,
  Send,
  Bot,
  Lightbulb,
  Sparkles,
  HelpCircle,
  CheckCircle2,
  BookOpen,
  ChevronRight,
  Copy,
  Check,
} from "lucide-react"
import type { CurriculumLesson } from "@/lib/curriculum-data"

interface ChatMessage {
  id: string
  role: "user" | "axel"
  content: string
  timestamp: number
}

interface LessonAxelDrawerProps {
  isOpen: boolean
  onClose: () => void
  lesson: CurriculumLesson
  moduleTitle: string
  courseTitle: string
}

export function LessonAxelDrawer({
  isOpen,
  onClose,
  lesson,
  moduleTitle,
  courseTitle,
}: LessonAxelDrawerProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "socratic" | "chat">("overview")
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "initial",
      role: "axel",
      content: `Hello! I'm your AI tutor for **${lesson.title}** (${courseTitle}). What concept would you like to clarify?`,
      timestamp: Date.now(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll chat
  useEffect(() => {
    if (isOpen && activeTab === "chat") {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages, isOpen, activeTab])

  // Reset conversation when lesson changes
  useEffect(() => {
    setMessages([
      {
        id: `init-${lesson.id}`,
        role: "axel",
        content: `Ready for **${lesson.title}** in *${moduleTitle}*. Ask any question about this lesson or review the concept breakdown below.`,
        timestamp: Date.now(),
      },
    ])
  }, [lesson.id, lesson.title, moduleTitle])

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return

    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substring(7),
      role: "user",
      content: text.trim(),
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsLoading(true)

    try {
      const res = await fetch("/api/axel/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: text,
          context: {
            pathname: `/courses/${courseTitle}/learn`,
            topic: `${courseTitle} — ${moduleTitle} — ${lesson.title}`,
            lessonTitle: lesson.title,
            moduleTitle,
            courseTitle,
          },
          history: messages.slice(-5).map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      if (!res.ok) throw new Error("Axel chat unavailable")
      const data = await res.json()

      const axelMsg: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: "axel",
        content: data.message || "Let's explore that step by step.",
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, axelMsg])
    } catch {
      // Local fallback
      const fallbackMsg: ChatMessage = {
        id: Math.random().toString(36).substring(7),
        role: "axel",
        content: `Regarding **${lesson.title}**: Remember to focus on the core invariant and breakdown how the components interact. Try explaining it in your own words!`,
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, fallbackMsg])
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 1500)
  }

  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="axel-tutor-title"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[640px] h-[85vh] rounded-2xl border border-[#E6E6E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-150"
    >
      {/* Header Bar */}
      <div className="px-4 py-3.5 border-b border-[#E6E6E3] dark:border-[#232D3F] bg-[#FAFAF8] dark:bg-[#0B0E14] flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFF2EB] text-[#F05A00] dark:bg-[#F05A00]/10 dark:text-[#FF9B6A]">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h2 id="axel-tutor-title" className="text-xs font-bold text-[#171717] dark:text-white truncate">
              Axel Learning Tutor
            </h2>
            <p className="text-[10px] text-[#667085] dark:text-[#A7B0BF] truncate">
              {lesson.title}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close Axel Learning Tutor"
          className="p-1.5 rounded-lg text-[#667085] hover:text-[#171717] dark:hover:text-white hover:bg-[#E6E6E3]/50 dark:hover:bg-[#232D3F] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="px-3 py-2 border-b border-[#E6E6E3] dark:border-[#232D3F] bg-[#FAFAF8]/50 dark:bg-[#0B0E14]/50 flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={() => setActiveTab("overview")}
          className={`flex-1 py-1 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "overview"
              ? "bg-[#F05A00] text-white shadow-xs"
              : "text-[#667085] dark:text-[#A7B0BF] hover:text-[#171717] dark:hover:text-white"
          }`}
        >
          Breakdown
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("socratic")}
          className={`flex-1 py-1 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "socratic"
              ? "bg-[#F05A00] text-white shadow-xs"
              : "text-[#667085] dark:text-[#A7B0BF] hover:text-[#171717] dark:hover:text-white"
          }`}
        >
          Self-Check
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("chat")}
          className={`flex-1 py-1 px-2.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
            activeTab === "chat"
              ? "bg-[#F05A00] text-white shadow-xs"
              : "text-[#667085] dark:text-[#A7B0BF] hover:text-[#171717] dark:hover:text-white"
          }`}
        >
          Ask Axel
        </button>
      </div>

      {/* Body: Overview Tab */}
      {activeTab === "overview" && (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] bg-[#FAFAF8] dark:bg-[#0B0E14] p-4 space-y-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#F05A00]">
              Core Concept
            </span>
            <h3 className="text-sm font-bold text-[#171717] dark:text-white">
              {lesson.title}
            </h3>
            <p className="text-xs text-[#667085] dark:text-[#A7B0BF] leading-relaxed">
              {lesson.description || "Master the fundamental mechanisms and patterns covered in this lesson unit."}
            </p>
          </div>

          <div className="rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] p-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-4 w-4 text-[#F05A00]" />
              <span className="text-xs font-bold text-[#171717] dark:text-white">
                Key Learning Goal
              </span>
            </div>
            <p className="text-xs text-[#667085] dark:text-[#A7B0BF] leading-relaxed">
              Understand how to structure your implementation cleanly, reason about edge conditions, and verify code behavior before continuing.
            </p>
          </div>

          <div className="space-y-1.5 pt-1">
            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#667085] dark:text-[#A7B0BF]">
              Suggested Next Actions
            </span>
            <button
              type="button"
              onClick={() => {
                setActiveTab("chat")
                sendMessage("Explain the core concept in plain English with an example.")
              }}
              className="w-full text-left p-2.5 rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] hover:border-[#F05A00]/40 bg-[#FAFAF8] dark:bg-[#0B0E14] text-xs font-medium text-[#171717] dark:text-white flex items-center justify-between group transition-colors cursor-pointer"
            >
              <span>Explain in plain English</span>
              <ChevronRight className="h-3.5 w-3.5 text-[#667085] group-hover:text-[#F05A00] transition-colors" />
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab("socratic")
              }}
              className="w-full text-left p-2.5 rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] hover:border-[#F05A00]/40 bg-[#FAFAF8] dark:bg-[#0B0E14] text-xs font-medium text-[#171717] dark:text-white flex items-center justify-between group transition-colors cursor-pointer"
            >
              <span>Run self-check questions</span>
              <ChevronRight className="h-3.5 w-3.5 text-[#667085] group-hover:text-[#F05A00] transition-colors" />
            </button>
          </div>
        </div>
      )}

      {/* Body: Socratic Tab */}
      {activeTab === "socratic" && (
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <div className="text-xs text-[#667085] dark:text-[#A7B0BF] leading-relaxed mb-1">
            Review these questions to test your mental model without looking at the solution:
          </div>

          <div className="rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] bg-[#FAFAF8] dark:bg-[#0B0E14] p-3.5 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-[#F05A00] uppercase tracking-wider">
              1. Prerequisite Guarantee
            </span>
            <p className="text-xs font-semibold text-[#171717] dark:text-white">
              What must be true before this step executes?
            </p>
            <p className="text-xs text-[#667085] dark:text-[#A7B0BF]">
              Identify base conditions or variable initializations required to prevent out-of-bounds or null errors.
            </p>
          </div>

          <div className="rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] bg-[#FAFAF8] dark:bg-[#0B0E14] p-3.5 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-[#F05A00] uppercase tracking-wider">
              2. Loop / State Invariant
            </span>
            <p className="text-xs font-semibold text-[#171717] dark:text-white">
              What property stays consistent through each iteration?
            </p>
            <p className="text-xs text-[#667085] dark:text-[#A7B0BF]">
              Ensure that your accumulator or pointers always leave the data structure in a valid state.
            </p>
          </div>

          <div className="rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] bg-[#FAFAF8] dark:bg-[#0B0E14] p-3.5 space-y-1.5">
            <span className="text-[10px] font-mono font-bold text-[#F05A00] uppercase tracking-wider">
              3. Verification
            </span>
            <p className="text-xs font-semibold text-[#171717] dark:text-white">
              Can you trace a tiny test case on paper?
            </p>
            <p className="text-xs text-[#667085] dark:text-[#A7B0BF]">
              Pick an input of size 2 or 3 and walk through line by line to verify the final output.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveTab("chat")
              sendMessage("Test me on this lesson! Give me a quick multiple-choice or short question.")
            }}
            className="w-full mt-2 py-2 px-3 rounded-xl bg-[#F05A00] text-white text-xs font-semibold hover:bg-[#D94F00] transition-colors cursor-pointer text-center"
          >
            Ask Axel to Quiz Me
          </button>
        </div>
      )}

      {/* Body: Chat Tab */}
      {activeTab === "chat" && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col gap-1 max-w-[90%] ${
                  msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                }`}
              >
                <span className="text-[10px] font-mono text-[#667085] dark:text-[#A7B0BF] px-1">
                  {msg.role === "axel" ? "Axel Tutor" : "You"}
                </span>
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed shadow-xs relative group ${
                    msg.role === "user"
                      ? "bg-[#F05A00] text-white rounded-tr-xs"
                      : "bg-[#FAFAF8] dark:bg-[#0B0E14] border border-[#E6E6E3] dark:border-[#232D3F] text-[#171717] dark:text-white rounded-tl-xs whitespace-pre-wrap"
                  }`}
                >
                  {msg.content}
                  {msg.role === "axel" && (
                    <button
                      type="button"
                      onClick={() => handleCopy(msg.content, msg.id)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-[#E6E6E3]/50 dark:hover:bg-[#232D3F] text-[#667085] transition-opacity cursor-pointer"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? (
                        <Check className="h-3 w-3 text-[#F05A00]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-xs text-[#667085] dark:text-[#A7B0BF] mr-auto p-2.5 rounded-xl bg-[#FAFAF8] dark:bg-[#0B0E14] border border-[#E6E6E3] dark:border-[#232D3F]">
                <Bot className="h-3.5 w-3.5 text-[#F05A00] animate-pulse" />
                <span>Axel is reflecting...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="p-3 border-t border-[#E6E6E3] dark:border-[#232D3F] bg-[#FAFAF8] dark:bg-[#0B0E14] flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about this lesson..."
              className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-[#E6E6E3] dark:border-[#232D3F] bg-white dark:bg-[#111722] text-[#171717] dark:text-white placeholder:text-[#667085] dark:placeholder:text-[#A7B0BF] focus:outline-none focus:border-[#F05A00]"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2 rounded-xl bg-[#F05A00] text-white hover:bg-[#D94F00] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer shrink-0 shadow-xs"
              title="Send question"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </>
      )}
    </div>
  )
}
