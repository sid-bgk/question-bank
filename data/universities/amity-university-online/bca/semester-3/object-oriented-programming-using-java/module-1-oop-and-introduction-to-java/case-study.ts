import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Making the Customer Budget Safe at Cedar Home Furnishings",
    "description": "Cedar Home Furnishings is a fictional online furniture store. Its first order-handling program models each shopper as a Customer object with a name and a budget, and a buy(price) method that lowers the budget by the price of the item. The class was written quickly: both fields are public, and buy() does no checking. A tester recently reported the following problem. A customer called Asha was created with a budget of 8000, and a purchase of 12000 was accepted, leaving her budget at -4000. Another tester assigned a negative budget to a customer directly from main(), and nothing stopped it.\n\nThe team lead wants the class redesigned according to object-oriented principles. The budget must be changed only through methods that protect it. Each Customer object should keep its own state, so that one customer's purchase never affects another customer. The lead also plans a VipCustomer subclass that adds a discount rate, and wants the team to understand what such a subclass does and does not pass on to Customer. The current code, which shows the defect, is given below. Study it, then answer the questions that follow and write the corrected program.",
    "codeBlock": "class Customer {\n    String name;\n    int budget;\n\n    void buy(int price) {\n        budget = budget - price;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Customer asha = new Customer();\n        asha.name = \"Asha\";\n        asha.budget = 8000;\n        asha.buy(12000);\n        System.out.println(asha.name + \" \" + asha.budget);\n    }\n}\n",
    "language": "java",
    "mcq": [
      {
        "question": "Cedar's developers want to make it impossible for other classes to set a negative budget. Which change achieves this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Rename budget so that other developers cannot guess which field holds the money",
          "Make budget private and allow changes only through a method that checks the value",
          "Keep budget public and add a comment that negative values must not be used",
          "Move budget into a new superclass so that subclasses can still assign it directly"
        ],
        "answer": "Make budget private and allow changes only through a method that checks the value",
        "explanation": "**Information hiding** limits data access on an object to a set of public methods, so those methods can reject invalid values."
      },
      {
        "question": "In the redesigned Customer class, the budget field and the buy(), getBudget() and setBudget() methods are placed together in one class. Which concept describes this grouping of data with the methods that manipulate it?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Specialization",
          "Overloading",
          "Generalization",
          "Bundling"
        ],
        "answer": "Bundling",
        "explanation": "**Bundling** combines a set of methods with a set of data as the only means of changing the data."
      },
      {
        "question": "Asha and Ravi are two Customer objects. After asha.buy(3000) succeeds, which statement is correct?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The Customer class definition now holds a smaller budget value",
          "Only Asha's state has changed, because each object has its own attribute values",
          "Ravi's budget has changed too, because both objects share one set of attribute values",
          "Both customers now refer to the same object in memory"
        ],
        "answer": "Only Asha's state has changed, because each object has its own attribute values",
        "explanation": "A class only declares attributes; each object created from it has its own values, and those values make up the **state** of the object."
      },
      {
        "question": "The store adds a subclass VipCustomer extends Customer with a new attribute discountRate and a method getDiscountRate(). Which statement is correct?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Every Customer object must now supply a discount rate in its constructor",
          "VipCustomer objects lose getBudget(), because subclasses cannot reuse superclass methods",
          "Customer objects get discountRate, because a superclass shares everything with its subclasses",
          "Customer objects do not get discountRate, because properties propagate only downward"
        ],
        "answer": "Customer objects do not get discountRate, because properties propagate only downward",
        "explanation": "There is **no uphill propagation**: information specific to a subclass is not passed to its superclass."
      }
    ],
    "briefs": [
      {
        "question": "Rewrite the Customer class so that the budget is protected, then explain your design. Show a complete program that tries an excessive purchase, a valid purchase and an invalid budget update, and walk through its output.",
        "answer": "The Customer class is changed so that the fields are private and every change to the budget goes through a method that checks it.\n\n### Class design\nThe fields name and budget are declared private, so code outside the class cannot read or assign them. Access is offered only through public methods: getName() and getBudget() return the values, and setBudget() and buy() change the budget. Keeping the data and the methods that manipulate it in one class is bundling, and keeping the fields private is information hiding.\n\n### The constructor\nThe constructor receives the name and the starting budget. It stores the name and stores the budget only if it is not negative; a negative starting value becomes zero. A new object therefore starts in a valid state.\n\n### The methods\ngetBudget() simply returns the field. setBudget() assigns the new value only when it is zero or more, so a caller cannot put the object into an invalid state; a bad value is ignored. buy() compares the price with the budget. If the price is larger than the budget it returns false and leaves the budget unchanged. Otherwise it subtracts the price and returns true. The caller learns the result of the request without knowing how it was decided, which matches the idea of separating the what from the how.\n\n### Walkthrough of main()\nAsha is created with a budget of 8000. The first buy(12000) is refused because 12000 exceeds 8000, so the program prints false and 8000. The second buy(3000) succeeds, so it prints true and 5000. Then setBudget(-1) is rejected, and getBudget() still prints 5000. In the original code the same first purchase left the budget at -4000, because main() changed the public field directly and buy() did no checking.\n\n### Conclusion\nWith private fields and checked methods, the Customer object protects its own state and callers use only its public methods.",
        "codeBlock": "class Customer {\n    private String name;\n    private int budget;\n\n    Customer(String name, int budget) {\n        this.name = name;\n        this.budget = budget < 0 ? 0 : budget;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public int getBudget() {\n        return budget;\n    }\n\n    public void setBudget(int newBudget) {\n        if (newBudget >= 0) {\n            budget = newBudget;\n        }\n    }\n\n    public boolean buy(int price) {\n        if (price > budget) {\n            return false;\n        }\n        budget = budget - price;\n        return true;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Customer asha = new Customer(\"Asha\", 8000);\n        System.out.println(asha.buy(12000) + \" \" + asha.getBudget());\n        System.out.println(asha.buy(3000) + \" \" + asha.getBudget());\n        asha.setBudget(-1);\n        System.out.println(asha.getBudget());\n    }\n}\n",
        "language": "java"
      },
      {
        "question": "Explain how bundling and information hiding make up encapsulation, and apply both ideas to the Customer class of Cedar Home Furnishings. Use the finance section example to support your explanation.",
        "answer": "Encapsulation is the wrapping of data and the methods that manipulate it under a single unit. Two subsidiary concepts support it, bundling and information hiding, and both apply to the Customer class of the furniture store.\n\n### Bundling\nBundling is combining a set of methods with a set of data as the only means of changing the values of that data. In the redesigned class, the budget and the methods buy(), getBudget() and setBudget() are brought together in one class. Related data and methods are kept together, which increases the cohesiveness of the object's description. Nothing outside the class changes the budget except through these methods.\n\n### Information hiding\nInformation hiding means hiding the internal representation of data and methods from their users. Data access on an object is limited to a set of widely available methods. A caller of buy() knows that the method exists and what it reports, but it does not know how the check against the budget is done internally. This separates the what from the how of the object definition. In the original code, the public budget field allowed main() to set a negative value, because nothing stood between the caller and the data.\n\n### The finance section analogy\nIn the PSU example, an HR official may not access finance data directly and must ask an officer in the finance section. The finance data and the staff who manipulate it are wrapped under the single name finance section. In the store, the Customer class plays the role of that section and buy() plays the role of the officer who answers requests.\n\n### Benefits for the store\n- The budget can never become negative through the public methods, because the only way to change it is a checked method.\n- The internal checking can be rewritten later without changing the code that calls buy().\n- Encapsulation also leads to data hiding, because the data of one object is hidden from the others.\n\n### Conclusion\nBundling places the data and its methods in one class, and information hiding makes the methods the only route to that data, so the Customer object controls its own state.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Weekly Sales Summary for a Campus Canteen",
    "description": "Sunrise Canteen on a college campus sells three items: Tea at 10 rupees, Samosa at 15 rupees and Meal at 60 rupees. The manager wants a small Java program to summarise the sales of the first three days of the week. The three items are stored as an array of `Item` objects, so `menu[0]` is Tea, `menu[1]` is Samosa and `menu[2]` is Meal. The units sold are stored in a two-dimensional array `sold`, in which each row is one day and each column is one item. Row 0 is Monday with 20 teas, 10 samosas and 5 meals; row 1 is Tuesday with 15, 12 and 8; row 2 is Wednesday with 30, 0 and 4.\n\nThe starting program below walks through the array with two nested `for` loops and prints the units and the revenue of each item. The manager now wants more. First, every day should be labelled by its total revenue: a total of 800 or more is Busy, a total of 600 or more is Normal, and anything lower is Slow. The labels are chosen by an if-else-if ladder that tests the highest limit first. Second, the cashier should be able to type an item code (1 for Tea, 2 for Samosa, 3 for Meal) and see that item's revenue. The cashier keeps entering codes until 0 is typed, and the prompt must be shown at least once. A code that is not 0 to 3 should print `Invalid code`. The choice among the codes is made with a switch statement.\n\nUse the array layout, the loop types and the selection statements to answer the questions that follow.",
    "codeBlock": "class Item {\n    String name;\n    int price;\n\n    Item(String name, int price) {\n        this.name = name;\n        this.price = price;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Item[] menu = new Item[3];\n        menu[0] = new Item(\"Tea\", 10);\n        menu[1] = new Item(\"Samosa\", 15);\n        menu[2] = new Item(\"Meal\", 60);\n        int[][] sold = { {20, 10, 5}, {15, 12, 8}, {30, 0, 4} };\n        for (int i = 0; i < menu.length; i++) {\n            int units = 0;\n            for (int d = 0; d < sold.length; d++) {\n                units += sold[d][i];\n            }\n            System.out.println(menu[i].name + \": \" + units + \" units, \" + (units * menu[i].price));\n        }\n    }\n}\n",
    "language": "java",
    "mcq": [
      {
        "question": "In the `sold` array, what value does `sold[1][2]` hold?",
        "codeBlock": "",
        "language": "",
        "options": [
          "5",
          "8",
          "12",
          "4"
        ],
        "answer": "8",
        "explanation": "Row 1 is Tuesday and column 2 is Meal, so `sold[1][2]` is 8. A two-dimensional array is an **array of arrays**, so the first index picks the row array and the second picks the element."
      },
      {
        "question": "What is the value of `menu[1].price * sold[0][1]`?",
        "codeBlock": "",
        "language": "",
        "options": [
          "300",
          "100",
          "150",
          "180"
        ],
        "answer": "150",
        "explanation": "`menu[1]` is the Samosa object with price 15 and `sold[0][1]` is the 10 samosas sold on Monday, so the product is 150. The array stores object **references**, so `menu[1].price` reads a field of that object."
      },
      {
        "question": "Why is a do-while loop the better fit for the cashier's code-entry loop?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Its body runs once before the condition is tested",
          "It tests the condition once before every pass",
          "It is the only loop that works with arrays",
          "It needs no update expression"
        ],
        "answer": "Its body runs once before the condition is tested",
        "explanation": "The prompt must be shown at least once, and a **do-while** loop always executes its body at least once because its condition is at the end."
      },
      {
        "question": "Using the ladder described (800 or more is Busy, 600 or more is Normal, otherwise Slow), which label does Tuesday get when its total revenue is 810?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Normal",
          "Both Busy and Normal",
          "Slow",
          "Busy"
        ],
        "answer": "Busy",
        "explanation": "The ladder runs from top to bottom and the first true condition, `>= 800`, is executed; the remaining ladder is bypassed, so 810 is not also labelled Normal."
      },
      {
        "question": "The cashier types the code 9. What does the switch statement do?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It skips the switch and prints nothing",
          "It stops with a compile error",
          "It runs case 3",
          "It runs the default statement"
        ],
        "answer": "It runs the default statement",
        "explanation": "When none of the case values matches the expression, the **default** statement is executed, which prints `Invalid code 9`."
      }
    ],
    "briefs": [
      {
        "question": "Write the complete program for the manager. For each day it should print the day total and its label (Busy, Normal or Slow), and then it should read item codes with a do-while loop and a switch statement until 0 is typed. Explain how each part of the program works and show the output for the input 2 3 9 0.",
        "answer": "The solution extends the starting program with a per-day total, a ladder for the label, and a do-while loop containing a switch.\n\n### Data and traversal\n`menu` is an array of `Item` references and `sold` is an array of arrays, where `sold[d][i]` is the number of units of item `i` on day `d`. The outer `for` loop visits each day and the inner `for` loop visits each item. For every cell the program multiplies the units by `menu[i].price`, adds the amount to `revenue[i]` for the item and to `dayTotal` for the day.\n\n### Labelling each day\nAfter the inner loop, an if-else-if ladder labels the day. The conditions run from top to bottom and the first true one wins, so the highest limit comes first: `dayTotal >= 800` gives Busy, `dayTotal >= 600` gives Normal and the final `else` gives Slow. The totals are 650, 810 and 540, so the labels are Normal, Busy and Slow.\n\n### Item queries\nA `Scanner` reads the codes. The code is read inside a **do-while** loop because the prompt must run at least once and the condition `code != 0` is tested at the end. Inside the loop a `switch` compares `code` with each case constant. Cases 1, 2 and 3 print the name and the revenue of the matching item, and each ends with `break` so that execution leaves the switch. Case 0 prints `Done`. When no case matches, the `default` statement prints `Invalid code`.\n\n### Output for the input 2 3 9 0\n```\nDay 1: 650 Normal\nDay 2: 810 Busy\nDay 3: 540 Slow\nSamosa revenue 330\nMeal revenue 1020\nInvalid code 9\nDone\n```\nSamosa revenue is 22 units times 15, and Meal revenue is 17 units times 60. The code 9 matches no case, so the default branch runs, and the code 0 prints Done and ends the loop.\n\nThe program shows how arrays, nested loops, a ladder and a switch fit together in one small application.",
        "codeBlock": "import java.util.Scanner;\n\nclass Item {\n    String name;\n    int price;\n\n    Item(String name, int price) {\n        this.name = name;\n        this.price = price;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Item[] menu = new Item[3];\n        menu[0] = new Item(\"Tea\", 10);\n        menu[1] = new Item(\"Samosa\", 15);\n        menu[2] = new Item(\"Meal\", 60);\n        int[][] sold = { {20, 10, 5}, {15, 12, 8}, {30, 0, 4} };\n        int[] revenue = new int[3];\n        for (int d = 0; d < sold.length; d++) {\n            int dayTotal = 0;\n            for (int i = 0; i < menu.length; i++) {\n                int money = sold[d][i] * menu[i].price;\n                revenue[i] += money;\n                dayTotal += money;\n            }\n            String label;\n            if (dayTotal >= 800) label = \"Busy\";\n            else if (dayTotal >= 600) label = \"Normal\";\n            else label = \"Slow\";\n            System.out.println(\"Day \" + (d + 1) + \": \" + dayTotal + \" \" + label);\n        }\n        Scanner sc = new Scanner(System.in);\n        int code;\n        do {\n            code = sc.nextInt();\n            switch (code) {\n                case 1:\n                    System.out.println(menu[0].name + \" revenue \" + revenue[0]);\n                    break;\n                case 2:\n                    System.out.println(menu[1].name + \" revenue \" + revenue[1]);\n                    break;\n                case 3:\n                    System.out.println(menu[2].name + \" revenue \" + revenue[2]);\n                    break;\n                case 0:\n                    System.out.println(\"Done\");\n                    break;\n                default:\n                    System.out.println(\"Invalid code \" + code);\n            }\n        } while (code != 0);\n    }\n}\n",
        "language": "java"
      },
      {
        "question": "Compare the while, do-while and for loops using the canteen program as the example. For each loop, explain when its condition is tested and name the part of the program where it is the natural choice.",
        "answer": "The canteen program needs three kinds of repetition, and Java provides a loop suited to each: **while**, **do-while** and **for**.\n\n### The while loop\nThe while loop is Java's most basic loop. It repeats a statement or block as long as its controlling condition is true, and the condition is tested before each pass. If the condition is false at the start, the body does not run at all. It would fit a task such as reading item codes only if the cashier might have nothing to enter; for example, `while (sc.hasNextInt())` stops when no integer remains.\n\n### The do-while loop\nThe do-while loop tests its condition at the end, so the body always executes at least once. This matches the cashier's code entry: the code must be read once before it can be compared with 0, and the loop continues while `code != 0`.\n\n### The for loop\nThe for statement puts the initialisation, the condition and the increment into one line. It suits the sales table, because the number of days and items is known and the index must be stepped one by one. The loops `for (int d = 0; d < sold.length; d++)` and `for (int i = 0; i < menu.length; i++)` visit every row and every column of the array of arrays, and nested for loops reach each cell `sold[d][i]`.\n\n### Comparison\n| Loop | Condition tested | Minimum passes | Natural use here |\n|---|---|---|---|\n| while | before each pass | 0 | repeating while input of a type is available |\n| do-while | after each pass | 1 | code entry until 0 |\n| for | before each pass, with initialisation and update in the header | 0 | walking `sold` and `menu` |\n\nThe practical rule from the program is to use for when the count is known, do-while when the body must run once, and while when the body may not run.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
