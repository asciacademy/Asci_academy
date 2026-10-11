import { describe, it, expect } from "vitest"
import React from "react"
import { ProblemSolver } from "@/components/dsa/problem-solver"
import { A2ZSheetViewer } from "@/components/dsa/a2z-sheet-viewer"
import { ProblemListDrawer } from "@/components/dsa/problem-list-drawer"
import { EditorStatusBar } from "@/components/dsa/editor-status-bar"
import { TestOutputDiff } from "@/components/dsa/test-output-diff"
import { SolutionShareModal } from "@/components/dsa/solution-share-modal"
import { AxelTutorDrawer } from "@/components/dsa/axel-tutor-drawer"
import {
  ALL_PROBLEMS,
  getProblemById,
  getAdjacentProblems,
  getProblemsByStep,
} from "@/lib/dsa/problem-catalog"
import { A2Z_SHEET_STEPS, A2Z_SHEET_STATS } from "@/lib/dsa/a2z-sheet-data"
import { executeCode } from "@/lib/dsa/code-runner"

describe("ASCI Academy — Phase 7: DSA Arena & Problem Solver", () => {
  describe("1. Component Exports & Signatures", () => {
    it("exports all Phase 7 DSA solving components as functions", () => {
      expect(typeof ProblemSolver).toBe("function")
      expect(typeof A2ZSheetViewer).toBe("function")
      expect(typeof ProblemListDrawer).toBe("function")
      expect(typeof EditorStatusBar).toBe("function")
      expect(typeof TestOutputDiff).toBe("function")
      expect(typeof SolutionShareModal).toBe("function")
      expect(typeof AxelTutorDrawer).toBe("function")
    })
  })

  describe("2. Problem Catalog & Algorithmic Index Integrity", () => {
    it("provides the canonical A2Z problem catalog with 450+ curated problems", () => {
      expect(ALL_PROBLEMS.length).toBeGreaterThanOrEqual(450)
      const firstProblem = ALL_PROBLEMS[0]
      expect(firstProblem).toBeDefined()
      expect(firstProblem.id).toBeDefined()
      expect(firstProblem.title).toBeDefined()
      expect(firstProblem.starterCode).toBeDefined()
      expect(firstProblem.starterCode.javascript).toBeDefined()
    })

    it("retrieves problems by ID and slug accurately", () => {
      const p1 = ALL_PROBLEMS[0]
      const fetched = getProblemById(p1.id)
      expect(fetched).toBeDefined()
      expect(fetched?.id).toBe(p1.id)

      if (p1.slug) {
        const fetchedBySlug = getProblemById(p1.slug)
        expect(fetchedBySlug?.id).toBe(p1.id)
      }
    })

    it("calculates adjacent problems for sequential navigation", () => {
      const p1 = ALL_PROBLEMS[0]
      const adj = getAdjacentProblems(p1.id)
      expect(adj.currentIndex).toBe(0)
      expect(adj.total).toBe(ALL_PROBLEMS.length)
      expect(adj.prev).toBeNull()
      expect(adj.next).not.toBeNull()
    })

    it("provides structured steps mapping in A2Z sheet", () => {
      expect(A2Z_SHEET_STEPS.length).toBe(18)
      expect(A2Z_SHEET_STATS.totalProblems).toBeGreaterThan(0)
      expect(A2Z_SHEET_STATS.easyCount).toBeGreaterThan(0)
      expect(A2Z_SHEET_STATS.mediumCount).toBeGreaterThan(0)
      expect(A2Z_SHEET_STATS.hardCount).toBeGreaterThan(0)
    })
  })

  describe("3. Code Execution Engine", () => {
    it("does not grade code when the browser worker runtime is unavailable", async () => {
      const code = `function twoSum(nums, target) {
        const map = new Map();
        for (let i = 0; i < nums.length; i++) {
          const comp = target - nums[i];
          if (map.has(comp)) return [map.get(comp), i];
          map.set(nums[i], i);
        }
        return [];
      }`

      const testCases = [
        { id: "tc-1", input: [[2, 7, 11, 15], 9], expected: [0, 1] },
        { id: "tc-2", input: [[3, 2, 4], 6], expected: [1, 2] },
      ]

      const result = await executeCode(code, "twoSum", testCases, "javascript")
      expect(result).toBeDefined()
      // Actual worker execution, correct/wrong results and timeouts are covered
      // by lib/academy-code-runner.test.ts using the real worker source.
      expect(result.status).toBe("EXECUTION_UNAVAILABLE")
      expect(result.passedTests).toBe(0)
      expect(result.totalTests).toBe(2)
      expect(result.runtimeMs).toBeNull()
      expect(result.memoryMB).toBeNull()
    })
  })
})
