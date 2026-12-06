import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Classifying Four Tasks for the Kestrel Labs Assistant",
    "description": "Kestrel Labs, a five-person start-up, is building an AI assistant for small businesses. Before choosing techniques, the team lead, Ira, asks the team to represent and classify the four tasks the assistant must handle.\n\n**Task 1: Measuring station.** A laboratory technician has two unmarked flasks, one of 4 litres and one of 3 litres, and a tap. She needs exactly 2 litres in the 4-litre flask. Both flasks start empty. She can fill a flask from the tap, empty a flask, or pour from one flask into the other. The assistant must tell her the order of operations.\n\n**Task 2: Delivery planner.** A bakery van must visit 12 shops exactly once and return to the bakery, covering the least total distance. The owner later wants to extend this to several hundred shops.\n\n**Task 3: Customer chatbot.** The assistant must interpret sentences that customers type, such as a request to change an order, and act on the meaning. Customers do not care how the sentence was interpreted, only that it was understood correctly.\n\n**Task 4: Clinic medicine advisor.** For a partner clinic, the assistant will suggest a medicine for a patient's symptoms. A wrong suggestion, once acted on, cannot simply be undone, and patients have said they will only trust a suggestion if they are told how it was reached.\n\nIra wants a state-space formulation with production rules for Task 1, and a classification of Tasks 2 to 4 by the nature of AI problems, so that the team can choose a suitable control structure and decide what each part of the system must report.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "For Task 1, the state (x, y) gives the litres in the 4-litre and 3-litre flasks. The technician starts at (0, 0) and applies the water jug production rules 1, 8, 6, 10, 1, 8 in that order. Which state does she reach?",
        "codeBlock": "",
        "language": "",
        "options": [
          "(2, 0)",
          "(4, 1)",
          "(1, 3)",
          "(2, 3)"
        ],
        "answer": "(2, 3)",
        "explanation": "Rule 1 gives (4, 0); Rule 8 gives (1, 3); Rule 6 gives (1, 0); Rule 10 gives (0, 1); Rule 1 gives (4, 1); **Rule 8** gives (4 - (3 - 1), 3) = (2, 3). The 4-litre flask now holds the required 2 litres."
      },
      {
        "question": "The owner of Task 2 asks why checking every possible route will not work once the planner covers several hundred shops. Which reason fits?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Routes grow linearly, but each one must be confirmed by the user",
          "The problem is irrecoverable, so a route once chosen can never be changed by anyone",
          "Routes grow with the factorial of the shops minus one, a combinatorial explosion",
          "The problem is state finding, so the route itself is never reported"
        ],
        "answer": "Routes grow with the factorial of the shops minus one, a combinatorial explosion",
        "explanation": "Task 2 is a travelling salesperson problem. Its routes grow with the **factorial of (number of cities - 1)**, so it is a classic case of combinatorial explosion with no workable exhaustive solution for a reasonable number of cities."
      },
      {
        "question": "How should the customer chatbot in Task 3 be classified by the nature of its problem?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A decomposable problem, where each word is solved and joined later",
          "A predictable problem, where every customer sentence is known in advance",
          "A path finding problem, where the interpretation steps must be reported",
          "A state finding problem, where only the correct interpretation matters"
        ],
        "answer": "A state finding problem, where only the correct interpretation matters",
        "explanation": "Natural language understanding is the module's example of a **state finding** problem: the interpretation of the statement is needed, and the steps taken to reach it can be disregarded if it is accurate."
      },
      {
        "question": "What must the clinic medicine advisor in Task 4 store and report, given that patients trust a suggestion only if they are told how it was reached?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Both the suggested medicine and the route taken to reach it",
          "Only the route taken, since the medicine follows from it",
          "Only the questions asked of the patient during the session",
          "Only the suggested medicine, since the method is not relevant"
        ],
        "answer": "Both the suggested medicine and the route taken to reach it",
        "explanation": "Expert-system medical diagnosis needs justification: it involves the user's **belief**, so both the solution (the state) and the method of reaching it (the path) must be stored and reported."
      }
    ],
    "briefs": [
      {
        "question": "Formulate Task 1 as a state-space problem for the assistant. Define the state, the start and goal states, list the production rules the assistant needs, and trace one rule sequence that reaches the goal.",
        "answer": "Task 1 is the classic water jug problem: two unmarked jugs of 4 and 3 litres, a tap, and the requirement of exactly 2 litres in the bigger jug. The assistant solves it by searching for the series of production rules that changes the start state into the goal state.\n\n### State representation\n- A state is an ordered pair **(x, y)**: x is the water in the 4-litre flask and y the water in the 3-litre flask.\n- **Start state:** (0, 0), both flasks empty.\n- **Goal:** exactly 2 litres in the 4-litre flask, that is, x = 2.\n\n### Production rules\n| Rule | Change of state | Meaning |\n|---|---|---|\n| 1 | (x, y) to (4, y), if x < 4 | Fill the 4-litre flask |\n| 2 | (x, y) to (x, 3), if y < 3 | Fill the 3-litre flask |\n| 5 | (x, y) to (0, y) | Empty the 4-litre flask |\n| 6 | (x, y) to (x, 0) | Empty the 3-litre flask |\n| 7 | (x, y) to (4, y - (4 - x)) | Fill the 4-litre flask from the 3-litre flask |\n| 8 | (x, y) to (x - (3 - y), 3) | Fill the 3-litre flask from the 4-litre flask |\n| 9 | (x, y) to (x + y, 0) | Pour all of the 3-litre flask into the 4-litre flask |\n| 10 | (x, y) to (0, x + y) | Pour all of the 4-litre flask into the 3-litre flask |\n\nRules 3, 4, 11 and 12 (pouring some water out, and moving or emptying 2 litres) complete the set.\n\n### Tracing a solution\nUsing the sequence 2, 9, 2, 7, 5, 9:\n1. Rule 2: (0, 0) to (0, 3)\n2. Rule 9: (0, 3) to (3, 0)\n3. Rule 2: (3, 0) to (3, 3)\n4. Rule 7: (3, 3) to (4, 2)\n5. Rule 5: (4, 2) to (0, 2)\n6. Rule 9: (0, 2) to (2, 0), the goal\n\n### Search\nFrom each state several rules may apply, so the assistant must apply the proper rules in the right order to reach the goal.\n\nThis formulation gives the assistant a complete, checkable plan for the technician.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Classify Tasks 2, 3 and 4 using the characteristics of AI problems (path or state, quality of solution, recoverability and knowledge needed). For each task, recommend what the system must report and what kind of control structure it needs, with justification.",
        "answer": "The nature of an AI problem decides how it should be solved, so the team must ask for each task: is the answer a state or a route, must all alternatives be compared, can a step be undone, and how much knowledge is needed?\n\n### Task 2: Delivery planner\n- **Path finding:** like the travelling salesperson problem, the answer is a route, so the sequence of shops must be reported.\n- **Quality of solution:** the shortest route is required, so once a route is found, other options must be reviewed before one is accepted.\n- **Scale:** routes grow with the factorial of (shops - 1), a combinatorial explosion; exhaustive search is impractical for several hundred shops. Neural networks have been used to solve this problem, answering the 10-city and 30-city cases in the same time.\n\n### Task 3: Customer chatbot\n- **State finding:** like natural language understanding, only the correct interpretation matters; the steps taken can be disregarded.\n- **Knowledge intensive:** natural language understanding needs extensive syntactic, semantic and pragmatic knowledge, so the chatbot needs a rich knowledge base about the business.\n- **Interaction:** it may ask the customer questions to obtain more input and present output in a suitable form.\n\n### Task 4: Clinic medicine advisor\n- **Irrecoverable:** like medical diagnosis, a step cannot be corrected once applied, so the choice of operator is crucial. The control structure must spend effort exploring all possible options before committing, unlike the simple check-and-reverse structure of recoverable problems.\n- **State and path:** patients need the medicine and an explanation of how it was reached, because the problem involves the user's belief; both must be stored.\n- **Knowledge intensive:** a medical expert system needs a vast amount of knowledge.\n\n| Task | Report | Control need |\n|---|---|---|\n| Delivery planner | Path (route) | Compare alternatives for the shortest |\n| Chatbot | State (interpretation) | Accurate interpretation; may query user |\n| Medicine advisor | State and path | Explore all options before acting |\n\n### Recommendation\nThe team should build the planner as a path-finding search that compares routes, the chatbot as a knowledge-rich state finder, and the advisor as a cautious, explanation-producing expert system that stores its reasoning path.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Designing a Rule-Based Ticket Triage System for a University IT Help Desk",
    "description": "Northfield College's IT help desk receives about 300 support tickets a week from 4,000 students and staff. Three technicians currently read each ticket and decide what to do, and response times have grown to two days. The college decides to build a rule-based production system, called TriageBot, to classify tickets and suggest a first action.\n\nThe design team writes production rules in IF-THEN form. Examples:\n\n- R1: IF device is laptop AND symptom is no Wi-Fi THEN suggest 'reset the network adapter'.\n- R2: IF device is laptop AND symptom is no Wi-Fi AND building is the hostel AND time is after 11 pm THEN suggest 'hostel Wi-Fi is switched off at night'.\n- R3: IF symptom is forgotten password THEN suggest 'use the self-service reset portal'.\n\nTriageBot will store two kinds of data. The facts of the ticket being processed (device, symptom, building, time) change with every ticket. The college's network policies, such as the hostel Wi-Fi hours and the password rules, are fixed and must not be altered by the system.\n\nDuring testing, the team notices three problems. First, a ticket from a hostel laptop at 11:30 pm with no Wi-Fi matches both R1 and R2. Second, after 120 rules were added, the team could not explain why some tickets received surprising suggestions, even though every individual rule looked clear. Third, each cycle had to search all 120 rules because they were written as a flat list. A technician also proposes adding a new rule that would suggest 'reset the adapter' for hostel laptops at night, which contradicts R2.\n\nThe team must now decide how the control system should pick rules, how the data should be organised, and how to keep the rule base consistent as it grows.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "In TriageBot, where should the fixed college network policies (hostel Wi-Fi hours, password rules) be stored?",
        "codeBlock": "",
        "language": "",
        "options": [
          "In the permanent global database",
          "In the rule applier's matching table",
          "In the left side of each production rule",
          "In the temporary global database"
        ],
        "answer": "In the permanent global database",
        "explanation": "A **permanent global database** holds fixed activities that cannot be changed, which suits the college's fixed policies. The **temporary** global database holds short-term, situation-based data such as the facts of the current ticket."
      },
      {
        "question": "Instead of longest matching, the team considers resolving TriageBot's conflicts by always selecting the most recently fired rule. What behaviour does this strategy give the search?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A random search that picks any matching rule with equal probability",
          "A depth-first search that follows the direction with the most activity",
          "A cost-based search that fires the rule with the cheapest right side",
          "A breadth-first search that tries every matching rule at the same level"
        ],
        "answer": "A depth-first search that follows the direction with the most activity",
        "explanation": "Selecting the **most recent firing rule** has the advantage of being a **depth-first search**, which goes in the direction with the most activity."
      },
      {
        "question": "After 120 rules were added, the team could not explain TriageBot's overall suggestions even though each rule looked clear. Which drawback is this, and what causes it?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Absence of learning, caused by results not being saved",
          "Simplicity, caused by the standard IF-THEN-ELSE structure",
          "Opacity, caused by too little prioritising of the rules",
          "Inefficiency, caused by rules not being written hierarchically"
        ],
        "answer": "Opacity, caused by too little prioritising of the rules",
        "explanation": "**Opacity** means the overall functioning of the control program may be unclear even when individual rules are textbook examples of clarity. It is produced by **less prioritising of the rules**."
      },
      {
        "question": "TriageBot has to search all 120 rules in every cycle because they are stored as a flat list. Which drawback of production systems does this describe?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Absence of learning",
          "Lack of expressiveness",
          "Inefficiency",
          "Opacity"
        ],
        "answer": "Inefficiency",
        "explanation": "**Inefficiency** arises because production rules are numerous and **seldom written in a hierarchical fashion**, so a thorough search of all rules is needed in each cycle of the control program."
      },
      {
        "question": "The technician's proposed rule for hostel laptops at night contradicts R2. What should the team do before adding it to the rule base?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Ensure the new rule does not clash with rules already in place",
          "Add it, since the latest rule always overrides older rules",
          "Remove R2, since only one rule may exist for each symptom",
          "Add it to the permanent global database instead of the rules"
        ],
        "answer": "Ensure the new rule does not clash with rules already in place",
        "explanation": "Under **conflict resolution**, the rules of an ideal production system should not contradict. When a new rule is added, care must be taken that it **does not clash** with any rule already in place."
      }
    ],
    "briefs": [
      {
        "question": "Map TriageBot onto the parts of a production system: production rules, global database, control system and rule applier. Explain the role each part plays when the 11:30 pm hostel Wi-Fi ticket is processed.",
        "answer": "A **production system** is an AI system that applies rules to find a solution once a problem has been specified, examined and described in a suitable formalism. TriageBot fits this model directly, with four cooperating parts.\n\n### 1. Production rules\nProduction rules have the form **P→Q**. The left side describes the current problem state and the right side gives the result or output state. A rule is appropriate when its left side corresponds to the current state, and when the left side has several elements, all of them must be satisfied. In TriageBot, R1, R2 and R3 are production rules. For the 11:30 pm ticket, R1's left side (laptop, no Wi-Fi) and R2's longer left side (laptop, no Wi-Fi, hostel, after 11 pm) are both fully satisfied; R3 is not, because the symptom is not a forgotten password.\n\n### 2. Global database\nThe global database is the main data structure and holds all the data needed to carry out tasks. It comes in two kinds:\n\n| Kind | Content | TriageBot |\n|---|---|---|\n| Temporary | Short-term, situation-based data | Facts of the current ticket |\n| Permanent | Fixed activities that cannot be changed | Hostel Wi-Fi hours, password rules |\n\nThe ticket's device, symptom, building and time go into the temporary part; the college policies stay in the permanent part.\n\n### 3. Rule applier\nThe rule applier checks whether a rule is applicable by **comparing the current state with the left side** of each rule and selects the relevant rules from the rule base. For this ticket it finds that both R1 and R2 apply.\n\n### 4. Control system\nThe control system decides how rules are applied. It chooses which rule to apply when the global database approves a precondition, **resolves conflicts** by indicating a sequence when several circumstances hold at once, and **ends** the production system when the desired output is produced. Here it must choose between R1 and R2, fire the chosen rule, and stop once a suggestion has been produced.\n\nKeeping fixed policies in the permanent database and ticket facts in the temporary database, with a clear control system, gives TriageBot a clean production-system design.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Recommend a conflict resolution strategy for TriageBot's R1-versus-R2 clash and justify it. Also suggest how the team should handle opacity, inefficiency and the risk of contradictory new rules.",
        "answer": "In a production system, more than one rule may be applicable (\"fired\") in a given situation, and conflict should not arise while picking the rule. The module gives several ways to settle such a disagreement, and TriageBot's test results show further drawbacks that the design must address.\n\n### Recommended strategy: longest matching\nThe **longest matching** method executes the rule with the **greatest number of matching constraints**. For the 11:30 pm hostel ticket, R1 matches two conditions while R2 matches four, so R2 is fired and the user is told that hostel Wi-Fi is switched off at night. This is the right choice because a rigorous condition has a **stronger ability to discriminate** than a general one, and a rule with more restrictions **offers more information**. R1 remains the fallback for laptops elsewhere or at other times.\n\n### Alternative considered: most recent firing\nSelecting the **most recently fired rule** behaves like a **depth-first search**, following the direction with the most activity. It does not prefer the more specific rule, so it could suggest an adapter reset for a problem that is really the night-time shutdown. It is less suitable here.\n\n### Handling the other problems\n| Problem | Cause | Response |\n|---|---|---|\n| **Opacity** | Too little prioritising of rules | Give rules a predetermined priority; opaqueness is less likely when rule priority is fixed |\n| **Inefficiency** | Numerous rules, seldom hierarchical, so every cycle searches all rules | Use a carefully designed control method, which mitigates many rules becoming active |\n| **Contradictory rules** | New rules added without checks | Before adding a rule, ensure it does not clash with rules already in place |\n\nThe technician's proposed night-time rule directly contradicts R2, so it must be rejected or rewritten before entering the database.\n\n### Using modularity\nBecause production rules are **modular and modifiable**, knowledge exists in independent pieces that can be added or removed with practically no negative side effects. The team can therefore fine-tune or replace individual rules without rebuilding TriageBot.\n\nLongest matching, fixed rule priorities, a well-designed control method and consistency checks together give TriageBot specific and explainable suggestions.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
