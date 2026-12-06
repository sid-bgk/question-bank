import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "What does this program print?",
    "codeBlock": "count = 5\nwhile count < 3:\n    print(\"inside\")\n    count += 1\nprint(\"done\", count)",
    "language": "python",
    "options": [
      "inside\ndone 6",
      "done 5",
      "inside\ninside\ninside\ndone 3",
      "done 3"
    ],
    "answer": "done 5",
    "explanation": "The test `count < 3` is false to begin with, so the **while** body never runs and only the final `print` executes."
  },
  {
    "question": "A program must visit every item of a tuple of marks in order. Which statement is described as a general sequence iterator for this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The if statement",
      "The elif block",
      "The for loop",
      "The while loop"
    ],
    "answer": "The for loop",
    "explanation": "The **for** loop is a general sequence iterator that can iterate across any ordered sequence object, such as strings, lists and tuples."
  },
  {
    "question": "What happens to the indented block under an if statement when its condition evaluates to False and there is no else?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The block is skipped and execution continues after it",
      "Python reports a SyntaxError for the missing else",
      "The block runs once and then stops the program",
      "The block runs once the condition is checked again"
    ],
    "answer": "The block is skipped and execution continues after it",
    "explanation": "The **if** statement executes its block only when the value is true; otherwise it does not, and the program moves on."
  },
  {
    "question": "Many languages require both operands of the modulo operator to be integers. What does Python accept?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Positive operands only",
      "Float operands only",
      "Integer operands only",
      "Integer or float operands"
    ],
    "answer": "Integer or float operands",
    "explanation": "Python modulo is adaptable: both **integer and float** operands are acceptable, for example `15.0 % 7.0`."
  },
  {
    "question": "A program must find what is left over after dividing 17 by 5. Which operator should it use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Exponent (**)",
      "Modulo (%)",
      "Division (/)",
      "Floor division (//)"
    ],
    "answer": "Modulo (%)",
    "explanation": "The **modulo** operator `%` gives the remainder of a division, so `17 % 5` is 2. `//` and `/` give quotients, not remainders."
  },
  {
    "question": "Which statement completes the function so that it returns True when n is divisible by 3 with no remainder?",
    "codeBlock": "def is_multiple_of_three(n):\n    # ____",
    "language": "python",
    "options": [
      "return n % 3 == 3",
      "return n / 3 == 0",
      "return n // 3 == 0",
      "return n % 3 == 0"
    ],
    "answer": "return n % 3 == 0",
    "explanation": "`n % 3` is the remainder of dividing n by 3, and a **remainder of 0** means n is divisible by 3. The other expressions are false for both 9 and 10."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "X = 10\nY = 4\nZ = X % Y\nprint(X, \"mod\", Y, \"=\", Z, sep=\" \")\nM = 25.0\nN = 6.0\nO = M % N\nprint(M, \"mod\", N, \"=\", O, sep=\" \")",
    "language": "python",
    "options": [
      "10 mod 4 = 2\n25.0 mod 6.0 = 4.0",
      "10 mod 4 = 3\n25.0 mod 6.0 = 4",
      "10 mod 4 = 0\n25.0 mod 6.0 = 0",
      "10 mod 4 = 2\n25.0 mod 6.0 = 1.0"
    ],
    "answer": "10 mod 4 = 2\n25.0 mod 6.0 = 1.0",
    "explanation": "`10 % 4` leaves a remainder of 2. For floats `25.0 % 6.0` is **1.0**, because 4 times 6.0 is 24.0 and 1.0 is left, and the result stays a float."
  },
  {
    "question": "Which kind of statement does Python use for decision making?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The if-elif-else statements",
      "The pass statements",
      "The for loop statements",
      "The while loop statements"
    ],
    "answer": "The if-elif-else statements",
    "explanation": "Python decides between actions with **if, elif and else**; for and while repeat a block instead."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "score = 72\nif score >= 50:\n    print(\"pass\")\nelif score >= 70:\n    print(\"merit\")\nelse:\n    print(\"fail\")",
    "language": "python",
    "options": [
      "pass\nmerit",
      "fail",
      "merit",
      "pass"
    ],
    "answer": "pass",
    "explanation": "The tests are checked in order and Python runs the block of the **first test that is true**. `score >= 50` is true, so the later `elif` is never reached even though 72 also satisfies it."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "age = 20\nhas_id = False\nif age >= 18:\n    if has_id:\n        print(\"entry\")\n    print(\"checked\")\nelse:\n    print(\"minor\")",
    "language": "python",
    "options": [
      "entry\nchecked",
      "entry",
      "minor",
      "checked"
    ],
    "answer": "checked",
    "explanation": "The outer `if` is true (20 >= 18), so the **nested if** is evaluated. `has_id` is False, so `entry` is skipped, but the `print` that belongs to the outer block still runs."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "for v in [3, 0, -2]:\n    if v:\n        print(v, \"true\")\n    else:\n        print(v, \"false\")",
    "language": "python",
    "options": [
      "3 false\n0 false\n-2 false",
      "3 true\n0 true\n-2 true",
      "3 true\n0 false\n-2 false",
      "3 true\n0 false\n-2 true"
    ],
    "answer": "3 true\n0 false\n-2 true",
    "explanation": "Non-zero numbers are treated as **True**, including negative ones, so only 0 takes the `else` branch."
  },
  {
    "question": "A program must show exactly one of two messages, Pass or Fail, and never both. Which construct fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An if statement with an else block",
      "A nested if with no else",
      "A while loop with no condition",
      "A single if statement with no else"
    ],
    "answer": "An if statement with an else block",
    "explanation": "When the condition is false, the **else** statement combined with if runs a different block, so exactly one message appears."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "n = 15\nif n > 10:\n    print(\"big\")\nif n > 5:\n    print(\"medium\")\nelif n > 0:\n    print(\"small\")",
    "language": "python",
    "options": [
      "medium",
      "big\nmedium\nsmall",
      "big",
      "big\nmedium"
    ],
    "answer": "big\nmedium",
    "explanation": "The first `if` is a separate statement from the `if-elif` chain below it. Both `n > 10` and `n > 5` are tested and true. Within the chain, once `n > 5` is true the **rest of the ladder is bypassed**, so `small` is not printed."
  },
  {
    "question": "In the general form of a Python if statement, how many elif tests may follow the first if test?",
    "codeBlock": "",
    "language": "",
    "options": [
      "One or more, and they are optional",
      "Exactly one, and it is required",
      "At most one, and it is optional",
      "None, because else replaces elif"
    ],
    "answer": "One or more, and they are optional",
    "explanation": "The general if statement is an if test followed by **one or more optional elif** tests and a final optional else."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "print(7 > 3, 2 == 5, 4 != 4, 1 <= 2)",
    "language": "python",
    "options": [
      "True False True True",
      "True True False True",
      "True False False True",
      "False False True True"
    ],
    "answer": "True False False True",
    "explanation": "A comparison returns a **Boolean**: 7 > 3 is True, 2 == 5 is False, 4 != 4 is False and 1 <= 2 is True."
  },
  {
    "question": "A condition checks whether x is greater than y. Which kind of operator compares two values and returns True or False?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Modulo operator",
      "Logical operator",
      "Arithmetic operator",
      "Comparison operator"
    ],
    "answer": "Comparison operator",
    "explanation": "Values are compared using **comparison operators** such as `>`, `<`, `==` and `!=`. Logical operators (and, or, not) combine Boolean values."
  },
  {
    "question": "In the expression 7 % 2, what are 7 and 2 called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Expressions",
      "Operations",
      "Operands",
      "Operators"
    ],
    "answer": "Operands",
    "explanation": "**Operands** are the values on which the operation is performed. The symbol `%` is the operator."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "a = 7\nprint(a > 3 and a < 5, a > 3 and a < 10)",
    "language": "python",
    "options": [
      "True True",
      "True False",
      "False True",
      "False False"
    ],
    "answer": "False True",
    "explanation": "`and` is True only when both sides are True. For a = 7, `a > 3 and a < 5` is False because `a < 5` fails, while `a > 3 and a < 10` is **True**."
  },
  {
    "question": "A shop gives a discount if a customer is a student or a senior citizen. For which customer is the condition is_student or is_senior False?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A customer who is a senior citizen but not a student",
      "A customer who is both a student and a senior citizen",
      "A customer who is neither a student nor a senior citizen",
      "A customer who is a student but not a senior citizen"
    ],
    "answer": "A customer who is neither a student nor a senior citizen",
    "explanation": "The **or** operator is True unless both of its inputs are False, so only a customer who is neither qualifies as False."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "x = 5\nprint(not (x > 8), not (x > 2))",
    "language": "python",
    "options": [
      "True False",
      "False True",
      "False False",
      "True True"
    ],
    "answer": "True False",
    "explanation": "`not` returns the opposite truth value. `x > 8` is False, so `not (x > 8)` is True; `x > 2` is True, so `not (x > 2)` is **False**."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "number = -4\nif number > 0:\n    print(number, \"is a positive number.\")\nprint(\"This is always printed.\")",
    "language": "python",
    "options": [
      "-4 is a positive number.\nThis is always printed.",
      "This is always printed.",
      "-4 is a positive number.",
      "Nothing is printed"
    ],
    "answer": "This is always printed.",
    "explanation": "`number > 0` is false, so the indented body is skipped. The last `print` is **not inside the if block**, so it runs regardless of the test."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "x = 15\nif x < 15:\n    print(\"smaller\")\nelse:\n    print(\"not smaller\")\nprint(\"done\")",
    "language": "python",
    "options": [
      "not smaller",
      "smaller\nnot smaller\ndone",
      "smaller\ndone",
      "not smaller\ndone"
    ],
    "answer": "not smaller\ndone",
    "explanation": "The condition `x < 15` is False for 15, because `<` excludes equality, so the **else** block runs. The final `print` is unindented and always runs."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "for number in [8, 0, -8]:\n    if number > 0:\n        print(\"Positive\")\n    elif number == 0:\n        print(\"Zero\")\n    else:\n        print(\"Negative\")",
    "language": "python",
    "options": [
      "Positive\nZero\nNegative",
      "Positive\nNegative\nNegative",
      "Positive\nPositive\nNegative",
      "Positive\nZero\nPositive"
    ],
    "answer": "Positive\nZero\nNegative",
    "explanation": "In the **if-elif-else** ladder, 8 matches the first test, 0 fails it but matches `number == 0`, and -8 fails both so the final else runs."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "for n in [4, 10, 15, 20]:\n    if n % 2 == 0 and n % 5 == 0:\n        print(\"both\")\n    elif n % 2 == 0:\n        print(\"even\")\n    elif n % 5 == 0:\n        print(\"five\")\n    else:\n        print(\"neither\")",
    "language": "python",
    "options": [
      "both\nboth\nfive\nboth",
      "even\nboth\nfive\nboth",
      "even\neven\nfive\neven",
      "even\nboth\nneither\nboth"
    ],
    "answer": "even\nboth\nfive\nboth",
    "explanation": "`n % 2 == 0` tests for even and `n % 5 == 0` for a multiple of 5; **and** needs both. 4 is only even, 10 and 20 are both, and 15 is only a multiple of 5."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "count = 5\nwhile count < 3:\n    print(\"inside\")\n    count += 1\nelse:\n    print(\"done\", count)",
    "language": "python",
    "options": [
      "inside",
      "done 5",
      "inside done 5",
      "done 3"
    ],
    "answer": "done 5",
    "explanation": "The test `count < 3` is false at the start, so the **body never runs**. The loop ends normally with no break, so the else suite runs."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "def find(items, target):\n    for item in items:\n        if item == target:\n            return \"found\"\n    else:\n        print(\"else ran\")\n    return \"missing\"\n\nprint(find([1, 2, 3], 2), find([1, 2, 3], 9))",
    "language": "python",
    "options": [
      "found missing",
      "found else ran missing",
      "else ran found missing",
      "else ran else ran found missing"
    ],
    "answer": "else ran found missing",
    "explanation": "A **return** inside the loop skips the else suite, so only the second call (no match, loop finishes normally) prints `else ran`. That happens before the outer `print` shows both results."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "total = 0\nfor n in [4, 7, 9]:\n    total += n\nprint(n, total)",
    "language": "python",
    "options": [
      "9 16",
      "20 9",
      "9 20",
      "4 20"
    ],
    "answer": "9 20",
    "explanation": "After a for loop that ends without a break, the target still refers to the **last item visited**, here 9."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "for n in [1, 2, 3]:\n    n = n * 10\n    print(n, end=\" \")",
    "language": "python",
    "options": [
      "10 100 1000",
      "1 2 3",
      "30",
      "10 20 30"
    ],
    "answer": "10 20 30",
    "explanation": "The target is set to the next item of the sequence at the top of every pass, so changing `n` inside the body does **not** carry over to the next iteration."
  },
  {
    "question": "How many times does the line `count += 1` execute, and what is printed?",
    "codeBlock": "count = 0\nfor i in range(3):\n    for j in range(4):\n        count += 1\nprint(count)",
    "language": "python",
    "options": [
      "4",
      "12",
      "16",
      "7"
    ],
    "answer": "12",
    "explanation": "In **nested loops** the inner loop runs completely for each pass of the outer loop: 3 x 4 = 12."
  },
  {
    "question": "Which statement completes the program so that it prints the product of the list?",
    "codeBlock": "# ____\nfor item in [1, 2, 3, 4, 5]:\n    prod *= item\nprint(prod)",
    "language": "python",
    "options": [
      "prod = 0",
      "prod = None",
      "prod = []",
      "prod = 1"
    ],
    "answer": "prod = 1",
    "explanation": "A running product must start at **1**; starting at 0 would keep the product at 0."
  },
  {
    "question": "A `continue` statement is executed inside a while loop. What happens next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Control returns to the top of the loop and the test is evaluated again",
      "Control moves to the statement after the loop",
      "The loop ends and its else suite runs",
      "The test is skipped and the next statement in the body runs"
    ],
    "answer": "Control returns to the top of the loop and the test is evaluated again",
    "explanation": "`continue` sends control **back to the top of the loop**, where the boolean expression is assessed again; it does not end the loop."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "a = [1, 2, 3]\nwhile a:\n    print(a.pop(), end=\" \")\nprint(len(a))",
    "language": "python",
    "options": [
      "3 2 1 0",
      "1 2 3 0",
      "3 2 1 3",
      "3 2 1"
    ],
    "answer": "3 2 1 0",
    "explanation": "A non-empty list counts as true, so `while a:` keeps running while the list **still has elements**. `pop()` removes from the end, and the list is empty (length 0) afterwards."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "n = 0\nwhile n < 3: n += 1; print(\"tick\", n)\nprint(n)",
    "language": "python",
    "options": [
      "tick 0 tick 1 tick 2 3",
      "tick 1 tick 2 tick 3",
      "tick 3 3",
      "tick 1 tick 2 tick 3 3"
    ],
    "answer": "tick 1 tick 2 tick 3 3",
    "explanation": "Statements separated by **semicolons** on the header line all belong to the loop body, so both `n += 1` and `print` repeat."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "for ch in \"abc\":\n    print(ch * 2, end=\"-\")",
    "language": "python",
    "options": [
      "aa-bb-cc-",
      "abc-",
      "a-b-c-",
      "aabbcc-"
    ],
    "answer": "aa-bb-cc-",
    "explanation": "The for statement works with **strings**: each character is assigned to the target in turn, and the body runs once for each one."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "names = [\"Asha\", \"Ravi\", \"Meena\"]\nfor index in range(len(names)):\n    print(index, names[index])",
    "language": "python",
    "options": [
      "1 Asha 2 Ravi 3 Meena",
      "0 Meena 1 Ravi 2 Asha",
      "Asha Ravi Meena",
      "0 Asha 1 Ravi 2 Meena"
    ],
    "answer": "0 Asha 1 Ravi 2 Meena",
    "explanation": "`range(len(names))` produces the indexes **0, 1, 2**, so the loop reaches every item by position."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "loop = [10, 20, 30, 40]\ntotal = 0\nfor a in range(len(loop)):\n    total += loop[a] - a\nprint(total)",
    "language": "python",
    "options": [
      "94",
      "97",
      "100",
      "106"
    ],
    "answer": "94",
    "explanation": "The loop adds `loop[a] - a` for a = 0..3: 10 + 19 + 28 + 37 = **94**."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "for i in range(3):\n    for j in range(3):\n        if j == 1:\n            break\n        print(i, j)\nprint(\"end\")",
    "language": "python",
    "options": [
      "0 0 0 2 1 0 1 2 2 0 2 2 end",
      "end",
      "0 0 end",
      "0 0 1 0 2 0 end"
    ],
    "answer": "0 0 1 0 2 0 end",
    "explanation": "A `break` in the inner loop ends **only that loop**; the outer loop carries on with its next value of `i`."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "x = 6\nwhile x:\n    x -= 1\n    if x % 2 != 0:\n        continue\n    print(x, end=\" \")",
    "language": "python",
    "options": [
      "6 4 2",
      "5 3 1",
      "4 2 0",
      "4 2"
    ],
    "answer": "4 2 0",
    "explanation": "`x` is decremented first, then `continue` skips the odd values 5, 3 and 1. The even values 4, 2 and **0** are printed."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "for ch in \"abc\":\n    if ch == \"b\":\n        pass\n    print(ch, end=\"\")",
    "language": "python",
    "options": [
      "a",
      "ab",
      "ac",
      "abc"
    ],
    "answer": "abc",
    "explanation": "`pass` does nothing, so the `print` after the if-block still runs for every character. Only `continue` would skip it."
  },
  {
    "question": "Which statement completes the program so that it prints 4 3 1 0?",
    "codeBlock": "# ____\nwhile n > 0:\n    n -= 1\n    if n == 2:\n        continue\n    print(n, end=\" \")",
    "language": "python",
    "options": [
      "n = 3",
      "n = 6",
      "n = 4",
      "n = 5"
    ],
    "answer": "n = 5",
    "explanation": "The loop decrements `n` before printing and **continue** skips the value 2. Starting at 5 gives 4, 3, (2 skipped), 1, 0."
  },
  {
    "question": "This code stops with an IndentationError because the function has no body. Which change fixes it while leaving the function doing nothing?",
    "codeBlock": "def report():\n    # to be written later\n\nprint(\"start\")",
    "language": "python",
    "options": [
      "Remove the print line",
      "Add a continue statement as the body of report",
      "Add a break statement as the body of report",
      "Add a pass statement as the body of report"
    ],
    "answer": "Add a pass statement as the body of report",
    "explanation": "A body is required syntactically; **pass** is the null operation for that. `continue` and `break` are only valid inside loops."
  },
  {
    "question": "Why should `continue` be used sparingly, especially by beginners?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It ends the loop early and so skips the else clause",
      "It cannot be used inside a while loop",
      "It makes the loop test run twice on every pass",
      "It jumps around the program like a goto, which hurts readability"
    ],
    "answer": "It jumps around the program like a goto, which hurts readability",
    "explanation": "Because `continue` lets you bounce around in a program, the readability and maintainability concerns about **goto** apply to it."
  },
  {
    "question": "The input lines are 4, 6, stop, 9. What does this program print?",
    "codeBlock": "total = 0\nwhile True:\n    word = input()\n    if word == \"stop\":\n        break\n    total += int(word)\nprint(total)",
    "language": "python",
    "options": [
      "16",
      "10",
      "4",
      "19"
    ],
    "answer": "10",
    "explanation": "`break` exits the loop immediately when `stop` is read, so the final 9 is never read."
  },
  {
    "question": "What is the output of this program?",
    "codeBlock": "for i in range(1, 5):\n    for j in range(i):\n        print(i, end=\"\")\n    print()",
    "language": "python",
    "options": [
      "1 11 222 3333",
      "1 22 333 4444",
      "1 22 333",
      "2 33 444 5555"
    ],
    "answer": "1 22 333 4444",
    "explanation": "The inner loop runs `i` times and prints `i` each time, so row 1 has one `1`, row 2 two `2`s and so on up to four `4`s."
  },
  {
    "question": "What is the output of this program?",
    "codeBlock": "for i in range(1, 15):\n    if i == 9:\n        continue\n    else:\n        print(i, end=\" \")",
    "language": "python",
    "options": [
      "1 2 3 4 5 6 7 8 10 11 12 13 14",
      "1 2 3 4 5 6 8 9 10 11 12 13 14 15",
      "1 2 3 4 5 6 7 8 9 10 11 12 13 14 15",
      "1 2 3 4 5 6 7 8 9 11 12 13 14 15"
    ],
    "answer": "1 2 3 4 5 6 7 8 10 11 12 13 14",
    "explanation": "`range(1, 15)` stops at 14, and `continue` skips the value 9 without printing it."
  },
  {
    "question": "What is the output of this program?",
    "codeBlock": "variable = 9\nwhile variable > 0:\n    print(\"value\", variable)\n    variable = variable - 1\n    if variable == 4:\n        break\nprint(\"Welcome to python\")",
    "language": "python",
    "options": [
      "value 7 value 6 value 5 value 4 value 3 Welcome to python",
      "value 9 value 8 value 7 value 6 value 5 Welcome to python",
      "value 8 value 7 value 6 value 5 value 4 Welcome to python",
      "value 9 value 8 value 7 value 6 value 5 value 4 Welcome to python"
    ],
    "answer": "value 9 value 8 value 7 value 6 value 5 Welcome to python",
    "explanation": "The value is printed before it is decremented. After printing 5, `variable` becomes 4 and **break** ends the loop before 4 is printed."
  }
];
