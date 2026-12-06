import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Keeping the Library Audit Log Closed When an Entry Fails",
    "description": "Greenfield College Library records every book issue and return in a text file named audit.log. A clerk's script calls a function for each batch of entries. The function opens the log with `open()` in write mode, writes the text, and calls `close()` on the last line.\n\nLast week a batch contained an empty entry. The function raised a ValueError before it reached `close()`. The main program caught the error and carried on, but the librarian found that the log was missing the entries of that batch. The head librarian suspects that the file was never closed properly, because many changes to a file do not take effect until it is properly closed.\n\nThe college's developer wants a design that closes the file in every case: when the batch is fine, when a bad entry raises an exception, and when the error is not handled in the function at all. She also wants the error to stay visible to the main program, which decides whether to ask the clerk for a correction. Finally, she wants the log opening code placed in one reusable function, so that every part of the system that writes to the log uses the same safe pattern. The starting code below shows the current function. The new code will be tested with a temporary directory, so no real log is touched.",
    "codeBlock": "def save_entry(path, text, fail):\n    f = open(path, \"w\")\n    f.write(text)\n    if fail:\n        raise ValueError(\"bad entry\")\n    f.close()",
    "language": "python",
    "mcq": [
      {
        "question": "In save_entry, why is the log incomplete when fail is True?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The file is opened in write mode, which refuses new text after an error",
          "The ValueError is raised before close() runs, so the file is not closed properly",
          "The ValueError is caught inside the function and the file is deleted",
          "The write() call is skipped because the function raised an exception"
        ],
        "answer": "The ValueError is raised before close() runs, so the file is not closed properly",
        "explanation": "An exception raised before `close()` prevents the file from closing properly, and many changes to files do not take effect until the file is closed."
      },
      {
        "question": "Which change to save_entry guarantees that the file is closed even when the bad entry raises an exception?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Open the file with a with statement and remove the close() call",
          "Open the file in append mode instead of write mode",
          "Raise the ValueError before the write() call",
          "Move the close() call to the first line after open()"
        ],
        "answer": "Open the file with a with statement and remove the close() call",
        "explanation": "The **with** statement guarantees that a resource is released correctly, so no explicit `close()` is needed."
      },
      {
        "question": "The developer moves the opening code into a function open_log() decorated with @contextmanager and containing try, yield and finally. What does the finally part do?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It hands the open file to the caller of open_log()",
          "It closes the file only when the with block raises a ValueError",
          "It stops the ValueError so the main program never sees it",
          "It closes the file when the with block ends, whether or not an exception occurred"
        ],
        "answer": "It closes the file when the with block ends, whether or not an exception occurred",
        "explanation": "The code after `yield` releases the acquired resource when control returns to the function. A **finally** block always runs."
      },
      {
        "question": "With open_log() in place, a ValueError is raised inside the with block and the function that uses it does not handle it. What does the main program see?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The ValueError is raised again as a different exception when the file closes",
          "The ValueError is cleared by the finally block and the main program continues quietly",
          "The with block is resumed after the failing entry and the batch is completed",
          "The file is closed first and the ValueError then keeps propagating to the main program"
        ],
        "answer": "The file is closed first and the ValueError then keeps propagating to the main program",
        "explanation": "A finally clause does not end the exception: if an exception is active when it runs, the exception continues to propagate afterwards."
      },
      {
        "question": "In the new design, what is the role of the yield statement in open_log()?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It repeats the body of the with statement for each entry",
          "It makes open_log() a generator function that hands the open file to the with block",
          "It closes the file and returns control to the caller at once",
          "It converts the ValueError into a normal return value"
        ],
        "answer": "It makes open_log() a generator function that hands the open file to the with block",
        "explanation": "Because of the `yield` statement the function is a **generator function**; the yielded resource descriptor goes to the caller, and the function resumes after the block."
      }
    ],
    "briefs": [
      {
        "question": "Write a complete program that implements open_log() with the contextlib module, uses it to write a batch of entries that contains one empty entry, and shows what the log holds afterwards. Explain how the program makes sure the file is closed.",
        "answer": "The program defines a context manager with the `contextlib` module, uses it to write the log entries, and shows that the file is closed and holds the earlier entries even though a bad entry raises an exception.\n\n### Approach\n1. Import `contextmanager` from `contextlib`. The class-based interface with `__enter__()` and `__exit__()` is not the only way to support the `with` statement; `contextlib` offers another.\n2. Define `open_log(path)` and decorate it with `@contextmanager`. Because it contains a `yield` statement, it is a generator function.\n3. Inside the function, `open(path, \"w\")` creates the resource descriptor. The `try` block yields it, so the caller receives the open file as the name after `as`.\n4. The `finally` block holds `log.close()`. When the code inside the `with` block has run, control returns to `open_log()`, and the code after `yield` releases the acquired resource.\n5. `save_entries()` writes each entry with `with open_log(path) as log:` and raises `ValueError` for an empty entry.\n\n### Walk through the run\nThe batch is `[\"issue\", \"return\", \"\", \"renew\"]`. The first two entries are written. The third is empty, so the function raises `ValueError(\"empty entry\")` inside the `with` block. The `finally` block runs and closes the file. A finally clause does not end the exception, so the error propagates to the `try` statement in the main program, which prints `error: empty entry`. The program then reads the file back and prints `['issue', 'return']`. The two good entries are in the log because the file was closed properly, and `renew` was never written because the exception ended the loop.\n\n### Why this design fits the case\n| Requirement | How the code meets it |\n|---|---|\n| File closed in every case | `finally` always runs |\n| Error visible to the main program | the exception keeps propagating after the file is closed |\n| One reusable opening pattern | every caller writes `with open_log(path) as log:` |\n\nThe `with` statement helps prevent defects and leaks by making sure a resource is correctly released when the code that uses it has finished running. The temporary directory keeps the test away from any real log.",
        "codeBlock": "import os\nimport tempfile\nfrom contextlib import contextmanager\n\n@contextmanager\ndef open_log(path):\n    log = open(path, \"w\")\n    try:\n        yield log\n    finally:\n        log.close()\n\ndef save_entries(path, entries):\n    with open_log(path) as log:\n        for entry in entries:\n            if entry == \"\":\n                raise ValueError(\"empty entry\")\n            log.write(entry + \"\\n\")\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = os.path.join(folder, \"audit.log\")\n    try:\n        save_entries(path, [\"issue\", \"return\", \"\", \"renew\"])\n    except ValueError as err:\n        print(\"error:\", err)\n    with open(path) as f:\n        print(f.read().split())",
        "language": "python"
      },
      {
        "question": "Compare the three ways of closing the audit log (a plain close() call, a try/finally block, and the with statement). Recommend one for the library system and justify it.",
        "answer": "The library script can close its log in three ways: a plain `close()` call, a try/finally block, or the `with` statement. They differ in what happens when an exception occurs between opening and closing, and the case study shows that difference.\n\n### Plain open, write, close\nThis is the original `save_entry`. If an exception occurs during the write or any other statement before `close()`, the file may not close properly, and many changes to files do not take effect until the file is closed. That explains the missing entries after the empty entry raised a ValueError.\n\n### try/finally\nThe `finally` block is always executed, whether or not an exception occurred, so putting `close()` there guarantees that the file is closed, even if the try block contains a return statement. It handles all exceptions, but the block must be written out at every place where a file is used. A finally clause also does not end the exception: if an exception is active, it continues to propagate afterwards. That suits the library, because the main program must still see the error. The finally block should not be used to write to the file, since an exception raised there is not captured by the except block.\n\n### The with statement\nThe `with` statement gives the same guarantee in fewer lines, and there is no need to call `close()`. It guarantees that a resource is acquired and released correctly and helps prevent defects and leaks. The same behaviour can be offered by user-defined objects: a class with `__enter__()` and `__exit__()` methods is a context manager, and a generator function decorated with `@contextmanager` is an alternative.\n\n| Approach | Closed after an exception | Code needed at each use |\n|---|---|---|\n| open, write, close | no | short, but unsafe |\n| try/finally | yes | a full try block |\n| with statement | yes | one line |\n\n### Recommendation\nThe developer should use the `with` statement, with the opening logic placed in one `open_log()` function built with `contextlib`. Every part of the system then gets the same guarantee that the log is closed, and a bad entry still reaches the main program as an exception, which the clerk can be asked to correct.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
