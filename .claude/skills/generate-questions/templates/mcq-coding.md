# Coding MCQ rules

Follow everything in `mcq.md`, plus these. Every coding question needs a `verify` block (see
`format.md`): the checker compiles and runs it (C, C++, Python, Java), so a wrong answer is
caught, not shipped.

## Kinds to mix (`kind`)
- `code-output` (about half): "What does this code print?" Short programs (5-20 lines) that use
  this module's constructs: loops, arrays, pointers, strings, functions, recursion, structures,
  stacks, queues, linked lists, sorting… (Python: lists, slicing, dicts, string methods,
  comprehensions, functions, classes; Java: classes, constructors, inheritance, overloading,
  overriding, static, strings, arrays, exceptions…) Trace-worthy, not trivial: an off-by-one boundary, a
  pointer step, a recursion depth, an operator precedence the module teaches.
  `verify.expect: "output"`; options in the exact printed format; distractors are the outputs of
  the typical mistakes (off-by-one, wrong precedence, pre vs post increment, integer division).
- `code-error`: "Which line causes a compile error / what is wrong?" `verify.expect:
  "compile_error"` with `fixed`, or `runs` + `output` for a logic bug (the code runs but gives the
  wrong result; the question asks why). Python/Java may also use `expect: "runtime_error"` with
  `error` set to the exception name ("What happens when this runs?").
- `code-complete`: "Which statement completes the function so that it …?" Put a marked gap in
  the codeBlock (`/* ____ */`; Python `# ____`; Java `/* ____ */`). `verify.program` is the completed program with the correct option
  inserted, `expect: "output"` with `output` set to what the completed program prints (the answer
  is a statement here, not an output).
- `code-concept`: complexity, behaviour or the purpose of a given snippet. `expect: "runs"`.

## Code style
- Standard C11 (or C++17 for cpp), compiles with `gcc -Wall -Wextra` without warnings.
- Python 3 that runs under `py -3 -I` without warnings; Java 17 that compiles with `javac -Xlint:all`
  without warnings.
- Indent with 4 spaces, one statement per line, meaningful but short names.
- Match the algorithms and naming of the PDF (if it calls the stack array `stack[MAX]` with
  `top`, do the same), but write correct standard C even where the PDF's listing is Turbo C.
- Deterministic: no `rand()`/`random` without a fixed seed, no printed `set` order or default
  `toString()` hashes, no time, no addresses printed, no reading
  uninitialised memory, no reliance on `sizeof` values other than `char`.
- Programs that read input put it in `verify.stdin`; the question shows the input.
- The `codeBlock` students see should be the part that matters. Put includes and `main` (Java: the
  class and `main`) in `verify.program` only, unless the question is about them. Python fragments
  are usually the whole program.
