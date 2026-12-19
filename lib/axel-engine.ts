export interface AxelConceptGuide {
  id: string;
  topic: 'Python' | 'JavaScript' | 'SQL' | 'Git' | 'Algorithms';
  title: string;
  question: string;
  explanation: string;
  hint: string;
  language: 'python' | 'javascript' | null;
  fnName?: string;
  starterCode: string;
  sampleExpected?: string;
  courseSlug: string;
  courseTitle: string;
}

export const AXEL_CONCEPTS: AxelConceptGuide[] = [
  {
    id: 'py-dict',
    topic: 'Python',
    title: 'Counting frequencies cleanly with dictionaries',
    question: 'Why does `counts.get(word, 0) + 1` beat `if word in counts`?',
    explanation:
      'Using `.get(key, default)` handles both first-time insertion and increment in a single lookup without raising a `KeyError`. It keeps loops short and prevents missed initialization bugs.',
    hint: 'Normalize case with `.lower()` before counting so `"Code"` and `"code"` map to the same bucket.',
    language: 'python',
    fnName: 'word_counts',
    starterCode: `def word_counts(text):
    counts = {}
    for raw in text.split():
        w = raw.lower()
        counts[w] = counts.get(w, 0) + 1
    return counts`,
    sampleExpected: '{"code": 2, "test": 1}',
    courseSlug: 'python-for-problem-solving',
    courseTitle: 'Python for problem solving',
  },
  {
    id: 'algo-twosum',
    topic: 'Algorithms',
    title: 'Turning O(n²) nested loops into O(n) hash lookups',
    question: 'How does storing visited numbers solve Two Sum in a single pass?',
    explanation:
      'Instead of scanning forward with a second loop to find `target - nums[i]`, store every value we already passed in a `Map` (`value → index`). Each lookup runs in O(1) average time.',
    hint: 'Check `seen.has(need)` BEFORE calling `seen.set(nums[i], i)` so an element is never paired with itself.',
    language: 'javascript',
    fnName: 'twoSum',
    starterCode: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}`,
    sampleExpected: '[0, 1]',
    courseSlug: 'technical-interviews-and-portfolios',
    courseTitle: 'Technical interviews & portfolios',
  },
  {
    id: 'sql-leftjoin',
    topic: 'SQL',
    title: 'Understanding LEFT JOIN vs INNER JOIN with aggregations',
    question: 'Why did my course with 0 lessons vanish when using INNER JOIN?',
    explanation:
      'An `INNER JOIN` discards rows from the left table (`courses`) when no matching row exists in `lessons`. Switching to `LEFT JOIN` preserves the course row and `COUNT(l.id)` returns `0` cleanly (whereas `COUNT(*)` would return `1`).',
    hint: 'Always count a non-null column from the right table (`COUNT(l.id)`) inside `LEFT JOIN` aggregations.',
    language: null,
    starterCode: `SELECT c.title, COUNT(l.id) AS lesson_count
FROM courses c
LEFT JOIN lessons l ON l.course_id = c.id
GROUP BY c.id, c.title
ORDER BY lesson_count DESC;`,
    courseSlug: 'sql-and-data-thinking',
    courseTitle: 'SQL & data thinking',
  },
  {
    id: 'py-stack',
    topic: 'Python',
    title: 'Guarding stack pops on empty sequences',
    question: 'Why does bracket validation crash on `"]"` if I call `stack.pop()` first?',
    explanation:
      'When the first character is a closing bracket, `stack` is still empty. Calling `.pop()` on an empty Python list raises `IndexError`. Guarding with `if not stack` catches unmatched closers immediately.',
    hint: 'Return `not stack` at the very end—an unclosed `"("` leaves items in the stack.',
    language: 'python',
    fnName: 'is_balanced',
    starterCode: `def is_balanced(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in pairs.values():
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0`,
    sampleExpected: 'True',
    courseSlug: 'python-for-problem-solving',
    courseTitle: 'Python for problem solving',
  },
  {
    id: 'git-branch',
    topic: 'Git',
    title: 'Keeping feature work isolated from main',
    question: 'How do I recover if I started coding directly on `main`?',
    explanation:
      'Before committing, `git switch -c feat/my-change` moves your uncommitted edits onto a fresh branch without touching `main`. If you already committed locally, create the branch first, then reset `main` back to `origin/main`.',
    hint: 'Run `git status` and `git log --oneline -n 5` before running any reset command.',
    language: null,
    starterCode: `# Move uncommitted changes cleanly onto a new branch
git switch -c feat/course-filter
git status
git add src/
git commit -m "Add topic filter pills"`,
    courseSlug: 'git-and-github-basics',
    courseTitle: 'Git & GitHub basics',
  },
];

export interface DiagnosticFinding {
  severity: 'info' | 'warning' | 'error';
  title: string;
  detail: string;
}

/**
 * Deterministic static code analyzer for Python and JavaScript snippets.
 * Gives learners immediate structural feedback alongside real Pyodide / JS Worker execution.
 */
export function analyzeCodeSnippet(language: 'python' | 'javascript', code: string): DiagnosticFinding[] {
  const findings: DiagnosticFinding[] = [];
  const trimmed = code.trim();
  if (!trimmed) {
    return [{ severity: 'warning', title: 'Empty editor', detail: 'Paste or type a function to inspect and run.' }];
  }

  if (language === 'python') {
    const lines = trimmed.split('\n');
    const missingColon = lines.find((l) => /^\s*(def|if|elif|else|for|while|class)\b.*[^:\s\\]$/.test(l) && !l.trim().startsWith('#'));
    if (missingColon) {
      findings.push({
        severity: 'error',
        title: 'Possible missing colon (`:`)',
        detail: `Check block header: "${missingColon.trim()}". Python requires ":" at the end of def/if/for/while lines.`,
      });
    }
    if (/def\s+\w+\([^)]*=\s*(\[\]|\{\})/.test(trimmed)) {
      findings.push({
        severity: 'warning',
        title: 'Mutable default argument detected',
        detail: 'Defaulting a parameter to `[]` or `{}` shares one object across calls. Prefer `= None` and initialize inside the function.',
      });
    }
    if (/\.pop\(\)/.test(trimmed) && !/if\s+not\s+\w+|len\(\w+\)/.test(trimmed)) {
      findings.push({
        severity: 'warning',
        title: 'Unguarded `.pop()` call',
        detail: 'Ensure the list is non-empty before calling `.pop()` to avoid `IndexError` on edge cases.',
      });
    }
    if (!/\breturn\b/.test(trimmed) && /\bdef\s+/.test(trimmed)) {
      findings.push({
        severity: 'info',
        title: 'No `return` statement found',
        detail: 'Functions without `return` evaluate to `None`. If automated checks test your return value, return the result instead of only printing.',
      });
    }
  } else {
    if (/\bvar\s+/.test(trimmed)) {
      findings.push({
        severity: 'info',
        title: 'Prefer `const` / `let` over `var`',
        detail: 'Block-scoped `const` and `let` prevent accidental hoisting and loop-closure bugs.',
      });
    }
    if (/[^=!]==[^=]/.test(trimmed)) {
      findings.push({
        severity: 'warning',
        title: 'Loose equality (`==`) detected',
        detail: 'Prefer strict equality (`===`) to avoid implicit type coercion bugs like `0 == ""`.',
      });
    }
    if (/\.sort\(\s*\)/.test(trimmed)) {
      findings.push({
        severity: 'warning',
        title: 'Default `.sort()` sorts lexicographically',
        detail: 'In JavaScript, `[10, 2].sort()` yields `[10, 2]`. Pass `(a, b) => a - b` for numeric sorting.',
      });
    }
    if (!/\breturn\b/.test(trimmed) && /\bfunction\b|=>/.test(trimmed)) {
      findings.push({
        severity: 'info',
        title: 'Check function return value',
        detail: 'Verify your function returns the computed value rather than logging it with `console.log`.',
      });
    }
  }

  if (findings.length === 0) {
    findings.push({
      severity: 'info',
      title: 'Structure looks clean',
      detail: 'No common syntax or edge-case traps detected. Run your function against test inputs to verify behavior.',
    });
  }

  return findings;
}
