import type { TutorialTrackContent } from "./tutorials-types"

/** Original ASCI introductory lessons. Outputs are written reference expectations. */
export const PROGRAMMING_TUTORIALS: Record<string, TutorialTrackContent> = {
  python: {
    introduction: "Use a small reading-log program to learn how Python names values, makes decisions, and reuses work.",
    prerequisites: "No programming experience required. Be comfortable creating and saving a text file.",
    setup: "Use Python 3. Save each standalone example in lesson.py and run python lesson.py (or python3 lesson.py). The examples here are reference snippets, not an embedded Python runtime.",
    lessons: [
      {
        slug: "values-and-names", title: "Values, names, and your first calculation", summary: "Turn a page count into a useful message with typed variables, arithmetic precedence, and an f-string.", minutes: 8,
        objectives: [
          "Assign numbers, text, and floats to meaningful snake_case variable names",
          "Understand variables as object reference pointers in memory rather than value containers",
          "Use arithmetic operators with correct evaluation order and augmented assignment (+=)",
          "Apply Python type annotations to declare clear variables and data contracts",
          "Format output dynamically using formatted string literals (f-strings) with format specifiers",
        ],
        paragraphs: [
          "A value is a concrete piece of data, such as the integer 12, the float 3.14, or the text 'Mira'. In Python, every value is an object allocated in memory. A variable is a name that refers to that object. Give each name a purpose: pages_read tells a future reader far more than a single letter like x. Variable names follow PEP 8 snake_case conventions using lowercase words separated by underscores.",
          "Python evaluates the entire expression on the right of = before assigning or rebinding its result to the name on the left. Writing pages_read = pages_read + 8 (or the augmented assignment pages_read += 8) takes the existing value 12, evaluates 12 + 8 to produce 20, and rebinds pages_read to point to that new integer object.",
          "Because Python variables are name bindings rather than memory boxes, assigning reader_copy = reader creates a second reference to the exact same text object in memory. You can inspect an object's memory identity using id(reader), and verify reference aliasing using the is keyword.",
          "Modern Python allows optional type hints (reader: str = 'Mira', pages_read: int = 12) to document expectations for colleagues and static type checkers like Mypy. An f-string (prefixed with f) interpolates expressions inside curly braces at runtime, and accepts format specifiers such as :03d for zero-padded digits or :.1f for decimal precision. print sends the finished text to stdout.",
        ],
        example: {
          title: "A reading-log entry with typed variables and format specs",
          language: "python",
          code: 'reader: str = "Mira"\npages_read: int = 12\ndaily_goal: int = 50\n\n# Expression on right evaluates first; augmented assignment rebinds\npages_read += 8\nprogress_pct: float = (pages_read / daily_goal) * 100\n\n# Formatted string literals (f-strings) with formatting specs\nprint(f"Reader: {reader}")\nprint(f"Progress: {pages_read:03d} / {daily_goal:03d} pages logged")\nprint(f"Goal completion: {progress_pct:.1f}%")',
          expectedOutput: "Reader: Mira\nProgress: 020 / 050 pages logged\nGoal completion: 40.0%",
          explanation: [
            "reader: str and pages_read: int use explicit type annotations, clarifying data types without adding runtime overhead.",
            "The augmented assignment pages_read += 8 evaluates 12 + 8, creating the integer 20 and rebinding pages_read to it.",
            "progress_pct calculates floating-point division and scales the fraction to a percentage value.",
            "The f-string formats {pages_read:03d} with leading zeros to 3 digits, and {progress_pct:.1f}% rounds to one decimal place."
          ]
        },
        pitfall: "The quotes matter: 12 + 8 evaluates to integer 20, but '12' + '8' joins two strings into '128'. Furthermore, a single = assigns a reference, whereas == tests for value equality.",
        tryIt: "Introduce a new variable goal_remaining: int = daily_goal - pages_read. Predict what message it prints before running the code locally, then verify your prediction.",
        selfCheck: {
          question: "After pages_read = 12 followed by pages_read += 8, what happens to the name and the value in memory?",
          correctIndex: 1,
          options: [
            { label: "The memory cell containing 12 is modified in place to hold 20.", feedback: "Integers in Python are immutable. CPython does not overwrite the memory of 12 in place." },
            { label: "Python evaluates 12 + 8 = 20 and rebinds the name pages_read to point to the integer 20.", feedback: "Correct. Python evaluates the right-hand side first, then rebinds the name pages_read to the new object." },
            { label: "pages_read becomes a string containing '20'.", feedback: "Adding two integer numbers produces an integer, not a string." }
          ]
        },
      },
      {
        slug: "decisions-and-indentation", title: "Make a decision with if", summary: "Use a comparison and indentation to choose one message.", minutes: 6,
        objectives: ["Compare two numbers", "Group statements with indentation", "Distinguish assignment from equality"],
        paragraphs: ["A program becomes useful when it responds to its data. A comparison such as pages >= goal produces a Boolean: True or False. An if statement runs its indented body only when the condition is true.", "An else body handles the other case. The colon starts a block, and consistent indentation shows which statements belong to it. A line back at the original indentation runs after the decision regardless of which branch was chosen."],
        example: { title: "Check a reading goal", language: "python", code: 'pages = 18\ngoal = 20\nif pages >= goal:\n    print("Goal reached")\nelse:\n    print(f"{goal - pages} pages to go")\nprint("Keep reading")', expectedOutput: "2 pages to go\nKeep reading", explanation: ["18 >= 20 is False, so Python skips the first body.", "The else body calculates 20 - 18 and prints the remaining pages.", "The final print is not indented and runs after either branch."] },
        pitfall: "= assigns a value; == compares values. Use four spaces consistently for each level of indentation.",
        tryIt: "Set pages to 20 and then to 25. Explain why the >= condition selects the same branch for both.",
        selfCheck: { question: "What happens when pages is exactly equal to goal?", correctIndex: 0, options: [{ label: "The if body runs", feedback: "Correct. >= includes equality, so meeting the goal is enough." }, { label: "The else body runs", feedback: "The else branch runs only when pages is less than goal." }, { label: "Both bodies run", feedback: "A single if/else chooses one body, never both." }] },
      },
      {
        slug: "lists-loops-and-functions", title: "Reuse a calculation with a function", summary: "Accumulate a list of page counts and return the total.", minutes: 8,
        objectives: ["Traverse a list with for", "Keep an accumulator", "Return a value from a function"],
        paragraphs: ["A list keeps several values in order. A for loop gives a name to each value in turn, letting the same statement work on every item. An accumulator starts at a suitable identity value, such as zero for addition, and changes on each iteration.", "A function packages those steps under a name. Its parameter receives the input for this call. return sends a result back to the caller; print merely displays a value. Returning a number lets other calculations reuse it."],
        example: { title: "Add a week's reading", language: "python", code: 'def total_pages(counts):\n    total = 0\n    for count in counts:\n        total += count\n    return total\n\nweek = [12, 8, 15]\nprint(total_pages(week))', expectedOutput: "35", explanation: ["counts receives the list stored in week when the function is called.", "total changes from 0 to 12, then 20, then 35.", "return sits outside the loop, so it returns after every list item has been included."] },
        pitfall: "Indenting return inside the loop would stop the function after the first item.",
        tryIt: "Call total_pages with an empty list. Trace the loop and explain why the result is 0.",
        selfCheck: { question: "Why is return total outside the for loop?", correctIndex: 2, options: [{ label: "Functions cannot return inside loops", feedback: "They can, but doing so exits the function immediately." }, { label: "It makes the list change", feedback: "This function reads each list value; it does not modify the list." }, { label: "All items must contribute before returning", feedback: "Correct. Returning after the loop preserves the full sum." }] },
      },
    ],
  },
  c: {
    introduction: "Build a tiny supply counter while learning C's explicit types, branching, and array boundaries.",
    prerequisites: "No C experience required. You should know how to use a terminal and save source files.",
    setup: "Use a C11-compatible compiler. Save a snippet as lesson.c, compile with cc -std=c11 -Wall -Wextra lesson.c -o lesson, then run the resulting executable. On Windows the executable may be lesson.exe.",
    lessons: [
      {
        slug: "integers-and-output", title: "Integers and formatted output", summary: "Declare a count and print it using a matching format specifier.", minutes: 7,
        objectives: ["Recognize the main entry point", "Declare an int", "Match printf placeholders to values"],
        paragraphs: ["C programs make their value types explicit. int is an integer type suitable for modest whole-number counts. A declaration such as int boxes = 4 both introduces a variable and supplies its initial value.", "The program starts in main. Including stdio.h declares the standard output functions. printf combines a format string with the values supplied after it: %d expects an int, and \\n marks a new line."],
        example: { title: "Count pencils in boxes", language: "c", code: '#include <stdio.h>\n\nint main(void) {\n    int boxes = 4;\n    int per_box = 6;\n    printf("Pencils: %d\\n", boxes * per_box);\n    return 0;\n}', expectedOutput: "Pencils: 24", explanation: ["main(void) declares an entry point with no parameters in this example.", "The multiplication yields an int that matches the %d placeholder.", "Returning 0 from main indicates successful program termination to the operating system."] },
        pitfall: "printf does not infer placeholder types. A mismatched format specifier can cause undefined behavior, so enable compiler warnings.",
        tryIt: "Change per_box to 8, recompile, and predict the new printed count.",
        selfCheck: { question: "Which placeholder matches an int in printf?", correctIndex: 1, options: [{ label: "%s", feedback: "%s expects a pointer to a null-terminated string, not an integer." }, { label: "%d", feedback: "Correct. %d formats an int as a signed decimal number." }, { label: "%f", feedback: "%f expects a floating-point argument in printf." }] },
      },
      {
        slug: "branches-and-integer-division", title: "Branches and integer division", summary: "Separate full teams from leftover learners using / and %.", minutes: 7,
        objectives: ["Use integer quotient and remainder", "Read a C if/else block", "Compare a remainder with zero"],
        paragraphs: ["When both operands of / are integers, C performs integer division: the fractional part is discarded toward zero. For positive counts, % gives the remainder after making complete groups.", "An if condition selects a block between braces. Comparisons such as remaining == 0 yield a true or false result for the decision. Keep braces even for short bodies so adding a second statement does not silently change its scope."],
        example: { title: "Form teams of four", language: "c", code: '#include <stdio.h>\n\nint main(void) {\n    int learners = 14;\n    int remaining = learners % 4;\n    printf("Full teams: %d\\n", learners / 4);\n    if (remaining == 0) {\n        printf("Everyone has a team\\n");\n    } else {\n        printf("Waiting: %d\\n", remaining);\n    }\n    return 0;\n}', expectedOutput: "Full teams: 3\nWaiting: 2", explanation: ["14 / 4 produces 3 complete teams; it is not 3.5 in integer arithmetic.", "14 % 4 is 2, because 3 groups of 4 use 12 learners.", "The comparison is false, so only the else body prints."] },
        pitfall: "Never divide or take a remainder by zero. Here the group size is the fixed nonzero value 4.",
        tryIt: "Change learners to 16. Work out both the quotient and the chosen message before compiling.",
        selfCheck: { question: "What is 14 / 4 when both operands are C integers?", correctIndex: 0, options: [{ label: "3", feedback: "Correct. Integer division discards the fractional part." }, { label: "3.5", feedback: "A floating-point operand would be needed to preserve a fractional result." }, { label: "2", feedback: "2 is the remainder from 14 % 4, not the quotient." }] },
      },
      {
        slug: "arrays-and-bounds", title: "Arrays, loops, and valid indexes", summary: "Visit each element of a fixed-size array without going beyond its end.", minutes: 8,
        objectives: ["Index an array from zero", "Use a bounded for loop", "Accumulate array values"],
        paragraphs: ["An array stores a fixed number of elements of one type in adjacent positions. Three elements have indexes 0, 1, and 2. Index 3 is already past the end; C does not automatically stop an out-of-bounds access.", "A for loop has initialization, a condition checked before each iteration, and an update after each body. Using i < count keeps the index within the array when count matches its number of elements."],
        example: { title: "Sum shelf stock", language: "c", code: '#include <stdio.h>\n\nint main(void) {\n    int stock[] = {4, 7, 2};\n    int total = 0;\n    for (int i = 0; i < 3; i++) {\n        total += stock[i];\n    }\n    printf("Stock: %d\\n", total);\n    return 0;\n}', expectedOutput: "Stock: 13", explanation: ["The initializer creates an array with exactly three int elements.", "The loop visits indexes 0, 1, and 2, adding 4, 7, and 2.", "When i becomes 3 the condition fails before any stock[3] access."] },
        pitfall: "Using i <= 3 here reads past the array. Out-of-bounds access is undefined behavior, not a reliable zero value.",
        tryIt: "Add a fourth stock value and update the loop bound. Explain why both changes are necessary in this example.",
        selfCheck: { question: "What is the last valid index of this three-element array?", correctIndex: 2, options: [{ label: "3", feedback: "Index 3 is the fourth position and lies outside this array." }, { label: "1", feedback: "Index 1 is the second element; there is one more valid element." }, { label: "2", feedback: "Correct. Zero-based indexes run from 0 to length minus one." }] },
      },
    ],
  },
  cpp: {
    introduction: "Learn modern C++ basics through small measurements: typed values, reusable functions, and safe iteration over a vector.",
    prerequisites: "No previous C++ required. Basic terminal use is helpful.",
    setup: "Use a C++17-compatible compiler. Save each example as lesson.cpp, compile with c++ -std=c++17 -Wall -Wextra lesson.cpp -o lesson, and run the executable.",
    lessons: [
      {
        slug: "values-and-streams", title: "Values and output streams", summary: "Combine a string and an integer with std::cout.", minutes: 6,
        objectives: ["Declare a std::string and an int", "Use stream insertion", "Keep a fixed value const"],
        paragraphs: ["C++ associates every variable with a type. std::string manages text, while int stores whole numbers. The std:: prefix names items from the standard library rather than names defined by your program.", "std::cout is an output stream. The << operator inserts each value in order. A const variable cannot be reassigned after initialization, which makes a fixed conversion factor or setting clearer to readers."],
        example: { title: "Label a measurement", language: "cpp", code: '#include <iostream>\n#include <string>\n\nint main() {\n    const std::string unit = "cm";\n    int length = 18;\n    std::cout << length << " " << unit << "\\n";\n    return 0;\n}', expectedOutput: "18 cm", explanation: ["The string header provides std::string; iostream provides std::cout.", "The space is inserted explicitly between the number and unit.", "unit is const, so assigning another string to it later would fail to compile."] },
        pitfall: "Output streams do not insert spaces for you. Include separators when joining values.",
        tryIt: "Add a width variable and print it on a second line with the same unit.",
        selfCheck: { question: "What does const communicate about unit?", correctIndex: 1, options: [{ label: "It is always an integer", feedback: "Its declared type is std::string; const is about modification." }, { label: "It cannot be reassigned after initialization", feedback: "Correct. const prevents modification through this variable." }, { label: "It prints automatically", feedback: "Only the std::cout expression prints anything here." }] },
      },
      {
        slug: "functions-and-parameters", title: "Functions with typed parameters", summary: "Give a rectangular area calculation a clear name and return type.", minutes: 7,
        objectives: ["Declare a function's input and output types", "Call a function with arguments", "Separate calculation from display"],
        paragraphs: ["A function describes a reusable operation. Its signature names the function, the type of its result, and the types of its parameters. Parameters are local names filled by arguments at the call site.", "Returning a result keeps calculation independent from the interface. An area function can be reused in terminal output, a test, or a larger computation without changing its body."],
        example: { title: "Calculate a card's area", language: "cpp", code: '#include <iostream>\n\nint area(int width, int height) {\n    return width * height;\n}\n\nint main() {\n    int card_area = area(6, 4);\n    std::cout << card_area << "\\n";\n    return 0;\n}', expectedOutput: "24", explanation: ["The leading int declares that area returns an integer.", "The call binds width to 6 and height to 4 for this invocation.", "return passes 24 to main; the function itself does not print."] },
        pitfall: "This introductory function assumes small nonnegative dimensions. An int has a limited range and does not represent every possible product.",
        tryIt: "Call area twice with different arguments and add the returned values.",
        selfCheck: { question: "Which part of int area(int width, int height) declares the result type?", correctIndex: 0, options: [{ label: "The first int", feedback: "Correct. The type before the function name describes its return value." }, { label: "width", feedback: "width is the name of the first parameter, not the result type." }, { label: "The parentheses", feedback: "The parentheses contain the parameter declarations." }] },
      },
      {
        slug: "vectors-and-range-loops", title: "Vectors and range-based loops", summary: "Visit measurements without manually managing indexes.", minutes: 7,
        objectives: ["Create a std::vector", "Append a value", "Use a range-based for loop"],
        paragraphs: ["std::vector is a sequence that can grow as values are added. Its element type appears inside angle brackets: std::vector<int> holds integers. push_back appends one element to the end.", "A range-based for loop visits each element directly. When all you need is the value, it avoids maintaining an index and a separate bound. The variable in this example is a copy of each integer, so changing it would not change the vector."],
        example: { title: "Add daily distances", language: "cpp", code: '#include <iostream>\n#include <vector>\n\nint main() {\n    std::vector<int> distances{3, 5};\n    distances.push_back(4);\n    int total = 0;\n    for (int distance : distances) {\n        total += distance;\n    }\n    std::cout << total << "\\n";\n    return 0;\n}', expectedOutput: "12", explanation: ["The vector begins with two elements, 3 and 5.", "push_back adds 4, so the loop now visits three elements.", "The accumulator receives 3 + 5 + 4, giving 12."] },
        pitfall: "Do not append to this same vector while traversing it with a range loop; growth can invalidate the loop's iterators.",
        tryIt: "Start with an empty vector and append two distances before the loop. Predict the sum.",
        selfCheck: { question: "After distances.push_back(4), how many elements are visited?", correctIndex: 2, options: [{ label: "2", feedback: "The vector started with two values, but push_back adds another." }, { label: "4", feedback: "4 is the appended value, not the number of elements." }, { label: "3", feedback: "Correct. The range loop visits the two original values and the new one." }] },
      },
    ],
  },
  java: {
    introduction: "Create simple ticket calculations while learning Java's entry point, conditions, and method calls.",
    prerequisites: "No Java experience required. Familiarity with files and a terminal is useful.",
    setup: "Use JDK 17 or newer. Save each complete example as Main.java, compile with javac Main.java, and run java Main.",
    lessons: [
      {
        slug: "types-and-main", title: "Types and the main method", summary: "Store a ticket count and print a labelled total.", minutes: 7,
        objectives: ["Recognize a Java entry point", "Declare int and String values", "Join text with a calculated result"],
        paragraphs: ["Java source is organized into classes. For these small examples, a public class named Main contains a main method that the Java launcher can call. The file name matches the public class name.", "int stores a whole number and String stores text. The + operator adds numbers but joins text when one operand is a string. Parentheses make the intended arithmetic happen before the result is joined into a message."],
        example: { title: "Total a booking", language: "java", code: 'public class Main {\n    public static void main(String[] args) {\n        int tickets = 3;\n        int price = 8;\n        String label = "Total: ";\n        System.out.println(label + (tickets * price));\n    }\n}', expectedOutput: "Total: 24", explanation: ["main is the entry point, and void means it returns no value.", "tickets * price is evaluated as integer multiplication.", "println writes the combined string followed by a line break."] },
        pitfall: "\"Total: \" + 3 + 8 gives text ending in 38. Use parentheses when the numbers should be added first.",
        tryIt: "Add a bookingFee of 2 and include it in the numeric total before joining the label.",
        selfCheck: { question: "What does System.out.println(\"Seats: \" + (2 + 3)) display?", correctIndex: 1, options: [{ label: "Seats: 23", feedback: "The parentheses force numeric addition before concatenation." }, { label: "Seats: 5", feedback: "Correct. 2 + 3 is evaluated first, then joined to the label." }, { label: "5", feedback: "The text label is still part of the expression." }] },
      },
      {
        slug: "conditions-and-booleans", title: "Conditions and Boolean logic", summary: "Require both an available seat and a valid ticket.", minutes: 6,
        objectives: ["Create boolean variables", "Combine conditions with &&", "Choose a branch"],
        paragraphs: ["A boolean holds true or false. Comparisons produce booleans, so a count can become a decision: seats > 0 asks whether a seat is available.", "The && operator means both conditions must be true. It short-circuits: if the left side is false, Java does not evaluate the right side. An if/else makes the two outcomes explicit."],
        example: { title: "Check admission", language: "java", code: 'public class Main {\n    public static void main(String[] args) {\n        int seats = 2;\n        boolean validTicket = true;\n        if (seats > 0 && validTicket) {\n            System.out.println("Welcome in");\n        } else {\n            System.out.println("Please visit the desk");\n        }\n    }\n}', expectedOutput: "Welcome in", explanation: ["seats > 0 is true because 2 is positive.", "validTicket is also true, making the combined condition true.", "Only the first branch prints; the else block is skipped."] },
        pitfall: "&& and || express different rules. Replacing && with || would allow entry when only one requirement is satisfied.",
        tryIt: "Set seats to 0 while leaving validTicket true. Predict and explain the new branch.",
        selfCheck: { question: "When is a && b true?", correctIndex: 2, options: [{ label: "When either value is true", feedback: "That describes ||. && requires both values to be true." }, { label: "When both values are false", feedback: "Two false operands cannot satisfy an AND condition." }, { label: "Only when both values are true", feedback: "Correct. Both requirements must hold for && to be true." }] },
      },
      {
        slug: "arrays-and-methods", title: "Arrays and reusable methods", summary: "Add section counts with an enhanced for loop.", minutes: 8,
        objectives: ["Pass an array into a method", "Traverse values with enhanced for", "Return a total"],
        paragraphs: ["An array groups values of the same type. int[] declares an integer array, and an initializer supplies its elements. Java checks array indexes at runtime, but you can avoid indexing entirely when you only need each value.", "An enhanced for loop assigns each element to a local variable in turn. A static method can be called from main without creating an object. Keeping the sum in a method makes the operation reusable for another array."],
        example: { title: "Count seats across sections", language: "java", code: 'public class Main {\n    static int total(int[] counts) {\n        int sum = 0;\n        for (int count : counts) {\n            sum += count;\n        }\n        return sum;\n    }\n\n    public static void main(String[] args) {\n        int[] sections = {4, 6, 3};\n        System.out.println(total(sections));\n    }\n}', expectedOutput: "13", explanation: ["The method parameter counts refers to the array passed at the call site.", "The enhanced loop visits values 4, 6, and 3 in order.", "return sends the sum to println after the loop finishes."] },
        pitfall: "Assigning a new number to count inside the enhanced loop would change that local variable, not the original array element.",
        tryIt: "Pass new int[] {} to total and explain the result without running the loop body.",
        selfCheck: { question: "What does total return for an empty array?", correctIndex: 0, options: [{ label: "0", feedback: "Correct. sum starts at 0 and no loop iteration changes it." }, { label: "null", feedback: "The method returns a primitive int, not a nullable reference." }, { label: "It always throws an exception", feedback: "An enhanced loop safely performs zero iterations for an empty array." }] },
      },
    ],
  },
}
