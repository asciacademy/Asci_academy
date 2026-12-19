-- Additional courses & learning paths for ASCI Academy (modelled on supabase/seed_sample_course.sql).
-- Covers the remaining 5 topics in public.topics (web-development, programming, data-ai, cloud-devops, career-skills),
-- includes interactive quizzes and browser-runnable coding exercises, and creates 2 curated Learning Paths.
-- Owned by the first admin account; edit or delete any course from the course studio.
-- Run once after migrations (and optionally after seed_sample_course.sql). Re-running is safe and idempotent.

do $seed$
declare
  owner uuid := (select id from public.profiles where role = 'admin' order by created_at limit 1);
  c uuid;
  m1 uuid; m2 uuid; m3 uuid; m4 uuid;
  l uuid;
  qz uuid;
  qq uuid;
  p uuid;
begin
  if owner is null then raise exception 'No admin profile to own the seeded courses'; end if;

  -- =========================================================================
  -- 1. PROGRAMMING FUNDAMENTALS: Python for problem solving
  -- =========================================================================
  if not exists (select 1 from public.courses where slug = 'python-for-problem-solving') then
    insert into public.courses (slug, title, subtitle, description, topic_id, level, outcomes, prerequisites, instructor_id, status)
    values (
      'python-for-problem-solving',
      'Python for problem solving',
      'Variables, loops, functions, data structures and solving real coding problems in Python.',
      $md$Python is one of the clearest languages for learning how to break a problem into steps. You'll start with values and control flow, build reusable functions, work with lists and dictionaries, and test your solutions directly in the browser.

Every module ends with a hands-on exercise or checkpoint so you practice writing code, not just reading it.$md$,
      (select id from public.topics where slug = 'programming'),
      'beginner',
      array[
        'Store and transform text, numbers and booleans in Python',
        'Write conditionals and loops without off-by-one bugs',
        'Break logic into clean, testable functions',
        'Choose between lists, sets and dictionaries for fast lookups',
        'Solve beginner coding problems directly in the browser'
      ],
      array['No prior programming experience required', 'Curiosity to experiment and test small snippets'],
      owner,
      'published'
    ) returning id into c;

    insert into public.course_modules (course_id, title, position) values (c, 'Getting started with Python', 0) returning id into m1;
    insert into public.course_modules (course_id, title, position) values (c, 'Control flow and functions', 1) returning id into m2;
    insert into public.course_modules (course_id, title, position) values (c, 'Lists, dictionaries and strings', 2) returning id into m3;
    insert into public.course_modules (course_id, title, position) values (c, 'Checkpoint', 3) returning id into m4;

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
    (c, m1, 'How Python thinks: values, types and variables', 'reading', 0, 7, $md$## Values and types

Every piece of data in Python has a **type** that decides what you can do with it:

| Type | Example | Used for |
|---|---|---|
| `int` | `42`, `-7` | Whole numbers and counts |
| `float` | `3.14`, `0.5` | Measurements and decimals |
| `str` | `"ASCI"` | Text and names |
| `bool` | `True`, `False` | Decisions and flags |

## Variables are labels

```python
course_name = "Python Basics"
lessons_done = 3
total_lessons = 10
percent = (lessons_done / total_lessons) * 100
print(f"{course_name}: {percent:.0f}%")
```

Use lowercase words joined by underscores (`snake_case`) for variable names. Clear names save you from guessing what `x` meant a week later.

> Python is dynamically typed, which means a variable can point to any value—but keeping one consistent type per variable prevents subtle bugs.$md$),

    (c, m1, 'Input, strings and formatting', 'reading', 1, 8, $md$## Working with strings

Strings are sequences of characters. You can slice them, change case, split on spaces or check whether a word appears inside them:

```python
title = "  Git & GitHub basics  "
clean = title.strip().lower()      # "git & github basics"
words = clean.split()              # ["git", "&", "github", "basics"]
has_git = "git" in clean           # True
```

## Useful string methods

- `.strip()` removes leading and trailing whitespace.
- `.split(sep)` turns a string into a list of parts.
- `", ".join(items)` joins a list of strings back into one string.
- `f"Hello, {name}"` embeds values cleanly inside strings.$md$),

    (c, m2, 'Conditions and loops', 'reading', 0, 9, $md$## Making decisions with `if`, `elif`, `else`

```python
score = 82
if score >= 90:
    grade = "A"
elif score >= 70:
    grade = "B"
else:
    grade = "C"
```

Python uses **indentation** (4 spaces) to mark blocks—there are no curly braces.

## Repeating work with `for` and `while`

Use `for` when you know what you are looping over:

```python
nums = [2, 4, 6]
total = 0
for n in nums:
    total += n
```

Use `range(start, stop)` to loop a fixed number of times (`stop` is excluded):

```python
for i in range(1, 5):
    print(i)  # prints 1, 2, 3, 4
```$md$),

    (c, m2, 'Writing reusable functions', 'reading', 1, 8, $md$## Why functions matter

A function gives a name to a small piece of logic so you can reuse it and test it on its own:

```python
def is_passing(score, pass_mark=70):
    return score >= pass_mark

print(is_passing(75))       # True
print(is_passing(65, 60))   # True
```

## Return vs print

- `print()` displays text for a human to read and returns `None`.
- `return` hands a value back to the caller so other code—and automated tests—can use it.

> Always `return` the answer in coding exercises rather than printing it.$md$);

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m2, 'Practice: FizzBuzz classifier', 'code', 2, 12, $md$Write a Python function `classify(n)` that takes an integer `n` and returns:

