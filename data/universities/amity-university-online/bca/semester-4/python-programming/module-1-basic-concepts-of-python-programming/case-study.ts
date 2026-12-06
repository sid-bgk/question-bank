import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Billing Expressions for a College Canteen",
    "description": "Green Leaf Canteen, a small college canteen, is replacing its paper bills with a Python script. A trainee has stored the details of one order in variables: 4 teas at 10 each, 3 snacks at 30 each, a tax rate of 5 percent, and two True/False values that say whether the customer is a member and whether a discount coupon was presented. The script must work out the subtotal, the tax and the total, and it must decide whether the order qualifies for free delivery. The canteen rule is that delivery is free for members, or for bills above 100 that carry a coupon.\n\nThe starting code below calculates the subtotal, the tax and the total. During testing, the manager notices two problems. First, an earlier version of the subtotal line gave a number that did not match the hand calculation, because the expression combined prices and quantities without regard to the order in which Python evaluates operators. Second, the free delivery rule gave the wrong answer for a customer who is a member but has no coupon, when one version of the condition was used instead of another. Long statements also have to be split over two lines because the print layout is narrow.\n\nUsing the starting code, the students must read how each expression is evaluated, predict the results, and then write the complete program with the delivery rule. Use only variables, arithmetic, relational and logical expressions, and parentheses.",
    "codeBlock": "tea_price = 10\ntea_qty = 4\nsnack_price = 30\nsnack_qty = 3\ntax_rate = 5\nmember = True\ncoupon = False\n\nsubtotal = tea_price * tea_qty + snack_price * snack_qty\ntax = subtotal * tax_rate / 100\ntotal = subtotal + tax\nprint(subtotal, tax, total)",
    "language": "python",
    "mcq": [
      {
        "question": "A trainee writes the line below to find the subtotal of the bill (4 teas at 10 and 3 snacks at 30). What does the program print?",
        "codeBlock": "tea_price = 10\ntea_qty = 4\nsnack_price = 30\nsnack_qty = 3\namount = tea_price + snack_price * tea_qty + snack_qty\nprint(amount)",
        "language": "python",
        "options": [
          "280",
          "130",
          "230",
          "133"
        ],
        "answer": "133",
        "explanation": "Multiplication has higher precedence than addition, so the line is evaluated as `10 + (30 * 4) + 3`, which gives 133 and not the intended 130."
      },
      {
        "question": "Free delivery is meant for members, or for bills above 100 that carry a coupon. A member has a bill of 130 and no coupon. What does the program print?",
        "codeBlock": "member = True\ncoupon = False\nsubtotal = 130\nfirst = member or subtotal > 100 and coupon\nsecond = (member or subtotal > 100) and coupon\nprint(first, second)",
        "language": "python",
        "options": [
          "True False",
          "False True",
          "False False",
          "True True"
        ],
        "answer": "True False",
        "explanation": "Logical `and` binds tighter than `or`, so the first rule is `member or (subtotal > 100 and coupon)`, which is True for a member. The parenthesised version requires the coupon and gives False."
      },
      {
        "question": "The canteen total is written across two lines inside parentheses, as shown. What does the program print?",
        "codeBlock": "subtotal = 130\ntax = 6.5\ntotal = (subtotal +\n         tax)\nprint(total)",
        "language": "python",
        "options": [
          "A SyntaxError, because the statement ends at the first line",
          "136.5",
          "6.5",
          "130 followed by 6.5 on two lines"
        ],
        "answer": "136.5",
        "explanation": "Parentheses let a long statement continue on the next line, so the whole expression `subtotal + tax` is evaluated as one statement and gives 136.5."
      },
      {
        "question": "A pack of 3 plates costs 90, and a customer orders 2 plates. A trainee computes the cost with the expression below. What does it print?",
        "codeBlock": "pack_price = 90\nplates_in_pack = 3\nplates_ordered = 2\ncost = pack_price / plates_in_pack * plates_ordered\nprint(cost)",
        "language": "python",
        "options": [
          "270.0",
          "60",
          "15.0",
          "60.0"
        ],
        "answer": "60.0",
        "explanation": "Because / and * have equal precedence and associate left to right, the expression is `(90 / 3) * 2`. The result is 60.0, whereas `90 / (3 * 2)` would be 15.0."
      }
    ],
    "briefs": [
      {
        "question": "Write the complete billing program for the canteen. It must compute the subtotal, the tax and the total, split the total over two lines using parentheses, decide free delivery with the stated rule, and print four labelled lines. Explain how Python evaluates each expression.",
        "answer": "The bill must be computed from variables, and every expression must be evaluated in the order the programmer intends. Python needs no declaration: each name is ready for use as soon as a value is assigned to it with an assignment statement.\n\n### Variables and names\n\nThe program stores the prices, quantities, tax rate and the two conditions in variables such as `tea_price`, `snack_qty`, `member` and `coupon`. Each name starts with a letter and uses an underscore for a multi-word name, which is legal. None of them is a keyword, so none causes a syntax error. Variables are case-sensitive, so the same spelling must be used everywhere.\n\n### Expressions in the solution\n\n1. **Subtotal:** `tea_price * tea_qty + snack_price * snack_qty` is an arithmetic expression. Multiplication has higher precedence than addition, so both products are calculated first and then added: 40 + 90 = 130. No parentheses are needed.\n2. **Tax:** `subtotal * tax_rate / 100`. The operators * and / have the same precedence and associate from left to right, so it is `(130 * 5) / 100` = 6.5.\n3. **Total:** a long statement may be spread over two lines by placing it inside parentheses, so `total = (subtotal + tax)` is written across two lines. The value is 136.5.\n4. **Free delivery:** `member or subtotal > 100 and coupon` is a logical expression. The relational expression `subtotal > 100` is evaluated first, then `and` is applied, because `and` takes precedence over `or`. The result is `True or (True and False)`, which is True.\n\n### The program\n\n```python\ntea_price = 10\ntea_qty = 4\nsnack_price = 30\nsnack_qty = 3\ntax_rate = 5\nmember = True\ncoupon = False\n\nsubtotal = tea_price * tea_qty + snack_price * snack_qty\ntax = subtotal * tax_rate / 100\ntotal = (subtotal +\n         tax)\nfree_delivery = member or subtotal > 100 and coupon\nprint(\"Subtotal:\", subtotal)\nprint(\"Tax:\", tax)\nprint(\"Total:\", total)\nprint(\"Free delivery:\", free_delivery)\n```\n\n### Output\n\nThe four print statements show 130 for the subtotal, 6.5 for the tax, 136.5 for the total and True for free delivery.\n\n### Checking the choices\n\nIf the programmer wanted a coupon to be compulsory for everyone, parentheses would be added: `(member or subtotal > 100) and coupon`. Parentheses have the highest precedence of all the operators, so they force `or` to run first, and the result would be False for this customer.\n\n**Conclusion:** understanding precedence and associativity lets the program use plain expressions where the default order is right and parentheses only where it is not.",
        "codeBlock": "tea_price = 10\ntea_qty = 4\nsnack_price = 30\nsnack_qty = 3\ntax_rate = 5\nmember = True\ncoupon = False\n\nsubtotal = tea_price * tea_qty + snack_price * snack_qty\ntax = subtotal * tax_rate / 100\ntotal = (subtotal +\n         tax)\nfree_delivery = member or subtotal > 100 and coupon\nprint(\"Subtotal:\", subtotal)\nprint(\"Tax:\", tax)\nprint(\"Total:\", total)\nprint(\"Free delivery:\", free_delivery)",
        "language": "python"
      },
      {
        "question": "Explain the difference between operator precedence and operator associativity. Use the expressions in the canteen program to show how each rule fixes the order of evaluation, and say how parentheses can change it.",
        "answer": "Operator precedence decides which operation is performed first in an expression with several operators of different precedence. Operator associativity decides the order when an expression has two or more operators of the same precedence, and it runs either from left to right or from right to left. Together they determine the evaluation order of sub-expressions in the absence of brackets, and ignoring them gives unexpected results.\n\n### Precedence in the canteen program\n\n- In `tea_price * tea_qty + snack_price * snack_qty`, multiplication is performed before addition, as in `10 + 20 * 30`, which is `10 + (20 * 30)` and gives 610, not 900. The subtotal is therefore 40 + 90 = 130.\n- In `member or subtotal > 100 and coupon`, the logical `and` takes precedence over `or`. The condition is therefore True for a member even without a coupon, in the same way as the example where the `if` block runs even when the age is 0.\n\n### Associativity in the canteen program\n\n- In `subtotal * tax_rate / 100`, the operators * and / have the same precedence and associate from left to right. The expression is `(130 * 5) / 100`, which is 6.5.\n- In `pack_price / plates_in_pack * plates_ordered`, the same rule gives `(90 / 3) * 2`, which is 60.0. It would be wrong to read it as `90 / (3 * 2)`.\n- Addition and subtraction also associate from left to right, so `5 - 2 + 3` is `(5 - 2) + 3`, which is 6.\n- Exponentiation is different: `**` associates from right to left, so `2 ** 3 ** 2` is `2 ** (3 ** 2)` = 512.\n\n### Using parentheses\n\nParentheses have the highest precedence of all the operators. They can be used to override the default order, for example `(member or subtotal > 100) and coupon`, which makes the `or` run first and changes the result for a member without a coupon from True to False. They also help to make the intended order clear to a reader.\n\n**Conclusion:** the default order is correct when it matches the intention, and parentheses are used wherever it does not.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Billing Slip Printer for a Stationery Counter",
    "description": "Kiran Stationers is a small shop whose counter clerk currently writes every billing slip by hand. The owner asks a student to write a short Python script that reads three values typed by the clerk: the item name, the quantity bought and the unit price. The script must calculate the total and print one slip line such as Item: Pen | Qty: 4 | Total: 50.0.\n\nThe student writes the starter program shown in the code block and runs it with the inputs Pen, 4 and 12.5. Instead of a slip, the program stops with an error message. The student realises that the values typed by the clerk are not numbers yet and that the printed line needs a separator after each label and a line that is not broken after every value.\n\nThe owner also wants the script saved in a file so that the clerk can run it every morning without retyping it. The student has Python installed on the shop computer but is not sure the interpreter is available, so the student plans to check this from Command Prompt first, and then to run the saved file from the command line. As a last check, the student wants the program to print the types of the quantity and the price, to show that the conversions worked.\n\nThe task: repair the program, format the output with the print() parameters, and explain how the script is saved and run.",
    "codeBlock": "item = input()\nqty = input()\nprice = input()\ntotal = qty * price\nprint(item, total)",
    "language": "python",
    "mcq": [
      {
        "question": "The starter program is run with the three inputs Pen, 4 and 12.5. Why does it fail?",
        "codeBlock": "item = input()\nqty = input()\nprice = input()\ntotal = qty * price\nprint(item, total)",
        "language": "python",
        "options": [
          "input() returns strings, and two strings cannot be multiplied",
          "Each input() call must end with a semicolon",
          "The variable total must be declared before it is used",
          "input() returns None until the value is converted"
        ],
        "answer": "input() returns strings, and two strings cannot be multiplied",
        "explanation": "Python takes all input as a **string** by default, so `qty * price` multiplies two strings, which raises a TypeError."
      },
      {
        "question": "What does this program print for the inputs Pen, 4 and 12.5?",
        "codeBlock": "item = input()\nqty = input()\nprice = input()\ntotal = int(qty) * float(price)\nprint(item, total)",
        "language": "python",
        "options": [
          "Pen 50",
          "Pen 412.5",
          "Pen 4 12.5",
          "Pen 50.0"
        ],
        "answer": "Pen 50.0",
        "explanation": "input() returns strings, so **int()** and **float()** convert them before multiplying; 4 * 12.5 prints as 50.0."
      },
      {
        "question": "The clerk wants the slip text on one line with a separator after each label. What does this code print?",
        "codeBlock": "item = \"Pen\"\ntotal = 50.0\nprint(\"Item\", item, sep=\": \", end=\" | \")\nprint(\"Total\", total, sep=\": \")",
        "language": "python",
        "options": [
          "Item: Pen Total: 50.0",
          "Item: Pen | Total: 50.0",
          "Item: Pen Total: 50.0 |",
          "Item Pen | Total 50.0"
        ],
        "answer": "Item: Pen | Total: 50.0",
        "explanation": "The `sep` text goes between the label and value, and `end=\" | \"` replaces the newline after the first print."
      },
      {
        "question": "To check the data, the clerk prints the types of the text read and of the converted quantity. What is printed?",
        "codeBlock": "qty_text = \"3\"\nqty = int(qty_text)\nprint(type(qty_text), type(qty))",
        "language": "python",
        "options": [
          "<class 'int'> <class 'str'>",
          "<class 'str'> <class 'int'>",
          "<class 'str'> <class 'str'>",
          "<class 'int'> <class 'int'>"
        ],
        "answer": "<class 'str'> <class 'int'>",
        "explanation": "The text read is a **str**; `int()` returns an integer, so the converted value is of class int."
      }
    ],
    "briefs": [
      {
        "question": "Write the corrected billing slip program for Kiran Stationers. Explain the approach, including how the input is converted, how sep and end shape the output, and walk through the code for the inputs Pen, 4 and 12.5.",
        "answer": "The problem is an example of **input, processing and output**: the program takes data from a user, works on it and offers the result on the screen. This answer gives the program and explains how each line serves one of these stages.\n\n### Input\n`input()` reads what the clerk types. It can take an optional prompt, but here it is called without one. Python takes all the input as a string by default, so `item` is correct as text, but the quantity and the price must be converted explicitly. `int(input())` turns the quantity into an integer and `float(input())` turns the price into a floating-point number. Without these conversions, `qty * price` cannot give a usable total, and the starter code stops with an error.\n\n### Processing\nThe single line `total = qty * price` multiplies the integer by the float. For the inputs Pen, 4 and 12.5 the result is 50.0, a float.\n\n### Output\n`print()` displays values on the standard output. Two optional parameters shape the line:\n- `sep` is the separator placed between the values; its default is a space. Here `sep=\": \"` places a colon and a space between each label and its value.\n- `end` is printed at the end; its default is a newline. Here `end=\" | \"` keeps the next print on the same line, separated by a bar.\n\nThe last print has no `end`, so the slip finishes with a newline.\n\n### The program\nThe complete program is shown below. It reads the item, the quantity and the price, computes the total and prints the slip in the form `Item: Pen | Qty: 4 | Total: 50.0`. The final line prints the types of `qty` and `price` so the clerk can confirm that the conversions worked: `<class 'int'> <class 'float'>`.\n\n\n```python\nitem = input()\nqty = int(input())\nprice = float(input())\ntotal = qty * price\nprint(\"Item\", item, sep=\": \", end=\" | \")\nprint(\"Qty\", qty, sep=\": \", end=\" | \")\nprint(\"Total\", total, sep=\": \")\nprint(type(qty), type(price))\n```\n\n### Walk-through with the sample input\n1. `item` holds the string Pen.\n2. `qty` holds the integer 4.\n3. `price` holds the float 12.5.\n4. `total` is 50.0.\n5. Three print calls build one line, and the fourth prints the types.\n\nConverting input explicitly, then using `sep` and `end` to format the output, gives a complete input-process-output program.",
        "codeBlock": "item = input()\nqty = int(input())\nprice = float(input())\ntotal = qty * price\nprint(\"Item\", item, sep=\": \", end=\" | \")\nprint(\"Qty\", qty, sep=\": \", end=\" | \")\nprint(\"Total\", total, sep=\": \")\nprint(type(qty), type(price))",
        "language": "python"
      },
      {
        "question": "Describe how the student should check that Python is installed, save the script and run it, using the command line, a text editor such as VS Code and an IDE such as PyCharm.",
        "answer": "A Python script is a file that contains Python code. Writing the slip program as a script lets the shop keep it, edit it and run it whenever it is needed, which interactive mode does not allow. This answer describes how the clerk would check Python, save the file and run it in different ways.\n\n### Preparing the file\nA Python interpreter must be installed to run a script. To check, the clerk opens Command Prompt and types `python -V`. The version number of the interpreter is displayed, or an error is shown if it is not installed.\n\nThe program is written in a text editor (the course steps use Notepad as the example editor, on page 48), and saved with the extension `.py` (or `.pyw` on a Windows machine).\n\n### Running it from the command line\nThe steps in script mode are:\n1. Create the file in a text editor.\n2. Save it as a `.py` file.\n3. Open Command Prompt and change the command directory to the location where the file is saved (Step 3 of the course steps on page 48).\n4. Enter `python filename.py`.\n5. Read the output in the command prompt.\n\nFor a file called `Demo.py`, the command is `python Demo.py`.\n\n### Running it from a text editor\nIn VS Code the clerk installs the extensions Python and Code Runner (using Ctrl+Shift+X on Windows) and restarts VS Code. Right-clicking in the text field and choosing Run Code, or pressing Ctrl+Alt+N, runs it.\n\n### Running it from an IDE\nIn PyCharm the clerk creates a new project, gives it a name and chooses the root directory. Right-clicking it, choosing New and then Python file, and naming the file creates it; the extension is added automatically. After the script is written, right-clicking and choosing Run File in Python Console runs it, and the output appears in a console box at the bottom of the screen.\n\n### Interactive mode as a fourth option\nThe statements can also be run line by line in interactive mode, by typing `python` and pressing Enter.\n\nFor a program that must be saved and reused, a script run from the command line, an editor or an IDE is the better choice.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
