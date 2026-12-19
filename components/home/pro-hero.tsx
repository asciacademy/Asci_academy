"use client"

import React, { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Play,
  CheckCircle2,
  Terminal,
  Trophy,
  ShieldCheck,
  Sparkles,
  Award,
  Zap,
} from "lucide-react"

type LanguageKey = "python" | "cpp" | "java" | "typescript" | "rust"

interface ProblemSnippet {
  id: string
  title: string
  difficulty: "Easy" | "Medium" | "Hard"
  rating: number
  description: string
  code: Record<LanguageKey, string>
  testCases: {
    input: string
    expected: string
    actual: string
  }[]
  metrics: {
    runtime: string
    memory: string
    percentile: string
  }
}

const PROBLEMS: ProblemSnippet[] = [
  {
    id: "two-sum",
    title: "01. Two Sum (Hash Map O(N))",
    difficulty: "Easy",
    rating: 850,
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    code: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Optimal O(N) single-pass hash map
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

# Executing test cases:
print(twoSum([2, 7, 11, 15], 9))  # -> [0, 1]`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); i++) {
            int complement = target - nums[i];
            if (seen.count(complement)) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
      typescript: `function twoSum(nums: number[], target: number): number[] {
  const map = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement)!, i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      rust: `impl Solution {
    pub fn two_sum(nums: Vec<i32>, target: i32) -> Vec<i32> {
        let mut map = std::collections::HashMap::new();
        for (i, &num) in nums.iter().enumerate() {
            let complement = target - num;
            if let Some(&prev_idx) = map.get(&complement) {
                return vec![prev_idx as i32, i as i32];
            }
            map.insert(num, i);
        }
        vec![]
    }
}`,
    },
    testCases: [
      { input: "nums = [2, 7, 11, 15], target = 9", expected: "[0, 1]", actual: "[0, 1]" },
      { input: "nums = [3, 2, 4], target = 6", expected: "[1, 2]", actual: "[1, 2]" },
      { input: "nums = [3, 3], target = 6", expected: "[0, 1]", actual: "[0, 1]" },
    ],
    metrics: {
      runtime: "24 ms",
      memory: "15.4 MB",
      percentile: "98.2%",
    },
  },
  {
    id: "valid-parentheses",
    title: "20. Valid Parentheses (Stack Invariant)",
    difficulty: "Easy",
    rating: 920,
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    code: {
      python: `def isValid(s: str) -> bool:
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return not stack

print(isValid("()[]{}"))  # -> True`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') st.push(c);
            else {
                if (st.empty()) return false;
                if (c == ')' && st.top() != '(') return false;
                if (c == '}' && st.top() != '{') return false;
                if (c == ']' && st.top() != '[') return false;
                st.pop();
            }
        }
        return st.empty();
    }
};`,
      java: `class Solution {
    public boolean isValid(String s) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '{') stack.push('}');
            else if (c == '[') stack.push(']');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}`,
      typescript: `function isValid(s: string): boolean {
  const stack: string[] = [];
  const map: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  for (const ch of s) {
    if (map[ch]) {
      if (stack.pop() !== map[ch]) return false;
    } else {
      stack.push(ch);
    }
  }
  return stack.length === 0;
}`,
      rust: `impl Solution {
    pub fn is_valid(s: String) -> bool {
        let mut stack = Vec::new();
        for c in s.chars() {
            match c {
                '(' => stack.push(')'),
                '{' => stack.push('}'),
                '[' => stack.push(']'),
                expected => if stack.pop() != Some(expected) { return false; },
            }
        }
        stack.is_empty()
    }
}`,
    },
    testCases: [
      { input: 's = "()[]{}"', expected: "true", actual: "true" },
      { input: 's = "(]"', expected: "false", actual: "false" },
      { input: 's = "([{}])"', expected: "true", actual: "true" },
    ],
    metrics: {
      runtime: "18 ms",
      memory: "14.8 MB",
      percentile: "99.1%",
    },
  },
  {
    id: "lru-cache",
    title: "146. LRU Cache (Hash Map + Doubly Linked List)",
    difficulty: "Medium",
    rating: 1580,
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache with O(1) get and put operations.",
    code: {
      python: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity: int):
        self.capacity = capacity
        self.cache = OrderedDict()

    def get(self, key: int) -> int:
        if key not in self.cache:
            return -1
        self.cache.move_to_end(key)
        return self.cache[key]

    def put(self, key: int, value: int) -> None:
        if key in self.cache:
            self.cache.move_to_end(key)
        self.cache[key] = value
        if len(self.cache) > self.capacity:
            self.cache.popitem(last=False)`,
      cpp: `class LRUCache {
    int cap;
    list<pair<int, int>> lru;
    unordered_map<int, list<pair<int, int>>::iterator> mp;
public:
    LRUCache(int capacity) : cap(capacity) {}
    int get(int key) {
        if (!mp.count(key)) return -1;
        lru.splice(lru.begin(), lru, mp[key]);
        return mp[key]->second;
    }
    void put(int key, int value) {
        if (mp.count(key)) {
            lru.splice(lru.begin(), lru, mp[key]);
            mp[key]->second = value;
            return;
        }
        if (lru.size() == cap) {
            mp.erase(lru.back().first);
            lru.pop_back();
        }
        lru.emplace_front(key, value);
        mp[key] = lru.begin();
    }
};`,
      java: `class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int capacity;
    public LRUCache(int capacity) {
        super(capacity, 0.75f, true);
        this.capacity = capacity;
    }
    public int get(int key) {
        return super.getOrDefault(key, -1);
    }
    public void put(int key, int value) {
        super.put(key, value);
    }
    @Override
    protected boolean removeEldestEntry(Map.Entry<Integer, Integer> eldest) {
        return size() > capacity;
    }
}`,
      typescript: `class LRUCache {
  private capacity: number;
  private cache: Map<number, number>;
  constructor(capacity: number) {
    this.capacity = capacity;
    this.cache = new Map();
  }
  get(key: number): number {
    if (!this.cache.has(key)) return -1;
    const val = this.cache.get(key)!;
    this.cache.delete(key);
    this.cache.set(key, val);
    return val;
  }
  put(key: number, value: number): void {
    if (this.cache.has(key)) this.cache.delete(key);
    this.cache.set(key, value);
    if (this.cache.size > this.capacity) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey !== undefined) this.cache.delete(firstKey);
    }
  }
}`,
      rust: `struct LRUCache {
    capacity: usize,
    map: std::collections::HashMap<i32, i32>,
    order: Vec<i32>,
}
impl LRUCache {
    fn new(capacity: i32) -> Self {
        Self { capacity: capacity as usize, map: Default::default(), order: Vec::new() }
    }
}`,
    },
    testCases: [
      { input: '["LRUCache", "put", "put", "get"]', expected: "[null, null, null, 1]", actual: "[null, null, null, 1]" },
      { input: '["get", 2]', expected: "-1", actual: "-1" },
      { input: '["put", 4, 4], "get", 1', expected: "-1 (Evicted)", actual: "-1 (Evicted)" },
    ],
    metrics: {
      runtime: "42 ms",
      memory: "21.6 MB",
      percentile: "96.4%",
    },
  },
]

