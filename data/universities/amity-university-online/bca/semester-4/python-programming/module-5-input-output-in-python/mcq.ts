import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which serialisation module fails when it is given objects that contain references to themselves?",
    "codeBlock": "",
    "language": "",
    "options": [
      "shutil",
      "pickle",
      "tempfile",
      "marshal"
    ],
    "answer": "marshal",
    "explanation": "Objects that refer to themselves are **recursive objects**. They are not handled by marshal, and attempting to marshal them makes the interpreter fail."
  },
  {
    "question": "A file named pop.csv is renamed to pop.mp3. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is still a CSV file with rows of text, and may not play on a smartphone",
      "It becomes a compressed music recording that plays on a smartphone",
      "It is converted to the MP3 format because the extension decides the format",
      "It becomes an executable file that opens in a media player"
    ],
    "answer": "It is still a CSV file with rows of text, and may not play on a smartphone",
    "explanation": "Renaming changes only the **file extension**, not the file format or anything else about the file."
  },
  {
    "question": "How do text files and binary files differ in what their stored bits represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bits in text files represent characters, and bits in binary files represent special data",
      "Binary files store bits in the form of readable lines ended by an EOL character",
      "Bits in text files represent special data, and bits in binary files represent characters",
      "Text files store bits and binary files store whole bytes only"
    ],
    "answer": "Bits in text files represent characters, and bits in binary files represent special data",
    "explanation": "Both kinds store a series of bits; they differ in what the bits **represent**."
  },
  {
    "question": "A program refuses to open a binary file and reports it as corrupted, although the rest of the file looks intact. Which part of the file is the likely cause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An incorrect header at the beginning of the file",
      "A missing End-of-File marker after the last character",
      "A wrong file extension in the file name",
      "A missing EOL character at the end of a line"
    ],
    "answer": "An incorrect header at the beginning of the file",
    "explanation": "**Headers** are bytes at the start of a binary file that identify its contents. A program may refuse the file if the header information is incorrect."
  },
  {
    "question": "Why is a text file less likely to become unusable than a binary file after a small error in its data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A text editor automatically checks every text file for faults before each save",
      "A tiny fault can make a binary file unreadable, but a text file error may only show when opened",
      "A binary file never has an EOF marker, so any single error always ruins that file",
      "Every text file keeps a spare copy of each line in its own header section"
    ],
    "answer": "A tiny fault can make a binary file unreadable, but a text file error may only show when opened",
    "explanation": "Text files are **less prone to corruption**, because a small error in them may only appear when the file is opened."
  },
  {
    "question": "A temporary folder is empty. What happens when this code runs?",
    "codeBlock": "# path names a file that does not exist yet\nhandler = open(path)\nprint(handler.read())",
    "language": "python",
    "options": [
      "A TypeError, because open() needs a mode argument",
      "An empty line is printed, because open() creates the missing file",
      "A ValueError, because the file has no content to read",
      "A FileNotFoundError, because the default mode r does not create a file"
    ],
    "answer": "A FileNotFoundError, because the default mode r does not create a file",
    "explanation": "If the mode is missing, **r** is used, and opening a file that is not present for reading fails with a no such file or directory error."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print(len(\"a\\nb\"), len(r\"a\\nb\"))",
    "language": "python",
    "options": [
      "3 3",
      "4 4",
      "3 4",
      "4 3"
    ],
    "answer": "3 4",
    "explanation": "In the normal string `\\n` is one newline character, so the length is 3. The **raw string** ignores escape sequences, so its four characters are kept."
  },
  {
    "question": "A program must add new records at the end of a log file and also read the log in the same run. Which mode fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "r",
      "a+",
      "w",
      "w+"
    ],
    "answer": "a+",
    "explanation": "**a+** opens the file for append and read, with the file object at the end of the file, so data can be written at the end and read at the same time."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nwith open(path, \"w\") as handler:\n    handler.write(\"data\")\nprint(handler.closed)",
    "language": "python",
    "options": [
      "data",
      "True",
      "False",
      "None"
    ],
    "answer": "True",
    "explanation": "A file opened with the **with clause** is closed automatically when control leaves it, and the `closed` attribute then returns true."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nhandler = open(path, \"w\")\nhandler.write(\"hi\")\nprint(handler.mode, handler.closed, end=\" \")\nhandler.close()\nprint(handler.closed)",
    "language": "python",
    "options": [
      "data False True",
      "w False False",
      "w False True",
      "w True False"
    ],
    "answer": "w False True",
    "explanation": "`mode` returns the access mode the file was opened in, and `closed` is false until `close()` is called."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nwith open(path, \"w\") as handler:\n    handler.write(\"abcdefghij\")\nhandler = open(path, \"r\")\nhandler.seek(5)\nprint(handler.read(2), handler.tell())\nhandler.close()",
    "language": "python",
    "options": [
      "fg 2",
      "fg 7",
      "fg 5",
      "ef 6"
    ],
    "answer": "fg 7",
    "explanation": "`seek(5)` places the file object at byte position 5 from the start, reading two characters gives 'fg', and `tell()` then reports the position **7**."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "# path names a new file in a temporary folder\nhandler = open(path, \"w\")\nhandler.write(\"abc\")\nhandler.close()\nhandler.write(\"def\")",
    "language": "python",
    "options": [
      "The file is deleted by close() and then created again by the write",
      "An error occurs, because the file has already been closed",
      "Nothing happens, because the write is ignored",
      "The text def is added to the end of the file"
    ],
    "answer": "An error occurs, because the file has already been closed",
    "explanation": "A file handler **cannot be used after it is closed**; trying to read or write gives an error."
  },
  {
    "question": "A programmer never calls close() and relies on Python's garbage collector to close the file. Which risk does this create?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The file is closed at once, so a later write raises an error",
      "The collector refuses to close files opened in write mode",
      "The file may stay open for a long time, and cleanup timing differs between implementations",
      "The file contents are deleted once the file object is destroyed"
    ],
    "answer": "The file may stay open for a long time, and cleanup timing differs between implementations",
    "explanation": "The garbage collector will close the file eventually, but the file may have been open for a long time and cleanup timing varies, so **close()** should be called explicitly."
  },
  {
    "question": "A student stores marks in variables and finds them gone when the program is run again next day. Which solution does Python offer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Write the data to a file, because files endure after the program has finished running",
      "Open the program in a+ mode so that it keeps its output",
      "Give the variables a longer lifetime by declaring them first in the program",
      "Close the program with close() so that the variables are saved"
    ],
    "answer": "Write the data to a file, because files endure after the program has finished running",
    "explanation": "Output generated while a program runs is lost when it stops, but **data files** written by Python endure after the program has completed."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nwith open(path, \"wb\") as handler:\n    handler.write(b\"AB\")\nwith open(path, \"rb\") as handler:\n    data = handler.read()\nprint(type(data).__name__, len(data))",
    "language": "python",
    "options": [
      "bytes 2",
      "str 2",
      "list 2",
      "bytes 1"
    ],
    "answer": "bytes 2",
    "explanation": "Files opened in **binary mode** are read and written in terms of bytes, so `read()` returns a bytes object of two bytes."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nwith open(path, \"w\") as handler:\n    handler.write(\"first\")\nwith open(path, \"w\") as handler:\n    handler.write(\"second\")\nwith open(path, \"r\") as handler:\n    print(handler.read())",
    "language": "python",
    "options": [
      "secondfirst",
      "second",
      "firstsecond",
      "first"
    ],
    "answer": "second",
    "explanation": "In write mode all the contents of an existing file are erased, so the second `open()` leaves only the new data."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nwith open(path, \"w\") as handler:\n    handler.write(\"abc\")\nwith open(path, \"a\") as handler:\n    handler.write(\"def\")\nwith open(path, \"r\") as handler:\n    print(handler.read())",
    "language": "python",
    "options": [
      "def",
      "abc",
      "defabc",
      "abcdef"
    ],
    "answer": "abcdef",
    "explanation": "In **append mode** the new data is written after the current data."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nwith open(path, \"w\") as handler:\n    handler.write(\"one\\n\")\n    handler.write(\"two\\n\")\nlines = []\nwith open(path, \"r\") as handler:\n    line = handler.readline()\n    while line:\n        lines.append(line.strip())\n        line = handler.readline()\nprint(lines, repr(line))",
    "language": "python",
    "options": [
      "['one', 'two'] ''",
      "['one', 'two'] None",
      "['one', 'two', ''] ''",
      "['one', 'two'] '\\n'"
    ],
    "answer": "['one', 'two'] ''",
    "explanation": "At the end of the file `readline()` returns an **empty string**, which is false and ends the loop; the last value of `line` is therefore ''."
  },
  {
    "question": "A program opens log.txt in append mode, and log.txt does not exist yet. What happens?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The data is discarded because there is no earlier content",
      "A FileNotFoundError is raised, as in read mode",
      "The program waits until another program creates the file",
      "A new empty file is created and the data is added to it"
    ],
    "answer": "A new empty file is created and the data is added to it",
    "explanation": "In write or append mode, if the file does not exist, **a new empty file is created**."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "# path names a new file in a temporary folder\nwith open(path, \"w\") as handler:\n    handler.write(\"Python is\")\n    handler.write(\"easy\")\nwith open(path) as handler:\n    print(handler.readline())",
    "language": "python",
    "options": [
      "Python is",
      "Python is easy",
      "easy",
      "Python iseasy"
    ],
    "answer": "Python iseasy",
    "explanation": "`write()` stores exactly the text given and adds no line break, so the two strings run together, as the sample program output also shows."
  },
  {
    "question": "A script only reads and writes text files, and later it must also create directories. What does it need to import?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The os module for both reading and writing files and directories",
      "Nothing for reading and writing files; the os module for directories",
      "The shutil module for directories and nothing for files",
      "The tempfile module for files and the os module for directories"
    ],
    "answer": "Nothing for reading and writing files; the os module for directories",
    "explanation": "Reading and writing files needs no additional module, but file system functionality such as handling **directories** needs the os module."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import os\n\nprint(type(os.getcwd()).__name__, type(os.getcwdb()).__name__)",
    "language": "python",
    "options": [
      "bytes str",
      "bytes bytes",
      "str str",
      "str bytes"
    ],
    "answer": "str bytes",
    "explanation": "`getcwd()` returns the path as a string, while `getcwdb()` returns it as a **binary string**."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import os\n\n# base is an existing empty temporary folder\ntarget = os.path.join(base, \"a\", \"b\")\ntry:\n    os.mkdir(target)\nexcept OSError:\n    print(\"failed\", end=\" \")\nos.makedirs(target)\nprint(os.path.isdir(target))",
    "language": "python",
    "options": [
      "failed True",
      "failed",
      "True",
      "failed False"
    ],
    "answer": "failed True",
    "explanation": "`mkdir()` builds only **one level** at a time, so the nested path fails; `makedirs()` creates every level."
  },
  {
    "question": "What does the permission value 755 mean for a directory created with mkdir()?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only the owner can read, write or access the directory",
      "It is visible and accessible by all users, but only the owner has write access",
      "Only group members can write to it, and all other users are denied",
      "The owner, group members and all other users can read and write to it"
    ],
    "answer": "It is visible and accessible by all users, but only the owner has write access",
    "explanation": "**755** is the more restrictive setting: everyone can see and access the directory, but only the owner can write to it."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "access_rights = 0o755\nprint(access_rights, access_rights == 493)",
    "language": "python",
    "options": [
      "755 True",
      "493 True",
      "755 False",
      "493 False"
    ],
    "answer": "493 True",
    "explanation": "The **0o prefix** marks an octal number, so Python reads 0o755 as octal and no manual conversion to decimal is needed; the value is 493."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as directory:\n    inside = os.path.isdir(directory)\nprint(inside, os.path.exists(directory))",
    "language": "python",
    "options": [
      "False True",
      "True True",
      "False False",
      "True False"
    ],
    "answer": "True False",
    "explanation": "Inside the `with` block the temporary directory exists; after it, the directory and its contents are completely erased."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import os\nimport shutil\n\n# base is an existing empty temporary folder\ntarget = os.path.join(base, \"year\")\nos.mkdir(target)\nwith open(os.path.join(target, \"notes.txt\"), \"w\") as handler:\n    handler.write(\"x\")\ntry:\n    os.rmdir(target)\nexcept OSError:\n    shutil.rmtree(target)\nprint(os.path.exists(target))",
    "language": "python",
    "options": [
      "False",
      "Nothing is printed",
      "An OSError traceback",
      "True"
    ],
    "answer": "False",
    "explanation": "`rmdir()` works only on an empty directory and raises OSError otherwise; **rmtree()** from the shutil module removes an entire directory tree."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "price = 40\nlabel = f\"Total: {price * 3}\"\nprice = 50\nprint(label, f\"{price * 3}\")",
    "language": "python",
    "options": [
      "Total: 120 120",
      "Total: 40 150",
      "Total: 120 150",
      "Total: 150 150"
    ],
    "answer": "Total: 120 150",
    "explanation": "An f-string is a **run-time expression**, not a constant: `label` was evaluated when price was 40, while the second f-string is evaluated after price changed."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "name = \"ab\"\nnumber = 42\nprint(f\"[{name:6}][{number:6}]\")",
    "language": "python",
    "options": [
      "[    ab][42    ]",
      "[ab    ][    42]",
      "[ab    ][42    ]",
      "[    ab][    42]"
    ],
    "answer": "[ab    ][    42]",
    "explanation": "With a width, strings are **left-justified** by default and numbers are right-justified."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "value = 3.14159\nprint(f\"[{value:8.3}]\")",
    "language": "python",
    "options": [
      "[3.14    ]",
      "[ 3.14159]",
      "[   3.142]",
      "[    3.14]"
    ],
    "answer": "[    3.14]",
    "explanation": "The **precision** 3 is the total number of digits shown (including the digits before the decimal point), so 3.14 is padded to width 8 and right-justified."
  },
  {
    "question": "Which statement about backslashes in f-strings is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Backslash escapes are not allowed anywhere inside an f-string",
      "Backslash escapes work everywhere once the string starts with the letter f",
      "Backslash escapes work inside the curly-bracket expressions but not in the literal text",
      "Backslash escapes work in the literal text but not inside the curly-bracket expressions"
    ],
    "answer": "Backslash escapes work in the literal text but not inside the curly-bracket expressions",
    "explanation": "Backslash escapes can appear in the string segments of an f-string, but **not within the curly brackets**; a different quote type can be used inside the expression instead."
  },
  {
    "question": "A script report.py is started from the command prompt with the three arguments jan, feb and mar. What does len(sys.argv) return inside the script?",
    "codeBlock": "",
    "language": "",
    "options": [
      "3",
      "2",
      "4",
      "5"
    ],
    "answer": "4",
    "explanation": "`sys.argv` includes the file name but not the python command, so the three arguments plus the file name give **4**."
  },
  {
    "question": "A script was started as python add.py 4 5, so sys.argv holds the list shown. What does this code print?",
    "codeBlock": "argv = [\"add.py\", \"4\", \"5\"]\nprint(argv[1] + argv[2], len(argv))",
    "language": "python",
    "options": [
      "45 2",
      "9 2",
      "9 3",
      "45 3"
    ],
    "answer": "45 3",
    "explanation": "`sys.argv` is a **list of strings**, so `+` joins the text '4' and '5' instead of adding numbers; the list also holds the file name, so its length is 3."
  },
  {
    "question": "A script creates one folder named Orange and another named orange in the same location. What happens?",
    "codeBlock": "",
    "language": "",
    "options": [
      "On Windows they are two different folders, on Linux they are the same folder",
      "On Windows they are the same folder, on Linux they are two different folders",
      "They are the same folder on both Windows and Linux",
      "They are two different folders on both Windows and Linux"
    ],
    "answer": "On Windows they are the same folder, on Linux they are two different folders",
    "explanation": "Windows file and directory names are **not case sensitive**, while Linux names are."
  },
  {
    "question": "A volunteer must name a file after a report. Which name cannot be used because it contains a reserved character?",
    "codeBlock": "",
    "language": "",
    "options": [
      "budget_2024.txt",
      "budget.2024.txt",
      "budget*2024.txt",
      "budget-2024.txt"
    ],
    "answer": "budget*2024.txt",
    "explanation": "Characters such as `<`, `>`, `:`, `|`, `?` and **`*`** are reserved and must not appear in file or directory names."
  },
  {
    "question": "On a Linux system the current directory is /home/asha/fauna. Which relative path refers to the file /home/asha/langur.txt?",
    "codeBlock": "",
    "language": "",
    "options": [
      "/langur.txt",
      "./langur.txt",
      "../../langur.txt",
      "../langur.txt"
    ],
    "answer": "../langur.txt",
    "explanation": "Two consecutive periods stand for the **parent directory**; a single period would mean the current directory (fauna)."
  },
  {
    "question": "Which path is a fully qualified (absolute) path on a Linux system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "/var/log/app.log",
      "log/app.log",
      "../app.log",
      "./app.log"
    ],
    "answer": "/var/log/app.log",
    "explanation": "A fully qualified path contains the **root** and the complete directory list; the other paths start from the current directory."
  },
  {
    "question": "A student believes a folder must follow different naming rules from a file. Which statement corrects this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A directory is a file with a special property, so the same naming requirements apply",
      "A directory may contain a slash in its name, but a file may not",
      "A directory name is case sensitive on every operating system, a file name is not",
      "A directory name must have an extension, but a file name need not"
    ],
    "answer": "A directory is a file with a special property, so the same naming requirements apply",
    "explanation": "A **directory** is simply a file marked as a directory, so it follows the same naming requirements as a regular file."
  },
  {
    "question": "Which pair gives the root directory of the primary partition on a Windows system and on a Linux system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "/ on Windows and C: on Linux",
      "C: on Windows and .. on Linux",
      "D: on Windows and / on Linux",
      "C: on Windows and / on Linux"
    ],
    "answer": "C: on Windows and / on Linux",
    "explanation": "The root directory is the highest directory: **C:** on Windows and **/** (forward slash) on Linux."
  },
  {
    "question": "What happens when this code is run?",
    "codeBlock": "amount = 10000\nif amount > 2999\n    print(\"eligible\")",
    "language": "python",
    "options": [
      "It runs, but skips the body of the if statement",
      "It runs and raises a NameError when amount is compared",
      "It prints eligible, then reports a warning about the colon",
      "The interpreter refuses to run it and reports a SyntaxError"
    ],
    "answer": "The interpreter refuses to run it and reports a SyntaxError",
    "explanation": "A syntax error breaks the rules of the language, so the interpreter **refuses to run** the program until it is corrected; here the colon after the condition is missing."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "d = {\"a\": 1}\ntry:\n    print(d[\"a\"], d[\"b\"])\nexcept KeyError:\n    print(\"missing\")",
    "language": "python",
    "options": [
      "1 missing",
      "KeyError",
      "missing",
      "1"
    ],
    "answer": "missing",
    "explanation": "`d[\"b\"]` raises a **KeyError** because the key is not in the dictionary, so the print call never happens and the handler prints missing."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "class AppError(Exception):\n    pass\n\n\nclass FileProblem(AppError):\n    pass\n\n\ntry:\n    try:\n        raise AppError(\"x\")\n    except FileProblem:\n        print(\"inner\")\nexcept AppError:\n    print(\"outer\")",
    "language": "python",
    "options": [
      "inner outer",
      "outer",
      "inner, then the program stops with an error",
      "inner"
    ],
    "answer": "outer",
    "explanation": "An except clause handles exceptions of its class and classes **inherited from** it, but not the classes it is derived from. An AppError is not a FileProblem, so only the outer handler matches."
  },
  {
    "question": "Why might a programmer deliberately raise a built-in exception in a test program?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To define a new exception class",
      "To test an exception handler",
      "To make the interpreter skip the try statement",
      "To turn a syntax error into a runtime error"
    ],
    "answer": "To test an exception handler",
    "explanation": "Built-in exceptions can be triggered by user code, for example to **test an exception handler**."
  },
  {
    "question": "A student reads an error message that ends with the line ZeroDivisionError followed by a short description. What does this last line give?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The name of the user-defined handler that will catch the error",
      "The type of the exception that occurred and details of what triggered it",
      "The line number where the program was last saved",
      "The source lines of the stack traceback in the order they ran"
    ],
    "answer": "The type of the exception that occurred and details of what triggered it",
    "explanation": "The last line names the **exception type** and gives its details; the part before it is the stack traceback showing the context."
  },
  {
    "question": "A program checks the result of every step with a decision. Why does Python offer try/except as an alternative?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Too many checks can hide the main steps for the common cases",
      "Decisions run slower than a try statement in every program",
      "Decisions cannot test for errors that happen while the program runs",
      "A function can never return a special value to signal a failure"
    ],
    "answer": "Too many checks can hide the main steps for the common cases",
    "explanation": "Programs cluttered with decisions lose sight of the main mechanism; with **exception handling** the programmer says 'do these steps, and if any problems arise, handle them'."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "def check(n):\n    if n < 0:\n        raise ValueError(\"negative\")\n    return n\n\n\nprint(check(2))\nprint(check(-1))\nprint(\"done\")",
    "language": "python",
    "options": [
      "It prints 2, -1 and done without any error",
      "It prints 2, then ends with a ValueError and never prints done",
      "It prints 2 and done, then reports the ValueError",
      "It ends with a ValueError before printing anything"
    ],
    "answer": "It prints 2, then ends with a ValueError and never prints done",
    "explanation": "A raised exception that is not handled **propagates up** to the top-level default handler, which ends the program with an error message."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "class LowBalance(Exception):\n    pass\n\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise LowBalance(\"need \" + str(amount - balance) + \" more\")\n    return balance - amount\n\n\ntry:\n    withdraw(50, 80)\nexcept LowBalance as err:\n    print(err)",
    "language": "python",
    "options": [
      "30",
      "LowBalance",
      "need 30 more",
      "need 80 more"
    ],
    "answer": "need 30 more",
    "explanation": "The user-defined `LowBalance` class inherits from Exception, so it can be raised with a message and caught with `as err`; printing the exception shows that message."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def ratio(a, b):\n    try:\n        r = a / b\n        print(\"computed\", end=\" \")\n    except ZeroDivisionError:\n        print(\"zero\", end=\" \")\n    print(\"end\", end=\" \")\n\n\nratio(6, 0)\nratio(6, 3)",
    "language": "python",
    "options": [
      "zero computed end",
      "computed end zero end",
      "zero end computed end",
      "zero end end computed"
    ],
    "answer": "zero end computed end",
    "explanation": "When the division fails, control leaves the try body for the matching **except**, and execution then continues after the try statement; when it succeeds, the except is skipped."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "try:\n    raise ValueError(\"math domain error\")\nexcept ValueError as exc:\n    if str(exc) == \"math domain error\":\n        print(\"Bad coefficient\")\n    else:\n        print(\"Other value error\")",
    "language": "python",
    "options": [
      "ValueError raised",
      "math domain error",
      "Other value error",
      "Bad coefficient"
    ],
    "answer": "Bad coefficient",
    "explanation": "With `as`, Python assigns the actual **exception object** to the variable, so converting it to a string lets the handler examine the message."
  },
  {
    "question": "Why does this code fail?",
    "codeBlock": "try:\n    value = int(\"7\")\nfinally:\n    print(\"done\")\nexcept ValueError:\n    print(\"bad\")",
    "language": "python",
    "options": [
      "The finally clause may only follow an else clause",
      "The finally clause is placed before the except clause",
      "The except clause needs an else clause after it",
      "A try statement may not contain both except and finally"
    ],
    "answer": "The finally clause is placed before the except clause",
    "explanation": "In the unified statement the order must be **try, except, else, finally**; breaking the order gives a syntax error before the code starts."
  },
  {
    "question": "A program opens a server connection and must close it whether or not the work in between raises an error. Which statement fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "try with an else clause that closes the connection",
      "try with a finally clause that closes the connection",
      "A decision that tests the connection after the try",
      "try with an except clause that closes the connection"
    ],
    "answer": "try with a finally clause that closes the connection",
    "explanation": "A **finally** clause always runs on the way out of the try statement, which makes it right for cleanup such as file closures and server disconnects. An except runs only when an error occurs."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def trial(text):\n    log = []\n    try:\n        number = int(text)\n    except ValueError:\n        log.append(\"except\")\n    else:\n        log.append(\"else\")\n    finally:\n        log.append(\"finally\")\n    return log\n\n\nprint(trial(\"5\"), trial(\"x\"))",
    "language": "python",
    "options": [
      "['else', 'except', 'finally'] ['except', 'finally']",
      "['finally', 'else'] ['finally', 'except']",
      "['else', 'finally'] ['except', 'finally']",
      "['else', 'finally'] ['except']"
    ],
    "answer": "['else', 'finally'] ['except', 'finally']",
    "explanation": "The **else** block runs only if no exception is triggered, an except block runs only for a matching error, and finally runs in both cases."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "log = []\ntry:\n    try:\n        raise ValueError(\"bad\")\n    except ValueError:\n        log.append(\"handler\")\n        raise RuntimeError(\"again\")\n    finally:\n        log.append(\"finally\")\nexcept RuntimeError:\n    log.append(\"outer\")\nprint(log)",
    "language": "python",
    "options": [
      "['handler', 'outer']",
      "['handler', 'outer', 'finally']",
      "['handler', 'finally', 'outer']",
      "['finally', 'handler', 'outer']"
    ],
    "answer": "['handler', 'finally', 'outer']",
    "explanation": "The **finally** block is executed even when a handler raises a new exception, and it runs before the new exception reaches the outer handler."
  },
  {
    "question": "Why does this code fail?",
    "codeBlock": "try:\n    value = int(\"7\")\nelse:\n    print(\"no error\")\nfinally:\n    print(\"done\")",
    "language": "python",
    "options": [
      "The else clause has no except clause before it",
      "The finally clause may not follow an else clause",
      "A try statement with an else also needs two finally clauses",
      "The int() call may not be used inside a try body"
    ],
    "answer": "The else clause has no except clause before it",
    "explanation": "An **else** clause can exist only if there is at least one except clause; breaking this restriction gives a syntax error."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "class Guard:\n    def __enter__(self):\n        print(\"enter\", end=\" \")\n        return \"res\"\n\n    def __exit__(self, exc_type, exc_value, tb):\n        print(\"exit\", end=\" \")\n\nwith Guard() as r:\n    print(\"body\", r, end=\" \")\nprint(\"after\")",
    "language": "python",
    "options": [
      "enter body Guard exit after",
      "enter body res exit after",
      "body res enter exit after",
      "enter exit body res after"
    ],
    "answer": "enter body res exit after",
    "explanation": "`__enter__()` runs first and its return value is bound to the name after `as`. `__exit__()` runs as soon as the code inside the **with** block has finished, before the statement after the block."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "from contextlib import contextmanager\n\n@contextmanager\ndef tag(name):\n    print(\"open\", name, end=\" \")\n    try:\n        yield name.upper()\n    finally:\n        print(\"close\", name, end=\" \")\n\nwith tag(\"a\") as t:\n    print(\"use\", t, end=\" \")\nprint(\"done\")",
    "language": "python",
    "options": [
      "open a close a use A done",
      "open a use A done close a",
      "open a use A close a done",
      "use A open a close a done"
    ],
    "answer": "open a use A close a done",
    "explanation": "The code before `yield` runs when the with block is entered, and the yielded value is bound after `as`. When the body ends, the generator resumes and runs the code after `yield`, which here is the **finally** part."
  },
  {
    "question": "A programmer wants objects of their own class Connection to be usable in a with statement. What must be added to the class?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A method named with() that opens the resource",
      "A close() method called from the constructor",
      "The @contextmanager decorator on the class __init__()",
      "The methods __enter__() and __exit__()"
    ],
    "answer": "The methods __enter__() and __exit__()",
    "explanation": "A class supports the **with** statement when it defines `__enter__()` and `__exit__()`. This interface is called a context manager."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def fetcher(data, i):\n    print(\"in\", i, end=\" \")\n    value = data[i]\n    print(\"got\", value, end=\" \")\n    return value\n\ntry:\n    fetcher([10, 20], 5)\n    print(\"next\", end=\" \")\nexcept IndexError:\n    print(\"caught\", end=\" \")\nprint(\"continuing\")",
    "language": "python",
    "options": [
      "in 5 next caught continuing",
      "in 5 caught next continuing",
      "in 5 got 5 caught continuing",
      "in 5 caught continuing"
    ],
    "answer": "in 5 caught continuing",
    "explanation": "Once the exception is caught, control continues after the **whole try statement**, not after the statement that raised it, so \"next\" is never printed. The function that raised cannot be resumed."
  },
  {
    "question": "A server program calls a function that sometimes raises an exception, and the server must stay operational. What should the programmer do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Call the function again from the except clause until it succeeds",
      "Wrap the call in a try statement with an except clause naming the exception",
      "Leave the call unprotected so Python applies its default behaviour",
      "Let the handler resume the failed function from the line that raised"
    ],
    "answer": "Wrap the call in a try statement with an except clause naming the exception",
    "explanation": "Server applications must often remain operational despite internal problems, so the call is wrapped in a **try** statement. A function that exited because of an exception cannot be resumed."
  },
  {
    "question": "Which statement correctly relates marshal and pickle?",
    "codeBlock": "",
    "language": "",
    "options": [
      "marshal exists mainly to support .pyc files, so pickle is used for Python objects",
      "marshal serialises class instances, while pickle handles only built-in types",
      "marshal and pickle are the same module under two different names",
      "pickle exists mainly to support .pyc files, so marshal is used for Python objects"
    ],
    "answer": "marshal exists mainly to support .pyc files, so pickle is used for Python objects",
    "explanation": "**marshal** is a more basic serialisation package whose primary purpose is to support `.pyc` files. For serialising Python objects, pickle should be used."
  },
  {
    "question": "A program must save instances of its own Employee class to disk and restore them in a later run. Why is marshal unsuitable here?",
    "codeBlock": "",
    "language": "",
    "options": [
      "marshal saves class instances but loses the shared references",
      "marshal can store only strings and numbers, never dictionaries",
      "marshal cannot serialise user-defined classes and their instances",
      "marshal writes only to dbm database files, not to ordinary files"
    ],
    "answer": "marshal cannot serialise user-defined classes and their instances",
    "explanation": "User-defined classes and their instances cannot be serialised using **marshal**. Pickle can save and restore them, provided the class definition is importable."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import pickle\n\nshared = [1, 2]\ndata = {\"a\": shared, \"b\": shared}\ncopy = pickle.loads(pickle.dumps(data))\ncopy[\"a\"].append(3)\nprint(copy[\"b\"], copy[\"a\"] is copy[\"b\"], shared)",
    "language": "python",
    "options": [
      "[1, 2] True [1, 2]",
      "[1, 2, 3] True [1, 2]",
      "[1, 2] False [1, 2]",
      "[1, 2, 3] True [1, 2, 3]"
    ],
    "answer": "[1, 2, 3] True [1, 2]",
    "explanation": "Pickle keeps a single copy of an object that is referenced twice, so after loading, `copy[\"a\"]` and `copy[\"b\"]` are the **same list**. The loaded data is independent of the original `shared` list."
  },
  {
    "question": "A team plans to keep serialised data for several years and read it with newer Python releases. What is the risk of using marshal?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It always makes a separate copy of each shared object",
      "Its format is not assured to work across Python versions",
      "It cannot serialise lists and dictionaries of numbers",
      "It can be read only by the program that created the file"
    ],
    "answer": "Its format is not assured to work across Python versions",
    "explanation": "The implementers may change the **marshal** format in non-backwards compatible ways, because their main goal is to support `.pyc` files."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import dbm\nimport os\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = os.path.join(folder, \"captions\")\n    db = dbm.open(path, \"c\")\n    db[\"a.png\"] = \"First photo\"\n    db[\"a.png\"] = \"Second photo\"\n    db.close()\n    db = dbm.open(path, \"c\")\n    print(db[\"a.png\"], len(db))\n    db.close()",
    "language": "python",
    "options": [
      "b'Second photo' 2",
      "Second photo 1",
      "b'Second photo' 1",
      "b'First photo' 1"
    ],
    "answer": "b'Second photo' 1",
    "explanation": "Assigning to an existing key makes dbm **overwrite** the old value, so the database still has one entry. Reading a value returns a bytes object, which is shown starting with `b`."
  },
  {
    "question": "How does a dbm database, which maps keys to values, differ from an ordinary dictionary?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It can use any object, including lists, as a key",
      "It is stored on disc, so its contents survive the end of the program",
      "It is created by a plain assignment, without opening anything",
      "It keeps its data in memory for faster access than a dictionary"
    ],
    "answer": "It is stored on disc, so its contents survive the end of the program",
    "explanation": "Many databases are structured like a dictionary, but a **database** is stored on disc (or other permanent storage) and so survives the termination of the program."
  },
  {
    "question": "A program has opened a dbm database as db. Which statement about using db like a dictionary is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A for loop over db works, but methods such as keys and items are not supported",
      "The methods keys and items work, but a for loop over db is not allowed",
      "Neither a for loop nor dictionary methods can be used on db",
      "Every dictionary method works exactly as it does on a dict"
    ],
    "answer": "A for loop over db works, but methods such as keys and items are not supported",
    "explanation": "A database object can be used like a dictionary for most operations, but some methods such as `keys` and `items` are incompatible with it. **Iteration** with a for loop works."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "import os\nimport pickle\nimport tempfile\n\nwith tempfile.TemporaryDirectory() as folder:\n    path = os.path.join(folder, \"data.pkl\")\n    with open(path, \"w\") as f:\n        pickle.dump({\"a\": 1}, f)",
    "language": "python",
    "options": [
      "The file is created in binary mode automatically",
      "An error occurs, because pickling needs a binary file",
      "An error occurs, because a dictionary cannot be pickled",
      "The dictionary is saved to the file as readable text"
    ],
    "answer": "An error occurs, because pickling needs a binary file",
    "explanation": "Pickling produces a byte stream, so it should be done with **binary files**. Opening the file with `\"wb\"` fixes the problem."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "try:\n    value = int(\"5\")\nexcept ValueError:\n    print(\"bad\", end=\" \")\nfinally:\n    print(\"cleanup\")",
    "language": "python",
    "options": [
      "cleanup",
      "Nothing is printed",
      "bad cleanup",
      "bad"
    ],
    "answer": "cleanup",
    "explanation": "Since Python 2.5 the two forms are unified, so **finally**, except and else clauses can be blended in the same statement."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def foo():\n    try:\n        return 1\n    finally:\n        return 2\n\nk = foo()\nprint(k)",
    "language": "python",
    "options": [
      "Nothing, because it raises an error",
      "3",
      "2",
      "1"
    ],
    "answer": "2",
    "explanation": "A finally block cannot be skipped, so its `return 2` runs even though the try block has already reached `return 1`, and it supplies the returned value."
  }
];
