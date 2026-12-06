import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Cleaning and De-duplicating Club Sign-up E-mails",
    "description": "The Campus Coding Club at a fictional college, Hillview Institute, collects sign-up e-mail addresses from a paper form that volunteers type into a Java program. The raw entries are messy: some have spaces before or after the address, some are typed in capital letters, some students sign up twice, and some entries are not college addresses at all.\n\nThe club secretary has set these rules for each raw entry:\n\n1. Remove any leading or trailing whitespace before doing anything else.\n2. An entry is rejected if it has no `@` sign, if the `@` is the first character, or if it does not end with `.edu`.\n3. An entry is a duplicate if it matches an already accepted address, ignoring differences in upper and lower case.\n4. For each accepted address, the user name is the part before the `@`, and every `.` in the user name is replaced by `_` to make a login name.\n\nThe starting code holds five raw entries: one with spaces around it, one clean entry, one that repeats the first entry in capital letters, one with no `@`, and one ending in `.org`. The program must print one line for each entry saying whether it was accepted (with its login name), a duplicate, or rejected.\n\nThe secretary reminds the volunteers that String objects cannot be changed, so each cleaning step produces a new string that has to be stored in a variable before it is used. A first attempt that compared the raw text directly with `==` marked every entry as new, even the repeated one.",
    "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String[] raw = {\" asha.r@campus.edu \", \"ravi@campus.edu\", \"ASHA.R@campus.edu\", \"no-at-sign.edu\", \" meena@campus.org\"};\n        String[] accepted = new String[raw.length];\n        int count = 0;\n        // clean, validate and print each entry here\n    }\n}\n",
    "language": "java",
    "mcq": [
      {
        "question": "An entry arrives as ` asha.r@campus.edu ` and the accepted list holds `asha.r@campus.edu`. Why does `equals()` report them as different, and what must the program do first?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The two strings must be joined with concat() before comparing",
          "equals() ignores case, so the capital letters must be removed",
          "The == operator must be used because equals() compares references",
          "The spaces are part of the string, so trim() must be applied and its result stored"
        ],
        "answer": "The spaces are part of the string, so trim() must be applied and its result stored",
        "explanation": "`equals()` compares every character, including leading and trailing spaces. `trim()` returns a new String without them, and it must be stored because String objects cannot be changed."
      },
      {
        "question": "After trimming, the entry `ASHA.R@campus.edu` must be recognised as a repeat of `asha.r@campus.edu`. Which comparison achieves this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "equalsIgnoreCase()",
          "startsWith()",
          "equals()",
          "The == operator"
        ],
        "answer": "equalsIgnoreCase()",
        "explanation": "**equalsIgnoreCase()** treats A-Z as the same as a-z. `equals()` is case-sensitive and `==` compares references, so both would call the entries different."
      },
      {
        "question": "The entry `no-at-sign.edu` is tested with `indexOf('@')`. The program rejects entries when the result is less than or equal to 0. What is the result for this entry?",
        "codeBlock": "",
        "language": "",
        "options": [
          "14",
          "-1",
          "The program throws an exception",
          "0"
        ],
        "answer": "-1",
        "explanation": "`indexOf()` returns -1 when the character is not found, so the condition `at <= 0` rejects the entry."
      },
      {
        "question": "For the accepted address `ravi@campus.edu`, `indexOf('@')` gives 4. Why does `substring(0, 4)` give the user name `ravi` without the `@`?",
        "codeBlock": "",
        "language": "",
        "options": [
          "substring() always removes the last character",
          "The end index is excluded from the result",
          "substring() stops at the first non-letter character",
          "The start index is excluded from the result"
        ],
        "answer": "The end index is excluded from the result",
        "explanation": "`substring(start, end)` returns the characters from the start index up to, but not including, the end index, so index 4 (the `@`) is left out."
      }
    ],
    "briefs": [
      {
        "question": "Write the complete program that cleans, validates and de-duplicates the five sign-up entries as the secretary's rules require, and explain how each step works.",
        "answer": "The program is built around the fact that a String cannot be changed. Each cleaning step returns a new String, so the result must be stored: `String email = raw[i].trim();` creates a trimmed copy and the original array element is untouched.\n\n### The program\n\n```java\nclass Main {\n    public static void main(String[] args) {\n        String[] raw = {\" asha.r@campus.edu \", \"ravi@campus.edu\", \"ASHA.R@campus.edu\", \"no-at-sign.edu\", \" meena@campus.org\"};\n        String[] accepted = new String[raw.length];\n        int count = 0;\n        for (int i = 0; i < raw.length; i++) {\n            String email = raw[i].trim();\n            int at = email.indexOf('@');\n            if (at <= 0 || !email.endsWith(\".edu\")) {\n                System.out.println(\"rejected: \" + email);\n                continue;\n            }\n            boolean duplicate = false;\n            for (int j = 0; j < count; j++) {\n                if (accepted[j].equalsIgnoreCase(email)) {\n                    duplicate = true;\n                }\n            }\n            if (duplicate) {\n                System.out.println(\"duplicate: \" + email);\n            } else {\n                accepted[count] = email;\n                count++;\n                System.out.println(email.substring(0, at).replace('.', '_') + \" accepted\");\n            }\n        }\n    }\n}\n```\n\n### Step 1: clean\n`trim()` removes leading and trailing whitespace. Doing this first matters because every later test (`indexOf`, `endsWith`, `equalsIgnoreCase`) would treat a leading space as part of the address.\n\n### Step 2: validate\n- `email.indexOf('@')` returns the position of the first `@`, or -1 when none exists. The condition `at <= 0` rejects both \"no @\" (-1) and \"@ is the first character\" (0).\n- `email.endsWith(\".edu\")` checks the end of the string. `\"meena@campus.org\"` fails this test and is rejected.\n- The `continue` statement moves on to the next entry after printing the rejection.\n\n### Step 3: detect duplicates\nAn inner loop compares the cleaned entry with each address already stored in `accepted`, using `equalsIgnoreCase()`. This method returns true when the strings contain the same characters in the same order, treating A-Z as the same as a-z. Entry 3, `ASHA.R@campus.edu`, therefore matches the first accepted address and is printed as a duplicate.\n\n### Step 4: build the login name\nFor a new address, `substring(0, at)` returns the characters from index 0 up to, but not including, the `@`. Then `replace('.', '_')` swaps every dot for an underscore, giving `asha_r` and `ravi`. The address is stored in `accepted[count]` and `count` is incremented.\n\n### Why the order of the steps matters\nTrimming once at the start gives every later test clean text; without it, the padded first entry would not equal its capitalised repeat even when compared ignoring case. The duplicate loop only searches addresses already accepted, so a rejected entry can never block a later valid one.\n\n### Output\n```\nasha_r accepted\nravi accepted\nduplicate: ASHA.R@campus.edu\nrejected: no-at-sign.edu\nrejected: meena@campus.org\n```\n\nThe program follows the secretary's rules in order: trim, validate, compare ignoring case, and extract the name.",
        "codeBlock": "class Main {\n    public static void main(String[] args) {\n        String[] raw = {\" asha.r@campus.edu \", \"ravi@campus.edu\", \"ASHA.R@campus.edu\", \"no-at-sign.edu\", \" meena@campus.org\"};\n        String[] accepted = new String[raw.length];\n        int count = 0;\n        for (int i = 0; i < raw.length; i++) {\n            String email = raw[i].trim();\n            int at = email.indexOf('@');\n            if (at <= 0 || !email.endsWith(\".edu\")) {\n                System.out.println(\"rejected: \" + email);\n                continue;\n            }\n            boolean duplicate = false;\n            for (int j = 0; j < count; j++) {\n                if (accepted[j].equalsIgnoreCase(email)) {\n                    duplicate = true;\n                }\n            }\n            if (duplicate) {\n                System.out.println(\"duplicate: \" + email);\n            } else {\n                accepted[count] = email;\n                count++;\n                System.out.println(email.substring(0, at).replace('.', '_') + \" accepted\");\n            }\n        }\n    }\n}\n",
        "language": "java"
      },
      {
        "question": "The first version of the program compared the raw entries with == and marked every sign-up as new. Explain why == and plain equals() are unsuitable for finding duplicates here and describe the correct approach.",
        "answer": "The first attempt marked every entry as new because it compared strings in the wrong way and in the wrong order. Two ideas from the String class explain this.\n\n### Why == fails\nThe `==` operator compares two object references to see whether they refer to the same instance. It does not look at characters. Two different String objects can hold identical characters and still not be `==`, as the example with `new String(a)` shows: `a.equals(b)` is true while `a == b` is false. Each raw entry is a separate String object, so `==` cannot detect a repeat.\n\n### Why equals() alone is still not enough\nThe `equals()` method compares the characters inside the String objects and returns true only if they are identical and in the same order. The comparison is case-sensitive. For the club's data:\n\n| Comparison | Result | Reason |\n|---|---|---|\n| `\" asha.r@campus.edu \"` vs `\"asha.r@campus.edu\"` with `equals()` | false | the spaces are part of the string |\n| `\"ASHA.R@campus.edu\"` vs `\"asha.r@campus.edu\"` with `equals()` | false | the case differs |\n| trimmed text with `equalsIgnoreCase()` | true | whitespace removed and A-Z treated as a-z |\n\n### The correct approach\n1. Call `trim()` first. It returns a new String with the leading and trailing whitespace removed. Because strings are immutable, the new string must be stored in a variable such as `email`; calling `raw[i].trim()` alone and ignoring the result changes nothing.\n2. Compare the trimmed address with each accepted address by `equalsIgnoreCase()`, which considers A-Z the same as a-z and returns true if the characters are the same in the same order.\n3. Do not use `compareTo()` for this purpose: it is case-sensitive and gives an ordering, not just a match. `compareToIgnoreCase()` would work, but a result of zero would then have to be tested, which is less direct.\n\n### Conclusion\nReliable duplicate detection needs three things: `trim()` to remove spaces, a stored result because strings cannot be changed, and `equalsIgnoreCase()` for a content comparison that ignores case.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
