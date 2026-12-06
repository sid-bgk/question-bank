import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Heuristics are described as compromises between two demands. Which two demands are balanced?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Using as little memory as possible and exploring the full state space",
      "Following domain knowledge and ignoring the cost of each action",
      "Finding the optimal answer and examining every possible course of action",
      "Keeping the criteria simple and still separating good options from bad ones"
    ],
    "answer": "Keeping the criteria simple and still separating good options from bad ones",
    "explanation": "A heuristic must stay **straightforward** while still being able to **distinguish between excellent and bad options**; it is a compromise between these two needs."
  },
  {
    "question": "A chess grand master chooses the move whose resulting board position \"looks\" stronger instead of working out exactly which move leads to checkmate. Why is this choice a heuristic?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It removes the need to compare the moves that are available",
      "It guarantees the best move because it relies on the experience of an expert",
      "It calculates every possible line of play until a checkmate is reached",
      "It is a much easier criterion to apply, though it does not always give the best move"
    ],
    "answer": "It is a much easier criterion to apply, though it does not always give the best move",
    "explanation": "Judging which position **looks stronger** is far easier than calculating a checkmate, and the fact that grand masters sometimes lose shows that this heuristic does not always guarantee the best choice."
  },
  {
    "question": "How do heuristic search strategies for board games find suitable solutions without scanning the whole state space?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They store every board position in an end game database",
      "They choose the next move at random and test the result",
      "They restrict the search to specific subspaces of the state space",
      "They search the full state space on several processors at once"
    ],
    "answer": "They restrict the search to specific subspaces of the state space",
    "explanation": "Heuristic game-search strategies **restrict the search to specific subspaces** within the overall state space instead of scanning all of it, as exhaustive search would try to do."
  },
  {
    "question": "A spam filter updates itself from newly arriving emails without a programmer rewriting its rules. Which field does this ability belong to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Machine learning",
      "Brute force search",
      "Optical character recognition",
      "Heuristic search"
    ],
    "answer": "Machine learning",
    "explanation": "**Machine learning** is the subset of AI in which programs automatically learn from and adapt to new data without human intervention."
  },
  {
    "question": "Why are machines that perform simple calculations or optical character recognition no longer seen as containing artificial intelligence?",
    "codeBlock": "",
    "language": "",
    "options": [
      "These tasks were shown to need human intervention at every step",
      "These machines cannot process data such as text and images",
      "These capabilities are now considered a component of any computer",
      "These tasks were never part of any definition of AI"
    ],
    "answer": "These capabilities are now considered a component of any computer",
    "explanation": "As technology advances, older definitions of AI become **obsolete**: simple calculation and OCR are now treated as ordinary computer capabilities."
  },
  {
    "question": "In a route-finding search, a function looks at the current city and reports whether the destination has been reached. Which element of the search problem is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Start state",
      "Goal test",
      "Transition model",
      "Path cost"
    ],
    "answer": "Goal test",
    "explanation": "The **goal test** is a function that monitors the current state and reports whether the desired state has been attained."
  },
  {
    "question": "A search problem has three solutions from the start node to the goal node, with path costs 12, 9 and 15. Which statement is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The solution with cost 15 is the optimal solution",
      "None is optimal until the search tree is fully expanded",
      "The solution with cost 9 is the optimal solution",
      "All three are optimal because each reaches the goal"
    ],
    "answer": "The solution with cost 9 is the optimal solution",
    "explanation": "Every path gets a numerical **path cost**, and the **optimal solution** is the least expensive solution available, here the one with cost 9."
  },
  {
    "question": "The function CHILD-NODE is called with a parent node whose PATH-COST is 7, and the step cost of the chosen action from the parent's state is 3. What is the PATH-COST of the child node it returns?",
    "codeBlock": "",
    "language": "",
    "options": [
      "7",
      "3",
      "10",
      "21"
    ],
    "answer": "10",
    "explanation": "CHILD-NODE sets the child's **PATH-COST** to the parent's PATH-COST plus the STEP-COST of the action, so 7 + 3 = 10."
  },
  {
    "question": "Once a goal node is found, how is the solution path recovered from the search tree?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By following the ACTION fields from the root down to the goal node",
      "By searching the explored set for nodes with the same STATE",
      "By following the PARENT pointers from the goal node back to the root",
      "By sorting the nodes of the frontier on their PATH-COST values"
    ],
    "answer": "By following the PARENT pointers from the goal node back to the root",
    "explanation": "The **PARENT pointers** link nodes into a tree, and the SOLUTION function returns the series of operations found by following them back to the root."
  },
  {
    "question": "The same world state is reached by a search along two different paths. How are nodes and states related in this case?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two distinct nodes may both contain the same state",
      "The state is discarded because it lies on two different paths",
      "Only one node is created because nodes and states are identical",
      "The second path replaces the state stored in the first node"
    ],
    "answer": "Two distinct nodes may both contain the same state",
    "explanation": "A **node** is a bookkeeping data structure on a particular path given by PARENT pointers, while a **state** is a world configuration, so one state can appear in two distinct nodes."
  },
  {
    "question": "A search algorithm always finds a solution whenever one exists, but the solution it returns is not always the cheapest one. Which performance measures does it satisfy?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Completeness but not optimality",
      "Optimality but not completeness",
      "Both completeness and optimality",
      "Neither completeness nor optimality"
    ],
    "answer": "Completeness but not optimality",
    "explanation": "**Completeness** asks whether the method is promised to locate a solution when one exists; **optimality** asks whether it leads to the best solution, which this algorithm does not always do."
  },
  {
    "question": "In a search tree, every node has at most 4 successors, goal nodes appear at depths 3 and 6, and the longest path in the state space has length 9. What is the value of d?",
    "codeBlock": "",
    "language": "",
    "options": [
      "4",
      "9",
      "6",
      "3"
    ],
    "answer": "3",
    "explanation": "**d** is the depth of the **shallowest** goal node, so d = 3; the branching factor b is 4 and the maximum path length m is 9."
  },
  {
    "question": "Why is the size of the state space graph, |V| + |E|, often not a suitable complexity measure for AI search problems?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The measure applies only to graphs whose edges have no path cost",
      "The measure counts only the vertices and ignores the edges of the graph",
      "The graph is always stored as an explicit data structure with too many vertices to count",
      "The graph is usually endless and is represented implicitly by the initial state, actions and transition model"
    ],
    "answer": "The graph is usually endless and is represented implicitly by the initial state, actions and transition model",
    "explanation": "|V| + |E| is useful when the graph is given as an **explicit data structure**, but in AI the graph is usually endless and **implicitly represented**, so complexity is described with b, d and m instead."
  },
  {
    "question": "When the success of a search algorithm is judged by its total cost, what does the total cost combine?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The search cost and the path cost of the solution found",
      "The number of vertices and the number of edges in the graph",
      "The path cost and the depth of the shallowest goal node",
      "The time complexity and the branching factor of the tree"
    ],
    "answer": "The search cost and the path cost of the solution found",
    "explanation": "The **total cost** combines the **search cost**, which normally depends on time complexity, with the **path cost** of the solution identified."
  },
  {
    "question": "Why is uninformed search said to operate by brute force?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It uses domain knowledge to choose the node closest to the goal",
      "It stops as soon as it finds a node that looks better than its parent",
      "It knows only how to traverse the tree and recognise leaf and goal nodes",
      "It restricts the search to subspaces that are likely to hold the goal"
    ],
    "answer": "It knows only how to traverse the tree and recognise leaf and goal nodes",
    "explanation": "**Uninformed (blind) search** lacks domain knowledge such as proximity or goal location; it only has instructions for traversing the tree and recognising leaf and goal nodes, so it investigates nodes until it reaches the goal."
  },
  {
    "question": "Which sequence correctly describes the generate-and-test algorithm?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Test a possible solution, generate a better one, then stop after one attempt",
      "Generate all solutions first, then test them and pick the cheapest one",
      "Generate a possible solution, test it, quit if it is a solution, otherwise generate again",
      "Test the start state, generate all successors, then quit when the list is empty"
    ],
    "answer": "Generate a possible solution, test it, quit if it is a solution, otherwise generate again",
    "explanation": "**Generate-and-test** repeats: generate a possible solution, test whether it is a solution, and quit if it is, otherwise return to step 1, until a satisfactory answer is found or none remain."
  },
  {
    "question": "Why is the generate-and-test approach compared to depth-first search?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A complete solution must be produced before it can be tested",
      "All partial solutions at one level are tested before going deeper",
      "Solutions are ranked by a heuristic before they are tested",
      "The search always returns the least expensive solution first"
    ],
    "answer": "A complete solution must be produced before it can be tested",
    "explanation": "Like **depth-first search**, generate-and-test must produce a **complete solution** to the problem before that solution can be tested."
  },
  {
    "question": "A team uses generate-and-test on a very large problem. Random generation rarely finds the answer, and systematic generation is too slow. What middle road is recommended?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Generate random solutions and keep only the first one that passes the test",
      "Search methodically through every route so that no answer is missed",
      "Generate solutions in reverse order, starting from the goal state",
      "Search methodically while ignoring intermediate routes unlikely to lead to the answer"
    ],
    "answer": "Search methodically while ignoring intermediate routes unlikely to lead to the answer",
    "explanation": "The **middle road** is to search **methodically** but skip intermediate routes that are unlikely to lead to the answer, avoiding both the luck of random search and the slowness of full systematic search."
  },
  {
    "question": "A search tree has root A with successors B and C (left to right). B has successors D and E, and C has the successor F. In which order does breadth-first search examine the nodes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A, C, B, F, E, D",
      "A, B, C, D, E, F",
      "A, B, D, E, C, F",
      "D, E, B, F, C, A"
    ],
    "answer": "A, B, C, D, E, F",
    "explanation": "**Breadth-first search** expands the root first, then all of its successors, and only then the successors of those nodes, so the tree is covered level by level. The order A, B, D, E, C, F is the depth-first order."
  },
  {
    "question": "A search tree has root P with successors Q, R and S (left to right). Q has the successor T, and R has successors U and V. In which order does depth-first search examine the nodes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "P, Q, T, R, U, V, S",
      "T, Q, U, V, R, S, P",
      "P, Q, R, S, T, U, V",
      "P, S, R, V, U, Q, T"
    ],
    "answer": "P, Q, T, R, U, V, S",
    "explanation": "**Depth-first search** creates the root's leftmost successor and keeps growing that branch until a dead end, then backtracks to the next branch. P, Q, R, S, T, U, V is the breadth-first order."
  },
  {
    "question": "Which pairing of search method and data structure is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "BFS uses LIFO and DFS uses FIFO",
      "BFS uses FIFO and DFS uses LIFO",
      "BFS and DFS both use LIFO",
      "BFS and DFS both use FIFO"
    ],
    "answer": "BFS uses FIFO and DFS uses LIFO",
    "explanation": "Breadth-first search uses a **First In First Out** structure so nodes are taken level by level, while depth-first search uses a **Last-In-First-Out** structure so the newest, deepest node is taken next."
  },
  {
    "question": "When a problem has several solutions, why does breadth-first search return the one with the fewest steps?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The search stops as soon as it meets a dead end",
      "Only one path from root to leaf is stored at a time",
      "The node with the best heuristic value is expanded first",
      "Longer paths are never examined before shorter ones"
    ],
    "answer": "Longer paths are never examined before shorter ones",
    "explanation": "BFS gives a **minimal solution** because it looks at all shorter paths before any longer path, so the first goal it meets lies on the shortest path."
  },
  {
    "question": "Why does depth-first search need less memory than breadth-first search?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It keeps every node of the current level in a queue",
      "It examines shorter paths before longer paths",
      "It discards nodes whose heuristic value is poor",
      "It stores only one path from root to leaf at a time"
    ],
    "answer": "It stores only one path from root to leaf at a time",
    "explanation": "**DFS** keeps only the nodes on the current path from the root to a leaf, so its storage stays small; BFS must hold whole levels of the tree."
  },
  {
    "question": "Why can depth-first search not guarantee the best solution when a problem has several solutions?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It stops searching as soon as a solution is found",
      "It examines all short paths before long paths",
      "It explores every branch before choosing a path",
      "It never backtracks after reaching a dead end"
    ],
    "answer": "It stops searching as soon as a solution is found",
    "explanation": "DFS **ceases searching at the first solution** it reaches, and that solution may take more steps than another one on a branch it never explored."
  },
  {
    "question": "A state space has one very deep branch that never reaches the goal, while a goal lies at a shallow level on another branch. Why is breadth-first search not held up by the deep branch?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It does not keep going down a single unproductive path",
      "It treats every deep node as having no successors",
      "It prunes branches using a heuristic estimate of cost",
      "It stores only the current path from the root in memory"
    ],
    "answer": "It does not keep going down a single unproductive path",
    "explanation": "**BFS does not lead to a dead end**: it never follows one unproductive path for long, because it finishes each level before going deeper, so the shallow goal is found."
  },
  {
    "question": "Time complexity is expressed as the number of times an algorithm must be executed for a given input size, not in seconds. Why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Measured time is affected by language, operating system and processor",
      "Seconds measure memory use rather than the speed of steps",
      "Measured time stays the same however large the input becomes",
      "Seconds cannot be counted for algorithms that contain loops"
    ],
    "answer": "Measured time is affected by language, operating system and processor",
    "explanation": "Actual run time depends on the **programming language, operating system and processor power**, so time complexity counts executions relative to input size instead of clock time."
  },
  {
    "question": "A program reads an input array of n integers and also uses a few temporary variables while it runs. What does its space complexity include?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only the space taken by the program code",
      "Both the input space and the auxiliary space",
      "Only the space taken by the input array",
      "Only the auxiliary space of the temporaries"
    ],
    "answer": "Both the input space and the auxiliary space",
    "explanation": "**Space complexity = auxiliary space + space used by input values.** Auxiliary space is only the additional or transient space, so it is not the whole space complexity."
  },
  {
    "question": "The running time f(n) of an algorithm is known to be O(n). Which further statement about f(n) must also hold?",
    "codeBlock": "",
    "language": "",
    "options": [
      "f(n) is also O(1)",
      "f(n) is also O(n²)",
      "f(n) is also Θ(n²)",
      "f(n) is also Ω(n²)"
    ],
    "answer": "f(n) is also O(n²)",
    "explanation": "Big-O is only an **upper bound**, so any larger function is also an upper bound: a function that is O(n) is also O(n²) and O(n³). It need not be bounded below by n², so Ω(n²) and Θ(n²) do not follow."
  },
  {
    "question": "For an algorithm there are positive constants and a number N such that 2n ≤ f(n) ≤ 5n for all n ≥ N. Which statement follows?",
    "codeBlock": "",
    "language": "",
    "options": [
      "f(n) is Ω(n²)",
      "f(n) is O(n) but not Ω(n)",
      "f(n) is Θ(n)",
      "f(n) is Ω(n) but not O(n)"
    ],
    "answer": "f(n) is Θ(n)",
    "explanation": "f(n) is squeezed between c1·g(n) and c2·g(n) with g(n) = n, c1 = 2 and c2 = 5, which is the definition of **Big Theta**: it bounds the function from both below and above."
  },
  {
    "question": "How is the average-case running time of an algorithm obtained in asymptotic analysis?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By timing one run of the algorithm on the target hardware",
      "By taking the running time of the input that sets the upper limit",
      "By combining the running times for every potential input and averaging them",
      "By taking the running time of the input that executes in the least time"
    ],
    "answer": "By combining the running times for every potential input and averaging them",
    "explanation": "In the **average case**, the running times of all potential input combinations are combined and averaged. The best case gives a lower bound and the worst case an upper limit."
  },
  {
    "question": "A developer must find the time complexity of a recursive algorithm whose cost is written as a recurrence. Which technique suits this case?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Counting the bytes allotted to each variable",
      "The iterative method that parses the code line by line",
      "Timing the program on several processors",
      "The recursive process using recursive trees or substitution"
    ],
    "answer": "The recursive process using recursive trees or substitution",
    "explanation": "For **recurrent solutions**, the recursive process (recursive trees or substitution) is suited to finding time complexity. The iterative method is for iterative algorithms, and counting bytes gives space complexity."
  },
  {
    "question": "In chess an exact winning line exists in principle, but the number of states is so large that breadth-first or depth-first search cannot find it in reasonable time. Which reason for using heuristics does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The goal state is unknown, so no search can be defined",
      "A precise solution exists but reaching it is too expensive",
      "The production rules form loops that trap the search",
      "No precise solution exists because the data is ambiguous"
    ],
    "answer": "A precise solution exists but reaching it is too expensive",
    "explanation": "Heuristics are used when a **precise solution exists but is too costly to reach**, as in chess where the state space grows exponentially. Ambiguous data with no precise solution is the other case, illustrated by medical diagnosis."
  },
  {
    "question": "A courier is told the target house is a blue single-storey building, but the house is actually green. The search therefore checks only blue single-storey buildings. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The search falls back to blind search by itself",
      "The house is found after a few extra steps",
      "The house is never found even though it exists",
      "The house is found with fewer steps than before"
    ],
    "answer": "The house is never found even though it exists",
    "explanation": "Heuristic search gains efficiency by giving up **completeness**: wrong heuristic information removes the true goal from the restricted search space, so the solution may never be found."
  },
  {
    "question": "A chess program's rule base lists not only the legal moves but also the moves its writer considers reasonable and useful. How is heuristic information being used here?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is replaced by blind expansion of nodes",
      "It is used as a depth limit on the search tree",
      "It is incorporated into the rules themselves",
      "It is used as a heuristic function to rank states"
    ],
    "answer": "It is incorporated into the rules themselves",
    "explanation": "Heuristic information can be put **into the rules themselves**, as with chess rules that also list reasonable and useful moves, or used as a heuristic function that ranks the desirability of each state. Here the moves are written into the rules."
  },
  {
    "question": "What is meant by the combinatorial explosion problem in AI search?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The search stalls on a flat region where all moves look equal",
      "The number of states grows exponentially as the basic components increase",
      "The cost of opening a wrong node becomes infinite without backtracking",
      "The number of states shrinks as more heuristic knowledge is added"
    ],
    "answer": "The number of states grows exponentially as the basic components increase",
    "explanation": "In a **combinatorial explosion**, the number of states rises exponentially as the number of fundamental components grows, as in chess; heuristics are used to cut the search space to manageable levels."
  },
  {
    "question": "An 8-puzzle board has heuristic value h = 10, where h adds up each tile's horizontal and vertical distance from its goal position. Three possible moves would give h = 9, h = 11 and h = 12. Which move should be selected?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The move giving h = 11",
      "Any move, since each changes h",
      "The move giving h = 12",
      "The move giving h = 9"
    ],
    "answer": "The move giving h = 9",
    "explanation": "h measures how far the tiles are from the goal layout, and the rule is to select the **move that reduces the heuristic function**; only the move giving h = 9 lowers it below 10."
  },
  {
    "question": "In medical diagnosis, opening a wrong node means prescribing a faulty medicine. Why is the cost of opening a faulty node treated as infinite in problems of this kind?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The heuristic function gives that node the highest value",
      "The node lies below the depth limit set for the search",
      "The node has too many successors to be evaluated in time",
      "Backtracking is impossible, so the wrong choice cannot be undone"
    ],
    "answer": "Backtracking is impossible, so the wrong choice cannot be undone",
    "explanation": "Where **backtracking is impossible**, a wrong node sends the search in the wrong direction to an incorrect solution, so its cost becomes infinite, unlike travel where one can return to the starting city."
  },
  {
    "question": "Which task is a good fit for hill-climbing search because only the final state has to be reported, not the path to it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reporting the rule sequence for the water-jug problem",
      "Tracing the route taken between two cities",
      "Listing the moves that solve the 8-puzzle",
      "Job-shop scheduling"
    ],
    "answer": "Job-shop scheduling",
    "explanation": "Hill climbing suits problems that need only the **final state**, such as vehicle routing, circuit design, job-shop scheduling and portfolio management. The other tasks ask for the path itself."
  },
  {
    "question": "What does hill-climbing search record in its current-node data structure?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The full search tree generated up to that point",
      "Every path leading from the root to the current node",
      "Only the node's state and its objective function value",
      "A FIFO list of all nodes not yet expanded"
    ],
    "answer": "Only the node's state and its objective function value",
    "explanation": "Hill climbing keeps just the **current state and its objective function value**; it does not maintain a search tree and does not look beyond its close neighbours."
  },
  {
    "question": "How does steepest-ascent hill climbing differ from simple hill climbing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It picks one neighbour at random before deciding to move",
      "It accepts a worse move with a probability of less than 1",
      "It examines all neighbours and picks the one nearest the goal",
      "It examines one neighbour and moves to the first better one"
    ],
    "answer": "It examines all neighbours and picks the one nearest the goal",
    "explanation": "**Steepest-ascent** looks at every node bordering the current state and chooses the one closest to the goal, so it takes longer; simple hill climbing evaluates one neighbour at a time and takes the first that is better."
  },
  {
    "question": "During hill climbing on an 8-puzzle, every available move gives the same heuristic value, so choosing the next step becomes a guess. Which limitation of hill climbing has the search met?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ridge",
      "Local maximum",
      "Combinatorial explosion",
      "Plateau"
    ],
    "answer": "Plateau",
    "explanation": "A **plateau** is a flat region where no move gives a better outcome than the current one, so there is no promising movement and the next choice is a guess."
  },
  {
    "question": "Why does hill-climbing search that reaches a local maximum report a wrong solution?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All neighbouring states have exactly the same objective value",
      "Every next move goes downhill, though a higher peak exists elsewhere",
      "The stored search tree has grown too large to continue",
      "The slope is too steep to trace in a single calculation"
    ],
    "answer": "Every next move goes downhill, though a higher peak exists elsewhere",
    "explanation": "At a **local maximum** the next objective function calculation would move down the slope, so the search stops and reports that peak, even though it is lower than the global maximum. Equal neighbours describe a plateau and a steep slope describes a ridge."
  },
  {
    "question": "How does simulated annealing choose moves differently from plain hill climbing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It examines every neighbour before making any move",
      "It keeps a full search tree so that it can backtrack",
      "It always picks the best move and never moves downhill",
      "It picks a random move and may accept a worse one with probability below 1"
    ],
    "answer": "It picks a random move and may accept a worse one with probability below 1",
    "explanation": "**Simulated annealing** chooses a random move instead of the optimum one; if the move does not improve the state, it may still be taken with a probability of less than 1. A hill climber that never descends can be trapped at a local maximum."
  },
  {
    "question": "When best-first search explores a graph instead of a tree, why are the nodes on the CLOSED list kept in memory?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To check whether a newly created node has already been generated",
      "To hold nodes whose heuristic value has not yet been computed",
      "To store only the nodes that lie on the final solution path",
      "To limit the number of nodes kept at each level to a fixed width"
    ],
    "answer": "To check whether a newly created node has already been generated",
    "explanation": "The **CLOSED** list holds nodes already inspected. In a graph, new nodes keep being created, so the search must check whether a node has already been generated to avoid searching duplicate paths."
  },
  {
    "question": "Best-first search combines the benefits of depth-first and breadth-first search. Which benefit does it take from breadth-first search?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It always expands the node with the highest utility value",
      "It finds a solution without growing all competing branches",
      "It avoids becoming stuck on dead ends of pathways",
      "It stores only the nodes on the current path in memory"
    ],
    "answer": "It avoids becoming stuck on dead ends of pathways",
    "explanation": "The benefit of **breadth-first search** is that it avoids getting stuck on dead ends. Finding a solution without growing all competing branches is the benefit taken from depth-first search."
  },
  {
    "question": "During best-first search on a graph, node P is generated again through a new path that is better than the path recorded for it earlier. What should the search do with P?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Move P to CLOSED and mark it as solved",
      "Add a second copy of P to the OPEN list",
      "Discard the new path because P was already generated",
      "Change the parent of P to record the better path"
    ],
    "answer": "Change the parent of P to record the better path",
    "explanation": "If a descendant has **already been generated** and the new path is superior, best-first search changes its parent. A new copy is added to OPEN only when the node has not been generated before."
  },
  {
    "question": "In a best-first search, the children generated so far have these heuristic values: B = 6, C = 3, D = 8, E = 5. Which node is selected for expansion next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "E",
      "B",
      "D",
      "C"
    ],
    "answer": "C",
    "explanation": "The best-first algorithm sorts the generated children by their value and selects the node of **minimum heuristic value** for further expansion, which is C (3)."
  },
  {
    "question": "In the A* evaluation function f(n) = g(n) + h(n), what does g(n) represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The number of successors generated from node n",
      "The cost of the current node from the goal node",
      "The cost of the current node from the start node",
      "The total estimated cost of the solution through n"
    ],
    "answer": "The cost of the current node from the start node",
    "explanation": "In A*, **g(n)** is the cost or distance of the current node from the start node, h(n) is its cost from the goal node, and f(n) is the evaluation function."
  },
  {
    "question": "An A* search has four nodes on OPEN: P (g = 4, h = 7), Q (g = 6, h = 3), R (g = 2, h = 10) and S (g = 8, h = 4). Following the usual rule of choosing the lowest f(n), which node is expanded next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Q",
      "S",
      "R",
      "P"
    ],
    "answer": "Q",
    "explanation": "With **f(n) = g(n) + h(n)**, the values are P = 11, Q = 9, R = 12 and S = 12. Q has the lowest f(n), so it is chosen; R has the smallest g(n) but a large h(n)."
  },
  {
    "question": "For a route-finding problem, heuristic H1 sometimes estimates 12 km for a node whose true remaining distance is 9 km. Heuristic H2 never estimates more than the true remaining distance. Which statement is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "H1 is admissible because it gives larger and more informative estimates",
      "Both are admissible because each one estimates the distance to the goal",
      "Neither is admissible because neither one gives the exact remaining cost",
      "H2 is admissible because it never overestimates the effort to reach the goal"
    ],
    "answer": "H2 is admissible because it never overestimates the effort to reach the goal",
    "explanation": "A heuristic is **admissible** if h(n) never overestimates the effort required to achieve the goal. H1 overestimates (12 > 9), so it is not admissible; H2 is."
  },
  {
    "question": "How does the node selection of the A* algorithm differ from that of greedy best-first search?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A* uses only the distance from the start, ignoring the distance to the goal",
      "A* uses only the distance to the goal, ignoring the distance from the start",
      "A* uses the distance from the start as well as the distance to the goal",
      "A* keeps a fixed number of best nodes at every level of the search tree"
    ],
    "answer": "A* uses the distance from the start as well as the distance to the goal",
    "explanation": "In **A***, the heuristic function is calculated from the node's distance from the start node and its distance from the goal node. Greedy best-first uses only the distance to the target."
  },
  {
    "question": "What distinguishes Recursive Best First Search from conventional best-first search algorithms?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It uses only linear space",
      "It keeps every node on CLOSED",
      "It marks nodes solved or unsolved",
      "It keeps W nodes at each level"
    ],
    "answer": "It uses only linear space",
    "explanation": "**Recursive Best First Search** combines recursive depth-first search with best-first search, and it differs from conventional algorithms in that it only uses **linear space**."
  },
  {
    "question": "A beam search runs with beam width W = 2 on a tree with branching factor B = 3. At each level, how many nodes are evaluated and how many are selected?",
    "codeBlock": "",
    "language": "",
    "options": [
      "5 evaluated, 2 selected",
      "6 evaluated, 3 selected",
      "3 evaluated, 2 selected",
      "6 evaluated, 2 selected"
    ],
    "answer": "6 evaluated, 2 selected",
    "explanation": "At every level there are **W × B** nodes under evaluation (2 × 3 = 6), but only W (2) are selected."
  },
  {
    "question": "Into which search does beam search turn when the beam width W is set to 1?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Greedy best-first search",
      "Depth-limited search",
      "Hill-climbing search",
      "Breadth-first search"
    ],
    "answer": "Hill-climbing search",
    "explanation": "With **W = 1** only the best successor node is always picked, which is **hill-climbing search**. An unbounded beam width gives breadth-first search instead."
  },
  {
    "question": "A beam search with a small beam width finishes quickly but returns a poor solution. What is the most likely reason?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The heuristic was applied only to the goal state",
      "The desirable state may have been pruned from the beam",
      "The search expanded every successor at each level",
      "The OPEN list grew too large for the memory"
    ],
    "answer": "The desirable state may have been pruned from the beam",
    "explanation": "Limiting the **beam width** saves memory, but a smaller width removes more states, so the desirable state may be **trimmed** and the best solution missed."
  },
  {
    "question": "Local beam search with k states looks like running k random restarts at the same time. What is the main difference between them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Random-restart search chooses the k best successors from one shared list",
      "Local beam search keeps only a single state in memory at each step",
      "Local beam search never generates the successors of all k states",
      "The k search threads in local beam search exchange useful information"
    ],
    "answer": "The k search threads in local beam search exchange useful information",
    "explanation": "In random-restart search each process runs **independently**, while the parallel threads of **local beam search** exchange helpful information, so effort moves to the most promising areas."
  },
  {
    "question": "In a local beam search, all k states quickly gather in one small area of the state space, so the search behaves like expensive hill climbing. Which variant addresses this, and how?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Recursive best first search, by expanding nodes depth-first in linear space",
      "Greedy best-first search, by expanding only the node closest to the target",
      "Stochastic beam search, by always keeping the k best successors of the pool",
      "Stochastic beam search, by picking k successors at random weighted by value"
    ],
    "answer": "Stochastic beam search, by picking k successors at random weighted by value",
    "explanation": "The **lack of diversity** among the k states is addressed by **stochastic beam search**, which selects k successors at random, with a higher chance for successors of higher value, instead of always taking the best k."
  },
  {
    "question": "In an AND-OR graph, problem P is reduced through a single AND arc to subproblems A, B and C. When can P be counted as solved?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the first subproblem A alone is solved",
      "When at least two of A, B and C are solved",
      "Only when A, B and C are all solved",
      "As soon as any one of A, B or C is solved"
    ],
    "answer": "Only when A, B and C are all solved",
    "explanation": "All the successor nodes that one **AND arc** points to must be solved to obtain the whole solution. Solving any one subproblem is enough only for an OR branch."
  },
  {
    "question": "A problem can be divided into several smaller problems, and solving any one of them resolves the whole problem. How is such a problem represented?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Using an OR graph",
      "Using a constraint graph",
      "Using a beam of width W",
      "Using an AND arc"
    ],
    "answer": "Using an OR graph",
    "explanation": "When each smaller problem's resolution serves as the overall resolution, the problem is represented using an **OR graph**. An AND arc is used when every subproblem must be solved."
  },
  {
    "question": "In the AO* algorithm, each explored node is marked as solved or unsolved. When is the whole problem considered resolved?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When any terminal node is marked as solved",
      "When the open list contains only goal nodes",
      "When every node in the graph has been expanded",
      "When the start node is marked as solved"
    ],
    "answer": "When the start node is marked as solved",
    "explanation": "**AO*** marks each explored node of an AND-OR graph as solved or unsolved, and the problem is resolved when the **start node** is marked as solved."
  },
  {
    "question": "Which of these is a solution to a constraint satisfaction problem (CSP)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Values for some variables that break no constraint so far",
      "A constraint graph linking every pair of related variables",
      "Values for all the variables that meet every constraint",
      "Values for all the variables, whether or not they meet constraints"
    ],
    "answer": "Values for all the variables that meet every constraint",
    "explanation": "A **CSP solution** is finding the values of all the variables that meet every constraint. An assignment to only some variables is just a state of the problem."
  },
  {
    "question": "A map-colouring problem is to be solved as a CSP by drawing its constraint graph. What do the nodes and arcs of this graph stand for?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Nodes are constraints and arcs are variables",
      "Nodes are states and arcs are search actions",
      "Nodes are variables and arcs are constraints",
      "Nodes are colours and arcs are map regions"
    ],
    "answer": "Nodes are variables and arcs are constraints",
    "explanation": "In a **constraint graph**, each node represents a variable (here a map region) and each arc represents a set of constraints (here, adjacent regions must have different colours)."
  },
  {
    "question": "A CSP is set up to schedule experiments on a satellite telescope, where the variables are the beginning and end times of each observation. What kind of domain do these variables have?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A three-colour domain",
      "A discrete finite domain",
      "A binary 0 or 1 domain",
      "A continuous domain"
    ],
    "answer": "A continuous domain",
    "explanation": "The beginning and end times of observations are **continuous variables**, unlike map colouring or eight-queens, which have discrete variables and finite domains."
  },
  {
    "question": "In a cryptarithmetic puzzle, one column requires that the sum of two letters and an incoming carry give a third letter. Which type of constraint is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Domain constraint",
      "Higher order constraint",
      "Binary constraint",
      "Unary constraint"
    ],
    "answer": "Higher order constraint",
    "explanation": "The constraint links three or more variables, so it is a **higher order constraint**, the type used in cryptarithmetic problems. A binary constraint restricts only two variables."
  },
  {
    "question": "In the puzzle SEND + MORE = MONEY, why is M assigned the value 1?",
    "codeBlock": "",
    "language": "",
    "options": [
      "M is the first letter tried, and the search always begins with 1",
      "M appears in both MORE and MONEY, so it must be the smallest digit",
      "M is the leftmost letter of the result and comes only from a carry",
      "M must differ from S, which has already been given the value 9"
    ],
    "answer": "M is the leftmost letter of the result and comes only from a carry",
    "explanation": "M is the **MSB** of the final word MONEY and results from carrying; only one carry can be generated, so M = 1."
  },
  {
    "question": "When a cryptarithmetic puzzle is formulated as a CSP, auxiliary variables C1, C2 and C3 stand for the carries between columns. Why can each of them take only the value 0 or 1?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each letter in the puzzle must stand for a different digit",
      "Carry variables are binary constraints between two letters",
      "The leftmost letter of the result must always equal 1",
      "Adding two decimal digits cannot produce a carry greater than 1"
    ],
    "answer": "Adding two decimal digits cannot produce a carry greater than 1",
    "explanation": "The **carry variables** follow standard arithmetic: the carry from adding two digits in the decimal system cannot be greater than 1, so each is 0 or 1."
  },
  {
    "question": "A search stores its frontier in a structure that always pops the newest node inserted. Which search strategy does this structure support?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Best-first search",
      "Depth-first search",
      "Breadth-first search",
      "Beam search"
    ],
    "answer": "Depth-first search",
    "explanation": "A structure that pops the newest element is a **LIFO** queue (stack), which is used for **DFS**. Breadth-first search uses a FIFO queue, and best-first search a priority queue."
  }
];