- `"FizzBuzz"` if `n` is divisible by both `3` and `5`,
- `"Fizz"` if `n` is divisible by `3` only,
- `"Buzz"` if `n` is divisible by `5` only,
- `str(n)` otherwise.

Check the order of your `if` branches: test divisibility by both `3` and `5` first!$md$)
    returning id into l;

    insert into public.code_problems (lesson_id, language, function_name, starter_code, tests)
    values (
      l,
      'python',
      'classify',
      E'def classify(n):\n    # Return "FizzBuzz", "Fizz", "Buzz", or str(n)\n    pass\n',
      '[
        {"args":[15],"expected":"FizzBuzz"},
        {"args":[9],"expected":"Fizz"},
        {"args":[10],"expected":"Buzz"},
        {"args":[7],"expected":"7"},
        {"args":[30],"expected":"FizzBuzz"}
      ]'::jsonb
    );

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
    (c, m3, 'Lists and sets', 'reading', 0, 9, $md$## Ordered collections: `list`

```python
tasks = ["read", "code", "commit"]
tasks.append("push")
first = tasks[0]       # "read"
last = tasks[-1]       # "push"
```

## Unique collections: `set`

When order doesn't matter and you need fast membership checks (`x in seen`) or deduplication:

```python
tags = ["git", "python", "git", "sql"]
unique_tags = set(tags)       # {"git", "python", "sql"}
```

Checking `item in my_set` takes constant time on average, whereas `item in my_list` scans from the start.$md$),

    (c, m3, 'Dictionaries for counting and lookup', 'reading', 1, 10, $md$## Key-value maps: `dict`

Dictionaries pair each unique key with a value:

```python
counts = {}
for word in ["git", "sql", "git"]:
    counts[word] = counts.get(word, 0) + 1
# {"git": 2, "sql": 1}
```

`.get(key, default)` avoids a `KeyError` when a key hasn't been seen yet.

## Looping over a dictionary

```python
for word, n in counts.items():
    print(f"{word}: {n}")
```$md$);

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m3, 'Practice: Count word frequencies', 'code', 2, 15, $md$Write a Python function `word_counts(text)` that takes a string `text`, splits it on whitespace, normalises words to lowercase, and returns a dictionary mapping each word to how many times it appears.

