import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Cleaning and Totalling a Stationery Shop's Daily Sales Log",
    "description": "Lakeview Stationery is a small shop that logs its daily sales amounts, in rupees, in a Python list called `records`. Before the owner's monthly report, the list must be cleaned. The first entry, 0, is a blank opening record that was added by the billing software. The last entry, 999, is a test value typed in by a new cashier and must be removed, but the owner also wants to see which value was removed. The list also contains a -5 entered by mistake for a refund and two further 0 entries for days when the shop was closed. These three values are not real sales and must not be counted.\n\nThe owner wants three results. First, a list of the valid sales only. Second, a list in which each valid sale has 18 percent tax added, as a whole number, using floor division (amount * 118 // 100). Third, the total of the taxed amounts. The intern who prepared the data wrote the starting code below and plans to use del, pop(), remove(), filter(), map() and reduce(). The shop's accountant also asks that the reduce step uses a starting value so that the total is correct even if the list of valid sales is empty.\n\nThe first task is to decide which deletion method suits each cleaning step and to predict what the list looks like after each step. The second task is to write the complete program that produces the three results.",
    "codeBlock": "records = [0, 120, -5, 340, 0, 75, 560, 0, 210, 999]\n# index 0: blank opening entry; -5: refund typed in by mistake;\n# 0: shop closed; 999: test entry left at the end by the cashier\n",
    "language": "python",
    "mcq": [
      {
        "question": "The intern removes the blank opening entry with del and the test entry with pop(). What does this code print?",
        "codeBlock": "records = [0, 120, -5, 340, 0, 75, 560, 0, 210, 999]\n# index 0: blank opening entry; -5: refund typed in by mistake;\n# 0: shop closed; 999: test entry left at the end by the cashier\ndel records[0]\nlast = records.pop()\nprint(last, records)",
        "language": "python",
        "options": [
          "210 [120, -5, 340, 0, 75, 560, 0, 999]",
          "0 [120, -5, 340, 0, 75, 560, 0, 210, 999]",
          "999 [120, -5, 340, 0, 75, 560, 0, 210]",
          "999 [0, 120, -5, 340, 0, 75, 560, 0, 210]"
        ],
        "answer": "999 [120, -5, 340, 0, 75, 560, 0, 210]",
        "explanation": "del removes the item at index 0 and pop() with no argument removes and returns the last item, so the owner can see that 999 was removed."
      },
      {
        "question": "A colleague suggests records.remove(0) to clear the zero entries. What does the list contain after this code runs?",
        "codeBlock": "records = [0, 120, -5, 340, 0, 75, 560, 0, 210, 999]\n# index 0: blank opening entry; -5: refund typed in by mistake;\n# 0: shop closed; 999: test entry left at the end by the cashier\nrecords.remove(0)\nprint(records)",
        "language": "python",
        "options": [
          "[0, 120, -5, 340, 75, 560, 0, 210, 999]",
          "[120, -5, 340, 0, 75, 560, 0, 210]",
          "[120, -5, 340, 0, 75, 560, 0, 210, 999]",
          "[120, -5, 340, 75, 560, 210, 999]"
        ],
        "answer": "[120, -5, 340, 0, 75, 560, 0, 210, 999]",
        "explanation": "remove() deletes only the **first occurrence** of the value, so the two closed-day zeros stay in the list. Filtering is needed to remove all of them."
      },
      {
        "question": "After the first and last entries are removed, which output shows the valid sales kept by filter()?",
        "codeBlock": "records = [0, 120, -5, 340, 0, 75, 560, 0, 210, 999]\n# index 0: blank opening entry; -5: refund typed in by mistake;\n# 0: shop closed; 999: test entry left at the end by the cashier\ndel records[0]\nrecords.pop()\nvalid = list(filter(lambda r: r > 0, records))\nprint(valid)",
        "language": "python",
        "options": [
          "[120, -5, 340, 0, 75, 560, 0, 210]",
          "[120, 340, 75, 560, 210, 999]",
          "[-5, 0, 0]",
          "[120, 340, 75, 560, 210]"
        ],
        "answer": "[120, 340, 75, 560, 210]",
        "explanation": "The test r > 0 returns True only for real sales, so -5 and both zeros are dropped. The remaining items keep their order."
      },
      {
        "question": "The owner asks for the last three entries of the original list to be copied and then deleted with one slice. What does this code print?",
        "codeBlock": "records = [0, 120, -5, 340, 0, 75, 560, 0, 210, 999]\n# index 0: blank opening entry; -5: refund typed in by mistake;\n# 0: shop closed; 999: test entry left at the end by the cashier\ntail = records[-3:]\ndel records[-3:]\nprint(tail, len(records))",
        "language": "python",
        "options": [
          "[0, 210, 999] 10",
          "[560, 0, 210] 7",
          "[0, 210, 999] 3",
          "[0, 210, 999] 7"
        ],
        "answer": "[0, 210, 999] 7",
        "explanation": "The slice [-3:] starts three places from the end and runs to the end. del with the same slice removes those three items, leaving 7 of the 10."
      },
      {
        "question": "The valid sales are [120, 340, 75, 560, 210]. The accountant wants the total of the taxed amounts using a starting value of 0. What does this code print?",
        "codeBlock": "from functools import reduce\n\nvalid = [120, 340, 75, 560, 210]\ntaxed = map(lambda r: r * 118 // 100, valid)\nprint(reduce(lambda running, r: running + r, taxed, 0))",
        "language": "python",
        "options": [
          "1375",
          "1537.0",
          "1536",
          "1537"
        ],
        "answer": "1537",
        "explanation": "map() gives 141, 401, 88, 660 and 247, and reduce() adds them to the initial 0. The initializer is the value the running total starts from."
      }
    ],
    "briefs": [
      {
        "question": "Write the complete program for the Lakeview Stationery log. It must delete the blank first entry, remove the last entry while keeping its value, filter the valid sales, add 18 percent tax with floor division, and total the taxed amounts. Explain your approach and walk through the code.",
        "answer": "The task has two phases: cleaning the list in place and then summarising it with higher-order functions. The program below does both on the sales log of Lakeview Stationery.\n\n```python\nfrom functools import reduce\n\nrecords = [0, 120, -5, 340, 0, 75, 560, 0, 210, 999]\n\ndel records[0]\ntest_entry = records.pop()\nvalid = list(filter(lambda r: r > 0, records))\nwith_tax = list(map(lambda r: r * 118 // 100, valid))\ntotal = reduce(lambda running, r: running + r, with_tax, 0)\n\nprint(\"removed test entry:\", test_entry)\nprint(\"valid:\", valid)\nprint(\"with tax:\", with_tax)\nprint(\"total:\", total)\n```\n\n### Cleaning with del and pop()\n- `del records[0]` removes the blank opening entry by its index. The list now begins with 120.\n- `test_entry = records.pop()` removes the last element, because pop() with no argument removes the last item, and it returns the removed value. Placing the call on the right side of an assignment saves 999 in `test_entry`, so the owner can see what was deleted.\n\n### Summarising with filter, map and reduce\n1. `filter(lambda r: r > 0, records)` tests each item and keeps those for which the test returns True. The -5 refund and both closed-day zeros are dropped, leaving [120, 340, 75, 560, 210] in the original order.\n2. `map(lambda r: r * 118 // 100, valid)` applies the tax function to every valid sale and returns a new iterable of results: 141, 401, 88, 660 and 247. Floor division keeps each amount a whole number.\n3. `reduce` is imported from `functools`, since it is not in Python 3 core. Its function receives the previous result (`running`) and the next value (`r`). The initializer 0 is the starting value of the total, so an empty list would give 0 instead of an error. The total is 141 + 401 + 88 + 660 + 247 = 1537.\n\n### Why list() is used\nfilter() and map() return iterables. Wrapping them in `list()` creates real lists that can be printed and reused by the next step.\n\n### Output\nThe program prints the removed entry 999, the valid list, the taxed list and the total 1537.\n\n### Order of the steps\nCleaning comes first so that the test entry and the blank entry never reach the pipeline. Filtering comes before mapping so that tax is only added to real sales, and reduce comes last because it produces the single final value.",
        "codeBlock": "from functools import reduce\n\nrecords = [0, 120, -5, 340, 0, 75, 560, 0, 210, 999]\n\ndel records[0]\ntest_entry = records.pop()\nvalid = list(filter(lambda r: r > 0, records))\nwith_tax = list(map(lambda r: r * 118 // 100, valid))\ntotal = reduce(lambda running, r: running + r, with_tax, 0)\n\nprint(\"removed test entry:\", test_entry)\nprint(\"valid:\", valid)\nprint(\"with tax:\", with_tax)\nprint(\"total:\", total)\n",
        "language": "python"
      },
      {
        "question": "Compare pop(), remove() and the del statement for deleting elements from a list. For each cleaning step in the Lakeview Stationery log, recommend the method that fits best and justify the choice.",
        "answer": "Python has three common ways to delete from a list: pop(), remove() and the del statement. They differ in how the item is identified and in what they give back, so the intern should choose one for each step of the cleaning.\n\n### pop()\npop() removes the element at a given index. If the argument is missing, it removes the last element. Its only outcome is the value that was removed, so it can be placed on the right side of an assignment to save the value in a variable. Using an index beyond the end of the list, or calling pop() on an empty list, is an error. For the test entry 999 at the end of the log, `records.pop()` is the best choice, because the owner wants to see the removed value.\n\n### remove()\nremove() takes the value to delete, not its index, and deletes the first occurrence of that value. If the value is not in the list, an error is reported. It suits the case where the value is known in advance, independent of its index. In the log, `records.remove(0)` would only delete the first zero, so the closed-day zeros would stay. It is not enough for removing every zero.\n\n### del\ndel works on an index or on a slice of a changeable collection such as a list. `del records[0]` removes the blank opening entry by position. A slice such as `del records[-3:]` removes several items together. When del is applied to a plain name, it only unbinds the name from the object. For a collection, only the object reference is removed, and the list and its items are scheduled for garbage collection only when no other reference refers to them.\n\n### Comparison\n| Method | Identifies item by | Returns removed value | Removes |\n|---|---|---|---|\n| pop() | index, default last | yes | one item |\n| remove() | value | no | first match only |\n| del | index or slice | no | one item or a range |\n\n### Choice for the log\nUse del for the known first position, pop() for the last item whose value must be kept, and filter() instead of remove() for the unknown number of zero and negative entries, because remove() deletes only one match per call.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Designing the Stock Records for a Campus Bookshop",
    "description": "Pageturn Books is a small campus bookshop run by two staff members. Until now, stock has been kept on paper. The owner wants a simple Python program that keeps the records and prints reports. After a meeting, the following needs were listed.\n\nFirst, every book has an ISBN, a title and a price. Once a book is entered, these three values must never be changed by accident, because many parts of the program read them. Second, the shop has about 400 books on shelves identified by an aisle number and a shelf number, such as aisle 2, shelf 5. The owner wants to look up how many copies are on a given aisle-and-shelf position directly, without searching through all of the positions. Third, the program needs a helper that receives a list of prices and gives back both the cheapest and the dearest price in one call, so the caller does not need two separate loops.\n\nFourth, every Monday a report is printed that lists books from the highest price to the lowest, and books with the same price must appear in reverse alphabetical order of title. Fifth, the shop offers bundle discounts calculated by a recursive function bundle_price(n) for n books. A bundle of the same size is requested many times during a busy day, and large bundles make the function slow, because the same smaller bundles are calculated again and again.\n\nA junior assistant has proposed storing every book as a list, using a list for the aisle-and-shelf position, and writing the bundle function without any stored results. You have been asked to review these choices and recommend a better design based on what Python offers for sequences, dictionaries and functions.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which type best protects each book's ISBN, title and price from accidental change?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A tuple",
          "A dictionary whose keys are the titles",
          "A list",
          "A string containing all three values"
        ],
        "answer": "A tuple",
        "explanation": "A **tuple** is immutable, so its values cannot be changed after creation. A list would allow any part of the program to modify the record."
      },
      {
        "question": "The owner wants a dictionary that gives the number of copies for each aisle-and-shelf position. How should the position be stored as the key?",
        "codeBlock": "",
        "language": "",
        "options": [
          "As a list such as [2, 5]",
          "As a list inside a list",
          "As two separate dictionaries, one per number",
          "As a tuple such as (2, 5)"
        ],
        "answer": "As a tuple such as (2, 5)",
        "explanation": "A dictionary key must be an immutable type, and a **tuple** is immutable while a list is not."
      },
      {
        "question": "Which design lets the helper give back the cheapest and the dearest price in one call, as in the min_max example?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Return a tuple of two values and unpack it with tuple assignment",
          "Return only the cheapest price and let the caller search again",
          "Use two global variables updated inside the helper",
          "Return a dictionary with the keys 'low' and 'high' only"
        ],
        "answer": "Return a tuple of two values and unpack it with tuple assignment",
        "explanation": "A function returns one value, but if it is a **tuple** the effect is of returning several, e.g. `low, high = min_max(prices)`."
      },
      {
        "question": "For the Monday report, the assistant builds a list of (price, title) tuples and calls sort(reverse=True). Why does this give the order the owner wants?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Tuples are compared by title first and ties are broken by price",
          "Tuples are compared by price first and ties are broken by title, both descending",
          "Sort converts every tuple to a string before comparing",
          "Sort ignores the second element, so equal prices keep their old order"
        ],
        "answer": "Tuples are compared by price first and ties are broken by title, both descending",
        "explanation": "Sort compares the first element and uses the second only when the first elements are equal; this is the **DSU** (decorate, sort, undecorate) pattern."
      },
      {
        "question": "What is the best way to stop bundle_price(n) from recalculating the same smaller bundles?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Declare n as a global variable so it is never recomputed",
          "Create a new empty dictionary inside the function on every call",
          "Convert the results into a tuple after each call returns",
          "Keep a dictionary of computed results outside the function and reuse it"
        ],
        "answer": "Keep a dictionary of computed results outside the function and reuse it",
        "explanation": "This is **memoization**: a value is computed only once and the memo lives in the enclosing scope so that it lasts from one call to the next."
      }
    ],
    "briefs": [
      {
        "question": "Review the assistant's proposal and recommend a data design for the bookshop. State which structure you would use for the book records, the shelf positions and the stock counts, and justify each choice.",
        "answer": "The assistant stored every book and every shelf position as a list. For the records that must not change, and for dictionary keys, this is the wrong choice, so the design below replaces it.\n\n### Book records: tuples\nA book is a small, fixed group of values: ISBN, title and price. A tuple is an ordered, immutable collection, so after it is created nothing can be added, deleted or replaced. The program passes records through many functions, and a list passed around can be modified anywhere, whereas a tuple cannot be changed. Tuples therefore give an integrity constraint, which suits records that many parts of the program only read. A record such as `('978-1', 'Python Basics', 450)` is also read easily by unpacking: `isbn, title, price = record`.\n\n### Shelf positions: tuples as dictionary keys\nThe owner wants to look up the copies at an aisle-and-shelf position directly. A dictionary stores and retrieves items by key instead of by position, so the lookup does not need a search through all positions. The key has to be an immutable type, which means a list such as `[2, 5]` cannot be used, but a tuple `(2, 5)` can. The structure is `stock = {(2, 5): 12}`, read with `stock[(2, 5)]`.\n\n### Collection of records: a list\nThe shop receives new books and sells old ones, so the collection of records changes size. A list is mutable and is better for insertion and deletion, so a list of book tuples is the right container. Each item is a tuple, so a single record is still protected, while the list itself can grow and shrink.\n\n### Helper and report\nThe price helper should return a tuple, `return min(prices), max(prices)`, which has the effect of returning two values and is syntactically more convenient than building a list. For reports, a list of (price, title) tuples can be sorted with the DSU pattern.\n\n### Summary table\n| Need | Choice | Reason |\n|---|---|---|\n| One book record | Tuple | Immutable |\n| All books | List | Grows and shrinks |\n| Copies by position | Dictionary with tuple keys | Direct lookup, immutable key |\n| Two results from helper | Tuple | Return several values at once |\n\nThe design uses each type where its property matters: tuples for fixed values and keys, a list for changing collections, a dictionary for lookup.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain how the Monday report can be produced with the DSU pattern, and why the order of equal prices follows from how tuples are compared. Then explain how memoization would speed up the bundle discount function.",
        "answer": "The report needs books ordered by price and then by title. Python can do this with tuples because they are compared element by element, and the DSU pattern uses this behaviour.\n\n### Comparing tuples\nPython compares the first member of each tuple. If they are equal, it moves to the next element, and so on, until it finds elements that differ. Later elements are not considered, even if they are very large. For example, `(0, 1, 2000000) < (0, 3, 4)` is True because 1 is smaller than 3. The sort function works the same way: it sorts by the first element and breaks ties with the second.\n\n### DSU: Decorate, Sort, Undecorate\n1. **Decorate:** build a list of tuples in which the sort key precedes the item. Here each element is `(price, title)`.\n2. **Sort:** call `sort(reverse=True)` on the list. Sort compares the first element, the price, and uses the title only to break ties. The keyword `reverse=True` tells sort to go in decreasing order, so the highest price comes first and, for equal prices, titles come in reverse alphabetical order. This is exactly the order the owner asked for.\n3. **Undecorate:** a second loop goes through the sorted tuples and builds a list with only the wanted items, removing the sort keys.\n\n### Memoization of bundle_price(n)\nThe recursive function repeats work: to compute a bundle of n books it needs smaller bundles, and the same ones are computed again and again. As the Fibonacci example shows, such a recursion grows exponentially, O(2^n), and becomes useless except for small values.\n\nMemoization is based on the principle of computing a value only once. Each time the function is called with a new n, the answer is saved in a memo dictionary that maps n to its result. When the function is called again with the same n, the stored result is looked up and returned. The memo is kept in the enclosing scope rather than created locally, because it must last from one call to the next. With this change the Fibonacci function drops to O(n), and the same gain applies to the bundle function.\n\n### Summary\nTuples sorted by their first element and then the second give the report order, and a memo dictionary in the enclosing scope removes the repeated calculation.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