export function ProHero() {
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageKey>("python")
  const [selectedProblemId, setSelectedProblemId] = useState<string>("two-sum")
  const [isRunning, setIsRunning] = useState(false)
  const [activeTab, setActiveTab] = useState<"code" | "testcases">("code")

  const currentProblem = PROBLEMS.find((p) => p.id === selectedProblemId) || PROBLEMS[0]
  const currentCode = currentProblem.code[selectedLanguage]

  const handleRunCode = () => {
    setIsRunning(true)
    setTimeout(() => {
      setIsRunning(false)
      setActiveTab("testcases")
    }, 450)
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F2F8FE]/60 via-[#F6F8FA] to-[#F6F8FA] dark:from-[#0B131F] dark:via-[#0B0E14] dark:to-[#0B0E14] border-b border-[#E2E8F0] dark:border-[#1E293B] transition-colors py-10 sm:py-16 lg:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* ==============================================================
              LEFT COLUMN: High-Authority Editorial & Unstop Blue CTAs
          ============================================================== */}
          <div className="lg:col-span-6 space-y-6">
            {/* Unstop Sapphire Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F2F8FE] dark:bg-[#0D6EFD]/15 border border-[#DEEDFC] dark:border-[#0D6EFD]/30 text-[#0D6EFD] dark:text-[#60A5FA] font-mono text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0D6EFD] animate-pulse" />
              <span>THE DEVELOPER SKILLS &amp; CONTEST PLATFORM</span>
            </div>

            {/* Authoritative Engineering Headline */}
            <h1 className="text-[36px] sm:text-[48px] lg:text-[56px] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#112C4D] dark:text-white font-sans">
              Master Computer Science.<br />
              Solve Hard Problems.<br />
              <span className="text-[#0D6EFD] dark:text-[#60A5FA]">
                Get Hired by Top Engineering Teams.
              </span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-[17px] text-[#555555] dark:text-[#94A3B8] leading-[1.65] max-w-xl font-sans">
              Skip passive video courses. Practice <strong className="text-[#112C4D] dark:text-white font-semibold">474 curated DSA challenges</strong> in an interactive multi-language browser compiler, benchmark your skills in weekly rated ICPC-style contests, and earn cryptographically verifiable credentials.
            </p>

            {/* Unstop Action Blue Buttons (rounded-[9px] - never pills!) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/dsa"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[9px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-semibold text-sm transition-all shadow-card hover:shadow-card-hover active:scale-[0.98] cursor-pointer"
              >
                <span>Start Practice Arena</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/competitions"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-[9px] border border-[#E2E8F0] dark:border-[#1E293B] bg-white dark:bg-[#111722] hover:bg-[#F2F8FE] dark:hover:bg-[#162032] text-[#1C4980] dark:text-[#93C5FD] text-sm font-semibold transition-colors cursor-pointer shadow-xs"
              >
                <Trophy className="w-4 h-4 text-[#FFC700]" />
                <span>Weekly Rated Contests</span>
              </Link>

              <Link
                href="/practice"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3.5 text-xs font-mono font-semibold text-[#555555] dark:text-[#94A3B8] hover:text-[#0D6EFD] dark:hover:text-white transition-colors"
              >
                <Terminal className="w-3.5 h-3.5 text-[#0D6EFD]" />
                <span>Online Compiler IDE</span>
              </Link>
            </div>

            {/* Four Concrete Verification Signals */}
            <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E293B] grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#1C1C1C] dark:text-white">474</div>
                <div className="text-[11px] font-mono text-[#727272] dark:text-[#94A3B8] uppercase tracking-wider mt-0.5">DSA Problems</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#1C1C1C] dark:text-white">5 Langs</div>
                <div className="text-[11px] font-mono text-[#727272] dark:text-[#94A3B8] uppercase tracking-wider mt-0.5">Live Compiler</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#0D6EFD] dark:text-[#60A5FA]">Div 1-4</div>
                <div className="text-[11px] font-mono text-[#727272] dark:text-[#94A3B8] uppercase tracking-wider mt-0.5">Rated Contests</div>
              </div>
              <div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-[#0D6EFD] dark:text-[#60A5FA]">100%</div>
                <div className="text-[11px] font-mono text-[#727272] dark:text-[#94A3B8] uppercase tracking-wider mt-0.5">Proof-of-Skill</div>
              </div>
            </div>
          </div>

          {/* ==============================================================
              RIGHT COLUMN: Interactive In-Browser Compiler & Problem Solver
              (Deep Navy Obsidian Container with Unstop Blue Accents)
          ============================================================== */}
          <div className="lg:col-span-6">
            <div className="w-full rounded-[14px] border border-[#1E293B] bg-[#0F172A] text-[#EDEDED] shadow-xl overflow-hidden font-mono text-xs">
              
              {/* Window Header with Language Tabs & Problem Switcher */}
              <div className="bg-[#111C33] border-b border-[#1E293B] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
                {/* Window Dots + Language Selection */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 mr-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FFC700]/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#05C165]/80" />
                  </div>

                  {/* Language Pills */}
                  <div className="flex items-center gap-1 bg-[#0A0F1D] p-0.5 rounded-[6px] border border-[#1E293B]">
                    {(["python", "cpp", "java", "typescript", "rust"] as LanguageKey[]).map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLanguage(lang)}
                        className={`px-2 py-1 rounded-[4px] text-[11px] font-semibold uppercase transition-all ${
                          selectedLanguage === lang
                            ? "bg-[#0D6EFD] text-white shadow-xs"
                            : "text-[#94A3B8] hover:text-[#EDEDED]"
                        }`}
                      >
                        {lang === "typescript" ? "TS" : lang}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Problem Selector Dropdown */}
                <select
                  value={selectedProblemId}
                  onChange={(e) => setSelectedProblemId(e.target.value)}
                  className="bg-[#0A0F1D] border border-[#1E293B] text-white text-[11px] rounded-[6px] px-2.5 py-1 focus:outline-none focus:border-[#0D6EFD] cursor-pointer"
                >
                  {PROBLEMS.map((prob) => (
                    <option key={prob.id} value={prob.id}>
                      {prob.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Problem Metadata Bar */}
              <div className="bg-[#0D1527] border-b border-[#1E293B] px-4 py-2 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 font-semibold">
                    {currentProblem.difficulty}
                  </span>
                  <span className="text-[#94A3B8]">Rating: <strong className="text-white font-mono">{currentProblem.rating}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveTab("code")}
                    className={`px-2 py-1 rounded-[5px] text-[11px] transition-colors ${
                      activeTab === "code" ? "bg-[#1E293B] text-white font-semibold" : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    Editor
                  </button>
                  <button
                    onClick={() => setActiveTab("testcases")}
                    className={`px-2 py-1 rounded-[5px] text-[11px] transition-colors ${
                      activeTab === "testcases" ? "bg-[#1E293B] text-[#60A5FA] font-semibold" : "text-[#94A3B8] hover:text-white"
                    }`}
                  >
                    Test Cases ({currentProblem.testCases.length})
                  </button>
                </div>
              </div>

              {/* Code Surface or Test Cases View */}
              {activeTab === "code" ? (
                <div className="p-4 bg-[#080D1A] min-h-[260px] max-h-[300px] overflow-y-auto font-mono text-[12.5px] leading-relaxed select-text">
                  <pre className="text-[#A1A1A1]">
                    <code>
                      {currentCode.split("\n").map((line, idx) => (
                        <div key={idx} className="table-row">
                          <span className="table-cell pr-4 text-right select-none text-[#475569]">
                            {idx + 1}
                          </span>
                          <span className="table-cell text-[#F1F5F9] whitespace-pre-wrap">
                            {line.includes("def ") || line.includes("class ") || line.includes("function ") || line.includes("impl ") ? (
                              <span className="text-[#60A5FA] font-semibold">{line}</span>
                            ) : line.includes("#") || line.includes("//") ? (
                              <span className="text-[#64748B] italic">{line}</span>
                            ) : line.includes("return ") ? (
                              <span className="text-[#38BDF8]">{line}</span>
                            ) : (
                              line
                            )}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>
              ) : (
                <div className="p-4 bg-[#080D1A] min-h-[260px] max-h-[300px] overflow-y-auto space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-[#1E293B]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span className="font-semibold text-white">All Test Cases Passed (3/3)</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-[#94A3B8]">
                      <span>Time: <strong className="text-white">{currentProblem.metrics.runtime}</strong></span>
                      <span>Mem: <strong className="text-white">{currentProblem.metrics.memory}</strong></span>
                    </div>
                  </div>

                  {currentProblem.testCases.map((tc, idx) => (
                    <div key={idx} className="p-2.5 rounded-[8px] bg-[#0E1726] border border-[#1E293B] space-y-1 text-[11px]">
                      <div className="flex items-center justify-between text-[#94A3B8]">
                        <span>Test Case {idx + 1}</span>
                        <span className="text-emerald-400 font-semibold font-mono">Passed ✓</span>
                      </div>
                      <div className="text-white/90">
                        <span className="text-[#64748B]">Input:</span> {tc.input}
                      </div>
                      <div className="text-[#94A3B8]">
                        <span className="text-[#64748B]">Expected:</span> {tc.expected} | <span className="text-[#64748B]">Output:</span> {tc.actual}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Execution Controls & Telemetry Bar */}
              <div className="bg-[#111C33] border-t border-[#1E293B] px-4 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[11px] text-[#94A3B8]">
                  <span className="w-2 h-2 rounded-full bg-[#0D6EFD]" />
                  <span>Compiler: <strong className="text-white">{selectedLanguage.toUpperCase()} Engine</strong></span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRunCode}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[7px] bg-[#1E293B] hover:bg-[#334155] text-white font-semibold text-xs transition-colors cursor-pointer active:scale-[0.98]"
                  >
                    {isRunning ? (
                      <>
                        <div className="w-3 h-3 border-2 border-[#0D6EFD] border-t-transparent rounded-full animate-spin" />
                        <span>Compiling...</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-[#0D6EFD] fill-[#0D6EFD]" />
                        <span>Run Code</span>
                      </>
                    )}
                  </button>

                  <Link
                    href={`/dsa`}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[7px] bg-[#0D6EFD] hover:bg-[#0B5ED7] text-white font-semibold text-xs transition-colors cursor-pointer active:scale-[0.98]"
                  >
                    <span>Full Arena</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
