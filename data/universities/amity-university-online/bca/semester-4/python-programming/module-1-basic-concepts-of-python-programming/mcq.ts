import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "What does the Python compiler produce from source code before the program runs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A copy of the source code with errors removed",
      "Byte code that the CPU cannot execute directly",
      "An executable file for the target operating system",
      "Machine code that the hardware executes directly"
    ],
    "answer": "Byte code that the CPU cannot execute directly",
    "explanation": "Python does not translate code into machine code. It converts it to **byte code** (.pyc or .pyo), which the CPU cannot understand and which the Python Virtual Machine executes."
  },
  {
    "question": "A student runs a Python script in which one line is badly formatted. At which stage is the problem reported?",
    "codeBlock": "",
    "language": "",
    "options": [
      "After the PVM has already executed every line of the script",
      "While the compiler checks the syntax of each line, before the PVM runs anything",
      "Only after the script is built into an executable file",
      "While the byte code is being copied to the target machine"
    ],
    "answer": "While the compiler checks the syntax of each line, before the PVM runs anything",
    "explanation": "In step 1 the compiler examines the syntax of each line. If an error occurs, translation is **halted at once** and an error notice is shown, so the PVM never receives byte code."
  },
  {
    "question": "A team needs a simulation package that is too specialised to be part of Python’s standard library. Where does the module describe such facilities as being provided?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In third-party libraries such as SimPy, hosted on the Python Package Index",
      "In the Python compiler, as an optional syntax feature",
      "In the byte code files with the .pyc extension",
      "In the Python Virtual Machine, as a built-in instruction set"
    ],
    "answer": "In third-party libraries such as SimPy, hosted on the Python Package Index",
    "explanation": "Third-party libraries cover functionality too specialised for the standard library, for example the **SimPy** simulation package. The Python Package Index hosts most of them."
  },
  {
    "question": "A programmer wrote a Python program on Windows and wants it to run on a Linux machine. What does the module say is needed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Simply copy the program’s file or files to the Linux machine",
      "Rewrite the program using Linux-specific libraries",
      "Recompile the program with a Linux compiler first",
      "Convert the program to machine code for Linux"
    ],
    "answer": "Simply copy the program’s file or files to the Linux machine",
    "explanation": "Python is **cross-platform**: the same program runs on Windows and Unix-like systems by copying its files to the target machine, with no need to build or compile it."
  },
  {
    "question": "Compared with an equivalent application in C++ or Java, what does Python’s expressiveness usually allow?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Mandatory type declarations",
      "Faster compilation to machine code",
      "Separate builds for each platform",
      "Far fewer lines of code"
    ],
    "answer": "Far fewer lines of code",
    "explanation": "Python is a very expressive language, so the same application can usually be written in **far fewer lines** than in C++ or Java."
  },
  {
    "question": "How does functional programming differ in focus from the imperative style?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It focuses on flowcharts and pseudocode",
      "It focuses on objects and their interactions",
      "It focuses on what to solve, not on how to solve",
      "It focuses on how to solve, not on what to solve"
    ],
    "answer": "It focuses on what to solve, not on how to solve",
    "explanation": "Functional programming is **declarative**: the imperative style focuses on “how to solve”, while functional programming focuses on “what to solve”."
  },
  {
    "question": "Which statement correctly contrasts a statement with an expression in functional programming?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A statement is evaluated to produce a value; an expression is executed to assign variables",
      "A statement is executed to assign variables; an expression is evaluated to produce a value",
      "Both are evaluated only to read user input",
      "Both are executed only to change the program’s state"
    ],
    "answer": "A statement is executed to assign variables; an expression is evaluated to produce a value",
    "explanation": "Functional programming employs **expressions** instead of statements. An expression is evaluated to give a value, whereas a statement is executed to assign variables."
  },
  {
    "question": "A function returns the sum of its two arguments, but every call also increments a global counter. Why is it NOT a pure function?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It always returns the same output for the same arguments",
      "It returns a value instead of printing it",
      "It changes a global variable, which is a side effect",
      "It takes more than one argument"
    ],
    "answer": "It changes a global variable, which is a side effect",
    "explanation": "A pure function must have no side effects, so it must not change arguments, local or global variables, or input/output streams. Incrementing a global counter is a **side effect**."
  },
  {
    "question": "In functional languages that have no “for” or “while” loops, how is iteration implemented?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Through global counters updated after every call",
      "Through assignment statements that change variables",
      "Through classes that hold the loop state",
      "Through recursion, with functions calling themselves until the base case"
    ],
    "answer": "Through recursion, with functions calling themselves until the base case",
    "explanation": "Recursion is used to implement iteration in functional languages. A recursive function calls itself repeatedly until it reaches the **base case**."
  },
  {
    "question": "Which of the following is a higher-order function?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A function that changes a global variable when called",
      "A function that always gives the same output for the same input",
      "A function that accepts another function as an argument",
      "A function that calls itself until it reaches a base case"
    ],
    "answer": "A function that accepts another function as an argument",
    "explanation": "Higher-order functions are those that accept other functions as arguments and can also **return** them. The other options describe recursion, purity and side effects."
  },
  {
    "question": "What does it mean to say that functions are first-class in a programming language?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They must be written with recursion rather than with loops",
      "They can only operate on other functions in the program",
      "They can be used anywhere that other values such as numbers can",
      "They may never appear as arguments or return values"
    ],
    "answer": "They can be used anywhere that other values such as numbers can",
    "explanation": "“First-class” refers to language entities with no restrictions on their use, so first-class functions can be arguments and return values. “Higher-order” is the mathematical concept of functions operating on functions."
  },
  {
    "question": "In functional programming, what is currying a function?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Applying it to its arguments one at a time, each step returning a function",
      "Replacing it with a loop that keeps updating one variable",
      "Calling it again and again until a base case is reached",
      "Evaluating all of its arguments before the call begins"
    ],
    "answer": "Applying it to its arguments one at a time, each step returning a function",
    "explanation": "Currying (partial application) is possible with higher-order functions. For example, the successor function can be expressed as the addition operator partially applied to the number one."
  },
  {
    "question": "What does lazy evaluation do in functional programming?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Evaluating every expression in the program before it starts",
      "Re-evaluating a value again every single time it is used",
      "Evaluating statements in a random order to save time",
      "Evaluating and storing a value only when it is required"
    ],
    "answer": "Evaluating and storing a value only when it is required",
    "explanation": "**Lazy evaluation** avoids repeated evaluation by evaluating and storing a value only when it is needed."
  },
  {
    "question": "What is the role of a class in object-oriented programming?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is a user-defined data type that acts as the blueprint for objects",
      "It is a function that runs once when the program starts",
      "It is a message sent from one object to another",
      "It is a single object created with specific data"
    ],
    "answer": "It is a user-defined data type that acts as the blueprint for objects",
    "explanation": "Classes are user-defined data types that serve as **blueprints** for individual objects, attributes and methods. Objects are the instances created from a class."
  },
  {
    "question": "A bank class keeps each account’s balance private and lets other objects change it only through a few public methods. Which OOP principle does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Encapsulation",
      "Top-down design",
      "Polymorphism",
      "Inheritance"
    ],
    "answer": "Encapsulation",
    "explanation": "In **encapsulation** an object’s implementation and state are kept private within a class, and others use only a limited set of public methods. This data hiding prevents unintended data corruption."
  },
  {
    "question": "A developer defines a Vehicle class, then creates Car and Truck classes that reuse its common logic while keeping their own hierarchy. Which OOP principle is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Abstraction",
      "Encapsulation",
      "Polymorphism",
      "Inheritance"
    ],
    "answer": "Inheritance",
    "explanation": "With **inheritance**, classes reuse code from other classes, and developers assign relationships and subclasses between objects so common logic is reused while a distinct hierarchy is kept."
  },
  {
    "question": "Which feature of OOP lets different types of objects be used through the same interface?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data modelling",
      "Polymorphism",
      "Information hiding",
      "Encapsulation"
    ],
    "answer": "Polymorphism",
    "explanation": "**Polymorphism** lets objects share behaviours and come in many shapes, so different types of objects can pass through the same interface."
  },
  {
    "question": "In a Hotel Application System, which design follows the object-oriented approach rather than the procedural one?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Model rooms, guests and reservations as objects and build the system around their interactions",
      "Divide the system into check-in, check-out and reservation processes and follow their procedural flow",
      "Break the whole problem into smaller sub-problems until each can be solved directly",
      "Write one long list of instructions that handles every hotel task in order"
    ],
    "answer": "Model rooms, guests and reservations as objects and build the system around their interactions",
    "explanation": "The procedural approach modularises by processes such as check-in and reservations. OOP models the **objects and their interactions** in the problem space."
  },
  {
    "question": "What is a limitation of strict top-down programming?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It forbids the use of subroutines",
      "It gives too little consideration to the data that the program manipulates",
      "It cannot break a large problem into smaller pieces",
      "It requires every module to expose its internal details"
    ],
    "answer": "It gives too little consideration to the data that the program manipulates",
    "explanation": "Top-down programming deals almost entirely with producing the instructions to solve a problem, yet data-structure design is at least as important. It also makes reuse of earlier work difficult."
  },
  {
    "question": "What does information hiding mean for a module in a larger system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A module can only be used by the project that created it",
      "Every module must publish its internal data to all others",
      "A module must be rewritten each time the system changes",
      "Its inner details do not matter if it fulfils its assigned role"
    ],
    "answer": "Its inner details do not matter if it fulfils its assigned role",
    "explanation": "A module interacts with the rest of the system in a simple, well-defined way and can be “plugged into” it. Hiding its internals is called **information hiding**."
  },
  {
    "question": "In a class definition, what do attributes represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The state of an object",
      "The type of the class’s parent",
      "The messages sent between objects",
      "The behaviours of an object"
    ],
    "answer": "The state of an object",
    "explanation": "Attributes are defined in the class template and represent the **state** of an object, while methods describe its behaviours."
  },
  {
    "question": "Which statement about writing pseudocode is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must use braces to mark every block of steps",
      "There is no fixed set of rules for how it must be written",
      "It must follow the exact syntax of one programming language",
      "It can be written only in a formal language such as C"
    ],
    "answer": "There is no fixed set of rules for how it must be written",
    "explanation": "Pseudocode combines natural language and programming without following exact coding syntax. Although it is widely used, **no set of rules** fixes how it is written."
  },
  {
    "question": "A flowchart has to check whether a student's marks are at least 40. Which symbol holds this check?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Diamond",
      "Parallelogram",
      "Rectangle",
      "Oval"
    ],
    "answer": "Diamond",
    "explanation": "A **diamond** marks a point where a decision is made. The rectangle is for assignment or computation, the parallelogram for input or output, and the oval for the start or end."
  },
  {
    "question": "In a flowchart that adds two numbers, which symbol is used for the step that reads the two numbers from the user?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rectangle",
      "Oval",
      "Hexagon",
      "Parallelogram"
    ],
    "answer": "Parallelogram",
    "explanation": "The **parallelogram** shows input to or output from the program. A rectangle would be used for the assignment of the computed sum."
  },
  {
    "question": "A hospital wants a chart that shows the steps of a process, who is responsible for each step, and where several people perform the same task unnecessarily. Which type of flowchart fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "High-level flowchart",
      "Detailed flowchart",
      "Top-down flowchart",
      "Deployment (matrix) flowchart"
    ],
    "answer": "Deployment (matrix) flowchart",
    "explanation": "A **deployment flowchart** takes the form of a matrix and shows the participants and the flow of steps among them. It reveals who provides what, and where work is duplicated."
  },
  {
    "question": "The pseudocode for the area of a triangle reads base and height, then sets area = 0.5 * base * height and prints area. What does this Python translation print?",
    "codeBlock": "base = 10\nheight = 6\narea = 0.5 * base * height\nprint(area)",
    "language": "python",
    "options": [
      "30.0",
      "11.0",
      "60.0",
      "30"
    ],
    "answer": "30.0",
    "explanation": "The pseudocode formula 0.5 * base * height becomes `0.5 * 10 * 6`, and multiplying by the float 0.5 gives the float **30.0**."
  },
  {
    "question": "This program follows the pseudocode steps for adding the numbers from 1 to Num (Count starts at 1, Sum at 0). What does it print?",
    "codeBlock": "num = 4\ncount = 1\ntotal = 0\nwhile count <= num:\n    total = total + count\n    count = count + 1\nprint(total)",
    "language": "python",
    "options": [
      "15",
      "10",
      "6",
      "4"
    ],
    "answer": "10",
    "explanation": "Steps 4 and 5 are repeated until Count exceeds Num, so Count takes the values 1, 2, 3 and 4 and the sum is **10**. Stopping before 4 would give 6."
  },
  {
    "question": "According to the rules usually followed when writing pseudocode, how are loops and branches shown?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By enclosing them in braces",
      "By ending each line with a semicolon",
      "By using indentation",
      "By drawing a diamond around them"
    ],
    "answer": "By using indentation",
    "explanation": "One of the usual pseudocode rules is that **indentation** indicates instruction loops and branches."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print(type(10), type(4.80), type(4 + 8j))",
    "language": "python",
    "options": [
      "<class 'int'> <class 'float'> <class 'float'>",
      "<class 'int'> <class 'float'> <class 'str'>",
      "<class 'int'> <class 'float'> <class 'complex'>",
      "<class 'int'> <class 'double'> <class 'complex'>"
    ],
    "answer": "<class 'int'> <class 'float'> <class 'complex'>",
    "explanation": "Whole numbers belong to the **int** class, numbers with a decimal point to **float**, and values written as real part plus imaginary part j to **complex**."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print(1.5 * 4, 2 ** 10)",
    "language": "python",
    "options": [
      "6.0 1024",
      "6 20",
      "6.0 20",
      "6 1024"
    ],
    "answer": "6.0 1024",
    "explanation": "Multiplying by a float gives a float (`1.5 * 4` is 6.0), and `**` performs exponentiation, so `2 ** 10` is 1024."
  },
  {
    "question": "Why can Python 3 compute 2 ** 100 and show every digit of the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The result is converted to a float and rounded",
      "Python wraps the value around at a fixed size",
      "The value is stored as a complex number",
      "The int type has no limit on how long a value can be"
    ],
    "answer": "The int type has no limit on how long a value can be",
    "explanation": "Python's integer type automatically provides extra precision, so an **int** can hold a value of any length."
  },
  {
    "question": "Python has no separate type for a single character. What does this code print?",
    "codeBlock": "ch = 'A'\nprint(type(ch), len(ch))",
    "language": "python",
    "options": [
      "<class 'int'> 1",
      "<class 'str'> 1",
      "<class 'char'> 1",
      "<class 'str'> 65"
    ],
    "answer": "<class 'str'> 1",
    "explanation": "There is no character data type in Python; a character is a one-length **str**."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "t = (1, 2, 3)\nt[0] = 10\nprint(t)",
    "language": "python",
    "options": [
      "It prints (1, 2, 3) without any error",
      "It prints [10, 2, 3] as a list",
      "It prints (10, 2, 3) after the assignment",
      "It stops with an error at the assignment"
    ],
    "answer": "It stops with an error at the assignment",
    "explanation": "A tuple is **immutable**: once created it cannot be changed, so assigning to `t[0]` raises an error (a TypeError)."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "data = [10, 'py', [1, 2], 3.5]\nprint(data[2][1], data[1])",
    "language": "python",
    "options": [
      "1 py",
      "py 2",
      "[1, 2] py",
      "2 py"
    ],
    "answer": "2 py",
    "explanation": "A list can hold items of different types, including another list. `data[2]` is `[1, 2]`, so `data[2][1]` is 2, and `data[1]` is 'py'."
  },
  {
    "question": "Which line makes Python raise an error?",
    "codeBlock": "a = True\nb = False\nc = true\nprint(a, b)",
    "language": "python",
    "options": [
      "print(a, b)",
      "b = False",
      "a = True",
      "c = true"
    ],
    "answer": "c = true",
    "explanation": "Only booleans with a capital T and F are valid. `true` is not a boolean value, so the line that uses it fails."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "total = 5\nTotal = 7\nprint(total + Total)",
    "language": "python",
    "options": [
      "10",
      "12",
      "NameError",
      "14"
    ],
    "answer": "12",
    "explanation": "Python variables are **case-sensitive**, so `total` and `Total` are two different variables holding 5 and 7."
  },
  {
    "question": "Which of these is a legal variable name in Python?",
    "codeBlock": "",
    "language": "",
    "options": [
      "2count",
      "total$",
      "_count2",
      "class"
    ],
    "answer": "_count2",
    "explanation": "A name may contain letters and digits but must start with a letter or an underscore. `2count` starts with a digit, `$` is illegal and `class` is a keyword."
  },
  {
    "question": "This code raises a SyntaxError. What is the reason?",
    "codeBlock": "class = \"BCA\"\nprint(class)",
    "language": "python",
    "options": [
      "A variable must be declared before a value is assigned to it",
      "Variable names must be written in uppercase letters",
      "A string value cannot be stored in a variable",
      "class is a keyword and cannot be used as a variable name"
    ],
    "answer": "class is a keyword and cannot be used as a variable name",
    "explanation": "Keywords define the syntax rules of the language, so they **cannot be used as variable names**. Python variables need no prior declaration."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = 18\nb = 5.0\nc = a + int(b)\nprint(c, type(c))",
    "language": "python",
    "options": [
      "23.0 <class 'int'>",
      "23.0 <class 'float'>",
      "23 <class 'float'>",
      "23 <class 'int'>"
    ],
    "answer": "23 <class 'int'>",
    "explanation": "After the type conversion `int(b)` every operand is an integer, so the expression is an **integral expression** and gives the int 23."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "z = 12\nw = z >> 2\nq = z << 1\nprint(w, q)",
    "language": "python",
    "options": [
      "3 6",
      "24 3",
      "6 24",
      "3 24"
    ],
    "answer": "3 24",
    "explanation": "This is a **bitwise expression**: shifting 12 right by 2 bits gives 3, and shifting it left by 1 bit gives 24."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "total = 1 + 2 + \\\n    3 + 4\nvalues = (10 *\n          2)\nprint(total, values)",
    "language": "python",
    "options": [
      "10 20",
      "10 10",
      "3 20",
      "7 20"
    ],
    "answer": "10 20",
    "explanation": "A backslash continues a statement on the next line, and an open parenthesis lets a statement continue too. Each statement is therefore read as one whole: 1+2+3+4 and 10*2."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "n = 3\nif n > 5:\n    print('big')\n    print('checked')\nprint('end')",
    "language": "python",
    "options": [
      "checked end",
      "big end",
      "end",
      "big checked end"
    ],
    "answer": "end",
    "explanation": "Statements with the same indentation belong to the same block. Both inner `print` calls sit inside the `if` block, which is skipped, so only the unindented `print('end')` runs."
  },
  {
    "question": "How does Python mark a block of statements, in contrast to C, C++ and Java?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By semicolons",
      "By indentation",
      "By parentheses",
      "By braces"
    ],
    "answer": "By indentation",
    "explanation": "C, C++ and Java use braces to define a block, while Python uses **indentation**, with whitespace."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print(2 ** 2 ** 3)",
    "language": "python",
    "options": [
      "256",
      "32",
      "12",
      "64"
    ],
    "answer": "256",
    "explanation": "The operator ** associates from right to left, so `2 ** 2 ** 3` is calculated as `2 ** (2 ** 3)`, which is 2 ** 8 = 256. Left to right would give 64."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print(5 - 2 + 3, 5 - (2 + 3))",
    "language": "python",
    "options": [
      "6 0",
      "0 6",
      "6 6",
      "0 0"
    ],
    "answer": "6 0",
    "explanation": "The operators + and - associate from left to right, so `5 - 2 + 3` is `(5 - 2) + 3` = 6. With parentheses, `5 - (2 + 3)` is 0."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "print(0b101 + 0o10 + 0x1f)",
    "language": "python",
    "options": [
      "124",
      "41",
      "44",
      "5 8 31"
    ],
    "answer": "44",
    "explanation": "Binary, octal and hexadecimal literals are all converted to decimal integers, so the sum is 5 + 8 + 31 = **44**."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "x = (2 == True)\nprint(x, True + 20, False + 20)",
    "language": "python",
    "options": [
      "False 21 21",
      "False 21 20",
      "False 20 21",
      "True 21 20"
    ],
    "answer": "False 21 20",
    "explanation": "True stands for 1 and False for 0, so `2 == True` is False, `True + 20` is 21 and `False + 20` is 20."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "print(\"C:\\\\temp\\\\new\")",
    "language": "python",
    "options": [
      "C:\\temp\\new",
      "C:temp new",
      "C:/temp/new",
      "C:\\\\temp\\\\new"
    ],
    "answer": "C:\\temp\\new",
    "explanation": "Each double backslash is an escape sequence for a single **backslash**, so the text shows single backslashes."
  },
  {
    "question": "A string contains a backslash followed by a character that is not in the escape sequence table. What does Python do with that pair?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Removes both characters from the string",
      "Replaces the pair with a form feed",
      "Copies the backslash and the character unchanged",
      "Replaces the pair with a null character"
    ],
    "answer": "Copies the backslash and the character unchanged",
    "explanation": "A backslash sequence is looked up in the table; if there is no match, no lookup is performed and the **sequence is copied unchanged**."
  },
  {
    "question": "A programmer needs a three-line explanatory comment. Python has no dedicated multi-line comment syntax. Which approach does it accept?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Start each of the three lines with a hashtag",
      "Start only the first line with //",
      "Start only the first line with a hashtag",
      "Enclose the three lines between /* and */"
    ],
    "answer": "Start each of the three lines with a hashtag",
    "explanation": "Several hashtags are used for multi-line comments, and **every line is treated as a single-line comment**."
  },
  {
    "question": "The following program starts with a text line that is not assigned to a variable. What does it print?",
    "codeBlock": "\"Ignored text\"\nnote = \"Kept text\"\nprint(note)",
    "language": "python",
    "options": [
      "Nothing is printed",
      "Ignored text",
      "Ignored text Kept text",
      "Kept text"
    ],
    "answer": "Kept text",
    "explanation": "A string literal that is not assigned to a variable is **ignored by Python**, so only the print call produces output."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "print(2 + 3j, 7j, 8.0)",
    "language": "python",
    "options": [
      "(2+3j) 7j 8.0",
      "(2+3j) 7j 8",
      "2+3j 7j 8.0",
      "(2+3j) (0+7j) 8.0"
    ],
    "answer": "(2+3j) 7j 8.0",
    "explanation": "A complex literal has the form a + bj and prints in that form; a float with a fractional part of zero keeps its **8.0** form."
  },
  {
    "question": "This code fails with a SyntaxError. Which change keeps the double quotes inside the text and makes the assignment valid?",
    "codeBlock": "msg = \"She said \"Hello\" today\"\nprint(msg)",
    "language": "python",
    "options": [
      "End the first line with a semicolon",
      "Put a hashtag before each inner double quote",
      "Put a backslash before each inner double quote",
      "Replace the outer double quotes with carets"
    ],
    "answer": "Put a backslash before each inner double quote",
    "explanation": "The inner quotes end the string early. A **backslash** is the escape character that gives the following quote a non-literal meaning."
  },
  {
    "question": "What is the interpreter in Python?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A program that translates Python into C source files",
      "A program that runs other programs",
      "A tool that only checks the spelling of keywords",
      "A library that stores user data between runs"
    ],
    "answer": "A program that runs other programs",
    "explanation": "The interpreter is a program that reads Python code and executes the instructions in it."
  },
  {
    "question": "In the read-eval-print loop of interactive mode, which stage evaluates what the user typed to produce the required output?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Read",
      "Eval",
      "Loop",
      "Print"
    ],
    "answer": "Eval",
    "explanation": "**Eval** takes the input and evaluates it; Read stores the typed input and Print displays the evaluated result."
  },
  {
    "question": "What happens when this program runs?",
    "codeBlock": "word = \"hello\"\nprint(word + 2)",
    "language": "python",
    "options": [
      "A SyntaxError before anything runs",
      "It prints hello2 on one line",
      "A TypeError about adding str and int",
      "It prints hello 2 with a space"
    ],
    "answer": "A TypeError about adding str and int",
    "explanation": "Adding a string and an integer raises a **TypeError**; the number must be converted with `str()` first."
  },
  {
    "question": "A student wants to try out a single short expression and see the result straight away. Which mode suits this best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Script mode with a saved .py file",
      "Script mode with an IDE project",
      "Writing the code in a text file first",
      "Interactive mode"
    ],
    "answer": "Interactive mode",
    "explanation": "Interactive mode is incredibly useful for very short lines of code because the output is displayed immediately."
  },
  {
    "question": "How can a script be run and then followed by an interactive session?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Supply -i before the script name",
      "Supply -c before the script name",
      "Supply -m before the script name",
      "Type quit () before the script name"
    ],
    "answer": "Supply -i before the script name",
    "explanation": "The **-i** option runs the script and then switches to interactive mode."
  },
  {
    "question": "A user types 7 and then 3 (each followed by Enter). What does this program print?",
    "codeBlock": "a = input()\nb = int(input())\nprint(int(a) + b, a + str(b))",
    "language": "python",
    "options": [
      "73 73",
      "10 73",
      "73 10",
      "10 10"
    ],
    "answer": "10 73",
    "explanation": "`int(a)` converts the string input to a number, so `int(a) + b` is 10, while `a + str(b)` joins two strings."
  },
  {
    "question": "A program reads marks from a file, calculates their average and shows the result on the screen. Which pairing of steps is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reading marks is input, calculating is output, showing is processing",
      "Reading marks is input, calculating is processing, showing is output",
      "Reading marks is output, calculating is processing, showing is input",
      "Reading marks is processing, calculating is input, showing is output"
    ],
    "answer": "Reading marks is input, calculating is processing, showing is output",
    "explanation": "Programs take **input**, **process** it and then offer **output** to the screen, a file or another destination."
  },
  {
    "question": "Besides .py, which extension can a Python script file have when it is run on a Windows machine?",
    "codeBlock": "",
    "language": "",
    "options": [
      ".pyd",
      ".pyx",
      ".pyw",
      ".pyc"
    ],
    "answer": ".pyw",
    "explanation": "A script file has the extension .py, or **.pyw** on Windows."
  },
  {
    "question": "A programmer used to C ends every statement with a semicolon and asks whether print('Hello') needs one in a Python script. What is the answer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No, because Python does not need you to declare the end of the line",
      "Yes, but only inside functions",
      "No, but only when the script uses single quotes",
      "Yes, otherwise the interpreter cannot find the end of the statement"
    ],
    "answer": "No, because Python does not need you to declare the end of the line",
    "explanation": "A Python statement does not need a **semicolon** at its end."
  },
  {
    "question": "Before running a script, a student wants to find out whether a Python interpreter is installed. The student opens Command Prompt and types python -V. What result shows that Python is installed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The version number of the interpreter is displayed",
      "The script file is created in the current folder",
      "The list of installed modules is displayed",
      "The >>> prompt appears and waits for code"
    ],
    "answer": "The version number of the interpreter is displayed",
    "explanation": "The **python -V** command displays the installed version, or an error if the interpreter is not installed."
  },
  {
    "question": "In PyCharm a student creates a new Python file and names it hello. Why does a file named hello.py appear in the project?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The Run button adds the extension",
      "The extension is added automatically",
      "PyCharm renames the file when the script is first run",
      "The student must type .py after the name for the file to be created"
    ],
    "answer": "The extension is added automatically",
    "explanation": "In the IDE you do not have to mention the extension because it is **taken care of automatically**."
  },
  {
    "question": "The term for a group of characters, typically prefixed with an escape character, that have a non-literal meaning is called a(n) ______.",
    "codeBlock": "",
    "language": "",
    "options": [
      "escape sequence",
      "running sequence",
      "halt sequence",
      "merge sequence"
    ],
    "answer": "escape sequence",
    "explanation": "An **escape sequence** starts with an escape character such as a backslash and has a non-literal meaning."
  }
];
