import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Why did the designers of Java not allow a class to extend two or more superclasses?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Interfaces made it technically impossible to store two superclasses",
      "Multiple inheritance slows down every program at run time",
      "The Java compiler cannot resolve names across two files",
      "They felt the advantages of multiple inheritance were not worth the added difficulty"
    ],
    "answer": "They felt the advantages of multiple inheritance were not worth the added difficulty",
    "explanation": "Java's designers wanted a sensibly simple language and judged the benefit of **multiple inheritance** too small for its cost; interfaces give many of the same benefits."
  },
  {
    "question": "Which statement about the methods declared in an interface is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The interface itself executes them when they are called",
      "The compiler generates their bodies automatically",
      "Only the first implementing class executes them",
      "The classes that implement the interface execute them"
    ],
    "answer": "The classes that implement the interface execute them",
    "explanation": "An interface declares methods but never executes them; the **implementing classes** supply the code."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface Drawable {\n    void draw();\n}\n\nclass Line implements Drawable {\n    public void draw() {\n        System.out.print(\"Line \");\n    }\n}\n\nclass Circle implements Drawable {\n    public void draw() {\n        System.out.print(\"Circle \");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Drawable figure = new Line();\n        figure.draw();\n        figure = new Circle();\n        figure.draw();\n        figure.draw();\n    }\n}",
    "language": "java",
    "options": [
      "Line Line Circle",
      "Line Circle Circle",
      "Line Circle Line",
      "Circle Circle Circle"
    ],
    "answer": "Line Circle Circle",
    "explanation": "After the second assignment `figure` refers to a **Circle** object, so both later calls of `draw()` run the version in `Circle`."
  },
  {
    "question": "Why does this code fail to compile?",
    "codeBlock": "interface Shape {\n    double area();\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Shape s = new Shape();\n        System.out.println(s.area());\n    }\n}",
    "language": "java",
    "options": [
      "A variable cannot have an interface as its type",
      "An interface cannot declare a method that returns double",
      "The method area() must have a body inside the interface",
      "An object cannot be created directly from an interface"
    ],
    "answer": "An object cannot be created directly from an interface",
    "explanation": "Only a class that implements the interface can be instantiated; a **variable of the interface type** may then refer to that object."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface Vehicle {\n    void start();\n    void stop();\n}\n\nabstract class Base implements Vehicle {\n    public void start() {\n        System.out.print(\"start \");\n    }\n}\n\nclass Car extends Base {\n    public void stop() {\n        System.out.print(\"stop \");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Vehicle v = new Car();\n        v.start();\n        v.stop();\n    }\n}",
    "language": "java",
    "options": [
      "stop start",
      "start",
      "Nothing: Base does not implement stop(), so it fails to compile",
      "start stop"
    ],
    "answer": "start stop",
    "explanation": "A class may leave interface methods unimplemented if it is **abstract**; the concrete subclass `Car` supplies `stop()`, so the program compiles and runs."
  },
  {
    "question": "Two classes, Cash and Card, both implement the interface Payment, whose method is pay(). How do they differ?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each class must declare pay() as a different method name",
      "Each class must use the same body for pay()",
      "Only one of them may provide a body for pay()",
      "Each class decides the details of how its own pay() works"
    ],
    "answer": "Each class decides the details of how its own pay() works",
    "explanation": "The interface fixes **what** methods exist, while each class is free to choose **how** they work, giving \"one interface, multiple methods\"."
  },
  {
    "question": "What happens when this program runs?",
    "codeBlock": "interface Swimmer {\n    void swim();\n}\n\nclass Animal {\n}\n\nclass Dog extends Animal {\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Animal a = new Dog();\n        System.out.println(\"before\");\n        Swimmer s = (Swimmer) a;\n        s.swim();\n    }\n}",
    "language": "java",
    "options": [
      "It prints before and then throws a NullPointerException",
      "It prints before and then calls swim() on the Dog",
      "It prints before and then throws a ClassCastException",
      "It fails to compile because of the cast to Swimmer"
    ],
    "answer": "It prints before and then throws a ClassCastException",
    "explanation": "The cast compiles, but at run time the object is not an implementation of `Swimmer`, so a **ClassCastException** is thrown."
  },
  {
    "question": "A bank wants shopping websites to process payments without seeing the bank's own code. Which use of an interface fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The bank publishes a final class whose objects the websites copy",
      "The bank gives each website a subclass of its payment class",
      "The bank asks each website to inherit from two payment classes",
      "The bank publishes interface methods that the websites implement for the payment process"
    ],
    "answer": "The bank publishes interface methods that the websites implement for the payment process",
    "explanation": "Interfaces let developers expose their API to **third-party vendors**, who write the implementation; the bank's payment example is given in the module."
  },
  {
    "question": "Which statement prevents this code from compiling?",
    "codeBlock": "interface Playable {\n    void play();\n}\n\nclass Guitar implements Playable {\n    public void play() {\n        System.out.println(\"strum\");\n    }\n}\n\nclass Table {\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Playable a = new Guitar();\n        Playable b = new Table();\n        a.play();\n    }\n}",
    "language": "java",
    "options": [
      "a.play();",
      "class Table { }",
      "Playable b = new Table();",
      "Playable a = new Guitar();"
    ],
    "answer": "Playable b = new Table();",
    "explanation": "The compiler only accepts a value for an interface-typed variable when the object's class **implements that interface**; `Table` does not."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface Source {\n    String read();\n}\n\ninterface Sink {\n    void write(String s);\n}\n\nclass Notebook implements Source, Sink {\n    private String text = \"\";\n\n    public void write(String s) {\n        text = text + s;\n    }\n\n    public String read() {\n        return text;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Notebook n = new Notebook();\n        Sink w = n;\n        w.write(\"ab\");\n        w.write(\"cd\");\n        Source r = n;\n        System.out.println(r.read().length() + r.read());\n    }\n}",
    "language": "java",
    "options": [
      "cd",
      "4",
      "abcd4",
      "4abcd"
    ],
    "answer": "4abcd",
    "explanation": "A class can implement **several interfaces**, and each interface reference sees the same object; `4 + \"abcd\"` is evaluated as an int followed by a String, giving `4abcd`."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface XYZ {\n    int x = 10;\n    int y = 20;\n}\n\ninterface Abc extends XYZ {\n    void show();\n}\n\nclass Impl implements Abc {\n    public void show() {\n        System.out.println(x + y + \" \" + Abc.y);\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Impl().show();\n    }\n}",
    "language": "java",
    "options": [
      "1020 20",
      "30 20",
      "30 10",
      "10 20"
    ],
    "answer": "30 20",
    "explanation": "The child interface `Abc` has all the members of its parent `XYZ`, so `x` and `y` are visible. `x + y` is added to 30 before the String is appended."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface Greeter {\n    void name();\n\n    default void greet() {\n        System.out.print(\"Hello \");\n        name();\n    }\n}\n\nclass Eng implements Greeter {\n    public void name() {\n        System.out.println(\"Ann\");\n    }\n}\n\nclass Fr implements Greeter {\n    public void name() {\n        System.out.println(\"Ben\");\n    }\n\n    public void greet() {\n        System.out.print(\"Bonjour \");\n        name();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Greeter[] g = { new Eng(), new Fr() };\n        for (Greeter x : g) {\n            x.greet();\n        }\n    }\n}",
    "language": "java",
    "options": [
      "Hello Ann Bonjour Ben",
      "Hello Ann Bonjour Ann",
      "Bonjour Ann Bonjour Ben",
      "Hello Ann Hello Ben"
    ],
    "answer": "Hello Ann Bonjour Ben",
    "explanation": "`Eng` inherits the **default method** `greet()`, while `Fr` overrides it, so each object runs its own version."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface A {\n    default void show() {\n        System.out.print(\"A \");\n    }\n}\n\ninterface B {\n    default void show() {\n        System.out.print(\"B \");\n    }\n}\n\nclass C implements A, B {\n    public void show() {\n        B.super.show();\n        A.super.show();\n        B.super.show();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new C().show();\n    }\n}",
    "language": "java",
    "options": [
      "A B A",
      "B A",
      "B A B",
      "A B"
    ],
    "answer": "B A B",
    "explanation": "`Interface.super.show()` calls the default method of the named interface, so the three calls run B, A and B in that order."
  },
  {
    "question": "Why does this code fail to compile?",
    "codeBlock": "interface Tool {\n    static void info() {\n        System.out.println(\"Tool\");\n    }\n\n    void use();\n}\n\nclass Hammer implements Tool {\n    @Override\n    public void info() {\n        System.out.println(\"Hammer\");\n    }\n\n    public void use() {\n        System.out.println(\"hit\");\n    }\n}",
    "language": "java",
    "options": [
      "The method info() must be declared abstract in the interface",
      "The method use() must be declared static in Hammer",
      "A static method of an interface cannot be overridden in the implementing class",
      "A class cannot add a method that the interface does not declare"
    ],
    "answer": "A static method of an interface cannot be overridden in the implementing class",
    "explanation": "A **static interface method** belongs to the interface alone, so `@Override` on `info()` in `Hammer` is rejected."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface Level {\n    int LOW = 1;\n    int HIGH = 3;\n}\n\nclass Alarm implements Level {\n    static String label(int v) {\n        switch (v) {\n            case LOW:\n                return \"low\";\n            case HIGH:\n                return \"high\";\n            default:\n                return \"mid\";\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(Alarm.label(Level.LOW) + \" \" + Alarm.label(2) + \" \" + Alarm.label(Alarm.HIGH));\n    }\n}",
    "language": "java",
    "options": [
      "low mid high",
      "low mid mid",
      "low low high",
      "mid mid high"
    ],
    "answer": "low mid high",
    "explanation": "A class that implements the interface sees its variables as **constants** in scope, so `LOW` and `HIGH` work in `case` labels and as `Alarm.HIGH`."
  },
  {
    "question": "An interface declares only constants and no methods. What does a class that implements it gain?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Default methods that return the constant values",
      "A static method for every constant in the interface",
      "The constant names are in scope in the class as final variables",
      "A set of abstract methods it must now implement"
    ],
    "answer": "The constant names are in scope in the class as final variables",
    "explanation": "Such an interface works like a header of `#define` constants: the class does not implement any methods, it just gets the **shared constants**."
  },
  {
    "question": "An interface has one abstract method, one default method and one static method. Which method must a concrete implementing class define?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The default method",
      "All three methods",
      "The static method",
      "The abstract method"
    ],
    "answer": "The abstract method",
    "explanation": "Only the **abstract method** lacks a body, so the implementing class must supply it; default and static methods already have bodies."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "interface Util {\n    static int twice(int n) {\n        return n * 2;\n    }\n\n    int apply(int n);\n}\n\nclass Adder implements Util {\n    public int apply(int n) {\n        return Util.twice(n) + 1;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Util u = new Adder();\n        System.out.println(u.apply(5) + Util.twice(3));\n    }\n}",
    "language": "java",
    "options": [
      "16",
      "10",
      "11",
      "17"
    ],
    "answer": "17",
    "explanation": "A **static interface method** is called with the interface name: `apply(5)` is 11 and `Util.twice(3)` is 6, so the sum is 17."
  },
  {
    "question": "Why does this code fail to compile?",
    "codeBlock": "interface Counter {\n    int next() {\n        return 1;\n    }\n}\n\nclass Basic implements Counter {\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Basic().next());\n    }\n}",
    "language": "java",
    "options": [
      "An interface cannot declare a method that returns int",
      "The class Basic must be declared abstract",
      "A method with a body in an interface must be marked default or static",
      "The method next() must be declared public in the interface"
    ],
    "answer": "A method with a body in an interface must be marked default or static",
    "explanation": "Plain interface methods are **abstract** and have no body; a body is allowed only for default (and static) methods."
  },
  {
    "question": "Why is switching between two threads of one program cheaper than switching between two processes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The scheduler skips thread switches whenever the CPU is idle",
      "Threads always run at the highest priority, so no scheduler is involved",
      "Each thread keeps a private copy of the program's data, so nothing needs saving",
      "The threads share a common memory area instead of having separate memory regions"
    ],
    "answer": "The threads share a common memory area instead of having separate memory regions",
    "explanation": "Threads use a **common memory area** and do not get separate memory regions, which saves memory and makes context switching faster than for processes."
  },
  {
    "question": "A student keeps a text editor open while the Java compiler runs in another window. Which kind of multitasking is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Process-based multitasking",
      "Thread-based multitasking",
      "Monitor-based synchronization",
      "Event loop with polling"
    ],
    "answer": "Process-based multitasking",
    "explanation": "Running two or more programs side by side, such as the compiler and a text editor, is **process-based multitasking**. Thread-based multitasking is done inside one program."
  },
  {
    "question": "A single-threaded program uses an event loop with polling. One event handler runs for a long time. What is the effect on the rest of the program?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No other event is processed until the handler returns, and the system sits idle",
      "Only the handler pauses while the other events continue to run",
      "The event loop starts a second thread to poll the event queue",
      "The handler is preempted at once by the next event in the queue"
    ],
    "answer": "No other event is processed until the handler returns, and the system sits idle",
    "explanation": "In the **event loop** model one thread of control does everything, so a long handler can take control of the system and stop other events from being processed."
  },
  {
    "question": "In a multithreaded Java program, one thread blocks while it waits for data from a network. What happens to the other threads?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They all pause until the data arrives",
      "They are terminated by the JVM",
      "They continue to execute",
      "They move to the new state"
    ],
    "answer": "They continue to execute",
    "explanation": "Multithreading removes the main loop and polling: when a thread blocks, **only that thread pauses** and all others carry on."
  },
  {
    "question": "A program has one thread, and it is given a higher priority than the default. How does this change the speed of that thread?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It runs faster because the scheduler gives it more CPU cycles per second",
      "It runs faster only on operating systems that use round-robin time slicing",
      "It runs slower because the priority check adds scheduling overhead",
      "It runs no faster, because priority only matters relative to other threads"
    ],
    "answer": "It runs no faster, because priority only matters relative to other threads",
    "explanation": "A higher-priority thread does not execute faster when it is the only thread; a **priority** is used to decide when to switch from one running thread to the next."
  },
  {
    "question": "A low-priority thread is running when a higher-priority thread becomes ready to execute. What does the scheduler do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The higher-priority thread takes over the CPU at once, which is preemptive multitasking",
      "The low-priority thread finishes first, because a running thread is never interrupted",
      "Both threads are paused until the user chooses which one to run",
      "The higher-priority thread waits for the next time slice of its peers"
    ],
    "answer": "The higher-priority thread takes over the CPU at once, which is preemptive multitasking",
    "explanation": "A thread can be preempted by a higher-priority thread, which runs as soon as it wants to execute. This is **preemptive multitasking**."
  },
  {
    "question": "On an operating system that does not time-slice, two threads of equal priority compete for the CPU. What must the running thread do so that its peer can execute?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Raise its own priority above the peer",
      "Wait for the JVM to terminate it",
      "Call sleep() with a value of zero",
      "Willingly yield control to its peer"
    ],
    "answer": "Willingly yield control to its peer",
    "explanation": "On systems other than Windows-like ones, equal-priority threads have to **yield** voluntarily; if they do not, the other threads will not execute."
  },
  {
    "question": "Which statement about the main thread of a Java program is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must be created by the programmer with new Thread() before main() runs",
      "It can only be controlled through the Runnable interface",
      "It starts automatically and is the thread from which child threads are generated",
      "It is created by the GUI when the first window is opened"
    ],
    "answer": "It starts automatically and is the thread from which child threads are generated",
    "explanation": "The **main thread** starts right away when a program starts and is the thread from which other child threads are generated; it can still be controlled through a Thread reference."
  },
  {
    "question": "What does this code print when it runs in the main method?",
    "codeBlock": "Thread td = Thread.currentThread();\nSystem.out.println(td.getName());\ntd.setName(\"My Thread\");\nSystem.out.println(td.getName());",
    "language": "java",
    "options": [
      "main\nMy Thread",
      "My Thread\nMy Thread",
      "main\nmain",
      "Thread-0\nMy Thread"
    ],
    "answer": "main\nMy Thread",
    "explanation": "`currentThread()` returns the thread running the code, here the main thread, whose default name is **main**; `setName()` then changes it."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "class Task implements Runnable {\n    public void run() {\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Runnable r = new Thread(new Task(), \"worker\");\n        System.out.println(((Thread) r).getName());\n    }\n}",
    "language": "java",
    "options": [
      "Compile-time error, because Thread is not a Runnable",
      "null",
      "Thread[worker,5,main]",
      "worker"
    ],
    "answer": "worker",
    "explanation": "The Thread class extends Object and implements the **Runnable** interface, so a Thread can be assigned to a Runnable and cast back."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Task implements Runnable {\n    public void run() {\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread t = new Thread(new Task());\n        System.out.println(t.getState());\n        t.start();\n        t.join();\n        System.out.println(t.getState());\n    }\n}\n",
    "language": "java",
    "options": [
      "RUNNABLE\nTERMINATED",
      "NEW\nWAITING",
      "NEW\nRUNNABLE",
      "NEW\nTERMINATED"
    ],
    "answer": "NEW\nTERMINATED",
    "explanation": "A thread that is only constructed is in the **NEW** state; after start() and join() its run() has completed, so it is TERMINATED."
  },
  {
    "question": "What does this code print, one value per line?",
    "codeBlock": "Thread t = new Thread();\nSystem.out.println(t.getPriority());\nt.setPriority(Thread.MAX_PRIORITY);\nSystem.out.println(t.getPriority());\nt.setPriority(Thread.MIN_PRIORITY);\nSystem.out.println(t.getPriority());",
    "language": "java",
    "options": [
      "5\n10\n1",
      "1\n10\n5",
      "0\n10\n1",
      "5\n1\n10"
    ],
    "answer": "5\n10\n1",
    "explanation": "The default priority is 5, `MAX_PRIORITY` is 10 and `MIN_PRIORITY` is 1, and each call to setPriority() replaces the previous value."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Worker implements Runnable {\n    public void run() {\n        System.out.println(\"worker done\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread t = new Thread(new Worker());\n        t.start();\n        t.join();\n        System.out.println(t.isAlive());\n    }\n}\n",
    "language": "java",
    "options": [
      "worker done\ntrue",
      "worker done\nfalse",
      "false\nworker done",
      "true"
    ],
    "answer": "worker done\nfalse",
    "explanation": "join() makes main wait until the worker ends, so \"worker done\" is printed first and isAlive() then returns **false**."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Job implements Runnable {\n    public void run() {\n        System.out.println(Thread.currentThread().getName());\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Thread t = new Thread(new Job(), \"Demo Thread\");\n        t.start();\n        t.join();\n    }\n}\n",
    "language": "java",
    "options": [
      "main",
      "Demo Thread",
      "Thread-0",
      "Job"
    ],
    "answer": "Demo Thread",
    "explanation": "The constructor `Thread(Runnable, String)` names the new thread, and run() executes in that thread, so currentThread() reports **Demo Thread**."
  },
  {
    "question": "Why does this program fail to compile?",
    "codeBlock": "class Task implements Runnable {\n    public void go() {\n        System.out.println(\"running\");\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        new Thread(new Task()).start();\n    }\n}\n",
    "language": "java",
    "options": [
      "Task does not implement the run() method that Runnable requires",
      "The method go() must be declared static",
      "The start() method must be declared inside the Task class",
      "The Thread class has no constructor that accepts a Runnable"
    ],
    "answer": "Task does not implement the run() method that Runnable requires",
    "explanation": "A class that implements **Runnable** needs only one method, `public void run()`. Task declares go() instead."
  },
  {
    "question": "What does this program print?",
    "codeBlock": "class Hello extends Thread {\n    public void run() {\n        System.out.println(\"Hello from \" + getName());\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Hello h = new Hello();\n        h.setName(\"Alpha\");\n        h.start();\n        h.join();\n        System.out.println(h.getState());\n    }\n}\n",
    "language": "java",
    "options": [
      "Hello from Alpha\nRUNNABLE",
      "Hello from Thread-0\nTERMINATED",
      "Hello from Alpha\nTERMINATED",
      "TERMINATED"
    ],
    "answer": "Hello from Alpha\nTERMINATED",
    "explanation": "A class that **extends Thread** can override run(); start() runs it in the new thread, whose name was set to Alpha, and after join() the thread is TERMINATED."
  },
  {
    "question": "Two threads are built from the same Runnable object and run one after the other. What does this program print?",
    "codeBlock": "class Counter implements Runnable {\n    int count = 0;\n\n    public void run() {\n        count++;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Counter c = new Counter();\n        Thread t1 = new Thread(c);\n        Thread t2 = new Thread(c);\n        t1.start();\n        t1.join();\n        t2.start();\n        t2.join();\n        System.out.println(c.count);\n    }\n}\n",
    "language": "java",
    "options": [
      "2",
      "0",
      "1",
      "4"
    ],
    "answer": "2",
    "explanation": "Both threads share the **same Runnable object**, so both run() calls increase the same count field."
  },
  {
    "question": "What does this code print, one value per line?",
    "codeBlock": "Thread cur = Thread.currentThread();\ncur.interrupt();\nSystem.out.println(Thread.interrupted());\nSystem.out.println(Thread.interrupted());",
    "language": "java",
    "options": [
      "true\ntrue",
      "false\ntrue",
      "false\nfalse",
      "true\nfalse"
    ],
    "answer": "true\nfalse",
    "explanation": "The static method `interrupted()` checks the interrupted status of the current thread and **clears** it, so the second call returns false."
  },
  {
    "question": "A class Report already extends the class Document. It must also run its work in a separate thread. Which approach fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Extend Thread as well, because Java allows a class to extend two classes",
      "Implement Runnable, because the class can still extend another class",
      "Implement Runnable, because it allows a class to extend nothing else",
      "Extend Thread instead of Document, because only Thread can define run()"
    ],
    "answer": "Implement Runnable, because the class can still extend another class",
    "explanation": "Java does not allow multiple inheritance, so a class that extends **Thread** cannot extend another class; a class that implements Runnable still can."
  },
  {
    "question": "A thread calls the sleep() method for a fixed period. In which state is it while it sleeps?",
    "codeBlock": "",
    "language": "",
    "options": [
      "New",
      "Timed waiting",
      "Runnable",
      "Terminated"
    ],
    "answer": "Timed waiting",
    "explanation": "Calling **sleep()** puts the thread in the timed waiting state, so it waits for a definite time and not forever."
  },
  {
    "question": "A thread was created from an object that implements Runnable and start() was called. When does this thread finish?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the run() method returns",
      "When start() returns",
      "When its priority is changed",
      "When the main thread ends"
    ],
    "answer": "When the run() method returns",
    "explanation": "The run() method is the entry point of the new thread of execution, and **the thread completes when run() returns**."
  },
  {
    "question": "In the constructor of a class that implements Runnable, the statement new Thread(this, \"Demo Thread\") is followed by start(). Which run() method does the new thread execute?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No run() method, until the main thread calls join()",
      "The run() method of the main thread's class",
      "The run() method of the object passed as the first argument",
      "The run() method of the Thread class, which is empty"
    ],
    "answer": "The run() method of the object passed as the first argument",
    "explanation": "The first argument says which object's run() method the new thread calls when start() begins execution."
  },
  {
    "question": "The main thread calls join() on a child thread that is still running. In which state is the main thread until the child finishes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Timed waiting",
      "Waiting",
      "New",
      "Terminated"
    ],
    "answer": "Waiting",
    "explanation": "A thread that calls **join()** is considered to be in the waiting state until the child threads finish their duties."
  },
  {
    "question": "In Java synchronization, what is a monitor?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A scheduler that orders threads by their priority",
      "A mutex-like lock that only one thread can own at a time",
      "A method that pauses a thread for a set time",
      "A thread that supervises the state of other threads"
    ],
    "answer": "A mutex-like lock that only one thread can own at a time",
    "explanation": "A **monitor** is an object used as a mutually exclusive lock (mutex), and only one thread can possess it at a particular time."
  },
  {
    "question": "Which keyword, placed in a method declaration, makes a thread obtain the object's monitor when it calls that method?",
    "codeBlock": "",
    "language": "",
    "options": [
      "static",
      "synchronized",
      "volatile",
      "final"
    ],
    "answer": "synchronized",
    "explanation": "Invoking a method declared with the **synchronized** keyword enters the object's monitor; `volatile`, `static` and `final` do not provide this locking."
  },
  {
    "question": "Thread A is running the synchronized method deposit() on an Account object. Thread B now calls the synchronized method withdraw() on the same Account object. What happens to thread B?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It makes thread A pause so that B can run first",
      "It is terminated with an error by the JVM",
      "It runs at once because the method is a different one",
      "It waits until thread A leaves the object's monitor"
    ],
    "answer": "It waits until thread A leaves the object's monitor",
    "explanation": "While one thread is inside a synchronized method, other threads calling it **or any other synchronized method** on the same instance have to wait."
  },
  {
    "question": "Three threads call the same non-synchronized method on one object, and their printed output is mixed up. Which description fits this situation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Thread contention, because the threads queue for one lock",
      "A race condition, because the threads compete in the same method",
      "Deadlock, because each thread waits for locks held by the others",
      "Starvation, because one thread keeps getting the lock first"
    ],
    "answer": "A race condition, because the threads compete in the same method",
    "explanation": "Nothing stops the threads from running the same method on the same object together, so they race to finish it: a **race condition**. No lock is involved, so the other terms do not apply."
  },
  {
    "question": "What does a call to Thread.sleep(1200) do to the thread that executes it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It resumes a suspended thread after 1.2 seconds",
      "It pauses the current thread for 1.2 seconds",
      "It terminates the current thread after 1.2 seconds",
      "It starts a new thread that runs for 1.2 seconds"
    ],
    "answer": "It pauses the current thread for 1.2 seconds",
    "explanation": "`Thread.sleep()` **pauses the current thread** for the given time, which lets another thread take over in the meantime."
  },
  {
    "question": "Every call to a synchronized method makes a thread acquire and later release a lock. Which loophole of synchronization does this cost belong to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Race condition",
      "Starvation",
      "Performance overhead",
      "Deadlock"
    ],
    "answer": "Performance overhead",
    "explanation": "Acquiring and releasing locks is time-consuming, which is the **performance overhead** of synchronization, most visible with many threads."
  },
  {
    "question": "In a synchronized program, thread X always grabs the lock before thread Y, so Y almost never gets to execute. Which loophole is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reduced scalability",
      "Complexity and maintenance",
      "Performance overhead",
      "Starvation"
    ],
    "answer": "Starvation",
    "explanation": "When one thread consistently acquires the lock before others, the others are starved of resources: **starvation**."
  },
  {
    "question": "Which pair of methods, inherited from Object, is used in the safe replacement for suspend() and resume()?",
    "codeBlock": "",
    "language": "",
    "options": [
      "sleep() and join()",
      "wait() and notify()",
      "start() and run()",
      "yield() and interrupt()"
    ],
    "answer": "wait() and notify()",
    "explanation": "The replacement program removes the deprecated calls and uses **wait()** to suspend the thread and **notify()** to wake it."
  },
  {
    "question": "Why should suspend(), resume() and stop() not be used in new Java programs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They were removed because Java cannot pause a thread",
      "They work only on the main thread of a program",
      "They are deprecated because of risks such as inconsistent states",
      "They need the thread priority set to the maximum first"
    ],
    "answer": "They are deprecated because of risks such as inconsistent states",
    "explanation": "These methods are **deprecated** because of potential risks such as inconsistent states, so interruption techniques are recommended."
  },
  {
    "question": "Two threads update one shared Account through its synchronized methods. What does the program print?",
    "codeBlock": "class Account {\n    int balance = 1000;\n\n    synchronized void deposit(int amount) {\n        balance = balance + amount;\n    }\n\n    synchronized void withdraw(int amount) {\n        balance = balance - amount;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Account acc = new Account();\n        Thread t1 = new Thread(() -> {\n            for (int i = 0; i < 3; i++) {\n                acc.deposit(200);\n            }\n        });\n        Thread t2 = new Thread(() -> {\n            for (int i = 0; i < 4; i++) {\n                acc.withdraw(100);\n            }\n        });\n        t1.start();\n        t2.start();\n        t1.join();\n        t2.join();\n        System.out.println(acc.balance);\n    }\n}",
    "language": "java",
    "options": [
      "1600",
      "1200",
      "Different on each run",
      "600"
    ],
    "answer": "1200",
    "explanation": "Each synchronized call runs alone on the object, so no update is lost: 1000 + 3 x 200 - 4 x 100 = **1200**, whatever the thread order."
  },
  {
    "question": "Two threads each call increment() 1000 times on the same Counter, which is not synchronized. Which statement about the final value of count is correct?",
    "codeBlock": "class Counter {\n    int count;\n\n    void increment() {\n        count++;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Counter c = new Counter();\n        Runnable task = () -> {\n            for (int i = 0; i < 1000; i++) {\n                c.increment();\n            }\n        };\n        Thread a = new Thread(task);\n        Thread b = new Thread(task);\n        a.start();\n        b.start();\n        a.join();\n        b.join();\n        System.out.println(\"done\");\n    }\n}",
    "language": "java",
    "options": [
      "It may be less than 2000 because of a race condition",
      "It is always 0 because count is not synchronized",
      "It is always 1000 because only one thread can update count",
      "It is always exactly 2000 because join() waits for both threads"
    ],
    "answer": "It may be less than 2000 because of a race condition",
    "explanation": "`count++` from two threads on one object is unprotected, so updates can be lost; this is a **race condition**, and join() only waits for the end of the threads."
  },
  {
    "question": "In this program, how does the worker thread come to the end of its execution?",
    "codeBlock": "class Worker implements Runnable {\n    boolean running;\n    int count;\n\n    public void run() {\n        while (running) {\n            count++;\n            if (count == 3) {\n                running = false;\n            }\n        }\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Worker w = new Worker();\n        w.running = true;\n        Thread t = new Thread(w);\n        t.start();\n        t.join();\n        System.out.println(w.count);\n    }\n}",
    "language": "java",
    "options": [
      "Its loop checks the flag and ends when it is false",
      "main calls stop() on the worker thread",
      "main calls suspend() on the worker thread",
      "The join() call forces the worker to end"
    ],
    "answer": "Its loop checks the flag and ends when it is false",
    "explanation": "The thread controls its own execution: the **flag variable** `running` is checked in the loop, and when it becomes false the loop ends and run() returns."
  },
  {
    "question": "In this program the worker is blocked in wait() until main calls myresume(). What is the role of the notify() call inside myresume()?",
    "codeBlock": "class Worker implements Runnable {\n    boolean suspendFlag = true;\n    Thread t;\n\n    Worker() {\n        t = new Thread(this);\n        t.start();\n    }\n\n    public void run() {\n        synchronized (this) {\n            while (suspendFlag) {\n                try {\n                    wait();\n                } catch (InterruptedException e) {\n                    return;\n                }\n            }\n        }\n        System.out.println(\"Worker resumed\");\n    }\n\n    synchronized void myresume() {\n        suspendFlag = false;\n        notify();\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) throws InterruptedException {\n        Worker w = new Worker();\n        w.myresume();\n        w.t.join();\n        System.out.println(\"Main done\");\n    }\n}",
    "language": "java",
    "options": [
      "It makes main wait until the worker finishes",
      "It stops the worker thread permanently",
      "It wakes the waiting worker so it can recheck suspendFlag",
      "It sets suspendFlag back to true"
    ],
    "answer": "It wakes the waiting worker so it can recheck suspendFlag",
    "explanation": "myresume() clears the flag and calls **notify()** to wake the thread blocked in wait(); the thread then sees the flag is false and continues."
  },
  {
    "question": "Both threads run the same task, which uses synchronized (lock) on one shared object. What is guaranteed about the code inside the synchronized block?",
    "codeBlock": "import java.util.concurrent.atomic.AtomicInteger;\n\npublic class Main {\n    static final Object lock = new Object();\n    static final AtomicInteger inside = new AtomicInteger();\n    static final AtomicInteger clashes = new AtomicInteger();\n\n    public static void main(String[] args) throws InterruptedException {\n        Runnable task = () -> {\n            synchronized (lock) {\n                if (inside.incrementAndGet() > 1) {\n                    clashes.incrementAndGet();\n                }\n                try {\n                    Thread.sleep(50);\n                } catch (InterruptedException e) {\n                    clashes.incrementAndGet();\n                }\n                inside.decrementAndGet();\n            }\n        };\n        Thread a = new Thread(task);\n        Thread b = new Thread(task);\n        a.start();\n        b.start();\n        a.join();\n        b.join();\n        System.out.println(clashes.get() == 0 ? \"ok\" : \"overlap\");\n    }\n}",
    "language": "java",
    "options": [
      "Both threads execute it at the same time",
      "Each thread runs it only after the other has finished sleeping",
      "Only one thread is inside it at any moment",
      "Thread a always runs it before thread b"
    ],
    "answer": "Only one thread is inside it at any moment",
    "explanation": "A synchronized block on a shared object lets only one thread at a time into the critical section; it does not fix which thread goes first."
  }
];
