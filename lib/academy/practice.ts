export type PracticeDifficulty = "Easy" | "Medium" | "Hard"
export interface PracticeTestCase { input: unknown[]; expected: unknown; isHidden?: boolean }
interface ExerciseBase {
  slug: string
  title: string
  language: string
  difficulty: PracticeDifficulty
  topic: string
  description: string
}
export interface CodeExercise extends ExerciseBase {
  mode: "code"
  functionName: string
  starterCode: string
  testCases: PracticeTestCase[]
  constraints: string
  hint: string
}
export interface PredictionExercise extends ExerciseBase {
  mode: "prediction"
  snippet: string
  prompt: string
  answer: string
  explanation: string
  example: string
}
export interface CatalogExercise extends ExerciseBase { mode: "catalog"; catalogId: string }
export type PracticeExercise = CodeExercise | PredictionExercise | CatalogExercise

function code(
  slug: string, title: string, topic: string, description: string, signature: string,
  cases: [unknown[], unknown][], constraints: string, hint: string, difficulty: PracticeDifficulty = "Easy",
): CodeExercise {
  return {
    slug, title, topic, description, difficulty, language: "javascript", mode: "code",
    functionName: signature.split("(")[0], starterCode: `function ${signature} {\n  // Return your answer here.\n}`,
    testCases: cases.map(([input, expected], index) => ({ input, expected, isHidden: index >= 2 })), constraints, hint,
  }
}

/** Original, bounded beginner exercises. First two cases are the worked examples. */
export const BEGINNER_CODE_EXERCISES: CodeExercise[] = [
  code("snack-budget", "Snack budget", "Arithmetic", "Return the money left after buying count snacks at price coins each. A negative result means you are over budget.", "snackBudget(budget, price, count)", [ [[20, 3, 4], 8], [[5, 4, 2], -3], [[0, 5, 0], 0], [[100, 7, 6], 58] ], "Inputs are integers from 0 to 1,000.", "Multiply price by count before subtracting from budget."),
  code("minutes-to-clock", "Minutes to a clock", "Arithmetic", "Convert minutes since midnight into a 24-hour HH:MM string, including leading zeros.", "minutesToClock(minutes)", [ [[75], "01:15"], [[0], "00:00"], [[1439], "23:59"], [[600], "10:00"], [[9], "00:09"] ], "minutes is an integer from 0 to 1,439.", "Use division for hours and remainder for minutes; pad each to two characters."),
  code("parcel-label", "Choose a parcel label", "Conditionals", "Return 'small' for weights up to 2 kg, 'medium' for weights over 2 and up to 10 kg, and 'large' for heavier parcels.", "parcelLabel(weight)", [ [[2], "small"], [[7], "medium"], [[10], "medium"], [[11], "large"], [[0.5], "small"] ], "weight is a positive number no greater than 100.", "Check the smallest boundary first, including its endpoint."),
  code("count-rainy-days", "Count rainy days", "Arrays", "Return how many daily rainfall readings are strictly greater than zero.", "countRainyDays(readings)", [ [[[0, 4, 0, 2]], 2], [[[]], 0], [[[0, 0]], 0], [[[1, 2, 3]], 3], [[[0.2, 0]], 1] ], "0–100 non-negative readings.", "Keep a counter and increment it only for positive readings."),
  code("warm-greetings", "Warm greetings", "Strings", "Trim whitespace from a name and return 'Hello, NAME!'. If the trimmed name is empty, greet 'friend'. Keep the original letter case.", "warmGreeting(name)", [ [[" Mira "], "Hello, Mira!"], [["  "], "Hello, friend!"], [["Jo"], "Hello, Jo!"], [[""], "Hello, friend!"] ], "name is a string of up to 100 characters.", "Use trim(), then choose the fallback before building the greeting."),
  code("sum-even-tickets", "Sum even tickets", "Loops", "Return the sum of the even ticket numbers in an array. Negative even numbers also count.", "sumEvenTickets(tickets)", [ [[[1, 2, 3, 4]], 6], [[[-4, -1, 6]], 2], [[[]], 0], [[[1, 3, 5]], 0], [[[0, 2, 2]], 4] ], "0–100 integers, each between -1,000 and 1,000.", "A number is even when its remainder after division by 2 is zero."),
  code("longest-label", "Find the longest label", "Strings", "Return the longest label. When lengths tie, return the first one. Return an empty string when there are no labels.", "longestLabel(labels)", [ [[["tea", "coffee", "milk"]], "coffee"], [[["cat", "dog"]], "cat"], [[[]], ""], [[["", "a"]], "a"] ], "0–100 ASCII labels, each up to 100 characters.", "Replace your best label only when the new label is strictly longer."),
  code("clamp-volume", "Keep volume in range", "Conditionals", "Clamp a requested volume to the inclusive range 0–100. Values already inside the range stay unchanged.", "clampVolume(volume)", [ [[120], 100], [[-5], 0], [[45], 45], [[0], 0], [[100], 100] ], "volume is an integer from -1,000 to 1,000.", "Handle the lower and upper boundaries separately."),
  code("running-distance", "Running distance totals", "Arrays", "Return a new array of cumulative distances. At each position, include that day and every earlier day.", "runningDistance(distances)", [ [[[2, 3, 1]], [2, 5, 6]], [[[]], []], [[[0, 5, 0]], [0, 5, 5]], [[[4]], [4]] ], "0–100 non-negative integer distances.", "Maintain a running total, pushing the updated total after each reading."),
  code("unique-stops", "Remove repeated stops", "Arrays", "Return unique bus stop names in the order they first appear. Comparisons are case-sensitive.", "uniqueStops(stops)", [ [[["Park", "Lake", "Park"]], ["Park", "Lake"]], [[["A", "a", "A"]], ["A", "a"]], [[[]], []], [[["Home", "Home"]], ["Home"]] ], "0–100 stop names, each up to 50 characters.", "A Set remembers which stop names have already appeared."),
  code("word-frequency", "Count words on a notice", "Objects", "Split text on whitespace and count each word case-insensitively. Return an object mapping words to counts. An empty notice returns {}.", "wordFrequency(text)", [ [["Tea tea coffee"], { tea: 2, coffee: 1 }], [["  "], {}], [["A\nB a"], { a: 2, b: 1 }], [["hello"], { hello: 1 }] ], "Up to 500 ASCII letters and whitespace characters; no punctuation.", "Trim first, lowercase each word, and increment its stored count.", "Medium"),
  code("longest-study-streak", "Longest study streak", "Loops", "Return the longest consecutive run of true values in a daily study log. A false value breaks the streak.", "longestStudyStreak(days)", [ [[[true, true, false, true]], 2], [[[false, false]], 0], [[[]], 0], [[[true, true, true]], 3], [[[true, false, true, true, true, false]], 3] ], "0–366 boolean values.", "Track both the current streak and the best streak seen so far."),
]

