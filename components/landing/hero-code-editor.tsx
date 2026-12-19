"use client"

import React, { useState } from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroCodeEditor() {
  const [activeTab, setActiveTab] = useState<"arena.c" | "arena.h">("arena.c")

  return (
    <div className="md:col-span-7 bg-obsidian text-pearl flex flex-col justify-between p-4 font-mono text-[11px] leading-relaxed">
      <div>
        {/* Tab Navigation */}
        <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-obsidian-border text-[10px]">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Source code file tabs">
            <button
              role="tab"
              aria-selected={activeTab === "arena.c"}
              aria-controls="panel-arena-c"
              id="tab-arena-c"
              onClick={() => setActiveTab("arena.c")}
              className={cn(
                "px-3 py-1.5 sm:py-0.5 rounded-[4px] transition-colors min-h-[44px] sm:min-h-[32px] flex items-center cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire",
                activeTab === "arena.c"
                  ? "bg-obsidian-surface text-pearl font-semibold border border-obsidian-border"
                  : "text-[#64748B] hover:text-pearl active:bg-obsidian-surface/60"
              )}
            >
              arena.c
            </button>
            <button
              role="tab"
              aria-selected={activeTab === "arena.h"}
              aria-controls="panel-arena-h"
              id="tab-arena-h"
              onClick={() => setActiveTab("arena.h")}
              className={cn(
                "px-3 py-1.5 sm:py-0.5 rounded-[4px] transition-colors min-h-[44px] sm:min-h-[32px] flex items-center cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-action-sapphire",
                activeTab === "arena.h"
                  ? "bg-obsidian-surface text-pearl font-semibold border border-obsidian-border"
                  : "text-[#64748B] hover:text-pearl active:bg-obsidian-surface/60"
              )}
            >
              arena.h
            </button>
          </div>
          <span className="text-action-sapphire font-semibold">C99 / Clang 18</span>
        </div>

        {/* Syntax Highlighted Code Canvas */}
        <pre
          id={activeTab === "arena.c" ? "panel-arena-c" : "panel-arena-h"}
          role="tabpanel"
          aria-labelledby={activeTab === "arena.c" ? "tab-arena-c" : "tab-arena-h"}
          tabIndex={0}
          className="overflow-x-auto text-[11px] text-[#CBD5E1] font-mono leading-[1.6] py-1 [font-feature-settings:'tnum'_1] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-action-sapphire/50 rounded-[4px]"
        >
          {activeTab === "arena.c" ? (
            <code>
              <span className="text-[#64748B]">{"//"} Pre-allocate aligned memory block</span>
              {"\n"}
              <span className="text-action-sapphire font-semibold">void</span> *
              <span className="text-pearl font-bold">arena_alloc</span>(Arena *a,{" "}
              <span className="text-action-sapphire">size_t</span> size) {"{\n"}
              {"  "}<span className="text-action-sapphire">uintptr_t</span> cur = (<span className="text-action-sapphire">uintptr_t</span>)a-&gt;buf + a-&gt;offset;
              {"\n"}
              {"  "}<span className="text-action-sapphire">uintptr_t</span> aligned = (cur + 7) &amp; ~7; <span className="text-[#64748B]">{"//"} 8-byte</span>
              {"\n"}
              {"  "}<span className="text-action-sapphire">size_t</span> total = (aligned - (<span className="text-action-sapphire">uintptr_t</span>)a-&gt;buf) + size;
              {"\n"}
              {"  "}<span className="text-action-sapphire font-semibold">if</span> (total &gt; a-&gt;capacity) <span className="text-action-sapphire font-semibold">return</span> NULL;
              {"\n"}
              {"  "}a-&gt;offset = total;
              {"\n"}
              {"  "}<span className="text-action-sapphire font-semibold">return</span> (<span className="text-action-sapphire">void</span> *)aligned;
              {"\n"}
              {"}"}
            </code>
          ) : (
            <code>
              <span className="text-[#64748B]">{"//"} Arena allocator definition</span>
              {"\n"}
              <span className="text-action-sapphire font-semibold">typedef struct</span> Arena {"{\n"}
              {"  "}<span className="text-action-sapphire">uint8_t</span> *buf;
              {"\n"}
              {"  "}<span className="text-action-sapphire">size_t</span>   capacity;
              {"\n"}
              {"  "}<span className="text-action-sapphire">size_t</span>   offset;
              {"\n"}
              {"}"} Arena;
              {"\n\n"}
              <span className="text-action-sapphire font-semibold">void</span>  <span className="text-pearl font-bold">arena_init</span>(Arena *a, <span className="text-action-sapphire">void</span> *mem, <span className="text-action-sapphire">size_t</span> cap);
              {"\n"}
              <span className="text-action-sapphire font-semibold">void</span> *<span className="text-pearl font-bold">arena_alloc</span>(Arena *a, <span className="text-action-sapphire">size_t</span> size);
              {"\n"}
              <span className="text-action-sapphire font-semibold">void</span>  <span className="text-pearl font-bold">arena_reset</span>(Arena *a);
            </code>
          )}
        </pre>
      </div>

      {/* Exercise & Deterministic Assertion Results */}
      <div className="mt-4 pt-2.5 border-t border-obsidian-border bg-obsidian-surface/60 rounded-[8px] p-2.5">
        <div className="flex items-center justify-between text-[10px] font-mono text-[#94A3B8] mb-1.5">
          <span className="uppercase tracking-[0.04em] font-semibold">
            EXERCISE ASSERTIONS
          </span>
          <span className="text-[#94A3B8] [font-feature-settings:'tnum'_1]">
            12ms • 2.1 MB
          </span>
        </div>

        <div className="space-y-1 text-[11px] font-mono">
          <div className="flex items-center justify-between text-pearl">
            <span className="flex items-center gap-1.5">
              <Check size={12} className="text-action-sapphire stroke-[3]" />
              <span>8-byte memory boundary verified</span>
            </span>
            <span className="text-action-sapphire font-semibold">PASS</span>
          </div>
          <div className="flex items-center justify-between text-pearl">
            <span className="flex items-center gap-1.5">
              <Check size={12} className="text-action-sapphire stroke-[3]" />
              <span>Capacity boundary overflow handled</span>
            </span>
            <span className="text-action-sapphire font-semibold">PASS</span>
          </div>
        </div>
      </div>
    </div>
  )
}
