import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A student is building a program to play a new board game. Which knowledge does the program essentially need before it can play?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A large database of expert knowledge about the game's domain",
      "The opponent's strategy for each possible board position",
      "The rules, the acceptable moves and the win or loss conditions",
      "A record of every game previously played by human champions"
    ],
    "answer": "The rules, the acceptable moves and the win or loss conditions",
    "explanation": "Games **do not require a lot of knowledge**: a player only needs the game's rules, the acceptable moves and the circumstances under which it wins or loses."
  },
  {
    "question": "Two players play a betting game. At the end, whatever amount one player has won is exactly the amount the other player has lost. What kind of game is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "n-person game",
      "Mixed strategy game",
      "Non-zero-sum game",
      "Zero-sum game"
    ],
    "answer": "Zero-sum game",
    "explanation": "In a **zero-sum game** the gains of the winners are exactly equal to the losses of the losers, so the total of all payments is zero."
  },
  {
    "question": "In a repeated game, a player always chooses the same move and never takes the opponent's tactics into account. Which type of strategy is the player using?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Optimal strategy",
      "Pure strategy",
      "Mixed strategy",
      "Minimax strategy"
    ],
    "answer": "Pure strategy",
    "explanation": "A **pure strategy** is one the player employs continually without considering the tactics of other players. A mixed strategy would choose among tactics with fixed probabilities."
  },
  {
    "question": "On each move, a player picks one of three tactics with fixed probabilities of 0.5, 0.3 and 0.2 so as to maximise expected gains. Which type of strategy is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Mixed strategy",
      "Optimal strategy",
      "Pure strategy",
      "Greedy strategy"
    ],
    "answer": "Mixed strategy",
    "explanation": "A **mixed strategy** selects tactics with a certain fixed probability, which creates a probabilistic situation in which the player maximises expected gains or minimises expected losses."
  },
  {
    "question": "What happens to a player's reward if the player departs from the optimal strategy?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The reward is increased",
      "The reward becomes zero",
      "The reward is reduced",
      "The reward stays the same"
    ],
    "answer": "The reward is reduced",
    "explanation": "The **optimal strategy** puts the player in the best position whatever the opponent does, so any departure from it **reduces the reward**."
  },
  {
    "question": "Searching deep into a game tree is very difficult, yet people play chess and Go successfully. How do people appear to decide their moves?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By high-level heuristic examination based on past and recent interactions",
      "By mentally running the minimax algorithm over the full game tree",
      "By applying breadth first search to every reachable board position",
      "By choosing moves at random with a fixed probability for each"
    ],
    "answer": "By high-level heuristic examination based on past and recent interactions",
    "explanation": "People do not run minimax on a mental board; they use a **high-level heuristic examination** and base conclusions on information from past, present or recent interactions."
  },
  {
    "question": "A game-playing agent knows that one move has given the best reward so far, but it tries a different move to see whether its policy can be improved. What is the agent doing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Exploration",
      "Exploitation",
      "Pure strategy",
      "Optimal strategy"
    ],
    "answer": "Exploration",
    "explanation": "**Exploration** selects a different alternative option to enhance the current policy, whereas exploitation selects the best action identified so far."
  },
  {
    "question": "Players notice that the computer-controlled enemies in a commercial game repeat the same mistakes and fail to adapt to new tactics. The game AI was built with script-based rules. What is the most likely cause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The scripts are static, so the agents lack flexibility",
      "The agents use reinforcement learning that has not converged",
      "The scripts are too hard for developers to understand",
      "The agents explore too often instead of exploiting"
    ],
    "answer": "The scripts are static, so the agents lack flexibility",
    "explanation": "Scripts are easy to understand and can create complex behaviour, but because they are **static**, agents **lack flexibility and make mistakes**."
  },
  {
    "question": "A game studio wants its enemy characters to learn from their own actions during play and change their behaviour over time. Which modern AI technique fits this goal?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Plausible move generation",
      "3D visualisation",
      "Script-based rule-based AI",
      "Design reinforcement"
    ],
    "answer": "Design reinforcement",
    "explanation": "With **design reinforcement**, characters in video games learn from their own actions and evolve accordingly. Static scripts make agents inflexible, plausible move generation prunes moves in a game search, and 3D visualisation improves looks rather than behaviour."
  },
  {
    "question": "A chess program replaces its legal move generator with a plausible move generator. Which moves does this change mainly stop the program from considering?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Moves that break the rules of chess and so cannot be played at all",
      "Moves whose value is only marginally better than the best found so far",
      "Moves that would lose a piece at once with no chance of a capture",
      "Moves whose backed-up value falls below the alpha bound of the maximiser"
    ],
    "answer": "Moves that would lose a piece at once with no chance of a capture",
    "explanation": "A **plausible move generator** filters out risky or ineffective moves, such as those that lose a piece right away with no chance of capturing the opponent. Illegal moves are already excluded by the legal move generator; marginal moves are the concern of the futility cut-off."
  },
  {
    "question": "In alpha-beta pruning, what does the alpha value represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The upper bound on the value finally assigned to a minimising node",
      "The lower bound on the value finally assigned to a minimising node",
      "The lower bound on the value finally assigned to a maximising node",
      "The upper bound on the value finally assigned to a maximising node"
    ],
    "answer": "The lower bound on the value finally assigned to a maximising node",
    "explanation": "**Alpha** is the lower bound for a maximising node; the upper bound for a minimising node is **beta**."
  },
  {
    "question": "As an alpha-beta search opens more nodes at a level, how do the alpha and beta bounds change?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both rise together as higher values are discovered",
      "Alpha falls as lower values are found, and beta rises",
      "Alpha rises as higher values are found, and beta falls",
      "Both stay fixed at the first values that were computed"
    ],
    "answer": "Alpha rises as higher values are found, and beta falls",
    "explanation": "**Alpha** is a bound that grows bigger as higher evaluation values are discovered, while **beta** falls as additional nodes are opened, so the window between them narrows."
  },
  {
    "question": "Node M is a minimiser. Its first maximiser child, S, is worth 4, so beta is 4. Under its second maximiser child, T, the first successor examined is worth 7. What should the search do next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Keep searching T, since a maximiser prefers higher values",
      "Prune S, since T has produced the larger value of the two",
      "Prune the rest of T, since its value already exceeds beta",
      "Raise beta to 7 and go on examining the successors of T"
    ],
    "answer": "Prune the rest of T, since its value already exceeds beta",
    "explanation": "T, a maximiser, will be worth at least 7, but the minimiser M can already get 4 through S. By the rule **reject a node whose value exceeds the β-value for minimisers**, the tree under T is pruned."
  },
  {
    "question": "How does the number of static evaluations that alpha-beta pruning actually performs usually compare with its theoretical worst and best cases?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It tends to lie nearer the best case, about 2b^(d/2) leaves",
      "It tends to lie nearer the worst case, all b^d leaves",
      "It always exceeds the b^d leaves examined by plain minimax",
      "It always equals the best case of about 2b^(d/2) leaves"
    ],
    "answer": "It tends to lie nearer the best case, about 2b^(d/2) leaves",
    "explanation": "The real count lies between the **worst case** (all b^d leaves) and the **best case** (around 2b^(d/2) leaves), and in practice it tends to be closer to the best case. It equals the best case only for a perfectly ordered tree."
  },
  {
    "question": "Suppose the moves in a game tree happen to be ordered in the worst possible way for alpha-beta pruning. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It evaluates as many leaf nodes as normal minimax does",
      "It evaluates only the leaf nodes under the first move",
      "It evaluates about half as many leaf nodes as minimax",
      "It evaluates more leaf nodes than normal minimax does"
    ],
    "answer": "It evaluates as many leaf nodes as normal minimax does",
    "explanation": "In the **worst case**, normal minimax evaluation is unaffected: static values must still be computed for all b^d leaf nodes, so pruning saves nothing but also costs nothing extra."
  },
  {
    "question": "Two students run alpha-beta pruning on the same game tree with the same evaluation function. Student A's move generator lists the strongest moves first at the lower levels; Student B's lists them in random order. What should they expect?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both prune the same nodes, because alpha-beta ignores ordering",
      "Neither prunes any nodes, because ordering matters only to minimax",
      "B prunes more nodes, because random order spreads the cut-offs",
      "A prunes more nodes, because node ordering decides effectiveness"
    ],
    "answer": "A prunes more nodes, because node ordering decides effectiveness",
    "explanation": "The **ordering of the nodes at the lower levels** is crucial to alpha-beta's effectiveness: the better the moves are organised, the closer the work gets to the best case."
  },
  {
    "question": "Why is the alpha-beta heuristic virtually always used in game-playing programs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It removes the exponential growth of the tree with depth",
      "It guarantees only legal moves are generated at each ply",
      "It narrows the search, so the same evaluations reach deeper",
      "It replaces static evaluation with exact position values"
    ],
    "answer": "It narrows the search, so the same evaluations reach deeper",
    "explanation": "Alpha-beta pruning **significantly narrows the search**, so the same number of evaluations reaches a much deeper game tree. It does not stop exponential growth; it only gives a reprieve from it."
  },
  {
    "question": "A static evaluation function for tic-tac-toe scores a non-terminal board. The program's X marks occupy two consecutive cells of a row and the third cell is empty. How should the function rate this state?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A low value, since the opponent is one move away from winning",
      "The full +10, since the state is scored the same as a win",
      "A neutral value, since only completed rows receive a score",
      "A high value, since X is one move away from completing the row"
    ],
    "answer": "A high value, since X is one move away from completing the row",
    "explanation": "Two consecutive occupied cells with the third empty should get a **greater value**: we are one move from completing the row. The +10 is reserved for an actual win."
  },
  {
    "question": "Why is the king in chess typically given a value greater than the combined values of all the other pieces?",
    "codeBlock": "",
    "language": "",
    "options": [
      "So that it is kept even if all others must be sacrificed",
      "So that the queen is never sacrificed to protect the king",
      "So that the program trades it early to win more material",
      "So that pawns are ranked above the queen near the endgame"
    ],
    "answer": "So that it is kept even if all others must be sacrificed",
    "explanation": "Giving the **king** more worth than all other pieces combined makes the evaluation always favour keeping it, even at the cost of every other piece."
  },
  {
    "question": "In an endgame, a white pawn guards both squares to which the opponent's trapped king could move, while the white queen elsewhere poses no threat to the king. A pawn is normally worth about 10 and a queen about 1000. Which statement about the pawn's evaluation is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its material value here rises above the queen's 1000",
      "Its value stays at 10, since only material worth counts",
      "Its positional value here can exceed the queen's 1000",
      "Its value drops below 10, since its accessibility is limited"
    ],
    "answer": "Its positional value here can exceed the queen's 1000",
    "explanation": "The SEF has **positional** components (placement on the board) as well as **material** ones (raw worth). The pawn's raw worth does not change, but its positional value in this situation can be greater than 1000."
  },
  {
    "question": "A designer plans to keep adding components to a chess static evaluation function so that even the smallest concerns are counted. What is the main drawback?",
    "codeBlock": "",
    "language": "",
    "options": [
      "More components need more computing, so fewer states can be explored",
      "More components make the scores of terminal win and loss states wrong",
      "More components cancel out the material values assigned to the pieces",
      "More components force the search to change from depth-first to breadth-first"
    ],
    "answer": "More components need more computing, so fewer states can be explored",
    "explanation": "More parts entail **more computing and more time**. Keeping only the components that make sense lets the program explore more states, which makes computation simpler and faster."
  },
  {
    "question": "Why might Deep Blue's evaluation function not have been effective against a player other than Gary?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its evaluation used material values without any positions",
      "Its components were built specifically for playing Gary",
      "Its search could reach only one or two plies against others",
      "Its weights gave every type of piece exactly the same value"
    ],
    "answer": "Its components were built specifically for playing Gary",
    "explanation": "Deep Blue was created to defeat Gary and contained many of his earlier manoeuvres; its **components were made for that one opponent**. A general champion-beating program would need more universal components and a different set of weights."
  },
  {
    "question": "In a game tree such as the one for Tic Tac Toe, what do the nodes and the edges represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Nodes are strategies and edges are utilities",
      "Nodes are players and edges are rewards",
      "Nodes are states and edges are actions",
      "Nodes are actions and edges are states"
    ],
    "answer": "Nodes are states and edges are actions",
    "explanation": "The **game tree** depicts the process of a game: each node is a game state and each edge is an action leading from one state to the next."
  },
  {
    "question": "Why is the game matrix (normal-form) representation unscalable for sequential decision games?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must expand the game tree to include all potential histories",
      "It cannot store a separate reward for each participant",
      "It can represent only games of imperfect information",
      "It does not allow a Nash equilibrium to be located"
    ],
    "answer": "It must expand the game tree to include all potential histories",
    "explanation": "A **game matrix** presupposes simultaneous action, so to describe sequential decisions it must exhaustively expand the game tree into every possible history, which does not scale. Locating a Nash equilibrium is in fact one of its benefits."
  },
  {
    "question": "A program plays a card game in which the rules and goals are known to every player, but each player's cards are hidden from the opponents. How is this game categorised?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Imperfect information game",
      "Perfect recall game",
      "Incomplete information game",
      "Perfect information game"
    ],
    "answer": "Imperfect information game",
    "explanation": "In an **imperfect information game** such as poker, players cannot see the actual game state, for example the opponents' cards. It is not incomplete information, because the rules and goals are known to all."
  },
  {
    "question": "Two bidders compete for one item and the higher bid wins. Each bidder knows only his own valuation of the item and not the rival's valuation. Which game category fits this auction?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Incomplete information game",
      "Imperfect information game",
      "Two-person zero-sum game",
      "Perfect information game"
    ],
    "answer": "Incomplete information game",
    "explanation": "In an **incomplete information game**, the objectives, rules or other players are not known to all players; in the auction each bidder lacks common knowledge of the rival's appraisal."
  },
  {
    "question": "How does the idea of perfect recall differ from a perfect information game?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Perfect recall means players remember every event, in any game category",
      "Perfect recall applies only to board games such as chess and go",
      "Perfect recall means every player knows the rules and rival goals",
      "Perfect recall means every player action is made public on the board"
    ],
    "answer": "Perfect recall means players remember every event, in any game category",
    "explanation": "**Perfect recall** is a separate idea: every player can memorise every event of the game process, regardless of the game category. Public actions and a board showing the whole state describe perfect information games."
  },
  {
    "question": "After several MCTS iterations, backprop has left a node with visit = 8 and acc_reward = 6. What is the node's estimated utility u(s)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0.25",
      "1.33",
      "6",
      "0.75"
    ],
    "answer": "0.75",
    "explanation": "Backprop adds the reward to **acc_reward** and 1 to **visit** for each node on the path, and acc_reward / visit estimates u(s): 6 / 8 = 0.75. Dividing the other way gives 1.33."
  },
  {
    "question": "Suppose the MCTS tree policy always moved to the child with the highest estimated utility and had no exploratory term. What problem could this cause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The rollout could never reach a terminal game state",
      "The time budget for the search would never decrease",
      "Backprop would update only the root of the game tree",
      "A suboptimal subtree that looks better early could dominate"
    ],
    "answer": "A suboptimal subtree that looks better early could dominate",
    "explanation": "Always seeking the most desirable state gives precise estimates for promising states, but a **suboptimal subtree** that initially appears superior can dominate, so the search gets stuck in a local optimum."
  },
  {
    "question": "In best_child, two children of a node have the same value of acc_reward / visit. Child A has been visited 3 times and child B 60 times. Which child does the UCB1 rule select?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Child B, since UCB1 always prefers the most visited child",
      "Either child, since UCB1 does not use the visit counts",
      "Child A, since few visits make its exploratory term larger",
      "Child B, since many visits make its exploratory term larger"
    ],
    "answer": "Child A, since few visits make its exploratory term larger",
    "explanation": "The exploratory term sqrt(2 * log(N) / c.visit) is large when a child has been **visited only a few times**, reflecting uncertainty in its estimate, so with equal averages the less visited child wins."
  },
  {
    "question": "Why are publishers often more willing to fund big licensed titles than games built around AI innovation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Innovative AI always raises the cost of the graphics",
      "Licensed titles do not need any game AI to be built",
      "Licensed titles sell regardless of how good the game is",
      "AI innovation affects casual players more than ardent gamers"
    ],
    "answer": "Licensed titles sell regardless of how good the game is",
    "explanation": "Big licences offer a **well-guaranteed market** because they sell whatever the quality. Innovation tends to affect ardent gamers more than casual players, not the other way round."
  },
  {
    "question": "A dungeon game builds each new level while the player is playing, starting from a randomly generated seed. Which description of its procedural content generation fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Offline generation with a deterministic algorithm",
      "Online generation with a deterministic algorithm",
      "Offline generation with a stochastic algorithm",
      "Online generation with a stochastic algorithm"
    ],
    "answer": "Online generation with a stochastic algorithm",
    "explanation": "Content made during game play is **online generation**, and an algorithm driven by a random seed is **stochastic**; a deterministic one uses a parameter vector."
  },
  {
    "question": "A level generator produces hundreds of candidate maps, scores each one against the design goals, and discards those that break the constraints. Which generation approach is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Offline decoration",
      "Generate-and-test",
      "Deterministic generation",
      "Constructive generation"
    ],
    "answer": "Generate-and-test",
    "explanation": "In **generate-and-test**, a lot of content is produced, validated, and discarded if it does not meet the limits. Constructive generation builds content correctly from the start with the goals in mind."
  },
  {
    "question": "A research bot learns to play many different Atari 2600 games and can play a new game after learning its rules, without being trained for that game specifically. Which concept does it illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Player experience modeling",
      "Procedural content generation",
      "Competitive co-evolution",
      "General game playing"
    ],
    "answer": "General game playing",
    "explanation": "A **generic game player (GGP)** excels at a range of games rather than concentrating on one; DeepMind's Atari player is the example given."
  },
  {
    "question": "A racing game notices that a player keeps failing on one track and lowers the difficulty to suit the player's ability and enthusiasm. Which modelling area of game AI is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Player experience modeling",
      "AI in finite state machines",
      "Data mining on the usage of conduct",
      "Procedural content generation"
    ],
    "answer": "Player experience modeling",
    "explanation": "**Player experience modeling** uses awareness of the player's potential and enthusiasm, which may include tweaking game difficulty."
  },
  {
    "question": "A studio wants to find out which parts of its game are played most often and why players stop playing. Which modelling area of game AI serves this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Procedural content generation",
      "Data mining on the usage of conduct",
      "AI in pathfinding",
      "Player experience modeling"
    ],
    "answer": "Data mining on the usage of conduct",
    "explanation": "**Data mining on the usage of conduct** shows how players use the game, what they play most and why they stop, helping engineers improve engagement."
  },
  {
    "question": "How does the minimax procedure explore a game tree?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Depth-first, passing values up the path one level at a time",
      "Best-first, always expanding the node with the best heuristic",
      "Breadth-first, scoring every node of a ply before the next",
      "Randomly, sampling paths to the end with a rollout policy"
    ],
    "answer": "Depth-first, passing values up the path one level at a time",
    "explanation": "Minimax is **depth-first**: one path is explored as far as time allows, the static evaluation function is applied at its end, and values are passed up one level at a time. Random sampling with a rollout policy belongs to MCTS."
  },
  {
    "question": "A studio wants AI to spot real faults in its live mobile game and send a fix before players are affected. Which application of AI in games fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "AI in pathfinding",
      "AI in game analytics",
      "AI in finite state machines",
      "AI in characters designing"
    ],
    "answer": "AI in game analytics",
    "explanation": "**AI-powered game analytics** lets developers quickly identify actual faults, so the right fix may be sent before it has any impact on the game. Pathfinding finds routes, character design builds realistic figures, and FSMs manage execution flow."
  }
];
