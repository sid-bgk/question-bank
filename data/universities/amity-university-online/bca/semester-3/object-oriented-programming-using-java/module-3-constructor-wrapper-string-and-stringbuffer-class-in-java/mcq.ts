import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A programmer keeps calling a setDim( ) method right after creating each object to set its dimensions. Why does Java provide constructors for this job?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Constructors are called once per class, not once per object",
      "Constructors can set values that methods cannot access",
      "Initialization is done automatically when the object is created",
      "Constructors run faster than ordinary methods"
    ],
    "answer": "Initialization is done automatically when the object is created",
    "explanation": "A **constructor** lets an object initialize itself at creation, so no separate call such as setDim( ) is needed."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Box {\n    int side;\n\n    void Box() {\n        side = 5;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box b = new Box();\n        System.out.println(b.side);\n    }\n}",
    "language": "java",
    "options": [
      "5",
      "0",
      "10",
      "null"
    ],
    "answer": "0",
    "explanation": "Because **void** is written before Box, this is an ordinary method, not a constructor. The class has only the default constructor, so side keeps its default value 0."
  },
  {
    "question": "A class Lamp has a constructor. At which moment does Java run it for the statement Lamp x = new Lamp();?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the reference x is first assigned to another variable",
      "Right after the object is created, before the new operator completes",
      "When the program finishes using the object",
      "When the first method of the object is called"
    ],
    "answer": "Right after the object is created, before the new operator completes",
    "explanation": "The **constructor** is called automatically immediately after the object is created, before new completes."
  },
  {
    "question": "Early programs in the module never defined a constructor, yet their objects were created and initialized without problems. What made this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The new operator copies fields from the class definition",
      "A default constructor with an empty body is called automatically",
      "The main method initializes every object it creates",
      "Java skips initialization when no constructor is written"
    ],
    "answer": "A default constructor with an empty body is called automatically",
    "explanation": "When no constructor is written, a **default constructor** with an empty body is called automatically."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Crate {\n    double w;\n    double h;\n    double d;\n\n    Crate() {\n        System.out.println(\"Building Crate\");\n        w = 2;\n        h = 3;\n        d = 4;\n    }\n\n    double volume() {\n        return w * h * d;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Crate c1 = new Crate();\n        Crate c2 = new Crate();\n        System.out.println(c1.volume() + c2.volume());\n    }\n}",
    "language": "java",
    "options": [
      "Building Crate\n48.0",
      "Building Crate\nBuilding Crate\n24.0",
      "48.0\nBuilding Crate\nBuilding Crate",
      "Building Crate\nBuilding Crate\n48.0"
    ],
    "answer": "Building Crate\nBuilding Crate\n48.0",
    "explanation": "The constructor runs once for each object created with **new**, so the message prints twice before the sum 24.0 + 24.0 is printed."
  },
  {
    "question": "For the declaration Table t; where Table is a class, what is t?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A Table object whose fields hold default values",
      "A constructor that will build a Table object",
      "A variable that can refer to a Table object but is not one",
      "A copy of the Table class stored in memory"
    ],
    "answer": "A variable that can refer to a Table object but is not one",
    "explanation": "Getting an object is a two-step process: the declared variable only **refers** to an object, and new must then allocate the object."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Box {\n    int size = 1;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box a1 = new Box();\n        Box a2 = a1;\n        a2.size = 9;\n        System.out.println(a1.size);\n    }\n}",
    "language": "java",
    "options": [
      "0",
      "10",
      "1",
      "9"
    ],
    "answer": "9",
    "explanation": "The assignment a2 = a1 copies the **reference**, not the object, so both variables refer to one Box and the change through a2 is seen through a1."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Box {\n    int size = 1;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box a1 = new Box();\n        Box a2 = a1;\n        a1 = null;\n        System.out.println(a2.size + \" \" + (a1 == null));\n    }\n}",
    "language": "java",
    "options": [
      "1 false",
      "0 true",
      "1 true",
      "null true"
    ],
    "answer": "1 true",
    "explanation": "Setting a1 to null only unhooks a1 from the object; a2 still refers to the original **object**, so its size is still 1."
  },
  {
    "question": "A programmer writes int count = 5; without new, but must write new for Table t = new Table(); What reason does the module give for treating primitive types differently?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are plain variables rather than objects, which is more efficient",
      "They are created by the constructor of the main class",
      "They are stored as references to hidden wrapper objects",
      "They need no memory because the compiler replaces them"
    ],
    "answer": "They are plain variables rather than objects, which is more efficient",
    "explanation": "Primitive types are implemented as normal variables, not objects, which lets Java handle them **more efficiently**."
  },
  {
    "question": "A program must create as many objects as the user asks for while it is running. Why can the new operator support this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It reuses one object and renames its reference each time",
      "It allocates memory for all objects when the class is compiled",
      "It allocates memory for an object during execution time",
      "It allocates memory only when the class has a constructor"
    ],
    "answer": "It allocates memory for an object during execution time",
    "explanation": "**new** allocates memory at run time, so a program can create as many or as few objects as needed."
  },
  {
    "question": "What happens when this program is compiled?",
    "codeBlock": "class Box {\n    int side = 4;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Box b;\n        b.side = 5;\n        System.out.println(b.side);\n    }\n}",
    "language": "java",
    "options": [
      "It compiles and prints 5",
      "Compilation fails because b was never given an object",
      "It compiles and prints 4",
      "It compiles, then throws NullPointerException when run"
    ],
    "answer": "Compilation fails because b was never given an object",
    "explanation": "A declaration such as Box b; only creates a reference. Using it before **new** assigns an object is a compile-time error."
  },
  {
    "question": "In the universal form class-var = new classname( ); what do the parentheses after the class name stand for?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The constructor of the class",
      "The list of fields of the class",
      "The memory address of the object",
      "The return type of the class"
    ],
    "answer": "The constructor of the class",
    "explanation": "The class name followed by parentheses defines the **constructor** for the class."
  },
  {
    "question": "A Table class has a constructor that always sets the size 10 by 10 by 10. The programmer now needs tables of many different sizes. What does the module suggest?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Create one class per table size",
      "Add parameters to the constructor",
      "Declare the constructor with a return type",
      "Remove the constructor and use defaults"
    ],
    "answer": "Add parameters to the constructor",
    "explanation": "A **parameterized constructor** receives the dimensions when new creates the object, so each Table can differ."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Table {\n    double width;\n\n    Table(double w) {\n        this.width = w;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Table t1 = new Table(1);\n        Table t2 = new Table(4);\n        System.out.println(t1.width + \" \" + t2.width);\n    }\n}",
    "language": "java",
    "options": [
      "1.0 4.0",
      "0.0 0.0",
      "4.0 4.0",
      "1.0 1.0"
    ],
    "answer": "1.0 4.0",
    "explanation": "Inside the constructor, **this** always refers to the object being built, so each Table stores its own width."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Item {\n    int num;\n    String name;\n    double price;\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Item it = new Item();\n        System.out.println(it.num + \" \" + it.name + \" \" + it.price);\n    }\n}",
    "language": "java",
    "options": [
      "0 null 0.0",
      "0 0 0.0",
      "0 empty 0.0",
      "null null null"
    ],
    "answer": "0 null 0.0",
    "explanation": "The **default constructor** gives fields the default values 0, null, etc. according to their type."
  },
  {
    "question": "Why does this program fail to compile?",
    "codeBlock": "class Base {\n    Base() {\n        System.out.println(\"Base\");\n    }\n}\n\nclass Derived extends Base {\n    Derived() {\n        System.out.println(\"Derived\");\n        super();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Derived();\n    }\n}",
    "language": "java",
    "options": [
      "Base has no constructor that super( ) could call",
      "A subclass constructor may not print any output",
      "super( ) cannot be used in a class that extends another",
      "super( ) is not the first statement in the Derived constructor"
    ],
    "answer": "super( ) is not the first statement in the Derived constructor",
    "explanation": "A call to **super( )** must be the first statement executed in a subclass constructor."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Box {\n    Box() {\n        this(2);\n        System.out.println(\"no-arg\");\n    }\n\n    Box(int s) {\n        this(s, s);\n        System.out.println(\"one-arg \" + s);\n    }\n\n    Box(int w, int h) {\n        System.out.println(\"two-arg \" + w + \" \" + h);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Box();\n    }\n}",
    "language": "java",
    "options": [
      "one-arg 2\ntwo-arg 2 2\nno-arg",
      "no-arg\ntwo-arg 2 2\none-arg 2",
      "two-arg 2 2\none-arg 2\nno-arg",
      "no-arg\none-arg 2\ntwo-arg 2 2"
    ],
    "answer": "two-arg 2 2\none-arg 2\nno-arg",
    "explanation": "Each **this(...)** call runs another constructor of the same class first, so the innermost constructor finishes first and the outer ones continue afterwards."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Pack {\n    Pack() {\n        System.out.println(\"no-arg\");\n    }\n\n    Pack(int n) {\n        System.out.println(\"size \" + n);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Pack();\n        new Pack(4);\n    }\n}",
    "language": "java",
    "options": [
      "no-arg\nsize 4",
      "size 4\nsize 4",
      "no-arg\nno-arg",
      "size 4\nno-arg"
    ],
    "answer": "no-arg\nsize 4",
    "explanation": "The values given to **new** are passed to the constructor, so the constructor whose parameters match is the one that runs."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class P {\n    P() {\n        System.out.println(\"P\");\n    }\n}\n\nclass Q extends P {\n    Q() {\n        this(1);\n        System.out.println(\"Q()\");\n    }\n\n    Q(int x) {\n        System.out.println(\"Q(int)\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Q();\n    }\n}",
    "language": "java",
    "options": [
      "Q()\nQ(int)\nP",
      "P\nQ()\nQ(int)",
      "Q(int)\nP\nQ()",
      "P\nQ(int)\nQ()"
    ],
    "answer": "P\nQ(int)\nQ()",
    "explanation": "Q() delegates with this(1) to Q(int), whose implicit super( ) runs the superclass constructor **P** first; then Q(int) finishes and Q() continues."
  },
  {
    "question": "A class Cube has constructors Cube( ) and Cube(int side). Which phrase names the constructor that has no parameters?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Instance constructor",
      "Default constructor",
      "Parameterized constructor",
      "Derived constructor"
    ],
    "answer": "Default constructor",
    "explanation": "A constructor with no parameter is the **default constructor**, also called a no-argument constructor."
  },
  {
    "question": "Class B extends class A and both have constructors. A student states that A's constructor runs after B's body because B is the object being created. Why is this wrong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A superclass constructor is skipped when the subclass has its own",
      "A subclass needs no initialization of its own",
      "A superclass knows nothing of its subclasses, so its initialization must run first",
      "A subclass constructor only starts after the program has finished"
    ],
    "answer": "A superclass knows nothing of its subclasses, so its initialization must run first",
    "explanation": "Because a superclass has no information about any subclass, its initialization may be a prerequisite for the subclass, so it must be executed first."
  },
  {
    "question": "The Table constructor is rewritten with this.width = w; this.height = h; this.depth = d; instead of width = w; height = h; depth = d; How does the new version behave?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It creates a copy of the object before setting the dimensions",
      "It sets the dimensions of every Table object at the same time",
      "Exactly like the earlier version, with a redundant but correct use of this",
      "It fails to compile because this is not allowed in constructors"
    ],
    "answer": "Exactly like the earlier version, with a redundant but correct use of this",
    "explanation": "In this constructor **this** refers to the invoking object, so the new version operates exactly like the earlier one."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "Integer x = 100;\n++x;\nInteger b = x + (x / 3);\nint i = x - 1;\nSystem.out.println(x + \" \" + b + \" \" + i);",
    "language": "java",
    "options": [
      "101 135 100",
      "101 134 101",
      "100 133 99",
      "101 134 100"
    ],
    "answer": "101 134 100",
    "explanation": "x is unboxed, incremented to **101** and reboxed. Then 101 + (101 / 3) uses integer division: 101 + 33 = **134**, and i is 101 - 1 = 100."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "byte[] ascii = {65, 66, 67, 68, 69, 70};\nString s = new String(ascii, 2, 3);\nSystem.out.println(s);",
    "language": "java",
    "options": [
      "CDE",
      "ABC",
      "BCD",
      "CDEF"
    ],
    "answer": "CDE",
    "explanation": "The constructor takes the start index (2) and the number of bytes (3), so bytes 67, 68, 69 are converted to the characters **CDE**."
  },
  {
    "question": "How many times is the condition true when this loop runs?",
    "codeBlock": "char[] x = {'m', '7', 'M', ' ', 'k', '4'};\nint count = 0;\nfor (int y = 0; y < x.length; y++) {\n    if (Character.isDigit(x[y]) || Character.isUpperCase(x[y])) {\n        count++;\n    }\n}\nSystem.out.println(count);",
    "language": "java",
    "options": [
      "2",
      "3",
      "5",
      "4"
    ],
    "answer": "3",
    "explanation": "'7' and '4' are digits and 'M' is an uppercase letter, so **3** elements satisfy the test; 'm', 'k' and the space satisfy neither."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "char a = 88;\na++;\nSystem.out.println(a + \" \" + (a + 1));",
    "language": "java",
    "options": [
      "Y Y",
      "89 90",
      "X 89",
      "Y 90"
    ],
    "answer": "Y 90",
    "explanation": "A char is a 16-bit Unicode value that can be used with integer operators. 88 is 'X', a++ makes it 89 which is **'Y'**, and a + 1 is an int, 90."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "Boolean flag = true;\nint n = 0;\nwhile (flag) {\n    n++;\n    if (n == 3) {\n        flag = false;\n    }\n}\nSystem.out.println(n);",
    "language": "java",
    "options": [
      "3",
      "2",
      "The code does not compile",
      "0"
    ],
    "answer": "3",
    "explanation": "The Boolean object is **auto-unboxed** to boolean in the while condition, and assigning false autoboxes. The loop stops after n reaches 3."
  },
  {
    "question": "A programmer wants to keep primitive int values in a Java collection. Why must the values be wrapped first?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Wrapper classes make int values larger so they fit in a collection",
      "Collections convert every value to String before storing it",
      "Primitive types cannot be declared inside a class",
      "Collections can store only objects, not primitive types"
    ],
    "answer": "Collections can store only objects, not primitive types",
    "explanation": "**Wrapper classes** let primitives be treated as objects, which collections require."
  },
  {
    "question": "An Integer object named a holds 65. Which call returns its value as a double?",
    "codeBlock": "",
    "language": "",
    "options": [
      "a.intValue()",
      "a.floatValue()",
      "Double.charValue(a)",
      "a.doubleValue()"
    ],
    "answer": "a.doubleValue()",
    "explanation": "The abstract class **Number** defines doubleValue(), intValue(), floatValue() and similar methods that every numeric wrapper provides; doubleValue() always returns a double."
  },
  {
    "question": "Which statement is an example of autoboxing in Java?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Integer a = a.intValue();",
      "int x = a.intValue();",
      "Integer a = 30;",
      "int x = a;"
    ],
    "answer": "Integer a = 30;",
    "explanation": "Assigning a primitive value to a wrapper reference makes Java construct the object automatically. The other statements extract a value, which is unboxing."
  },
  {
    "question": "A method is declared as static int f(Integer b) { return b; } and is called as f(30). What conversions occur?",
    "codeBlock": "",
    "language": "",
    "options": [
      "30 is auto-unboxed when passed, and b is autoboxed when returned",
      "Compilation fails because int and Integer are different types",
      "No conversion occurs because 30 is a literal",
      "30 is autoboxed when passed, and b is auto-unboxed when returned"
    ],
    "answer": "30 is autoboxed when passed, and b is auto-unboxed when returned",
    "explanation": "Autoboxing and unboxing also occur when an argument is passed to a method or a value is returned from it."
  },
  {
    "question": "A String object s holds \"java\". Calling an operation that produces an uppercase version of the text leaves s unchanged. Why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "String objects cannot be altered, so a new String holds the changes",
      "Java stores string constants in a read-only memory region",
      "The changes are applied after the program ends",
      "The operation works on a copy only when s is declared final"
    ],
    "answer": "String objects cannot be altered, so a new String holds the changes",
    "explanation": "Strings are **immutable**: each modified version is a new String object and the original stays unaltered. StringBuffer and StringBuilder are the changeable options."
  },
  {
    "question": "Why does Java use a 16-bit char type, unlike the 8-bit char of C and C++?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It lets a char hold two ASCII characters at once",
      "It was chosen because ASCII needs more than 8 bits",
      "It stores negative character codes as well as positive ones",
      "It uses Unicode, which can represent characters of all human languages"
    ],
    "answer": "It uses Unicode, which can represent characters of all human languages",
    "explanation": "Java's char is a **16-bit Unicode** value so code can be written for worldwide use. There are no negative chars, and ASCII still covers 0 to 127."
  },
  {
    "question": "A char literal must hold the newline character or the single-quote character itself. How is this done?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By declaring the variable as Character instead of char",
      "With an escape sequence such as '\\n' or '\\''",
      "By using a String constructor with a byte array",
      "By typing the character directly between the single quotes"
    ],
    "answer": "With an escape sequence such as '\\n' or '\\''",
    "explanation": "Characters that cannot be entered straight inside the quotes are written with **escape sequences**."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String a = \"four: \" + 2 + 2;\n        String b = 2 + 2 + \" four\";\n        System.out.println(a + \" | \" + b);\n    }\n}\n",
    "language": "java",
    "options": [
      "four: 4 | 22 four",
      "four: 22 | 4 four",
      "four: 4 | 4 four",
      "four: 22 | 22 four"
    ],
    "answer": "four: 22 | 4 four",
    "explanation": "Concatenation is evaluated left to right. In `\"four: \" + 2 + 2` each 2 is joined as text, giving `four: 22`, but in `2 + 2 + \" four\"` the integer addition happens first."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String a = \"Welcome\";\n        String b = new String(a);\n        System.out.println((a == b) + \" \" + a.equals(b) + \" \" + b.equals(\"Welcome\"));\n    }\n}\n",
    "language": "java",
    "options": [
      "false false true",
      "true false false",
      "false true true",
      "true true true"
    ],
    "answer": "false true true",
    "explanation": "`==` compares the two object references, and `new String(a)` creates a distinct object, so it is false. `equals()` compares the characters, so both `equals` calls are true."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String a = \"Now\";\n        String b = \"aid\";\n        System.out.println((a.compareTo(b) < 0) + \" \" + (a.compareToIgnoreCase(b) < 0));\n    }\n}\n",
    "language": "java",
    "options": [
      "false true",
      "true false",
      "true true",
      "false false"
    ],
    "answer": "true false",
    "explanation": "`compareTo()` is case-sensitive and uppercase `N` has a lower character value than lowercase `a`, so \"Now\" is less than \"aid\". With `compareToIgnoreCase()` \"now\" comes after \"aid\"."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String s = \"banana\";\n        System.out.println(s.indexOf('a') + \" \" + s.lastIndexOf('a') + \" \" + s.indexOf(\"nan\") + \" \" + s.indexOf('a', 2));\n    }\n}\n",
    "language": "java",
    "options": [
      "1 5 2 1",
      "1 5 2 3",
      "0 5 2 2",
      "1 4 2 3"
    ],
    "answer": "1 5 2 3",
    "explanation": "In \"banana\" the first `a` is at index 1 and the last at index 5. `indexOf(\"nan\")` is 2, and `indexOf('a', 2)` searches from index 2 onward and finds index 3."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String s = \"Java\";\n        s.concat(\" SE\");\n        s.replace('a', 'o');\n        String t = s.replace('a', 'o');\n        System.out.println(s + \" \" + t);\n    }\n}\n",
    "language": "java",
    "options": [
      "Jovo Jovo",
      "Java SE Jovo",
      "Java Java",
      "Java Jovo"
    ],
    "answer": "Java Jovo",
    "explanation": "A String cannot be changed, so `concat()` and `replace()` return new strings. The result of `concat()` is discarded and `s` still holds \"Java\"; only `t` holds the replaced copy."
  },
  {
    "question": "Which statement describes this code?",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String s = \"Hello\";\n        String t = s.replace(\"l\", 'w');\n        System.out.println(t);\n    }\n}\n",
    "language": "java",
    "options": [
      "It compiles and prints Hewwo as the result",
      "It does not compile, since replace() has no String and char form",
      "It compiles but throws an exception at run time",
      "It compiles and prints Hello, since strings are immutable"
    ],
    "answer": "It does not compile, since replace() has no String and char form",
    "explanation": "`replace()` has two forms: two `char` arguments, or two `CharSequence` arguments. Mixing a `String` with a `char` matches neither form."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String a = String.valueOf(12) + 3;\n        String b = \"\" + (12 + 3);\n        System.out.println(a + \" \" + b);\n    }\n}\n",
    "language": "java",
    "options": [
      "123 15",
      "123 123",
      "15 15",
      "15 123"
    ],
    "answer": "123 15",
    "explanation": "`String.valueOf(12)` gives the string \"12\", so `+ 3` concatenates to \"123\". In the second expression the parentheses force integer addition first, giving 15."
  },
  {
    "question": "A class overrides `toString()`. What does `String.valueOf(obj)` return for an object of that class?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A string made only of the class name",
      "The result of calling the object's toString() method",
      "The length of the string in the object",
      "The default memory address of the object"
    ],
    "answer": "The result of calling the object's toString() method",
    "explanation": "For objects, `valueOf()` calls **toString()**, so overriding it controls the string that appears in `print()`, `println()` and concatenation."
  },
  {
    "question": "Which method checks whether a specific region of one string matches a specific region of another string, with an overloaded form that can ignore case?",
    "codeBlock": "",
    "language": "",
    "options": [
      "startsWith()",
      "contentEquals()",
      "subSequence()",
      "regionMatches()"
    ],
    "answer": "regionMatches()",
    "explanation": "**regionMatches()** compares a definite region inside a string with a region in another string, and one overload takes an `ignoreCase` flag."
  },
  {
    "question": "In a sorting routine, `x.compareTo(y)` returns a negative number. What does this tell the program?",
    "codeBlock": "",
    "language": "",
    "options": [
      "x comes after y in dictionary order",
      "x and y contain the same characters",
      "x comes before y in dictionary order",
      "x is longer than y"
    ],
    "answer": "x comes before y in dictionary order",
    "explanation": "A value less than zero means the invoking string is less than the argument, which means it comes earlier in dictionary order. Zero means equal."
  },
  {
    "question": "A program reads the line `red,green,blue` and needs the three colours as an array of strings. Which String method does this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "codePointCount()",
      "concat()",
      "split()",
      "trim()"
    ],
    "answer": "split()",
    "explanation": "**split(String regExp)** decomposes the invoking string into parts delimited by the regular expression and returns them in an array."
  },
  {
    "question": "Which method returns a string in which every substring matching a regular expression is replaced by a new string?",
    "codeBlock": "",
    "language": "",
    "options": [
      "replaceAll()",
      "replaceFirst()",
      "contains()",
      "concat()"
    ],
    "answer": "replaceAll()",
    "explanation": "**replaceAll(String regExp, String newStr)** replaces all matching substrings, whereas `replaceFirst()` replaces only the first match."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "StringBuffer a = new StringBuffer();\nStringBuffer b = new StringBuffer(\"Welcome\");\nSystem.out.println(a.capacity() + \" \" + b.length() + \" \" + b.capacity());",
    "language": "java",
    "options": [
      "16 7 7",
      "0 7 7",
      "16 7 16",
      "16 7 23"
    ],
    "answer": "16 7 23",
    "explanation": "A no-argument **StringBuffer** reserves room for 16 characters. A String argument sets the contents (length 7) and adds 16 more, so the capacity is 23."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "StringBuffer sb = new StringBuffer(\"abcdef\");\nsb.replace(1, 3, \"XYZ\");\nSystem.out.println(sb);",
    "language": "java",
    "options": [
      "aXYZdef",
      "XYZbcdef",
      "aXYZef",
      "aXYZcdef"
    ],
    "answer": "aXYZdef",
    "explanation": "**replace(start, end, str)** replaces the characters from index start through end-1, so only 'b' and 'c' are replaced by XYZ."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "StringBuffer sb = new StringBuffer(\"Hello\");\nsb.setLength(2);\nsb.append(\"!\");\nSystem.out.println(sb + \" \" + sb.length());",
    "language": "java",
    "options": [
      "Hello! 6",
      "He! 3",
      "He 2",
      "He!llo 6"
    ],
    "answer": "He! 3",
    "explanation": "**setLength(2)** discards the characters beyond the new length, leaving \"He\". Appending \"!\" gives \"He!\" with length 3."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "StringBuffer a = new StringBuffer(\"x\");\nStringBuffer b = a.append(\"y\");\nb.append(\"z\");\nSystem.out.println(a + \" \" + (a == b));",
    "language": "java",
    "options": [
      "x false",
      "xyz true",
      "xyz false",
      "xy true"
    ],
    "answer": "xyz true",
    "explanation": "**append()** modifies the calling object and returns that same buffer, so a and b refer to one object and both appends are visible through a."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "StringBuffer sb = new StringBuffer(\"abcdef\");\nsb.insert(2, \"XY\");\nsb.delete(0, 1);\nsb.reverse();\nSystem.out.println(sb);",
    "language": "java",
    "options": [
      "fedcYXba",
      "fdcYXb",
      "fdcXYb",
      "fedcYXb"
    ],
    "answer": "fedcYXb",
    "explanation": "insert gives abXYcdef, delete(0, 1) removes only the character at index 0 giving bXYcdef, and **reverse()** turns it into fedcYXb."
  },
  {
    "question": "This code does not compile. What is the reason?",
    "codeBlock": "String s = \"abc\";\ns.append(\"d\");\nSystem.out.println(s);",
    "language": "java",
    "options": [
      "append() works only on char values",
      "String is immutable and has no append() method",
      "append() accepts only int arguments",
      "A String must be created with new first"
    ],
    "answer": "String is immutable and has no append() method",
    "explanation": "**String** objects cannot be changed in place, and append() belongs to the mutable **StringBuffer** class."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "String s = \"Java\";\nint h1 = s.hashCode();\ns = s + \"tpoint\";\nStringBuffer b = new StringBuffer(\"Java\");\nint h2 = b.hashCode();\nb.append(\"tpoint\");\nSystem.out.println((h1 == s.hashCode()) + \" \" + (h2 == b.hashCode()));",
    "language": "java",
    "options": [
      "true false",
      "false false",
      "true true",
      "false true"
    ],
    "answer": "false true",
    "explanation": "Concatenating to a **String** creates a new object with different content, so its hash code changes. A **StringBuffer** is modified in place, so it is the same object and keeps its hash code."
  },
  {
    "question": "A program must add many small strings to one text after the StringBuffer has been created. What should the developer call first to avoid repeated reallocation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "setLength() with the expected size",
      "ensureCapacity() with the expected size",
      "trimToSize() on the empty buffer",
      "reverse() before appending"
    ],
    "answer": "ensureCapacity() with the expected size",
    "explanation": "**ensureCapacity()** pre-assigns room in the buffer, which helps when many small strings will be added. setLength() changes the contents, not the reserved room."
  },
  {
    "question": "A StringBuffer holds 5 characters in a buffer of capacity 21. What does trimToSize() do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reduces the buffer so it exactly fits the current contents",
      "Removes characters beyond index 5 only",
      "Deletes the 16 unused characters from the text",
      "Sets the length of the buffer to 21"
    ],
    "answer": "Reduces the buffer so it exactly fits the current contents",
    "explanation": "**trimToSize()** shrinks the character buffer to fit the current contents, so the capacity matches the length."
  },
  {
    "question": "What does the compiler do when it meets the + operator on String objects?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Uses a StringBuffer, calls append(), then toString() to get a String back",
      "Changes the String objects into mutable objects permanently",
      "Calls ensureCapacity() on each String",
      "Calls insert() at index 0 of the first String"
    ],
    "answer": "Uses a StringBuffer, calls append(), then toString() to get a String back",
    "explanation": "Java converts + on Strings into **append()** calls on a StringBuffer and then calls toString() to produce a constant String."
  },
  {
    "question": "Which pair correctly describes the buffer and capacity of a StringBuffer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Buffer is the storage holding the characters; capacity is the size of that storage",
      "Buffer is the number of characters stored; capacity is the storage itself",
      "Buffer is the size of the storage; capacity is the number of characters",
      "Buffer is the first constructor argument; capacity is always 16"
    ],
    "answer": "Buffer is the storage holding the characters; capacity is the size of that storage",
    "explanation": "The buffer is the storage, **capacity** is its size, and **length** is how many characters it currently holds."
  },
  {
    "question": "Why does the StringBuffer(String str) constructor reserve 16 extra characters beyond the string's length?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The extra room stores the null character that ends each string",
      "Memory must always be allocated in blocks of 16",
      "The extra room makes the String argument mutable",
      "Reallocation is expensive, so extra room lowers the number of reallocations"
    ],
    "answer": "Reallocation is expensive, so extra room lowers the number of reallocations",
    "explanation": "Extra space means fewer **reallocations**, which cost time and can fragment memory."
  },
  {
    "question": "Which method converts a primitive value such as an int into its String representation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "String.format()",
      "String.toString()",
      "String.convert()",
      "String.valueOf()"
    ],
    "answer": "String.valueOf()",
    "explanation": "**valueOf()** converts primitives or objects into their string representations."
  }
];
