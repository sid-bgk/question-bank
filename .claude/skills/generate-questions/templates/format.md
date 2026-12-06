# Output format for question writers

Write one JSON file: `{ "module": "<key>", "mcq": [...], "brief": [...], "case_study": [...] }`.
Plain JSON: no comments, no trailing commas, no markdown fences around it.

Fields students see go into the app. `section`, `level`, `kind`, `evidence` and `verify` are for
checking only: `qb write` moves them to `provenance.json`, they never reach students.

## MCQ

```json
{
  "question": "Which device forwards packets between different IP networks?",
  "codeBlock": "",
  "language": "",
  "options": ["Router", "Switch", "Hub", "Repeater"],
  "answer": "Router",
  "explanation": "A **router** connects networks and forwards packets by their destination IP address.",
  "section": "4.1",
  "level": "understand",
  "kind": "concept",
  "evidence": { "page": 114, "quote": "Routers connect networks and forward packets based on the destination IP address" }
}
```

- `level`: `recall` | `understand` | `apply`.
- `kind`: `concept` | `code-output` | `code-error` | `code-complete` | `code-concept` | `check-your-understanding`.
- `answer` is a copy of one option, character for character.
- `explanation`: 1-3 sentences, markdown allowed, says *why* the answer is right (from the PDF).
- `evidence`: the page number from the `=== page N ===` marker and a quote copied **exactly** from
  that page of `source.txt`: one contiguous run of 8-40 words that proves the answer. Several facts
  need several quotes: `"evidence": [{...}, {...}]`. No quote = no question.

## Brief

```json
{
  "question": "Explain how a router decides where to forward a packet. Include the role of the routing table.",
  "answer": "300-400 words of markdown ...",
  "codeBlock": "",
  "language": "",
  "section": "4.2",
  "evidence": [{ "page": 116, "quote": "..." }, { "page": 117, "quote": "..." }]
}
```

## Case study

```json
{
  "title": "Re-addressing a Growing Branch Office",
  "description": "150-400 words: a realistic scenario that applies this module's concepts ...",
  "codeBlock": "",
  "language": "",
  "section": "4.3",
  "evidence": [{ "page": 120, "quote": "..." }],
  "mcq": [ { "question": "...", "options": [...], "answer": "...", "explanation": "...", "evidence": {...} } ],
  "briefs": [ { "question": "...", "answer": "300-400 words ...", "evidence": [...] } ]
}
```
Note the key is `briefs` (plural) inside a case study: that is what the app shows.

## Code (`codeBlock` + `verify`)

Any item with a `codeBlock` must have a `verify` block, or it is rejected:

```json
"codeBlock": "int a[5] = {1, 2, 3, 4, 5};\nint *p = a + 1;\nprintf(\"%d %d\", *p, *(p + 2));",
"language": "c",
"options": ["2 4", "1 3", "2 3", "3 5"],
"answer": "2 4",
"verify": {
  "expect": "output",
  "program": "#include <stdio.h>\n\nint main(void) {\n    int a[5] = {1, 2, 3, 4, 5};\n    int *p = a + 1;\n    printf(\"%d %d\", *p, *(p + 2));\n    return 0;\n}\n",
  "stdin": ""
}
```

- `codeBlock` is what students see, without ``` fences. It must appear inside `verify.program`
  unchanged (the program adds `#include`s and `main` around a fragment).
- `language`: lowercase `c`, `cpp`, `python` or `java` (the languages the checker can run).
- `verify.expect`:
  - `output`: program must compile (Python: parse) and run cleanly; `answer` must equal its exact stdout
    (whitespace aside). Write options in the exact output format, e.g. `"2 4"` not `"2 and 4"`.
  - `runs`: program must compile and run cleanly (questions about behaviour, not output).
    Add `"output": "..."` if you rely on what it prints.
  - `compile_error`: for find-the-error questions; the code must fail to compile (Python: a
    `SyntaxError`/`IndentationError`, found without running). Add `"fixed": "..."` with the corrected
    full program, which must compile.
  - `runtime_error` (Python and Java only): the program must exit with an error, e.g. a Python
    `ZeroDivisionError` or a Java `ArrayIndexOutOfBoundsException`. Set `"error": "ZeroDivisionError"`
    to require that name in the traceback, and `"output"` for anything it prints before failing.
  - `ub`: C/C++ only, for questions whose answer is "undefined behaviour"; the sanitizer must detect it.
- `stdin`: input for programs that read input (`scanf`, Python `input()`, Java `Scanner`).
- `mainClass` (Java, optional): the class to run when it is not the public class or the class
  whose body declares `main`.
- C: standard C11 only: `int main(void)`, `return 0;`, no `conio.h`, `clrscr()`, `getch()`, `void main`.
  If the PDF uses Turbo C style, teach the same concept in standard C.
- Never base an answer on undefined or implementation-defined behaviour (`i++ + ++i`, uninitialised
  variables, signed overflow, `sizeof(int)` assumptions, order of argument evaluation). The checker
  compiles with gcc -O0, gcc -O2 and clang + sanitizer and rejects any difference.
- Python: Python 3 (3.12 on this machine), run with `py -3 -I` twice under different hash seeds; any
  difference is rejected, so never print a `set` of strings or rely on its order. No `print` of
  object addresses (`<__main__.A object at 0x...>`), `id()`, `random` without `random.seed`, or time.
  The PDF may use Python 2 syntax (`print x`): teach the same idea in Python 3.
- Java: Java 17 (`javac -Xlint:all`, then `java`), run twice; output must match. Name the file's
  class `Main` or make the class with `main` public. Never print default `toString()` hashes
  (`Obj@1b6d3586`) or iterate a `HashSet`/`HashMap` for printed output.