For example, `word_counts("Code test code")` should return `{"code": 2, "test": 1}`.$md$)
    returning id into l;

    insert into public.code_problems (lesson_id, language, function_name, starter_code, tests)
    values (
      l,
      'python',
      'word_counts',
      E'def word_counts(text):\n    counts = {}\n    for word in text.lower().split():\n        # update counts\n        pass\n    return counts\n',
      '[
        {"args":["Code test code"],"expected":{"code":2,"test":1}},
        {"args":["git add git commit git push"],"expected":{"git":3,"add":1,"commit":1,"push":1}},
        {"args":[""],"expected":{}}
      ]'::jsonb
    );

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m4, 'Python fundamentals quiz', 'quiz', 0, 8, $md$Check your understanding of Python types, functions, lists and dictionaries before moving on.$md$)
    returning id into l;

    insert into public.quizzes (lesson_id, course_id, max_attempts, shuffle)
    values (l, c, null, false) returning id into qz;

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'single', 'What does `range(2, 6)` produce when converted to a list?', '[{"id":"a","text":"[2, 3, 4, 5, 6]"},{"id":"b","text":"[2, 3, 4, 5]"},{"id":"c","text":"[3, 4, 5, 6]"},{"id":"d","text":"[2, 4, 6]"}]'::jsonb, 0)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choice":"b"}'::jsonb, '`range(start, stop)` includes `start` and stops right before `stop`.');

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'multi', 'Which statements about Python dictionaries are true?', '[{"id":"a","text":"Keys must be unique"},{"id":"b","text":"counts.get(k, 0) avoids a KeyError if k is missing"},{"id":"c","text":"Dictionaries only allow integer keys"},{"id":"d","text":"You can iterate over keys and values with .items()"}]'::jsonb, 1)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choices":["a","b","d"]}'::jsonb, 'Dictionaries accept any hashable key (strings, numbers, tuples) and support `.get()` and `.items()`.');

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'short', 'Which keyword sends a value back from a function to its caller?', '[]'::jsonb, 2)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"accepted":["return"]}'::jsonb, '`return` exits the function and hands the value back to the caller.');
  end if;

  -- =========================================================================
  -- 2. WEB DEVELOPMENT: Modern HTML, CSS & JavaScript
  -- =========================================================================
  if not exists (select 1 from public.courses where slug = 'modern-html-css-and-javascript') then
    insert into public.courses (slug, title, subtitle, description, topic_id, level, outcomes, prerequisites, instructor_id, status)
    values (
      'modern-html-css-and-javascript',
      'Modern HTML, CSS & JavaScript',
      'Build semantic pages, responsive Flexbox and Grid layouts, and interactive browser logic.',
      $md$Every web app—whether plain static HTML or Next.js—still ships HTML, CSS and JavaScript to the browser.

This course builds your fundamentals in order: accessible document structure first, modern Flexbox and Grid layout second, and clean JavaScript functions third.$md$,
      (select id from public.topics where slug = 'web-development'),
      'beginner',
      array[
        'Structure accessible pages using semantic HTML landmarks',
        'Build responsive layouts with Flexbox and CSS Grid',
        'Use modern JavaScript arrays, objects and pure functions',
        'Avoid common layout overflow and specificity traps'
      ],
      array['A modern web browser', 'Any text editor (VS Code recommended)'],
      owner,
      'published'
    ) returning id into c;

    insert into public.course_modules (course_id, title, position) values (c, 'Semantic HTML structure', 0) returning id into m1;
    insert into public.course_modules (course_id, title, position) values (c, 'CSS layout: Flexbox & Grid', 1) returning id into m2;
    insert into public.course_modules (course_id, title, position) values (c, 'JavaScript fundamentals', 2) returning id into m3;
    insert into public.course_modules (course_id, title, position) values (c, 'Checkpoint', 3) returning id into m4;

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
    (c, m1, 'Landmarks, headings and accessible forms', 'reading', 0, 8, $md$## Meaning over `<div>` soup

Screen readers, keyboard users and search engines rely on semantic tags to understand a page:

```html
<header>
  <nav aria-label="Primary">...</nav>
</header>
<main>
  <article>
    <h1>Modern layouts</h1>
    <p>Start with clear structure.</p>
  </article>
</main>
<footer>...</footer>
```

## Rules of thumb

- Use one `<h1>` per page and don't skip heading levels (`h1` → `h2` → `h3`).
- Use `<button>` for actions and `<a href="...">` for navigation—never a clickable `<div>`.
- Pair every `<input>` with a `<label for="...">` so clicking the label focuses the input.$md$),

    (c, m1, 'The box model and responsive units', 'reading', 1, 7, $md$## Everything is a box

Every element has four layers from inside out: **content → padding → border → margin**.

Set `box-sizing: border-box` globally so `width` includes padding and border instead of growing unexpectedly:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

## Units that scale

| Unit | Relative to | Best for |
|---|---|---|
| `rem` | Root font size (`16px`) | Typography, spacing, padding |
| `%` / `fr` | Parent or Grid track | Fluid widths and columns |
| `px` | Device-independent pixels | `1px` borders and hairlines |

> Avoid fixed pixel widths on containers; prefer `max-width: 1200px; width: 100%;`.$md$),

    (c, m2, 'Flexbox for one-dimensional rows and columns', 'reading', 0, 9, $md$## When to use Flexbox

Use Flexbox when items flow along **one axis**—a navbar, button group, toolbar or card footer:

```css
.toolbar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}
```

## Key properties

- `gap` adds consistent space *between* items without messy margin hacks.
- `flex: 1` lets a child grow to fill leftover space.
- `min-width: 0` on a flex child allows long text inside it to truncate instead of overflowing.$md$),

    (c, m2, 'CSS Grid for two-dimensional page layouts', 'reading', 1, 10, $md$## Responsive grids without media-query boilerplate

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.25rem;
}
```

That single rule creates as many columns as fit cleanly at `260px` or wider, and stacks to 1 column on narrow phones.

## Flexbox vs Grid

- **Flexbox:** content-driven spacing along one direction.
- **Grid:** layout-driven rows *and* columns aligned across a whole section.$md$),

    (c, m3, 'JavaScript arrays, objects and map/filter', 'reading', 0, 9, $md$## Transforming data cleanly

Modern UI code spends most of its time transforming arrays of objects into what should appear on screen:

```javascript
const courses = [
  { title: 'Git basics', minutes: 80, published: true },
  { title: 'Draft notes', minutes: 15, published: false },
];

const totalMinutes = courses
  .filter((c) => c.published)
  .reduce((sum, c) => sum + c.minutes, 0);
