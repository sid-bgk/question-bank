import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Late-Fee Rules for Books and DVDs in a College Library",
    "description": "The Greenfield Institute library lets students borrow books and charges a late fee when an item is returned after its due date. The first version of the system is shown in the code. The interface Borrowable holds the shared constant GRACE_DAYS, which is 3, and declares the abstract method lateFee(int daysLate). The class Book implements it: no fee is charged for the first three days, and each later day costs 2.0.\n\nThe librarian now wants three changes. First, the library will lend DVDs, which have a higher daily rate of 5.0, so the Dvd class must be written without copying the grace-period rule into a second constant. Second, every borrowable item should be able to describe itself in one line. This must be added to Borrowable without breaking the existing Book class and without forcing the developers of other classes in the college's software to edit them. Third, some DVDs can also be renewed online, so the Dvd class will implement a second interface, Renewable, which has its own describe() method. A helper that formats a fee as text, such as Rs 4.0, should live in Borrowable itself and be called as a utility, never replaced by a class.\n\nA student intern, Meera, must make these changes and then explain the design to the head librarian. The reference variable Borrowable b will be used by the front-desk code, so it must work for both books and DVDs.",
    "codeBlock": "interface Borrowable {\n    int GRACE_DAYS = 3;\n\n    double lateFee(int daysLate);\n}\n\nclass Book implements Borrowable {\n    public double lateFee(int daysLate) {\n        int chargeable = daysLate - GRACE_DAYS;\n        if (chargeable < 0) {\n            chargeable = 0;\n        }\n        return chargeable * 2.0;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Borrowable b = new Book();\n        System.out.println(b.lateFee(5));\n    }\n}",
    "language": "java",
    "mcq": [
      {
        "question": "The librarian wants a describe() method added to Borrowable so that Book keeps compiling unchanged. Which declaration in the interface achieves this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "static String describe() that Book must override",
          "default String describe() with a body",
          "String describe(); as an abstract method",
          "String DESCRIBE = \"Item\"; as a constant"
        ],
        "answer": "default String describe() with a body",
        "explanation": "A **default method** has a body, so existing implementing classes such as `Book` do not have to change."
      },
      {
        "question": "Dvd implements both Borrowable and Renewable, and each interface has a default describe(). What must Dvd do for the code to compile?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Make Dvd implement only one of the interfaces",
          "Remove GRACE_DAYS from Borrowable",
          "Declare describe() as static in both interfaces",
          "Override describe() and say which default to use"
        ],
        "answer": "Override describe() and say which default to use",
        "explanation": "With the same default method in two interfaces, the class must identify the one to use or **override** the method."
      },
      {
        "question": "Meera tries to change GRACE_DAYS to 5 inside the Dvd class. Why is this rejected?",
        "codeBlock": "",
        "language": "",
        "options": [
          "GRACE_DAYS is private to the interface Borrowable",
          "Interface variables are final constants, so they cannot be reassigned",
          "A class can read an interface variable only through a method",
          "GRACE_DAYS is an abstract field that Dvd must implement"
        ],
        "answer": "Interface variables are final constants, so they cannot be reassigned",
        "explanation": "Variables declared in an interface act as **constants**; the implementing class sees them as final variables."
      },
      {
        "question": "The fee-formatting helper is declared as a static method format(double) in Borrowable. How should the front-desk code call it?",
        "codeBlock": "",
        "language": "",
        "options": [
          "new Book().format(4.0)",
          "b.format(4.0) after overriding it in Book",
          "Book.format(4.0)",
          "Borrowable.format(4.0)"
        ],
        "answer": "Borrowable.format(4.0)",
        "explanation": "A **static method** of an interface belongs to the interface and is called through its name; implementing classes cannot override it."
      },
      {
        "question": "The front-desk code holds a Borrowable reference b. Why can it refer to both a Book and a Dvd?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Borrowable is an abstract class that both extend",
          "A reference of an interface type may refer to any object",
          "Both classes implement Borrowable, so each object has its methods",
          "Book and Dvd are subclasses of each other"
        ],
        "answer": "Both classes implement Borrowable, so each object has its methods",
        "explanation": "An interface-typed variable can refer only to objects of classes that **implement** that interface."
      }
    ],
    "briefs": [
      {
        "question": "Explain how the starting code should be extended for the library: the Dvd class, a default describe() method, a static format() method and the Renewable interface. Also explain how Dvd handles the two describe() methods and what late fee each of a Book and a Dvd gives for a 5-day delay.",
        "answer": "The solution extends the starting code in four steps, using the features an interface offers.\n\n### Step 1: keep the contract and the constant\n\n`Borrowable` keeps `GRACE_DAYS` and the abstract method `lateFee(int)`. Both `Book` and `Dvd` implement `Borrowable`, so each supplies its own `lateFee`. `Book` charges 2.0 per chargeable day and `Dvd` charges 5.0. Neither copies the grace rule into a new constant, because the interface variable is in scope in every implementing class as a constant.\n\n### Step 2: add describe() as a default method\n\n`describe()` is declared with the `default` keyword and returns a short text describing the item. Because a default method has a body, `Book` compiles without any change. This is the purpose of default methods: to add methods to an interface without disturbing the classes that implement it.\n\n### Step 3: add the static helper\n\n`format(double)` is a `static` method in `Borrowable` that returns the fee as text. It is called as `Borrowable.format(...)` and cannot be overridden by a class.\n\n### Step 4: resolve the clash for Dvd\n\n`Renewable` also has a default `describe()`. `Dvd` implements both interfaces, so it must override `describe()` and say which defaults to use. It calls `Borrowable.super.describe()` and `Renewable.super.describe()` and joins the results with `+`. Without this override the class would not compile.\n\n### Late fee for a 5-day delay\n\nWith a grace period of 3 days, the chargeable days are 5 - 3 = 2. A `Book` gives 2 x 2.0 = 4.0 and a `Dvd` gives 2 x 5.0 = 10.0. Front-desk code can hold either object in a `Borrowable` reference variable and call `lateFee(5)` on it; the version that runs depends on the object, which is polymorphism through an interface reference variable. The call is valid because every object a `Borrowable` variable can refer to has that method.\n\nThe design keeps shared data in the interface, adds behaviour without breaking `Book`, and lets `Dvd` combine two interfaces in a controlled way.",
        "codeBlock": "interface Borrowable {\n    int GRACE_DAYS = 3;\n\n    double lateFee(int daysLate);\n\n    default String describe() {\n        return \"Item\";\n    }\n\n    static String format(double amount) {\n        return \"Rs \" + amount;\n    }\n}\n\ninterface Renewable {\n    default String describe() {\n        return \"Renewable\";\n    }\n}\n\nclass Book implements Borrowable {\n    public double lateFee(int daysLate) {\n        int chargeable = Math.max(daysLate - GRACE_DAYS, 0);\n        return chargeable * 2.0;\n    }\n}\n\nclass Dvd implements Borrowable, Renewable {\n    public double lateFee(int daysLate) {\n        int chargeable = Math.max(daysLate - GRACE_DAYS, 0);\n        return chargeable * 5.0;\n    }\n\n    public String describe() {\n        return Borrowable.super.describe() + \"+\" + Renewable.super.describe();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Borrowable[] items = { new Book(), new Dvd() };\n        for (Borrowable item : items) {\n            System.out.println(item.describe() + \" \" + Borrowable.format(item.lateFee(5)));\n        }\n    }\n}",
        "language": "java"
      },
      {
        "question": "Explain what each kind of interface member (constant, abstract method, default method, static method) contributes to the library design, and what an implementing class may or may not do with it.",
        "answer": "The design uses four kinds of members that an interface can hold, and each solves a different problem.\n\n### Constants\n\nA variable declared in the interface, such as `GRACE_DAYS`, is a shared constant. When a class implements the interface, the names are in scope as constants, as if the class had declared them as final variables. `Book` and `Dvd` read the same value, and neither can reassign it. The idea is like a header file of `#define` constants.\n\n### Abstract methods\n\n`lateFee(int)` has no body. Every class that implements `Borrowable` must supply it, but each class decides its own details: `Book` multiplies by 2.0 and `Dvd` by 5.0. This is the contract of the interface.\n\n### Default methods\n\nBefore Java 8 an interface could hold only abstract methods, so adding one meant editing every implementing class. A default method has a body, so `describe()` can be added to `Borrowable` without disturbing `Book`. A class may inherit it or override it.\n\nIf two interfaces supply a default method with the same signature, as `Borrowable` and `Renewable` do for `describe()`, the implementing class must say which one to use or override the method. `Dvd` overrides it and calls `Borrowable.super.describe()` and `Renewable.super.describe()`.\n\n### Static methods\n\n`format(double)` is declared with the keyword `static`, has a full definition and is called as `Borrowable.format(...)`. It cannot be overridden in the implementing class.\n\n### Summary table\n\n| Member | Has a body | Can a class override it | Called through |\n|---|---|---|---|\n| Constant | not applicable | no, it is final | name in scope or interface name |\n| Abstract method | no | must implement it | object |\n| Default method | yes | yes | object |\n| Static method | yes | no | interface name |\n\nIn the library design, `Book` and `Dvd` implement `lateFee`, `Dvd` resolves the clash of two defaults, and the printing code uses `Borrowable.format`. An interface reference variable works for both classes because each implements `Borrowable`.\n\nEach member kind has a clear rule: constants are shared and fixed, abstract methods are implemented, default methods may be overridden, and static methods stay with the interface.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Totalling Branch Sales with Threads at a Retail Chain",
    "description": "Lakeview Traders is a small retail chain with three branches. At the end of each day every branch sends its list of sale amounts to the head office, and a developer has to total each list and then report the totals. The lists are small here, but in real use they hold thousands of entries, so the team wants each branch to be totalled by its own thread.\n\nThe developer has written a class SalesTask that implements Runnable. Each SalesTask receives one branch's amounts, a shared totals array and the slot in which to store its result. The sample data is {10, 20, 30} for Branch-0, {5, 5, 5, 5} for Branch-1 and {100} for Branch-2.\n\nThe first version of the program builds one named Thread per branch, prints the state of the first thread and prints the totals array. The team lead is puzzled that all totals are zero. The lead also asks for three changes: all workers must use the normal priority constant, the program must wait for every worker before reporting, and the report must confirm that no worker is still alive. An urgent AuditTask, to be added later, needs the highest priority a thread can have.\n\nYour job is to explain the starting behaviour and then finish the program.",
    "codeBlock": "import java.util.Arrays;\n\nclass SalesTask implements Runnable {\n    private final int[] data;\n    private final int[] totals;\n    private final int slot;\n\n    SalesTask(int[] data, int[] totals, int slot) {\n        this.data = data;\n        this.totals = totals;\n        this.slot = slot;\n    }\n\n    public void run() {\n        int sum = 0;\n        for (int v : data) {\n            sum += v;\n        }\n        totals[slot] = sum;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        int[][] branches = {{10, 20, 30}, {5, 5, 5, 5}, {100}};\n        int[] totals = new int[3];\n        Thread[] workers = new Thread[3];\n        for (int i = 0; i < 3; i++) {\n            workers[i] = new Thread(new SalesTask(branches[i], totals, i), \"Branch-\" + i);\n        }\n        System.out.println(workers[0].getState());\n        System.out.println(Arrays.toString(totals));\n    }\n}\n",
    "language": "java",
    "mcq": [
      {
        "question": "In the starting program, the totals array prints as all zeros. What is the reason?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The Runnable object was not passed to the Thread constructor",
          "The totals array is copied for each thread, so the main thread sees the originals",
          "The threads are constructed but start() is never called, so run() never executes",
          "The threads started, but they were given a priority that is too low to run"
        ],
        "answer": "The threads are constructed but start() is never called, so run() never executes",
        "explanation": "A constructed thread does not execute until **start()** is called; start() is what leads to run() being executed."
      },
      {
        "question": "After the missing start() calls are added, the main thread prints the totals. Why must main call join() on every worker before it prints?",
        "codeBlock": "",
        "language": "",
        "options": [
          "join() waits until the worker has ended, so every total is stored before main reads it",
          "join() tells the worker to restart from the beginning of run()",
          "join() copies the worker's local variables into the main thread",
          "join() raises the priority of the worker to the maximum value"
        ],
        "answer": "join() waits until the worker has ended, so every total is stored before main reads it",
        "explanation": "**join()** stays until the thread on which it is invoked ends, so the totals are complete when the main thread continues."
      },
      {
        "question": "The AuditTask must get the highest priority a thread can have. Which setting does that?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Priority 5, the value of NORM_PRIORITY",
          "Priority 1, the value of MIN_PRIORITY",
          "Priority 7, a value between the other two",
          "Priority 10, the value of MAX_PRIORITY"
        ],
        "answer": "Priority 10, the value of MAX_PRIORITY",
        "explanation": "Priorities run from 1 to 10, and the thread with the uppermost priority is chosen by the scheduler first, so **MAX_PRIORITY** (10) is the highest."
      },
      {
        "question": "During testing, the lead prints a worker thread directly with println. Which details does the output show, in order?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The thread name, its priority and the name of its thread group",
          "The thread priority, its name and the name of its state",
          "The thread group name, its state and its priority",
          "The thread name, its state and the name of its Runnable"
        ],
        "answer": "The thread name, its priority and the name of its thread group",
        "explanation": "Printing a thread shows its name, its priority and the name of its group, for example in the form Thread[One,5,main]."
      }
    ],
    "briefs": [
      {
        "question": "Complete the program: start the three branch workers with the normal priority constant, make main wait for all of them, then print each worker's alive status, the totals array and the grand total. Explain your approach and walk through the code.",
        "answer": "The task is to turn the starting program into one that totals the three branches in parallel and reports only after all of them have finished. The approach uses the Runnable way of creating threads: the work is a class that implements Runnable, and each Thread object is built from it.\n\n### Approach\n1. **Task class.** SalesTask implements Runnable and defines the single method `run()`. The thread ends when `run()` returns. Each task sums its own array and stores the result in its own slot of the shared totals array, so two threads never write the same element.\n2. **Create named threads.** In main, the constructor `Thread(Runnable, String)` builds one thread per branch with the names Branch-0, Branch-1 and Branch-2. A new thread does not execute until `start()` is called, which is why the starting program printed zeros.\n3. **Set the priority.** `setPriority(Thread.NORM_PRIORITY)` gives every worker priority 5. Priorities lie between MIN_PRIORITY (1) and MAX_PRIORITY (10), and threads of the same priority are treated equally.\n4. **Start all workers.** The loop calls `start()` on each thread inside the same loop that creates it, so the three tasks run concurrently.\n5. **Wait with join().** A second loop calls `join()` on each worker. The main thread waits until each worker has ended, so every total is complete before main reads it. `join()` throws InterruptedException, so main declares it.\n6. **Report.** After the joins, `isAlive()` returns false for every worker, because it returns true only while a thread is still running. The program then prints the totals array and the sum.\n\n### Walkthrough of the output\nBranch-0 adds 10, 20 and 30 to give 60. Branch-1 adds four 5s to give 20. Branch-2 holds 100. The three threads are joined in order, so the program prints the three alive lines first, then `Totals: [60, 20, 100]`, then `Grand total: 180`. The output does not depend on which worker finishes first, because all reading happens after the joins.\n\n### Why this design\nRunnable keeps the task separate from the thread, and join() is more dependable than a long sleep() in main for letting the children finish before the main thread.",
        "codeBlock": "import java.util.Arrays;\n\nclass SalesTask implements Runnable {\n    private final int[] data;\n    private final int[] totals;\n    private final int slot;\n\n    SalesTask(int[] data, int[] totals, int slot) {\n        this.data = data;\n        this.totals = totals;\n        this.slot = slot;\n    }\n\n    public void run() {\n        int sum = 0;\n        for (int v : data) {\n            sum += v;\n        }\n        totals[slot] = sum;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        int[][] branches = {{10, 20, 30}, {5, 5, 5, 5}, {100}};\n        int[] totals = new int[3];\n        Thread[] workers = new Thread[3];\n        for (int i = 0; i < 3; i++) {\n            workers[i] = new Thread(new SalesTask(branches[i], totals, i), \"Branch-\" + i);\n            workers[i].setPriority(Thread.NORM_PRIORITY);\n            workers[i].start();\n        }\n        for (int i = 0; i < 3; i++) {\n            workers[i].join();\n        }\n        int grand = 0;\n        for (int i = 0; i < 3; i++) {\n            System.out.println(workers[i].getName() + \" alive: \" + workers[i].isAlive());\n            grand += totals[i];\n        }\n        System.out.println(\"Totals: \" + Arrays.toString(totals));\n        System.out.println(\"Grand total: \" + grand);\n    }\n}\n",
        "language": "java"
      },
      {
        "question": "Describe the states a Branch worker passes through from construction to completion, and the state of the main thread while it calls join(). Relate each state to the Lakeview program.",
        "answer": "Each Branch worker moves through the states of a thread's lifecycle, and the main thread has its own state while it waits for the workers. The states can be read with `getState()`, as in the sample program of the module.\n\n### The worker's states\n1. **New.** When `new Thread(new SalesTask(...), \"Branch-0\")` is executed, the thread is in the new state. Its code has not begun to run, which is why the starting program, which never calls start(), prints NEW and leaves the totals at zero.\n2. **Runnable.** After `start()` the thread is ready to run. In this state it might actually be executing or it might be waiting for the CPU. The thread scheduler is responsible for giving it time to run,.\n3. **Blocked or waiting.** A thread that must wait for a resource that another thread is using, such as a printer, is blocked. It cannot execute and uses no CPU cycles until the scheduler brings it back.\n4. **Timed waiting.** A thread that waits for a definite duration and not forever is in timed waiting. A call to `sleep()` puts a thread in this state, and after the time is over it wakes up and continues where it left off. SalesTask does not sleep, so its workers do not enter this state.\n5. **Terminated.** The thread ends either because its code has executed completely, or because of an abnormal event such as an unhandled exception. A terminated thread uses no CPU cycles, and `isAlive()` returns false for it.\n\n### The main thread while it joins\nWhen main calls `join()` on a worker, it is considered to be in the waiting state. It stays there until the child finishes its work; then it moves from waiting back to the active state.\n\n### Application to the program\nThe report loop runs only after all three joins return. At that point every worker is terminated, so the three `isAlive()` lines print false.\n\n| Moment | Worker state | Main thread |\n|---|---|---|\n| After construction | New | Running |\n| After start() | Runnable | Running or waiting for CPU |\n| During join() | Runnable or terminated | Waiting |\n| After join() | Terminated | Active again |",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
