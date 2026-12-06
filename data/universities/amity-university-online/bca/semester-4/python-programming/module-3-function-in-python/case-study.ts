import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Repairing a Seat-Swap Helper at a Bus Booking Desk",
    "description": "A bus booking desk run by a college travel club stores each passenger's seat number in a Python variable. A volunteer, Meera, writes a helper called swap_seats so that two passengers can exchange seats. She tests it with seat 14 and seat 22. The line printed inside the function shows the seats exchanged, but the line printed after the call still shows the old seats, so the booking sheet never changes. The desk also keeps the seats of one row in a list, and the coordinator wants a second helper that exchanges two entries of that list by position, so that the change is visible to the rest of the program without any assignment at the call. The starting code below is the helper as Meera wrote it. Your task is to explain why the caller's values stay the same, repair the program so that the caller sees the exchanged seat numbers, add the list helper, and decide which of the four exchange forms (with or without arguments, with or without a return value) suits the desk. The desk's staff are beginners, so the solution should avoid a third variable, use only features covered in this module, and be easy to read.",
    "codeBlock": "def swap_seats(seat_a, seat_b):\n    seat_a, seat_b = seat_b, seat_a\n    print(\"Inside:\", seat_a, seat_b)\n\na = 14\nb = 22\nswap_seats(a, b)\nprint(\"Outside:\", a, b)",
    "language": "python",
    "mcq": [
      {
        "question": "Why does the line printed after the call to swap_seats still show the old seat numbers?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The print after the call runs before the function has finished its work",
          "The function swapped the variables twice by mistake inside its body",
          "Assigning to the parameter names changes only local names, not the caller's variables",
          "Tuple assignment cannot be used on integer values in any function"
        ],
        "answer": "Assigning to the parameter names changes only local names, not the caller's variables",
        "explanation": "Argument names become new local names inside the function, so exchanging them does not affect the caller's `a` and `b`."
      },
      {
        "question": "Which change lets the caller see the exchanged seats while the helper still receives the seats as arguments?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Print the seats inside the helper before the exchange",
          "Call the helper a second time with the same arguments",
          "Return the swapped pair and assign it back to the caller's variables",
          "Rename the parameters to a and b"
        ],
        "answer": "Return the swapped pair and assign it back to the caller's variables",
        "explanation": "The form with arguments and a return value hands the exchanged values back, and the caller assigns them with `a,b=exchange(a,b)`."
      },
      {
        "question": "The coordinator passes a list holding a row of seats to a helper that exchanges two of its entries by index and returns nothing. Why does the caller still see the change?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The helper is treated as returning the list automatically",
          "Lists are passed by value, so the function edits the caller's copy",
          "Python copies the list back to the caller when the function ends",
          "A list is a mutable object passed by reference, so the function updates it in place"
        ],
        "answer": "A list is a mutable object passed by reference, so the function updates it in place",
        "explanation": "Functions can change passed-in mutable objects in place, and because arguments are assigned to the passed-in objects, the caller sees the result."
      },
      {
        "question": "A call is written as swap_seats(seat_b=22, seat_a=14). Which value does the parameter seat_a receive?",
        "codeBlock": "",
        "language": "",
        "options": [
          "22, because the second parameter always takes the first value",
          "22, because it is written first in the call",
          "14, because the lower number goes to the first parameter",
          "14, because each keyword argument is assigned to the parameter with that name"
        ],
        "answer": "14, because each keyword argument is assigned to the parameter with that name",
        "explanation": "Keyword arguments are explicitly assigned by name, so their order in the call is irrelevant."
      }
    ],
    "briefs": [
      {
        "question": "Explain why swap_seats leaves the caller's variables unchanged, then write a corrected program that exchanges two seat numbers and also exchanges two entries of a list of seats. Walk through your code.",
        "answer": "The helper fails because of how Python passes arguments. Arguments are passed by automatically assigning objects to local variable names. Inside `swap_seats`, `seat_a` and `seat_b` are new local names, and assigning to them does not affect the caller, since there is no aliasing between argument names and the caller's variables. The line `seat_a, seat_b = seat_b, seat_a` exchanges the local names only, which is why \"Inside\" shows 22 and 14 while \"Outside\" still shows 14 and 22.\n\n### Fix 1: return the pair\nThe exchange form \"with arguments and return value\" sends the swapped values back. The function ends with `return seat_b, seat_a`, and the caller assigns the result with `a, b = swap_seats(a, b)`. Tuple assignment exchanges two values without a third variable. After the call, `a` is 22 and `b` is 14.\n\n### Fix 2: change a mutable object in place\nIntegers are immutable and behave as if passed by value, so a function cannot change them in the caller. Lists are mutable and are passed by object reference without copying, much like C passes arrays as pointers. A function can therefore update a list in place and the caller sees the result. `swap_in_row(seats, i, j)` uses `seats[i], seats[j] = seats[j], seats[i]` and needs no return value. With `row = [14, 22, 31]`, calling `swap_in_row(row, 0, 2)` leaves `row` as `[31, 22, 14]`.\n\n### Walk-through of the program\n`swap_seats` is the \"with arguments and return value\" form: its only statement returns the pair in reversed order. `swap_in_row` is the in-place form with no `return`. The main part first sets `a = 14` and `b = 22`, then calls `a, b = swap_seats(a, b)` and prints `Outside: 22 14`. It then builds `row = [14, 22, 31]`, calls `swap_in_row(row, 0, 2)` to exchange the first and last entries, and prints `Row: [31, 22, 14]`. The call needs no assignment because the list itself is changed.\n\n### Choosing the form\nFor single numbers, the form with arguments and a return value is the one whose result reaches the caller. For the row, in-place change makes a return value unnecessary.\n\nThe program works because the caller either receives a returned pair or shares a mutable list with the function.",
        "codeBlock": "def swap_seats(seat_a, seat_b):\n    return seat_b, seat_a\n\ndef swap_in_row(seats, i, j):\n    seats[i], seats[j] = seats[j], seats[i]\n\na = 14\nb = 22\na, b = swap_seats(a, b)\nprint(\"Outside:\", a, b)\nrow = [14, 22, 31]\nswap_in_row(row, 0, 2)\nprint(\"Row:\", row)",
        "language": "python"
      },
      {
        "question": "Compare the four forms of the exchange function (with or without arguments, with or without a return value) and recommend one for the booking desk, justifying your choice.",
        "answer": "The module gives four ways to write the exchange function, depending on whether it takes arguments and whether it returns a value. In every form the logic `x,y=y,x` swaps two variables without a third one.\n\n| Form | Where the numbers come from | How the result leaves the function |\n|---|---|---|\n| With arguments and return value | Passed in by the caller | Returned and assigned with `a,b=exchange(a,b)` |\n| With arguments and without return value | Passed in by the caller | Printed inside the function only |\n| Without arguments and with return value | Read inside the function | Returned and assigned with `a,b=swap()` |\n| Without arguments and without return value | Read inside the function | Printed inside the function only |\n\n### Effect on the caller\nBecause assigning to argument names inside a function does not affect the caller, the two forms without a return value never change the caller's variables. Meera's helper belongs to this group: it prints the exchanged values, but the booking sheet's variables stay the same. Only the forms with a return value hand the exchanged pair back, and the caller must assign it, as in `a,b=exchange(a,b)`.\n\n### Which form suits the desk\nThe seat numbers already exist in variables `a` and `b`, so reading them again inside the function would be wasteful and would make the helper hard to reuse. The form with arguments is better because the caller decides which values to exchange. Because the desk needs the new seat numbers in its own variables, a return value is also required. The best choice is therefore the first form: with arguments and with a return value.\n\n### When the other forms fit\nThe forms without a return value suit a demonstration where only a printed result is wanted. The forms without arguments suit a small program that reads two numbers itself, as the sample programs do with `input`.\n\n### Reuse\nA function is defined once and can then be used repeatedly throughout the program, so the first form can serve every swap at the desk.\n\nFor this desk the first form is the correct design, because it receives the seats it must exchange and returns the result to the caller.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Roll-Number Registry for a Coaching Institute Using a Binary Search Tree",
    "description": "Sunrise Coaching Institute keeps the roll numbers of its enrolled students in a binary search tree so that new students can be added quickly. The administrator, Meera, has written the starter code shown in the code block. The `insert` function places a roll number to the left of a node when it is less than or equal to that node's value, and to the right otherwise. The tree is built from the roll numbers 50, 30, 70, 20, 40, 60 and 80, and the `inorder` function prints them in ascending order.\n\nThe institute now needs three further features.\n\n1. A report that lists roll numbers in pre-order and in post-order, so the head office can see parents before children and children before parents.\n2. A function that finds the highest roll number in the tree using recursion, so the next new student can be given a larger number.\n3. A small pipeline that turns a raw roll number into a printed badge number. Two simple functions are used: one doubles the number and one adds 100. Meera wants to combine them into one function with a helper that accepts any two functions, instead of nesting the calls by hand each time.\n\nMeera also worries about the cost of recursion because the institute plans to grow to thousands of students, and she wants to understand what recursion gives her in return. The team lead asks for a short written justification of the recursive design.\n\nUsing the starter code, the traversal orders, the recursive maximum search and function composition, answer the questions below.",
    "codeBlock": "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.left = None\n        self.right = None\n\ndef insert(node, data):\n    if node is None:\n        return Node(data)\n    if data <= node.data:\n        node.left = insert(node.left, data)\n    else:\n        node.right = insert(node.right, data)\n    return node\n\ndef inorder(node):\n    if node is None:\n        return []\n    return inorder(node.left) + [node.data] + inorder(node.right)\n\nroot = None\nfor roll in [50, 30, 70, 20, 40, 60, 80]:\n    root = insert(root, roll)\nprint(inorder(root))",
    "language": "python",
    "mcq": [
      {
        "question": "Meera adds a pre-order report to the starter code. What does the code print?",
        "codeBlock": "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.left = None\n        self.right = None\n\ndef insert(node, data):\n    if node is None:\n        return Node(data)\n    if data <= node.data:\n        node.left = insert(node.left, data)\n    else:\n        node.right = insert(node.right, data)\n    return node\n\ndef preorder(node):\n    if node is None:\n        return []\n    return [node.data] + preorder(node.left) + preorder(node.right)\n\nroot = None\nfor roll in [50, 30, 70, 20, 40, 60, 80]:\n    root = insert(root, roll)\nprint(preorder(root))",
        "language": "python",
        "options": [
          "[50, 30, 20, 40, 70, 60, 80]",
          "[20, 40, 30, 60, 80, 70, 50]",
          "[20, 30, 40, 50, 60, 70, 80]",
          "[50, 70, 80, 60, 30, 40, 20]"
        ],
        "answer": "[50, 30, 20, 40, 70, 60, 80]",
        "explanation": "**Pre-order** visits the root 50 first, then the whole left subtree (30, 20, 40), then the right subtree (70, 60, 80)."
      },
      {
        "question": "The head office prints the roll numbers of this tree in post-order. Which roll number appears last in the printed list?",
        "codeBlock": "",
        "language": "",
        "options": [
          "80",
          "50",
          "20",
          "70"
        ],
        "answer": "50",
        "explanation": "In **post-order** the root is visited last, and the root of this tree is 50."
      },
      {
        "question": "Meera inserts 95 into the tree and then searches for the highest roll number. What does this code print?",
        "codeBlock": "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.left = None\n        self.right = None\n\ndef insert(node, data):\n    if node is None:\n        return Node(data)\n    if data <= node.data:\n        node.left = insert(node.left, data)\n    else:\n        node.right = insert(node.right, data)\n    return node\n\ndef maxValue(node):\n    if node.right is None:\n        return node.data\n    return maxValue(node.right)\n\nroot = None\nfor roll in [50, 30, 70, 20, 40, 60, 80]:\n    root = insert(root, roll)\nroot = insert(root, 95)\nprint(maxValue(root))",
        "language": "python",
        "options": [
          "70",
          "80",
          "50",
          "95"
        ],
        "answer": "95",
        "explanation": "The maximum search follows right children until none remains. After 95 is inserted below 80, that last node is **95**."
      },
      {
        "question": "Meera builds the badge function with a helper that combines two functions. What does this code print?",
        "codeBlock": "def composite_function(f, g):\n    return lambda x: f(g(x))\n\ndef double(x):\n    return x * 2\n\ndef shift(x):\n    return x + 100\n\nbadge = composite_function(shift, double)\nprint(badge(50))",
        "language": "python",
        "options": [
          "250",
          "200",
          "100",
          "150"
        ],
        "answer": "200",
        "explanation": "**composite_function(shift, double)** computes shift(double(x)): 50 is doubled to 100, then 100 is added, giving 200."
      }
    ],
    "briefs": [
      {
        "question": "Complete the program for the institute: add pre-order and post-order traversals, a recursive function that finds the highest roll number, and a composed badge function. Explain how each part works and what the program prints.",
        "answer": "The solution has four parts, each short because the recursive functions follow the shape of the tree.\n\n### Building the tree\n`insert(node, data)` is recursive. If the node is empty it returns a new single node. Otherwise it recurs down the tree: a value less than or equal to the node goes into `node.left`, any other value goes into `node.right`. The updated node is returned, so the caller stores the new root with `root = insert(root, roll)`. Inserting 50, 30, 70, 20, 40, 60 and 80 gives 50 as the root, 30 and 70 as its children, and 20, 40, 60 and 80 as the leaves.\n\n### The three traversals\nEach traversal returns a list and stops when the node is empty. They differ only in where the node's own value is placed:\n1. `inorder` joins the left result, `[node.data]` and the right result (left, root, right). The output is `[20, 30, 40, 50, 60, 70, 80]`, ascending order for a binary search tree.\n2. `preorder` places `[node.data]` first (root, left, right). The output is `[50, 30, 20, 40, 70, 60, 80]`.\n3. `postorder` places `[node.data]` last (left, right, root). The output is `[20, 40, 30, 60, 80, 70, 50]`.\n\n### Finding the highest roll number\nIn a binary search tree larger values are always inserted to the right, so `maxValue` only has to follow the right child. The base case is a node whose `right` is `None`; that node's data is returned. Otherwise the function calls itself on `node.right`. For this tree it moves 50, 70, 80 and returns 80.\n\n### Composing the badge function\n`composite_function(f, g)` returns `lambda x : f(g(x))`. Calling `composite_function(shift, double)` gives a function that doubles first and then adds 100. Applied to the maximum 80 it gives 160 + 100 = 260.\n\n### Output summary\n| Call | Result |\n|---|---|\n| inorder(root) | [20, 30, 40, 50, 60, 70, 80] |\n| preorder(root) | [50, 30, 20, 40, 70, 60, 80] |\n| postorder(root) | [20, 40, 30, 60, 80, 70, 50] |\n| maxValue(root) | 80 |\n| badge(maxValue(root)) | 260 |\n\nOne recursive pattern solves insertion, traversal and search, and composition connects the last result to a new function.",
        "codeBlock": "class Node:\n    def __init__(self, data):\n        self.data = data\n        self.left = None\n        self.right = None\n\ndef insert(node, data):\n    if node is None:\n        return Node(data)\n    if data <= node.data:\n        node.left = insert(node.left, data)\n    else:\n        node.right = insert(node.right, data)\n    return node\n\ndef inorder(node):\n    if node is None:\n        return []\n    return inorder(node.left) + [node.data] + inorder(node.right)\n\ndef preorder(node):\n    if node is None:\n        return []\n    return [node.data] + preorder(node.left) + preorder(node.right)\n\ndef postorder(node):\n    if node is None:\n        return []\n    return postorder(node.left) + postorder(node.right) + [node.data]\n\ndef maxValue(node):\n    if node.right is None:\n        return node.data\n    return maxValue(node.right)\n\ndef composite_function(f, g):\n    return lambda x: f(g(x))\n\ndef double(x):\n    return x * 2\n\ndef shift(x):\n    return x + 100\n\nroot = None\nfor roll in [50, 30, 70, 20, 40, 60, 80]:\n    root = insert(root, roll)\nprint(inorder(root))\nprint(preorder(root))\nprint(postorder(root))\nprint(maxValue(root))\nbadge = composite_function(shift, double)\nprint(badge(maxValue(root)))",
        "language": "python"
      },
      {
        "question": "Meera must justify the recursive design to the team lead. Discuss the advantages and disadvantages of recursion for this registry, and explain what safeguards the functions need.",
        "answer": "Meera's design relies on recursion in `insert`, in the three traversals and in `maxValue`. Recursion can be a very efficient and mathematically elegant technique when it is implemented correctly, but the developer must be careful, because it is easy to write a function that never terminates or consumes excessive memory or computing power.\n\n### What recursion gives the institute\n1. **Smaller sub-problems.** Recursion breaks a complex function into smaller sub-problems. The traversal of the whole student tree becomes the traversal of a left subtree, the root and a right subtree, and each subtree is handled by the same function.\n2. **Simple code.** The recursive functions make the code appear simple and efficient. `maxValue` is only a base case (no right child) and one recursive call, and each traversal is a single return statement.\n3. **Fit with the data.** Every node can itself be a subtree, so a function that calls itself on `node.left` and `node.right` matches the structure of the tree directly.\n\n### What recursion costs\n1. **Memory and time.** Recursive calls consume a lot of memory and time, which makes them inefficient to use. With thousands of students every pending call waits for the one below it.\n2. **Debugging.** Debugging recursive functions is difficult, because a wrong result may come from any level of the calls.\n3. **Understanding.** The logic of recursion can be hard to comprehend at times, which matters for the staff who maintain the program.\n\n### Safeguards in this design\nEvery function has a base case. `insert` returns a new node when the node is empty, the traversals return an empty list for an empty node, and `maxValue` returns when there is no right child. A function without a base case, such as one that calls itself with n - 1 and never stops, would never terminate.\n\n### Recommendation\n| Aspect | Effect on the roll-number tree |\n|---|---|\n| Sub-problems | Left and right subtrees are solved by the same function |\n| Code size | Short functions for insert, traversals and maximum |\n| Memory and time | Cost grows with the number of pending calls |\n| Debugging | Harder than a plain loop |\n\nRecursion is a good fit for the roll-number tree because of the tree's recursive shape, provided every function has a base case and the cost on large inputs is watched.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