function prediction(
  language: string, slug: string, title: string, topic: string, snippet: string,
  answer: string, explanation: string, example: string, prompt = "What is the exact output?",
): PredictionExercise {
  return { language, slug, title, topic, mode: "prediction", difficulty: "Easy", snippet, answer, explanation, example, prompt,
    description: "Trace a short example, write your prediction, then compare it with an explained answer. No compiler or execution credit is used." }
}

export const PREDICTION_EXERCISES: PredictionExercise[] = [
  prediction("python", "python-basket-slice", "Trace a basket slice", "Arrays", 'basket = ["pear", "lime", "plum", "fig"]\nprint(basket[1:3])', "['lime', 'plum']", "Slices include the start index (1) and exclude the stop index (3). Python prints this list using quoted strings.", "For [10, 20, 30], the slice [0:2] is [10, 20]."),
  prediction("c", "c-integer-sharing", "Share whole pieces", "Arithmetic", '#include <stdio.h>\nint main(void) {\n  int pieces = 17, people = 5;\n  printf("%d %d", pieces / people, pieces % people);\n  return 0;\n}', "3 2", "Integer division gives 3 whole pieces per person. The remainder is 2.", "With 14 pieces and 4 people, the output would be 3 2."),
  prediction("cpp", "cpp-vector-size", "Track a growing vector", "Arrays", '#include <iostream>\n#include <vector>\nint main() {\n  std::vector<int> scores{4, 7};\n  scores.push_back(9);\n  std::cout << scores.size() << " " << scores[1];\n}', "3 7", "push_back appends one element, so the vector has size 3. The zero-based element at index 1 is still 7.", "For a vector {2, 5}, size() is 2 and the element at index 0 is 2."),
  prediction("java", "java-string-length", "Measure a trimmed name", "Strings", 'class Main {\n  public static void main(String[] args) {\n    String name = "  Mira ";\n    System.out.println(name.trim().length());\n  }\n}', "4", "trim removes the surrounding spaces; Mira contains four characters.", '" Jo ".trim().length() evaluates to 2.'),
  prediction("typescript", "typescript-optional-name", "Read an optional name", "Conditionals", 'type Profile = { name?: string };\nconst profile: Profile = {};\nconsole.log(profile.name ?? "Guest");', "Guest", "The missing property is undefined. Nullish coalescing uses Guest for null or undefined.", 'If name were "Mira", the output would be Mira.'),
  prediction("html", "html-accessible-label", "Connect a form label", "Forms", '<label for="email">Email address</label>\n<input id="email" type="email" name="contact">', "email", "The label's for value matches the input's id, not its name or type. This association lets users activate the field by clicking its label.", 'A label with for="city" needs an input with id="city".', "Which id connects the label to its input? Enter just the id."),
  prediction("css", "css-border-box", "Measure a border-box card", "Layout", '.card {\n  box-sizing: border-box;\n  width: 200px;\n  padding: 20px;\n  border: 2px solid;\n}', "156px", "border-box includes padding and borders inside width. Content width is 200 − 40 − 4 = 156px.", "A 100px border-box with 10px padding and no border has an 80px content width.", "What is the content width? Include px."),
  prediction("react", "react-greeting-prop", "Follow a greeting prop", "Components", 'function Greeting({ name = "friend" }) {\n  return <p>Hello, {name}!</p>;\n}\n// Render:\n<Greeting name="Mira" />', "Hello, Mira!", "The supplied name prop is Mira, so the default friend is not used. The paragraph renders Hello, Mira!.", "Rendering <Greeting /> without a name displays Hello, friend!.", "What text appears in the paragraph?"),
  prediction("sql", "sql-stock-filter", "Filter a stock list", "Queries", '-- stock(name, quantity) contains:\n-- (\'Tea\', 0), (\'Rice\', 4), (\'Soap\', 2)\nSELECT name FROM stock\nWHERE quantity >= 2\nORDER BY name;', "Rice\nSoap", "Rice and Soap meet the quantity condition. ORDER BY name lists Rice before Soap.", "WHERE quantity = 0 would return Tea.", "Which names are returned? Enter one name per line, in order."),
  prediction("go", "go-loop-total", "Trace a Go loop", "Loops", 'package main\nimport "fmt"\nfunc main() {\n  total := 0\n  for i := 1; i <= 3; i++ { total += i }\n  fmt.Println(total)\n}', "6", "The loop adds 1, then 2, then 3. The total is 6.", "If the upper bound were 2, the total would be 3."),
  prediction("rust", "rust-mutable-count", "Update a mutable count", "Variables", 'fn main() {\n    let mut count = 2;\n    count += 3;\n    println!("{}", count);\n}', "5", "mut permits reassignment. Adding 3 to 2 stores 5, which println! displays.", "Starting at 1 and adding 4 would also produce 5."),
  prediction("c-sharp", "c-sharp-array-count", "Read an array length", "Arrays", 'using System;\nclass Program {\n  static void Main() {\n    string[] colors = { "blue", "green", "gold" };\n    Console.WriteLine(colors.Length);\n  }\n}', "3", "Length reports the number of elements in the array, which is three.", 'An array containing only "blue" has Length 1.'),
  prediction("php", "php-name-join", "Join a PHP greeting", "Strings", '<?php\n$name = "Mira";\necho "Hi, " . $name . "!";', "Hi, Mira!", "The dot operator concatenates strings. Spaces and punctuation come from the literal strings.", 'Using $name = "Jo" would print Hi, Jo!.'),
]

