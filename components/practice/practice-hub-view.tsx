"use client"

import React, { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import {
  Code2,
  Terminal,
  Search,
  Sparkles,
  ArrowRight,
  Play,
  CheckCircle2,
  Cpu,
  Layers,
  ChevronRight,
  BookOpen,
  Zap,
  Flame,
  Award,
  Filter,
  Check,
  Star,
  ExternalLink,
  Laptop,
  FolderGit2,
  Building2,
  SlidersHorizontal,
  X,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ALL_PRACTICE_TRACKS,
  PRACTICE_TABS_CONFIG,
  PROGRAMMING_LANGUAGES_TRACKS,
  PROJECTS_TRACKS,
  DSA_TRACKS,
  RATING_LADDER_TRACKS,
  COMPANY_PREP_TRACKS,
  type PracticeTrackItem,
  type PracticeCategoryKey,
  type PracticeDifficultyLevel,
} from "@/lib/practice-catalog-data"

const CODE_SANDBOX_TEMPLATES: Record<string, { label: string; lang: string; code: string; output: string }> = {
  cpp: {
    label: "C++ 20",
    lang: "cpp",
    code: `// ASCI CodeRunner — C++20 Sandbox
#include <iostream>
#include <vector>
#include <unordered_map>

std::vector<int> twoSum(const std::vector<int>& nums, int target) {
    std::unordered_map<int, int> seen;
    for (int i = 0; i < nums.size(); ++i) {
        int complement = target - nums[i];
        if (seen.find(complement) != seen.end()) {
            return {seen[complement], i};
        }
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    std::vector<int> nums = {2, 7, 11, 15};
    auto ans = twoSum(nums, 9);
    std::cout << "Indices: [" << ans[0] << ", " << ans[1] << "]" << std::endl;
    return 0;
}`,
    output: `Indices: [0, 1]\nExecution: 0.18ms | Memory: 3.2MB\n✓ All test assertions passed (3/3)`,
  },
  python: {
    label: "Python 3.12",
    lang: "python",
    code: `# ASCI CodeRunner — Python 3.12 Sandbox
def two_sum(nums: list[int], target: int) -> list[int]:
    lookup = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in lookup:
            return [lookup[complement], i]
        lookup[num] = i
    return []

if __name__ == "__main__":
    result = two_sum([2, 7, 11, 15], 9)
    print(f"Indices: {result}")`,
    output: `Indices: [0, 1]\nExecution: 0.42ms | Memory: 12.4MB\n✓ All test assertions passed (3/3)`,
  },
  java: {
    label: "Java 21",
    lang: "java",
    code: `// ASCI CodeRunner — Java 21 Sandbox
import java.util.HashMap;
import java.util.Arrays;

public class Solution {
    public static int[] twoSum(int[] nums, int target) {
        HashMap<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[0];
    }

    public static void main(String[] args) {
        int[] res = twoSum(new int[]{2, 7, 11, 15}, 9);
        System.out.println("Indices: " + Arrays.toString(res));
    }
}`,
    output: `Indices: [0, 1]\nExecution: 0.65ms | Memory: 28.1MB\n✓ All test assertions passed (3/3)`,
  },
  javascript: {
    label: "JavaScript",
    lang: "javascript",
    code: `// ASCI CodeRunner — Node.js V8 Sandbox
function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}

console.log("Indices:", twoSum([2, 7, 11, 15], 9));`,
    output: `Indices: [ 0, 1 ]\nExecution: 0.22ms | Memory: 18.2MB\n✓ All test assertions passed (3/3)`,
  },
  sql: {
    label: "SQL (MySQL)",
    lang: "sql",
    code: `-- ASCI CodeRunner — Relational Database Sandbox
SELECT 
    department_id,
    employee_name,
    salary,
    DENSE_RANK() OVER (PARTITION BY department_id ORDER BY salary DESC) as salary_rank
FROM employees
WHERE is_active = 1
ORDER BY department_id, salary_rank
LIMIT 5;`,
    output: `+---------------+---------------+--------+-------------+\n| department_id | employee_name | salary | salary_rank |\n+---------------+---------------+--------+-------------+\n| 101           | Sarah Connor  | 145000 | 1           |\n| 101           | Alex Murphy   | 130000 | 2           |\n| 102           | Ellen Ripley  | 160000 | 1           |\n+---------------+---------------+--------+-------------+\n3 rows returned in 2.14ms`,
  },
  go: {
    label: "Go 1.23",
    lang: "go",
    code: `// ASCI CodeRunner — Go 1.23 Concurrency Sandbox
package main
import "fmt"

func twoSum(nums []int, target int) []int {
    m := make(map[int]int)
    for i, n := range nums {
        if j, ok := m[target-n]; ok {
            return []int{j, i}
        }
        m[n] = i
    }
    return nil
}

func main() {
    fmt.Printf("Indices: %v\\n", twoSum([]int{2, 7, 11, 15}, 9))
}`,
    output: `Indices: [0 1]\nExecution: 0.08ms | Memory: 1.4MB\n✓ All test assertions passed (3/3)`,
  },
}

export function PracticeHubView() {
  const [activeTab, setActiveTab] = useState<string>("programming-languages")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLevel, setSelectedLevel] = useState<string>("All")
  const [selectedTag, setSelectedTag] = useState<string>("All")
  const [activeLangTab, setActiveLangTab] = useState<string>("cpp")
  const [isRunningCode, setIsRunningCode] = useState(false)
  const [sandboxOutput, setSandboxOutput] = useState<string>(CODE_SANDBOX_TEMPLATES.cpp.output)
  const [inspectModalTrack, setInspectModalTrack] = useState<PracticeTrackItem | null>(null)

  // 1. Hash change synchronization (#programming-languages, #projects, etc.)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "")
      if (hash) {
        const foundTab = PRACTICE_TABS_CONFIG.find(
          (t) => t.id === hash || t.hash === `#${hash}`
        )
        if (foundTab) {
          setActiveTab(foundTab.id)
        }
      }
    }

    handleHashChange()
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  const handleSwitchTab = (tabId: string) => {
    setActiveTab(tabId)
    if (typeof window !== "undefined") {
      try {
        window.history.pushState(null, "", `#${tabId}`)
      } catch {}
    }
  }

  // 2. Filter tracks based on active tab, search query, level, and tag
  const filteredTracks = useMemo(() => {
    let list: PracticeTrackItem[] = []

    switch (activeTab) {
      case "programming-languages":
        list = PROGRAMMING_LANGUAGES_TRACKS
        break
      case "projects":
        list = PROJECTS_TRACKS
        break
      case "dsa":
        list = DSA_TRACKS
        break
      case "rating-ladders":
        list = RATING_LADDER_TRACKS
        break
      case "company-prep":
        list = COMPANY_PREP_TRACKS
        break
      default:
        list = ALL_PRACTICE_TRACKS
        break
    }

    return list.filter((track) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        track.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        track.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesLevel =
        selectedLevel === "All" || track.level === selectedLevel

      const matchesTag =
        selectedTag === "All" || track.tags.includes(selectedTag)

      return matchesSearch && matchesLevel && matchesTag
    })
  }, [activeTab, searchQuery, selectedLevel, selectedTag])

  // Extract all unique tags in current category
  const availableTags = useMemo(() => {
    let currentPool: PracticeTrackItem[] = []
    switch (activeTab) {
      case "programming-languages":
        currentPool = PROGRAMMING_LANGUAGES_TRACKS
        break
      case "projects":
        currentPool = PROJECTS_TRACKS
        break
      case "dsa":
        currentPool = DSA_TRACKS
        break
      case "rating-ladders":
        currentPool = RATING_LADDER_TRACKS
        break
      case "company-prep":
        currentPool = COMPANY_PREP_TRACKS
        break
      default:
        currentPool = ALL_PRACTICE_TRACKS
        break
    }

    const set = new Set<string>()
    currentPool.forEach((t) => t.tags.forEach((tag) => set.add(tag)))
    return Array.from(set).slice(0, 10)
  }, [activeTab])

  // 3. Sandbox Run Simulation
  const handleRunSandbox = () => {
    setIsRunningCode(true)
    setSandboxOutput("Compiling & executing in isolated edge sandbox...")
    setTimeout(() => {
      setIsRunningCode(false)
      setSandboxOutput(CODE_SANDBOX_TEMPLATES[activeLangTab]?.output || "Success")
    }, 450)
  }

  const handleLangChange = (key: string) => {
    setActiveLangTab(key)
    setSandboxOutput(CODE_SANDBOX_TEMPLATES[key]?.output || "")
  }

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* ═══════════════════════════════════════════════════════════
          1. HERO COMMAND DECK (Aesthetic, dynamic, interactive)
      ═══════════════════════════════════════════════════════════ */}
      <section className="relative rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-8 overflow-hidden transition-colors">
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] opacity-40 pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F05A00]/10 border border-[#F05A00]/20 text-[11px] font-mono font-semibold text-[#F05A00]">
              <Terminal className="w-3.5 h-3.5" />
              <span>CODING PRACTICE HUB</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 font-sans leading-tight">
              Coding Practice &amp; Online Compiler
            </h1>

            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
              Practice coding across 11 programming languages, build 20 guided software projects, and master problem solving with instant browser test results.
            </p>

            {/* Quick Stats Pill Strip */}
            <div className="flex items-center gap-3 sm:gap-4 flex-wrap pt-2 text-xs font-mono text-neutral-600 dark:text-neutral-400">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <Code2 className="w-3.5 h-3.5 text-[#F05A00]" />
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">11 Languages</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <FolderGit2 className="w-3.5 h-3.5 text-[#F05A00]" />
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">20 Guided Projects</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <Building2 className="w-3.5 h-3.5 text-[#F05A00]" />
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">Company Questions</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700">
                <Zap className="w-3.5 h-3.5 text-[#F05A00]" />
                <span className="font-semibold text-neutral-900 dark:text-neutral-100">Instant Evaluation</span>
              </div>
            </div>
          </div>

          {/* Right Action Quick Launch */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <Link
              href="/dsa"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F05A00] hover:bg-[#d95100] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              <span>Browse All Problems</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/dsa/problem/3sum-closest"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-900 dark:text-neutral-100 text-xs font-semibold border border-neutral-200 dark:border-neutral-700 transition-colors"
            >
              <Flame className="w-4 h-4 text-[#F05A00]" />
              <span>Problem of the Day</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          2. IN-BROWSER MULTI-LANGUAGE CODE SANDBOX
          Interactive Code Runner with 6 languages & live execution
      ═══════════════════════════════════════════════════════════ */}
      <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden transition-colors">
        {/* Sandbox Topbar */}
        <div className="px-5 py-3.5 bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-400/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-400/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-400/80 inline-block" />
            </div>
            <span className="text-xs font-mono font-medium text-neutral-500 dark:text-neutral-400 ml-2">
              code_runner.{CODE_SANDBOX_TEMPLATES[activeLangTab]?.lang}
            </span>
          </div>

          {/* Language Switcher Buttons */}
          <div className="flex items-center gap-1 bg-white dark:bg-neutral-900 p-1 rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-x-auto">
            {Object.keys(CODE_SANDBOX_TEMPLATES).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => handleLangChange(key)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-all cursor-pointer whitespace-nowrap",
                  activeLangTab === key
                    ? "bg-[#F05A00] text-white"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
                )}
              >
                {CODE_SANDBOX_TEMPLATES[key].label}
              </button>
            ))}
          </div>

          {/* Run Code Action */}
          <button
            type="button"
            onClick={handleRunSandbox}
            disabled={isRunningCode}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#F05A00] hover:bg-[#d95100] text-white text-xs font-semibold font-mono transition-colors cursor-pointer disabled:opacity-50"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>{isRunningCode ? "Running..." : "Run Code"}</span>
          </button>
        </div>

        {/* Code & Console Two-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-neutral-200 dark:divide-neutral-800">
          {/* Editor Body */}
          <div className="lg:col-span-8 p-5 bg-neutral-950 font-mono text-[13px] text-neutral-200 overflow-x-auto leading-relaxed">
            <pre className="text-neutral-300">
              <code>{CODE_SANDBOX_TEMPLATES[activeLangTab]?.code}</code>
            </pre>
          </div>

          {/* Execution Output Console */}
          <div className="lg:col-span-4 p-5 bg-neutral-900/90 flex flex-col justify-between font-mono text-xs text-neutral-300">
            <div className="space-y-2">
              <div className="text-[11px] uppercase tracking-wider text-neutral-500 font-semibold border-b border-neutral-800 pb-2 flex items-center justify-between">
                <span>Output Console</span>
                <span className="text-emerald-400">Online</span>
              </div>
              <pre className="text-neutral-300 whitespace-pre-wrap leading-relaxed">
                {sandboxOutput}
              </pre>
            </div>
            <div className="pt-4 border-t border-neutral-800 text-[11px] text-neutral-500 flex items-center justify-between">
              <span>Environment: WebAssembly / V8</span>
              <span className="text-[#F05A00] font-semibold">Sub-50ms</span>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          3. CATEGORY NAVIGATION TABS (CodeChef Structure)
          1. Programming Languages (#programming-languages)
          2. Hands-on Projects (#projects)
          3. Data Structures & Algos (#dsa)
          4. Rating Ladders (#rating-ladders)
          5. Company & Interviews (#company-prep)
      ═══════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-2">
        {/* Category Tabs Strip */}
        <div className="border-b border-neutral-200 dark:border-neutral-800 pb-px">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {PRACTICE_TABS_CONFIG.map((tab) => {
              const isActive = activeTab === tab.id
              return (
                <button
                  key={tab.id}
                  id={tab.id}
                  type="button"
                  onClick={() => handleSwitchTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 border-b-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer whitespace-nowrap",
                    isActive
                      ? "border-[#F05A00] text-[#F05A00]"
                      : "border-transparent text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:border-neutral-300"
                  )}
                >
                  <span>{tab.label}</span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-[11px] font-mono",
                      isActive
                        ? "bg-[#F05A00]/10 text-[#F05A00] border border-[#F05A00]/20 font-bold"
                        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-500 border border-neutral-200 dark:border-neutral-700"
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Filter and Search Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
            <input
              type="text"
              placeholder={`Search ${activeTab.replace("-", " ")}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-hidden focus:border-[#F05A00]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Level Filter Pills */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-neutral-100 dark:bg-neutral-800/80 p-1 rounded-xl border border-neutral-200 dark:border-neutral-800">
              {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={cn(
                    "px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer",
                    selectedLevel === lvl
                      ? "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 font-semibold"
                      : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <span className="text-xs font-mono text-neutral-500">
              {filteredTracks.length} tracks available
            </span>
          </div>
        </div>

        {/* Tag Filter Chips */}
        {availableTags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider mr-1">
              Popular Tags:
            </span>
            <button
              type="button"
              onClick={() => setSelectedTag("All")}
              className={cn(
                "px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer",
                selectedTag === "All"
                  ? "bg-[#F05A00] text-white"
                  : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
              )}
            >
              All
            </button>
            {availableTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag === selectedTag ? "All" : tag)}
                className={cn(
                  "px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer",
                  selectedTag === tag
                    ? "bg-[#F05A00] text-white"
                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
                )}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* ═══════════════════════════════════════════════════════════
            4. TRACK CARDS GRID (Dynamic, high aesthetic, interactive)
        ═══════════════════════════════════════════════════════════ */}
        {filteredTracks.length === 0 ? (
          <div className="p-12 text-center rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              No tracks matched your criteria. Try adjusting the search query or difficulty level.
            </p>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setSearchQuery("")
                setSelectedLevel("All")
                setSelectedTag("All")
              }}
              className="mt-3 text-xs"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTracks.map((track) => (
              <div
                key={track.id}
                className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 flex flex-col justify-between transition-colors hover:border-[#F05A00]/50 group"
              >
                <div>
                  {/* Card Meta Badges */}
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider",
                          track.level === "Beginner"
                            ? "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                            : track.level === "Intermediate"
                            ? "bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
                            : "bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-400 border border-purple-200 dark:border-purple-800"
                        )}
                      >
                        {track.level}
                      </span>
                      {track.isPopular && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-[#F05A00]/10 text-[#F05A00] border border-[#F05A00]/20">
                          Popular
                        </span>
                      )}
                      {track.isNew && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800">
                          New
                        </span>
                      )}
                    </div>

                    <span className="text-xs font-mono text-neutral-500">
                      {track.problemsCount} Problems
                    </span>
                  </div>

                  {/* Title & Tagline */}
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-[#F05A00] transition-colors">
                      {track.name}
                    </h3>
                    <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                      {track.title}
                    </p>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2.5 line-clamp-3 leading-relaxed">
                    {track.description}
                  </p>

                  {/* Project Deliverable Banner (for Project tracks) */}
                  {track.projectDeliverable && (
                    <div className="mt-3 p-2.5 rounded-lg bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-700 dark:text-neutral-300 flex items-center gap-2">
                      <FolderGit2 className="w-3.5 h-3.5 text-[#F05A00] shrink-0" />
                      <span className="truncate font-medium">Builds: {track.projectDeliverable}</span>
                    </div>
                  )}

                  {/* Sample Problems Expandable Preview */}
                  {track.sampleProblems && track.sampleProblems.length > 0 && (
                    <div className="mt-3.5 pt-3 border-t border-neutral-100 dark:border-neutral-800/80 space-y-1.5">
                      <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                        Curated Challenges:
                      </div>
                      <div className="space-y-1">
                        {track.sampleProblems.slice(0, 2).map((sp) => (
                          <div
                            key={sp.id}
                            className="flex items-center justify-between text-xs text-neutral-700 dark:text-neutral-300"
                          >
                            <span className="truncate pr-2">• {sp.title}</span>
                            <span className="font-mono text-[10px] px-1.5 py-0.2 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-500 shrink-0">
                              {sp.rating}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex items-center gap-1.5 flex-wrap mt-3.5">
                    {track.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-50 dark:bg-neutral-800/40 text-neutral-500 border border-neutral-200 dark:border-neutral-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-5 pt-3.5 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setInspectModalTrack(track)}
                    className="text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors cursor-pointer"
                  >
                    View Syllabus
                  </button>

                  <Link
                    href={`/dsa?track=${track.slug}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#F05A00] hover:bg-[#d95100] text-white transition-colors"
                  >
                    <span>Practice Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ═══════════════════════════════════════════════════════════
          5. TRACK DETAIL MODAL / SYLLABUS INSPECTOR
      ═══════════════════════════════════════════════════════════ */}
      {inspectModalTrack && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setInspectModalTrack(null)}
        >
          <div
            className="w-full max-w-2xl rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-100 dark:border-neutral-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-semibold uppercase text-[#F05A00]">
                    {inspectModalTrack.categoryLabel}
                  </span>
                  <span>•</span>
                  <span className="text-xs font-mono text-neutral-500">
                    {inspectModalTrack.level}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-100 font-sans">
                  {inspectModalTrack.name}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  {inspectModalTrack.title}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setInspectModalTrack(null)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono font-semibold uppercase text-neutral-400">
                Course Specification
              </h4>
              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {inspectModalTrack.description}
              </p>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <div className="text-lg font-bold font-mono text-neutral-900 dark:text-neutral-100">
                  {inspectModalTrack.problemsCount}
                </div>
                <div className="text-[11px] text-neutral-500">Practice Problems</div>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <div className="text-lg font-bold font-mono text-neutral-900 dark:text-neutral-100">
                  {inspectModalTrack.lessonsCount}
                </div>
                <div className="text-[11px] text-neutral-500">Interactive Lessons</div>
              </div>
              <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800">
                <div className="text-lg font-bold font-mono text-emerald-600 dark:text-emerald-400">
                  Sub-50ms
                </div>
                <div className="text-[11px] text-neutral-500">Execution Speed</div>
              </div>
            </div>

            {/* Project Deliverable if applicable */}
            {inspectModalTrack.projectDeliverable && (
              <div className="p-4 rounded-xl bg-[#F05A00]/5 border border-[#F05A00]/20 space-y-1">
                <div className="text-xs font-bold text-[#F05A00] flex items-center gap-1.5">
                  <FolderGit2 className="w-4 h-4" />
                  <span>Portfolio Project Deliverable</span>
                </div>
                <p className="text-xs text-neutral-700 dark:text-neutral-300">
                  {inspectModalTrack.projectDeliverable}
                </p>
              </div>
            )}

            {/* Sample Problems */}
            {inspectModalTrack.sampleProblems && inspectModalTrack.sampleProblems.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-mono font-semibold uppercase text-neutral-400">
                  Included Challenges
                </h4>
                <div className="divide-y divide-neutral-100 dark:divide-neutral-800 border border-neutral-100 dark:border-neutral-800 rounded-xl overflow-hidden">
                  {inspectModalTrack.sampleProblems.map((prob) => (
                    <div
                      key={prob.id}
                      className="p-3 flex items-center justify-between text-xs hover:bg-neutral-50 dark:hover:bg-neutral-800/40"
                    >
                      <div className="flex items-center gap-2">
                        <Code2 className="w-3.5 h-3.5 text-[#F05A00]" />
                        <span className="font-medium text-neutral-900 dark:text-neutral-100">
                          {prob.title}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-mono">
                        <span className="text-[11px] text-neutral-500">{prob.difficulty}</span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700">
                          {prob.rating} Elo
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Modal Actions */}
            <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-end gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setInspectModalTrack(null)}
              >
                Close
              </Button>
              <Link
                href={`/dsa?track=${inspectModalTrack.slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#F05A00] hover:bg-[#d95100] text-white transition-colors"
              >
                <span>Start Practice Path</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
