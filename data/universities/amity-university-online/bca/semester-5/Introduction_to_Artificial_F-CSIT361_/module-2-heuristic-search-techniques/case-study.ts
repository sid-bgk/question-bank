import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Choosing a Search Strategy for the Hint Engine of a Puzzle Tutor App",
    "description": "Tilewise Learning, a small ed-tech start-up, is building a puzzle tutor that runs offline on low-cost student tablets with very little memory. When a student is stuck, the app's hint engine must search the puzzle's state space and suggest a sequence of moves. The team tests three uninformed strategies on a small practice puzzle whose state-space tree is shown below. Successors are always generated left to right.\n\n- Start state S has successors P, Q and R.\n- P has successors T and U; Q has successor V; R has successors W and X.\n- T has one successor, G1.\n- Both X (2 moves from S) and G1 (3 moves from S) are goal states.\n\nThe product owner wants hints that use as few moves as possible, so that students learn efficient solutions. The tablet team, however, warns that storing many states at once will crash the app on harder puzzles, whose state spaces are far larger and where nobody knows in advance how many moves a solution needs. Testers have also noticed that some move rules undo each other: sliding a tile left and then right returns the board to an earlier state, so a careless search can apply the same pair of moves again and again.\n\nThe lead developer, Ravi Menon, asks you to analyse breadth-first search, depth-first search, depth-limited search and depth first iterative deepening on the practice tree, and to recommend which strategy the hint engine should use for small puzzles and for the harder ones.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Breadth-first search is run on the practice tree and stops at the first goal it reaches. Which goal does it report?",
        "codeBlock": "",
        "language": "",
        "options": [
          "X, a 2-move solution",
          "W, a 2-move solution",
          "T, a 2-move solution",
          "G1, a 3-move solution"
        ],
        "answer": "X, a 2-move solution",
        "explanation": "BFS finishes depth 1 (P, Q, R) before going deeper and reaches X at depth 2 before G1 at depth 3, because it **never investigates longer paths before shorter ones**. W and T are not goals."
      },
      {
        "question": "Depth-first search, generating the leftmost successor first, is run on the practice tree and stops at the first goal it reaches. Which result does it give?",
        "codeBlock": "",
        "language": "",
        "options": [
          "G1, after every node at depth 2 has been visited",
          "No solution, because depth 3 is never searched",
          "G1, a 3-move solution reached through P and T",
          "X, a 2-move solution reached through R"
        ],
        "answer": "G1, a 3-move solution reached through P and T",
        "explanation": "DFS grows the leftmost branch S, P, T until it reaches G1 and then **stops as soon as a solution is found**, so it returns the 3-move solution even though X needs only 2 moves."
      },
      {
        "question": "The team runs depth-limited search on the practice tree with the depth limit set at depth 2 (the level of T, U, V, W and X). What happens to the goal G1?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It is found after X, since deeper nodes are explored later",
          "It is never generated, since T is treated as having no successors",
          "It is found first, since T lies on the leftmost branch",
          "It is reported as the minimal solution of the puzzle"
        ],
        "answer": "It is never generated, since T is treated as having no successors",
        "explanation": "In **depth-limited search** a node at the limit is regarded as lacking a successor, so T is never expanded and G1 below it is never generated; the search can still reach X at depth 2."
      },
      {
        "question": "Testers saw that sliding a tile left and then right returns the board to an earlier state. If depth-first search simply applies the rules without checking for repeated states, what risk does this create?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It may need memory for every state on each level of the tree",
          "It may keep repeating the same moves without finding a solution",
          "It may stop at a depth limit before reaching the goal level",
          "It may return a solution that has fewer moves than needed"
        ],
        "answer": "It may keep repeating the same moves without finding a solution",
        "explanation": "When the **production rules create a loop**, DFS can be trapped in it, as in the water-jug example where the same steps are repeated without ever finding a solution."
      },
      {
        "question": "For the harder puzzles, the state space is large, the solution depth is unknown and the tablets have little memory. Which strategy fits these conditions?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Depth-limited search with limit 2",
          "Depth first iterative deepening",
          "Exhaustive generate-and-test",
          "Breadth-first search"
        ],
        "answer": "Depth first iterative deepening",
        "explanation": "**Iterative deepening** is preferred when the search space is large and the solution depth is not known in advance; it runs depth-bounded DFS, which stores only one path at a time. BFS's memory demand is its main weakness, and a fixed limit of 2 could cut off deeper solutions."
      }
    ],
    "briefs": [
      {
        "question": "For small practice puzzles, the product owner wants hints with the fewest moves. Compare how breadth-first and depth-first search behave on the practice tree and recommend one for this purpose, justifying your choice.",
        "answer": "On the practice tree the two blind strategies return different goals, and this difference decides which one suits a hint engine that must teach the shortest solution.\n\n### Behaviour of breadth-first search\nBFS expands the start state S first, then all of its successors P, Q and R, and then the successors of those nodes. It uses a FIFO node list: the front element is removed, rules are applied, and each new state is added to the end. If a new state is a goal, the search quits. While expanding R it generates X, a goal two moves from S, before it ever expands T. G1, three moves away, is never reached. Because longer paths are never examined before shorter ones, BFS returns the **minimal solution**, the one with the fewest steps.\n\n### Behaviour of depth-first search\nDFS creates the leftmost successor and grows that branch until a dead end: S, P, T and then G1. It stops as soon as a solution is found, so it reports the three-move path even though X needs only two. DFS therefore cannot ensure the best solution, and by taking pointless detours it may find a solution in more stages.\n\n### Comparison for the hint engine\n| Point | BFS | DFS |\n|---|---|---|\n| Goal found on practice tree | X (2 moves) | G1 (3 moves) |\n| Guarantees fewest moves | Yes | No |\n| Memory | Stores whole levels | Stores one root-to-leaf path |\n| Risk of loops | Does not stay on one unproductive path | Can be trapped if rules form a loop |\n\n### Recommendation\nFor small practice puzzles, **breadth-first search** is the right choice. The product owner's requirement is a hint with the fewest moves, and BFS always finds a solution when one exists and chooses the minimal one. Its main weakness, the large memory it needs, matters little when the state space is small, just as BFS handles the travelling salesperson problem well only when there are few cities. DFS would save memory, but it could show students a longer route such as S, P, T, G1 and could loop on moves that undo each other.\n\nBFS should therefore be used for the small puzzles, with a different strategy kept for the larger ones.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain how depth-limited search and depth first iterative deepening work, and justify which of them the hint engine should use for the harder puzzles on low-memory tablets.",
        "answer": "Neither plain BFS nor plain DFS suits the harder puzzles: BFS needs too much memory, and unbounded DFS can wander down long or looping branches. The module therefore describes strategies that combine the benefits of both.\n\n### Depth-limited search\nDepth-limited search is DFS with a depth bound d. A node at the chosen depth is regarded as lacking a successor, so the search never goes below it. The procedure DDFS1(n, d) checks whether n is a goal; if not, it calls itself on each successor that is not an ancestor of n, with the bound reduced to d - 1. Ordinary DFS is simply depth-limited search with a depth of infinity.\n\nOn the practice tree, a limit at depth 2 means T is treated as having no successors, so G1 is never generated, although X at depth 2 can still be found. The weakness is clear: if the limit is set too shallow, the goal lies below it and is never found. For the harder puzzles nobody knows the solution depth, so no fixed limit is safe.\n\n### Depth first iterative deepening\nIterative deepening adjusts the depth limit dynamically to find the best limit. Its algorithm repeats two steps until success: increase d by one, then call DDFS(root, d). Each round is a complete depth-limited search with a larger bound, so the goal is found once the bound reaches its depth.\n\n### Comparison\n| Point | Depth-limited search | Iterative deepening |\n|---|---|---|\n| Depth bound | Fixed in advance | Increased by one each round |\n| Needs solution depth in advance | Yes | No |\n| Search inside each round | Depth-bounded DFS | Depth-bounded DFS |\n| Risk | Goal below the limit is missed | Limit keeps rising until success |\n\n### Recommendation\nThe hint engine should use **depth first iterative deepening** for the harder puzzles. The module states it is the preferable approach when the search space is larger and the depth of the answer is not known in advance, which is exactly Tilewise's situation. Each round runs depth-bounded DFS, and DFS stores only one root-to-leaf path at a time, which fits the tablets' small memory.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Building a Cryptarithmetic Solver for a College Puzzle Club",
    "description": "The puzzle club at Riverside College wants a small program that solves cryptarithmetic puzzles for its weekly newsletter, and two second-year students, Meera and Kabir, have been asked to design it as a constraint satisfaction problem.\n\nTheir test puzzles are TWO + TWO = FOUR and SEND + MORE = MONEY. In each puzzle every letter stands for a different digit from 0 to 9, and the sum must follow the ordinary rules of column addition. Meera proposes treating each letter as a variable with domain 0 to 9 and adding extra variables C1, C2 and C3 for the carries between columns. Kabir plans the solving procedure: first identify and propagate constraints, and only if that does not finish the puzzle, assume a value for one letter, follow its consequences, and go back to try another value when a clash appears.\n\nFor TWO + TWO = FOUR, the club's worked solution starts by fixing F = 1. It then assumes that the middle column passes a carry (C2 = 1), so T + T + C2 must be greater than 9, giving T > 4. Kabir's trace tries T = 5, then T = 6, then T = 7, and later tries W = 5 before W = 6, finally reaching T = 7, W = 6, O = 5, U = 3, R = 0 and F = 1. For SEND + MORE = MONEY, the expected answer is S = 9, E = 5, N = 6, D = 7, M = 1, O = 0, R = 8, Y = 2.\n\nThe club's editor also asks whether every puzzle printed in the newsletter will have exactly one answer, because readers will send in their solutions for checking.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "In Kabir's trace of TWO + TWO = FOUR with C2 = 1, the value T = 6 is tried. Why is T = 6 rejected?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It makes O = 3, so O + O gives R = 6, the same digit as T",
          "It makes T + T + C2 less than 9, so no carry reaches F",
          "It makes O = 1, which is the same digit already given to F",
          "It makes O = 3, so W + W + C1 gives U = 1, the same digit as F"
        ],
        "answer": "It makes O = 3, so O + O gives R = 6, the same digit as T",
        "explanation": "With T = 6, T + T + C2 = 13 gives **O = 3**; the rightmost column O + O = R then gives **R = 6**, but 6 is already T, and each letter must be a different digit."
      },
      {
        "question": "After fixing T = 7, O = 5 and R = 0, the trace tries W = 5 in the middle column W + W + C1 = U. Why does W = 5 fail?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It gives no carry, but C2 was assumed to be 1",
          "It gives U = 0, but 0 is already the value of R",
          "It gives U = 1, but 1 is already the value of F",
          "It gives U = 3, but 3 is already the value of O"
        ],
        "answer": "It gives U = 1, but 1 is already the value of F",
        "explanation": "For W = 5, W + W + C1 = 11, so **U = 1**; since F = 1 already, U cannot be 1 and the trace moves on to W = 6."
      },
      {
        "question": "Using the final values of the TWO + TWO = FOUR solution, what number does FOUR stand for?",
        "codeBlock": "",
        "language": "",
        "options": [
          "1530",
          "1630",
          "1503",
          "1350"
        ],
        "answer": "1530",
        "explanation": "The final values are **F = 1, O = 5, U = 3, R = 0** (with T = 7, W = 6), so FOUR = 1530, which equals 765 + 765."
      },
      {
        "question": "Using the expected answer for SEND + MORE = MONEY, what number does MONEY stand for?",
        "codeBlock": "",
        "language": "",
        "options": [
          "10652",
          "10625",
          "10562",
          "10265"
        ],
        "answer": "10652",
        "explanation": "With **M = 1, O = 0, N = 6, E = 5, Y = 2**, MONEY = 10652, which is 9567 + 1085."
      },
      {
        "question": "The editor asks whether TWO + TWO = FOUR has only one answer. If the trace is repeated assuming C2 = 0 instead of C2 = 1, what happens?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The puzzle stops being a constraint satisfaction problem",
          "Another valid solution to the puzzle is obtained",
          "The search fails, proving the first answer is unique",
          "The same values T = 7 and W = 6 are obtained again"
        ],
        "answer": "Another valid solution to the puzzle is obtained",
        "explanation": "If no carry comes from the previous column, **C2 can be 0**, and following the same steps gives **another valid solution**; most puzzles, however, have a single solution."
      }
    ],
    "briefs": [
      {
        "question": "Formulate TWO + TWO = FOUR as a constraint satisfaction problem for the club's solver. State the variables, their domains, the auxiliary carry variables and the constraints, and classify the constraints by type.",
        "answer": "A cryptarithmetic puzzle fits constraint satisfaction because its goal state is not given directly but must be found under specific restrictions. Such problems are first solved by **defining the variables and the restrictions**.\n\n### Variables and domains\n- The letter variables are **T, W, O, F, U and R**.\n- Each letter stands for a **separate digit** from 0 to 9, so the domain of every letter is {0, 1, ..., 9}.\n- A state of the problem is an assignment of digits to some or all of these letters, and a solution assigns all of them so that every constraint is met.\n\n### Auxiliary variables\nMeera's carries **C1, C2 and C3** are auxiliary variables: extra, intermediate variables that stand for the carries between columns. C1 is the carry from the first (rightmost) column into the second. Each carry can only be **0 or 1**, because adding two decimal digits cannot produce a carry greater than 1.\n\n### Constraints\n| Constraint | Meaning | Variables involved |\n|---|---|---|\n| All letters different | No two letters share a digit | Every letter |\n| O + O = R, carry C1 | Rightmost column | O, R, C1 |\n| W + W + C1 = U, carry C2 | Middle column | W, C1, U, C2 |\n| T + T + C2 gives O, carry C3 | Left column of TWO | T, C2, O, C3 |\n| Leading letter F | Comes only from the final carry | F, C3 |\n\nThe column constraints each involve **three or more variables**, so they are **higher order constraints**, the type the module associates with cryptarithmetic problems, rather than unary constraints (one variable) or binary constraints (two variables).\n\n### Derived constraints\nFrom these basic constraints, further constraints can be derived before search:\n1. **F = 1**, since two single-digit numbers plus a carry cannot exceed 19.\n2. If C2 = 1, then **T + T + C2 > 9** is needed for a carry, so T > 4, which leaves T as 5, 6, 7, 8 or 9.\n\n### Using the formulation\nThe solver first propagates these constraints, and then searches over the remaining values, rejecting any assignment that breaks a constraint.\n\nThis formulation gives the solver a fixed set of variables, domains and constraints to check, which is exactly what a CSP needs.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Describe how Kabir's two-stage procedure (propagation followed by search) solves TWO + TWO = FOUR. Walk through the values tried, explain why each wrong value is rejected, and state the final answer.",
        "answer": "Constraint satisfaction works in **two stages**: constraints are identified and propagated first, and if a solution is not found, **search** is carried out.\n\n### Stage 1: propagation\n- **F = 1**: two single-digit numbers plus a carry cannot be more than 19, so the leading letter of FOUR must be 1.\n- Assume **C2 = 1** (the middle column passes a carry). Then **T + T + C2 > 9**, so 2T > 8 and **T > 4**: T can be 5, 6, 7, 8 or 9.\n\n### Stage 2: search with assumptions\n1. **Try T = 5**: T + T + C2 = 11, so O would be 1. But F = 1 already, so T = 5 fails and the search returns to choose T again.\n2. **Try T = 6**: T + T + C2 = 13 gives **O = 3**. In the rightmost column O + O = R, so R = 6 with C1 = 0. But T is already 6, so T = 6 fails.\n3. **Try T = 7**: T + T + C2 = 15 gives **O = 5**. Then O + O = R gives **R = 0** with **C1 = 1**.\n4. **Middle column W + W + C1 = U**: W cannot be 0 or 1, because R = 0 and F = 1, and since C2 = 1 was assumed, W + W must produce a carry.\n5. **Try W = 5**: W + W + C1 = 11, so U = 1, which clashes with F = 1. W = 5 fails.\n6. **Try W = 6**: W + W + C1 = 13, so **U = 3**. No constraint is broken.\n\n### Result\n| Letter | T | W | O | F | U | R |\n|---|---|---|---|---|---|---|\n| Digit | 7 | 6 | 5 | 1 | 3 | 0 |\n\nSo TWO = 765 and FOUR = 1530, and 765 + 765 = 1530.\n\n### Answer to the editor\nThe C2 = 1 choice was itself an assumption. If no carry comes from the previous column, C2 can be 0, and following the same steps gives **another valid solution**. This does not always happen; most puzzles have a single solution.\n\nThe trace shows that propagation narrows the domains and search with backtracking settles the remaining letters.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
