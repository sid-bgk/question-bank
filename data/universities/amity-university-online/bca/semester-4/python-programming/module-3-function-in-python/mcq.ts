import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A program must repeat the same group of statements at several points, and the values it works on change from one use to the next. Which feature of a function supports this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Parameters that act as inputs which may vary between calls",
      "A docstring that stores the input values",
      "A return statement that repeats the body automatically",
      "A global statement that fixes the inputs permanently"
    ],
    "answer": "Parameters that act as inputs which may vary between calls",
    "explanation": "A function groups statements so they can be repeated, and its **parameters** are inputs that can differ each time it is called."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def countdown(k):\n    if k > 0:\n        print(k, end=\" \")\n        countdown(k - 1)\n    else:\n        print(\"done\")\n\n\ncountdown(3)",
    "language": "python",
    "options": [
      "done",
      "3 2 1 0 done",
      "3 2 1 done",
      "1 2 3 done"
    ],
    "answer": "3 2 1 done",
    "explanation": "The call stops recursing when k is no longer greater than 0, so it prints 3, 2, 1 and then reaches the else branch."
  },
  {
    "question": "A tax calculation is copied and pasted into six places in a program. The rule then changes. Why would moving it into one function help?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only one copy of the code has to be updated",
      "The six places would need no calls at all",
      "The rule would then be checked at compile time",
      "Each caller would keep its own older version"
    ],
    "answer": "Only one copy of the code has to be updated",
    "explanation": "Functions replace cutting and pasting: the operation is factored into one function, so a later change affects a **single copy**."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "print(square(4))\n\n\ndef square(n):\n    return n * n",
    "language": "python",
    "options": [
      "SyntaxError, because a function cannot be called before its def line",
      "NameError, because the def has not been executed when the call is reached",
      "It prints 16, because Python reads the whole file first",
      "It prints None, because square has no value yet"
    ],
    "answer": "NameError, because the def has not been executed when the call is reached",
    "explanation": "**def is executable code**: the function does not exist until Python reaches and runs the def, so calling it earlier raises a NameError."
  },
  {
    "question": "After the statement othername = func, what does othername() do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It creates a copy of func and then calls the copy",
      "It raises an error because othername is undefined",
      "It calls func only after redefining its body",
      "It calls the same function object that func refers to"
    ],
    "answer": "It calls the same function object that func refers to",
    "explanation": "A function name is just a reference to the function object, so assigning it to another name lets you call the same function under that name."
  },
  {
    "question": "A function body has no return statement. What does a call to it give back by default?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The last value printed",
      "An empty string",
      "The None object",
      "The integer 0"
    ],
    "answer": "The None object",
    "explanation": "A function with no return statement returns **None** by default, although the result is normally ignored."
  },
  {
    "question": "The function times returns x * y. What does this code print?",
    "codeBlock": "def times(x, y):\n    return x * y\n\n\nprint(times('ab', 3), times(2, 3))",
    "language": "python",
    "options": [
      "ababab 6",
      "Error 6",
      "ababab 5",
      "ab3 6"
    ],
    "answer": "ababab 6",
    "explanation": "Types of arguments are never declared, so the same function repeats a string for times('ab', 3) and multiplies numbers for times(2, 3)."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "x = 1\n\n\ndef f():\n    x = 2\n\n\ndef g():\n    global x\n    x = 3\n\n\nf()\nprint(x, end=\" \")\ng()\nprint(x)",
    "language": "python",
    "options": [
      "2 3",
      "2 2",
      "1 1",
      "1 3"
    ],
    "answer": "1 3",
    "explanation": "Names assigned in a function are temporary and local unless listed in a **global** statement, so f leaves the module x at 1 while g changes it to 3."
  },
  {
    "question": "What does the nonlocal statement allow a function to do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assign a variable at module level from inside any function that lists the name",
      "Declare the type of a variable before it is first used inside the function body",
      "Assign a name that lives in an enclosing def, so the outer function can hold state",
      "Delete a name from the calling scope once the function finishes running"
    ],
    "answer": "Assign a name that lives in an enclosing def, so the outer function can hold state",
    "explanation": "**nonlocal** (from Python 3.0) lets a function assign a name in an enclosing def, which removes the need for common global names."
  },
  {
    "question": "How does yield differ from return in a generator function?",
    "codeBlock": "",
    "language": "",
    "options": [
      "yield can be used only inside a lambda expression, never in a def statement",
      "yield ends the function permanently after it sends one value to the caller",
      "yield sends a value back but suspends the function's state so it can be restarted later",
      "yield sends a value back to the caller and then resets all of its local names"
    ],
    "answer": "yield sends a value back but suspends the function's state so it can be restarted later",
    "explanation": "**yield** returns a value and remembers where the function left off, producing a succession of results over time."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def area(r):\n    \"\"\"Return circle area.\"\"\"\n    return 3 * r * r\n\n\nprint(area.__doc__)\nprint(area(2))",
    "language": "python",
    "options": [
      "None\n12",
      "Return circle area.\n6",
      "Return circle area.\n12",
      "12"
    ],
    "answer": "Return circle area.\n12",
    "explanation": "The **docstring** is the first string after the header, and the __doc__ attribute makes it available; the call then returns 3 * 2 * 2."
  },
  {
    "question": "Why does this code fail with a SyntaxError?",
    "codeBlock": "def greet(name)\n    print(\"Hi\", name)\n\n\ngreet(\"Sid\")",
    "language": "python",
    "options": [
      "The parameter name is not declared with a type",
      "The print call is not allowed inside a function",
      "The def header does not end with a colon",
      "The function has no return statement"
    ],
    "answer": "The def header does not end with a colon",
    "explanation": "A function's code block begins with a colon after the header and is then indented, so the missing **colon** is the error."
  },
  {
    "question": "In a def header, when do the names in the parentheses receive their values?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the function returns its result back to the caller of the function",
      "When the module is imported, using the values written in the docstring",
      "At the moment of the call, when the passed objects are assigned to them",
      "When the def statement is first executed and the function object is created"
    ],
    "answer": "At the moment of the call, when the passed objects are assigned to them",
    "explanation": "The header lists the parameters, and the objects given in parentheses at the call are **assigned** to those names."
  },
  {
    "question": "A function is defined with def fun(): and its body prints a message. What is needed for the message to appear?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only the name fun written on its own line",
      "Another def statement with the same name",
      "An import of the module that holds it",
      "A call that puts parentheses after the function name"
    ],
    "answer": "A call that puts parentheses after the function name",
    "explanation": "After the def has run, the function is called by writing its name followed by **parentheses**."
  },
  {
    "question": "A programmer splits a pizza-making robot's job into one function per step: dough, rolling, topping, baking. Which use of functions is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Tail-call optimisation",
      "Function recursion",
      "Maximizing code reuse",
      "Procedural decomposition"
    ],
    "answer": "Procedural decomposition",
    "explanation": "**Procedural decomposition** divides a system into components with clearly defined roles, one function for each subtask."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print(abs(-7), sorted([3, 1, 2]), int(\"12\") + 1)",
    "language": "python",
    "options": [
      "7 [1, 2, 3] 121",
      "7 [1, 2, 3] 13",
      "-7 [3, 1, 2] 13",
      "7 (1, 2, 3) 13"
    ],
    "answer": "7 [1, 2, 3] 13",
    "explanation": "Built-in abs() returns the absolute value, sorted() returns a sorted list, and int() converts the string to a number before 1 is added."
  },
  {
    "question": "What is the difference between a parameter and an argument in a Python function?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A parameter is the value supplied in the call; an argument is the variable named in the definition",
      "A parameter is the variable named in the definition; an argument is the value supplied in the call",
      "A parameter must be a keyword; an argument must always be positional",
      "A parameter is passed by value; an argument is always passed by pointer"
    ],
    "answer": "A parameter is the variable named in the definition; an argument is the value supplied in the call",
    "explanation": "A **parameter** is written in the parentheses of the function definition, while an **argument** is the value given when the function is called."
  },
  {
    "question": "A function is defined with two parameters and called with two positional arguments. What decides which parameter receives which value?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The data type of each argument",
      "The alphabetical order of the parameter names",
      "The name of the variable holding each argument",
      "The position of each argument in the call"
    ],
    "answer": "The position of each argument in the call",
    "explanation": "Positional arguments are matched to parameters in order: the first argument goes to the first parameter, the second to the second, and so on."
  },
  {
    "question": "Inside a function that has a parameter written as *args, what does the variable args become?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A single string joining all the values",
      "An iterable that the function can loop over",
      "An integer holding the number of arguments",
      "A dictionary of names and values"
    ],
    "answer": "An iterable that the function can loop over",
    "explanation": "The variable attached to the `*` becomes an **iterable**, so the function can iterate over it or use higher-order functions such as map and filter. The dictionary belongs to `**kwargs`."
  },
  {
    "question": "How can the **kwargs parameter of a function be thought of?",
    "codeBlock": "",
    "language": "",
    "options": [
      "As a set containing only the parameter names",
      "As a dictionary that maps each passed name to its value",
      "As a tuple of unnamed extra values",
      "As a list of positional values in the order of the call"
    ],
    "answer": "As a dictionary that maps each passed name to its value",
    "explanation": "**kwargs** collects keyword arguments and behaves like a dictionary of name-to-value pairs, which is why its printed order does not follow the call."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def total(first, *rest):\n    print(first, len(rest), sum(rest))\n\ntotal(10, 1, 2, 3)",
    "language": "python",
    "options": [
      "10 3 16",
      "10 3 6",
      "10 4 16",
      "10 4 6"
    ],
    "answer": "10 3 6",
    "explanation": "`first` takes the first argument, 10. The remaining values 1, 2 and 3 go into `rest`, so its length is 3 and its sum is 6."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def show(a, b, c):\n    print(a + b + c, end=\" \")\n\nt = (1, 2, 3)\nd = {\"a\": 4, \"b\": 5, \"c\": 6}\nshow(*t)\nshow(**d)",
    "language": "python",
    "options": [
      "15 15",
      "15 6",
      "6 15",
      "6 6"
    ],
    "answer": "6 15",
    "explanation": "`*t` unpacks the tuple into positional arguments (1+2+3 = 6) and `**d` unpacks the dictionary into keyword arguments a, b and c (4+5+6 = 15)."
  },
  {
    "question": "Which statement completes the loop body so that multiply(2, 3, 4) returns the product 24 and the call prints 24?",
    "codeBlock": "def multiply(*args):\n    result = 1\n    for n in args:\n        # ____",
    "language": "python",
    "options": [
      "result *= args",
      "result *= n",
      "result = n",
      "result += n"
    ],
    "answer": "result *= n",
    "explanation": "Each value `n` taken from the iterable `args` must be multiplied into `result`, which starts at 1."
  },
  {
    "question": "Which statement completes the function so that it exchanges x and y without a third variable? After the gap the function prints x and y, and it is called as swap_values(7, 9).",
    "codeBlock": "def swap_values(x, y):\n    print(\"Before:\", x, y)\n    # ____",
    "language": "python",
    "options": [
      "x = y; y = x",
      "y = x; x = y",
      "x, y = x, y",
      "x, y = y, x"
    ],
    "answer": "x, y = y, x",
    "explanation": "Tuple assignment `x, y = y, x` evaluates both right-hand values first, so the names are exchanged and the After line shows 9 7. `x = y; y = x` would leave both names holding the same value."
  },
  {
    "question": "A swap function takes no parameters, reads both numbers inside itself and prints the swapped values itself without returning anything. Which form of exchange program is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Without arguments and without return value",
      "Without arguments and with return value",
      "With arguments and with return value",
      "With arguments and without return value"
    ],
    "answer": "Without arguments and without return value",
    "explanation": "The function has empty parentheses and no `return`, so it neither receives nor gives back values: this is the fourth form."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = 10\nb = 10.6\nc = a + b\nprint(c, type(c).__name__)",
    "language": "python",
    "options": [
      "20 int",
      "20.6 float",
      "20.6 int",
      "20 float"
    ],
    "answer": "20.6 float",
    "explanation": "Adding an int and a float makes Python convert the result to **float** automatically (implicit type conversion)."
  },
  {
    "question": "Which situation is an example of explicit type conversion?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A variable is assigned a new object and its type changes by itself",
      "A programmer wraps a value in float() to change its data type",
      "The interpreter changes a number to a string whenever it is printed",
      "The interpreter turns an int into a float while adding 10 and 10.6"
    ],
    "answer": "A programmer wraps a value in float() to change its data type",
    "explanation": "In **explicit** conversion the user changes the type manually with a function such as `float()`; the other options describe changes Python makes on its own."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "s = \"1101\"\nprint(int(s, 2), float(s))",
    "language": "python",
    "options": [
      "1101 1101.0",
      "4 1101.0",
      "13 1101.0",
      "13 13.0"
    ],
    "answer": "13 1101.0",
    "explanation": "`int(s, 2)` reads the string as a base-2 number, so 1101 becomes 13, while `float(s)` reads it as decimal 1101.0."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print(hex(255), oct(8))",
    "language": "python",
    "options": [
      "0o377 0x8",
      "ff 10",
      "0xff 8",
      "0xff 0o10"
    ],
    "answer": "0xff 0o10",
    "explanation": "`hex()` returns a hexadecimal string with the prefix 0x and `oct()` returns an octal string with the prefix 0o."
  },
  {
    "question": "A program must turn the character '4' into its integer code and later turn an integer such as 76 back into a character. Which pair of functions does this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "int() and str()",
      "chr() and ord()",
      "ord() and chr()",
      "hex() and oct()"
    ],
    "answer": "ord() and chr()",
    "explanation": "`ord()` converts a character to an integer, and `chr()` converts an integer to its ASCII character."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "pairs = ((\"x\", 1), (\"y\", 2), (\"g\", 3))\nd = dict(pairs)\nprint(d[\"g\"], len(d), list(d))",
    "language": "python",
    "options": [
      "('g', 3) 3 ['x', 'y', 'g']",
      "1 3 ['x', 'y', 'g']",
      "3 3 [1, 2, 3]",
      "3 3 ['x', 'y', 'g']"
    ],
    "answer": "3 3 ['x', 'y', 'g']",
    "explanation": "`dict()` builds a dictionary from (key, value) pairs, so the key 'g' maps to 3, the dictionary has 3 entries and `list(d)` gives its keys."
  },
  {
    "question": "Which of these can be used as the name of a new function?",
    "codeBlock": "",
    "language": "",
    "options": [
      "if",
      "2nd_total",
      "def",
      "total_2"
    ],
    "answer": "total_2",
    "explanation": "A function name must follow the rules for variable names: the first character must not be a number, and a keyword cannot be used. Digits are allowed after the first character."
  },
  {
    "question": "The function below is defined with empty parentheses after its name. Which call matches this definition?",
    "codeBlock": "def print_statement():\n    print(\"Welcome to Python\")",
    "language": "python",
    "options": [
      "print_statement(text=\"again\")",
      "print_statement(1, 2)",
      "print_statement()",
      "print_statement(\"again\")"
    ],
    "answer": "print_statement()",
    "explanation": "Empty parentheses show that the function **does not take any arguments**, so it is called with empty parentheses and nothing passed in."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import math\n\nprint(math.factorial(5) // math.factorial(3))",
    "language": "python",
    "options": [
      "24",
      "6",
      "20",
      "120"
    ],
    "answer": "20",
    "explanation": "**math.factorial(5)** is 120 and **math.factorial(3)** is 6, so integer division gives 20."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "import math\n\nprint(math.factorial(4.5))",
    "language": "python",
    "options": [
      "It prints 52.34 using the gamma function",
      "It prints 24 after dropping the fraction",
      "It prints 24.0 as a float",
      "A TypeError is raised because the number is not integral"
    ],
    "answer": "A TypeError is raised because the number is not integral",
    "explanation": "**factorial()** accepts only integral values; a non-integral number produces an error message."
  },
  {
    "question": "In math.log(a), what is the base of the logarithm when only a is passed and no base is given?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Base 10, the common logarithm of the number",
      "Euler's number e, giving the natural logarithm",
      "The value of a itself, taken as the base",
      "Base 2, the binary logarithm of the number"
    ],
    "answer": "Euler's number e, giving the natural logarithm",
    "explanation": "Without a second argument, **math.log()** computes the **natural logarithm**; log2 and log10 are separate functions."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "import math\n\nprint(math.log2(32), math.log10(1000))",
    "language": "python",
    "options": [
      "32.0 1000.0",
      "5 3",
      "5.0 3.0",
      "3.0 5.0"
    ],
    "answer": "5.0 3.0",
    "explanation": "**log2(32)** asks for the power of 2 giving 32 and **log10(1000)** for the power of 10 giving 1000; both return floats."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def square(x):\n    return x * x\n\ndef inc(x):\n    return x + 1\n\nprint(inc(square(3)), square(inc(3)))",
    "language": "python",
    "options": [
      "9 16",
      "16 10",
      "10 16",
      "10 10"
    ],
    "answer": "10 16",
    "explanation": "**inc(square(3))** squares first (9) then adds 1 to give 10; **square(inc(3))** adds first (4) then squares to give 16. The inner function runs first."
  },
  {
    "question": "A team avoids recursion in a performance-critical routine that runs on very large inputs. Which drawback of recursion best justifies this choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Recursive calls consume a lot of memory and time",
      "Recursion cannot break a problem into smaller sub-problems",
      "Recursive code always needs more lines than a loop",
      "Recursive functions cannot be written for tree structures"
    ],
    "answer": "Recursive calls consume a lot of memory and time",
    "explanation": "Each **recursive call** uses memory and time, which makes recursion inefficient on large inputs."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "class Node:\n    def __init__(self, data):\n        self.left = None\n        self.right = None\n        self.data = data\n\n    def insert(self, data):\n        if data < self.data:\n            if self.left is None:\n                self.left = Node(data)\n            else:\n                self.left.insert(data)\n        elif data > self.data:\n            if self.right is None:\n                self.right = Node(data)\n            else:\n                self.right.insert(data)\n\n    def inorder(self, root):\n        res = []\n        if root:\n            res = self.inorder(root.left)\n            res.append(root.data)\n            res = res + self.inorder(root.right)\n        return res\n\nroot = Node(8)\nroot.insert(3)\nroot.insert(10)\nroot.insert(1)\nroot.insert(6)\nprint(root.inorder(root))",
    "language": "python",
    "options": [
      "[10, 8, 6, 3, 1]",
      "[1, 6, 3, 10, 8]",
      "[1, 3, 6, 8, 10]",
      "[8, 3, 1, 6, 10]"
    ],
    "answer": "[1, 3, 6, 8, 10]",
    "explanation": "**In-order** visits left subtree, root, then right subtree. In a binary search tree this gives the values in ascending order."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "class Node:\n    def __init__(self, data):\n        self.left = None\n        self.right = None\n        self.data = data\n\n    def insert(self, data):\n        if data < self.data:\n            if self.left is None:\n                self.left = Node(data)\n            else:\n                self.left.insert(data)\n        elif data > self.data:\n            if self.right is None:\n                self.right = Node(data)\n            else:\n                self.right.insert(data)\n\n    def postorder(self, root):\n        res = []\n        if root:\n            res = self.postorder(root.left)\n            res = res + self.postorder(root.right)\n            res.append(root.data)\n        return res\n\nroot = Node(8)\nroot.insert(3)\nroot.insert(10)\nroot.insert(1)\nroot.insert(6)\nprint(root.postorder(root))",
    "language": "python",
    "options": [
      "[6, 1, 3, 10, 8]",
      "[1, 6, 3, 10, 8]",
      "[1, 3, 6, 8, 10]",
      "[8, 3, 1, 6, 10]"
    ],
    "answer": "[1, 6, 3, 10, 8]",
    "explanation": "**Post-order** gives left subtree (1, 6, 3), right subtree (10), then the root 8 last."
  },
  {
    "question": "Why does every tree traversal have to start at the root node?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The nodes are linked by edges, so no node can be reached at random",
      "Python can only call a method on the root object",
      "The root always holds the smallest value in the tree",
      "Only the root has a left and a right child"
    ],
    "answer": "The nodes are linked by edges, so no node can be reached at random",
    "explanation": "Nodes of a tree are connected only through **edges (links)**, so every visit begins at the root and follows the links."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = [4, 5, 6]\nb = [4, 5, 6]\nc = a\nprint(a == b, a is b, a is c)",
    "language": "python",
    "options": [
      "True False True",
      "True False False",
      "True True True",
      "False False True"
    ],
    "answer": "True False True",
    "explanation": "**==** compares values, so a == b is True. **is** checks for the same object: b is a separate list, but c is another reference to a."
  },
  {
    "question": "The function below has no stopping condition. What is the risk of calling it?",
    "codeBlock": "def countdown(n):\n    print(n)\n    return countdown(n - 1)\n\ncountdown(3)",
    "language": "python",
    "options": [
      "It prints 0 and then stops normally",
      "It stops by itself as soon as n becomes negative",
      "It never terminates, because it keeps calling itself",
      "It returns None after a single call"
    ],
    "answer": "It never terminates, because it keeps calling itself",
    "explanation": "With no base case nothing ever ends the chain of calls, so the function **never terminates** (and consumes more and more memory)."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "s = \"banana bandana\"\nprint(s.count(\"an\"))\nprint(s.count(\"an\", 0, 8))",
    "language": "python",
    "options": [
      "2 2",
      "4 2",
      "4 4",
      "3 2"
    ],
    "answer": "4 2",
    "explanation": "Without the optional parameters, **count()** searches the whole string and finds \"an\" four times. With start 0 and end 8 only the first eight characters are searched, which contain two."
  },
  {
    "question": "What does this recursive function print?",
    "codeBlock": "def show(n):\n    if n < 1:\n        return\n    print(n, end=\" \")\n    show(n - 1)\n    print(n * 10, end=\" \")\n\n\nshow(3)",
    "language": "python",
    "options": [
      "3 2 1 1 2 3",
      "3 2 1 30 20 10",
      "3 2 1 10 20 30",
      "10 20 30 3 2 1"
    ],
    "answer": "3 2 1 10 20 30",
    "explanation": "The first print runs before each recursive call, so 3, 2, 1 appear on the way down. After the base case returns, each frame resumes and prints n * 10 in the order 10, 20, 30."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "nums = [10, 20, 30]\nprint(20 in nums, 25 not in nums, \"py\" in \"python\", 30 not in nums)",
    "language": "python",
    "options": [
      "True True True False",
      "True True False False",
      "False True True False",
      "True False True True"
    ],
    "answer": "True True True False",
    "explanation": "The **in** operator tests membership in a list or a string, and **not in** is true when the value is absent. 30 is in the list, so \"30 not in nums\" is False."
  },
  {
    "question": "The code below calls countdown(3). At the moment the base case n == 0 runs, how many frames of countdown are on the stack?",
    "codeBlock": "def countdown(n):\n    if n == 0:\n        print(\"Liftoff\")\n    else:\n        print(n)\n        countdown(n - 1)\n\n\ncountdown(3)",
    "language": "python",
    "options": [
      "4",
      "1",
      "3",
      "2"
    ],
    "answer": "4",
    "explanation": "Each call creates its own **frame**, and none is removed until the base case returns. Calls with n = 3, 2, 1 and 0 are all waiting at the same time, giving four frames."
  },
  {
    "question": "Which statement completes the recursive function so that total(4) returns 10, the sum of the first 4 natural numbers?",
    "codeBlock": "def total(n):\n    if n == 1:\n        return 1\n    # ____",
    "language": "python",
    "options": [
      "return total(n - 1)",
      "return n * total(n - 1)",
      "return n + total(n)",
      "return n + total(n - 1)"
    ],
    "answer": "return n + total(n - 1)",
    "explanation": "The recursive definition is f(n) = n + f(n-1) for n > 1, with f(1) = 1 as the base case. Calling total(n) inside itself would never reach the base case."
  },
  {
    "question": "What is the short explanation placed as the first string after a function header, describing what the function does, called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Body",
      "Docstring",
      "Header",
      "Parameter"
    ],
    "answer": "Docstring",
    "explanation": "The **docstring**, short for documentation string, is the first string after the function header and briefly says what the function does."
  },
  {
    "question": "In a function definition, what is the first line called, and what is the block of statements below it called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Body and header",
      "Header and body",
      "Title and body",
      "Initialization and body"
    ],
    "answer": "Header and body",
    "explanation": "A def statement starts with a **header** line containing the function name and parameters. The statement block under it is the **body**, which runs each time the function is called."
  },
  {
    "question": "After def printWeather(): print(\"It is sunny!\") has run, what is the value of the name printWeather?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A function object",
      "The value None",
      "A string holding the message",
      "A definition object of type def"
    ],
    "answer": "A function object",
    "explanation": "The def statement creates a **function object** and assigns it to the name. Calling printWeather() is what runs the body."
  },
  {
    "question": "Which string function converts all uppercase characters in a string into lowercase?",
    "codeBlock": "",
    "language": "",
    "options": [
      "title()",
      "upper()",
      "lower()",
      "swapcase()"
    ],
    "answer": "lower()",
    "explanation": "**lower()** converts every uppercase character to lowercase. swapcase() also turns lowercase into uppercase, so it is not a match."
  },
  {
    "question": "Functions F and G are combined as F(G(x)), so that the output of G(x) becomes the input of F. What is this process called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Function concatenation",
      "Recursion",
      "Function composition",
      "Type conversion"
    ],
    "answer": "Function composition",
    "explanation": "Combining functions so that the output of one is the input of the next is **function composition**. Recursion is a function calling itself."
  },
  {
    "question": "A program needs the constant Euler's number (2.7182...) from the math module. Which constant returns it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "math.e",
      "math.inf",
      "math.pi",
      "math.tau"
    ],
    "answer": "math.e",
    "explanation": "**math.e** returns Euler's number. math.pi returns PI (3.1415...) and math.inf is a floating-point positive infinity."
  }
];
