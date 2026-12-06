import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A research team builds formal, algorithmic models of knowledge representation and reasoning, and accepts only systems that are provably correct and guaranteed to find the optimal solution. Which AI approach does this work follow?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Act Like Humans",
      "Act Well",
      "Think Like Humans",
      "Think Well"
    ],
    "answer": "Think Well",
    "explanation": "The **Think Well** approach creates formal, algorithmic models of reasoning, learning and problem solving and emphasises provably correct systems that find an optimal solution. \"Act Well\" accepts useful output that is not necessarily accurate."
  },
  {
    "question": "Why is the General Problem Solver (GPS) classed under the \"Think Like Humans\" approach, while ELIZA is not?",
    "codeBlock": "",
    "language": "",
    "options": [
      "GPS was judged only on whether its outputs resembled human outcomes",
      "GPS used heuristics that give good-enough answers instead of optimal ones",
      "GPS aimed to reproduce the reasoning steps a person takes, not only humanlike behaviour",
      "GPS produced humanlike conversation, while ELIZA solved formal logic problems"
    ],
    "answer": "GPS aimed to reproduce the reasoning steps a person takes, not only humanlike behaviour",
    "explanation": "The **cognitive science approach** looks at how results are obtained, not just at input and output. GPS tried to create reasoning steps comparable to those a person takes on the same task, whereas ELIZA only showed humanlike behaviour."
  },
  {
    "question": "Why is Aristotle regarded as the logical starting point for the history of AI?",
    "codeBlock": "",
    "language": "",
    "options": [
      "He proposed the first model of a synthetic neuron",
      "He built the first mechanical men described in Greek and Egyptian tales",
      "He held that the study of thought itself was the foundation of all knowledge",
      "He showed that the earth is not the centre of the universe"
    ],
    "answer": "He held that the study of thought itself was the foundation of all knowledge",
    "explanation": "**Aristotle** codified his observations about nature into a structured concept and believed that the foundation of all knowledge was the **study of thought itself**; his work on when propositions can be deemed true was later followed by Frege, Russell, Godel and Turing."
  },
  {
    "question": "Definitions of AI are arranged along two dimensions. A definition that judges a system by its behaviour and measures it against an ideal standard of rationality falls into which category?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Acting rationally",
      "Thinking rationally",
      "Acting humanly",
      "Thinking humanly"
    ],
    "answer": "Acting rationally",
    "explanation": "Definitions at the bottom deal with **behaviour** and those on the right measure performance against **rationality**, so the combination is **acting rationally**. Thinking rationally concerns thought processes rather than behaviour."
  },
  {
    "question": "During a Turing Test, the interrogator asks a question whose answer was never told to the machine, and the machine works out the answer by combining facts it stored earlier. Which capability is it using?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Natural language processing",
      "Knowledge representation",
      "Machine learning",
      "Automated reasoning"
    ],
    "answer": "Automated reasoning",
    "explanation": "**Automated reasoning** uses previously collected data to make new deductions and provide answers. Knowledge representation only stores what the machine hears or learns."
  },
  {
    "question": "The search for \"artificial flight\" succeeded only when inventors stopped copying birds and studied aerodynamics. What point about AI does this example support?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A machine must physically resemble a human before it can be called intelligent",
      "Cognitive science must be built on experiments with real humans or animals",
      "Understanding the basic concepts of intelligence matters more than reproducing an exemplar",
      "Logical inference is the only reliable route to intelligent behaviour"
    ],
    "answer": "Understanding the basic concepts of intelligence matters more than reproducing an exemplar",
    "explanation": "AI researchers gave the Turing Test little attention because they considered it **more vital to understand the basic concepts of intelligence** than to copy an exemplar, just as aeronautics does not aim to build machines that fool pigeons."
  },
  {
    "question": "\"All metals conduct electricity; copper is a metal; therefore copper conducts electricity.\" This argument structure belongs to which approach to AI?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Thinking humanly: the cognitive modelling approach",
      "Acting humanly: the Turing Test approach",
      "Acting rationally: the rational agent approach",
      "Thinking rationally: the \"laws of thought\" approach"
    ],
    "answer": "Thinking rationally: the \"laws of thought\" approach",
    "explanation": "The argument is an Aristotelian **syllogism**, a model of argument that always gives the right conclusion from sound premises. Codifying such \"proper thinking\" is the **laws of thought** approach, and its study gave rise to logic."
  },
  {
    "question": "A logic-based program that can, in theory, solve any solvable problem runs out of computing resources on a problem with only a few hundred facts, because it is not told which reasoning steps to try first. Which challenge of the logicist approach does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Logical notation can express statements only about numbers",
      "Informal and uncertain knowledge is hard to express in logical notation",
      "Solving a problem in principle differs greatly from solving it in practice",
      "Physical emulation of a human is needed for intelligent behaviour"
    ],
    "answer": "Solving a problem in principle differs greatly from solving it in practice",
    "explanation": "The second challenge of the **laws of thought** approach is the gap between fixing a problem **\"in principle\" and actually doing it**: a few hundred facts can exhaust any computer unless it is guided on which reasoning to do first. The first challenge, formalising uncertain knowledge, is a different problem."
  },
  {
    "question": "Pulling a hand away from a hot stove by instinct is used as an example in the rational agent approach. What does it show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rational behaviour always requires careful logical deduction",
      "Humanlike behaviour is the standard for judging rationality",
      "Some rational behaviour does not involve inference",
      "Agents need computer vision to act on their environment"
    ],
    "answer": "Some rational behaviour does not involve inference",
    "explanation": "Rationality is **not limited to correct inference**: an instinctive response such as turning away from a hot stove is usually more effective than a slower response that follows careful thought."
  },
  {
    "question": "Why is the rational agent approach considered more inclusive than the \"laws of thought\" approach?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It measures success by how closely an agent imitates human behaviour",
      "It needs no knowledge representation or reasoning at all",
      "Rationality can be achieved by many techniques, of which logical inference is only one",
      "It guarantees a provably correct inference for every possible action"
    ],
    "answer": "Rationality can be achieved by many techniques, of which logical inference is only one",
    "explanation": "The **rational-agent** method is more inclusive because rationality can be reached in **many ways**, logical inference being only one of them. Its second advantage is that its mathematically well-defined standard suits scientific development better than standards based on human behaviour."
  },
  {
    "question": "Which development marked the return of AI after the first AI winter (1974-1980)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Expert systems that make decisions like a human expert",
      "IBM Deep Blue defeating a world chess champion",
      "The chatbot ELIZA created by Joseph Weizenbaum",
      "The Logic Theorist program by Newell and Simon"
    ],
    "answer": "Expert systems that make decisions like a human expert",
    "explanation": "In 1980 AI returned from its winter with **expert systems**, programs that make decisions like a human expert, starting the boom of AI (1980-1987). ELIZA (1966) came before the winter and Deep Blue (1997) long after it."
  },
  {
    "question": "In the tic-tac-toe formulation, each of the nine board positions holds 0 for a blank square, 1 for \"O\" and 2 for \"X\". A board is represented by the vector {2,2,2,0,1,0,1,0,0}. Which statement describes this board?",
    "codeBlock": "",
    "language": "",
    "options": [
      "X has won along positions 1, 2 and 3",
      "O has won along positions 1, 2 and 3",
      "X has won along positions 1, 5 and 9",
      "O has won along positions 3, 5 and 7"
    ],
    "answer": "X has won along positions 1, 2 and 3",
    "explanation": "The value **2** marks an \"X\", and positions 1, 2 and 3 all hold 2, which is the horizontal winning combination {1,2,3}. Reading 2 as \"O\" mixes up the encoding."
  },
  {
    "question": "In the tic-tac-toe formulation that uses a 9-element vector, what counts as a valid transition from one board state to the next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Placing a 1 or a 2 in any element that holds 0",
      "Changing any element from 1 to 2 or from 2 to 1",
      "Placing a 0 in any element that holds a 1 or a 2",
      "Placing a 1 or a 2 only in the centre element 5"
    ],
    "answer": "Placing a 1 or a 2 in any element that holds 0",
    "explanation": "A **valid transition** marks a blank square: a 1 (\"O\") or a 2 (\"X\") is inserted into a position whose value is 0. Marked squares are never changed or cleared."
  },
  {
    "question": "In the Missionaries and Cannibals problem, three missionaries and three cannibals must cross a river using one boat. Which arrangement on a single bank breaks the constraint of the problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "3 missionaries and 2 cannibals",
      "2 missionaries and 3 cannibals",
      "3 missionaries and 1 cannibal",
      "2 missionaries and 2 cannibals"
    ],
    "answer": "2 missionaries and 3 cannibals",
    "explanation": "The constraint is that **cannibals must never outnumber missionaries** on a bank. Only the bank with 2 missionaries and 3 cannibals has more cannibals than missionaries."
  },
  {
    "question": "In a block world problem, block A sits on block B, and block B sits on block C, which rests on the table. Which move is allowed first?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Move A onto the table",
      "Move C on top of A",
      "Move B onto block C",
      "Move B onto the table"
    ],
    "answer": "Move A onto the table",
    "explanation": "A block **can only be moved if it is the top block** of its group, and it may be placed on the table or on another block. Only A is a top block, so B and C cannot be moved yet."
  },
  {
    "question": "Why is the integral ∫ (x3 + 3x2 + sin2x + cos2x) dx treated as a decomposable problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Any one answer is accepted without comparing it with other answers",
      "The result of each integration step can be predicted with certainty",
      "Its four integrals can be solved separately and the results joined",
      "Each integration step can be reversed and a new operator applied"
    ],
    "answer": "Its four integrals can be solved separately and the results joined",
    "explanation": "In a **decomposable problem**, the problem is broken into smaller subproblems that are solved independently, and their solutions are joined. The integral splits into ∫x3 dx, ∫3x2 dx, ∫sin2x dx and ∫cos2x dx."
  },
  {
    "question": "Which pairing of a problem with its recoverability class is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Chess: recoverable",
      "Medical diagnosis: ignorable",
      "8-puzzle: irrecoverable",
      "Theorem proving: ignorable"
    ],
    "answer": "Theorem proving: ignorable",
    "explanation": "In **theorem proving** the steps taken can be disregarded, so it is an ignorable problem. The 8-puzzle is recoverable, while chess and medical diagnosis are irrecoverable."
  },
  {
    "question": "Why does an irrecoverable problem need a more demanding control structure than a recoverable one?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each outcome is certain, so the full series of moves is planned",
      "Each choice is final, so all options must be explored before acting",
      "Each action can be undone, so its results are checked and then reversed",
      "Each step can be ignored, so no checking of results is needed"
    ],
    "answer": "Each choice is final, so all options must be explored before acting",
    "explanation": "In an **irrecoverable** problem a choice is definitive once made, so the control structure spends much effort exploring all possible options. Checking and reversing actions describes the simple control structure of recoverable problems."
  },
  {
    "question": "Why is a card game such as bridge treated as an unpredictable problem, while the 8-puzzle is predictable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bridge cannot be broken into independent smaller sub-problems",
      "A card once played in bridge can never be taken back",
      "Bridge needs far more domain knowledge than the 8-puzzle needs to be solved",
      "Some cards are hidden and the next move depends on other players"
    ],
    "answer": "Some cards are hidden and the next move depends on other players",
    "explanation": "In the 8-puzzle all tiles are visible, so every result can be foreseen. In **bridge** some cards are hidden and the outcome depends on other players' actions, so a series of moves cannot be planned in advance."
  },
  {
    "question": "A database query application stops at the first answer it finds, whereas a travelling salesperson solver keeps examining routes after finding one. What explains this difference?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The query problem is irrecoverable, so it is unable to continue its own search",
      "The salesperson problem is ignorable, so its earlier steps are disregarded",
      "The salesperson problem needs the shortest route, so alternatives are compared",
      "The query problem is decomposable, so its parts are solved separately"
    ],
    "answer": "The salesperson problem needs the shortest route, so alternatives are compared",
    "explanation": "This is about **quality of solution**: a query is satisfied by any one answer, but the salesperson needs the optimal (shortest) route, so all potential answers must be checked before one is accepted."
  },
  {
    "question": "Why does playing chess count as more knowledge intensive than playing tic-tac-toe?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Chess moves can be taken back, but tic-tac-toe moves cannot",
      "Chess has a single goal state, while tic-tac-toe has several of them",
      "A chess move must weigh both players' moves in a look-ahead manner",
      "Chess can be split into independent sub-games solved separately"
    ],
    "answer": "A chess move must weigh both players' moves in a look-ahead manner",
    "explanation": "Tic-tac-toe needs little more than the allowed moves, but chess has more legal moves and choosing one means considering the opponent's and one's own moves ahead (**ply**), which needs more knowledge."
  },
  {
    "question": "In the water jug problem, the state (x, y) gives the litres in the 4-litre and 3-litre jugs. Rule 7 fills the 4-litre jug by pouring water from the 3-litre jug. What state does Rule 7 produce from (2, 3)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "(4, 2)",
      "(1, 3)",
      "(4, 3)",
      "(4, 1)"
    ],
    "answer": "(4, 1)",
    "explanation": "Rule 7 maps (x, y) to **(4, y - (4 - x))**. With x = 2 and y = 3, the 4-litre jug needs 2 more litres, leaving 3 - 2 = 1 litre in the 3-litre jug."
  },
  {
    "question": "The water jug problem starts at (0, 0) and is solved by the rule sequence 2, 9, 2, 7, 5, 9. What is the state immediately after the fourth rule, Rule 7, is applied?",
    "codeBlock": "",
    "language": "",
    "options": [
      "(0, 2)",
      "(4, 2)",
      "(3, 3)",
      "(2, 0)"
    ],
    "answer": "(4, 2)",
    "explanation": "Rule 2 gives (0, 3), Rule 9 gives (3, 0), Rule 2 gives (3, 3), and **Rule 7** fills the 4-litre jug from the 3-litre jug: (4, 3 - (4 - 3)) = (4, 2). Rules 5 and 9 then lead to (0, 2) and the goal (2, 0)."
  },
  {
    "question": "What is the object of the search in the water jug problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The largest amount of water that the two jugs can hold together at once",
      "The rule sequence that turns the start state into the goal state",
      "The total number of states that the (x, y) pairs can describe",
      "A single production rule that fills the bigger jug with exactly 2 litres"
    ],
    "answer": "The rule sequence that turns the start state into the goal state",
    "explanation": "The search looks for the **sequence of production rules** that changes the start state (both jugs empty) into the final state (2 litres in the 4-litre jug)."
  },
  {
    "question": "In the water jug problem, the current state is (4, 1), where x is the water in the 4-litre jug and y the water in the 3-litre jug. Which production rule cannot be applied to this state?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rule 1 (fill the 4-litre jug)",
      "Rule 5 (empty the 4-litre jug)",
      "Rule 6 (empty the 3-litre jug)",
      "Rule 2 (fill the 3-litre jug)"
    ],
    "answer": "Rule 1 (fill the 4-litre jug)",
    "explanation": "**Rule 1** is applicable only if x < 4, and here the 4-litre jug is already full. Rule 2 needs y < 3, which holds for y = 1, and Rules 5 and 6 empty a jug without any condition."
  },
  {
    "question": "A bank's AI system tracks a series of questionable transfers between linked accounts and reports them to the regulator. Which banking use case of AI is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Credit systems analysis",
      "Stock market fund management",
      "Daily transaction processing",
      "Anti-money laundering"
    ],
    "answer": "Anti-money laundering",
    "explanation": "In **anti-money laundering**, questionable financial transactions are tracked and reported to regulators. Credit systems analysis is the separate use case followed by credit card firms."
  },
  {
    "question": "Why does a deep learning model built for fraud detection benefit from a large amount of training data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It stores each solved case, so that repeated cases are skipped later on",
      "It needs less processing power when the data set is larger",
      "It learns directly from data, so more data makes it more accurate",
      "It follows hand-coded expert rules that need many test cases"
    ],
    "answer": "It learns directly from data, so more data makes it more accurate",
    "explanation": "**Deep learning models learn directly from the data**, so they become more accurate the more data they are trained on. Big data and processing power made such fraud detection systems possible."
  },
  {
    "question": "Why did early automated theorem provers fail to solve challenging problems reliably?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They needed a domain expert to approve every step of each proof",
      "Logic could not be treated as a formal, automatable system",
      "Without heuristics, they proved many irrelevant theorems first",
      "Their logical systems could produce only a few theorems"
    ],
    "answer": "Without heuristics, they proved many irrelevant theorems first",
    "explanation": "Lacking **heuristics** to direct the search, early provers proved large numbers of irrelevant theorems before reaching the right one, because a complex logical system can generate infinitely many provable theorems."
  },
  {
    "question": "A pharmaceutical laboratory wants a program that deduces the structure of organic molecules from their chemical formulas and mass spectroscopy data. Which early expert system was created for this task?",
    "codeBlock": "",
    "language": "",
    "options": [
      "PROSPECTOR",
      "DENDRAL",
      "MYCIN",
      "XCON"
    ],
    "answer": "DENDRAL",
    "explanation": "**DENDRAL**, built at Stanford in the late 1960s, deduces organic compound structures from chemical formulas and mass spectroscopy data. MYCIN handles bacterial infections, XCON configures VAX computers and PROSPECTOR predicts ore deposits."
  },
  {
    "question": "An expert system can list the steps it took to reach a recommendation, but it cannot say why it chose that strategy. Which shortcoming of expert systems does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inability to explain things thoroughly",
      "Little experience-based learning",
      "Lack of flexibility and robustness",
      "Problems with verification of accuracy"
    ],
    "answer": "Inability to explain things thoroughly",
    "explanation": "Because expert systems lack deep topic knowledge, their explanations are limited to a summary of the steps taken, and they often cannot explain **why** a strategy was chosen."
  },
  {
    "question": "A person fluent in English cannot make sense of a sentence about a manager calling his relief from the bullpen in the top of the ninth. What does this show about natural language understanding?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It fails mainly when words are missing from the dictionary used",
      "It depends mainly on splitting phrases into their parts",
      "It needs stochastic models of how often words appear",
      "It needs background knowledge of the discourse domain"
    ],
    "answer": "It needs background knowledge of the discourse domain",
    "explanation": "Every word of the baseball sentence can be understood, yet it is nonsense without knowledge of the game. Real understanding needs **prior knowledge of the discourse domain** and its idioms, not just parsing and dictionary look-up."
  },
  {
    "question": "Why do neural networks appear better than traditional AI systems at partially matching noisy or incomplete input?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They store information in many fine-grained units across a network",
      "They apply hand-crafted rules supplied by human domain experts only",
      "They query a knowledge base one rule at a time in strict sequence",
      "They derive each conclusion as a theorem from axioms"
    ],
    "answer": "They store information in many fine-grained units across a network",
    "explanation": "Traditional AI systems can be fragile and noise-sensitive, but neural networks spread information over **many fine-grained units**, which gives them a better chance of matching noisy and incomplete input."
  },
  {
    "question": "In the four-tuple [N, A, S, GD] used to describe a state space, what does the set A represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The arcs between nodes, representing steps in the problem-solving process",
      "The nonempty subset of nodes holding the goal states of the problem",
      "The nodes of the graph, representing states of the problem-solving process",
      "The nonempty subset of nodes holding the start states of the problem"
    ],
    "answer": "The arcs between nodes, representing steps in the problem-solving process",
    "explanation": "In [N, A, S, GD], **A** is the collection of links or **arcs** between nodes, and these arcs stand for the steps of the problem-solving process. N holds the states, S the start states and GD the goal states."
  },
  {
    "question": "In an 8-puzzle, the blank space is currently in the top-left corner of the 3×3 board. How many of the four 'move the blank' operators can legally be applied in this state?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Eight",
      "Three",
      "Four",
      "Two"
    ],
    "answer": "Two",
    "explanation": "A move must not take the blank off the board, so not all four moves are always valid. When the blank is in a **corner**, only **two** moves are available."
  },
  {
    "question": "The whole state space of the 8-puzzle is made up of two separate, equal-sized subgraphs. What is the consequence of this for search?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only the states in the larger subgraph can ever be goal states",
      "Every state can be reached from any start state in at most two moves",
      "The search must always explore both subgraphs to find the goal",
      "Half of the possible states cannot be reached from any given start state"
    ],
    "answer": "Half of the possible states cannot be reached from any given start state",
    "explanation": "Because the state space splits into **two separate subgraphs**, it is impossible to reach **half of the potential states** from any given start state; the other half can only be reached by prying loose and exchanging two adjacent tiles."
  },
  {
    "question": "A delivery-routing problem is modelled as a state space. Its goal is stated as: 'any route found by the search whose total transition cost is below 500'. How is GD described in this problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By a measurable characteristic of the path discovered by the search",
      "By a measurable characteristic of the states found during the search",
      "By the nonempty subset S that contains the start states",
      "By the collection of arcs A that link the nodes of the graph"
    ],
    "answer": "By a measurable characteristic of the path discovered by the search",
    "explanation": "GD can describe goals either by a property of the states found or by a **measurable characteristic of the path**, such as the **path's total transition costs**. A cost limit on the whole route is a property of the path."
  },
  {
    "question": "Which representational structure is used when a problem is solved by the problem-reduction approach?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An AND-OR graph or tree",
      "A four-tuple [N, A, S, GD]",
      "A set of rules of the form P→Q",
      "A 3×3 array of board positions"
    ],
    "answer": "An AND-OR graph or tree",
    "explanation": "In problem reduction the problem is broken into subproblems, and the structure used to represent this is an **AND-OR graph/tree**. The four-tuple describes a state space, not problem reduction."
  },
  {
    "question": "A student models 'organise a college fest' as an AND-OR graph. The root has an AND branch to two children: 'arrange a venue' and 'get sponsorship'. 'Arrange a venue' has an OR branch to 'book the auditorium' and 'hire the sports ground'. What must be solved for the root to be solved?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Either sponsorship or one venue option",
      "Only the single best venue option",
      "Sponsorship, plus one chosen venue option",
      "Sponsorship, plus both venue options"
    ],
    "answer": "Sponsorship, plus one chosen venue option",
    "explanation": "At an **AND branch** all successors together form the solution of the parent, so both 'arrange a venue' and 'get sponsorship' are needed. At an **OR branch** only one alternative is chosen, so one venue option is enough."
  },
  {
    "question": "A water jug program keeps applying the operators 'fill the 4-gallon jug' and then 'empty the 4-gallon jug' in the same order, again and again. Which requirement of a good control strategy does this violate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must apply rules simultaneously",
      "It must cause motion towards the solution",
      "It must allow rules to be undone",
      "It must keep all rules in a hierarchy"
    ],
    "answer": "It must cause motion towards the solution",
    "explanation": "A control strategy must first **cause motion**: each rule application should move the problem towards the answer and must not regenerate a previously generated state. Filling and emptying the same jug repeatedly creates a **cycle**, so no solution is found."
  },
  {
    "question": "Which statement correctly describes a monotonic production system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Applying one rule does not prevent another rule from also being applied",
      "An improper path can be carried through without going back to the start",
      "It is used only when changes can be undone and order is unimportant",
      "Applying one rule blocks all other rules until the goal state is reached"
    ],
    "answer": "Applying one rule does not prevent another rule from also being applied",
    "explanation": "In a **monotonic system**, the application of one rule does **not exclude** the application of another rule. Carrying an improper path through describes the non-monotonic system, and undoable changes with unimportant order describe the commutative system."
  },
  {
    "question": "A commutative production system is the best choice for which kind of problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "One where rules are grouped hierarchically so the search becomes faster",
      "One where rules are applied simultaneously without excluding each other",
      "One where modifications can be undone and the order of actions is not crucial",
      "One where an improper path must be carried through without restarting"
    ],
    "answer": "One where modifications can be undone and the order of actions is not crucial",
    "explanation": "A **commutative system** is used when the **order of action is not crucial**, and it is the best method when **modifications can be undone**. Carrying an improper path through describes the non-monotonic system; simultaneous rule application describes the monotonic system."
  },
  {
    "question": "A rule-based production system is given the same timetable-clash problem every week. Each time, it repeats the full search from the beginning instead of reusing last week's result. Which drawback of production systems does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Opaqueness",
      "Rule conflict",
      "Lack of modularity",
      "Lack of learning"
    ],
    "answer": "Lack of learning",
    "explanation": "A rule-reliant production system does **not keep track of the solution** and keeps seeking new solutions to the same issues, showing **no ability to learn**. Opaqueness comes from lack of rule priorities, which is a different problem."
  },
  {
    "question": "Which component of problem depiction outlines the access processes needed to write descriptions, edit them and use them as the basis for queries?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Procedural component",
      "Lexical component",
      "Structural component",
      "Semantic component"
    ],
    "answer": "Procedural component",
    "explanation": "The **procedural** section outlines the access processes for writing, editing and querying descriptions. The lexical component fixes acceptable symbols, the structural component limits symbol placement, and the semantic component connects meaning to descriptions."
  },
  {
    "question": "When chess is described as an AI problem, the legal moves are written as rules whose left side is a pattern matched against the current board and whose right side gives the changes to the board. Which component of the problem depiction holds these rules?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Procedural component",
      "Lexical component",
      "Structural component",
      "Semantic component"
    ],
    "answer": "Structural component",
    "explanation": "In the chess example the **legal actions** are described in the **structural component**. The lexical component holds the board position (the 8 × 8 array), and the procedural component holds the strategies for winning."
  },
  {
    "question": "A production rule has the left side 'room is dark AND motion is detected' and the right side 'switch on the light'. The current state shows that the room is dark but no motion is detected. What happens to this rule?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is applicable, because at least one left-side constituent is satisfied",
      "It is applied first, because it has the largest number of conditions",
      "It is applied, and its right side is ignored until motion is detected",
      "It is not applicable, because all left-side constituents must be satisfied"
    ],
    "answer": "It is not applicable, because all left-side constituents must be satisfied",
    "explanation": "A rule's **left side** determines whether it is applicable. When the left side has several elements, the rule is applied only with the **satisfaction of all left-side constituents**, so one unmet condition makes it inapplicable."
  },
  {
    "question": "Which part of a production system chooses the rule to apply when a precondition is approved by the global database, and ends the production system when the desired output is produced?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The production rules",
      "The control system",
      "The rule applier",
      "The global database"
    ],
    "answer": "The control system",
    "explanation": "The **control system** evaluates how rules are applied, chooses which rule to apply when the global database approves a precondition, and **ends the production system** once the desired output is produced. The rule applier only checks applicability by comparing the current state with a rule's left side."
  },
  {
    "question": "Two rules match the current state of an expert system. Rule R1 has two matching conditions and rule R2 has five matching conditions. Under the longest matching method of conflict resolution, which rule is executed and why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "R2, because a more rigorous condition discriminates better",
      "R1, because a more general condition covers more cases",
      "R1, because the rule with fewer conditions fires faster",
      "R2, because it was the most recently fired of the two"
    ],
    "answer": "R2, because a more rigorous condition discriminates better",
    "explanation": "The **longest matching** method executes the rule with the **greatest number of matching constraints**, because a rigorous condition has a stronger ability to discriminate than a general one and offers more information."
  },
  {
    "question": "A team building a new expert system copies the basic production rules from a similar existing expert system and fine-tunes them for their application. Which feature of production rules makes this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Modularity and modifiability",
      "Conflict resolution",
      "Knowledge intensiveness",
      "Expressiveness and intuitiveness"
    ],
    "answer": "Modularity and modifiability",
    "explanation": "Because of **modularity and modifiability**, rules can be developed in skeletal form and fine-tuned, and the basic rules of a similar expert system can be **borrowed or cloned and customised**, which reduces the work of creating a new database."
  },
  {
    "question": "What name is given to the set of all potential states in which a problem can be expressed and addressed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The state space of the problem",
      "The solution path of the problem",
      "The goal description of the problem",
      "The global database of the problem"
    ],
    "answer": "The state space of the problem",
    "explanation": "The **state space** of a problem is the set of all potential states in which it can be expressed and addressed. The goal description (GD) is only the subset of goal states, and a solution path is one route through the space."
  },
  {
    "question": "In the simplified schematic of a neuron, impulses from other neurons arrive at the branched protrusions of the cell body. Through which part does the spike travel when the sum of these impulses exceeds the threshold?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The dendrites",
      "The cell body",
      "The synapse",
      "The axon"
    ],
    "answer": "The axon",
    "explanation": "Impulses from other neurons reach the **dendrites**; when their sum exceeds a predetermined threshold, the neuron fires and the spike travels down the single branch called the **axon**."
  }
];
