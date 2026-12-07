import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Why must an applet class such as SimpleAppletdemo be declared public?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It will be used by code that lies outside the program",
      "It has to import the AWT classes on behalf of the browser",
      "It cannot override paint() unless every field is public",
      "It must be able to call main() before any other method"
    ],
    "answer": "It will be used by code that lies outside the program",
    "explanation": "The class is declared **public** because it is used by code that is outside the program."
  },
  {
    "question": "A student wants an applet to show a greeting to the user inside the applet window. Which approach fits the way applets interact with the user?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Write a main() method that prints the greeting before the applet loads",
      "Draw the greeting through the AWT, using drawString() inside paint()",
      "Print the greeting to the console from the destroy() method at the end",
      "Print the greeting using the console-based I/O classes inside init()"
    ],
    "answer": "Draw the greeting through the AWT, using drawString() inside paint()",
    "explanation": "Applets work with the end user through the **AWT**, not through console-based I/O classes."
  },
  {
    "question": "While an applet is running, another window covers it and is then moved away. Which method is called so that the applet can show its output again?",
    "codeBlock": "",
    "language": "",
    "options": [
      "paint()",
      "destroy()",
      "init()",
      "stop()"
    ],
    "answer": "paint()",
    "explanation": "**paint()** is called whenever the applet must redraw its output, for instance after being covered and then uncovered."
  },
  {
    "question": "Why does this applet method fail to compile?",
    "codeBlock": "public void paint(Graphics a) {\n    a.drawString(10, 10, \"A Simple Java Applet\");\n}",
    "language": "java",
    "options": [
      "drawString() takes only the string, so both coordinates must be removed",
      "The string must be the first argument, followed by the two coordinates",
      "The two coordinates must be passed as strings rather than as integers",
      "drawString() must be called without any object, as a standalone method"
    ],
    "answer": "The string must be the first argument, followed by the two coordinates",
    "explanation": "The syntax is **drawString(String message, int a, int b)**: the text comes first, followed by the two coordinates where it starts."
  },
  {
    "question": "An applet usually has no main() method. When does it start execution?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When its class name is passed to an applet viewer or a browser",
      "When the compiler finishes producing the class file of the applet",
      "When a console-based application calls the applet's paint() method",
      "When the import statement for the AWT package has been processed"
    ],
    "answer": "When its class name is passed to an applet viewer or a browser",
    "explanation": "An applet starts when the **name of its class** is passed to an applet viewer or to a network browser."
  },
  {
    "question": "The source file SimpleApplet.java begins with a comment containing the APPLET tag, and the applet has already been compiled. Which command tests it without a separate HTML file?",
    "codeBlock": "",
    "language": "",
    "options": [
      "javac SimpleApplet.java",
      "java SimpleApplet.java",
      "appletviewer SimpleApplet.java",
      "appletviewer SimpleApplet.class"
    ],
    "answer": "appletviewer SimpleApplet.java",
    "explanation": "When the **APPLET tag is in a comment** of the source file, the compiled applet can be tested by opening the applet viewer with that source file."
  },
  {
    "question": "This plain Java class models the lifecycle methods of an applet. A browser loads the applet, the user goes to another page, returns once, and then the applet is removed from memory. If the methods are called as for a real applet, what is printed?",
    "codeBlock": "class LifeDemo {\n    public void init() {\n        System.out.print(\"init \");\n    }\n    public void start() {\n        System.out.print(\"start \");\n    }\n    public void stop() {\n        System.out.print(\"stop \");\n    }\n    public void destroy() {\n        System.out.print(\"destroy \");\n    }\n}",
    "language": "java",
    "options": [
      "init start stop init start stop destroy",
      "init start stop start destroy",
      "init start destroy init start destroy",
      "init start stop start stop destroy"
    ],
    "answer": "init start stop start stop destroy",
    "explanation": "**init()** runs only once, **start()** runs again on return, and **stop()** is always called before destroy()."
  },
  {
    "question": "The arrays a and b hold the x and y coordinates of the three corners of a triangle. Which statement completes this part of paint() so that the triangle is closed?",
    "codeBlock": "g.drawLine(a[0], b[0], a[1], b[1]);\ng.drawLine(a[1], b[1], a[2], b[2]);\n/* ____ */",
    "language": "java",
    "options": [
      "g.drawLine(a[0], b[0], a[1], b[1]);",
      "g.drawLine(a[3], b[3], a[0], b[0]);",
      "g.drawLine(a[2], b[2], a[0], b[0]);",
      "g.drawLine(a[2], a[0], b[2], b[0]);"
    ],
    "answer": "g.drawLine(a[2], b[2], a[0], b[0]);",
    "explanation": "The third side must join the **last corner** back to the first; index 3 does not exist in a three-element array."
  },
  {
    "question": "What should an applet do inside its destroy() method?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Redraw the output after the window is uncovered",
      "Restart the threads that were suspended earlier",
      "Initialize the variables that the program will use",
      "Free the resources that the applet may be using"
    ],
    "answer": "Free the resources that the applet may be using",
    "explanation": "**destroy()** is called when the applet is to be removed completely from memory, so resources should be released there."
  },
  {
    "question": "An applet's HTML page is stored in a folder named pages, while its class file is loaded from a folder named classes. A data file is kept beside the class file. Which method returns the URL needed to locate it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "getCodeBase()",
      "getParameter()",
      "getAppletContext()",
      "getDocumentBase()"
    ],
    "answer": "getCodeBase()",
    "explanation": "The **code base** is the directory from which the applet's class file was loaded; the document base is the directory holding the HTML file."
  },
  {
    "question": "Why should a developer be careful when relying on showDocument() to move the user to another page?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It throws a checked exception that stops the applet on failure",
      "It always opens a new window, even when no name is supplied",
      "It returns false on failure, which the caller must then check",
      "It returns nothing and throws no exception even if it fails"
    ],
    "answer": "It returns nothing and throws no exception even if it fails",
    "explanation": "**showDocument()** has no return value and raises no exception on failure, so the applet gets no sign that it did not work."
  },
  {
    "question": "An applet must display a help page in a separate browser window with a chosen name, keeping the current page where it is. Which call is suited to this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "showStatus(String), passing the page address",
      "showDocument(URL, String), passing the window name",
      "getParameter(String), passing the window name",
      "showDocument(URL), passing only the page address"
    ],
    "answer": "showDocument(URL, String), passing the window name",
    "explanation": "The two-argument **showDocument(URL, String)** accepts a name, which causes the document to appear in a new browser window of that name."
  },
  {
    "question": "Assume getParameter() behaves as it does in an applet, and the HTML page supplies width with the value 30 and height with the value 12. What does this code print?",
    "codeBlock": "String width = getParameter(\"width\");\nString height = getParameter(\"height\");\nSystem.out.println(width + height);",
    "language": "java",
    "options": [
      "30 12",
      "3012",
      "360",
      "42"
    ],
    "answer": "3012",
    "explanation": "**getParameter()** returns a String, so the + operator concatenates the two values; they must be converted before they can be added."
  },
  {
    "question": "A developer wants a simple way to watch the value of a variable while an applet runs, without disturbing what is drawn in the applet window. What is the suitable choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Load a new page for the value with showDocument()",
      "Draw the value over the output with drawString()",
      "Supply the value to the applet with a PARAM tag",
      "Send the value to the status window with showStatus()"
    ],
    "answer": "Send the value to the status window with showStatus()",
    "explanation": "The **status window** is separate from the applet window and serves as a straightforward debugging aid."
  },
  {
    "question": "This class models an applet that records its method calls in a field, which paint() would draw. The applet is initialized and started, painted once, and painted again after its window is uncovered. What does the field a hold then?",
    "codeBlock": "class Sample {\n    String a;\n\n    void init() {\n        a = \"init\";\n    }\n\n    void start() {\n        a += \" start\";\n    }\n\n    void paint() {\n        a += \" paint\";\n    }\n}",
    "language": "java",
    "options": [
      "init start paint start paint",
      "init start paint paint",
      "init start paint init start paint",
      "init start paint"
    ],
    "answer": "init start paint paint",
    "explanation": "Each **paint()** call appends to the same field; uncovering the window calls paint() again, not init() or start()."
  },
  {
    "question": "This loop uses the same steps that a banner applet applies to its message on each pass. What does it print?",
    "codeBlock": "String s = \"BANNER\";\nfor (int i = 0; i < 2; i++) {\n    char c = s.charAt(0);\n    s = s.substring(1, s.length());\n    s += c;\n}\nSystem.out.println(s);",
    "language": "java",
    "options": [
      "NNER",
      "NNERBA",
      "ANNERB",
      "ERBANN"
    ],
    "answer": "NNERBA",
    "explanation": "Each pass moves the first character to the end, a **left rotation**; after two passes B and A have moved behind NNER."
  },
  {
    "question": "Inside a banner applet's start() method, a Thread variable a is created from the applet and then a.start() is called. What does a.start() do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Calls Thread's start(), which causes run() to begin executing",
      "Calls init() on the new thread, which sets the applet colors",
      "Calls paint() directly, which draws the banner a single time",
      "Calls the applet's start() again, which creates one more thread"
    ],
    "answer": "Calls Thread's start(), which causes run() to begin executing",
    "explanation": "**a.start()** is the method declared by Thread and leads to run(); it is a different method from the start() declared by Applet."
  },
  {
    "question": "Which statement correctly contrasts a Java application with a Java applet?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An application must have a graphical interface; an applet can give only console-based output",
      "An application runs on the OS with a virtual machine; an applet runs within a web browser",
      "An application runs within a web browser; an applet runs on the OS without browser or viewer",
      "An application is embedded using the APPLET tag; an applet is started from its main() method"
    ],
    "answer": "An application runs on the OS with a virtual machine; an applet runs within a web browser",
    "explanation": "A **Java application** executes on the underlying operating system with a virtual machine, while an **applet** is embedded in a web page and runs in the browser."
  },
  {
    "question": "One HTML file contains two APPLET tags. How does its behaviour in an applet viewer differ from that in a web browser?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The viewer shows both applets in one window; a browser opens a window for each one",
      "The viewer runs only the first APPLET tag; a browser runs only the last APPLET tag",
      "The viewer opens each applet in its own window; a browser can show both on one page",
      "The viewer ignores the width and height values; a browser ignores the CODE value"
    ],
    "answer": "The viewer opens each applet in its own window; a browser can show both on one page",
    "explanation": "An **applet viewer** executes each APPLET tag in a separate window, while web browsers allow many applets on a single page."
  },
  {
    "question": "An APPLET tag in a page gives CODE, WIDTH and HEIGHT but omits CODEBASE. Where is the applet's class file looked for?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In the directory named by the ALT attribute text",
      "In the directory of the HTML document's URL",
      "In the directory from which the viewer was started",
      "In the directory where the browser is installed"
    ],
    "answer": "In the directory of the HTML document's URL",
    "explanation": "**CODEBASE** is optional; when it is not specified, the HTML document's URL directory is used."
  },
  {
    "question": "Two applets are placed on one page, and the first must locate the second by calling getApplet(). Which attribute should the second applet's tag include?",
    "codeBlock": "",
    "language": "",
    "options": [
      "ALIGN",
      "NAME",
      "ALT",
      "CODEBASE"
    ],
    "answer": "NAME",
    "explanation": "**NAME** gives the applet instance a name, which helps other applets locate and communicate with it through getApplet()."
  },
  {
    "question": "The page holding an image applet has a single PARAM tag, whose name is picture and whose value is logo.jpg. Assume getParameter() returns null for a name that no PARAM tag supplies. What does this code print?",
    "codeBlock": "String iURL = getParameter(\"image\");\nif (iURL == null) {\n    iURL = \"java.jpg\";\n}\nSystem.out.println(iURL);",
    "language": "java",
    "options": [
      "logo.jpg",
      "null",
      "java.jpg",
      "image"
    ],
    "answer": "java.jpg",
    "explanation": "No parameter named **image** is supplied, so the null check replaces the missing value with the default file name."
  },
  {
    "question": "A student adds this statement to a program that imports java.awt.Graphics. Why does it fail to compile?",
    "codeBlock": "Graphics gp = new Graphics();",
    "language": "java",
    "options": [
      "Graphics is an interface, so it must be implemented with a new class",
      "Graphics is an abstract class, so it cannot be instantiated directly",
      "Graphics is a final class, so only static methods can be called on it",
      "Graphics has a constructor that requires a colour and a font argument"
    ],
    "answer": "Graphics is an abstract class, so it cannot be instantiated directly",
    "explanation": "Graphics is declared as a **public abstract class**, and an abstract class cannot be created with new. A paint method receives a ready Graphics object as its parameter."
  },
  {
    "question": "An applet window is 200 pixels wide and 200 pixels high. Its paint method draws a rectangle that extends well beyond the right edge. What happens?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The output is automatically clipped to fit the applet window",
      "The rectangle is scaled down so that all four sides stay visible",
      "The applet window is enlarged until the whole rectangle fits",
      "An exception is thrown and none of the rectangle is displayed"
    ],
    "answer": "The output is automatically clipped to fit the applet window",
    "explanation": "When a graphics object exceeds the window dimensions, the output is **clipped** automatically; the window and the shape are not resized."
  },
  {
    "question": "A program calls drawString with the arguments (\"Total\", 40, 100). How is the value 100 used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is the y position of the vertical centre of the string",
      "It is the y position of the top edge of the tallest letter",
      "It is the maximum width in pixels allowed for the string",
      "It is the y position of the baseline of the string"
    ],
    "answer": "It is the y position of the baseline of the string",
    "explanation": "In drawString, x gives the left position and y specifies the **baseline** of the string, not its top edge."
  },
  {
    "question": "Which call draws only the outline of a circle that is 60 pixels across?",
    "codeBlock": "",
    "language": "",
    "options": [
      "drawRect(20, 20, 60, 60)",
      "drawOval(20, 20, 60, 60)",
      "drawLine(20, 20, 60, 60)",
      "drawOval(20, 20, 60, 30)"
    ],
    "answer": "drawOval(20, 20, 60, 60)",
    "explanation": "drawOval draws the outline of an oval inside the given rectangle, and it forms a **circle** when width equals height."
  },
  {
    "question": "Which Graphics method produces a filled, pie-shaped section, as needed for a pie chart?",
    "codeBlock": "",
    "language": "",
    "options": [
      "drawOval",
      "drawRoundRect",
      "fillArc",
      "drawArc"
    ],
    "answer": "fillArc",
    "explanation": "**fillArc** draws a filled arc, which is a pie-shaped section. drawArc draws an arc using the specified angles but is not the filled form."
  },
  {
    "question": "A drawing tool needs a rectangle that can look either raised or lowered, chosen by a boolean argument. Which method fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "drawRect",
      "drawPolygon",
      "draw3DRect",
      "drawRoundRect"
    ],
    "answer": "draw3DRect",
    "explanation": "**draw3DRect** takes a boolean raised argument and draws a rectangle with a raised or lowered effect."
  },
  {
    "question": "This code models a paint method in which each print stands for drawing a circle in the current colour, and each assignment to color stands for a setColor call. The starting colour is the default. What is printed?",
    "codeBlock": "String color = \"black\";\nfor (int a = 1; a <= 4; a++) {\n    if (a % 2 == 0) {\n        System.out.print(\"fill-\" + color + \" \");\n        color = \"black\";\n    } else {\n        System.out.print(\"draw-\" + color + \" \");\n        color = \"red\";\n    }\n}",
    "language": "java",
    "options": [
      "draw-black fill-red draw-black fill-red",
      "draw-black fill-black draw-red fill-red",
      "draw-black fill-red draw-red fill-black",
      "draw-red fill-black draw-red fill-black"
    ],
    "answer": "draw-black fill-red draw-black fill-red",
    "explanation": "A colour change affects only what is drawn **after** it. The first circle uses the default black, then each even circle is red and each following odd circle is black."
  },
  {
    "question": "An applet draws circles in a loop, calling fillOval(90, a*50+10, 50, 50) when a is even and drawOval with the same arguments when a is odd. This code prints the y values passed to fillOval. What is the output?",
    "codeBlock": "for (int a = 1; a <= 4; a++) {\n    if (a % 2 == 0) {\n        System.out.print((a * 50 + 10) + \" \");\n    }\n}",
    "language": "java",
    "options": [
      "110 210",
      "60 110 160 210",
      "100 200",
      "60 160"
    ],
    "answer": "110 210",
    "explanation": "Only the even values a = 2 and a = 4 reach the filled branch, giving y = **110** and **210**."
  },
  {
    "question": "The loop below computes the angles that a pie-drawing paint method would pass to fillArc. It prints the start angle of the last slice and the angle at which that slice ends. What is the output?",
    "codeBlock": "int numSlices = 7;\nint degrees = (int) (360.0 / numSlices);\nint startAngle = 0;\nint slice = 1;\nwhile (slice <= numSlices) {\n    if (slice != 1) {\n        startAngle = startAngle + degrees;\n    }\n    slice++;\n}\nSystem.out.println(startAngle + \" \" + (startAngle + degrees));",
    "language": "java",
    "options": [
      "309 360",
      "306 357",
      "255 306",
      "357 408"
    ],
    "answer": "306 357",
    "explanation": "The cast truncates 51.43 to **51**. The start angle is increased six times, giving 306, and the last slice ends at 357, short of a full circle."
  },
  {
    "question": "The arrays below are passed to drawPolygon. The loop labels each side between consecutive points as H (horizontal), V (vertical) or D (diagonal). What is printed?",
    "codeBlock": "int[] xpoints = {30, 200, 30, 200, 30};\nint[] ypoints = {30, 30, 200, 200, 30};\nfor (int i = 0; i < 4; i++) {\n    boolean flat = ypoints[i] == ypoints[i + 1];\n    boolean upright = xpoints[i] == xpoints[i + 1];\n    System.out.print(flat ? \"H \" : upright ? \"V \" : \"D \");\n}",
    "language": "java",
    "options": [
      "V D V D",
      "H D H D",
      "D H D H",
      "H V H V"
    ],
    "answer": "H D H D",
    "explanation": "The points run (30,30), (200,30), (30,200), (200,200), (30,30), so horizontal sides alternate with diagonals, producing an **hourglass** rather than a square."
  },
  {
    "question": "Why is AWT described as heavyweight?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its components use the resources of the underlying operating system",
      "Its components can be used only after being downloaded from a server",
      "Its package holds more classes than the rest of the Java library",
      "Its components are all painted by Java without help from the system"
    ],
    "answer": "Its components use the resources of the underlying operating system",
    "explanation": "AWT is **heavyweight** because its components use the resources of the underlying operating system."
  },
  {
    "question": "A developer wants one box holding three buttons to be placed, as a single unit, inside a larger box that also holds a label. What makes this arrangement possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A Component can hold any number of other Component objects",
      "A Button can act as the parent of the other buttons in its group",
      "A Container can hold other Container objects as well as components",
      "A Window can be placed inside any other object on the screen"
    ],
    "answer": "A Container can hold other Container objects as well as components",
    "explanation": "A **Container** can store other components, including other containers, which gives a multi-level containment structure."
  },
  {
    "question": "The loop walks from the AWT class Panel up through its superclasses, stopping before Object. What does it print?",
    "codeBlock": "Class<?> c = java.awt.Panel.class;\nwhile (c != Object.class) {\n    System.out.print(c.getSimpleName() + \" \");\n    c = c.getSuperclass();\n}",
    "language": "java",
    "options": [
      "Panel Window Component",
      "Panel Frame Window",
      "Panel Container Component",
      "Panel Component Container"
    ],
    "answer": "Panel Container Component",
    "explanation": "Panel is a subclass of **Container**, and Container is in turn a child class of **Component**. Window and Frame are on a different branch from Panel."
  },
  {
    "question": "Why does an applet running inside a browser show no title bar, menu bar or border of its own?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its superclass Window removes them from top-level windows",
      "Its superclass Panel is a window without these features",
      "Its superclass Dialog allows only a message area to be drawn",
      "Its superclass Frame hides these features inside browsers"
    ],
    "answer": "Its superclass Panel is a window without these features",
    "explanation": "**Panel** is the superclass of Applet, and a Panel does not include a title bar, menu bar or border."
  },
  {
    "question": "What is meant by saying that the Window class creates a top-level window?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The window always stays in front of all other windows",
      "The window is placed at the upper edge of the screen",
      "The window is the root superclass of the AWT classes",
      "The window is not contained within any other object"
    ],
    "answer": "The window is not contained within any other object",
    "explanation": "A **top-level window** is not included within any other object; it sits directly on the monitor."
  },
  {
    "question": "An applet creates a Frame, and the new window carries a message such as \"Java Applet Window\". What is the purpose of this message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To warn the user that an applet, not local software, opened the window",
      "To show the user that the window cannot be resized or closed by hand",
      "To tell the user that the applet has finished loading all its classes",
      "To remind the developer to call the stop method before leaving the page"
    ],
    "answer": "To warn the user that an applet, not local software, opened the window",
    "explanation": "The caution message tells the end user that the window was **initiated by an applet** and not by software running on their computer."
  },
  {
    "question": "A class extends Frame and implements MouseListener and MouseMotionListener. What do the two add...Listener(this) calls in its constructor achieve?",
    "codeBlock": "SampleFrame(String title) {\n        super(title);\n        addMouseListener(this);\n        addMouseMotionListener(this);\n    }",
    "language": "java",
    "options": [
      "The frame is made visible each time the mouse passes over it",
      "The frame is registered to receive its own mouse events",
      "The frame is added as a child component of the applet window",
      "A separate adapter object is created to handle window events"
    ],
    "answer": "The frame is registered to receive its own mouse events",
    "explanation": "Passing **this** registers the frame object as the listener, so it receives its own mouse and mouse-motion events."
  },
  {
    "question": "This code models the state updates made by the drag and move handlers of a frame, with the coordinates passed in directly. What is printed?",
    "codeBlock": "static String s = \"\";\nstatic int msX = 10, msY = 40, mvX = 0, mvY = 0;\n\nstatic void mouseDragged(int x, int y) {\n    msX = x;\n    msY = y;\n    mvX = x;\n    mvY = y;\n    s = \"*\";\n}\n\nstatic void mouseMoved(int x, int y) {\n    mvX = x;\n    mvY = y;\n}\n\npublic static void main(String[] args) {\n    mouseDragged(30, 50);\n    mouseMoved(70, 90);\n    System.out.println(s + \" \" + msX + \",\" + msY + \" \" + mvX + \",\" + mvY);\n}",
    "language": "java",
    "options": [
      "* 70,90 70,90",
      "* 30,50 70,90",
      "* 10,40 70,90",
      "* 30,50 30,50"
    ],
    "answer": "* 30,50 70,90",
    "explanation": "Dragging updates the message and both coordinate pairs, but **mouseMoved** changes only mvX and mvY, so the message stays at (30, 50)."
  },
  {
    "question": "A developer adds several components to an applet but never calls setLayout(). What happens to the positioning of these components?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each component stays hidden until setLayout() is called",
      "The default layout manager is applied automatically",
      "The compiler rejects the applet for lacking a layout",
      "Layout management is disabled until bounds are set"
    ],
    "answer": "The default layout manager is applied automatically",
    "explanation": "When there is no call to setLayout(), the **default layout manager** is used automatically. Layout management is disabled only when null is passed explicitly."
  },
  {
    "question": "These statements are in the init() method of an applet. How are the three components arranged?",
    "codeBlock": "setLayout(new BorderLayout());\nadd(new Button(\"Print\"), BorderLayout.SOUTH);\nadd(new Label(\"Report\"), BorderLayout.NORTH);\nadd(new TextArea(), BorderLayout.CENTER);",
    "language": "java",
    "options": [
      "Button at the top, label below it, text area at the bottom of the applet",
      "Label at the left, button at the right, text area in a narrow middle strip",
      "Button at the top, label at the bottom, text area in the large middle area",
      "Label at the top, button at the bottom, text area in the large middle area"
    ],
    "answer": "Label at the top, button at the bottom, text area in the large middle area",
    "explanation": "In **BorderLayout** the region constant, not the order of the add() calls, decides the place: NORTH is the top edge, SOUTH the bottom edge and CENTER the one large area."
  },
  {
    "question": "A container's layout is set with new FlowLayout(), without any arguments. How are its components placed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Centred, with five pixels of space between components",
      "Centred, in a single column with one component per row",
      "Left-aligned, with no space left between components",
      "At the four edges, with one large component in the middle"
    ],
    "answer": "Centred, with five pixels of space between components",
    "explanation": "The no-argument **FlowLayout** constructor centres the components and leaves **five pixels** of space between them."
  },
  {
    "question": "The container using this code is just wide enough for four of the check boxes on one line, and uses the default component direction. How do the check boxes appear?",
    "codeBlock": "setLayout(new FlowLayout(FlowLayout.LEFT));\nfor (int i = 1; i <= 6; i++) {\n    add(new Checkbox(\"Option \" + i));\n}",
    "language": "java",
    "options": [
      "Four on the first line, then two starting at the left of the next line",
      "All six on one line, each made narrower so that they fit the width",
      "Six lines with one check box on each, aligned to the left edge",
      "Four on the first line, then two centred on the line below the first"
    ],
    "answer": "Four on the first line, then two starting at the left of the next line",
    "explanation": "**FlowLayout** places components like words in a text editor and moves to the next line when one is full. FlowLayout.LEFT aligns each line to the left."
  },
  {
    "question": "The button must keep exactly the position and size given in setBounds(), with no layout manager arranging it. Which statement fills the gap?",
    "codeBlock": "/* ____ */\nButton ok = new Button(\"OK\");\nok.setBounds(20, 30, 80, 25);\nadd(ok);",
    "language": "java",
    "options": [
      "setLayout(new GridLayout());",
      "setLayout(new FlowLayout());",
      "setLayout(new BorderLayout());",
      "setLayout(null);"
    ],
    "answer": "setLayout(null);",
    "explanation": "Passing **null** to setLayout() disables the layout manager, so the shape and location of each component are set manually with setBounds(). The other statements install a manager that positions the button itself."
  },
  {
    "question": "What kind of grid does this code request for the eight buttons?",
    "codeBlock": "setLayout(new GridLayout(0, 3));\nfor (int i = 1; i <= 8; i++) {\n    add(new Button(\"Item \" + i));\n}",
    "language": "java",
    "options": [
      "Three columns and no rows, so that no button is displayed",
      "Three columns, with the number of rows left unlimited",
      "Three rows, with the number of columns left unlimited",
      "One column of eight rows, with three pixels between them"
    ],
    "answer": "Three columns, with the number of rows left unlimited",
    "explanation": "The arguments of **GridLayout** are rows then columns. A row count of **zero** allows columns of unlimited length, so the 3 fixes only the number of columns."
  },
  {
    "question": "An applet must let the user switch between two groups of check boxes, showing one group at a time. Which arrangement follows the usual way of building this with CardLayout?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each group panel uses CardLayout, and both panels are added straight to the applet",
      "A deck panel uses CardLayout, and each group sits on its own panel added to the deck",
      "Each check box is added to the applet separately, and CardLayout is set on each one",
      "A deck panel uses GridLayout, and each group panel inside it is set to use CardLayout"
    ],
    "answer": "A deck panel uses CardLayout, and each group sits on its own panel added to the deck",
    "explanation": "The panel holding the **deck** has CardLayout as its layout manager, and each **card** is typically another Panel that carries its own components."
  },
  {
    "question": "Which statement fills the gap so that the card named \"Other\" is displayed?",
    "codeBlock": "CardLayout cardLO = new CardLayout();\nPanel osCards = new Panel();\nosCards.setLayout(cardLO);\nosCards.add(new Panel(), \"Windows\");\nosCards.add(new Panel(), \"Other\");\n/* ____ */",
    "language": "java",
    "options": [
      "cardLO.show(\"Other\", osCards);",
      "osCards.show(cardLO, \"Other\");",
      "cardLO.show(osCards, \"Other\");",
      "cardLO.first(osCards);"
    ],
    "answer": "cardLO.show(osCards, \"Other\");",
    "explanation": "**show()** is a method of CardLayout that takes the container holding the cards first and the card name second. first() would display the first card, which is \"Windows\"."
  },
  {
    "question": "Which card is showing in the deck after these statements run?",
    "codeBlock": "CardLayout layout = new CardLayout();\nPanel deck = new Panel();\ndeck.setLayout(layout);\nString[] names = {\"Login\", \"Menu\", \"Help\"};\nfor (String name : names) {\n    Panel card = new Panel();\n    card.setName(name);\n    deck.add(card, name);\n}\nlayout.last(deck);\nlayout.next(deck);\nlayout.next(deck);",
    "language": "java",
    "options": [
      "No card is showing",
      "Help",
      "Menu",
      "Login"
    ],
    "answer": "Menu",
    "explanation": "last() shows \"Help\". **next()** cycles from the last card back to the first, \"Login\", and the second next() moves on to \"Menu\"."
  },
  {
    "question": "What does this code print?",
    "codeBlock": "GridBagConstraints gbc = new GridBagConstraints();\nSystem.out.println(gbc.gridwidth + \" \" + gbc.gridheight + \" \" + gbc.weightx);",
    "language": "java",
    "options": [
      "1 1 1.0",
      "0 0 1.0",
      "0 0 0.0",
      "1 1 0.0"
    ],
    "answer": "1 1 0.0",
    "explanation": "A new **GridBagConstraints** object has a gridwidth and gridheight of **1** cell and a weightx of **0.0**."
  },
  {
    "question": "In a grid bag layout, one column should receive more of the horizontal space than the others. Which GridBagConstraints change achieves this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Give its components a higher gridx value",
      "Give its components a different anchor value",
      "Give its components a higher weightx value",
      "Give its components a higher weighty value"
    ],
    "answer": "Give its components a higher weightx value",
    "explanation": "**weightx** determines how horizontal space is distributed, and higher values receive more. weighty does the same for vertical space."
  },
  {
    "question": "An applet should show its text in red on a cyan background from the moment it first appears. Which pair of calls, and which method to place them in, suits this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "setForeground(Color.red) and setBackground(Color.cyan), placed in destroy()",
      "getForeground() and getBackground(), placed in init() with the two colours",
      "setForeground(Color.cyan) and setBackground(Color.red), placed in init()",
      "setForeground(Color.red) and setBackground(Color.cyan), placed in init()"
    ],
    "answer": "setForeground(Color.red) and setBackground(Color.cyan), placed in init()",
    "explanation": "**setForeground()** sets the colour in which text is shown and **setBackground()** sets the window colour; init() is a good place to set both. The get methods only report the current settings."
  }
];
