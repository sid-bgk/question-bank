import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Organising Packages and Access in the Sunrise Clinic Application",
    "description": "Sunrise Clinic is building a patient-management application in Java. Two teams work in parallel. The nursing team writes a class Employee in the package clinic.staff.nursing, and the administration team writes another class Employee in the package clinic.staff.admin. A third team writes the classes Patient and Billing; at first both live in one file, as in the code block below, before the developer, Anita, splits them across packages.\n\nAnita stores the source files in directories under D:\\sunrise, compiles them, and then runs the application from a different directory. The JVM cannot find any of the classes. She has not set any environment variables and has never used the -cp option.\n\nAnita also reviews the members of Patient. The diagnosis must never be read by other classes. The ward is needed only by classes in the same package. The fee must be usable by Billing, which will later move to the package clinic.billing and extend Patient. The patient name is displayed everywhere in the system. Finally, she wants the printing code to use the short name out instead of System.out, so that the output lines are less cluttered.\n\nThe starting code is shown below. Use the module's rules on packages, CLASSPATH, imports and access specifiers to answer the questions.",
    "codeBlock": "import static java.lang.System.*;\n\nclass Patient {\n    private String diagnosis = \"flu\";\n    String ward = \"B2\";\n    protected double fee = 500.0;\n    public String name = \"Ravi\";\n\n    String summary() {\n        return name + \" \" + ward + \" \" + diagnosis;\n    }\n}\n\nclass Billing extends Patient {\n    double total() {\n        return fee + 50;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        out.println(new Patient().summary());\n        out.println(new Billing().total());\n    }\n}\n",
    "language": "java",
    "mcq": [
      {
        "question": "A single class must use both Employee classes. Which approach works?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Refer to each class by its fully qualified name",
          "Place both classes in the default package",
          "Import both packages with a wildcard and use the short name",
          "Declare one Employee as protected"
        ],
        "answer": "Refer to each class by its fully qualified name",
        "explanation": "When two packages have classes with the same name, the **fully qualified name** tells the compiler which one is meant."
      },
      {
        "question": "Why can the JVM not find the classes when Anita runs the application from another directory?",
        "codeBlock": "",
        "language": "",
        "options": [
          "CLASSPATH defaults to a dot, so only the current directory is searched",
          "PATH defaults to a dot, so only executable files are found",
          "The package statement is missing from every class",
          "The classes are in the default package and cannot be run"
        ],
        "answer": "CLASSPATH defaults to a dot, so only the current directory is searched",
        "explanation": "The default **CLASSPATH** is a dot. The parent directory of the package must be on CLASSPATH, or given with -cp, for the classes to be found."
      },
      {
        "question": "What does the first line printed by the program in the code block show?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Ravi B2",
          "Compile-time error",
          "Ravi B2 null",
          "Ravi B2 flu"
        ],
        "answer": "Ravi B2 flu",
        "explanation": "`summary()` is inside Patient, so it may read the **private** field diagnosis; the other fields are also visible there."
      },
      {
        "question": "Billing moves to package clinic.billing and still extends Patient, which stays in another package. Which Patient members can Billing use directly?",
        "codeBlock": "",
        "language": "",
        "options": [
          "name and fee only",
          "all four members",
          "name, ward and fee",
          "name only"
        ],
        "answer": "name and fee only",
        "explanation": "Outside the package a subclass sees **public** and **protected** members; default (ward) and private (diagnosis) members stay hidden."
      }
    ],
    "briefs": [
      {
        "question": "Recommend an access specifier for each member of Patient (diagnosis, ward, fee, name) and justify each choice, including what happens when Billing moves to another package.",
        "answer": "Java offers four access specifiers, and the scenario needs a different one for each member of Patient. The rule of thumb is to give each member the narrowest scope that still lets the required code work.\n\n### diagnosis: private\nThe diagnosis must never be read by other classes. A **private** member is available only within its own class, so code in Billing or any other class that touches `diagnosis` fails with the error that it has private access. Only methods of Patient, such as `summary()`, can use it.\n\n### ward: default\nThe ward is needed only by classes in the same package. A member with no specifier has **default** access and is reachable only within its package. It is more convenient than private but more restrictive than protected and public. When Billing moves to clinic.billing, the ward becomes invisible to it, even though Billing extends Patient.\n\n### fee: protected\nBilling must use the fee, including after it moves to another package. A **protected** member is available within the package and outside the package through inheritance. Billing extends Patient, so it can read `fee` directly. A class that does not extend Patient and lives elsewhere cannot. Protected can be applied to data members, methods and constructors, but not to a class.\n\n### name: public\nThe name is shown everywhere in the system. A **public** member has the widest scope and is reachable from everywhere in the program, with no constraint.\n\n### Summary of visibility after the move\n\n| Member | Patient itself | Billing in clinic.billing | Unrelated class elsewhere |\n|---|---|---|---|\n| diagnosis (private) | yes | no | no |\n| ward (default) | yes | no | no |\n| fee (protected) | yes | yes | no |\n| name (public) | yes | yes | yes |\n\nAnita should also keep the Patient class itself public so that it can be imported from the other package.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Write the complete program in which Billing adds a tax amount to the protected fee, the output lines use the short name out, and Patient keeps the diagnosis private. Explain your approach and walk through the code.",
        "answer": "The solution follows the access decisions made for the clinic: the diagnosis stays private, the fee is protected and the name is public. The static import removes the repeated `System.` prefix.\n\n### Approach\n1. Start with `import static java.lang.System.*;`. Static import allows public static members, here the field `out` of System, to be used without naming the class. The static keyword after import is required.\n2. Declare `diagnosis` as private in Patient. No other class can read it, so Patient itself offers `summary()` as the only way to show it.\n3. Declare `fee` as protected. Billing extends Patient, so it can use `fee` directly, in the same package and also if it later moves to a different package through inheritance.\n4. Declare `name` as public so that any class, including Main, can read it.\n5. Add `total(double tax)` to Billing, returning the fee plus the tax.\n\n### Walking through the code\nIn `main`, a Billing object is created. The first statement prints `bill.name`; this is a public member inherited from Patient, so the output is Ravi. The second statement calls `total(25.0)`: Billing reads the protected `fee` of 500.0 and adds 25.0, giving 525.0. The third statement calls `summary()`, which is defined in Patient and therefore may read the private `diagnosis`; it prints Ravi flu.\n\nThe output is:\n\n```\nRavi\n525.0\nRavi flu\n```\n\n### Why it compiles\nMain and Billing are in the same file and package, so even default members would be visible; the code nevertheless uses only members that remain valid after the split into packages. Writing `bill.diagnosis` inside Main or Billing would be a compile-time error, because a private member is available only within its class.\n\n### Conclusion\nChoosing the narrowest access that works keeps the diagnosis hidden, the fee available to subclasses and the name available to everyone.",
        "codeBlock": "import static java.lang.System.*;\n\nclass Patient {\n    private String diagnosis = \"flu\";\n    protected double fee = 500.0;\n    public String name = \"Ravi\";\n\n    String summary() {\n        return name + \" \" + diagnosis;\n    }\n}\n\nclass Billing extends Patient {\n    double total(double tax) {\n        return fee + tax;\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Billing bill = new Billing();\n        out.println(bill.name);\n        out.println(bill.total(25.0));\n        out.println(bill.summary());\n    }\n}\n",
        "language": "java"
      }
    ]
  }
];
