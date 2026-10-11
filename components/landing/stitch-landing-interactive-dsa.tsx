"use client"

import React, { useState } from "react"
import Link from "next/link"

const CODE_SNIPPETS = {
  python: `def sortList(head: Optional[ListNode]) -> Optional[ListNode]:
    if not head or not head.next:
        return head
    # Iterative Bottom-Up Merge Sort guaranteeing O(1) auxiliary space
    length = get_length(head)
    dummy = ListNode(0, head)
    step = 1
    while step < length:
        curr = dummy.next
        tail = dummy
        while curr:
            left = curr
            right = split(left, step)
            curr = split(right, step)
            merged_head, merged_tail = merge(left, right)
            tail.next = merged_head
            tail = merged_tail
        step <<= 1
    return dummy.next`,
  java: `public ListNode sortList(ListNode head) {
    if (head == null || head.next == null) return head;
    int length = getLength(head);
    ListNode dummy = new ListNode(0, head);
    for (int step = 1; step < length; step <<= 1) {
        ListNode curr = dummy.next;
        ListNode tail = dummy;
        while (curr != null) {
            ListNode left = curr;
            ListNode right = split(left, step);
            curr = split(right, step);
            ListNode[] merged = merge(left, right);
            tail.next = merged[0];
            tail = merged[1];
        }
    }
    return dummy.next;
}`
}

export function StitchLandingInteractiveDSA() {
  const [lang, setLang] = useState<"python" | "java">("python")
  const [isRunning, setIsRunning] = useState(false)
  const [hasRun, setHasRun] = useState(false)

  const handleRun = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      setHasRun(true)
    }, 1000)
  }

  return (
    <section className="py-20 sm:py-28 bg-surface dark:bg-background overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-fixed text-primary text-xs font-bold font-mono">
              <span className="material-symbols-outlined text-[16px]">terminal</span>
              <span>LIVE COMPILER WORKBENCH</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-on-surface tracking-tight">
              Test Real Code Right on This Page.
            </h2>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              Every ASCI problem includes rigorous testcases, Big-O profilers, and memory leak analysis to guarantee production-ready algorithmic solutions.
            </p>
          </div>

          <Link
            href="/dsa"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-container text-white text-xs font-bold shadow-xs transition-all self-start md:self-auto cursor-pointer"
          >
            <span>Launch Full DSA Arena</span>
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>

        {/* Dual Sandbox View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Code Editor (7 cols) */}
          <div className="lg:col-span-7 bg-surface-container-lowest dark:bg-card rounded-3xl p-6 sm:p-7 shadow-xs border border-outline-variant/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-on-surface">Problem: In-Place Sort List</span>
                  <span className="px-2 py-0.5 rounded-full bg-secondary-container text-on-secondary-container text-[10px] font-bold">
                    Medium • O(1) Space
                  </span>
                </div>

                <div className="flex items-center gap-1 bg-surface-container-low dark:bg-muted p-0.5 rounded-full text-xs">
                  <button
                    type="button"
                    onClick={() => setLang("python")}
                    className={`px-3 py-1 rounded-full font-bold uppercase transition-all ${
                      lang === "python"
                        ? "bg-surface-container-lowest dark:bg-card text-on-surface shadow-2xs"
                        : "text-on-surface-variant"
                    }`}
                  >
                    Python
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("java")}
                    className={`px-3 py-1 rounded-full font-bold uppercase transition-all ${
                      lang === "java"
                        ? "bg-surface-container-lowest dark:bg-card text-on-surface shadow-2xs"
                        : "text-on-surface-variant"
                    }`}
                  >
                    Java
                  </button>
                </div>
              </div>

              <div className="relative font-mono text-xs p-4 rounded-2xl bg-surface-container-low dark:bg-muted/60 text-on-surface overflow-x-auto min-h-[260px] leading-relaxed">
                <pre>
                  <code>{CODE_SNIPPETS[lang]}</code>
                </pre>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-outline-variant/20 flex items-center justify-between flex-wrap gap-2">
              <span className="font-mono text-xs text-on-surface-variant">
                Constraints: N &lt;= 50,000 • Auxiliary space must be strictly O(1)
              </span>

              <button
                type="button"
                onClick={handleRun}
                disabled={isRunning}
                className="px-5 py-2 rounded-full bg-primary-container hover:bg-primary text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <span className={`material-symbols-outlined text-[16px] ${isRunning ? "animate-spin" : ""}`}>
                  {isRunning ? "progress_activity" : "play_arrow"}
                </span>
                <span>{isRunning ? "Running Compiler..." : "Run Testcases"}</span>
              </button>
            </div>
          </div>

          {/* Right: Telemetry & Memory Inspector (5 cols) */}
          <div className="lg:col-span-5 bg-surface-container-lowest dark:bg-card rounded-3xl p-6 sm:p-7 shadow-xs border border-outline-variant/30 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-outline-variant/20">
                <span className="text-xs font-bold text-on-surface">Execution Telemetry</span>
                <span className="px-2 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[10px] font-bold">
                  RAMINSPECTOR v4.2
                </span>
              </div>

              {/* Status Indicator */}
              <div className="p-4 rounded-2xl bg-surface-container-low dark:bg-muted space-y-3 border border-outline-variant/20">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-on-surface-variant">Compiler Verdict</span>
                  <span className={`font-bold ${hasRun ? "text-tertiary" : "text-on-surface"}`}>
                    {hasRun ? "100% Accepted (3/3 Tests)" : "Ready for Execution"}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-surface-container-lowest dark:bg-card">
                    <span className="text-[10px] text-on-surface-variant block">Runtime</span>
                    <span className="text-sm font-black text-primary font-mono">
                      {hasRun ? "18ms" : "--"}
                    </span>
                    <span className="text-[10px] text-tertiary font-semibold">Faster than 94%</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-surface-container-lowest dark:bg-card">
                    <span className="text-[10px] text-on-surface-variant block">Peak Memory</span>
                    <span className="text-sm font-black text-primary font-mono">
                      {hasRun ? "14.2 MB" : "--"}
                    </span>
                    <span className="text-[10px] text-tertiary font-semibold">Zero heap leak</span>
                  </div>
                </div>

                {/* Socratic Feedback Strip */}
                <div className="pt-2 border-t border-outline-variant/20 text-xs">
                  <div className="flex items-center gap-1.5 text-primary font-bold mb-1">
                    <span className="material-symbols-outlined text-[16px]">smart_toy</span>
                    <span>Axel Socratic Note:</span>
                  </div>
                  <p className="text-on-surface-variant text-[11px] leading-relaxed">
                    {hasRun
                      ? "Flawless bottom-up traversal! By avoiding recursive call-frames on the call stack, you kept maximum auxiliary memory at O(1)."
                      : "Click 'Run Testcases' to simulate the execution pipeline and verify asymptotic guarantees."}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 mt-4 border-t border-outline-variant/20 flex items-center justify-between text-xs">
              <span className="text-on-surface-variant">XP Reward for First Solve:</span>
              <span className="font-bold text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">stars</span>
                <span>+150 XP</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
