export interface CourseBridgeCard {
  title: string
  track: string
  weeks: string
  hours: string
  description: string
  href: string
  learnHref: string
  directConnection: string
  directConnectionDetail: string
  directConnectionSub: string
  isMasterTrack?: boolean
}

export interface ConceptTab {
  id: string
  title: string
  summary: string
  diagram: string
  explanation: string
  codeSnippet: string
}

export interface CurriculumPart {
  part: string
  title: string
  chapters: Array<{
    num: number
    title: string
    href: string
    active?: boolean
    tag?: string
  }>
}

export interface LanguageBridgeConfig {
  intro: string
  connectedCourses: CourseBridgeCard[]
  tabs: ConceptTab[]
  syllabusParts?: CurriculumPart[]
}

export const LANGUAGE_BRIDGE_CONFIGS: Record<string, LanguageBridgeConfig> = {
  python: {
    intro:
      "This introductory tutorial covers fundamental syntax. In the ASCI Academy production curriculum, these concepts connect directly into CPython virtual machine mechanics, memory profiling, and high-concurrency backend engineering.",
    connectedCourses: [
      {
        title: "Production Python Engineering",
        track: "ASCI Master Track",
        weeks: "12 Weeks",
        hours: "50 Hours",
        description:
          "Deep dive into CPython internals, bytecode compilation, memory allocation (ob_refcnt), asyncio event loops, the Global Interpreter Lock (GIL), and enterprise microservices.",
        href: "/courses/python",
        learnHref: "/courses/python/learn",
        directConnection: "Direct Lesson Connection",
        directConnectionDetail: "Chapter 1 · Lesson 1.2: Variables as Name Bindings & Reference Pointers",
        directConnectionSub: "Covers pointer aliasing, id() heap inspection, shallow vs deep copying, and bytecode disassembly (dis.dis).",
        isMasterTrack: true,
      },
      {
        title: "Python for Data Science, AI & Development",
        track: "AI & Systems Track",
        weeks: "10 Weeks",
        hours: "50 Hours",
        description:
          "Master modern Python 3.12 syntax, type contracts, Walrus operators (':='), functional streaming generators, and REST microservices powered by FastAPI & Pydantic.",
        href: "/courses/python-ai",
        learnHref: "/courses/python-ai/learn",
        directConnection: "Direct Module Connection",
        directConnectionDetail: "Module 1 · Lesson 1.1: Modern Python Type Hints & Annotations",
        directConnectionSub: "Covers static type checking with Mypy, generics, dataclass contracts, and schema validation.",
        isMasterTrack: false,
      },
    ],
    tabs: [
      {
        id: "memory-binding",
        title: "1. Name Bindings vs Containers",
        summary: "Variables in Python do not hold bytes; they are label pointers to Heap PyObjects.",
        diagram: `[Stack: Symbol Table]               [Heap: CPython Memory]
┌──────────────────┐               ┌─────────────────────────────────┐
│ reader ──────────┼──────────────>│ PyUnicodeObject ("Mira")       │
│                  │               │ ├── ob_refcnt: 2                │
│ reader_alias ────┼──────────────>│ └── ob_sval: "Mira"             │
├──────────────────┤               └─────────────────────────────────┘
│ pages_read ──────┼──────────────>┌─────────────────────────────────┐
│                  │               │ PyLongObject (20)               │
│                  │               │ ├── ob_refcnt: 1                │
│                  │               │ └── ob_digit: [20]              │
└──────────────────┘               └─────────────────────────────────┘`,
        explanation:
          "When you execute `pages_read = 12` and then `pages_read += 8`, Python evaluates 12 + 8 on the right first, creates the integer object 20 in Heap memory, and moves the label `pages_read` to point to 20. The original integer 12 is left untouched (integers are immutable in Python).",
        codeSnippet: `# Demonstrating pointer aliasing vs distinct objects
a: list[int] = [10, 20]
b: list[int] = a  # 'b' points to the EXACT same memory address

b.append(30)
print(f"a: {a}")  # Output: [10, 20, 30] (mutated!)
print(f"a is b? {a is b}")  # True: identical id()`,
      },
      {
        id: "identity-equality",
        title: "2. Identity (is) vs Equality (==)",
        summary: "id() reveals virtual memory address; 'is' checks pointer identity, '==' checks value.",
        diagram: `Expression        Check Performed                      Example (a=[1], b=[1])
─────────────────────────────────────────────────────────────────────────────
a == b            Calls a.__eq__(b) (value check)      True (contents match)
a is b            Checks id(a) == id(b) (pointer)      False (distinct heaps)
id(a)             Returns memory address in CPython    140283948291008`,
        explanation:
          "CPython optimizes small integers in [-5, 256] by caching them at startup as immortal singletons. Thus, `x = 100; y = 100; x is y` evaluates to True. However, larger numbers or mutable collections allocate independent Heap objects where `==` is True but `is` is False.",
        codeSnippet: `# Small integer caching vs new heap allocations
x = 250
y = 250
print(f"x is y: {x is y}")  # True (small int cache singleton)

big_1 = 1000_000
big_2 = 1000_000
print(f"big_1 is big_2: {big_1 is big_2}")  # False (distinct Heap objects)
print(f"big_1 == big_2: {big_1 == big_2}")  # True (equal numerical value)`,
      },
      {
        id: "type-annotations",
        title: "3. PEP 484 Type Annotations",
        summary: "Write self-documenting code with Python 3.12 syntax and static type safety.",
        diagram: `Variable Type Hints             Collection Type Hints (3.9+)      Callable Type Hints
─────────────────────────────────────────────────────────────────────────────────────────
name: str = "ASCI"              numbers: list[int] = [1, 2]       def add(x: int, y: int) -> int:
pages: int = 20                 lookup: dict[str, float] = {}         return x + y
ratio: float = 0.40             tags: set[str] = {"py", "ai"}     
is_valid: bool = True           coord: tuple[int, int] = (10, 20) def fetch() -> str | None:`,
        explanation:
          "Type annotations do not slow down Python execution because the CPython interpreter ignores them at runtime. However, static analyzers like Mypy and IDE language servers inspect them before runtime to catch invalid types, missing attributes, and NonePointer-style defects.",
        codeSnippet: `from typing import Optional

def calculate_pace(pages: int, minutes: int) -> float:
    """Calculates reading speed with strict type contracts."""
    if minutes <= 0:
        raise ValueError("Duration must be positive")
    return round(pages / (minutes / 60.0), 2)

pace: float = calculate_pace(pages=20, minutes=30)
print(f"Reading pace: {pace} pages/hour") # 40.0 pages/hour`,
      },
      {
        id: "f-string-spec",
        title: "4. f-String Format Specifiers",
        summary: "Master the Python format specification mini-language for professional output.",
        diagram: `Specifier       Description                       Input Value      Formatted Output
───────────────────────────────────────────────────────────────────────────────────
:03d            Zero-pad integer to 3 digits      12               012
:.2f            Float to 2 decimal places         3.14159          3.14
:.1%            Format fraction as percentage     0.428            42.8%
:,              Thousands comma separator         1000000          1,000,000
:<15            Left-aligned with padding         "Python"         "Python         "
:>15            Right-aligned with padding        "Python"         "         Python"
!r              Invoke repr() instead of str()    "Mira"           "'Mira'"`,
        explanation:
          "Formatted string literals (`f'...'`) evaluate directly in C bytecode via the FORMAT_VALUE opcode. The colon ':' introduces the format specifier, enabling clean alignment, numeric rounding, and data display without manual string manipulation.",
        codeSnippet: `learner: str = "Mira"
score: float = 0.875
total_points: int = 12500

print(f"Learner: {learner!r}")
print(f"Score:   {score:.1%}")
print(f"Points:  {total_points:,}")
print(f"Padded:  {total_points:08d}")
# Output:
# Learner: 'Mira'
# Score:   87.5%
# Points:  12,500
# Padded:  00012500`,
      },
    ],
  },

  c: {
    intro:
      "This introductory tutorial covers fundamental C syntax. In the ASCI C Programming Masterclass, these concepts scale into pointers, manual heap allocation (malloc/free), cache line alignment, and system calls.",
    connectedCourses: [
      {
        title: "C Programming Masterclass",
        track: "Systems & Firmware Track",
        weeks: "6 Weeks",
        hours: "30 Hours",
        description:
          "Learn C from scratch the simple way: data types, memory addresses, pointer arithmetic, struct alignment, and buffer boundary safety with zero confusing jargon.",
        href: "/courses/c",
        learnHref: "/courses/c/learn",
        directConnection: "Core Systems Module",
        directConnectionDetail: "Chapter 3 · Lesson 3.1: Pointers and Memory Addresses",
        directConnectionSub: "Visualizes pointer dereferencing, heap vs stack layouts, and pointer arithmetic.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "c-pointers",
        title: "1. Pointers & Memory Addresses",
        summary: "Pointers hold raw virtual memory addresses; dereferencing access stored bytes.",
        diagram: `[Variable: x] (int, 4 bytes)          [Pointer: ptr] (pointer, 8 bytes)
Address: 0x7ffd58a2e104              Address: 0x7ffd58a2e108
Value:   42                          Value:   0x7ffd58a2e104
┌──────────────────────────┐         ┌──────────────────────────┐
│ 0x00 0x00 0x00 0x2A      │<────────┼ 0x7ffd58a2e104           │
└──────────────────────────┘         └──────────────────────────┘`,
        explanation:
          "In C, variables are named locations in hardware RAM. The address-of operator '&' extracts the memory location. The dereference operator '*' reads or writes the bytes at that exact address.",
        codeSnippet: `#include <stdio.h>

int main(void) {
    int value = 42;
    int *ptr = &value; // ptr stores the address of value

    printf("Value:   %d\\n", *ptr);  // Dereference: 42
    printf("Address: %p\\n", (void*)ptr);

    *ptr = 100; // Mutates original value via memory address
    printf("Updated: %d\\n", value); // 100
    return 0;
}`,
      },
      {
        id: "c-malloc",
        title: "2. Heap Allocation (malloc / free)",
        summary: "Stack memory is scoped; heap memory persists until explicitly freed.",
        diagram: `Memory Segment    Lifetime                    Allocation Cost     Boundary Risk
─────────────────────────────────────────────────────────────────────────────
Stack             Function call scope         Zero (SP register)  Stack overflow
Heap              Manual (malloc -> free)     Allocator search    Memory leak / UAF
Data (.bss/.data) Program lifetime            Static load         Read-only violations`,
        explanation:
          "Stack allocation is fast and managed automatically by the compiler. Dynamic data whose size is known only at runtime must be allocated on the Heap with malloc() and freed when done.",
        codeSnippet: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = malloc(5 * sizeof(int));
    if (arr == NULL) return 1; // Always check for allocation failure

    for (int i = 0; i < 5; i++) arr[i] = (i + 1) * 10;
    printf("Element 2: %d\\n", arr[2]); // 30

    free(arr); // Prevent memory leaks
    arr = NULL; // Prevent dangling pointer
    return 0;
}`,
      },
      {
        id: "c-struct-padding",
        title: "3. Struct Memory Layout & Padding",
        summary: "Compilers pad struct members to align with CPU architecture word boundaries.",
        diagram: `Struct Member Order: char a (1B), int b (4B), char c (1B)
Offset:  0   1   2   3   4   5   6   7   8   9  10  11
Bytes:  [a] [P] [P] [P] [      b      ] [c] [P] [P] [P]  -> Total: 12 Bytes!
        ([P] = Padding bytes inserted for 4-byte alignment)`,
        explanation:
          "CPUs read memory efficiently in 4-byte or 8-byte word blocks. Ordering struct fields from largest to smallest minimizes padding waste and maximizes CPU L1 cache utilization.",
        codeSnippet: `#include <stdio.h>

struct Efficient {
    int id;      // 4 bytes (offset 0)
    char code;   // 1 byte  (offset 4)
    char pad[3]; // 3 bytes padding -> Total: 8 bytes
};

int main(void) {
    printf("Size of struct: %zu bytes\\n", sizeof(struct Efficient));
    return 0;
}`,
      },
      {
        id: "c-bitwise",
        title: "4. Bitwise Flags & Bitmasks",
        summary: "Manipulate hardware flags and pack multiple Booleans into a single byte.",
        diagram: `Operation       Syntax      Example (A=0b1010, B=0b1100)     Result
─────────────────────────────────────────────────────────────────────────────
AND (mask)      A & B       0b1010 & 0b1100                  0b1000 (8)
OR (set)        A | B       0b1010 | 0b1100                  0b1110 (14)
XOR (toggle)    A ^ B       0b1010 ^ 0b1100                  0b0110 (6)
Shift Left      A << 1      0b1010 << 1                      0b10100 (20)`,
        explanation:
          "Operating systems and embedded microcontrollers use bitwise flags to configure device registers and network protocols with microsecond efficiency.",
        codeSnippet: `#define FLAG_READ    (1 << 0) // 0b0001
#define FLAG_WRITE   (1 << 1) // 0b0010
#define FLAG_EXECUTE (1 << 2) // 0b0100

int main(void) {
    int perms = FLAG_READ | FLAG_WRITE; // 0b0011
    int can_write = (perms & FLAG_WRITE) != 0;
    return can_write ? 0 : 1;
}`,
      },
    ],
  },

  cpp: {
    intro:
      "This tutorial introduces C++ fundamentals. In the ASCI C++ Masterclass, you explore modern C++20 features: smart pointers, RAII, move semantics, and template metaprogramming.",
    connectedCourses: [
      {
        title: "C++ Systems Programming Masterclass",
        track: "High-Performance Systems",
        weeks: "8 Weeks",
        hours: "40 Hours",
        description:
          "Build ultra-fast, robust software using modern C++20: RAII, smart pointers (unique_ptr, shared_ptr), standard vectors, move semantics, and templates.",
        href: "/courses/cpp",
        learnHref: "/courses/cpp/learn",
        directConnection: "Modern C++ Core",
        directConnectionDetail: "Chapter 2 · Lesson 2.2: Memory Management & RAII Idiom",
        directConnectionSub: "Eliminate manual free() calls using deterministic destructor cleanup.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "cpp-raii",
        title: "1. RAII & Smart Pointers",
        summary: "Resource Acquisition Is Initialization: scope exit deterministically triggers cleanup.",
        diagram: `Scope Entry: std::unique_ptr<Socket> sock = std::make_unique<Socket>()
  ├── Allocates heap buffer & opens OS file descriptor
Scope Execution: Use socket safely (exceptions can occur)
Scope Exit: Automatic Destructor invocation -> socket closed & memory freed!`,
        explanation:
          "RAII guarantees zero memory leaks and zero dangling handles, even when functions exit early or throw exceptions. Modern C++ favors std::unique_ptr for exclusive ownership.",
        codeSnippet: `#include <iostream>
#include <memory>

struct Resource {
    Resource() { std::cout << "Acquired\\n"; }
    ~Resource() { std::cout << "Destroyed\\n"; } // Called automatically!
};

void run() {
    auto ptr = std::make_unique<Resource>();
} // Destructor runs HERE on scope exit`,
      },
      {
        id: "cpp-vector",
        title: "2. std::vector Memory Mechanics",
        summary: "Contiguous heap buffer with geometric doubling capacity reallocation.",
        diagram: `size: 3, capacity: 4 (no allocation needed on 4th push)
┌──────────┬──────────┬──────────┬──────────┐
│ item[0]  │ item[1]  │ item[2]  │ [empty]  │ -> Contiguous Heap Memory
└──────────┴──────────┴──────────┴──────────┘`,
        explanation:
          "std::vector maintains contiguous elements in memory for maximum cache line prefetching. When size exceeds capacity, it allocates a new buffer of 1.5x or 2x size and moves elements.",
        codeSnippet: `#include <iostream>
#include <vector>

int main() {
    std::vector<int> numbers;
    numbers.reserve(100); // Pre-allocate to avoid reallocations!
    numbers.push_back(10);
    numbers.push_back(20);
    std::cout << "Size: " << numbers.size() << ", Cap: " << numbers.capacity() << "\\n";
    return 0;
}`,
      },
      {
        id: "cpp-move",
        title: "3. Move Semantics (std::move)",
        summary: "Steal internal heap buffers from temporary objects without deep copying.",
        diagram: `Copy: Allocates new buffer + deep-copies all 10,000 bytes (Slow)
Move: Swaps internal pointer (8 bytes) & nulls source pointer (Instant)`,
        explanation:
          "Move semantics (introduced in C++11) enable zero-copy transfers of large containers and unique resources using rvalue references (T&&).",
        codeSnippet: `#include <vector>
#include <utility>

std::vector<int> source = {1, 2, 3, 4, 5};
std::vector<int> destination = std::move(source); 
// source is now empty, destination owns the heap buffer directly!`,
      },
      {
        id: "cpp-templates",
        title: "4. Templates & Type Deduction",
        summary: "Compile-time code generation for zero-overhead generic algorithms.",
        diagram: `Template Definition: template <typename T> T max(T a, T b)
Compile Time:
  max(10, 20)       -> Generates specialized int version in assembly
  max(3.14, 2.71)   -> Generates specialized double version in assembly`,
        explanation:
          "Unlike runtime polymorphism (virtual methods with vtables), C++ templates are instantiated at compile time, allowing compilers to inline functions and eliminate dispatch overhead.",
        codeSnippet: `template <typename T>
T clamp(T val, T low, T high) {
    return (val < low) ? low : (val > high) ? high : val;
}

int a = clamp(15, 0, 10);      // Deduct T as int -> 10
double b = clamp(0.5, 0.0, 1.0); // Deduct T as double -> 0.5`,
      },
    ],
  },

  java: {
    intro:
      "This tutorial covers Java fundamentals. In the ASCI Java Enterprise & DSA Masterclass, you explore JVM memory architecture, Generics type erasure, and multithreading.",
    connectedCourses: [
      {
        title: "Java DSA & Enterprise Systems",
        track: "Backend & Systems",
        weeks: "12 Weeks",
        hours: "60 Hours",
        description:
          "Master Java 21: JVM memory model (Heap/Stack/Metaspace), Garbage Collection, Generics, Concurrent Collections, and cracking technical interviews.",
        href: "/courses/dsa-java-cracking-interview",
        learnHref: "/courses/dsa-java-cracking-interview/learn",
        directConnection: "JVM Architecture Module",
        directConnectionDetail: "Chapter 1 · Lesson 1.3: JVM Memory Layout & Reference Types",
        directConnectionSub: "Covers Young Generation, Tenured Space, and GC reachability analysis.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "java-jvm",
        title: "1. JVM Memory Model (Stack vs Heap)",
        summary: "Stack frames hold primitive locals; Heap stores all new class instances.",
        diagram: `[Thread Stack Frame]               [JVM Heap Space]
┌───────────────────────┐          ┌──────────────────────────────────┐
│ int count = 10        │          │ User object instance             │
│ User ref ─────────────┼─────────>│ ├── String name ("Alice")         │
└───────────────────────┘          │ └── int id = 101                 │
                                   └──────────────────────────────────┘`,
        explanation:
          "Every thread has its own Stack with function call frames. All objects instantiated with 'new' live in the shared Heap, managed by the Garbage Collector.",
        codeSnippet: `public class MemoryDemo {
    public static void main(String[] args) {
        int primitiveAge = 25; // Primitive stored in Stack frame
        String userName = new String("Dev"); // Reference on Stack, Object in Heap
        System.out.println(userName);
    }
}`,
      },
      {
        id: "java-equals",
        title: "2. Identity (==) vs Equality (.equals)",
        summary: "== checks if references point to the same memory address; .equals() checks content.",
        diagram: `Expression            Check Performed                Result (s1="Hi", s2=new String("Hi"))
──────────────────────────────────────────────────────────────────────────────────────────
s1 == s2              Memory reference check         false (different heap addresses)
s1.equals(s2)         Character content check        true (values identical)`,
        explanation:
          "In Java, never compare Strings or complex objects with == unless you specifically want to know if both references point to the exact same memory instance.",
        codeSnippet: `String a = new String("ASCI");
String b = new String("ASCI");

System.out.println(a == b);      // false (distinct Heap objects)
System.out.println(a.equals(b));  // true (identical string characters)`,
      },
      {
        id: "java-generics",
        title: "3. Generics & Type Erasure",
        summary: "Compile-time type safety: JVM bytecode erases type parameters to Object/Bound.",
        diagram: `Java Source Code:       List<String> list = new ArrayList<>();
Bytecode (Erasure):     List list = new ArrayList(); (Casts inserted by compiler)`,
        explanation:
          "Java Generics provide compile-time safety without runtime JVM overhead. Type erasure ensures complete backward compatibility with legacy Java bytecode.",
        codeSnippet: `import java.util.ArrayList;
import java.util.List;

List<String> tags = new ArrayList<>();
tags.add("java");
// tags.add(123); // Compiler error: prevents invalid types!
String tag = tags.get(0); // Automatic compiler cast`,
      },
      {
        id: "java-virtual-threads",
        title: "4. Virtual Threads (Project Loom)",
        summary: "Lightweight threads managed by the JVM runtime, scaling to millions of concurrent tasks.",
        diagram: `Platform Thread (OS Kernel): Heavy (1MB stack), limited to ~5,000 threads
Virtual Thread (JVM M:N):     Light (few KB), scales to 1,000,000+ threads`,
        explanation:
          "Java 21 Virtual Threads allow writing simple synchronous blocking code that the JVM multiplexes over a small pool of carrier OS kernel threads.",
        codeSnippet: `try (var executor = java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {
    executor.submit(() -> {
        System.out.println("Running on virtual thread: " + Thread.currentThread());
    });
}`,
      },
    ],
  },

  javascript: {
    intro:
      "This tutorial covers JavaScript basics. In the ASCI Modern Fullstack JavaScript Masterclass, you explore the V8 engine, Event Loop microtasks, and asynchronous concurrency.",
    connectedCourses: [
      {
        title: "Modern Fullstack JavaScript Masterclass",
        track: "Web Platform & Fullstack",
        weeks: "8 Weeks",
        hours: "40 Hours",
        description:
          "Master modern ECMAScript: V8 Call Stack & Event Loop, closures, prototypes, asynchronous Promises, DOM manipulation, and Node.js backend runtimes.",
        href: "/courses/javascript",
        learnHref: "/courses/javascript/learn",
        directConnection: "Runtime Engine Module",
        directConnectionDetail: "Chapter 2 · Lesson 2.1: The Event Loop & Concurrency Model",
        directConnectionSub: "Visualizes the Call Stack, Microtask queue (Promises), and Macrotask queue.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "js-eventloop",
        title: "1. V8 Event Loop & Microtasks",
        summary: "Single-threaded execution with non-blocking async I/O via microtask and macrotask queues.",
        diagram: `[Call Stack] -> [Microtasks (Promises/queueMicrotask)] -> [Macrotasks (setTimeout)]
Priority: All microtasks drain completely before the next macrotask is processed!`,
        explanation:
          "JavaScript executes code synchronously on one call stack. When async tasks complete, Promise resolutions queue into Microtasks, which execute before timers.",
        codeSnippet: `console.log("1: Synchronous");

setTimeout(() => console.log("4: Macrotask (Timer)"), 0);

Promise.resolve().then(() => console.log("3: Microtask (Promise)"));

console.log("2: Synchronous");
// Output: 1 -> 2 -> 3 -> 4`,
      },
      {
        id: "js-closures",
        title: "2. Closures & Lexical Scope",
        summary: "Inner functions preserve access to outer variables even after the outer function returns.",
        diagram: `Function outer() returns inner()
Heap retains outer's Lexical Environment because inner() holds a reference to it.`,
        explanation:
          "Closures power encapsulation, factory functions, and modern React hooks. They allow functions to carry state without global variables.",
        codeSnippet: `function createCounter() {
    let count = 0; // Enclosed private variable
    return () => ++count;
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2`,
      },
      {
        id: "js-prototypes",
        title: "3. Prototype Chain & Inheritance",
        summary: "Objects inherit properties via an internal [[Prototype]] link (__proto__).",
        diagram: `Child Object -> Parent Prototype -> Object.prototype -> null`,
        explanation:
          "JavaScript uses prototypal inheritance rather than classical inheritance. Class syntax is syntactic sugar over prototype delegation.",
        codeSnippet: `const animal = { eats: true };
const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(rabbit.jumps); // true (own property)
console.log(rabbit.eats);  // true (delegated up prototype chain!)`,
      },
      {
        id: "js-async-await",
        title: "4. Async/Await & Error Handling",
        summary: "Syntactic sugar over Promises providing clean sequential asynchronous code.",
        diagram: `async function fetch() -> Returns Promise -> await pauses until settled`,
        explanation:
          "async/await allows asynchronous code to be written with try/catch blocks, eliminating callback hell and complex promise chaining.",
        codeSnippet: `async function loadData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
        return await response.json();
    } catch (err) {
        console.error("Fetch failed:", err.message);
    }
}`,
      },
    ],
  },

  typescript: {
    intro:
      "This tutorial covers TypeScript fundamentals. In the ASCI Production TypeScript Masterclass, you explore type narrowing, discriminated unions, and utility types.",
    connectedCourses: [
      {
        title: "Production TypeScript Architecture",
        track: "Enterprise Frontend & Node",
        weeks: "8 Weeks",
        hours: "45 Hours",
        description:
          "Enterprise TypeScript: structural subtyping, discriminated unions, generic constraints, mapped types, and strict compiler configs for bulletproof codebases.",
        href: "/courses/typescript",
        learnHref: "/courses/typescript/learn",
        directConnection: "Type Systems Module",
        directConnectionDetail: "Chapter 1 · Lesson 1.2: Discriminated Unions & Exhaustive Checks",
        directConnectionSub: "Guarantees that every branch of your domain model is handled at compile time.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "ts-structural",
        title: "1. Structural Subtyping",
        summary: "Type compatibility is based on shape, not explicit class inheritance (Duck Typing).",
        diagram: `Interface Point { x: number; y: number }
Object { x: 10, y: 20, z: 30 } satisfies Point because it contains x and y!`,
        explanation:
          "In TypeScript, if two types have the same members, they are considered compatible, regardless of what nominal names they were given.",
        codeSnippet: `interface Vector2D { x: number; y: number; }

function printPoint(p: Vector2D) {
    console.log(\`Point: \${p.x}, \${p.y}\`);
}

// 3D vector satisfies 2D interface structurally!
const vector3D = { x: 10, y: 20, z: 30 };
printPoint(vector3D);`,
      },
      {
        id: "ts-unions",
        title: "2. Discriminated Unions",
        summary: "Model distinct states with a common discriminant literal tag and exhaustive switch.",
        diagram: `type Result = { status: 'success'; data: T } | { status: 'error'; message: string }`,
        explanation:
          "Discriminated unions enable safe state machine modeling, eliminating invalid states like { isLoading: true, error: true }.",
        codeSnippet: `type ApiResponse =
  | { status: "success"; data: string[] }
  | { status: "error"; code: number };

function handle(res: ApiResponse) {
    if (res.status === "success") {
        console.log(res.data.join(", ")); // Safe: TS knows data exists!
    } else {
        console.error("Error code:", res.code);
    }
}`,
      },
      {
        id: "ts-generics",
        title: "3. Generic Constraints (extends)",
        summary: "Constrain generic type parameters to ensure expected properties exist.",
        diagram: `function getLength<T extends { length: number }>(val: T): number`,
        explanation:
          "Generics make functions reusable across types while preserving strict type signatures and autocompletion.",
        codeSnippet: `function getLength<T extends { length: number }>(item: T): number {
    return item.length;
}

getLength("Hello");     // 5 (String has length)
getLength([1, 2, 3]);   // 3 (Array has length)
// getLength(100);      // Error: number does not have length`,
      },
      {
        id: "ts-utility",
        title: "4. Mapped & Utility Types",
        summary: "Transform existing interfaces with Partial, Readonly, Pick, and Omit.",
        diagram: `User -> Partial<User> (all optional) -> Readonly<User> (immutable) -> Pick<User, 'id'>`,
        explanation:
          "TypeScript's built-in utility types eliminate repetitive interface declarations and keep domain models strictly synchronized.",
        codeSnippet: `interface User {
    id: string;
    email: string;
    role: string;
}

type UserUpdateInput = Partial<Omit<User, "id">>;
// Result: { email?: string; role?: string; }`,
      },
    ],
  },

  html: {
    intro:
      "This tutorial introduces HTML structure. In the ASCI Semantic HTML & Web Architecture Masterclass, you explore DOM hierarchy, accessibility trees, and SEO landmark optimization.",
    connectedCourses: [
      {
        title: "Semantic HTML5 & Web Architecture",
        track: "Frontend Architecture",
        weeks: "4 Weeks",
        hours: "20 Hours",
        description:
          "Master accessible web markup: semantic landmarks (main, nav, article), ARIA roles, form controls, modern image elements, and SEO metadata.",
        href: "/courses/html",
        learnHref: "/courses/html/learn",
        directConnection: "Accessibility & Semantics",
        directConnectionDetail: "Chapter 1 · Lesson 1.2: The Accessibility Tree & ARIA Roles",
        directConnectionSub: "How screen readers parse landmark roles and accessible names.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "html-dom",
        title: "1. Semantic DOM Tree Landmarks",
        summary: "Use header, nav, main, article, and footer to define accessible document landmarks.",
        diagram: `<!DOCTYPE html>
└── html
    ├── head (meta, title, links)
    └── body
        ├── header (site navigation)
        ├── main (unique primary content)
        └── footer (copyright, legal links)`,
        explanation:
          "Semantic HTML gives structural meaning to content, enabling search engines and screen readers to parse page sections reliably without relying on generic <div> tags.",
        codeSnippet: `<header>
  <nav aria-label="Primary"><a href="/">Home</a></nav>
</header>
<main id="main-content">
  <article>
    <h1>Modern Web Architecture</h1>
    <p>Semantic tags improve accessibility and SEO.</p>
  </article>
</main>`,
      },
      {
        id: "html-a11y",
        title: "2. Accessibility Tree & ARIA",
        summary: "Browsers transform DOM elements into an Accessibility Tree for assistive tech.",
        diagram: `DOM Element: <button aria-label="Close modal">X</button>
Accessibility Tree: Role="button", Name="Close modal"`,
        explanation:
          "Always prefer native semantic HTML elements over ARIA attributes. Native <button> elements provide keyboard navigation (Enter/Space) and focusability automatically.",
        codeSnippet: `<!-- Good: Native accessible interactive element -->
<button type="button" aria-expanded="false" aria-controls="menu">
  Menu
</button>

<!-- Bad: Inaccessible div without keyboard listeners -->
<div onclick="openMenu()">Menu</div>`,
      },
      {
        id: "html-forms",
        title: "3. Forms & Native Constraints",
        summary: "Leverage native browser validation with pattern, required, min, and max.",
        diagram: `<form> -> <label for="email"> -> <input type="email" required>`,
        explanation:
          "HTML5 input types provide built-in validation and mobile keyboards tailored to data types (numeric, email, telephone) without requiring JavaScript.",
        codeSnippet: `<form action="/submit" method="POST">
  <label for="user-email">Email Address</label>
  <input 
    type="email" 
    id="user-email" 
    name="email" 
    required 
    placeholder="name@domain.com"
  />
  <button type="submit">Subscribe</button>
</form>`,
      },
      {
        id: "html-seo",
        title: "4. Document Head & Open Graph",
        summary: "Configure viewport, canonical links, and social metadata for optimal SEO indexing.",
        diagram: `<head> -> <meta charset="utf-8"> -> <meta name="viewport"> -> <link rel="canonical">`,
        explanation:
          "Clean metadata in the <head> ensures your pages render smoothly on mobile devices and preview with rich cards when shared across social platforms.",
        codeSnippet: `<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>ASCI Academy — Professional Education</title>
  <meta name="description" content="Master engineering with production curricula." />
  <meta property="og:title" content="ASCI Academy" />
</head>`,
      },
    ],
  },

  css: {
    intro:
      "This tutorial covers CSS selectors and styling. In the ASCI Modern CSS3, Flexbox & Grid Masterclass, you explore layout models, the cascade, and design token architectures.",
    connectedCourses: [
      {
        title: "Modern CSS3, Flexbox & Grid Systems",
        track: "Design Systems & UI Engineering",
        weeks: "6 Weeks",
        hours: "30 Hours",
        description:
          "Master responsive layouts: Box Model, Flexbox alignment, CSS Grid 2D placement, CSS variables (Custom Properties), and micro-animations.",
        href: "/courses/css",
        learnHref: "/courses/css/learn",
        directConnection: "Layout Engines Module",
        directConnectionDetail: "Chapter 2 · Lesson 2.1: Flexbox vs CSS Grid Layout Selection",
        directConnectionSub: "When to choose one-dimensional Flexbox vs two-dimensional Grid.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "css-box",
        title: "1. The Box Model & box-sizing",
        summary: "box-sizing: border-box includes padding and border within the declared width.",
        diagram: `┌──────────────────────────────────────────────┐  Margin
│  ┌────────────────────────────────────────┐  │  Border
│  │  ┌──────────────────────────────────┐  │  │  Padding
│  │  │  Content Area (Width x Height)   │  │  │  Content
│  │  └──────────────────────────────────┘  │  │
│  └────────────────────────────────────────┘  │
└──────────────────────────────────────────────┘`,
        explanation:
          "By default, CSS adds padding and border to an element's declared width. Setting box-sizing: border-box prevents layouts from unexpectedly overflowing their containers.",
        codeSnippet: `*, *::before, *::after {
  box-sizing: border-box; /* Modern reset default */
}

.card {
  width: 300px;
  padding: 20px;
  border: 2px solid #E6E6E3;
  /* Total rendered width remains exactly 300px! */
}`,
      },
      {
        id: "css-flexbox",
        title: "2. Flexbox One-Dimensional Flow",
        summary: "Distribute space along the main axis with justify-content and cross axis with align-items.",
        diagram: `Main Axis (flex-direction: row):  justify-content (flex-start, center, space-between)
Cross Axis:                       align-items (stretch, center, flex-start)`,
        explanation:
          "Flexbox is optimal for one-dimensional layouts such as navbars, toolbar button groups, and vertical card content stacks.",
        codeSnippet: `.navbar {
  display: flex;
  justify-content: space-between; /* Space out brand and links */
  align-items: center;            /* Center vertically */
  gap: 16px;
}`,
      },
      {
        id: "css-grid",
        title: "3. CSS Grid Two-Dimensional Layouts",
        summary: "Position elements along rows and columns simultaneously with fr units and repeat().",
        diagram: `repeat(auto-fit, minmax(280px, 1fr)) -> Responsive multi-column grid with zero media queries!`,
        explanation:
          "CSS Grid handles two-dimensional page layouts, photo galleries, and complex dashboard card arrangements with fractional units.",
        codeSnippet: `.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 24px;
}`,
      },
      {
        id: "css-cascade",
        title: "4. The Cascade & Specificity",
        summary: "Understand specificity scoring (Inline > ID > Class/Pseudo > Element) and CSS variables.",
        diagram: `Specificity Hierarchy: Inline (1,0,0,0) > ID (0,1,0,0) > Class (0,0,1,0) > Element (0,0,0,1)`,
        explanation:
          "Using CSS custom properties (--token-name) enables clean theming and token overrides without high-specificity selector wars.",
        codeSnippet: `:root {
  --primary-color: #F05A00;
  --bg-surface: #FAFAF8;
}

.button {
  background-color: var(--primary-color);
  color: white;
}`,
      },
    ],
  },

  react: {
    intro:
      "This tutorial introduces React components. In the ASCI React 19 & Next.js Masterclass, you explore Virtual DOM reconciliation, Server Components (RSC), and state architecture.",
    connectedCourses: [
      {
        title: "React 19 & Next.js Masterclass",
        track: "Modern Web Frameworks",
        weeks: "10 Weeks",
        hours: "50 Hours",
        description:
          "Master modern React 19: Hooks, Server Components (RSC), Server Actions, Suspense streaming, and state architecture with zero unnecessary re-renders.",
        href: "/courses/react",
        learnHref: "/courses/react/learn",
        directConnection: "React Architecture Module",
        directConnectionDetail: "Chapter 2 · Lesson 2.3: React Server Components & Streaming",
        directConnectionSub: "How Server Components render to HTML on the server without client bundle size.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "react-fiber",
        title: "1. Fiber Reconciliation & Keys",
        summary: "React compares Virtual DOM trees with Fiber nodes; keys preserve state across renders.",
        diagram: `Component Render -> Virtual DOM Diffing -> Fiber Tree Patch -> Minimum DOM Mutated!`,
        explanation:
          "React uses a heuristic reconciliation algorithm with O(n) complexity. Stable unique keys prevent inputs from losing focus or state swapping when lists change.",
        codeSnippet: `// Stable keys ensure DOM identity is preserved
function ItemList({ items }: { items: { id: string; name: string }[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>{item.name}</li>
      ))}
    </ul>
  );
}`,
      },
      {
        id: "react-immutability",
        title: "2. State Immutability & Batching",
        summary: "Always produce new object references when updating state to trigger re-renders.",
        diagram: `Direct Mutation: state.items.push(x) -> Reference unchanged -> NO re-render!
Immutable Update: setState([...state.items, x]) -> New reference -> Re-render triggered!`,
        explanation:
          "React 18+ automatically batches multiple state updates within timeouts, promises, and native event handlers into a single render pass.",
        codeSnippet: `const [user, setUser] = useState({ name: "Alice", score: 10 });

// Correct: Spread previous state into new object reference
function incrementScore() {
  setUser((prev) => ({ ...prev, score: prev.score + 1 }));
}`,
      },
      {
        id: "react-rsc",
        title: "3. Server Components (RSC)",
        summary: "Server Components execute on the server with direct database access and zero client JS.",
        diagram: `[Server] Fetches DB -> Serializes JSX to RSC Payload -> [Client] Hydrates interactive islands`,
        explanation:
          "Server Components can be async functions that await database queries directly, eliminating client-side loading spinners and data-fetching boilerplate.",
        codeSnippet: `// React Server Component (no 'use client')
export default async function CoursesPage() {
  const courses = await db.query("SELECT * FROM courses");
  return (
    <div>
      {courses.map((c) => <h2 key={c.id}>{c.title}</h2>)}
    </div>
  );
}`,
      },
      {
        id: "react-effects",
        title: "4. Effect Synchronization & Cleanup",
        summary: "useEffect synchronizes components with external systems; cleanup prevents leaks.",
        diagram: `Mount -> Setup Effect -> Component Unmount / Dependency Change -> Cleanup Runs!`,
        explanation:
          "Effects are for synchronizing with non-React widgets, timers, or subscriptions. They should not be used to transform state for rendering.",
        codeSnippet: `useEffect(() => {
  const handleResize = () => setWidth(window.innerWidth);
  window.addEventListener("resize", handleResize);
  
  // Cleanup function runs before next effect and on unmount
  return () => window.removeEventListener("resize", handleResize);
}, []);`,
      },
    ],
  },

  sql: {
    intro:
      "This tutorial covers SQL basics. In the ASCI Advanced SQL & Relational Database Masterclass, you explore query plans, B-Tree indexes, and ACID isolation levels.",
    connectedCourses: [
      {
        title: "Advanced SQL & Database Systems",
        track: "Data Engineering & Backend",
        weeks: "8 Weeks",
        hours: "40 Hours",
        description:
          "Master enterprise SQL: relational design, B-Tree indexes, execution plans (EXPLAIN ANALYZE), window functions, CTEs, and ACID transaction isolation.",
        href: "/courses/sql",
        learnHref: "/courses/sql/learn",
        directConnection: "Query Optimization Module",
        directConnectionDetail: "Chapter 3 · Lesson 3.2: B-Tree Index Mechanics & Execution Plans",
        directConnectionSub: "Eliminate sequential scans with composite indexes and sargable WHERE clauses.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "sql-indexes",
        title: "1. B-Tree Indexes: Seek vs Scan",
        summary: "Index Seeks traverse B-Tree branches in O(log N); Sequential Scans inspect every row.",
        diagram: `Root Node -> Intermediate Branch -> Leaf Page (Points to Heap Tuple)
O(log N) lookup: Direct address resolution instead of full table scan!`,
        explanation:
          "B-Trees maintain sorted data on leaf pages. Wrapping indexed columns in functions (e.g. WHERE UPPER(name) = 'ALICE') prevents index seeks unless expression indexes exist.",
        codeSnippet: `-- Create index for high-speed email lookups
CREATE INDEX idx_users_email ON users(email);

-- EXPLAIN ANALYZE reveals whether an Index Scan was used
EXPLAIN ANALYZE
SELECT id, name FROM users WHERE email = 'mira@asci.edu';`,
      },
      {
        id: "sql-joins",
        title: "2. Relational Joins Mechanics",
        summary: "INNER, LEFT, and FULL joins connect tables through foreign key constraints.",
        diagram: `Table A (1, 2)  INNER JOIN  Table B (2, 3)  -> Matches: 2
Table A (1, 2)  LEFT JOIN   Table B (2, 3)  -> Matches: 1 (B=NULL), 2`,
        explanation:
          "Database engines execute joins using Nested Loops (small datasets), Hash Joins (unsorted medium datasets), or Merge Joins (pre-sorted indexes).",
        codeSnippet: `SELECT 
    orders.id,
    customers.name,
    orders.total_amount
FROM orders
INNER JOIN customers ON orders.customer_id = customers.id
WHERE orders.status = 'COMPLETED';`,
      },
      {
        id: "sql-window",
        title: "3. Window Functions & Aggregations",
        summary: "Compute running totals and rankings across partitions without collapsing rows.",
        diagram: `ROW_NUMBER() OVER (PARTITION BY department ORDER BY salary DESC)`,
        explanation:
          "Unlike GROUP BY which aggregates rows into a single summary row, Window Functions retain individual row identities while calculating group metrics.",
        codeSnippet: `SELECT 
    name, 
    department, 
    salary,
    RANK() OVER (PARTITION BY department ORDER BY salary DESC) as rank
FROM employees;`,
      },
      {
        id: "sql-acid",
        title: "4. ACID Transactions & Isolation",
        summary: "Atomicity, Consistency, Isolation, and Durability guarantee data integrity.",
        diagram: `BEGIN TRANSACTION -> Updates -> COMMIT (WAL Flushed to disk) OR ROLLBACK`,
        explanation:
          "Isolation levels (Read Committed, Repeatable Read, Serializable) balance query concurrency throughput against phenomena like dirty reads and phantom rows.",
        codeSnippet: `BEGIN TRANSACTION;
  UPDATE accounts SET balance = balance - 500 WHERE id = 101;
  UPDATE accounts SET balance = balance + 500 WHERE id = 202;
COMMIT;`,
      },
    ],
  },

  go: {
    intro:
      "This tutorial introduces Go basics. In the ASCI Go Distributed Systems Masterclass, you explore goroutines, channels, CSP concurrency, and gRPC microservices.",
    connectedCourses: [
      {
        title: "Go Distributed Systems & Cloud Microservices",
        track: "Cloud & Infrastructure",
        weeks: "10 Weeks",
        hours: "50 Hours",
        description:
          "Master Go 1.23+: Goroutines, channels, the M:N scheduler, memory escape analysis, gRPC Protobuf services, and high-throughput cloud infrastructure.",
        href: "/courses/golang-microservices",
        learnHref: "/courses/golang-microservices/learn",
        directConnection: "Concurrency Engineering",
        directConnectionDetail: "Chapter 2 · Lesson 2.1: Channel Producer-Consumer Coordination",
        directConnectionSub: "Pass data safely between concurrent threads without mutex locks.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "go-scheduler",
        title: "1. The M:N Concurrency Scheduler",
        summary: "Multiplexes millions of Goroutines (G) over Logical Processors (P) and OS Threads (M).",
        diagram: `[Goroutines (G)] ──> [Run Queue (P)] ──> [OS Kernel Thread (M)] ──> [CPU Core]
Goroutine stacks start at only 2KB and grow dynamically as needed!`,
        explanation:
          "Go's runtime scheduler performs cooperative and pre-emptive scheduling, allowing lightweight Goroutines to switch in nanoseconds with minimal context-switch overhead.",
        codeSnippet: `package main

import (
    "fmt"
    "sync"
)

func main() {
    var wg sync.WaitGroup
    for i := 1; i <= 3; i++ {
        wg.Add(1)
        go func(id int) { // Spawns lightweight goroutine
            defer wg.Done()
            fmt.Printf("Worker %d running\\n", id)
        }(i)
    }
    wg.Wait()
}`,
      },
      {
        id: "go-channels",
        title: "2. CSP Concurrency with Channels",
        summary: "Do not communicate by sharing memory; instead, share memory by communicating.",
        diagram: `Goroutine A ──[ send: ch <- val ]──> [ Channel Buffer ] ──[ receive: <-ch ]──> Goroutine B`,
        explanation:
          "Channels eliminate race conditions by serializing access to shared data. Buffered channels allow asynchronous transfers up to capacity.",
        codeSnippet: `ch := make(chan int, 2) // Buffered channel with capacity 2
ch <- 10
ch <- 20
fmt.Println(<-ch) // 10
fmt.Println(<-ch) // 20`,
      },
      {
        id: "go-interfaces",
        title: "3. Implicit Interface Satisfaction",
        summary: "Types implement interfaces implicitly by implementing their method signatures.",
        diagram: `Interface Reader { Read() }
Type FileReader implements Read() -> Automatically satisfies Reader!`,
        explanation:
          "There is no 'implements' keyword in Go. This allows packages to define small interfaces that accept types from third-party libraries without coupling.",
        codeSnippet: `type Greeter interface {
    Greet() string
}

type User struct{ Name string }
func (u User) Greet() string { return "Hello, " + u.Name }

func SayHello(g Greeter) {
    fmt.Println(g.Greet())
} // User implicitly satisfies Greeter!`,
      },
      {
        id: "go-escape",
        title: "4. Escape Analysis (Stack vs Heap)",
        summary: "Compiler automatically decides whether to allocate variables on the Stack or Heap.",
        diagram: `Variable stays in function scope -> Stack allocation (Zero GC overhead)
Pointer returned out of function -> Escapes to Heap (Garbage Collector tracks)`,
        explanation:
          "Go's escape analysis optimizes memory by keeping short-lived variables on the fast stack. You can inspect escape decisions with 'go build -gcflags=-m'.",
        codeSnippet: `func NewUser() *User {
    u := User{Name: "Sam"} // u escapes to heap because pointer is returned
    return &u
}`,
      },
    ],
  },

  rust: {
    intro:
      "This tutorial covers Rust fundamentals. In the ASCI Rust Systems Programming Masterclass, you explore ownership, borrowing, lifetimes, and Tokio async runtimes.",
    connectedCourses: [
      {
        title: "Rust for Systems Programming & High-Performance Cloud",
        track: "Low-Latency & Systems",
        weeks: "14 Weeks",
        hours: "75 Hours",
        description:
          "Build ultra-low latency, crash-proof infrastructure: Ownership, Borrowing, Lifetimes, Fearless Concurrency, and Tokio async runtimes.",
        href: "/courses/rust-systems-programming",
        learnHref: "/courses/rust-systems-programming/learn",
        directConnection: "Ownership & Borrowing",
        directConnectionDetail: "Chapter 1 · Lesson 1.1: The Golden Rules of Ownership",
        directConnectionSub: "Track resource lifetimes and enforce single-owner rules at compile time.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "rust-ownership",
        title: "1. The 3 Laws of Ownership",
        summary: "Memory safety without garbage collection through compile-time ownership tracking.",
        diagram: `1. Each value in Rust has an owner.
2. There can only be one owner at a time.
3. When the owner goes out of scope, the value is dropped (RAII).`,
        explanation:
          "Assigning a heap value to another variable transfers ownership (Move). The original variable becomes invalid, preventing double-free defects.",
        codeSnippet: `let s1 = String::from("hello");
let s2 = s1; // Moved! s1 is no longer valid

// println!("{}", s1); // Compiler error: value borrowed after move!
println!("{}", s2); // Works: s2 is the sole owner`,
      },
      {
        id: "rust-borrowing",
        title: "2. The Borrow Checker & References",
        summary: "You can have multiple shared references (&T) OR one unique mutable reference (&mut T).",
        diagram: `Aliasing XOR Mutation:
  Option A: &T, &T, &T (Read-only, shared)
  Option B: &mut T     (Exclusive write access)`,
        explanation:
          "The borrow checker guarantees that data cannot be mutated while other code is reading it, preventing data races at compile time.",
        codeSnippet: `let mut data = vec![1, 2, 3];

let r1 = &data; // Shared read borrow
let r2 = &data; // Another shared read borrow
println!("{}, {}", r1[0], r2[0]);

// Once r1 and r2 are no longer used, mutable borrow is allowed:
let m = &mut data;
m.push(4);`,
      },
      {
        id: "rust-enums",
        title: "3. Algebraic Enums & Result<T, E>",
        summary: "Rust has no null pointers or uncaught exceptions; errors are values.",
        diagram: `enum Option<T> { Some(T), None }
enum Result<T, E> { Ok(T), Err(E) }`,
        explanation:
          "Pattern matching ensures that potential None or Err cases must be explicitly handled, eliminating NullPointerExceptions completely.",
        codeSnippet: `fn divide(a: f64, b: f64) -> Result<f64, String> {
    if b == 0.0 {
        Err(String::from("Division by zero"))
    } else {
        Ok(a / b)
    }
}

match divide(10.0, 2.0) {
    Ok(val) => println!("Result: {}", val),
    Err(e) => eprintln!("Error: {}", e),
}`,
      },
      {
        id: "rust-async",
        title: "4. Tokio Async & Zero-Cost Futures",
        summary: "Rust futures are lazy state machines polled by an executor runtime.",
        diagram: `[Future State Machine] ──[ poll(cx) ]──> Poll::Pending OR Poll::Ready(value)`,
        explanation:
          "Unlike JavaScript promises that execute immediately upon creation, Rust futures do nothing until actively polled by an executor like Tokio.",
        codeSnippet: `#[tokio::main]
async fn main() {
    let result = fetch_api().await;
    println!("API response: {:?}", result);
}

async fn fetch_api() -> String {
    "Data loaded".to_string()
}`,
      },
    ],
  },

  "c-sharp": {
    intro:
      "This tutorial covers C# basics. In the ASCI C# & .NET 9 Enterprise Systems Masterclass, you explore modern C# 13 syntax, Minimal APIs, and Entity Framework Core 9.",
    connectedCourses: [
      {
        title: "C# & .NET 9 Enterprise Systems Masterclass",
        track: "Enterprise Architecture",
        weeks: "12 Weeks",
        hours: "60 Hours",
        description:
          "Architect high-performance enterprise applications: modern C# 13 language features, ASP.NET Core Minimal APIs, Entity Framework Core 9, and distributed microservices.",
        href: "/courses/c-sharp",
        learnHref: "/courses/c-sharp/learn",
        directConnection: "Enterprise .NET Core",
        directConnectionDetail: "Module 1 · Lesson 1.1: Primary Constructors & Record Value Semantics",
        directConnectionSub: "Define immutable value objects with built-in equality comparison in one line.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "csharp-value-ref",
        title: "1. Value Types vs Reference Types",
        summary: "structs and records allocate on the Stack; classes allocate on the Managed Heap.",
        diagram: `Stack (Value Types: int, double, struct): Copied by value on assignment
Heap (Reference Types: class, string):     Stack stores reference pointer to heap object`,
        explanation:
          "C# gives developers precise control over memory semantics. Using readonly struct and Span<T> enables zero-allocation high-performance algorithms.",
        codeSnippet: `public readonly record struct Point(int X, int Y); // Stack-allocated value semantics

public class Customer // Heap-allocated reference type
{
    public required string Name { get; init; }
}`,
      },
      {
        id: "csharp-pattern",
        title: "2. C# 13 Pattern Matching",
        summary: "Expressive switch expressions with type, property, and relational patterns.",
        diagram: `value switch { > 100 => "High", > 0 => "Normal", _ => "Zero/Negative" }`,
        explanation:
          "C# switch expressions evaluate data shapes and property patterns cleanly with compiler-enforced exhaustiveness.",
        codeSnippet: `string Classify(object obj) => obj switch
{
    int n when n > 100 => "Large Number",
    string s => $"String of length {s.Length}",
    null => "Null value",
    _ => "Other object"
};`,
      },
      {
        id: "csharp-minimal-api",
        title: "3. ASP.NET Core Minimal APIs",
        summary: "Build ultra-low latency REST endpoints with dependency injection and typed results.",
        diagram: `app.MapGet("/users/{id}", (int id, IUserService service) => Results.Ok(service.Get(id)))`,
        explanation:
          "Minimal APIs drastically reduce controller ceremony while providing full access to routing, OpenAPI, and DI.",
        codeSnippet: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/health", () => Results.Ok(new { status = "healthy", timestamp = DateTime.UtcNow }));

app.Run();`,
      },
      {
        id: "csharp-efcore",
        title: "4. EF Core 9 Query Optimization",
        summary: "Use AsNoTracking() and compiled queries for maximum read throughput.",
        diagram: `DbContext -> LINQ Expression -> Parameterized SQL -> Entity Hydration`,
        explanation:
          "Using .AsNoTracking() avoids snapshot allocations in the EF change tracker, boosting read query throughput by up to 2x.",
        codeSnippet: `var highValueOrders = await dbContext.Orders
    .AsNoTracking() // Bypass change tracking for read-only queries
    .Where(o => o.Total > 1000)
    .ToListAsync();`,
      },
    ],
  },

  php: {
    intro:
      "This tutorial introduces PHP fundamentals. In the ASCI Modern PHP 8.4 & Web Architecture Masterclass, you explore typed properties, Laravel 11 architecture, and async queues.",
    connectedCourses: [
      {
        title: "Modern PHP 8.4 & Web Architecture Masterclass",
        track: "Web Applications & APIs",
        weeks: "10 Weeks",
        hours: "45 Hours",
        description:
          "Master modern server-side engineering with PHP 8.4: typed properties, fibers, attributes, Composer packaging, Laravel 11 architecture, and secure RESTful APIs.",
        href: "/courses/php",
        learnHref: "/courses/php/learn",
        directConnection: "Modern PHP Foundations",
        directConnectionDetail: "Module 1 · Lesson 1.1: Strict Typing & Constructor Promotion",
        directConnectionSub: "Eliminate boilerplate class definitions with promoted constructor arguments.",
        isMasterTrack: true,
      },
    ],
    tabs: [
      {
        id: "php-opcache",
        title: "1. Zend Engine & OPcache",
        summary: "PHP scripts compile into opcodes cached in shared RAM, eliminating re-parsing overhead.",
        diagram: `PHP Source (*.php) -> Lexer -> Parser -> AST -> Zend Opcodes -> [OPcache (RAM)] -> Execution`,
        explanation:
          "With OPcache enabled, PHP does not parse files on every web request. Opcodes are stored directly in shared memory and executed immediately by the Zend VM.",
        codeSnippet: `<?php
declare(strict_types=1); // Enforce strict type checking across all function calls

function calculateTotal(float $amount, float $taxRate): float {
    return round($amount * (1 + $taxRate), 2);
}

echo calculateTotal(100.0, 0.08); // 108.0`,
      },
      {
        id: "php-promotion",
        title: "2. Constructor Property Promotion",
        summary: "Declare and assign typed class properties directly within constructor signatures.",
        diagram: `public function __construct(public readonly string $id, public int $count) {}`,
        explanation:
          "Constructor promotion eliminates boilerplate member assignments, allowing concise and immutable domain entities in modern PHP 8.",
        codeSnippet: `<?php
class UserDto {
    public function __construct(
        public readonly int $id,
        public readonly string $email,
        public readonly string $role = 'member'
    ) {}
}

$user = new UserDto(101, 'dev@asci.edu');
echo $user->email; // dev@asci.edu`,
      },
      {
        id: "php-laravel",
        title: "3. Laravel 11 Eloquent & Eager Loading",
        summary: "Prevent N+1 query bottlenecks with explicit eager loading of related models.",
        diagram: `Lazy Loading:  1 query for posts + N queries for authors (Slow)
Eager Loading: 1 query for posts + 1 query for authors WHERE IN (...) (Fast)`,
        explanation:
          "Using with('author') loads related records in a single parameterized SQL query, preventing catastrophic performance degradation.",
        codeSnippet: `<?php
// Eager loads authors in a single SQL query
$posts = Post::with('author')
    ->where('published', true)
    ->limit(10)
    ->get();

foreach ($posts as $post) {
    echo $post->author->name;
}`,
      },
      {
        id: "php-queues",
        title: "4. Asynchronous Queues & Fibers",
        summary: "Offload compute-heavy work to background workers powered by Redis and Laravel Horizon.",
        diagram: `Web Request -> Dispatch Job to Redis Queue -> Respond 200 OK -> Worker Processes Job`,
        explanation:
          "By dispatching email sending and report generation to asynchronous queues, web requests complete in milliseconds.",
        codeSnippet: `<?php
// Dispatches job to background Redis queue worker
SendWelcomeEmail::dispatch($user)->onQueue('notifications');

return response()->json(['status' => 'queued']);`,
      },
    ],
  },
}
