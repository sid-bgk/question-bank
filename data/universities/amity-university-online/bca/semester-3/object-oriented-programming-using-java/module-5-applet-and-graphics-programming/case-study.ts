import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "A Page-Switching Help Desk Applet for a College Library",
    "description": "Hillview College Library is replacing a paper notice board with a small applet on a help-desk computer. The librarian wants one screen with a title that stays across the top, a row of navigation controls that stays across the bottom, and a large middle area whose content changes.\n\nThe middle area has three pages that share the same space, and only one may be visible at a time:\n\n1. **Search**: the opening page, with a few search controls.\n2. **Fees**: six short labels and values (fine per day, card replacement and so on), to be shown as neat pairs in two columns.\n3. **Help**: an enquiry form in which a large message box spans the width of two cells, while the name and roll number fields are much smaller.\n\nThe controls at the bottom are **Next**, **Back**, **Home** and **Fees**. Next and Back move through the pages in the order listed. Home returns to the opening page, and Fees jumps straight to the fee details from anywhere.\n\nA trainee has written the starting code below. It builds only the page-switching part, using plain panels as pages, and replaces button clicks with a list of command strings so that the navigation can be tested from the console. Two parts are still marked TODO: adding a page to the deck, and handling a command. The names layout and deck refer to the CardLayout object and the panel that holds the pages.",
    "codeBlock": "import java.awt.*;\n\npublic class Main {\n    static CardLayout layout = new CardLayout();\n    static Panel deck = new Panel();\n\n    static void addPage(String name) {\n        Panel page = new Panel();\n        page.setName(name);\n        // TODO: add this page to the deck under its name\n    }\n\n    static void press(String command) {\n        // TODO: handle \"next\", \"back\", \"home\" and \"fees\"\n    }\n\n    static String visiblePage() {\n        for (Component c : deck.getComponents()) {\n            if (c.isVisible()) {\n                return c.getName();\n            }\n        }\n        return \"none\";\n    }\n\n    public static void main(String[] args) {\n        deck.setLayout(layout);\n        addPage(\"Search\");\n        addPage(\"Fees\");\n        addPage(\"Help\");\n        String[] presses = {\"next\", \"next\", \"next\", \"back\", \"fees\", \"home\"};\n        for (String command : presses) {\n            press(command);\n            System.out.println(command + \" -> \" + visiblePage());\n        }\n    }\n}",
    "language": "java",
    "mcq": [
      {
        "question": "Which layout manager best matches the overall screen with its fixed title, bottom controls and large changing middle area?",
        "codeBlock": "",
        "language": "",
        "options": [
          "FlowLayout",
          "BorderLayout",
          "CardLayout",
          "GridLayout"
        ],
        "answer": "BorderLayout",
        "explanation": "**BorderLayout** provides narrow edge regions such as north and south and one large center area. CardLayout is needed only inside the middle area."
      },
      {
        "question": "The Fees page must show its six labels and values in order as three label-value pairs in two columns. Which statement sets this up on that page's panel, named fees?",
        "codeBlock": "",
        "language": "",
        "options": [
          "fees.setLayout(new BorderLayout(3, 2));",
          "fees.setLayout(new GridLayout(3, 2));",
          "fees.setLayout(new CardLayout(3, 2));",
          "fees.setLayout(new GridLayout(2, 3));"
        ],
        "answer": "fees.setLayout(new GridLayout(3, 2));",
        "explanation": "**GridLayout(rows, columns)** with 3 and 2 gives three rows of two cells. The two-argument BorderLayout and CardLayout constructors set pixel gaps instead."
      },
      {
        "question": "On the Help page, the name field is smaller than its grid bag cell and should be stretched across the cell's width without growing taller. Which constraint setting does this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "fill = GridBagConstraints.HORIZONTAL",
          "fill = GridBagConstraints.VERTICAL",
          "fill = GridBagConstraints.NONE",
          "fill = GridBagConstraints.BOTH"
        ],
        "answer": "fill = GridBagConstraints.HORIZONTAL",
        "explanation": "**fill** says how a component smaller than its cell is resized; HORIZONTAL widens it only, whereas BOTH would also change its height and NONE is the default."
      },
      {
        "question": "For the message box on the Help page to span two cells across, which constraint should be set to 2 before the box is added?",
        "codeBlock": "",
        "language": "",
        "options": [
          "gridx",
          "gridheight",
          "ipadx",
          "gridwidth"
        ],
        "answer": "gridwidth",
        "explanation": "**gridwidth** gives the width of a component in cells. gridx gives the cell's X coordinate and ipadx extra horizontal space."
      }
    ],
    "briefs": [
      {
        "question": "Complete the two TODO parts of the starting code so that each command moves the deck as the librarian described. Explain your solution and trace the pages shown for the commands in main.",
        "answer": "The deck is a panel whose layout manager is **CardLayout**. Each page is a separate panel, and only one of them is shown at a time. The solution completes the two TODO parts and leaves the rest of the starting code unchanged.\n\n### 1. Building the deck\n\nIn `main`, `deck.setLayout(layout)` makes the CardLayout object the manager of the deck panel. Inside `addPage`, the statement `deck.add(page, name)` adds the page with a string that names the card. The three calls add Search, Fees and Help in that order, so Search is the first card and Help is the last.\n\n### 2. Handling commands\n\nCardLayout activates a card through its own methods. Each takes the container that holds the cards, here `deck`.\n\n| Command | Call | Effect |\n|---|---|---|\n| next | `layout.next(deck)` | shows the following card |\n| back | `layout.previous(deck)` | shows the preceding card |\n| home | `layout.first(deck)` | shows the first card |\n| fees | `layout.show(deck, \"Fees\")` | shows the card with that name |\n\nThe commands are compared with `equals`, and exactly one branch runs for each.\n\n### 3. Tracing the test run\n\n1. The deck starts on Search. The first `next` shows Fees.\n2. The second `next` shows Help.\n3. The third `next` is pressed on the last card, so it cycles back to Search.\n4. `back` is pressed on the first card, so it cycles to the last card, Help.\n5. `fees` jumps to Fees by name.\n6. `home` returns to Search.\n\n### 4. Why no extra boundary checks are needed\n\nBoth `next()` and `previous()` wrap around the ends of the deck on their own. The program therefore does not keep an index of the current page or test for the first and last pages.\n\n### 5. Moving to real buttons\n\nIn the applet, each command would come from a push button that has registered an action listener. `actionPerformed` can find the button with `getSource()` and make the matching CardLayout call, as the operating system example does with its two buttons.\n\nThe solution relies on CardLayout to track the visible page, so the code only states which move is wanted.",
        "codeBlock": "import java.awt.*;\n\npublic class Main {\n    static CardLayout layout = new CardLayout();\n    static Panel deck = new Panel();\n\n    static void addPage(String name) {\n        Panel page = new Panel();\n        page.setName(name);\n        deck.add(page, name);\n    }\n\n    static void press(String command) {\n        if (command.equals(\"next\")) {\n            layout.next(deck);\n        } else if (command.equals(\"back\")) {\n            layout.previous(deck);\n        } else if (command.equals(\"home\")) {\n            layout.first(deck);\n        } else if (command.equals(\"fees\")) {\n            layout.show(deck, \"Fees\");\n        }\n    }\n\n    static String visiblePage() {\n        for (Component c : deck.getComponents()) {\n            if (c.isVisible()) {\n                return c.getName();\n            }\n        }\n        return \"none\";\n    }\n\n    public static void main(String[] args) {\n        deck.setLayout(layout);\n        addPage(\"Search\");\n        addPage(\"Fees\");\n        addPage(\"Help\");\n        String[] presses = {\"next\", \"next\", \"next\", \"back\", \"fees\", \"home\"};\n        for (String command : presses) {\n            press(command);\n            System.out.println(command + \" -> \" + visiblePage());\n        }\n    }\n}",
        "language": "java"
      },
      {
        "question": "Recommend the layout managers for the whole screen and for each of the three pages, and justify how they would be combined.",
        "answer": "The screen has two different needs: fixed areas that are always visible, and a changing area where pages replace one another. No single layout manager described here meets both, so panels with different managers should be nested.\n\n### 1. Why use layout managers at all\n\nA layout manager positions and sizes components in a defined manner. It is set with `setLayout()`. Passing null disables it, and then the developer must give the shape and location of every component with `setBounds()`. For a screen with several pages this is much extra work, so a layout manager is the normal choice.\n\n### 2. Outer screen: BorderLayout\n\nBorderLayout has narrow components at the north, south, east and west edges and one large area in the center.\n\n- Title in `BorderLayout.NORTH`\n- Panel of navigation buttons in `BorderLayout.SOUTH`\n- Deck panel in `BorderLayout.CENTER`\n\nThe button panel can use **FlowLayout**, which places the four buttons one after another like words in a line.\n\n### 3. Middle area: CardLayout\n\nThe deck panel uses CardLayout. Search, Fees and Help are each built as a panel and added to the deck with a name. Buttons then call `first()`, `next()`, `previous()` or `show()`.\n\n### 4. Inside the pages\n\n| Page | Manager | Reason |\n|---|---|---|\n| Search | FlowLayout | a few controls placed line by line |\n| Fees | GridLayout(3, 2) | two-dimensional grid for the pairs |\n| Help | GridBagLayout | components of different sizes |\n\nFor the Help page, a `GridBagConstraints` object is set for each component. `gridwidth = 2` lets the message box span two cells, `fill` controls how a component is resized within its cell, and `anchor` places a smaller component within the cell.\n\n### 5. Order of construction\n\n1. Create the panels and set each layout.\n2. Add components to each page panel.\n3. Add the page panels to the deck.\n4. Add the deck and the other areas to the applet.\n5. Register listeners on the buttons.\n\nThis nesting keeps the title and controls in place while only the middle content changes.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
