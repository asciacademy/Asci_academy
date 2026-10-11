import { getTutorialTrack } from "./tutorials"

export interface LanguageTrack {
  slug: string
  name: string
  shortLabel: string
  description: string
  color: string
  category: "language" | "web" | "tool"
  tutorialHref: string
  practiceHref: string
  courseHref: string | null
  lessonCount: number
  exampleCount: number
  topics: string[]
}

type TrackDefinition = Pick<LanguageTrack, "slug" | "name" | "shortLabel" | "description" | "color" | "category" | "topics">

const TRACKS: TrackDefinition[] = [
  { slug: "python", name: "Python", shortLabel: "Py", description: "Start with readable code, useful calculations, memory bindings, and build into production async services.", color: "#306998", category: "language", topics: ["Variables & Name Bindings", "Memory & id()", "Type Annotations", "CPython Internals", "Control Flow & Decisions", "Data Structures", "Asyncio Concurrency", "FastAPI Microservices"] },
  { slug: "c", name: "C", shortLabel: "C", description: "Understand typed values, explicit memory layouts, control flow, and strict array boundaries.", color: "#485A80", category: "language", topics: ["Types & Memory", "printf & stdio", "Conditions & Branching", "Arrays & Bounds", "Pointers & Addresses", "Stack vs Heap", "Structs & Memory Layout", "Manual Memory (malloc/free)"] },
  { slug: "cpp", name: "C++", shortLabel: "C++", description: "Build high-performance systems with streams, typed functions, standard-library vectors, and RAII.", color: "#245D9C", category: "language", topics: ["Streams & std::cout", "Typed Functions & Signatures", "Vectors & STL Containers", "Loops & Iterators", "RAII & Lifetimes", "Classes & OOP", "Memory References (&)", "Smart Pointers (unique_ptr)"] },
  { slug: "java", name: "Java", shortLabel: "Java", description: "Practice clear static types, Boolean logic, JVM bytecode architecture, and enterprise OOP.", color: "#A64523", category: "language", topics: ["Types & Primitives", "Boolean Logic & Conditions", "Arrays & Collections", "Methods & Signatures", "JVM Architecture & Bytecode", "OOP & Encapsulation", "Exception Handling", "Maven & Packaging"] },
  { slug: "javascript", name: "JavaScript", shortLabel: "JS", description: "Learn modern web interactivity through variable bindings, arrow functions, DOM events, and async flows.", color: "#806000", category: "web", topics: ["Variables (let/const)", "Template Strings", "Conditions & Ternaries", "Array map & filter", "Arrow Functions", "DOM Events", "Async/Await & Promises", "ES6+ Modules"] },
  { slug: "typescript", name: "TypeScript", shortLabel: "TS", description: "Give JavaScript data rigorous contracts with static types, object interfaces, generics, and narrowing.", color: "#27609A", category: "web", topics: ["Types & Interfaces", "Functions & Signatures", "Objects & Contracts", "Unions & Narrowing", "Generics & Constraints", "Utility Types (Partial/Pick)", "Type Guards", "TSConfig & Compilation"] },
  { slug: "html", name: "HTML", shortLabel: "HTML", description: "Structure accessible, semantic web documents with meaningful headings, links, forms, and metadata.", color: "#B24421", category: "web", topics: ["Document Structure", "Links & Navigation", "Lists & Tables", "Semantic HTML5", "Accessible Forms", "Meta Tags & SEO", "Media & Audio/Video", "ARIA Roles & A11y"] },
  { slug: "css", name: "CSS", shortLabel: "CSS", description: "Style responsive interfaces using the cascade, box model, Flexbox alignment, and CSS Grid layouts.", color: "#6145A4", category: "web", topics: ["Selectors & Specificity", "Cascade & Inheritance", "Box Model & Spacing", "Flexbox Alignment", "CSS Grid Layouts", "Responsive Media Queries", "Custom Properties (Vars)", "Animations & Transitions"] },
  { slug: "react", name: "React", shortLabel: "React", description: "Compose reactive interfaces from components, props, hooks, state, and Next.js Server Components.", color: "#08758C", category: "web", topics: ["Components & JSX", "Props & Contracts", "State (useState)", "List Keys & Reconciliation", "Effects (useEffect)", "Custom Hooks", "Server Components (RSC)", "Next.js App Router"] },
  { slug: "sql", name: "SQL", shortLabel: "SQL", description: "Query relational databases with filtering, multi-table JOINs, aggregations, B-Tree indexes, and ACID guarantees.", color: "#36725F", category: "tool", topics: ["SELECT & Projections", "WHERE Filtering", "ORDER BY & Pagination", "GROUP BY & Aggregations", "Table JOINs (Inner/Left)", "Subqueries & CTEs", "B-Tree Indexes", "ACID Transactions"] },
  { slug: "go", name: "Go", shortLabel: "Go", description: "Write clean, concurrent cloud systems with typed declarations, slices, interfaces, and goroutines.", color: "#08778A", category: "language", topics: ["Declarations & Short Syntax", "Loops (for)", "Slices & Arrays", "Functions & Multiple Returns", "Structs & Composition", "Implicit Interfaces", "Goroutines & Channels", "gRPC & Microservices"] },
  { slug: "rust", name: "Rust", shortLabel: "Rust", description: "Build crash-proof systems with ownership, borrowing, lifetime tracking, and fearless async concurrency.", color: "#8C4A2F", category: "language", topics: ["Bindings & let", "Mutability (mut)", "Expressions & Blocks", "Borrowing & References", "Ownership & Move Semantics", "Borrow Checker", "Enums & Pattern Matching", "Tokio Async Runtime"] },
  { slug: "c-sharp", name: "C#", shortLabel: "C#", description: "Architect robust enterprise applications with modern C# 13, .NET 9, LINQ queries, and ASP.NET Core.", color: "#6F3D9C", category: "language", topics: [".NET 9 Runtime", "Interpolation & Strings", "Conditions & Pattern Matching", "Lists & Generic Collections", "LINQ Query Expressions", "Classes & Records", "Async/Await Tasks", "ASP.NET Core Web APIs"] },
  { slug: "php", name: "PHP", shortLabel: "PHP", description: "Build scalable web backends with typed PHP 8.4 syntax, associative arrays, PDO security, and Laravel MVC.", color: "#5A609C", category: "web", topics: ["Variables & Types", "Arrays & Associative Hashmaps", "foreach Iterations", "Functions & Return Types", "OOP & PHP 8.4 Classes", "Composer Dependencies", "PDO & Database Security", "Laravel MVC Architecture"] },
]

/** Counts come from published lesson objects, never an estimated curriculum size. */
export const LEARNING_LANGUAGES: LanguageTrack[] = TRACKS.map((track) => {
  const lessons = getTutorialTrack(track.slug)?.lessons ?? []
  return {
    ...track,
    tutorialHref: `/tutorials/${track.slug}`,
    practiceHref: `/practice?language=${track.slug}`,
    courseHref: `/courses?language=${track.slug}`,
    lessonCount: lessons.length,
    exampleCount: lessons.filter((lesson) => Boolean(lesson.example)).length,
  }
})

export function getLearningLanguage(slug: string): LanguageTrack | undefined {
  return LEARNING_LANGUAGES.find((language) => language.slug === slug)
}