// Only inspected, non-placeholder entries from the existing catalog are advertised.
export const EXISTING_PRACTICE_EXERCISES: CatalogExercise[] = [
  { slug: "input-output", catalogId: "425", title: "The number bridge", language: "javascript", difficulty: "Easy", topic: "Arithmetic", mode: "catalog", description: "Add two sensor readings and return their combined value. From the existing DSA basics catalog." },
  { slug: "two-sum", catalogId: "37", title: "Find two matching prices", language: "javascript", difficulty: "Easy", topic: "Arrays", mode: "catalog", description: "Return the two distinct indices whose values add up to the target, in ascending index order. Each input has exactly one pair. From the existing DSA catalog." },
]

export const PRACTICE_EXERCISES: PracticeExercise[] = [...BEGINNER_CODE_EXERCISES, ...PREDICTION_EXERCISES, ...EXISTING_PRACTICE_EXERCISES]
export const PRACTICE_TOPICS = [...new Set(PRACTICE_EXERCISES.map(exercise => exercise.topic))].sort()

export function getPracticeExercise(slug: string): PracticeExercise | null {
  return PRACTICE_EXERCISES.find(exercise => exercise.slug === slug || (exercise.mode === "catalog" && exercise.catalogId === slug)) ?? null
}

export function filterPracticeExercises(
  filters: { query?: string; language?: string; difficulty?: string; topic?: string; status?: string },
  solvedSlugs?: Set<string>
) {
  const query = (filters.query ?? "").trim().toLowerCase()
  return PRACTICE_EXERCISES.filter(exercise => {
    if (filters.language && exercise.language !== filters.language) return false
    if (filters.difficulty && exercise.difficulty !== filters.difficulty) return false
    if (filters.topic && exercise.topic !== filters.topic) return false
    if (query && !`${exercise.title} ${exercise.description} ${exercise.topic} ${exercise.language}`.toLowerCase().includes(query)) return false
    if (filters.status && solvedSlugs) {
      const isSolved = solvedSlugs.has(exercise.slug)
      if (filters.status === "Solved" && !isSolved) return false
      if (filters.status === "Unsolved" && isSolved) return false
    }
    return true
  })
}

export function checkPrediction(answer: string, expected: string): boolean {
  return answer.replace(/\r\n/g, "\n").trim() === expected.replace(/\r\n/g, "\n").trim()
}
