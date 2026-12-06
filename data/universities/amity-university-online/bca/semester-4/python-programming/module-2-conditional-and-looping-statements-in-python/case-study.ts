import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Hall Allocation and Grading Rules at a Tutorial Centre",
    "description": "Riverside Tutorial Centre holds mock tests for its students and wants a small Python program to prepare the results sheet. Each student has a roll number, a mark out of 100 and an attendance percentage.\n\nThe office has fixed two rules. First, the hall is decided by the roll number: students with an even roll number sit in Hall A and the rest sit in Hall B. Second, grades are given as follows. Grade A needs marks of at least 80 and attendance of at least 75. Otherwise marks of at least 60 give B, marks of at least 40 give C, and anything lower is Fail.\n\nA junior assistant has written the first part, shown in the code block, which allocates the hall for one roll number. The assistant also tried the grade rule once as three separate if statements, but a student with 85 marks was shown with the wrong grade. The head of the centre now wants the program extended to work for a list of students, with each result printed on one line in the form roll number, hall, grade.\n\nSample data for testing: roll 47 with 68 marks and 82 attendance, roll 12 with 85 marks and 90 attendance, and roll 33 with 35 marks and 60 attendance.",
    "codeBlock": "roll_number = 47\nif roll_number % 2 == 0:\n    hall = \"Hall A\"\nelse:\n    hall = \"Hall B\"\nprint(roll_number, hall)",
    "language": "python",
    "mcq": [
      {
        "question": "For roll number 47, what remainder does dividing by 2 give, and which hall does the program choose?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Remainder 1, so Hall B",
          "Remainder 0, so Hall A",
          "Remainder 1, so Hall A",
          "Remainder 0, so Hall B"
        ],
        "answer": "Remainder 1, so Hall B",
        "explanation": "The **modulo** operator returns the remainder of a division. 47 divided by 2 leaves 1, so the condition for an even roll number is false and the else block gives Hall B."
      },
      {
        "question": "A student scores 68 marks with 82 attendance. Using the grading rules tested from the top down, which grade is assigned?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Fail",
          "B",
          "C",
          "A"
        ],
        "answer": "B",
        "explanation": "The first test needs marks of at least 80, which fails. The next test, marks at least 60, is the **first true test**, so B is assigned and the rest of the ladder is bypassed."
      },
      {
        "question": "The assistant rewrote the grading as three separate if statements, and a student with 85 marks got the wrong grade. What is the most likely cause?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A student with 85 marks fails every comparison",
          "The else block runs before the if tests are evaluated",
          "Each if is tested alone, so the last true block sets the grade",
          "Python stops after the first if and ignores the others"
        ],
        "answer": "Each if is tested alone, so the last true block sets the grade",
        "explanation": "Only in an **if-elif-else ladder** is the rest bypassed after one true test. Separate if statements are all evaluated, so 85 satisfies all three conditions."
      },
      {
        "question": "A student has 85 marks but only 70 attendance. The grade A rule needs both marks of at least 80 and attendance of at least 75. What grade results from the ladder?",
        "codeBlock": "",
        "language": "",
        "options": [
          "C",
          "A",
          "B",
          "Fail"
        ],
        "answer": "B",
        "explanation": "The **and** operator is False unless both inputs are True. Attendance fails, so the A test is False and the next test, marks of at least 60, gives B."
      },
      {
        "question": "In the completed ladder, which condition makes the final else assign Fail?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The roll number is odd",
          "Every earlier condition is False",
          "Attendance is below 75",
          "Marks are exactly 40"
        ],
        "answer": "Every earlier condition is False",
        "explanation": "The body of **else** is executed if all of the conditions are False. Marks below 40 fail the A, B and C tests, so Fail is assigned."
      }
    ],
    "briefs": [
      {
        "question": "Extend the junior assistant's code into a complete program that prints the roll number, hall and grade for every student in the sample data, and explain your solution step by step.",
        "answer": "The solution has two independent decisions per student, so the program makes them in two separate statements inside one `for` loop.\n\n### Complete program\n```python\nstudents = [(47, 68, 82), (12, 85, 90), (33, 35, 60)]\nfor roll, marks, attendance in students:\n    if roll % 2 == 0:\n        hall = \"Hall A\"\n    else:\n        hall = \"Hall B\"\n    if marks >= 80 and attendance >= 75:\n        grade = \"A\"\n    elif marks >= 60:\n        grade = \"B\"\n    elif marks >= 40:\n        grade = \"C\"\n    else:\n        grade = \"Fail\"\n    print(roll, hall, grade)\n```\n\n### Decision 1: the hall\nRoll numbers are split by parity. The modulo operator `%` returns the remainder of a division, so `roll % 2` is 0 for an even roll number and 1 for an odd one. The expression `roll % 2 == 0` uses the equal to operator to turn this into a Boolean. An if-else statement is enough because there are exactly two outcomes: the `if` block assigns Hall A, and the `else` block assigns Hall B when the condition is false.\n\n### Decision 2: the grade\nFour outcomes need an if-elif-else ladder. The tests are evaluated from the top down, and as soon as one is true its block runs and the rest of the ladder is bypassed. Because of this the order matters:\n1. Grade A needs marks of at least 80 and attendance of at least 75. The `and` operator is True only when both inputs are True.\n2. `marks >= 60` gives B. It is reached only when the first test failed, so it never needs to say \"below 80\".\n3. `marks >= 40` gives C.\n4. The final `else` runs only when every earlier condition is False, which means Fail.\n\n### Walk through the output\n| Roll | Marks | Attendance | Hall test | Grade test that succeeds | Output |\n|---|---|---|---|---|---|\n| 47 | 68 | 82 | 47 % 2 is 1, else | `marks >= 60` | 47 Hall B B |\n| 12 | 85 | 90 | 12 % 2 is 0, if | `and` condition | 12 Hall A A |\n| 33 | 35 | 60 | 33 % 2 is 1, else | final else | 33 Hall B Fail |\n\n### Indentation\nThe block under each `if`, `elif` and `else` is indented, and the `print` at the end of the loop body is not inside any branch, so it runs for every student whatever the tests return.\n\nThe program applies modulus for a two-way split and a chained conditional for a multi-way split, with `and` combining two requirements.",
        "codeBlock": "students = [(47, 68, 82), (12, 85, 90), (33, 35, 60)]\nfor roll, marks, attendance in students:\n    if roll % 2 == 0:\n        hall = \"Hall A\"\n    else:\n        hall = \"Hall B\"\n    if marks >= 80 and attendance >= 75:\n        grade = \"A\"\n    elif marks >= 60:\n        grade = \"B\"\n    elif marks >= 40:\n        grade = \"C\"\n    else:\n        grade = \"Fail\"\n    print(roll, hall, grade)",
        "language": "python"
      },
      {
        "question": "Explain why the three separate if statements gave a wrong grade for 85 marks, and why an if-elif-else ladder with the strictest test first is the better design. Include the effect of the and operator in the grade A rule.",
        "answer": "Separate if statements and an if-elif-else ladder can look similar, but they behave differently, and the choice decides whether the grading is correct.\n\n### Separate if statements\nEach plain `if` is an independent test. The program examines the test expression and executes the statements only if it is True, and then moves on to the next statement regardless. If the grade tests were written as three separate `if` statements, a student with 85 marks would satisfy `marks >= 80`, `marks >= 60` and `marks >= 40`, so the grade variable would be assigned three times and end with the value from the last true block. The result would be wrong.\n\n### The if-elif-else ladder\nIn a ladder the conditions are checked from the top down. As soon as one is true, the statement associated with it executes and the rest of the ladder is bypassed. If none is true, the final else is executed. Only one block of an if...elif...else statement runs, so exactly one grade is assigned.\n\n### Why order and the else matter\n- If the test `marks >= 40` were placed first, a student with 85 marks would match it and receive C, because later tests are never reached. Strictest tests must come first.\n- The else body is executed if all the conditions are False, so it is the natural place for Fail and needs no test of its own.\n\n### Combining requirements with and\nThe A grade needs two facts to hold. The `and` operator evaluates to True only when both inputs are True. A student with 85 marks but 70 attendance fails the attendance part, the whole condition is False, and the ladder moves to `marks >= 60` and gives B.\n\n### Recommendation\n| Situation | Best form |\n|---|---|\n| Outcomes are mutually exclusive and ordered | if-elif-else ladder |\n| Two outcomes only, as with halls | if-else |\n| Several independent checks | separate if statements |\n\nThe grading rules should be written as one ladder, with the strictest condition first and Fail as the final else.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
