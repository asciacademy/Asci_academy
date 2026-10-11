import type { CurriculumCourse } from "@/lib/curriculum-data"

export interface CourseFilters {
  q?: string
  language?: string
  category?: string
  level?: string
  access?: string
}

const languageTerms: Record<string, string[]> = {
  python: ["python", "python3"], c: ["c"], cpp: ["cpp", "c++"], java: ["java"],
  javascript: ["javascript", "js"], typescript: ["typescript", "ts"],
  html: ["html", "html5"], css: ["css", "css3", "tailwind"], react: ["react", "reactjs"],
  sql: ["sql", "mysql", "postgresql", "postgres", "sqlite"],
  go: ["go", "golang"], rust: ["rust"], "c-sharp": ["c#", "csharp", "c-sharp"], php: ["php"],
}

export function courseLessonCount(course: CurriculumCourse) {
  return new Set(course.modules.flatMap(module => module.lessons.map(lesson => lesson.id))).size
}

export function filterAcademyCourses(courses: CurriculumCourse[], filters: CourseFilters) {
  const query = (filters.q ?? "").trim().toLowerCase().slice(0, 120)
  return courses.filter(course => {
    const searchable = `${course.title} ${course.description} ${course.category} ${course.tools.join(" ")}`.toLowerCase()
    if (query && !searchable.includes(query)) return false
    if (filters.language) {
      const terms = Object.hasOwn(languageTerms, filters.language) ? languageTerms[filters.language] : undefined
      if (!terms) return false
      // Token equality matters: C must not match CSS, Java must not match JavaScript, and C must not match C#.
      const normalized = `${course.title} ${course.slug} ${course.tools.join(" ")}`
        .toLowerCase()
        .replace(/\bc-sharp\b/g, "csharp")
        .replace(/\bc#\b/g, "csharp")
      const tokens = normalized.split(/[^a-z0-9+#]+/)
      if (!terms.some(term => tokens.includes(term))) return false
    }
    if (filters.category && course.category.toLowerCase() !== filters.category.toLowerCase()) return false
    if (filters.level && course.level !== filters.level) return false
    if (filters.access === "free" && course.is_premium) return false
    if (filters.access === "premium" && !course.is_premium) return false
    return true
  })
}
