import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which statement about the keys and values of a Python dictionary is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both keys and values may be repeated, and either may be a changeable type",
      "Keys may be of any type and repeated, but values cannot be repeated and must be immutable",
      "Both keys and values must be immutable and cannot be repeated",
      "Values may be of any type and repeated, but keys cannot be repeated and must be immutable"
    ],
    "answer": "Values may be of any type and repeated, but keys cannot be repeated and must be immutable",
    "explanation": "A dictionary stores key:value pairs: **values** can be any data type and can repeat, while **keys** cannot be duplicated and must be immutable."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "grid = [[\"Welcome\", \"To\"], [\"Python\"]]\nprint(grid[0][1], len(grid))",
    "language": "python",
    "options": [
      "Python 2",
      "To 2",
      "Welcome 2",
      "To 3"
    ],
    "answer": "To 2",
    "explanation": "The outer list has two items, and `grid[0][1]` is the second item of the first inner list, **'To'**."
  },
  {
    "question": "A list holds the marks 70, 85, 70 and 60. Why is this a valid list in Python?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A repeated value needs to be stored under a unique key",
      "Duplicate elements are removed automatically when the list is created",
      "Only the first copy of a repeated value is stored in an index",
      "Duplicate elements are allowed because each element has its own index position"
    ],
    "answer": "Duplicate elements are allowed because each element has its own index position",
    "explanation": "Each element in a list has its own separate spot, so **duplicates** are allowed."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = [1, 2]\nb = a + [3]\nc = b * 2\nprint(len(c), c[-1], c[3])",
    "language": "python",
    "options": [
      "6 1 1",
      "6 3 1",
      "3 3 1",
      "6 3 3"
    ],
    "answer": "6 3 1",
    "explanation": "`a + [3]` gives [1, 2, 3]; `* 2` repeats it to six items, so the last item is 3 and index 3 holds 1."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "nums = [3, 9, 15, 7]\nnums[2] = 0\nword = \"list\"\ntry:\n    word[0] = \"L\"\nexcept TypeError:\n    word = \"L\" + word[1:]\nprint(nums, word)",
    "language": "python",
    "options": [
      "[3, 9, 0, 7] List",
      "[3, 9, 15, 0] List",
      "[0, 9, 15, 7] List",
      "[3, 9, 15, 7] List"
    ],
    "answer": "[3, 9, 0, 7] List",
    "explanation": "A list item can be changed in place, so `nums[2]` becomes 0. A string cannot be changed in place, so the item assignment raises a **TypeError** and a new string is built."
  },
  {
    "question": "Which statement completes the code so that printing combined shows the list ['j', 'o', 'e', 'y', 'H', 'o', 'w']?",
    "codeBlock": "friends = [\"j\", \"o\", \"e\", \"y\"]\nquote = \"How\"\n# ____",
    "language": "python",
    "options": [
      "combined = friends + quote",
      "combined = list(friends + quote)",
      "combined = friends + list(quote)",
      "combined = friends.append(quote)"
    ],
    "answer": "combined = friends + list(quote)",
    "explanation": "A list cannot be concatenated with a string, so the string is first converted with **list()**."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "marks = [40, 55, 70]\nprint(55 in marks, 60 not in marks, [40] in marks)",
    "language": "python",
    "options": [
      "True True False",
      "True False False",
      "True True True",
      "False True False"
    ],
    "answer": "True True False",
    "explanation": "`in` checks whether an item is a member of the list. The list [40] is not an item of `marks`, so the last test is False."
  },
  {
    "question": "A student says a list can store only characters, like a string. Which statement corrects this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A list can store characters or numbers but a single list cannot mix them",
      "A list can be a sequence of arbitrary things, so numbers and strings can be mixed",
      "A list stores only values of one type, chosen when it is created",
      "A list is a sequence of characters unless it is nested in another list"
    ],
    "answer": "A list can be a sequence of arbitrary things, so numbers and strings can be mixed",
    "explanation": "Lists are more general than strings: a string is always a sequence of characters, while a **list** can hold anything."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "months = [\"Jan\", \"Feb\", \"Mar\", \"Apr\"]\nn = 3\nprint(months[n - 1], months[-1])",
    "language": "python",
    "options": [
      "Mar Apr",
      "Apr Mar",
      "Feb Apr",
      "Mar Mar"
    ],
    "answer": "Mar Apr",
    "explanation": "Lists are indexed from 0, so the nth item sits at **n-1**: index 2 is 'Mar'. Index -1 is the last item."
  },
  {
    "question": "A program prints month abbreviations using a lookup list of strings. The program is to be changed so that it prints the complete month names. What change is needed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rewrite the program with a separate decision for each month",
      "Convert each abbreviation using the list() function",
      "Change the index from n-1 to n+1 for every month",
      "Define a fresh lookup list holding the full names"
    ],
    "answer": "Define a fresh lookup list holding the full names",
    "explanation": "The lookup-table solution is adaptable: only a new **lookup list** is required."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "nums = [4, 7, 1]\ntotal = 0\nfor i in range(len(nums)):\n    total += i * nums[i]\nprint(total)",
    "language": "python",
    "options": [
      "12",
      "21",
      "9",
      "18"
    ],
    "answer": "9",
    "explanation": "`range(len(nums))` gives the indexes 0, 1, 2, so the total is 0*4 + 1*7 + 2*1 = **9**."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print([y * y for y in range(1, 8) if y % 2 == 1])",
    "language": "python",
    "options": [
      "[1, 3, 5, 7]",
      "[1, 4, 9, 16, 25, 36, 49]",
      "[4, 16, 36]",
      "[1, 9, 25, 49]"
    ],
    "answer": "[1, 9, 25, 49]",
    "explanation": "The condition filters out unwanted items (even numbers); the expression squares each remaining item."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "print([s + d for s in \"ab\" for d in \"12\"])",
    "language": "python",
    "options": [
      "['a1', 'b2']",
      "['a1', 'a2', 'b1', 'b2']",
      "['a', 'b', '1', '2']",
      "['a1', 'b1', 'a2', 'b2']"
    ],
    "answer": "['a1', 'a2', 'b1', 'b2']",
    "explanation": "A comprehension with two `for` parts works like **nested loops**: the first loop is the outer one."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "letters = [\"a\", \"b\", \"c\", \"d\", \"e\", \"f\"]\nprint(letters[1:5:2], letters[-3:-1])",
    "language": "python",
    "options": [
      "['b', 'd'] ['d', 'e', 'f']",
      "['b', 'd', 'f'] ['d', 'e']",
      "['b', 'd'] ['d', 'e']",
      "['b', 'c', 'd'] ['d', 'e', 'f']"
    ],
    "answer": "['b', 'd'] ['d', 'e']",
    "explanation": "A slice includes the start index but excludes the stop index, and the step skips items: [1:5:2] takes indexes 1 and 3; [-3:-1] takes indexes 3 and 4."
  },
  {
    "question": "Which statement completes the code so that printing part shows [30, 40, 50]?",
    "codeBlock": "nums = [10, 20, 30, 40, 50, 60, 70]\n# ____",
    "language": "python",
    "options": [
      "part = nums[3:5]",
      "part = nums[2:4]",
      "part = nums[2:5]",
      "part = nums[2:6]"
    ],
    "answer": "part = nums[2:5]",
    "explanation": "The stop index is excluded, so taking indexes 2, 3 and 4 needs the slice **2:5**."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "nums = [1, 2, 3, 4, 5, 6]\nprint(nums[::2], nums[1::2])",
    "language": "python",
    "options": [
      "[1, 3, 5] [2, 4, 6]",
      "[1, 2, 3] [4, 5, 6]",
      "[1, 3, 5] [1, 3, 5]",
      "[2, 4, 6] [1, 3, 5]"
    ],
    "answer": "[1, 3, 5] [2, 4, 6]",
    "explanation": "The increment is 1 by default; after the second colon it can be set to 2. With no start, slicing begins at index 0, and a start of 1 begins at the second item."
  },
  {
    "question": "Which line at the gap makes the loop build the same list as the comprehension in the comment, which is printed afterwards?",
    "codeBlock": "# same list as: [n for n in range(7) if n % 2 == 0]\nevens = []\nfor n in range(7):\n    # ____",
    "language": "python",
    "options": [
      "if n // 2 == 0: evens.append(n)",
      "if n % 2 == 0: evens.append(n)",
      "while n % 2 == 0: evens.append(n)",
      "if n % 2 == 1: evens.append(n)"
    ],
    "answer": "if n % 2 == 0: evens.append(n)",
    "explanation": "The comprehension's condition becomes an `if` inside the loop; any list comprehension can be rebuilt with **for ... in loops**."
  },
  {
    "question": "A program must print each of three fixed strings once, and the strings are not used anywhere else. Which approach does Python allow for the loop?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Write the list directly in the for statement",
      "First store the strings in a variable, since a for loop needs one",
      "Convert the strings with list() before looping",
      "Use range() on the strings to get their positions"
    ],
    "answer": "Write the list directly in the for statement",
    "explanation": "A list can be defined **directly in the for loop** instead of using a list variable."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "items = [1, 2, 3]\nitems.insert(1, 9)\nitems.append(7)\nprint(items)",
    "language": "python",
    "options": [
      "[1, 2, 9, 3, 7]",
      "[1, 9, 2, 3]",
      "[1, 9, 2, 3, 7]",
      "[9, 1, 2, 3, 7]"
    ],
    "answer": "[1, 9, 2, 3, 7]",
    "explanation": "`insert(1, 9)` places 9 at index 1 and shifts the rest right; `append(7)` adds at the end."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = [1, 2]\na.extend([3, 4])\nb = [1, 2]\nb.append([3, 4])\nprint(len(a), len(b))",
    "language": "python",
    "options": [
      "4 3",
      "4 4",
      "2 3",
      "6 3"
    ],
    "answer": "4 3",
    "explanation": "`extend` adds the **contents** of another list item by item, while `append` adds its argument as one item."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "votes = [\"a\", \"b\", \"a\", \"c\", \"a\"]\nprint(votes.index(\"a\"), votes.index(\"c\"))",
    "language": "python",
    "options": [
      "4 3",
      "2 3",
      "0 3",
      "0 4"
    ],
    "answer": "0 3",
    "explanation": "`index()` returns the index of the **first occurrence**, so \"a\" is at 0 and \"c\" is at 3."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "votes = [\"a\", \"b\", \"a\", \"c\", \"a\"]\nprint(votes.index(\"a\"), votes.index(\"a\", 1))",
    "language": "python",
    "options": [
      "2 2",
      "0 2",
      "1 2",
      "0 0"
    ],
    "answer": "0 2",
    "explanation": "`index()` returns the first occurrence. With a start index of 1 the search skips index 0 and finds the next 'a' at index 2."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "names = [\"pear\", \"fig\", \"apple\"]\nnames.sort()\nnums = [2.3, 4.445, 3, 5.33]\nnums.sort(reverse=True)\nprint(names, nums)",
    "language": "python",
    "options": [
      "['apple', 'fig', 'pear'] [2.3, 3, 4.445, 5.33]",
      "['pear', 'fig', 'apple'] [5.33, 4.445, 3, 2.3]",
      "['pear', 'fig', 'apple'] [2.3, 3, 4.445, 5.33]",
      "['apple', 'fig', 'pear'] [5.33, 4.445, 3, 2.3]"
    ],
    "answer": "['apple', 'fig', 'pear'] [5.33, 4.445, 3, 2.3]",
    "explanation": "`sort()` orders ascending by default; with `reverse=True` the order is descending."
  },
  {
    "question": "A program keeps adding and removing items from a list while it runs. Why does the programmer not have to track the list's size?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The size must be given in a separate declaration before use",
      "The list size changes dynamically as things are added or removed",
      "The list stores its items in a fixed block that is reused",
      "The size is fixed when the list is created and can not be exceeded"
    ],
    "answer": "The list size changes dynamically as things are added or removed",
    "explanation": "Lists resize themselves, so no size bookkeeping is needed."
  },
  {
    "question": "What does the map() function return when it is applied to a function and an iterable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A new iterable holding the result of the function for each item",
      "The original iterable, changed in place",
      "A single value combining all the items",
      "A new iterable holding only the items that pass a test"
    ],
    "answer": "A new iterable holding the result of the function for each item",
    "explanation": "**map** applies the function to every item and gathers the return values into a new iterable. Selecting items is the job of filter() and combining them is the job of reduce()."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = [1, 2, 3]\nb = [4, 5, 6]\nprint(list(map(lambda x, y: x * y, a, b)))",
    "language": "python",
    "options": [
      "[1, 2, 3, 4, 5, 6]",
      "[5, 7, 9]",
      "[4, 5, 6]",
      "[4, 10, 18]"
    ],
    "answer": "[4, 10, 18]",
    "explanation": "map() with two iterables passes one item from each to the two-parameter lambda, so the results are 1*4, 2*5 and 3*6."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "drinks = ['tea', 'coffee', 'milk', 'juice', 'ice']\nprint(list(filter(lambda d: len(d) > 3, drinks)))",
    "language": "python",
    "options": [
      "['coffee', 'juice']",
      "['coffee', 'milk', 'juice']",
      "['tea', 'coffee', 'milk', 'juice', 'ice']",
      "[6, 4, 5]"
    ],
    "answer": "['coffee', 'milk', 'juice']",
    "explanation": "filter() keeps only the items for which the test returns True, here the words longer than three characters, and keeps their original order."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "from functools import reduce\n\nnums = [1, 2, 3]\nprint(reduce(lambda total, n: total + n * n, nums, 10))",
    "language": "python",
    "options": [
      "14",
      "10",
      "34",
      "24"
    ],
    "answer": "24",
    "explanation": "The initializer 10 is the starting value of the running total, so the result is 10 + 1 + 4 + 9 = 24. Without it the total would start from the first item."
  },
  {
    "question": "What happens when this program runs?",
    "codeBlock": "data = [1, 2, 3, 4, 5]\nprint(reduce(lambda a, b: a + b, data))",
    "language": "python",
    "options": [
      "It prints 15 because reduce is a built-in function",
      "TypeError, because reduce needs an initializer",
      "NameError, because reduce is not available without an import",
      "SyntaxError, because reduce cannot take a lambda"
    ],
    "answer": "NameError, because reduce is not available without an import",
    "explanation": "In Python 3, **reduce()** is not a built-in and must be imported from functools, so the name is undefined."
  },
  {
    "question": "A programmer passes a one-time test such as `lambda i: i % 2 == 0` to filter() instead of defining a named function. What is the reason the module gives for preferring the lambda?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A lambda runs faster because it is compiled ahead of time",
      "A lambda can return values other than True or False",
      "A named function cannot be passed as the first argument of filter()",
      "A named function adds a name to the module's namespace that others might reuse"
    ],
    "answer": "A named function adds a name to the module's namespace that others might reuse",
    "explanation": "A named function such as is_even() can **pollute the namespace**, although it makes the intent clearer. A lambda keeps the test local to the call."
  },
  {
    "question": "Which statement completes the code so that reduce(combine, words, 0) gives the total length of all the words?",
    "codeBlock": "from functools import reduce\n\nwords = ['map', 'filter', 'reduce']\n# ____",
    "language": "python",
    "options": [
      "combine = lambda w: len(w)",
      "combine = lambda total, w: total + len(w)",
      "combine = lambda total, w: len(w)",
      "combine = lambda total, w: total + w"
    ],
    "answer": "combine = lambda total, w: total + len(w)",
    "explanation": "reduce() calls the function with the previous result and the next item, so it needs two parameters and must add each length to the running total."
  },
  {
    "question": "A shop holds a list of bill amounts and wants one number: the grand total. Which higher-order function is designed for this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "reduce()",
      "filter()",
      "sorted()",
      "map()"
    ],
    "answer": "reduce()",
    "explanation": "**reduce()** combines the results of applying a function to each element into a single result. map() returns one result per item and filter() returns a subset."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "lst = [10, 20, 30, 40]\nx = lst.pop()\ny = lst.pop(0)\nprint(x, y, lst)",
    "language": "python",
    "options": [
      "10 40 [20, 30]",
      "40 10 [10, 20, 30]",
      "30 20 [10, 40]",
      "40 10 [20, 30]"
    ],
    "answer": "40 10 [20, 30]",
    "explanation": "pop() with no argument removes and returns the last element (40). pop(0) then removes the element at index 0 (10), leaving [20, 30]."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "lst = [3, 1, 3, 2, 3]\nlst.remove(3)\nprint(lst)",
    "language": "python",
    "options": [
      "[3, 1, 2, 3]",
      "[1, 3, 2, 3]",
      "[1, 2, 3]",
      "[1, 2]"
    ],
    "answer": "[1, 3, 2, 3]",
    "explanation": "remove() deletes only the **first occurrence** of the value, so just the leading 3 is removed."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "lst = [4, 5, 6]\nlst.remove(9)\nprint(lst)",
    "language": "python",
    "options": [
      "The first element is removed in its place",
      "The list is printed unchanged afterwards",
      "An error is reported, because 9 is not in the list",
      "The last element is removed in its place"
    ],
    "answer": "An error is reported, because 9 is not in the list",
    "explanation": "`remove()` deletes the first occurrence of a **value**; if the value is not in the list, an error is reported."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "nums = list(range(10))\ndel nums[2:5]\nprint(nums)",
    "language": "python",
    "options": [
      "[0, 1, 6, 7, 8, 9]",
      "[0, 1, 5, 6, 7, 8, 9]",
      "[5, 6, 7, 8, 9]",
      "[0, 1, 2, 3, 4, 8, 9]"
    ],
    "answer": "[0, 1, 5, 6, 7, 8, 9]",
    "explanation": "del with the slice [2:5] removes the items at indexes 2, 3 and 4. The end index is excluded, so 5 stays."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = [1, 2, 3]\nb = a\ndel a\nprint(b)",
    "language": "python",
    "options": [
      "None",
      "[1, 2, 3]",
      "[]",
      "NameError"
    ],
    "answer": "[1, 2, 3]",
    "explanation": "del on a name only removes that **object reference**. The list stays alive while another name, b, still refers to it."
  },
  {
    "question": "A list holds names and the programmer knows the name 'Alok' must go, but not at which index it sits. Which method fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "del lst['Alok']",
      "pop('Alok')",
      "remove('Alok')",
      "pop() with no argument"
    ],
    "answer": "remove('Alok')",
    "explanation": "**remove()** is used when the value is known in advance, independent of its index. pop() and del need an index."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "s = 'hello'\ns[0] = 'J'\nprint(s)",
    "language": "python",
    "options": [
      "It prints hello because the assignment is ignored",
      "It prints Jello after replacing the first letter",
      "TypeError, because strings are immutable",
      "IndexError, because index 0 does not exist"
    ],
    "answer": "TypeError, because strings are immutable",
    "explanation": "Strings are **immutable**, so item assignment is not allowed. A list would accept the same change."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "word = 'PYTHONISCOOL'\nprint(word[2:7], word[-6:])",
    "language": "python",
    "options": [
      "THON ISCOOL",
      "HONIS COOL",
      "THONI ISCOOL",
      "THONIS ISCOO"
    ],
    "answer": "THONI ISCOOL",
    "explanation": "The slice [2:7] includes index 2 and excludes index 7, giving THONI. [-6:] starts six places from the end and runs to the end."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "s = 'hello'\nprint(s[-3], s[-1], s[-5])",
    "language": "python",
    "options": [
      "o l h",
      "l o h",
      "e l h",
      "l l o"
    ],
    "answer": "l o h",
    "explanation": "Negative indexes count from the end of the string: -3 is the third last character and -1 the last. -5 is the first character of a five-letter string."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "w = 'HELLO'\nempty = w[3:1]\nprint(empty == '', len(empty), w[1:])",
    "language": "python",
    "options": [
      "True 0 HELLO",
      "False 0 ELLO",
      "True 2 ELLO",
      "True 0 ELLO"
    ],
    "answer": "True 0 ELLO",
    "explanation": "A slice whose start index is after its end index gives an **empty string**, so its length is 0 and comparing it with '' is True. w[1:] runs from index 1 to the end."
  },
  {
    "question": "What does this code, based on the Pig Latin rule, print?",
    "codeBlock": "VOWELS = 'AEIOU'\nmystr = 'STRING'\nindex = 0\nwhile index < len(mystr) and mystr[index] not in VOWELS:\n    index = index + 1\nprint(mystr[index:] + mystr[:index] + 'AY')",
    "language": "python",
    "options": [
      "INGSTRAY",
      "STRINGWAY",
      "STRINGAY",
      "INGSTAY"
    ],
    "answer": "INGSTRAY",
    "explanation": "The first vowel I is at index 3. The slices mystr[3:] and mystr[:3] use the same index to reorganise the word, and AY is added."
  },
  {
    "question": "In the Pig Latin loop, the test `index < len(mystr)` is written before `not mystr[index] in VOWELS`. Why does the order matter?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Python rejects the loop if the length test is written second",
      "If the first part is False, the second part is not evaluated, so no index error occurs",
      "The second part must be evaluated first so that index is updated",
      "Both parts are always evaluated, so the order only affects speed"
    ],
    "answer": "If the first part is False, the second part is not evaluated, so no index error occurs",
    "explanation": "Boolean **short-circuiting** with and skips the second part when the first is False, so the string is never indexed outside its bounds."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "w = 'computer'\nprint('put' in w, 'mop' in w)",
    "language": "python",
    "options": [
      "False False",
      "False True",
      "True False",
      "True True"
    ],
    "answer": "True False",
    "explanation": "The in operator tests for a character or a substring. 'put' appears inside 'computer', but 'mop' does not appear as a run of letters."
  },
  {
    "question": "Which statement placed at the gap makes the loop compare the characters from both ends of the word correctly? The result is printed after the loop.",
    "codeBlock": "word = 'RADAR'\nback = -1\nis_pal = True\nfor i in range(len(word) // 2):\n    if word[i] != word[back]:\n        is_pal = False\n        break\n    # ____",
    "language": "python",
    "options": [
      "back = back - 1",
      "back = len(word) - i",
      "back = i",
      "back = back + 1"
    ],
    "answer": "back = back - 1",
    "explanation": "The front index i counts up from 0 and back must count down from -1 (-1, -2, ...), so back is decreased by 1 on each pass."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = [1, 2, 3]\nb = [1, 2, 3]\nprint(a == b, a is b)",
    "language": "python",
    "options": [
      "False False",
      "False True",
      "True False",
      "True True"
    ],
    "answer": "True False",
    "explanation": "The two lists have equal values, so `==` is True, but they are two separate objects, so `is` is False."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = [1, 2, 3]\nb = a\nb[0] = 42\nprint(a)",
    "language": "python",
    "options": [
      "[1, 42, 3]",
      "[42, 2, 3]",
      "[42, 2, 3, 1]",
      "[1, 2, 3]"
    ],
    "answer": "[42, 2, 3]",
    "explanation": "`b = a` makes both names refer to one list (aliasing), so changing `b[0]` also changes what `a` shows."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "t1 = [1, 2]\nt2 = t1.append(3)\nt3 = t1 + [4]\nprint(t2, t1, t3)",
    "language": "python",
    "options": [
      "None [1, 2, 3] [1, 2, 4]",
      "None [1, 2, 3] [1, 2, 3, 4]",
      "[1, 2, 3] [1, 2, 3] [1, 2, 3, 4]",
      "None [1, 2] [1, 2, 3, 4]"
    ],
    "answer": "None [1, 2, 3] [1, 2, 3, 4]",
    "explanation": "`append` changes the list in place and returns **None**; the `+` operator builds a new list from the already extended `t1`."
  },
  {
    "question": "A function is meant to remove the first item of the caller's list. What does this code print?",
    "codeBlock": "def bad_delete_head(t):\n    t = t[1:]\n\nnums = [5, 6, 7]\nbad_delete_head(nums)\nprint(nums)",
    "language": "python",
    "options": [
      "[7]",
      "[6, 7]",
      "[5, 6]",
      "[5, 6, 7]"
    ],
    "answer": "[5, 6, 7]",
    "explanation": "The slice creates a new list and `t = ...` only rebinds the local name, so the caller's list is **unchanged**."
  },
  {
    "question": "Which statement completes tail so that it returns every element except the first and leaves the caller's list unmodified? It is called as rest = tail(letters) with letters = ['a', 'b', 'c'].",
    "codeBlock": "def tail(t):\n    # ____",
    "language": "python",
    "options": [
      "t = t[1:]",
      "del t[0]",
      "return t[1:]",
      "return t.pop(0)"
    ],
    "answer": "return t[1:]",
    "explanation": "A slice builds and returns a **new list**, so the original is not modified. `pop(0)` and `del` change the caller's list."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "c = d = []\ne = []\nf = []\nc.append(1)\nprint(d, f)",
    "language": "python",
    "options": [
      "[] []",
      "[1] []",
      "[] [1]",
      "[1] [1]"
    ],
    "answer": "[1] []",
    "explanation": "`c = d = []` gives both names the same list, while `e = []; f = []` create two different lists, so only `d` sees the append."
  },
  {
    "question": "A program stores a student's name, age and course and always retrieves each item by its label. Why is a dictionary a better fit than a list here?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Items are kept sorted in a fixed left-to-right order",
      "Items can be sliced by position to get a range of values",
      "Items are retrieved by key rather than by positional offset",
      "Items must all have the same type to be stored"
    ],
    "answer": "Items are retrieved by key rather than by positional offset",
    "explanation": "A **dictionary** is for data where item names matter more than item positions; lookup is by key."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "D = {'spam': 2, 'ham': 1, 'eggs': 3}\nprint(D + {'ice': 4})",
    "language": "python",
    "options": [
      "TypeError, since dictionaries have no concatenation",
      "It prints only the keys of both dictionaries",
      "It prints a merged dictionary of all four keys",
      "It prints the first dictionary unchanged"
    ],
    "answer": "TypeError, since dictionaries have no concatenation",
    "explanation": "Dictionaries have no positional order, so concatenation and slicing are not supported; values are reached only by key."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "d = {'a': 1}\nprint(d.get('b'), d.get('b', 0), d.get('a', 0))",
    "language": "python",
    "options": [
      "KeyError",
      "None 0 1",
      "None None 1",
      "0 0 1"
    ],
    "answer": "None 0 1",
    "explanation": "`get` returns None or the supplied default for a missing key instead of raising an error, and the stored value for an existing key."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "d1 = {'a': 1, 'b': 2}\nd2 = {'b': 20, 'c': 3}\nd1.update(d2)\nprint(sorted(d1.items()))",
    "language": "python",
    "options": [
      "[('a', 1), ('b', 2), ('b', 20), ('c', 3)]",
      "[('a', 1), ('b', 20), ('c', 3)]",
      "[('a', 1), ('c', 3)]",
      "[('a', 1), ('b', 2), ('c', 3)]"
    ],
    "answer": "[('a', 1), ('b', 20), ('c', 3)]",
    "explanation": "`update` merges two dictionaries and overwrites the value of any key present in both, so 'b' becomes 20."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "d = {'x': 5, 'y': 6}\nv = d.pop('x')\nprint(v, len(d))",
    "language": "python",
    "options": [
      "5 1",
      "1 5",
      "5 2",
      "x 1"
    ],
    "answer": "5 1",
    "explanation": "`pop(key)` removes the key and returns the value it held, so v is 5 and one entry remains."
  },
  {
    "question": "Assigning to a key that is not yet in a dictionary creates a new entry, but assigning to an index beyond the end of a list does not. Why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dictionary keys must be integers, so any new key fits the table",
      "Dictionaries are sequences, so they extend automatically like lists",
      "A list offset past the end is out of bounds, so lists grow with append",
      "Lists are immutable, so no new element can ever be added to them"
    ],
    "answer": "A list offset past the end is out of bounds, so lists grow with append",
    "explanation": "Dictionary assignment to a new key adds an entry; a list can only be assigned at existing offsets."
  },
  {
    "question": "Which statement completes the loop so that it counts how many times each character occurs? The sorted items are printed afterwards.",
    "codeBlock": "word = 'banana'\nd = dict()\nfor c in word:\n    if c not in d:\n        d[c] = 1\n    else:\n        # ____",
    "language": "python",
    "options": [
      "d[c] = d[c] + 1",
      "d[c] = 1",
      "d[c] = c + 1",
      "d = d + 1"
    ],
    "answer": "d[c] = d[c] + 1",
    "explanation": "A character already in the dictionary has its counter incremented; the first time it is seen it is stored with the value 1."
  },
  {
    "question": "In Python 3, what does `D.keys()` return, and why is it wrapped in `list(...)` to display all keys at once?",
    "codeBlock": "D = {'a': 1, 'b': 2}\nk = D.keys()\nprint(list(k))",
    "language": "python",
    "options": [
      "An iterable object, so list() generates all its values at once",
      "A string, so list() splits it into characters",
      "A real list, so list() only makes a copy of it",
      "A sorted tuple, so list() converts it to mutable form"
    ],
    "answer": "An iterable object, so list() generates all its values at once",
    "explanation": "In Python 3 `keys` returns an **iterable object** rather than an actual list; `list()` produces all values for printing."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "d = {'a': 1, 'b': 2}\nprint('a' in d, 1 in d)",
    "language": "python",
    "options": [
      "False True",
      "True True",
      "False False",
      "True False"
    ],
    "answer": "True False",
    "explanation": "The `in` operator tests whether a key is stored in the dictionary; 1 is a value, not a key."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "d = {'pi': 3, 'e': 2, 'root2': 1}\ntotal = 0\nfor k in d:\n    total += len(k)\nprint(total)",
    "language": "python",
    "options": [
      "6",
      "10",
      "3",
      "8"
    ],
    "answer": "8",
    "explanation": "Looping over a dictionary visits its keys, so the loop adds len('pi') + len('e') + len('root2') = 2 + 1 + 5."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "d = {'a': 2, 'b': 3, 'c': 5}\ntotal = 0\nfor v in d.values():\n    total += v\nprint(total)",
    "language": "python",
    "options": [
      "10",
      "15",
      "3",
      "2"
    ],
    "answer": "10",
    "explanation": "`d.values()` supplies the values to the loop, so the total is 2 + 3 + 5 without touching any key."
  },
  {
    "question": "Why is a reverse lookup (finding the key for a known value) harder than a normal lookup?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The in operator cannot be used with dictionaries at all",
      "Several keys can share one value and no direct syntax exists",
      "Values are kept in sorted order, so the keys are lost",
      "Dictionaries can only be indexed using integer positions"
    ],
    "answer": "Several keys can share one value and no direct syntax exists",
    "explanation": "A reverse lookup has two issues: possibly multiple matching keys, and the need to **search** since no simple syntax exists."
  },
  {
    "question": "What does this reverse-lookup function print for the three calls?",
    "codeBlock": "def reverse_lookup(d, v):\n    keys = []\n    for k in d:\n        if d[k] == v:\n            keys.append(k)\n    return sorted(keys)\n\nd = {'a': 1, 'b': 2, 'c': 1}\nprint(reverse_lookup(d, 1), reverse_lookup(d, 2), reverse_lookup(d, 9))",
    "language": "python",
    "options": [
      "['a', 'c'] ['b'] []",
      "['a'] ['b'] []",
      "['a', 'c'] ['b'] ['a', 'b', 'c']",
      "['a', 'c'] ['b'] None"
    ],
    "answer": "['a', 'c'] ['b'] []",
    "explanation": "The function returns a list of all keys mapping to the value, which may hold several keys, one key, or be empty."
  },
  {
    "question": "What happens when this code runs?",
    "codeBlock": "def reverse_lookup(d, v):\n    for k in d:\n        if d[k] == v:\n            return k\n    raise LookupError()\n\nprint(reverse_lookup({'a': 1}, 2))",
    "language": "python",
    "options": [
      "It raises LookupError because 2 is not a value",
      "It returns None because no key matches the value",
      "It prints an empty list because nothing matched",
      "It returns the key 'a' because the dictionary has one key"
    ],
    "answer": "It raises LookupError because 2 is not a value",
    "explanation": "When the loop ends without finding the value, the function reaches the **raise** statement, which throws a LookupError."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "people = {\n    'Joe': ['tree pollen', 'carrots', 'onions'],\n    'Mary': [],\n}\nprint(people['Joe'][1], len(people['Mary']))",
    "language": "python",
    "options": [
      "carrots 0",
      "carrots 1",
      "tree pollen 3",
      "onions 0"
    ],
    "answer": "carrots 0",
    "explanation": "`people['Joe']` is a list, so index 1 gives its second item; Mary's allergy list is empty, so its length is 0."
  },
  {
    "question": "What is the time complexity of the memoized Fibonacci function, compared with the plain recursive version, which is O(2^n)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "O(log n)",
      "O(2^n), the same as the plain version",
      "O(n^2)",
      "O(n)"
    ],
    "answer": "O(n)",
    "explanation": "Each value of n is computed once and then looked up, so the memoized function is **O(n)** and can compute fib(100) almost instantly."
  },
  {
    "question": "In the memoized Fibonacci function, the memo dictionary is kept in the enclosing scope instead of being created inside fib. Why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The memo must be deleted when each call of fib ends",
      "The memo must last from one fib call to the next",
      "Dictionaries cannot be created inside a function body",
      "A local memo would make fib run in exponential time for a single call"
    ],
    "answer": "The memo must last from one fib call to the next",
    "explanation": "A local memo would be recreated empty on every call and would remember nothing. Keeping it in the **enclosing scope** lets stored results survive between calls."
  },
  {
    "question": "What does this memoized Fibonacci code print?",
    "codeBlock": "memo = {}\ncalls = 0\n\ndef fib(n):\n    global calls\n    calls += 1\n    if n < 2:\n        return n\n    if n in memo:\n        return memo[n]\n    memo[n] = fib(n - 1) + fib(n - 2)\n    return memo[n]\n\nprint(fib(10), calls)",
    "language": "python",
    "options": [
      "55 19",
      "55 10",
      "55 177",
      "89 19"
    ],
    "answer": "55 19",
    "explanation": "Each n from 2 to 10 is computed once, and every other call finds a stored value or a base case, so there are only 19 calls instead of 177 without the memo."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "x = 10\n\ndef f():\n    x = 20\n    return x\n\ndef g():\n    global x\n    x = 30\n\nprint(f(), x, end=\" \")\ng()\nprint(f(), x)",
    "language": "python",
    "options": [
      "20 10 20 30",
      "20 10 20 20",
      "20 20 20 30",
      "20 10 30 30"
    ],
    "answer": "20 10 20 30",
    "explanation": "Assigning x inside f makes it local, so the module-level x stays 10. Only g declares **global x**, so g changes the module-level x to 30."
  },
  {
    "question": "What happens when this program runs?",
    "codeBlock": "total = 0\n\ndef add(n):\n    total = total + n\n\nadd(5)\nprint(total)",
    "language": "python",
    "options": [
      "It prints 5, because add updates the global total",
      "It prints 0, because add changes only a copy of total",
      "It raises an error because total is treated as a local name inside add",
      "It prints 5, because total is found by the LEGB rule"
    ],
    "answer": "It raises an error because total is treated as a local name inside add",
    "explanation": "Assigning to total inside add makes it local unless it is declared with **global**. The right-hand side then reads a local name that has no value yet."
  },
  {
    "question": "In Python 3, a student multiplies 100000 by 100000 and gets a result too large for a fixed-range integer. Which type does Python 3 give it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "float",
      "int",
      "long",
      "decimal"
    ],
    "answer": "int",
    "explanation": "The separate **long** type has been deprecated in Python 3, and all integers, including very large ones, are now of type **int**."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a = ('x')\nb = ('x',)\nprint(type(a).__name__, type(b).__name__)",
    "language": "python",
    "options": [
      "str str",
      "str tuple",
      "tuple str",
      "tuple tuple"
    ],
    "answer": "str tuple",
    "explanation": "Parentheses alone do not make a tuple; the trailing comma does. So a is a string and b is a one-element **tuple**."
  },
  {
    "question": "What happens when this program runs?",
    "codeBlock": "t = ('a', 'b', 'c')\nt[0] = 'A'\nprint(t)",
    "language": "python",
    "options": [
      "It prints ('A', 'b', 'c') after replacing the first element",
      "It raises a SyntaxError because t[0] cannot be on the left of =",
      "It raises a TypeError because tuples do not support item assignment",
      "It prints ('a', 'b', 'c') and silently ignores the assignment"
    ],
    "answer": "It raises a TypeError because tuples do not support item assignment",
    "explanation": "Tuples are **immutable**, so their elements cannot be changed once created. The error appears at run time, not as a syntax error."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "t = ('a', 'b', 'c', 'd')\nt = ('A',) + t[1:]\nprint(t)",
    "language": "python",
    "options": [
      "('A', 'a', 'b', 'c', 'd')",
      "('A', 'c', 'd')",
      "('A', ('b', 'c', 'd'))",
      "('A', 'b', 'c', 'd')"
    ],
    "answer": "('A', 'b', 'c', 'd')",
    "explanation": "The tuple is not changed; a **new tuple** is built from ('A',) and the slice t[1:], and the name t is made to refer to it."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "a, b = 1, 2\na, b = b, a + b\nprint(a, b)",
    "language": "python",
    "options": [
      "1 3",
      "2 3",
      "3 3",
      "2 4"
    ],
    "answer": "2 3",
    "explanation": "In **tuple assignment** the whole right side (2, 1 + 2) is evaluated before any variable is assigned, so a becomes 2 and b becomes 3."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def split_time(minutes):\n    return minutes // 60, minutes % 60\n\nhours, mins = split_time(135)\nresult = split_time(135)\nprint(hours, mins, result)",
    "language": "python",
    "options": [
      "(2, 15) 2 15",
      "2 15 (2, 15)",
      "2 15 2",
      "2 15 [2, 15]"
    ],
    "answer": "2 15 (2, 15)",
    "explanation": "A function returns one value, but when that value is a **tuple** it acts like several. Tuple assignment unpacks it into hours and mins, while result keeps the whole tuple."
  },
  {
    "question": "What happens when this program runs?",
    "codeBlock": "x, y = (4, 5, 6)\nprint(x, y)",
    "language": "python",
    "options": [
      "It raises a SyntaxError because a tuple cannot be on the right side",
      "It prints 4 5 and ignores the last value",
      "It raises a ValueError because the numbers of variables and values differ",
      "It prints 4 5 6 because y takes the remaining values"
    ],
    "answer": "It raises a ValueError because the numbers of variables and values differ",
    "explanation": "In tuple assignment the number of variables on the left must **equal** the number of values on the right, otherwise Python cannot unpack them."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "def info(*args):\n    return type(args).__name__, len(args)\n\nprint(info(1, 2.0, '3'))\nprint(info())",
    "language": "python",
    "options": [
      "('tuple', 3)\n('tuple', 0)",
      "('list', 3)\n('list', 0)",
      "('tuple', 3)\n('NoneType', 0)",
      "('tuple', 1)\n('tuple', 1)"
    ],
    "answer": "('tuple', 3)\n('tuple', 0)",
    "explanation": "A parameter that begins with * gathers the extra arguments into a **tuple**; the tuple is empty when no extra arguments are given."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "t = (17, 5)\nprint(divmod(*t))",
    "language": "python",
    "options": [
      "(2, 3)",
      "(17, 5)",
      "((17, 5),)",
      "(3, 2)"
    ],
    "answer": "(3, 2)",
    "explanation": "The * operator **scatters** the tuple into two separate arguments, so divmod(17, 5) is called and returns (3, 2). Without the *, divmod would receive one argument."
  },
  {
    "question": "Which statement about variable length arguments is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A function with *args must be called with at least one argument",
      "The values gathered by *args form a list that the function may change",
      "The name args is only a convention; the * before the name gathers the values",
      "The name args is required, otherwise Python does not gather the values"
    ],
    "answer": "The name args is only a convention; the * before the name gathers the values",
    "explanation": "Only the **asterisk** is required, so *numbers or *names works equally well. The gathered values form a tuple and zero arguments are allowed."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "cars = [\"audi\", \"bmw\"]\nt = (\"volvo\", cars)\nt[1].append(\"kia\")\nprint(t, cars)",
    "language": "python",
    "options": [
      "('volvo', ['audi', 'bmw', 'kia']) ['audi', 'bmw']",
      "('volvo', ['audi', 'bmw', 'kia']) ['audi', 'bmw', 'kia']",
      "('volvo', ['audi', 'bmw']) ['audi', 'bmw']",
      "('volvo', ['audi', 'bmw']) ['audi', 'bmw', 'kia']"
    ],
    "answer": "('volvo', ['audi', 'bmw', 'kia']) ['audi', 'bmw', 'kia']",
    "explanation": "The tuple holds a reference to the list, and the list is mutable. Tuples **cannot know** whether their items are mutable, so the change is visible through both names."
  },
  {
    "question": "What does this DSU code print?",
    "codeBlock": "def sort_by_length(words):\n    t = []\n    for word in words:\n        t.append((len(word), word))\n    t.sort(reverse=True)\n    res = []\n    for length, word in t:\n        res.append(word)\n    return res\n\nprint(sort_by_length(['pear', 'fig', 'apple', 'kiwi']))",
    "language": "python",
    "options": [
      "['apple', 'kiwi', 'pear', 'fig']",
      "['apple', 'pear', 'kiwi', 'fig']",
      "['apple', 'pear', 'fig', 'kiwi']",
      "['fig', 'pear', 'kiwi', 'apple']"
    ],
    "answer": "['apple', 'pear', 'kiwi', 'fig']",
    "explanation": "Decorate builds (length, word) tuples, sort compares length first and breaks ties with the word, and reverse=True puts both in descending order, so pear comes before kiwi. Undecorate keeps only the words."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "t = (3, 1, 2)\nprint(sorted(t))",
    "language": "python",
    "options": [
      "(1, 2, 3)",
      "[1, 2, 3]",
      "None",
      "[3, 1, 2]"
    ],
    "answer": "[1, 2, 3]",
    "explanation": "`sorted` returns a **new list** with the same members in sorted order; a tuple has no sort method of its own."
  },
  {
    "question": "What is the output of this program?",
    "codeBlock": "List = [2.3, 4.445, 3, 5.33, 1.054, 2.5]\ndel List[0]\nprint(List)",
    "language": "python",
    "options": [
      "[4.445, 3, 5.33, 1.054, 2.5]",
      "[2.3, 3, 5.33, 1.054, 2.5]",
      "[2.3, 4.445, 3, 5.33, 1.054]",
      "[2.3, 5.33, 1.054, 2.5]"
    ],
    "answer": "[4.445, 3, 5.33, 1.054, 2.5]",
    "explanation": "**del** removes the item at index 0, which is 2.3, and the other items shift left."
  },
  {
    "question": "A shop records each customer's loyalty points under the customer's name, written with curly brackets as name: points pairs, and looks them up by name. Which Python type is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "String",
      "List",
      "Tuple",
      "Dictionary"
    ],
    "answer": "Dictionary",
    "explanation": "A **dictionary** is written in curly brackets with key: value pairs and is retrieved by key, not by position."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "t = (('x', 10), ('y', 20))\nd = dict(t)\nfor k, v in d.items():\n    print(k, v * 2)",
    "language": "python",
    "options": [
      "20 x\n40 y",
      "x 20\ny 40",
      "x 2\ny 2",
      "x 10\ny 20"
    ],
    "answer": "x 20\ny 40",
    "explanation": "`items()` gives each key:value pair as a tuple, so the loop's two variables receive the key and the value in turn."
  }
];
