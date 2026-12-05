import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Cutting the Search Time of a Student Chess Engine for an Inter-College Contest",
    "description": "The chess club of Westbrook Engineering College is building a chess program, RookWise, for an inter-college contest in which every move must be chosen within a fixed time limit. The first version uses a legal move generator and a 6-ply minimax search. With an average branching factor of about 30, it must evaluate roughly 729 million nodes per move, far too many for the laboratory computers.\n\nThe team lead, Meera, proposes three changes.\n\n1. **Plausible move generator.** Replace the legal move generator with one that discards moves which would lose a piece immediately with no chance of capturing back. Her tests show the average branching factor falls to about 10.\n\n2. **Alpha-beta pruning.** To explain it, she draws a small tree. The root P is a maximiser with two minimiser children, Q and R. Q's two leaves evaluate to 6 and 8. Under R, the first leaf examined evaluates to 3; the second leaf, not yet examined, would evaluate to 9. She then draws a second tree with Q as root, where Q is a minimiser with two maximiser children: S, worth 6, and T, whose first successor examined is worth more than 6.\n\n3. **Futility cut-off.** In one test position, after node G has been examined, the move towards B is assured a score of 3, while the path along C has a static evaluation value of 3.2 on the engine's 0-10 scale.\n\nAnother member, Arjun, is sceptical. He argues that once alpha-beta pruning is in place the team can keep raising the search depth as far as they like, because pruning removes the problem of exponential growth.\n\nThe team must decide which changes to adopt before the contest.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "After Meera's first change, RookWise's average branching factor falls from 30 to 10. About how many nodes must now be evaluated in its 6-ply search?",
        "codeBlock": "",
        "language": "",
        "options": [
          "About 100 thousand",
          "About 60 thousand",
          "About 1 million",
          "About 243 million"
        ],
        "answer": "About 1 million",
        "explanation": "A 6-ply search with branching 10 evaluates about 10^6 = **1 million** nodes, down from 729 million (30^6). Dividing 729 million by 3 wrongly treats the saving as linear."
      },
      {
        "question": "In Meera's P-Q-R tree, what value does alpha take once Q has been fully evaluated?",
        "codeBlock": "",
        "language": "",
        "options": [
          "6",
          "9",
          "3",
          "8"
        ],
        "answer": "6",
        "explanation": "Q is a minimiser, so it backs up min(6, 8) = 6. Moving to Q guarantees the maximiser P a value of 6, so **alpha is set to 6**, the lowest value P can now get."
      },
      {
        "question": "When the first leaf under R evaluates to 3, what should RookWise's search do?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Evaluate R's second leaf, since it might lift R above Q",
          "Lower alpha to 3 and continue searching the leaves of R",
          "Discard Q, since R has now produced a smaller minimum",
          "Discard the rest of R, since 3 is below alpha"
        ],
        "answer": "Discard the rest of R, since 3 is below alpha",
        "explanation": "R is a minimiser, so its value can be no more than 3, which is below **alpha = 6**. By the rule that a value smaller than the α-value for maximisers is rejected, every branch under R is discarded and the leaf worth 9 is never evaluated."
      },
      {
        "question": "In Meera's test position, B is assured a score of 3 and the path along C has a static value of 3.2 on a 0-10 scale. What does the futility cut-off advise?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Search C more deeply, since its value is higher than B's",
          "Play C at once, since a higher value must always be chosen",
          "Stop investigating C and spend the time on other branches",
          "Prune B, since C already beats its guaranteed score"
        ],
        "answer": "Stop investigating C and spend the time on other branches",
        "explanation": "On a 0-10 scale, 3.2 is only **marginally better** than 3, so exploring C further is futile. The time saved is spent on other branches that might be more beneficial."
      },
      {
        "question": "How should the team respond to Arjun's claim that alpha-beta pruning lets them raise the search depth as far as they like?",
        "codeBlock": "",
        "language": "",
        "options": [
          "He is right: with a plausible move generator the tree grows linearly with depth",
          "He is wrong: alpha-beta only gives a little reprieve from exponential growth",
          "He is wrong: alpha-beta evaluates more nodes than minimax at greater depths",
          "He is right: alpha-beta removes exponential growth once moves are well ordered"
        ],
        "answer": "He is wrong: alpha-beta only gives a little reprieve from exponential growth",
        "explanation": "As depth increases, the work still becomes impossible: **alpha-beta does not stop exponential growth**, it only eases its effects. It also never evaluates more nodes than minimax; in the worst case it matches it."
      }
    ],
    "briefs": [
      {
        "question": "Walk through alpha-beta pruning on both of Meera's trees (P-Q-R and Q-S-T). For each tree, state the bound that is set and its value, which branches are pruned, and which rule justifies each cut.",
        "answer": "Alpha-beta pruning keeps two threshold values: **alpha**, the lower bound on a maximising node's final value, and **beta**, the upper bound on a minimising node's final value. Meera's two trees show each bound at work.\n\n### Tree 1: the role of alpha (P-Q-R)\n\n1. P is the maximiser; Q and R are minimisers whose leaves are scored by the static evaluation function.\n2. Backing up values, Q takes the minimum of its leaves: min(6, 8) = 6.\n3. Moving to Q guarantees P a value of 6. P, as maximiser, will choose only a path worth at least 6, so **alpha = 6**, the lowest value the maximiser can now acquire. Nodes below this benchmark are rejected.\n4. Under R, the first leaf examined is 3. Because R is a minimiser, its value can be no more than 3, which is below the cut-off value.\n5. Rule applied: *if any node's static evaluation function value is smaller than the α-value for maximisers, reject it.* Every remaining branch under R is discarded, so the leaf worth 9 is never evaluated.\n\n### Tree 2: the role of beta (Q-S-T)\n\n1. Here Q is the root and a minimiser; S and T are maximisers whose static values act as the maximum values of their descendants.\n2. Q will shift to S, so S's value of 6 becomes the reference: **beta = 6**, the highest value the minimiser can be allocated.\n3. Under T, the first successor examined is worth more than 6. As a maximiser, T would take at least that value, which Q will never accept.\n4. Rule applied: *if a node's static evaluation function value exceeds the β-value for minimisers, reject it.* The tree under T is pruned.\n\n### Summary\n\n| Tree | Bound | Value | Pruned | Reason |\n|---|---|---|---|---|\n| P-Q-R | Alpha | 6 | Rest of R | 3 is below alpha |\n| Q-S-T | Beta | 6 | Rest of T | Value exceeds beta |\n\n### What this means for RookWise\n\nEach cut saves static evaluations without changing P's choice of Q. Node ordering at the lower levels is crucial: in both trees the cut was possible because the better branch, Q or S, was examined first.\n\nBoth trees therefore reach the minimax decision while skipping branches that could not change it.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Evaluate Meera's proposals for a plausible move generator and a futility cut-off, and Arjun's objection about search depth. Recommend how the team should combine these techniques to meet the contest's time limit, justifying each choice.",
        "answer": "RookWise's original 6-ply search with a legal move generator needs about 729 million node evaluations per move. Meera's proposals cut this cost in different ways; Arjun's objection concerns how far pruning can go.\n\n### 1. Plausible move generator\n\n- A legal move generator produces every legal move, including risky or ineffective ones that would lose a piece at once with no chance of capturing the opponent.\n- A plausible move generator avoids such moves. Cutting the average branching from 30 to 10 reduces a 6-ply search from 729 million to about 1 million nodes.\n- It is equivalent to a beam search, in which only a small number of potential nodes are extended at each ply.\n- **Recommendation:** adopt it first, as it gives by far the largest saving.\n\n### 2. Futility cut-off\n\n- The α-β operation can also block new paths that offer at most marginal improvements over paths already investigated.\n- In the test position, B is assured a score of 3 and C has a static value of 3.2 on a 0-10 scale. Because 3.2 is only very marginally better than 3, the program should stop investigating C.\n- The time saved goes to other branches of the tree that might be more beneficial.\n- **Recommendation:** adopt it, because it stops the exploration of subtrees that have only a small window of improvement over well-known parts of the tree.\n\n### 3. Arjun's objection\n\n| Arjun's claim | Assessment |\n|---|---|\n| Alpha-beta removes exponential growth | Incorrect: as depth increases the work still grows impossible; α-β only gives a little reprieve |\n| Depth can be raised freely | Incorrect: the real count of static evaluations lies between all b^d leaves (worst case) and about 2b^(d/2) leaves (best case) |\n\nAlpha-beta does allow much deeper exploration with the same number of evaluations, and the actual count tends to be closer to the best case, especially when the nodes at the lower levels are well ordered.\n\n### 4. Recommended plan\n\n1. Use the plausible move generator to reduce branching.\n2. Apply alpha-beta pruning on the reduced tree, listing promising moves first.\n3. Add the futility cut-off to skip marginal subtrees.\n4. Choose the search depth to fit the time limit rather than assuming pruning removes growth.\n\nTogether these techniques let RookWise search deeper within its time limit.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Tuning the MCTS Opponent for a Turn-Based Board Game App",
    "description": "Kestrel Labs, a small studio, is building the computer opponent for *Fortress Run*, a two-player turn-based board game. Both players see the whole board and every move is announced. The lead developer, Meera, has chosen Monte Carlo Tree Search (MCTS).\n\nOn each turn the engine creates a game tree whose root is the current board state and then calls a `build` function again and again while a time budget lasts. On the phone version the budget is 1.5 seconds per move; on the desktop version it is 6 seconds.\n\nEach call of `build` has three steps: insert a node with a tree policy, run a Monte Carlo rollout from that node, and back-propagate the reward. The first prototype uses `random.choice` as the rollout policy. The tree policy descends through fully expanded nodes by calling `best_child`; at the first node that is not fully expanded, it inserts a new child chosen with a prior probability. `best_child` scores each child as acc_reward / visit + sqrt(2 * log(node.visit) / c.visit).\n\nDuring testing on a phone, Meera logged the root's three children after 200 iterations:\n\n| Child | visit | acc_reward |\n|---|---|---|\n| Move A | 150 | 105 |\n| Move B | 40 | 30 |\n| Move C | 10 | 6 |\n\nA junior developer, Arjun, proposes simplifying `best_child` to pick only the child with the highest acc_reward / visit, dropping the square-root term, to save computation. Testers also report that an earlier version walked into traps: at the levels of the tree where the opponent moves, it assumed the opponent would pick the moves that were best for the engine.\n\nMeera has to decide how to configure the engine for both platforms and answer the team's questions.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Based on the description of Fortress Run, which game category does it belong to?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Perfect information game",
          "Imperfect information game",
          "Incomplete information game",
          "Simultaneous normal-form game"
        ],
        "answer": "Perfect information game",
        "explanation": "Every move is announced and the board shows the whole game state, which makes Fortress Run a **perfect information game**, like chess or tic tac toe."
      },
      {
        "question": "What effect should Meera expect from the desktop's 6-second budget compared with the phone's 1.5 seconds?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Rollouts become deterministic instead of random",
          "Backprop stops updating nodes near the root",
          "More build calls bring the strategy closer to the ideal one",
          "The exploratory term in best_child grows larger"
        ],
        "answer": "More build calls bring the strategy closer to the ideal one",
        "explanation": "The **time budget** decides how many times build is called; the more budget, the closer the resulting strategy approximates the ideal one."
      },
      {
        "question": "During one iteration, a new node is inserted below Move C and its rollout returns a reward. Which nodes does backprop update?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Every node currently in the game tree",
          "Only the root and its three children",
          "Only the newly inserted node below Move C",
          "Every node on the path from the new node to the root"
        ],
        "answer": "Every node on the path from the new node to the root",
        "explanation": "**Backprop** propagates the reward backward from the inserted node to the root, adding 1 to visit and the reward to acc_reward for each node on that path."
      },
      {
        "question": "How should Meera change the tree policy to stop the engine walking into traps at the opponent's levels of the tree?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Select the child with the most visits at opponent levels",
          "Skip node insertion whenever it is the opponent's turn",
          "Select the worst child for the engine at opponent levels, as in minimax",
          "Run longer rollouts only from the engine's own nodes"
        ],
        "answer": "Select the worst child for the engine at opponent levels, as in minimax",
        "explanation": "To emulate the opponent's policy, the search can use the **minimax** idea and select the worst child rather than the best at the opponent's turns."
      },
      {
        "question": "Meera wants a better utility estimate than plain random rollouts. Which technique from Alpha Go fits this goal?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Replace the game tree with a game matrix of all histories",
          "Combine the rollout result linearly with a value network's estimate",
          "Stop backprop at the parent of the inserted node",
          "Choose children only by their number of visits"
        ],
        "answer": "Combine the rollout result linearly with a value network's estimate",
        "explanation": "Rollout is only a means of estimating u(s); **Alpha Go** also uses a value network and combines it linearly with the rollout result."
      }
    ],
    "briefs": [
      {
        "question": "Evaluate Arjun's proposal to drop the square-root term from best_child. Use the logged statistics to show what the full UCB1 rule would choose next, and explain why the full rule lets MCTS converge to a good strategy.",
        "answer": "Arjun wants `best_child` to use only the average reward acc_reward / visit. The full rule adds an **exploratory term**, sqrt(2 * log(node.visit) / c.visit), and Meera should keep it.\n\n### Applying both rules to the log\nThe root has been visited 200 times (150 + 40 + 10). Taking log as the natural logarithm, 2 × log(200) ≈ 10.6.\n\n| Child | acc_reward / visit | Exploratory term | UCB1 score |\n|---|---|---|---|\n| Move A | 105 / 150 = 0.70 | sqrt(10.6 / 150) ≈ 0.27 | ≈ 0.97 |\n| Move B | 30 / 40 = 0.75 | sqrt(10.6 / 40) ≈ 0.51 | ≈ 1.26 |\n| Move C | 6 / 10 = 0.60 | sqrt(10.6 / 10) ≈ 1.03 | ≈ 1.63 |\n\nThe greedy rule would choose Move B, and keep choosing it while its average stays highest. Full UCB1 selects **Move C** next: with only 10 visits its estimate is the most uncertain.\n\n### Why the greedy rule is risky\n- The tree policy should give precise estimates for potential winning states **and** find the ideal child of the root without getting stuck in a local optimum.\n- Always expanding the most desirable state meets the first aim but not the second: a suboptimal subtree that initially appears superior can dominate the search.\n- The exploratory term is large when a child has been visited only a few times, reflecting uncertainty in its estimate, so it helps avoid local optima.\n\n### Why the full rule converges\n1. `best_child` carries out the **UCB1** policy of the multi-armed bandit problem; for large n, a suboptimal bandit is selected only O(log n) times.\n2. The standard bandit problem assumes a constant reward distribution, while a child's distribution shifts as its subtree grows.\n3. The distribution still tends to converge, because the tree eventually grows to its full extent; deeper nodes stabilise faster than shallower ones.\n4. The problem at the root therefore becomes a typical bandit problem, and UCB1 can find the ideal strategy there.\n\n### Recommendation\nKeep the exploratory term. Without it, a subtree that initially appears superior, such as Move B, may dominate the search and Move C, with few visits, would hardly be explored; with it, the engine avoids getting stuck in a local optimum.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Describe what happens in one call of build for the Fortress Run engine, step by step, and recommend upgrades from Alpha Go that Meera could adopt for each step.",
        "answer": "Each call of `build` adds one node to the Fortress Run game tree and updates utilities along one path. Repeated calls within the time budget refine the strategy at the root; the more calls, the closer it gets to the ideal one, which favours the 6-second desktop budget.\n\n### Step 1: Node insertion with the tree policy\n- Start at the root (the current board state).\n- While the state is not terminal: if the node is fully expanded, move to `best_child`; otherwise create a new child according to the prior probability, append it and return it.\n- At the opponent's levels, choose the worst child for the engine, as minimax does, to avoid the traps testers reported.\n- **Upgrade:** Alpha Go defines utility over state-action pairs u(s, a), making the edge the main data structure for more precise estimates, and replaces UCT with **PUCT**, which favours children with higher prior probability early in the search.\n\n### Step 2: Monte Carlo rollout\n- From the inserted node, simulate the game to the end, choosing each action with the rollout policy (`random.choice` in the prototype), and return the reward of the terminal state.\n- A good rollout result suggests that the node and its predecessors are advantageous for the current player.\n- **Upgrade:** use an RL-trained policy network as the rollout policy; a tiny network can outperform a large accurate one, showing the value of exploration. Also combine the rollout result linearly with a value network's estimate.\n\n### Step 3: Backprop\n- For every node on the path from the inserted node to the root: visit += 1 and acc_reward += reward.\n- acc_reward / visit then estimates u(s); the utility function never has to be defined explicitly, only its delta.\n\n| Step | Prototype | Alpha Go-style upgrade |\n|---|---|---|\n| Insertion | UCB1 best_child, prior probability | Edges u(s, a), PUCT |\n| Rollout | random.choice | Small policy network plus value network |\n| Backprop | visit and acc_reward | No Alpha Go change described in the module |\n\n### Recommendation\nKeep the three-step loop for both platforms, add worst-child selection at opponent levels now, and consider the value network and policy network as later additions.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
