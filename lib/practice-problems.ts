import type { TestCase } from './run-code';

export interface PracticeProblemItem {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  topic: 'Python' | 'JavaScript' | 'DSA' | 'Algorithms';
  language: 'python' | 'javascript';
  fn: string;
  statement: string;
  constraints: string[];
  sampleInput: string;
  sampleOutput: string;
  hint: string;
  starter: string;
  cases: TestCase[];
  courseSlug: string;
  courseTitle: string;
  lessonId?: string;
  solved?: boolean;
}

export const PRACTICE_PROBLEMS: PracticeProblemItem[] = [
  {
    id: 'word-counts',
    title: 'Word Frequency Counter',
    difficulty: 'Beginner',
    topic: 'Python',
    language: 'python',
    fn: 'word_counts',
    statement:
      'Write a Python function `word_counts(text)` that takes a string `text`, splits it on whitespace, normalizes words to lowercase, and returns a dictionary mapping each word to how many times it appears.',
    constraints: ['0 <= len(text) <= 10,000', 'Split on arbitrary whitespace via `.split()`', 'Case-insensitive counting'],
    sampleInput: '"Code test code"',
    sampleOutput: '{"code": 2, "test": 1}',
    hint: 'Use `counts[w] = counts.get(w, 0) + 1` inside a `for word in text.split():` loop after calling `.lower()`.',
    starter: `def word_counts(text):
    counts = {}
    for raw in text.split():
        word = raw.lower()
        counts[word] = counts.get(word, 0) + 1
    return counts`,
    cases: [
      { args: ['Code test code'], expected: { code: 2, test: 1 } },
      { args: [''], expected: {} },
      { args: ['ASCI python PYTHON'], expected: { asci: 1, python: 2 } },
    ],
    courseSlug: 'python-for-problem-solving',
    courseTitle: 'Python for problem solving',
  },
  {
    id: 'fizzbuzz-classify',
    title: 'FizzBuzz Classifier',
    difficulty: 'Beginner',
    topic: 'Python',
    language: 'python',
    fn: 'classify',
    statement:
      'Write a Python function `classify(n)` that takes an integer `n` and returns `"FizzBuzz"` if divisible by both 3 and 5, `"Fizz"` if divisible by 3, `"Buzz"` if divisible by 5, or `str(n)` otherwise.',
    constraints: ['-10^6 <= n <= 10^6', 'Always return a string'],
    sampleInput: '15',
    sampleOutput: '"FizzBuzz"',
    hint: 'Check divisibility by 15 (both 3 and 5) before checking 3 or 5 individually.',
    starter: `def classify(n):
    if n % 15 == 0:
        return "FizzBuzz"
    if n % 3 == 0:
        return "Fizz"
    if n % 5 == 0:
        return "Buzz"
    return str(n)`,
    cases: [
      { args: [15], expected: 'FizzBuzz' },
      { args: [9], expected: 'Fizz' },
      { args: [10], expected: 'Buzz' },
      { args: [7], expected: '7' },
    ],
    courseSlug: 'python-for-problem-solving',
    courseTitle: 'Python for problem solving',
  },
  {
    id: 'two-sum',
    title: 'Two Sum Indices',
    difficulty: 'Intermediate',
    topic: 'DSA',
    language: 'javascript',
    fn: 'twoSum',
    statement:
      'Write a JavaScript function `twoSum(nums, target)` that returns the pair of zero-based indices `[i, j]` (`i < j`) whose values add up to `target`. Aim for O(n) time using a `Map`.',
    constraints: ['2 <= nums.length <= 10^4', 'Exactly one valid pair exists per test case', 'Do not reuse the same index twice'],
    sampleInput: 'nums = [2, 7, 11, 15], target = 9',
    sampleOutput: '[0, 1]',
    hint: 'Store `seen.set(nums[i], i)` after checking if `seen.has(target - nums[i])`.',
    starter: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
    cases: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { args: [[3, 2, 4], 6], expected: [1, 2] },
      { args: [[3, 3], 6], expected: [0, 1] },
    ],
    courseSlug: 'technical-interviews-and-portfolios',
    courseTitle: 'Technical interviews & portfolios',
  },
  {
    id: 'published-minutes',
    title: 'Filter & Sum Course Durations',
    difficulty: 'Beginner',
    topic: 'JavaScript',
    language: 'javascript',
    fn: 'publishedMinutes',
    statement:
      'Write a JavaScript function `publishedMinutes(courses)` that takes an array of `{ title, minutes, published }` objects and returns the sum of `minutes` for items where `published === true`. Treat missing `minutes` as `0`.',
    constraints: ['0 <= courses.length <= 500', 'Ignore items where published !== true', 'Handle null or undefined minutes safely'],
    sampleInput: '[{ title: "Git", minutes: 30, published: true }, { title: "Draft", minutes: 45, published: false }]',
    sampleOutput: '30',
    hint: 'Chain `.filter((c) => c.published === true)` with `.reduce((sum, c) => sum + (c.minutes ?? 0), 0)`.',
    starter: `function publishedMinutes(courses) {
  return courses
    .filter((c) => c.published === true)
    .reduce((sum, c) => sum + (c.minutes ?? 0), 0);
}`,
    cases: [
      { args: [[{ title: 'Git', minutes: 30, published: true }, { title: 'Draft', minutes: 45, published: false }]], expected: 30 },
      { args: [[{ title: 'Py', minutes: null, published: true }, { title: 'SQL', minutes: 20, published: true }]], expected: 20 },
      { args: [[]], expected: 0 },
    ],
    courseSlug: 'modern-html-css-and-javascript',
    courseTitle: 'Modern HTML, CSS & JavaScript',
  },
  {
    id: 'balanced-brackets',
    title: 'Balanced Brackets Validator',
    difficulty: 'Intermediate',
    topic: 'Algorithms',
    language: 'python',
    fn: 'is_balanced',
    statement:
      'Given a string `s` containing only `(`, `)`, `[`, `]`, `{`, and `}`, return `True` if every opening bracket is closed in the right order, and `False` otherwise.',
    constraints: ['0 <= len(s) <= 10^4', 'Only bracket characters appear in s', 'O(n) time and O(n) space'],
    sampleInput: '"([]{})"',
    sampleOutput: 'True',
    hint: 'Push opening brackets onto a list stack; when seeing a closing bracket, check `if not stack` before popping.',
    starter: `def is_balanced(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in pairs.values():
            stack.append(ch)
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
    return len(stack) == 0`,
    cases: [
      { args: ['([]{})'], expected: true },
      { args: ['([)]'], expected: false },
      { args: [']'], expected: false },
      { args: [''], expected: true },
    ],
    courseSlug: 'python-for-problem-solving',
    courseTitle: 'Python for problem solving',
  },
  {
    id: 'max-subarray',
    title: 'Maximum Subarray Sum (Kadane)',
    difficulty: 'Advanced',
    topic: 'DSA',
    language: 'javascript',
    fn: 'maxSubArray',
    statement:
      'Given a non-empty integer array `nums`, find the contiguous subarray with the largest sum and return its sum in O(n) time.',
    constraints: ['1 <= nums.length <= 10^4', '-10^4 <= nums[i] <= 10^4', 'Handles all-negative arrays cleanly'],
    sampleInput: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]',
    sampleOutput: '6',
    hint: 'Initialize both `best` and `cur` to `nums[0]`, then update `cur = Math.max(nums[i], cur + nums[i])`.',
    starter: `function maxSubArray(nums) {
  let cur = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}`,
    cases: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { args: [[1]], expected: 1 },
      { args: [[-5, -2, -9]], expected: -2 },
    ],
    courseSlug: 'technical-interviews-and-portfolios',
    courseTitle: 'Technical interviews & portfolios',
  },
];
