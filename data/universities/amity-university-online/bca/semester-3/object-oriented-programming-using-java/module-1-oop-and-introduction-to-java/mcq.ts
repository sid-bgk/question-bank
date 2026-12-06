import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Why is strict top-down programming described as incomplete for designing a program?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It concentrates on the data and gives too little thought to the instructions a program needs",
      "It concentrates on the instructions and gives too little thought to the data a program manipulates",
      "It forces each small problem to be solved with objects before any procedure is written",
      "It cannot break a large problem into smaller problems that are solved separately"
    ],
    "answer": "It concentrates on the instructions and gives too little thought to the data a program manipulates",
    "explanation": "Top-down programming deals almost entirely with producing **instructions**, yet the design of data structures is at least as important as the design of subroutines and control structures."
  },
  {
    "question": "A payments class offers a method pay(amount). Callers know that the method exists and what it does, but not how it validates the amount internally. What does this arrangement separate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A class definition from the objects created from it",
      "What an object offers from how it does it",
      "A superclass from the subclasses that extend it",
      "The data of an object from the methods that use it"
    ],
    "answer": "What an object offers from how it does it",
    "explanation": "**Information hiding** keeps the internal structure of data and methods away from clients, so the what of an object is separated from the how."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Customer {\n    String name;\n    int budget;\n\n    Customer(String name, int budget) {\n        this.name = name;\n        this.budget = budget;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Customer a = new Customer(\"Ashok\", 20000);\n        Customer b = a;\n        Customer c = new Customer(\"Ashok\", 20000);\n        b.budget = 5000;\n        System.out.println(a.budget + \" \" + c.budget + \" \" + (a == b));\n    }\n}\n",
    "language": "java",
    "options": [
      "5000 20000 false",
      "20000 20000 true",
      "5000 20000 true",
      "5000 5000 false"
    ],
    "answer": "5000 20000 true",
    "explanation": "Variables hold only **references**: a and b refer to the same object, so the change through b is seen through a, while c is a separate object."
  },
  {
    "question": "A reference variable of a class type holds the value null. Which statement about it is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It does not represent any object",
      "It is the same as a variable that was never initialised",
      "It refers to an object whose fields are all zero",
      "It refers to the first object created in the program"
    ],
    "answer": "It does not represent any object",
    "explanation": "The value **null** means the variable does not represent any object. It is not the same as an uninitialised variable, which has no value at all, not even null."
  },
  {
    "question": "How are Java's primitive data types related to Java objects?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Objects are complex collections of primitive data types",
      "Primitive types are created only by the new keyword",
      "Primitive types are subclasses of every object",
      "Objects are stored as variables of type int"
    ],
    "answer": "Objects are complex collections of primitive data types",
    "explanation": "Primitive types are the **building blocks** of Java objects."
  },
  {
    "question": "A library application receives a student record with twenty fields but keeps only the roll number, name and borrowed books, because the rest are irrelevant to lending. Which OOP idea does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inheritance",
      "Polymorphism",
      "Encapsulation",
      "Abstraction"
    ],
    "answer": "Abstraction",
    "explanation": "**Abstraction** selects only the appropriate details from a larger group of data and hides the needless ones."
  },
  {
    "question": "In a company, an HR officer who needs finance data may not open the finance records directly and must ask an officer in the finance section. Which OOP principle does this arrangement illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Generalization",
      "Specialization",
      "Inheritance",
      "Encapsulation"
    ],
    "answer": "Encapsulation",
    "explanation": "The finance data and the employees who manipulate it are wrapped under one name, and outsiders reach the data only through those employees: **encapsulation**."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Employee {\n    private String name;\n    private float basicSalary;\n\n    Employee(String name, float basicSalary) {\n        this.name = name;\n        this.basicSalary = basicSalary;\n    }\n\n    public String getName() {\n        return name;\n    }\n\n    public float getBasicSalary() {\n        return basicSalary;\n    }\n}\n\nclass Manager extends Employee {\n    private float allowance;\n\n    Manager(String name, float basicSalary, float allowance) {\n        super(name, basicSalary);\n        this.allowance = allowance;\n    }\n\n    public float getAllowance() {\n        return allowance;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Manager m = new Manager(\"Simon\", 9000.0f, 2200.0f);\n        System.out.println(m.getName() + \" \" + (m.getBasicSalary() + m.getAllowance()));\n    }\n}\n",
    "language": "java",
    "options": [
      "Simon 0.0",
      "Simon 9000.0",
      "Simon 11200.0",
      "Simon 2200.0"
    ],
    "answer": "Simon 11200.0",
    "explanation": "Manager inherits **getName()** and **getBasicSalary()** from Employee and adds its own allowance, so the sum is 9000.0 + 2200.0."
  },
  {
    "question": "The classes Car and Truck both have wheels and an engine, so a designer creates a new superclass Vehicle holding these shared properties. What is this act called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Information hiding",
      "Overloading",
      "Generalization",
      "Specialization"
    ],
    "answer": "Generalization",
    "explanation": "**Generalization** captures the similarities between classes in a new generalized class, and the original classes become its subclasses."
  },
  {
    "question": "In a hierarchy where Person is the top class, Employee extends Person and SalesPerson extends Employee, what is the position of Employee?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A superclass of both Person and SalesPerson",
      "A subclass of Person and a superclass of SalesPerson",
      "A subclass of both Person and SalesPerson",
      "A superclass of Person and a subclass of SalesPerson"
    ],
    "answer": "A subclass of Person and a superclass of SalesPerson",
    "explanation": "A class can be a superclass and a subclass at once, depending on its position in the hierarchy."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Shape {\n    String draw() {\n        return \"Shape\";\n    }\n}\n\nclass Circle extends Shape {\n    @Override\n    String draw() {\n        return \"Circle\";\n    }\n}\n\nclass Square extends Shape {\n    @Override\n    String draw() {\n        return \"Square\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape[] list = {new Circle(), new Shape(), new Square()};\n        String out = \"\";\n        for (Shape s : list) {\n            out = out + s.draw() + \" \";\n        }\n        System.out.println(out.trim());\n    }\n}\n",
    "language": "java",
    "options": [
      "Circle Shape Square",
      "Shape Shape Shape",
      "Circle Circle Circle",
      "Square Shape Circle"
    ],
    "answer": "Circle Shape Square",
    "explanation": "With **method overriding**, the version invoked is chosen at run time from the actual object, not from the declared type Shape."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Calc {\n    String add(int a, int b) {\n        return \"two ints\";\n    }\n\n    String add(int a, int b, int c) {\n        return \"three ints\";\n    }\n\n    String add(double a, double b) {\n        return \"two doubles\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Calc c = new Calc();\n        System.out.println(c.add(2, 3) + \", \" + c.add(2, 3, 4) + \", \" + c.add(2.0, 3.0));\n    }\n}\n",
    "language": "java",
    "options": [
      "two ints, three ints, two doubles",
      "two ints, two ints, two doubles",
      "two ints, three ints, two ints",
      "two doubles, three ints, two doubles"
    ],
    "answer": "two ints, three ints, two doubles",
    "explanation": "With **method overloading**, the compiler selects the method by the type and number of arguments, since all this information is available at compile time."
  },
  {
    "question": "A hotel system is designed with the object-oriented approach rather than the procedural one. Which decomposition matches it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "CheckIn, CheckOut and MakeReservation procedures arranged by the flow of processes",
      "One main procedure broken top down into ever smaller subroutines",
      "Room, Guest and Reservation classes that hold their own data and methods and interact",
      "Shared global data tables with separate functions that update each of them"
    ],
    "answer": "Room, Guest and Reservation classes that hold their own data and methods and interact",
    "explanation": "OOP models the **objects** of the problem and their interactions, whereas the procedural approach modularises code by the system's processes."
  },
  {
    "question": "In the Pepperfry example, Ashok sends Mukesh a takeOrder message. Which items are the parameters of that message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The salesperson's name and the stock in the warehouse",
      "Ashok's phone number and his budget",
      "The result of the request and the price tag",
      "The type of bed set and the date of delivery"
    ],
    "answer": "The type of bed set and the date of delivery",
    "explanation": "The message carries the type of bed set and the delivery date, which are its **parameters**; the result is what Mukesh returns."
  },
  {
    "question": "Why can a compiled Java program run unchanged on Windows, Linux or macOS?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is interpreted directly from the source file by the operating system",
      "It is compiled to native machine code for each operating system",
      "It is compiled to bytecode that any machine with a JVM can execute",
      "It is recompiled by the JRE for every new device"
    ],
    "answer": "It is compiled to bytecode that any machine with a JVM can execute",
    "explanation": "The compiler produces **bytecode**, which is platform-independent and runs on any machine that has the JVM installed."
  },
  {
    "question": "A C++ programmer moves to Java and looks for the `virtual` keyword to allow a method to be overridden. What is the situation in Java?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only static methods can be overridden, so virtual is not needed",
      "The virtual keyword is optional but must be written for interface methods",
      "There is no virtual keyword because non-static methods are virtual by default",
      "The virtual keyword is replaced by the final keyword"
    ],
    "answer": "There is no virtual keyword because non-static methods are virtual by default",
    "explanation": "Java has no **virtual** keyword; all non-static methods can be overridden by default."
  },
  {
    "question": "Which statement about pointers in Java is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pointers exist internally but cannot be programmed",
      "Pointers work only in static methods",
      "Pointers are fully supported as in C++",
      "Pointers do not exist in any form"
    ],
    "answer": "Pointers exist internally but cannot be programmed",
    "explanation": "Java has **restricted pointer support**: pointers exist internally, but a pointer program cannot be written, unlike in C++."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "int x = 20;\nSystem.out.println((x >> 2) == (x >>> 2));",
    "language": "java",
    "options": [
      "false",
      "5",
      "true",
      "It fails to compile"
    ],
    "answer": "true",
    "explanation": "For positive numbers the **>>>** operator works the same as the **>>** operator, so the two shifted values are equal."
  },
  {
    "question": "A user only wants to run an existing Java application and will never write Java code. Which installation is enough?",
    "codeBlock": "",
    "language": "",
    "options": [
      "JRE, which has the JVM but no compiler",
      "JavaDoc, which executes bytecode",
      "JVM, installed on its own",
      "JDK, since the JRE cannot run programs"
    ],
    "answer": "JRE, which has the JVM but no compiler",
    "explanation": "The **JRE** holds the class libraries and JVM needed to run programs and does not include development tools such as a compiler."
  },
  {
    "question": "Which tool opens a JRE, loads the essential class and executes its main process?",
    "codeBlock": "",
    "language": "",
    "options": [
      "JavaDoc",
      "JavaC compiler",
      "Debugger",
      "Application launcher"
    ],
    "answer": "Application launcher",
    "explanation": "The **Java application launcher** in the JDK starts a JRE, loads the needed class and runs its main method; the compiler only produces bytecode."
  },
  {
    "question": "An object created with new holds instance variables and an array is also created. In which JVM memory area are they stored, and how is that area used by threads?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The heap, which is shared across multiple threads",
      "The heap, which is private to each thread",
      "The PC register, which is private to each thread",
      "The JVM language stack, which is shared across multiple threads"
    ],
    "answer": "The heap, which is shared across multiple threads",
    "explanation": "All arrays, objects and instance variables are saved in the **heap**, which is shared by threads, whereas each thread has its own stack."
  },
  {
    "question": "What happens when this code is compiled?",
    "codeBlock": "public void setAge() {\n    int age = 0;\n    age = age + 6;\n}\n\npublic void show() {\n    System.out.println(age);\n}",
    "language": "java",
    "options": [
      "Output is 6 from setAge()",
      "Output is 0 from show()",
      "Compile error: age is out of scope",
      "Runtime error: age is unset"
    ],
    "answer": "Compile error: age is out of scope",
    "explanation": "**age** is a local variable of setAge(), so it is accessible only within the method that declared it."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "int m = 3, n, o = 5;\nn = m + o;\nSystem.out.println(n + \" \" + o);",
    "language": "java",
    "options": [
      "3 5",
      "8 8",
      "8 5",
      "15 5"
    ],
    "answer": "8 5",
    "explanation": "The declaration initializes **m** and **o** only; n receives m + o = 8 by the assignment, and o stays 5."
  },
  {
    "question": "A program must store the value 40000. Which is the smallest of Java's integer types that can hold it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "long",
      "short",
      "int",
      "byte"
    ],
    "answer": "int",
    "explanation": "**short** ranges only from -32,768 to 32,767 and byte from -128 to 127, so 40000 needs int (32 bits)."
  },
  {
    "question": "This program prints 16070400000000. Why is d declared as long?",
    "codeBlock": "int l = 186000;\nlong s = 86400000;\nlong d = l * s;\nSystem.out.println(d);",
    "language": "java",
    "options": [
      "The type of d must match the type of l",
      "A long variable multiplies faster than an int",
      "The product is larger than the largest int, 2,147,483,647",
      "The product of two variables must always be long"
    ],
    "answer": "The product is larger than the largest int, 2,147,483,647",
    "explanation": "The result does not fit in an **int** (maximum 2,147,483,647), so a long variable is needed to hold it."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "int x = 7;\nint y = 9;\nboolean r = x > y;\nSystem.out.println(r + \" \" + (x < y));",
    "language": "java",
    "options": [
      "true false",
      "false true",
      "true true",
      "false false"
    ],
    "answer": "false true",
    "explanation": "A relational operator such as > or < always returns a **boolean** value, so x > y is false and x < y is true."
  },
  {
    "question": "Which pair of types forms the floating-point group of Java's primitive types?",
    "codeBlock": "",
    "language": "",
    "options": [
      "float and double",
      "int and long",
      "byte and short",
      "char and boolean"
    ],
    "answer": "float and double",
    "explanation": "The floating-point group has **float** and **double**, which represent numbers with fractional precision."
  },
  {
    "question": "A first-year student wants a free Java IDE designed for beginners. Which IDE fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Eclipse",
      "Apache NetBeans",
      "IntelliJ IDEA",
      "BlueJ"
    ],
    "answer": "BlueJ",
    "explanation": "**BlueJ** is described as a free Java IDE for beginners; IntelliJ IDEA is a multi-purpose IDE for web, mobile and hybrid development."
  },
  {
    "question": "Why does Java use a 16-bit char type instead of an 8-bit one?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Unicode covers all human languages",
      "It makes char equal to short",
      "It allows negative characters",
      "ASCII needs 16 bits per character"
    ],
    "answer": "Unicode covers all human languages",
    "explanation": "Java uses **Unicode**, a unified international character set, and for this purpose it requires 16 bits; ASCII only needs 0 to 127."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "int a = 42;\nint b = a++;\nint c = ++a;\nSystem.out.println(a + \" \" + b + \" \" + c);",
    "language": "java",
    "options": [
      "44 43 44",
      "43 42 44",
      "43 43 44",
      "44 42 44"
    ],
    "answer": "44 42 44",
    "explanation": "`b = a++` stores the old value 42 and then increments `a` to 43; `++a` increments first to 44, so `c` is 44 and `a` ends at 44."
  },
  {
    "question": "This code does not compile. Which statement explains the error?",
    "codeBlock": "int x = 10;\nint r = x > 5;\nSystem.out.println(r);",
    "language": "java",
    "options": [
      "Line 2: > works only with two variables",
      "Line 2: x > 5 gives a boolean, not an int",
      "Line 1: x must be boolean to use >",
      "Line 3: println cannot print an int"
    ],
    "answer": "Line 2: x > 5 gives a boolean, not an int",
    "explanation": "The outcome of a relational operator is a **boolean** value, so it cannot be stored in an `int` variable."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "boolean p = true;\nboolean q = false;\nSystem.out.println((p ^ q) + \" \" + (p & q) + \" \" + (p | q) + \" \" + (!p | q));",
    "language": "java",
    "options": [
      "false false true false",
      "true true true false",
      "true false true false",
      "true false false true"
    ],
    "answer": "true false true false",
    "explanation": "XOR is true when exactly one operand is true, AND needs both, OR needs one, and `!p | q` is `false | false`, which is false."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "int y = 10;\nint x = 15;\nint z = 50;\nString r = \"none\";\nif (y == 10) {\n    if (x < 20) r = \"A\";\n    if (z > 100) r = \"B\";\n    else r = \"C\";\n} else r = \"D\";\nSystem.out.println(r);",
    "language": "java",
    "options": [
      "A",
      "none",
      "C",
      "D"
    ],
    "answer": "C",
    "explanation": "The inner `else` belongs to the nearest unmatched `if` in the same block, which is `if (z > 100)`. Since 50 > 100 is false, the `else` runs and `r` becomes C."
  },
  {
    "question": "The input is `4 8 6 x 9`. What does this code print?",
    "codeBlock": "Scanner sc = new Scanner(System.in);\nint sum = 0;\nwhile (sc.hasNextInt()) {\n    sum += sc.nextInt();\n}\nSystem.out.println(sum);",
    "language": "java",
    "options": [
      "27",
      "18",
      "4",
      "0"
    ],
    "answer": "18",
    "explanation": "`hasNextInt()` returns true only while the next token is an int. At `x` it returns false, so the loop ends after adding 4, 8 and 6."
  },
  {
    "question": "The input is `Ravi 21`. What does this code print?",
    "codeBlock": "Scanner sc = new Scanner(System.in);\nchar c = sc.next().charAt(0);\nint age = sc.nextInt();\nSystem.out.println(c + \"-\" + age);",
    "language": "java",
    "options": [
      "Ravi-21",
      "R-2",
      "a-21",
      "R-21"
    ],
    "answer": "R-21",
    "explanation": "`next()` reads the token `Ravi` and `charAt(0)` keeps only its first character, R. `nextInt()` then reads 21."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "for (int a = 0; a < 4; a++) {\n    switch (a) {\n        case 0: System.out.print(\"zero \"); break;\n        case 2: System.out.print(\"two \"); break;\n        default: System.out.print(\"other \");\n    }\n}",
    "language": "java",
    "options": [
      "zero other two other",
      "zero two",
      "zero other two",
      "zero two other other"
    ],
    "answer": "zero other two other",
    "explanation": "The value of `a` is compared with each case constant; when none matches (a = 1 and a = 3), the **default** statement runs."
  },
  {
    "question": "What value does this code print?",
    "codeBlock": "int sum = 0;\nfor (int a = 1; a < 10; a += 3) {\n    sum = sum + a;\n}\nSystem.out.println(sum);",
    "language": "java",
    "options": [
      "12",
      "7",
      "45",
      "22"
    ],
    "answer": "12",
    "explanation": "The initialisation, condition and update are in the `for` header; `a` takes the values 1, 4 and 7 and stops at 10, so the sum is 12."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "int[][] j = { {1, 2, 3}, {4, 5}, {6} };\nSystem.out.println(j.length + \" \" + j[1].length + \" \" + j[0][2]);",
    "language": "java",
    "options": [
      "3 2 2",
      "3 2 3",
      "3 3 3",
      "6 2 3"
    ],
    "answer": "3 2 3",
    "explanation": "A multidimensional array is an **array of arrays**: `j.length` is the number of rows (3), `j[1]` is the array {4, 5} with length 2, and `j[0][2]` is 3."
  },
  {
    "question": "Which package contains the predefined Scanner class used to read keyboard input?",
    "codeBlock": "",
    "language": "",
    "options": [
      "java.text",
      "java.util",
      "java.io",
      "java.lang"
    ],
    "answer": "java.util",
    "explanation": "Scanner is a predefined class in the **java.util** package, which is why programs import `java.util.Scanner`."
  },
  {
    "question": "A billing program must run different code for ten fixed menu codes, and every choice depends only on the value of one integer. Which statement is generally the better choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A do-while loop with a flag",
      "A switch statement",
      "A nested if with ten levels",
      "A while loop with a counter"
    ],
    "answer": "A switch statement",
    "explanation": "The **switch** statement is a multiway branch that dispatches on the value of one expression and is often better than a long if-else-if series."
  },
  {
    "question": "A developer wants class Z to receive features from both X and Y. Which approach does Java allow?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Let Z extend both class X and class Y",
      "Declare X and Y as interfaces and let Z implement both",
      "Let Z extend X, and X extend Y only through an abstract method",
      "Declare X and Y as final classes and extend both"
    ],
    "answer": "Declare X and Y as interfaces and let Z implement both",
    "explanation": "Java does not support multiple inheritance with classes; it is achieved only through **interfaces**."
  },
  {
    "question": "Classes SavingsAccount, CurrentAccount and LoanAccount all extend the single class Account. Which type of inheritance is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multilevel inheritance",
      "Hierarchical inheritance",
      "Single inheritance",
      "Multiple inheritance"
    ],
    "answer": "Hierarchical inheritance",
    "explanation": "One superclass with more than one subclass is **hierarchical inheritance**."
  },
  {
    "question": "Class P is extended by class Q, and class Q is in turn extended by class R. What does this structure show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hybrid inheritance, where interfaces are mixed with classes",
      "Multilevel inheritance, where Q is both a derived class and a base class",
      "Hierarchical inheritance, where P has several subclasses",
      "Multiple inheritance, where R has two superclasses"
    ],
    "answer": "Multilevel inheritance, where Q is both a derived class and a base class",
    "explanation": "In **multilevel inheritance** a derived class also acts as the base class for another class."
  },
  {
    "question": "A program contains the statement new ABC() where ABC is declared with the abstract keyword. What happens?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The object is created but its abstract methods return null",
      "A runtime exception is thrown when the statement executes",
      "The object is created as a normal class instance",
      "A compile-time error reports that ABC is abstract and cannot be instantiated"
    ],
    "answer": "A compile-time error reports that ABC is abstract and cannot be instantiated",
    "explanation": "An **abstract class** cannot be instantiated, and the compiler rejects the statement."
  },
  {
    "question": "A library class A is declared final, and a programmer writes class B extends A. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "B compiles and a runtime exception occurs when it is loaded",
      "A compile-time error, because a final class cannot be subclassed",
      "B compiles but cannot add new methods",
      "B compiles with a warning and inherits all of A"
    ],
    "answer": "A compile-time error, because a final class cannot be subclassed",
    "explanation": "A **final class** cannot be extended, so the compiler refuses to subclass it."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Bank {\n    int getRateOfInterest() { return 0; }\n}\n\nclass SBI extends Bank {\n    int getRateOfInterest() { return 10; }\n}\n\nclass HDFC extends Bank {\n}\n\nclass AXIS extends Bank {\n    int getRateOfInterest() { return 13; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        SBI s = new SBI();\n        HDFC h = new HDFC();\n        AXIS a = new AXIS();\n        System.out.println(s.getRateOfInterest() + \" \" + h.getRateOfInterest() + \" \" + a.getRateOfInterest());\n    }\n}\n",
    "language": "java",
    "options": [
      "10 13 13",
      "10 0 13",
      "0 0 13",
      "10 10 13"
    ],
    "answer": "10 0 13",
    "explanation": "SBI and AXIS **override** the method, while HDFC does not and so inherits Bank's version, which returns 0."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    public static void main(String[] args) {\n        final StringBuilder sb = new StringBuilder(\"Welcome\");\n        final int[] arr = {2};\n        sb.append(\" to Java\");\n        arr[0] += 5;\n        System.out.println(sb + \" \" + arr[0]);\n    }\n}\n",
    "language": "java",
    "options": [
      "Welcome to Java 7",
      "Welcome 7",
      "Welcome to Java 2",
      "The code does not compile"
    ],
    "answer": "Welcome to Java 7",
    "explanation": "A **final reference variable** cannot point to another object, but the object's inner state can still change, so append and the array update both work."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    public static void main(String[] args) {\n        int a = 5;\n        int b = 10;\n        int result = a++ + ++b;\n        System.out.println(result + \" \" + a + \" \" + b);\n    }\n}\n",
    "language": "java",
    "options": [
      "16 6 11",
      "17 6 11",
      "16 5 11",
      "15 6 10"
    ],
    "answer": "16 6 11",
    "explanation": "`a++` uses 5 and then increments a to 6, while `++b` increments b to 11 first, so the sum is 5 + 11 = **16**."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class X {\n    void showX() { System.out.print(\"X \"); }\n}\n\nclass Y extends X {\n    void showY() { System.out.print(\"Y \"); }\n}\n\nclass Z extends X {\n    void showZ() { System.out.print(\"Z \"); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Y y = new Y();\n        y.showX();\n        y.showY();\n        Z z = new Z();\n        z.showX();\n        z.showZ();\n    }\n}\n",
    "language": "java",
    "options": [
      "X Y X Z",
      "X Y Y Z",
      "Y X Z X",
      "X Y Z X"
    ],
    "answer": "X Y X Z",
    "explanation": "Both Y and Z inherit showX() from their common superclass X (**hierarchical inheritance**), so each object can call it."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "abstract class Base {\n    final void fun() { System.out.print(\"Welcome \"); }\n    static void tag() { System.out.print(\"Java\"); }\n}\n\nclass Derived extends Base {\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Derived d = new Derived();\n        d.fun();\n        Base.tag();\n    }\n}\n",
    "language": "java",
    "options": [
      "The code does not compile",
      "Java Welcome",
      "Java",
      "Welcome Java"
    ],
    "answer": "Welcome Java",
    "explanation": "An **abstract class** may contain final and static methods; Derived inherits the final method and the static one is called through the class name."
  },
  {
    "question": "Why does this code fail to compile?",
    "codeBlock": "class A {\n    final void m1() {\n        System.out.println(\"This is a method.\");\n    }\n}\n\nclass B extends A {\n    void m1() {\n        System.out.println(\"Overridden.\");\n    }\n}\n",
    "language": "java",
    "options": [
      "Class A has no constructor, so B cannot extend it",
      "Method m1() in class A must be declared static",
      "Class B must be declared abstract to extend A",
      "Class B overrides m1(), which is declared final in class A"
    ],
    "answer": "Class B overrides m1(), which is declared final in class A",
    "explanation": "A **final method** cannot be overridden by a subclass, so the compiler reports an error at B's m1()."
  }
];
