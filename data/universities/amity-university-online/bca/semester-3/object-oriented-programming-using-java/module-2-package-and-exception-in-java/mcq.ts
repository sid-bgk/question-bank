import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "What does this program print?",
    "codeBlock": "import static java.lang.System.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        out.print(\"Java\");\n        out.println(\" \" + 5 + 3);\n    }\n}\n",
    "language": "java",
    "options": [
      "Java 53",
      "Java 8",
      "Compile-time error",
      "Java 5 3"
    ],
    "answer": "Java 53",
    "explanation": "The **static import** makes `out` usable without the class name. After the string, `+` concatenates, so 5 and 3 are appended as text."
  },
  {
    "question": "This program is meant to print a message using the short name `out`, but it fails to compile. What is the cause?",
    "codeBlock": "import java.lang.System.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        out.println(\"Welcome to Java\");\n    }\n}\n",
    "language": "java",
    "options": [
      "The class needs a package statement before the import",
      "The import lacks the static keyword, so out is not imported",
      "The java.lang package must be imported with an explicit class name",
      "The out field of System is private, so it cannot be imported"
    ],
    "answer": "The import lacks the static keyword, so out is not imported",
    "explanation": "Members can be used without the class name only through **import static**; a plain import of `java.lang.System.*` does not bring in the static field `out`."
  },
  {
    "question": "What happens when this program is compiled?",
    "codeBlock": "class A {\n    private void display() {\n        System.out.println(\"Welcome to Java\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        A obj = new A();\n        obj.display();\n    }\n}\n",
    "language": "java",
    "options": [
      "It compiles but throws an exception at run time",
      "It compiles and prints Welcome to Java",
      "It compiles and prints nothing",
      "Compile-time error: display() has private access in A"
    ],
    "answer": "Compile-time error: display() has private access in A",
    "explanation": "A **private** member is visible only inside its own class, so class `Main` cannot call `display()` even in the same file."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Account {\n    private double balance;\n\n    Account(double balance) {\n        this.balance = balance;\n    }\n\n    boolean richerThan(Account other) {\n        return balance > other.balance;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Account a = new Account(50.5);\n        Account b = new Account(20);\n        System.out.println(a.richerThan(b) + \" \" + b.richerThan(a));\n    }\n}\n",
    "language": "java",
    "options": [
      "true true",
      "false true",
      "true false",
      "Compile-time error"
    ],
    "answer": "true false",
    "explanation": "Code inside class `Account` may read the **private** field of any `Account` object, including `other`, because private means visible within the class."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "import static java.lang.Math.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(sqrt(16.0) + max(2, 5));\n    }\n}",
    "language": "java",
    "options": [
      "9",
      "9.0",
      "21.0",
      "4.05"
    ],
    "answer": "9.0",
    "explanation": "The **static import** brings `sqrt` and `max` in without the class name. sqrt(16.0) is 4.0 and max(2, 5) is 5, so the sum is the double 9.0."
  },
  {
    "question": "Both classes are in the same package. What does this program print?",
    "codeBlock": "class Base {\n    private int a = 1;\n    protected int b = 2;\n    int c = 3;\n    public int d = 4;\n}\n\nclass Sub extends Base {\n    int total() {\n        return b + c + d;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Sub().total());\n    }\n}\n",
    "language": "java",
    "options": [
      "10",
      "Compile-time error",
      "6",
      "9"
    ],
    "answer": "9",
    "explanation": "A subclass in the same package sees protected, default and public members of its parent, but not **private** ones, so it adds 2 + 3 + 4."
  },
  {
    "question": "A hospital system needs two classes both named Employee, one for the cse staff and one for the ee staff. What allows this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Importing both classes with static import",
      "Placing each class in a different package",
      "Declaring one of the classes as protected",
      "Saving both classes in the default package"
    ],
    "answer": "Placing each class in a different package",
    "explanation": "A package forms a **namespace**, so `Hospital.staff.cse.Employee` and `Hospital.staff.ee.Employee` do not clash."
  },
  {
    "question": "A source file contains classes but no package statement. Where do its classes go?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Nowhere, because the file will not compile",
      "Into the default package, which has no name",
      "Into a package named after the file",
      "Into the java.lang package"
    ],
    "answer": "Into the default package, which has no name",
    "explanation": "Without a package statement the classes join the **default package**, which is fine for short samples but awkward for real applications."
  },
  {
    "question": "A class is declared with the statement `package school.dept.math;`. How must its .class file be stored?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In directory school, inside dept, inside math, with math on CLASSPATH",
      "In one directory literally named school.dept.math, placed anywhere on disk",
      "In any directory, provided the .class file name matches the class name",
      "In directory math, inside dept, inside school, with the parent of school on CLASSPATH"
    ],
    "answer": "In directory math, inside dept, inside school, with the parent of school on CLASSPATH",
    "explanation": "Package names and directories are linked: each name is a directory nested in the one before it, and the top directory must be reachable through **CLASSPATH**."
  },
  {
    "question": "A class Report is in package billing. Standing in the directory above billing, which command runs it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "java Report",
      "java billing.Report",
      "java billing Report",
      "java Report.billing"
    ],
    "answer": "java billing.Report",
    "explanation": "A class that belongs to a package cannot be executed by its simple name; it must be **qualified with its package name**."
  },
  {
    "question": "Which setting tells the Application ClassLoader where to find user-defined .class files and JAR files?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The import keyword",
      "The package statement",
      "CLASSPATH",
      "PATH"
    ],
    "answer": "CLASSPATH",
    "explanation": "**CLASSPATH** is used by the Application ClassLoader to find and load .class files; PATH is used by the operating system for executable files."
  },
  {
    "question": "The CLASSPATH variable points to a library folder, but a developer runs java with the -cp option naming a different folder. Which folder is searched?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both folders, in the order the system finds them",
      "Only the current directory, because -cp resets it",
      "The folder in the CLASSPATH variable, because it is set permanently",
      "The folder named by -cp, because the option overrides the variable"
    ],
    "answer": "The folder named by -cp, because the option overrides the variable",
    "explanation": "The command-line option **-cp** changes the default CLASSPATH value for that run, so the variable is overridden."
  },
  {
    "question": "A class has `import school.*;` and tries to use class Computer, which is declared in the sub-package school.lab. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Computer is accessible, because school.* covers every nested package",
      "Computer is not accessible, because the wildcard does not cover sub-packages",
      "Computer is accessible only if the code uses static import",
      "Computer is accessible only if it is declared protected"
    ],
    "answer": "Computer is not accessible, because the wildcard does not cover sub-packages",
    "explanation": "`packagename.*` makes the classes and interfaces of that package available, but the classes inside its **sub-packages** are not."
  },
  {
    "question": "Which list orders the access specifiers from most restrictive to least restrictive?",
    "codeBlock": "",
    "language": "",
    "options": [
      "private, protected, default, public",
      "default, private, protected, public",
      "public, protected, default, private",
      "private, default, protected, public"
    ],
    "answer": "private, default, protected, public",
    "explanation": "**Default** gives more convenience than private but is more restrictive than protected and public."
  },
  {
    "question": "To which program element can the protected access specifier NOT be applied?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A constructor",
      "A class",
      "A method",
      "A data member"
    ],
    "answer": "A class",
    "explanation": "**Protected** can be used on data members, methods and constructors, but not on a class."
  },
  {
    "question": "What does an interface specify about a class?",
    "codeBlock": "",
    "language": "",
    "options": [
      "How the class stores its instance variables",
      "How the class constructs its objects",
      "What the class must do, without saying how it does it",
      "Which superclass the class must extend"
    ],
    "answer": "What the class must do, without saying how it does it",
    "explanation": "An **interface** separates what a class must do from how it does it; each implementing class supplies its own details."
  },
  {
    "question": "Why does this code fail to compile?",
    "codeBlock": "interface Limits {\n    int MAX = 10;\n}\n\nclass Gate implements Limits {\n    void change() {\n        MAX = 20;\n    }\n}",
    "language": "java",
    "options": [
      "MAX is private to the interface, so Gate cannot see it",
      "Gate must declare its own MAX before using the name",
      "MAX is implicitly final and static, so the implementing class cannot assign to it",
      "MAX is not initialised, so the interface is invalid"
    ],
    "answer": "MAX is implicitly final and static, so the implementing class cannot assign to it",
    "explanation": "Variables in an interface are implicitly **final** and **static**, so an implementing class cannot change them."
  },
  {
    "question": "A class implements an interface but declares the implementing method without any access modifier. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A compile-time error, because the method must also be declared static",
      "The program compiles, and the method gets default package access",
      "The program compiles, but the method cannot be called through an interface reference",
      "A compile-time error, because methods implementing an interface must be declared public"
    ],
    "answer": "A compile-time error, because methods implementing an interface must be declared public",
    "explanation": "Interface methods are implicitly public, so the implementing method must be declared **public**."
  },
  {
    "question": "In the code, which statement causes a compile-time error?",
    "codeBlock": "interface Printer {\n    void print();\n}\n\nclass Laser implements Printer {\n    public void print() {\n        System.out.println(\"printing\");\n    }\n\n    public void clean() {\n        System.out.println(\"cleaning\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Laser l = new Laser();\n        Printer p = l;\n        p.print();\n        p.clean();\n        l.clean();\n    }\n}",
    "language": "java",
    "options": [
      "l.clean();",
      "p.print();",
      "Printer p = l;",
      "p.clean();"
    ],
    "answer": "p.clean();",
    "explanation": "A reference of the **interface type** only knows the methods declared in the interface, so `clean()` cannot be called through `p`."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "interface Callback {\n    void call(int p);\n}\n\nclass Client implements Callback {\n    public void call(int p) {\n        System.out.println(\"Client \" + p);\n    }\n}\n\nclass Squarer implements Callback {\n    public void call(int p) {\n        System.out.println(\"Squared \" + (p * p));\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Callback[] arr = { new Client(), new Squarer(), new Client() };\n        for (int i = 0; i < arr.length; i++) {\n            arr[i].call(i + 2);\n        }\n    }\n}",
    "language": "java",
    "options": [
      "Client 1 Squared 4 Client 3",
      "Client 2 Squared 9 Client 4",
      "Client 2 Squared 6 Client 4",
      "Client 2 Squared 4 Client 4"
    ],
    "answer": "Client 2 Squared 9 Client 4",
    "explanation": "The version of `call` that runs depends on the **object** the reference holds at run time: element 1 is a Squarer called with 3, giving 9."
  },
  {
    "question": "Class C implements interface B, which extends interface A. The code does not compile. What is missing?",
    "codeBlock": "interface A {\n    void x();\n}\n\ninterface B extends A {\n    void y();\n}\n\nclass C implements B {\n    public void y() {\n        System.out.println(\"y\");\n    }\n}",
    "language": "java",
    "options": [
      "A declaration of y() inside interface A",
      "An implementation of x() declared in A",
      "The keyword extends in the header of class C",
      "An implementation of main() inside interface B"
    ],
    "answer": "An implementation of x() declared in A",
    "explanation": "A class implementing an interface must implement every method declared in it, including those **inherited from other interfaces**."
  },
  {
    "question": "Which keyword lets one interface inherit the characteristics of another interface?",
    "codeBlock": "",
    "language": "",
    "options": [
      "extends",
      "super",
      "implements",
      "inherits"
    ],
    "answer": "extends",
    "explanation": "An interface inherits another interface with **extends**, the same declaration as for inheriting classes; a class uses **implements**."
  },
  {
    "question": "Which statement correctly compares the methods of an interface and an abstract class?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An interface can have abstract and non-abstract methods, while an abstract class has only abstract methods",
      "Both can have only abstract methods",
      "An abstract class can have abstract and non-abstract methods, while an interface has only abstract methods",
      "Both can have abstract and non-abstract methods in equal measure"
    ],
    "answer": "An abstract class can have abstract and non-abstract methods, while an interface has only abstract methods",
    "explanation": "An **abstract class** may include methods with a body; an interface method declaration has no implementation."
  },
  {
    "question": "A method accepts a parameter whose type is an interface. Later, a new class implementing that interface is written and passed to the method. What happens?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The method works only if the new class declares extra members",
      "The method must be recompiled, because the compiler fixes the called version",
      "The method works with it, because the version to execute is searched at run time",
      "The method works only if the new class extends the same superclass as the others"
    ],
    "answer": "The method works with it, because the version to execute is searched at run time",
    "explanation": "Calls through an interface reference are resolved at **run time**, so classes created later than the calling code can still be used."
  },
  {
    "question": "A Dog class and a Robot class share no superclass, but both must be usable through one common type. Which design fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Move the shared methods up into a common superclass of both",
      "Declare the shared methods as static in both classes",
      "Make both classes implement the same interface",
      "Make Robot extend Dog"
    ],
    "answer": "Make both classes implement the same interface",
    "explanation": "Interfaces sit in a different hierarchy from classes, so **unrelated classes** can implement an equivalent interface."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "interface Flyer {\n    String fly();\n}\n\ninterface Swimmer {\n    String swim();\n}\n\nclass Duck implements Flyer, Swimmer {\n    public String fly() {\n        return \"flying\";\n    }\n\n    public String swim() {\n        return \"swimming\";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Duck d = new Duck();\n        Flyer f = d;\n        Swimmer s = d;\n        System.out.println(f.fly() + \" \" + s.swim());\n    }\n}",
    "language": "java",
    "options": [
      "flying",
      "swimming flying",
      "compile error, because a class cannot implement two interfaces",
      "flying swimming"
    ],
    "answer": "flying swimming",
    "explanation": "One class can implement **any number of interfaces**, and the same object can be referenced through either interface type."
  },
  {
    "question": "An interface is declared without any access specifier. Where can it be used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By any code in any package",
      "Only by classes that implement it, in any package",
      "Only by members of its own package",
      "Only by classes in the same file"
    ],
    "answer": "Only by members of its own package",
    "explanation": "With no access specifier the interface gets **default access**, so it is available only inside its package."
  },
  {
    "question": "Which statement correctly distinguishes an Error from an Exception in Java?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An Error is a condition an application should catch, while an Exception is a serious issue it should not catch",
      "An Error is raised only by user code, while an Exception is raised only by the JVM",
      "An Error and an Exception are the same thing, and either name may be used",
      "An Error is a serious issue an application should not try to catch, while an Exception is a condition it might catch"
    ],
    "answer": "An Error is a serious issue an application should not try to catch, while an Exception is a condition it might catch",
    "explanation": "An **Error** indicates a serious issue that a reasonable application should not try to catch, whereas an **Exception** indicates a condition that a reasonable application might try to catch."
  },
  {
    "question": "Which class is the base class of the hierarchy that contains both Exception and Error?",
    "codeBlock": "",
    "language": "",
    "options": [
      "RuntimeException",
      "Catchable",
      "Object",
      "Throwable"
    ],
    "answer": "Throwable",
    "explanation": "All exception and error types are subclasses of **Throwable**, which heads the hierarchy; Exception and Error are its two branches."
  },
  {
    "question": "A method f() calls g(), and g() calls h(). An exception occurs inside h(), which has no handler. In which order does the run-time system look for a handler?",
    "codeBlock": "",
    "language": "",
    "options": [
      "f(), then g(), then h()",
      "g() only, because it called h()",
      "f() only, because it started the chain",
      "h(), then g(), then f()"
    ],
    "answer": "h(), then g(), then f()",
    "explanation": "The run-time system starts from the method where the exception occurred and goes through the **call stack** in the opposite order to the one in which the methods were called."
  },
  {
    "question": "No method on the call stack has a handler that matches a thrown exception. What does the run-time system do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It hands the exception object back to the method that threw it and waits for a fix",
      "It converts the exception into an Error and retries the failed statement",
      "It ignores the exception and continues with the next statement of the method",
      "It hands the exception object to the default exception handler, which prints the details and ends the program abnormally"
    ],
    "answer": "It hands the exception object to the default exception handler, which prints the details and ends the program abnormally",
    "explanation": "When no appropriate handler is found, the **default exception handler** of the run-time system prints the exception details and terminates the program."
  },
  {
    "question": "An exception is thrown in the middle of a try block, and a matching catch clause exists. What happens to the remaining statements of the try block?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are skipped, because control passes out of the try block to the catch block",
      "They run first, and the catch block runs when the try block ends",
      "They run after the catch block finishes, because control returns to the try block",
      "They run only if the catch block contains no statements"
    ],
    "answer": "They are skipped, because control passes out of the try block to the catch block",
    "explanation": "Once an exception is thrown, control leaves the try block for the catch block; catch is not called, so execution never **returns** to the try block."
  },
  {
    "question": "Which pair correctly describes final and finally?",
    "codeBlock": "",
    "language": "",
    "options": [
      "final cleans up resources used in try; finally prevents a method from being overridden",
      "final restricts a class, method or variable; finally is a block whose code runs whether or not an exception occurs",
      "final runs important code even if an exception occurs; finally makes a variable constant",
      "final is a block that runs after try-catch; finally restricts a class, method or variable"
    ],
    "answer": "final restricts a class, method or variable; finally is a block whose code runs whether or not an exception occurs",
    "explanation": "**final** is a keyword and access modifier applying restrictions (for example, a final variable becomes constant), while **finally** is an exception-handling block that runs important code in both cases."
  },
  {
    "question": "A payroll program must reject a salary below the minimum wage, a situation that no pre-defined Java exception describes. What should the developer do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Create a user-defined exception class and throw it when the salary is below the minimum",
      "Wait for the default exception handler to report the problem",
      "Catch the Error class, because it covers every unusual condition",
      "Declare the check with the final keyword so the JVM reports it"
    ],
    "answer": "Create a user-defined exception class and throw it when the salary is below the minimum",
    "explanation": "When built-in exceptions cannot describe a certain issue, the developer creates a **user-defined exception** and raises it with throw."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    public static void main(String[] args) {\n        try {\n            int[] z = {1};\n            z[2] = 5;\n            System.out.print(\"A\");\n        } catch (ArithmeticException e) {\n            System.out.print(\"B\");\n        } catch (ArrayIndexOutOfBoundsException e) {\n            System.out.print(\"C\");\n        }\n        System.out.print(\"D\");\n    }\n}\n",
    "language": "java",
    "options": [
      "ACD",
      "CD",
      "BD",
      "D"
    ],
    "answer": "CD",
    "explanation": "The index 2 is out of range for an array of length 1, so **ArrayIndexOutOfBoundsException** is thrown; the first matching catch prints C, the other catch is bypassed, and D follows the try/catch."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    static int divide(int x, int y) {\n        System.out.print(\"1 \");\n        int r = x / y;\n        System.out.print(\"2 \");\n        return r;\n    }\n\n    static int compute(int x, int y) {\n        int a = 0;\n        try {\n            a = divide(x, y);\n            System.out.print(\"3 \");\n        } catch (NumberFormatException e) {\n            System.out.print(\"4 \");\n        }\n        return a;\n    }\n\n    public static void main(String[] args) {\n        try {\n            compute(5, 0);\n            System.out.print(\"5 \");\n        } catch (ArithmeticException e) {\n            System.out.print(\"6 \");\n        }\n        System.out.print(\"7\");\n    }\n}\n",
    "language": "java",
    "options": [
      "1 6 7",
      "1 6",
      "1 2 3 5 7",
      "1 4 7"
    ],
    "answer": "1 6 7",
    "explanation": "divide() prints 1 and throws ArithmeticException; compute() has only a NumberFormatException handler, so the exception moves down the **call stack** to main(), which prints 6, and then 7 is printed."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    public static void main(String[] args) {\n        try {\n            String s = null;\n            System.out.print(\"T \");\n            System.out.print(s.length());\n            System.out.print(\"U \");\n        } catch (NullPointerException e) {\n            System.out.print(\"C \");\n        } finally {\n            System.out.print(\"F \");\n        }\n        System.out.print(\"E\");\n    }\n}\n",
    "language": "java",
    "options": [
      "T F E",
      "T U F E",
      "T C E",
      "T C F E"
    ],
    "answer": "T C F E",
    "explanation": "The NullPointerException is thrown at s.length(), so U is skipped; the catch prints C, the **finally** block prints F, and E follows the try statement."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class LowBalanceException extends Exception {\n    private static final long serialVersionUID = 1L;\n\n    LowBalanceException(String msg) {\n        super(msg);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        double[] bal = {5000.0, 888.0, 4600.0};\n        try {\n            for (int i = 0; i < bal.length; i++) {\n                System.out.print(i + \" \");\n                if (bal[i] < 1000) {\n                    throw new LowBalanceException(\"Low\");\n                }\n            }\n        } catch (LowBalanceException e) {\n            System.out.print(e.getMessage());\n        }\n    }\n}\n",
    "language": "java",
    "options": [
      "0 Low",
      "0 1 2 Low",
      "0 1 2",
      "0 1 Low"
    ],
    "answer": "0 1 Low",
    "explanation": "The loop prints 0 and 1; at i = 1 the balance 888.0 is below 1000, so the **user-defined exception** is thrown and caught, and its message Low is printed. Index 2 is never reached."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    static int run(int d) {\n        try {\n            System.out.println(\"try\");\n            return 10 / d;\n        } catch (ArithmeticException e) {\n            System.out.println(\"catch\");\n            return -1;\n        } finally {\n            System.out.println(\"finally\");\n        }\n    }\n\n    public static void main(String[] args) {\n        System.out.println(run(0));\n        System.out.println(\"end\");\n    }\n}",
    "language": "java",
    "options": [
      "try\ncatch\nfinally\nend",
      "try\ncatch\nfinally\n-1\nend",
      "try\ncatch\n-1\nfinally\nend",
      "try\nfinally\n-1\nend"
    ],
    "answer": "try\ncatch\nfinally\n-1\nend",
    "explanation": "The **finally** block runs before the method returns, even though the catch block has already executed `return -1`. The returned value is printed afterwards by `main`."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    static void inner() {\n        try {\n            throw new IllegalStateException(\"bad\");\n        } catch (IllegalStateException e) {\n            System.out.println(\"inner caught\");\n            throw e;\n        }\n    }\n\n    public static void main(String[] args) {\n        try {\n            inner();\n        } catch (IllegalStateException e) {\n            System.out.println(\"outer caught: \" + e);\n        }\n        System.out.println(\"done\");\n    }\n}",
    "language": "java",
    "options": [
      "inner caught\nouter caught: java.lang.RuntimeException: bad\ndone",
      "inner caught\ndone\nouter caught: bad",
      "inner caught\nouter caught: java.lang.IllegalStateException: bad\ndone",
      "outer caught: java.lang.IllegalStateException: bad\ninner caught\ndone"
    ],
    "answer": "inner caught\nouter caught: java.lang.IllegalStateException: bad\ndone",
    "explanation": "The catch block in `inner` handles the exception and **rethrows** it with `throw e`, so the caller's catch block gets a second chance to handle the same exception. Printing the exception shows its class name, a colon and the message."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class LowBalance extends Exception {\n    private static final long serialVersionUID = 1L;\n    private int amount;\n\n    LowBalance(int amount) {\n        this.amount = amount;\n    }\n\n    public String toString() {\n        return \"LowBalance[\" + amount + \"]\";\n    }\n}\n\npublic class Main {\n    static void check(int a) throws LowBalance {\n        System.out.println(\"Checked \" + a);\n        if (a > 10) {\n            throw new LowBalance(a);\n        }\n    }\n\n    public static void main(String[] args) {\n        try {\n            check(5);\n            check(50);\n            check(7);\n        } catch (LowBalance e) {\n            System.out.println(\"Caught \" + e);\n        }\n    }\n}",
    "language": "java",
    "options": [
      "Checked 5\nChecked 50\nChecked 7\nCaught LowBalance[50]",
      "Checked 5\nCaught LowBalance[50]",
      "Checked 5\nChecked 50\nCaught LowBalance[50]",
      "Checked 5\nChecked 50\nCaught LowBalance: 50"
    ],
    "answer": "Checked 5\nChecked 50\nCaught LowBalance[50]",
    "explanation": "The exception is thrown for 50, so `check(7)` never runs. Concatenating the exception to a string calls its overridden **toString()**, which returns `LowBalance[50]` instead of the default name-colon-message form."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "public class Main {\n    public static void main(String[] args) {\n        RuntimeException top = new RuntimeException(\"top\");\n        top.initCause(new ArithmeticException(\"root\"));\n        Exception plain = new Exception(\"plain\");\n        System.out.println(top.getMessage());\n        System.out.println(top.getCause());\n        System.out.println(plain.getCause());\n    }\n}",
    "language": "java",
    "options": [
      "top\njava.lang.ArithmeticException: root\njava.lang.Exception: plain",
      "java.lang.ArithmeticException: root\nroot\nnull",
      "top\njava.lang.ArithmeticException: root\nnull",
      "top\nroot\nnull"
    ],
    "answer": "top\njava.lang.ArithmeticException: root\nnull",
    "explanation": "`initCause` attaches the ArithmeticException as the cause of `top`, and **getCause()** returns it. An exception with no underlying exception returns null."
  },
  {
    "question": "Why does this program fail to compile?",
    "codeBlock": "public class Main {\n    static void load() {\n        throw new ClassNotFoundException(\"Helper\");\n    }\n\n    public static void main(String[] args) {\n        load();\n    }\n}",
    "language": "java",
    "options": [
      "ClassNotFoundException cannot be created with a String message argument",
      "The main method of every program must be declared with throws Exception",
      "ClassNotFoundException is checked and is neither caught nor declared",
      "A throw statement is not allowed inside a static method of a class"
    ],
    "answer": "ClassNotFoundException is checked and is neither caught nor declared",
    "explanation": "Only **Error**, **RuntimeException** and their subclasses are exempt from the **throws** clause. Every other exception a method can throw must be declared, or a compile-time error occurs."
  },
  {
    "question": "What happens when this program runs?",
    "codeBlock": "public class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(\"start\");\n            int zero = 0;\n            int data = 35 / zero;\n            System.out.println(data);\n        } catch (NullPointerException e) {\n            System.out.println(\"null\");\n        } finally {\n            System.out.println(\"cleanup\");\n        }\n        System.out.println(\"after\");\n    }\n}",
    "language": "java",
    "options": [
      "It prints start and cleanup, then prints after normally",
      "It prints start, then ends with an ArithmeticException without printing cleanup",
      "It prints start and cleanup, then ends with an ArithmeticException",
      "It prints start, null, cleanup and after"
    ],
    "answer": "It prints start and cleanup, then ends with an ArithmeticException",
    "explanation": "The catch block handles only NullPointerException, so the ArithmeticException is not caught. The **finally** block still runs, then the default handler stops the program and `after` is never printed."
  },
  {
    "question": "Which of the following is an unchecked exception in Java?",
    "codeBlock": "",
    "language": "",
    "options": [
      "NullPointerException",
      "FileNotFoundException",
      "IOException",
      "SQLException"
    ],
    "answer": "NullPointerException",
    "explanation": "**NullPointerException** is listed among the unchecked exceptions, so the compiler does not force the code to handle it. The other three are checked exceptions."
  },
  {
    "question": "A method can throw an ArithmeticException and an InterruptedException. Which of them must be listed in its throws clause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "InterruptedException only",
      "Neither of them",
      "ArithmeticException only",
      "Both of them"
    ],
    "answer": "InterruptedException only",
    "explanation": "ArithmeticException is an unchecked exception, a **RuntimeException** subclass, and is exempt, while InterruptedException is a checked exception and must be declared or caught."
  },
  {
    "question": "A program reads a file with FileInputStream and its read() and close() methods. Why is it enough to declare only IOException in the throws clause of main?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Constructors never throw checked exceptions",
      "FileNotFoundException is a child class of IOException, so IOException covers it",
      "The close() method catches FileNotFoundException internally",
      "FileNotFoundException is an unchecked exception and needs no declaration"
    ],
    "answer": "FileNotFoundException is a child class of IOException, so IOException covers it",
    "explanation": "A declaration of a parent exception type covers its subclasses. FileNotFoundException is a subclass of **IOException**."
  },
  {
    "question": "Why might a developer override toString() in a custom exception class?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To allow the exception to be rethrown from inside a catch block",
      "To make the exception a checked exception instead of unchecked",
      "To attach a cause exception to it after it has been created",
      "To stop the exception name and colon being displayed"
    ],
    "answer": "To stop the exception name and colon being displayed",
    "explanation": "The **toString()** inherited from Throwable shows the exception name, a colon and the explanation. Overriding it gives cleaner output when that form is not wanted."
  },
  {
    "question": "An exception object already has a cause set with initCause(). What does the chained-exception feature say about calling initCause() again on the same object?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is allowed after the exception has been caught",
      "It adds a second cause to a list of causes",
      "It replaces the earlier cause with the new one",
      "It is not allowed, because the cause can be set only once"
    ],
    "answer": "It is not allowed, because the cause can be set only once",
    "explanation": "A cause can be linked after the exception has been created, but **initCause()** can be called only once for each exception object."
  },
  {
    "question": "A developer calls a method that divides by a variable holding zero. The code compiles without any handling, then fails when run. What does this show about the exception?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is an unchecked exception, which the compiler does not force the developer to handle",
      "It is a checked exception, which the compiler detects at compile time",
      "It is a checked exception, which is caught automatically by the JVM",
      "It is an Error, which can never be handled"
    ],
    "answer": "It is an unchecked exception, which the compiler does not force the developer to handle",
    "explanation": "Unchecked exceptions such as **ArithmeticException** are not checked at compile time, so the code compiles even if the developer does not handle or declare them."
  }
];