```

## `const` by default

Use `const` unless you genuinely reassign the variable (`let`). Never use `var` in new code.$md$);

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m3, 'Practice: Filter and format course durations', 'code', 1, 12, $md$Write a JavaScript function `publishedMinutes(courses)` that takes an array of `{ title, minutes, published }` objects and returns the sum of `minutes` for items where `published === true`.

Treat missing `minutes` (`null` or `undefined`) as `0`.$md$)
    returning id into l;

    insert into public.code_problems (lesson_id, language, function_name, starter_code, tests)
    values (
      l,
      'javascript',
      'publishedMinutes',
      E'function publishedMinutes(courses) {\n  // Return total minutes of published courses\n  return 0;\n}\n',
      '[
        {"args":[[{"title":"Git","minutes":80,"published":true},{"title":"Draft","minutes":20,"published":false},{"title":"SQL","minutes":60,"published":true}]],"expected":140},
        {"args":[[{"title":"A","minutes":null,"published":true}]],"expected":0},
        {"args":[[]],"expected":0}
      ]'::jsonb
    );

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m4, 'HTML, CSS & JS quiz', 'quiz', 0, 8, $md$Review semantic HTML, Flexbox/Grid and JavaScript array helpers.$md$)
    returning id into l;

    insert into public.quizzes (lesson_id, course_id, max_attempts, shuffle)
    values (l, c, null, false) returning id into qz;

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'single', 'Which HTML element should you use to trigger an in-page action (such as submitting or opening a dialog)?', '[{"id":"a","text":"<div role=\"link\">"},{"id":"b","text":"<button type=\"button\">"},{"id":"c","text":"<span onclick=\"...\">"},{"id":"d","text":"<a href=\"#\">"}]'::jsonb, 0)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choice":"b"}'::jsonb, '`<button>` gives you keyboard support, focus management and proper semantics out of the box.');

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'multi', 'Which CSS practices prevent unexpected horizontal overflow?', '[{"id":"a","text":"Setting box-sizing: border-box"},{"id":"b","text":"Using max-width instead of fixed pixel widths on containers"},{"id":"c","text":"Adding min-width: 0 on flex children that contain long text"},{"id":"d","text":"Giving every element width: 100vw"}]'::jsonb, 1)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choices":["a","b","c"]}'::jsonb, '`100vw` includes the scrollbar width on desktop browsers and often *causes* horizontal overflow.');
  end if;

  -- =========================================================================
  -- 3. DATA & AI: SQL & data thinking
  -- =========================================================================
  if not exists (select 1 from public.courses where slug = 'sql-and-data-thinking') then
    insert into public.courses (slug, title, subtitle, description, topic_id, level, outcomes, prerequisites, instructor_id, status)
    values (
      'sql-and-data-thinking',
      'SQL & data thinking',
      'Query tables, filter and aggregate data, join relations and turn raw rows into answers.',
      $md$Whether you build backend services, dashboards or AI data pipelines, you eventually need to ask clear questions of relational data.

This course walks through `SELECT`, filtering, `GROUP BY`, joins and data sanity checks using everyday product tables.$md$,
      (select id from public.topics where slug = 'data-ai'),
      'beginner',
      array[
        'Filter, sort and paginate rows with SELECT, WHERE and ORDER BY',
        'Summarize metrics using COUNT, SUM, AVG and GROUP BY',
        'Combine related tables accurately with INNER and LEFT JOIN',
        'Spot duplicate-row traps when joining one-to-many tables'
      ],
      array['Basic familiarity with spreadsheets or tables'],
      owner,
      'published'
    ) returning id into c;

    insert into public.course_modules (course_id, title, position) values (c, 'Tables and SELECT basics', 0) returning id into m1;
    insert into public.course_modules (course_id, title, position) values (c, 'Aggregations and grouping', 1) returning id into m2;
    insert into public.course_modules (course_id, title, position) values (c, 'Joins and data pitfalls', 2) returning id into m3;
    insert into public.course_modules (course_id, title, position) values (c, 'Data check', 3) returning id into m4;

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
    (c, m1, 'Filtering and sorting with SELECT', 'reading', 0, 8, $md$## Reading rows clearly

```sql
select id, title, level
from courses
where status = 'published'
  and level in ('beginner', 'intermediate')
order by published_at desc
limit 20;
```

## Clauses in reading vs execution order

Although you write `SELECT` first, SQL logically evaluates:

1. `FROM` (pick the table)
2. `WHERE` (keep matching rows)
3. `SELECT` (choose columns)
4. `ORDER BY` and `LIMIT` (sort and slice)

> Always check `IS NULL` or `IS NOT NULL` instead of `= NULL`—in SQL, comparing anything to `NULL` with `=` evaluates to unknown.$md$),

    (c, m1, 'NULLs, DISTINCT and derived columns', 'reading', 1, 7, $md$## Handling missing values safely

Use `coalesce(a, b)` to supply a fallback when a column is `NULL`:

```sql
select title, coalesce(est_minutes, 0) as minutes
from lessons;
```

## Avoiding accidental duplicates

`select distinct topic_id from courses;` returns each unique `topic_id` once. Use `distinct` intentionally—if duplicates appear because of a bad join, fix the join rather than masking it.$md$),

    (c, m2, 'Summarizing with GROUP BY and HAVING', 'reading', 0, 9, $md$## Turning rows into metrics

```sql
select course_id,
       count(*) as lesson_count,
       sum(coalesce(est_minutes, 0)) as total_minutes
from lessons
group by course_id
having count(*) >= 5
order by total_minutes desc;
```

## `WHERE` vs `HAVING`

| Clause | Filters | Runs |
|---|---|---|
| `WHERE` | Individual rows | *Before* `GROUP BY` |
| `HAVING` | Grouped buckets | *After* `GROUP BY` |

Every non-aggregated column in `SELECT` must appear in `GROUP BY`.$md$),

    (c, m2, 'Conditional counts with FILTER / CASE', 'reading', 1, 8, $md$## Multiple metrics in one pass

Instead of running three separate queries, count subsets inside one `GROUP BY`:

```sql
select course_id,
       count(*) as total_lessons,
       count(*) filter (where kind = 'quiz') as quizzes,
       count(*) filter (where kind = 'code') as coding_exercises
from lessons
group by course_id;
```

In SQL dialects without `FILTER`, `sum(case when kind = 'quiz' then 1 else 0 end)` gives the same result.$md$),

    (c, m3, 'INNER JOIN vs LEFT JOIN', 'reading', 0, 10, $md$## Combining tables

```sql
select c.title, coalesce(t.name, 'Uncategorised') as topic
from courses c
left join topics t on t.id = c.topic_id
where c.status = 'published';
```

- **`INNER JOIN`** keeps only rows that match in *both* tables.
- **`LEFT JOIN`** keeps every row from the left table (`courses`), filling `NULL` on the right if there is no match.

> Putting a filter on the right-hand table inside `WHERE` (e.g. `where t.slug = 'data-ai'`) silently turns a `LEFT JOIN` into an `INNER JOIN`. Put optional match conditions in `ON` instead.$md$),

    (c, m3, 'Spotting the fan-out join trap', 'reading', 1, 8, $md$## Why totals suddenly double

Suppose a course has 4 modules and 10 enrollments. Joining `courses → course_modules → enrollments` produces `4 × 10 = 40` rows! Summing a column after that join multiplies it by 4.

## How to stay safe

Aggregate *before* joining, or use a CTE (`with ... as (...)`):

```sql
with lesson_totals as (
  select course_id, count(*) as lessons
  from lessons
  group by course_id
)
select c.title, coalesce(lt.lessons, 0) as lessons
from courses c
left join lesson_totals lt on lt.course_id = c.id;
```$md$);

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m4, 'Practice: Group rows by topic', 'code', 0, 12, $md$Write a Python function `group_minutes(rows)` that mimics SQL's `SELECT topic, SUM(minutes) FROM rows GROUP BY topic`.

`rows` is a list of dicts like `{"topic": "data-ai", "minutes": 15}`. Skip rows where `"minutes"` is `None`, and return a dict mapping each topic to its total minutes.$md$)
    returning id into l;

    insert into public.code_problems (lesson_id, language, function_name, starter_code, tests)
    values (
      l,
      'python',
      'group_minutes',
      E'def group_minutes(rows):\n    totals = {}\n    for row in rows:\n        # group by row["topic"] and sum non-None minutes\n        pass\n    return totals\n',
      '[
        {"args":[[{"topic":"data-ai","minutes":15},{"topic":"programming","minutes":20},{"topic":"data-ai","minutes":10}]],"expected":{"data-ai":25,"programming":20}},
        {"args":[[{"topic":"sql","minutes":null},{"topic":"sql","minutes":12}]],"expected":{"sql":12}},
        {"args":[[]],"expected":{}}
      ]'::jsonb
    );

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m4, 'SQL & data thinking quiz', 'quiz', 1, 8, $md$Test your grasp of `NULL`, `GROUP BY`, `HAVING` and `LEFT JOIN`.$md$)
    returning id into l;

    insert into public.quizzes (lesson_id, course_id, max_attempts, shuffle)
    values (l, c, null, false) returning id into qz;

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'single', 'Which clause filters grouped buckets *after* `GROUP BY` runs?', '[{"id":"a","text":"WHERE"},{"id":"b","text":"HAVING"},{"id":"c","text":"ORDER BY"},{"id":"d","text":"DISTINCT"}]'::jsonb, 0)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choice":"b"}'::jsonb, '`WHERE` filters individual rows before grouping; `HAVING` filters groups after aggregation.');

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'short', 'What SQL function returns the first non-NULL value from its arguments (e.g. turning NULL minutes into 0)?', '[]'::jsonb, 1)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"accepted":["coalesce","coalesce()"]}'::jsonb, '`coalesce(col, 0)` safely replaces `NULL` with a fallback value.');
  end if;

  -- =========================================================================
  -- 4. CLOUD & DEVOPS: Linux command line & Docker basics
  -- =========================================================================
  if not exists (select 1 from public.courses where slug = 'linux-command-line-and-containers') then
    insert into public.courses (slug, title, subtitle, description, topic_id, level, outcomes, prerequisites, instructor_id, status)
    values (
      'linux-command-line-and-containers',
      'Linux command line & Docker basics',
      'Navigate the shell, manage permissions and processes, and package apps with Docker.',
      $md$Most production apps run on Linux inside containers. Learning the shell and Docker removes the mystery around servers, deployments and "it works on my machine" bugs.

You'll cover filesystem navigation, permissions, pipes, environment variables and writing clean Dockerfiles.$md$,
      (select id from public.topics where slug = 'cloud-devops'),
      'intermediate',
      array[
        'Navigate filesystems, search logs and chain commands with pipes',
        'Read and set Unix file permissions safely',
        'Inspect running processes, ports and environment variables',
        'Write a clean Dockerfile and run containers locally'
      ],
      array['Comfort using a basic terminal (see Git & GitHub basics)'],
      owner,
      'published'
    ) returning id into c;

    insert into public.course_modules (course_id, title, position) values (c, 'Shell navigation & files', 0) returning id into m1;
    insert into public.course_modules (course_id, title, position) values (c, 'Permissions, pipes & processes', 1) returning id into m2;
    insert into public.course_modules (course_id, title, position) values (c, 'Containers with Docker', 2) returning id into m3;
    insert into public.course_modules (course_id, title, position) values (c, 'Ops readiness check', 3) returning id into m4;

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
    (c, m1, 'Essential shell navigation and inspection', 'reading', 0, 8, $md$## Moving fast in the terminal

```bash
pwd                 # print current directory
ls -la              # list all files including hidden (.env, .git)
cd project && ls    # move and list
cat README.md       # print short files
less app.log        # scroll large files (press q to quit)
```

## Finding files and text

```bash
find . -name "*.sql"          # locate files by name
grep -rn "ERROR" logs/        # search text inside files
```

> Tab-completion completes file and folder names—press `Tab` twice to see matches.$md$),

    (c, m1, 'Pipes, redirection and environment variables', 'reading', 1, 9, $md$## Connecting small tools with `|`

The pipe `|` sends the output of one command into the input of the next:

```bash
cat access.log | grep "500" | wc -l
```

- `>` overwrites a file; `>>` appends to it.
- `&&` runs the second command only if the first succeeds.

## Environment variables

Apps read secrets and config from environment variables rather than hard-coding them:

```bash
export PORT=3000
printenv PORT
```$md$),

    (c, m2, 'File permissions and executable scripts', 'reading', 0, 8, $md$## Reading `ls -l`

```text
-rwxr-xr-- 1 dev staff 412 Nov 20 start.sh
```

The 9 permission characters split into three groups of 3 (`r` read, `w` write, `x` execute):
- **Owner:** `rwx` (7)
- **Group:** `r-x` (5)
- **Others:** `r--` (4)

## Making a script runnable

```bash
chmod +x start.sh
./start.sh
```

> Avoid `chmod 777`—it makes files writable by every user on the system. Use `chmod +x` for scripts or `chmod 600` for private keys.$md$),

    (c, m2, 'Processes and listening ports', 'reading', 1, 7, $md$## What is running right now?

When a dev server says `Error: EADDRINUSE: address already in use :::3000`, another process already owns port `3000`.

```bash
ps aux | grep node      # find running node processes
lsof -i :3000           # see which PID holds port 3000 (macOS/Linux)
kill -15 <PID>          # ask the process to shut down cleanly
```

Use `kill -9 <PID>` only as a last resort if the process ignores `-15` (`SIGTERM`).$md$),

    (c, m3, 'Images vs containers and your first Dockerfile', 'reading', 0, 10, $md$## Image vs container

| Image | Container |
|---|---|
| A read-only blueprint (OS + runtime + app code) | A running instance of an image |
| Built once from a `Dockerfile` | Can be started, stopped and replaced anytime |

## A clean Node.js `Dockerfile`

```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]
```

Copying `package*.json` and running `npm ci` **before** `COPY . .` lets Docker cache your dependencies so code edits rebuild in seconds.

Don't forget a `.dockerignore` containing `node_modules`, `.git` and `.env*`.$md$),

    (c, m3, 'Running, inspecting and cleaning up containers', 'reading', 1, 8, $md$## Everyday Docker commands

```bash
docker build -t my-app .
docker run -d -p 3000:3000 --name web my-app
docker ps                  # list running containers
docker logs -f web         # follow live logs
docker exec -it web sh     # open a shell inside the container
docker stop web && docker rm web
```

`-p 3000:3000` maps `host_port:container_port`. If you omit `-p`, the app runs inside the container but can't be reached from your browser.$md$);

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m4, 'Linux & Docker quiz', 'quiz', 0, 8, $md$Check your knowledge of shell commands, permissions and Dockerfile caching.$md$)
    returning id into l;

    insert into public.quizzes (lesson_id, course_id, max_attempts, shuffle)
    values (l, c, null, false) returning id into qz;

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'single', 'Why do Dockerfiles copy `package*.json` and run `npm ci` *before* `COPY . .`?', '[{"id":"a","text":"Docker refuses to copy source code before package.json"},{"id":"b","text":"So Docker can reuse the cached dependency layer when only app source files change"},{"id":"c","text":"Because npm ci deletes the rest of the workspace"},{"id":"d","text":"To reduce the container port number"}]'::jsonb, 0)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choice":"b"}'::jsonb, 'Docker caches each instruction layer; keeping `COPY package*.json` + `RUN npm ci` ahead of `COPY . .` avoids reinstalling packages on every code edit.');

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'short', 'Which command marks `deploy.sh` as executable for you without opening permissions to everyone (`chmod ___ deploy.sh`)?', '[]'::jsonb, 1)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"accepted":["chmod +x deploy.sh","+x"]}'::jsonb, '`chmod +x deploy.sh` adds the execute bit cleanly.');
  end if;

  -- =========================================================================
  -- 5. CAREER SKILLS: Technical interviews & engineering portfolios
  -- =========================================================================
  if not exists (select 1 from public.courses where slug = 'technical-interviews-and-portfolios') then
    insert into public.courses (slug, title, subtitle, description, topic_id, level, outcomes, prerequisites, instructor_id, status)
    values (
      'technical-interviews-and-portfolios',
      'Technical interviews & engineering portfolios',
      'Write clear project READMEs, structure problem-solving explanations and prepare for coding interviews.',
      $md$Strong technical skills don't automatically turn into interview callbacks unless hiring teams can see how you think and what you've built.

This practical course covers proof-of-work portfolios, crisp engineering resumes, and a repeatable method for solving live coding questions.$md$,
      (select id from public.topics where slug = 'career-skills'),
      'beginner',
      array[
        'Turn class or side projects into credible portfolio pieces with clear READMEs',
        'Write concise, impact-focused resume bullets engineers respect',
        'Follow a structured 5-step approach in live coding interviews',
        'Communicate trade-offs, edge cases and complexity calmly'
      ],
      array['At least one small project or course repository you can improve'],
      owner,
      'published'
    ) returning id into c;

    insert into public.course_modules (course_id, title, position) values (c, 'Proof of work & GitHub profiles', 0) returning id into m1;
    insert into public.course_modules (course_id, title, position) values (c, 'Resumes engineers actually read', 1) returning id into m2;
    insert into public.course_modules (course_id, title, position) values (c, 'Approaching coding interviews', 2) returning id into m3;
    insert into public.course_modules (course_id, title, position) values (c, 'Readiness check', 3) returning id into m4;

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md) values
    (c, m1, 'What makes a project stand out on GitHub', 'reading', 0, 8, $md$## Reviewers spend 60 seconds on your repo

Hiring engineers rarely clone every candidate's repository—they open the `README.md` first. Make those 60 seconds count:

1. **One-line pitch:** what the project does and who it is for.
2. **Screenshot or short demo:** show the UI or CLI output right away.
3. **How to run locally:** 3–5 copy-pasteable commands.
4. **Architecture & trade-offs:** why you chose your database, caching or layout, and what you'd improve next.

## Pin 3–4 strong projects

A small, finished, well-documented project beats ten half-started clones.$md$),

    (c, m1, 'Writing commits and issues that show engineering maturity', 'reading', 1, 6, $md$## Your commit history tells a story

Compare:
- `fix`, `stuff`, `final2`
- `Fix pagination off-by-one on empty search results`

Clean commits, a `.gitignore` without `node_modules/`, and zero committed `.env` secrets immediately signal someone who is ready to join a real team.$md$),

    (c, m2, 'Writing impact-focused resume bullets', 'reading', 0, 8, $md$## Formula: Action + What you built + Result or Scope

| Weak | Strong |
|---|---|
| Worked on backend APIs using Node.js | Built REST endpoints for course enrolment and quiz grading with PostgreSQL RLS |
| Made a portfolio website | Shipped a responsive Next.js portfolio scoring 98+ Lighthouse Performance |

Keep your resume to **one page** for internships and early-career roles, use reverse-chronological order, and include clickable links to your GitHub, live demos and certificates.$md$),

    (c, m3, 'The 5-step live coding interview loop', 'reading', 0, 9, $md$## Never jump straight to typing

1. **Clarify:** confirm input types, empty inputs, duplicates and constraints.
2. **Work an example:** trace a small input by hand to catch hidden edge cases.
3. **State an approach:** start with a clear brute-force idea, then optimize with a map, set or two pointers.
4. **Write clean code:** pick readable names and talk through what each block does.
5. **Test aloud:** walk through normal, empty and boundary cases before saying you're done.

> Thinking out loud turns an interview from a silent test into a collaborative pairing session.$md$);

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m3, 'Practice: Two Sum indices', 'code', 1, 15, $md$A classic interview warm-up: write a JavaScript function `twoSum(nums, target)` that returns the pair of zero-based indices `[i, j]` (`i < j`) whose values add up to `target`.

Assume each test case has exactly one valid solution, and aim for `O(n)` time using a `Map` or plain object rather than nested loops.$md$)
    returning id into l;

    insert into public.code_problems (lesson_id, language, function_name, starter_code, tests)
    values (
      l,
      'javascript',
      'twoSum',
      E'function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    // check if (target - nums[i]) is in seen\n  }\n  return [];\n}\n',
      '[
        {"args":[[2,7,11,15],9],"expected":[0,1]},
        {"args":[[3,2,4],6],"expected":[1,2]},
        {"args":[[3,3],6],"expected":[0,1]}
      ]'::jsonb
    );

    insert into public.lessons (course_id, module_id, title, kind, position, est_minutes, body_md)
    values (c, m4, 'Portfolio & interview quiz', 'quiz', 0, 6, $md$Review what reviewers look for in READMEs, resumes and coding interviews.$md$)
    returning id into l;

    insert into public.quizzes (lesson_id, course_id, max_attempts, shuffle)
    values (l, c, null, false) returning id into qz;

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'single', 'What should you do *first* right after an interviewer states a coding problem?', '[{"id":"a","text":"Immediately write the fastest code you remember"},{"id":"b","text":"Clarify constraints, edge cases and trace a small example"},{"id":"c","text":"Ask for the optimal Big-O complexity"},{"id":"d","text":"Skip edge cases until the end"}]'::jsonb, 0)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choice":"b"}'::jsonb, 'Clarifying constraints and walking through an example prevents solving the wrong problem.');

    insert into public.quiz_questions (quiz_id, course_id, kind, prompt_md, options, position)
    values (qz, c, 'multi', 'Which items belong near the top of a strong project README?', '[{"id":"a","text":"A one-line description of what the project does"},{"id":"b","text":"A screenshot or demo output"},{"id":"c","text":"Copy-pasteable steps to run it locally"},{"id":"d","text":"Your API keys and .env secrets"}]'::jsonb, 1)
    returning id into qq;
    insert into public.quiz_answer_keys (question_id, course_id, answer, explanation_md)
    values (qq, c, '{"choices":["a","b","c"]}'::jsonb, 'Never commit or paste real secrets into a README.');
  end if;

  -- =========================================================================
  -- 6. LEARNING PATHS (tying courses together)
  -- =========================================================================
  if not exists (select 1 from public.paths where slug = 'software-craft-foundations') then
    insert into public.paths (slug, title, subtitle, description, sequential, status)
    values (
      'software-craft-foundations',
      'Software Craft Foundations',
      'Go from zero to building and shipping clean web & Python projects with Git.',
      $md$Start with version control, build solid problem-solving habits in Python, and learn how modern HTML, CSS and JavaScript fit together in the browser.$md$,
      false,
      'published'
    ) returning id into p;

    insert into public.path_courses (path_id, course_id, position)
    select p, id, pos from (values
      ('git-and-github-basics', 0),
      ('python-for-problem-solving', 1),
      ('modern-html-css-and-javascript', 2)
    ) as v(slug, pos)
    join public.courses c on c.slug = v.slug
    on conflict do nothing;
  end if;

  if not exists (select 1 from public.paths where slug = 'backend-and-career-starter') then
    insert into public.paths (slug, title, subtitle, description, sequential, status)
    values (
      'backend-and-career-starter',
      'Data, Cloud & Career Starter',
      'Learn SQL, Linux & Docker, and turn your projects into interview-ready proof.',
      $md$Pair practical data querying and container workflows with the GitHub portfolio and interview habits hiring teams look for.$md$,
      false,
      'published'
    ) returning id into p;

    insert into public.path_courses (path_id, course_id, position)
    select p, id, pos from (values
      ('git-and-github-basics', 0),
      ('sql-and-data-thinking', 1),
      ('linux-command-line-and-containers', 2),
      ('technical-interviews-and-portfolios', 3)
    ) as v(slug, pos)
    join public.courses c on c.slug = v.slug
    on conflict do nothing;
  end if;
end
$seed$;
