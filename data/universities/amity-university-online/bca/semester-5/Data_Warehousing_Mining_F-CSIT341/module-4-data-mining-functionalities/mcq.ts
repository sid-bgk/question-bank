import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A bank uses the latest records of its customers to forecast which of them are likely to default on a loan next year. To which group of data mining tasks does this job belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Unsupervised clustering task",
      "Predictive mining task",
      "Descriptive mining task",
      "Concept description task"
    ],
    "answer": "Predictive mining task",
    "explanation": "**Predictive** mining jobs perform inference on the most recent data in order to produce predictions, which is what a default forecast does. Descriptive tasks only describe the general characteristics of the data."
  },
  {
    "question": "In an artificial neural network, what does each neuron do with the weighted sum of the inputs it receives from connected neurons?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It stores the sum as a connection weight for the next training example",
      "It sends the sum back to the input nodes without any change",
      "It compares the sum with its k nearest neighbours to choose a class",
      "It applies an activation function and broadcasts the result to the rest of the network"
    ],
    "answer": "It applies an activation function and broadcasts the result to the rest of the network",
    "explanation": "Each neuron applies an **activation function** (often non-linear) to the weighted total of its inputs, and the resulting output value is broadcast as an entry value to the rest of the network."
  },
  {
    "question": "Which elements define an ANN model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its topology, learning paradigm and learning method",
      "Its division criteria, pruning settings and branch limit",
      "Its intercept, slope and error term",
      "Its k value, distance measure and voting rule"
    ],
    "answer": "Its topology, learning paradigm and learning method",
    "explanation": "An ANN model is defined by its **topology** (number of neurons and hidden layers and their connections), its **learning paradigm** and its **learning method**."
  },
  {
    "question": "A hospital's patient data set contains many duplicated fields and some wrongly entered values. Which benefit of an artificial neural network makes it suitable for managing such data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Significant parallelism in processing",
      "Adaptive learning through worked examples",
      "Descriptive access to its decision rules",
      "Robustness with redundant and erroneous information"
    ],
    "answer": "Robustness with redundant and erroneous information",
    "explanation": "One of the three benefits of an ANN is **robustness in handling redundant and erroneous information**, which matches duplicated and wrong values. Access to decision rules is a benefit of decision trees, not of ANN."
  },
  {
    "question": "Why do multilayer perceptrons usually perform better than linear discriminant analysis in classification tasks that involve intricate non-linear interactions?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Linear discriminant analysis cannot handle continuous input variables",
      "Linear discriminant analysis cannot compute non-linear functions",
      "Linear discriminant analysis needs a pruned tree before it can classify",
      "Linear discriminant analysis stores the entire training set in memory"
    ],
    "answer": "Linear discriminant analysis cannot compute non-linear functions",
    "explanation": "Methods from classical statistics such as **linear discriminant analysis** lack the ability to compute **non-linear functions**, so they do worse where the interactions are non-linear."
  },
  {
    "question": "A neural network classifies fruit images into four classes: apple, mango, banana and grape. How does the output layer usually give the network's best guess for an input image?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It has one node per input variable, and their majority vote gives the class",
      "It has one node, and a cut-off point on its value gives the class",
      "It has four nodes, and the node with the smallest value gives the class",
      "It has four nodes, and the node with the greatest value gives the class"
    ],
    "answer": "It has four nodes, and the node with the greatest value gives the class",
    "explanation": "For classification the output layer has **as many nodes as there are classes**, and the node with the **greatest value** is the best guess. A single node with a cut-off point is used only in the special case of two classes."
  },
  {
    "question": "When does the division process stop for a branch while a full (maximum specified) decision tree is being built?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the input variables reach their highest importance",
      "When the branch has been divided into exactly two sub-branches",
      "When the test data error starts to rise above the training error",
      "When all entries of the branch have the same value of the output variable"
    ],
    "answer": "When all entries of the branch have the same value of the output variable",
    "explanation": "Division ends when every entry of a branch has the same output value, giving a **pure leaf node**; at that point the full model is produced."
  },
  {
    "question": "A fully grown decision tree is pruned by removing branches with few or hardly meaningful entries. What is the effect of this pruning?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The tree becomes wider because each node gets more branches",
      "The leaves become purer, but generalisation on test data gets worse",
      "Both the purity of the leaves and generalisation improve",
      "Generalisation on test data improves, but the leaves become less pure"
    ],
    "answer": "Generalisation on test data improves, but the leaves become less pure",
    "explanation": "Pruning prevents **overfitting**: it increases the model's capacity for generalisation, measured on test data, at the expense of a lower **purity of its leaves**."
  },
  {
    "question": "While a decision tree is being grown, the algorithm stops splitting any node that holds fewer than 20 entries. Which kind of pruning is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cross-validation pruning",
      "Binary pruning",
      "Pre-pruning",
      "Post-pruning"
    ],
    "answer": "Pre-pruning",
    "explanation": "**Pre-pruning** uses halting criteria, such as a minimum number of entries per node, during the tree's formation. **Post-pruning** applies the pruning parameters to the entire tree after it is built."
  },
  {
    "question": "A CART tree splits a node on the nominal input variable \"Region\", which has five categories (North, South, East, West, Central). How is this node divided?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Into five branches, one for each category",
      "Into three branches: less than, equal to and greater than a value",
      "Into as many branches as a Chi-square test finds significant",
      "Into two branches, with several categories grouped in one branch"
    ],
    "answer": "Into two branches, with several categories grouped in one branch",
    "explanation": "**CART** builds binary trees: every node is divided into exactly two branches, so a nominal input with more than two categories has many categories grouped in one branch."
  },
  {
    "question": "A CHAID tree is built to explain the monthly spending amount of customers, which is a continuous output variable. Which statistical test does CHAID apply?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The knowledge gain measure",
      "The F test",
      "The Chi-square test",
      "The Euclidean distance"
    ],
    "answer": "The F test",
    "explanation": "In CHAID the test depends on how the output variable is measured: the **F test** for a continuous output and the **Chi-square test** for a categorical output."
  },
  {
    "question": "Why are trees produced by the CHAID algorithm usually much wider than those produced by CART?",
    "codeBlock": "",
    "language": "",
    "options": [
      "CHAID accepts only categorical input variables",
      "CHAID uses knowledge gain to choose the best attribute",
      "CHAID never prunes branches that have few entries",
      "CHAID allows each node to be partitioned into more than two branches"
    ],
    "answer": "CHAID allows each node to be partitioned into more than two branches",
    "explanation": "Unlike the binary **CART** algorithm, **CHAID** permits a node to be split into more than one branch, which creates significantly wider trees."
  },
  {
    "question": "The QUEST algorithm is building a classification tree, and one input variable, \"Occupation\", is nominal categorical. What does QUEST calculate for this input variable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The critical level of a Pearson Chi-square independence contrast with the output variable",
      "The least squares deviation of the input variable from the output variable",
      "The knowledge gain of the input variable over the output variable",
      "The F test between the input variable and the output variable"
    ],
    "answer": "The critical level of a Pearson Chi-square independence contrast with the output variable",
    "explanation": "For a **nominal categorical** input, QUEST calculates the critical level of a **Pearson Chi-square** independence contrast with the output; it uses the F test only for ordinal or continuous inputs."
  },
  {
    "question": "When do the decision rules of a tree model gain predictive value rather than being only descriptive?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the tree has been grown until every leaf node is pure",
      "When they are drawn as a graphic representation of the rules",
      "When their correctness is evaluated on test data separate from the training data",
      "When the tree has been built with the divide and conquer principle"
    ],
    "answer": "When their correctness is evaluated on test data separate from the training data",
    "explanation": "Tree rules have **predictive value** once their correctness is evaluated on **test data** that is separate from the **training data** used to build the model."
  },
  {
    "question": "To avoid outliers affecting its k-NN classifier, an analyst sets k to a very large value. What is the risk of this choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Some locally interesting behaviour will be missed",
      "The distance will depend on the measurement units used",
      "Each case will simply take the class of its single closest neighbour",
      "The classification will be too influenced by outlier values"
    ],
    "answer": "Some locally interesting behaviour will be missed",
    "explanation": "A k value that is **too high** misses some locally interesting behaviour. Being too influenced by outliers is the risk of a **tiny** k value."
  },
  {
    "question": "A k-NN model uses Euclidean distance on two attributes: annual income in rupees and age in years. Income differences dominate the distance, while age differences barely count. Which issue of the Euclidean distance does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The number of observations needed rises with more dimensions",
      "The relationship between the variables is disregarded",
      "The method is extremely sensitive to irrelevant factors",
      "The distance is determined by the measurement units of the variables"
    ],
    "answer": "The distance is determined by the measurement units of the variables",
    "explanation": "Rupees produce much larger numbers than years, so the Euclidean distance is driven by the **measurement units** of the variables rather than by their real importance."
  },
  {
    "question": "Why is k-NN helpful when the target function is extremely complex but can be described by a collection of less complex local approximations?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It prunes the training set down to a few representative branches",
      "It assumes that all attributes are independent given the class",
      "It builds a different approximation to the target function for each new case",
      "It fits one global straight line through all of the training cases"
    ],
    "answer": "It builds a different approximation to the target function for each new case",
    "explanation": "For each new case to be classified, k-NN can build a **different approximation** to the goal function, so a complex function is handled through **local approximations**."
  },
  {
    "question": "A k-NN classifier with k=5 finds that, of the five nearest training observations to a new case, three belong to class \"Buyer\" and two to class \"Non-buyer\". Which class is assigned to the new case?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Buyer, by the majority vote of the neighbours",
      "Buyer, by the class with the highest prior probability",
      "Non-buyer, by the class of the farthest neighbour",
      "No class, because the neighbours do not all agree"
    ],
    "answer": "Buyer, by the majority vote of the neighbours",
    "explanation": "k-NN allocates the class from the classes of the neighbouring observations, using the **majority vote** of the neighbours; three of five neighbours are Buyers."
  },
  {
    "question": "Why is the Naive Bayes technique called a \"naive\" classifier?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot handle unknown or missing values",
      "It assumes class conditional independence among the attributes",
      "It assigns every new case to the most common class",
      "It ignores prior probabilities and uses only the sample data"
    ],
    "answer": "It assumes class conditional independence among the attributes",
    "explanation": "Naive Bayes assumes **class conditional independence**: the effect of one attribute's value on a class is independent of the values of the other attributes, which keeps its computations simple."
  },
  {
    "question": "When Naive Bayes classifies a case with attribute set X, why is it enough to maximise P(X|Ci)P(Ci) instead of the full posterior probability?",
    "codeBlock": "",
    "language": "",
    "options": [
      "P(X) is constant for all classes",
      "P(Ci) is the same for all classes",
      "P(X) is zero for unseen cases",
      "P(X|Ci) is always equal to one"
    ],
    "answer": "P(X) is constant for all classes",
    "explanation": "In Bayes' formula the denominator **P(X)** is the same for every class, so comparing classes only requires maximising **P(X|Ci)P(Ci)**."
  },
  {
    "question": "A Naive Bayes model was trained on data in which the predictor \"Payment mode\" took only the values Cash and Card. A new case arrives with Payment mode = UPI. How does the technique treat this case?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It ignores the predictor and uses the other attributes",
      "It replaces UPI with the most frequent category",
      "It assigns zero probability for that category",
      "It assigns the average probability of Cash and Card"
    ],
    "answer": "It assigns zero probability for that category",
    "explanation": "A drawback of Naive Bayes is that a category not present in the training data is given **zero probability** for a new case that has it."
  },
  {
    "question": "A telecom company wants to predict whether each subscriber will renew a contract, recorded as yes or no, from several predictor variables. Which technique suits this task?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multiple linear equations",
      "Logistic regression",
      "Linear regression",
      "The least squares line"
    ],
    "answer": "Logistic regression",
    "explanation": "Linear regression is inappropriate when the response is categorical; **logistic regression** is mainly used to predict **binary** variables such as yes/no."
  },
  {
    "question": "In logistic regression, what does the logistic function do to the linear combination of the attributes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It converts it into a value in the interval [0, 1]",
      "It squares it so that deviations do not cancel",
      "It splits it into two branches at a cut-off value",
      "It converts it into a straight line through the data"
    ],
    "answer": "It converts it into a value in the interval [0, 1]",
    "explanation": "The **logistic function** converts the linear combination into the interval **[0, 1]**, so the dependent variable becomes a continuous value linked to the likelihood that the event occurs."
  },
  {
    "question": "An AllElectronics customer relationship manager asks the system to summarise the traits of customers who make annual purchases of at least $5000. The result is a profile of their age range, employment status and credit standing. Which data mining task is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data characterization",
      "Data discrimination",
      "Classification",
      "Association analysis"
    ],
    "answer": "Data characterization",
    "explanation": "**Data characterization** summarises the general characteristics of a single target class, here the customers spending at least $5000 a year. Discrimination would need one or more contrasting classes to compare against."
  },
  {
    "question": "How do the descriptions produced by data discrimination differ from those produced by data characterization?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They summarise the target class alone without reference to any other class",
      "They predict class labels for new data objects using a trained model",
      "They use an output presentation format unrelated to that of characterization",
      "They add comparative measures that separate the target class from contrasting classes"
    ],
    "answer": "They add comparative measures that separate the target class from contrasting classes",
    "explanation": "Discrimination descriptions are presented in formats similar to characteristic descriptions, but they must include **comparative measures** that distinguish the target class from the contrasting classes."
  },
  {
    "question": "An analyst wants to generalise a database whose attributes include spatial regions, text and images. Why is concept description better suited to this than a typical commercial OLAP system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "OLAP cannot aggregate data at any level, while concept description can",
      "Concept description accepts many attribute types, while OLAP restricts dimension and measure types",
      "Concept description works only on pre-computed data cubes stored off-line",
      "Concept description first converts every attribute into a numeric measure for aggregation"
    ],
    "answer": "Concept description accepts many attribute types, while OLAP restricts dimension and measure types",
    "explanation": "Many OLAP systems limit dimensions to non-numeric data and measures to numeric data, whereas attributes for **concept description** can be numeric, nonnumeric, spatial, text or image."
  },
  {
    "question": "Which statement correctly contrasts OLAP with concept description in data mining with respect to who controls the analysis?",
    "codeBlock": "",
    "language": "",
    "options": [
      "OLAP is user-controlled, while concept description aims to automate choosing dimensions and generalisation level",
      "OLAP automatically chooses dimensions, while concept description is an entirely user-controlled procedure",
      "Concept description lets the user skip deciding whether the data should be generalised",
      "Both require the user to specify every drill-down, roll-up, slice and dice operation"
    ],
    "answer": "OLAP is user-controlled, while concept description aims to automate choosing dimensions and generalisation level",
    "explanation": "In OLAP, users direct the selection of dimensions and operations such as drill-down and roll-up. **Concept description** aims for a more automated approach that helps decide which dimensions to include and how far to generalise."
  },
  {
    "question": "Instead of looking at individual customer transactions, sales managers view the data aggregated by customer groups according to geographic region, frequency of purchases and customer income. Which process does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Market basket analysis",
      "Classification",
      "Data generalisation",
      "Data discrimination"
    ],
    "answer": "Data generalisation",
    "explanation": "Viewing data at higher levels of abstraction rather than as individual transactions is **data generalisation**, which abstracts task-relevant data from low to higher conceptual levels."
  },
  {
    "question": "How does the data cube approach to data generalisation differ from attribute-oriented induction (AOI) as it was initially proposed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The data cube approach aggregates off-line in advance, while AOI generalises on-line through relational queries",
      "The data cube approach aggregates on-line at query time, while AOI pre-computes materialised views off-line",
      "The data cube approach compares contrasting classes, while AOI only summarises a single target class",
      "The data cube approach was proposed first, and AOI later replaced it with a pre-computational strategy"
    ],
    "answer": "The data cube approach aggregates off-line in advance, while AOI generalises on-line through relational queries",
    "explanation": "The **data cube approach** is a materialized-view, pre-computational strategy that aggregates off-line before a query is submitted. **AOI** was proposed as a relational database query-oriented, on-line data analysis tool, a few years before the data cube approach."
  },
  {
    "question": "Why can the data cube approach and attribute-oriented induction not be strictly separated as on-line aggregation versus off-line pre-computation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "AOI cannot generalise any data until a materialised data cube has been built",
      "The data cube approach summarises data without performing any aggregation",
      "Off-line pre-computation can also speed up AOI, and some data cube aggregations can be computed online",
      "Both approaches perform all of their aggregation only after the user submits a query"
    ],
    "answer": "Off-line pre-computation can also speed up AOI, and some data cube aggregations can be computed online",
    "explanation": "The distinction blurs because **pre-computation** of multidimensional space can also help attribute-oriented induction, while some aggregations in a data cube are computed **online**."
  },
  {
    "question": "A customer relationship manager has compared frequent and infrequent buyers of computer products and wants to find even more distinguishing characteristics between the two classes. What should be done next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Merge the two classes into one target class and summarise its general traits",
      "Drop every dimension except age so that the comparison stays simple",
      "Replace the class comparison with a search for frequent itemsets in their transactions",
      "Expand or narrow a dimension such as occupation, or add a dimension such as income level"
    ],
    "answer": "Expand or narrow a dimension such as occupation, or add a dimension such as income level",
    "explanation": "In **data discrimination**, expanding or narrowing a dimension, or **including a new dimension**, can reveal further characteristics that separate the target and contrasting classes."
  },
  {
    "question": "A store's records show that many shoppers buy a PC, then a digital camera, and then a memory card, in that order. What kind of pattern is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A closed frequent itemset",
      "A frequent sequential pattern",
      "A maximal frequent itemset",
      "A frequent substructure"
    ],
    "answer": "A frequent sequential pattern",
    "explanation": "A subsequence that regularly appears in a database of purchases, with the items bought **in a particular order**, is a **frequent sequential pattern**. Itemsets do not record order."
  },
  {
    "question": "In frequent pattern mining, which structural forms are referred to as substructures?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Subgraphs, subtrees or sublattices",
      "Partitions, samples or hash buckets",
      "Dimensions, measures or data cubes",
      "Itemsets, subsequences or rules"
    ],
    "answer": "Subgraphs, subtrees or sublattices",
    "explanation": "**Substructures** are structural forms such as subgraphs, subtrees or sublattices, which may be combined with itemsets or subsequences."
  },
  {
    "question": "Rule support and rule confidence are two measures of rule interestingness. What does each of them reflect about a rule?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Support reflects its certainty; confidence reflects its utility",
      "Support reflects its utility; confidence reflects its certainty",
      "Support reflects its correlation; confidence reflects its independence",
      "Support reflects its novelty; confidence reflects its null-invariance"
    ],
    "answer": "Support reflects its utility; confidence reflects its certainty",
    "explanation": "**Support** shows how useful a rule is (how often the items occur together), and **confidence** shows how certain it is, in that order."
  },
  {
    "question": "A mining run uses a minimum support of 2% and a minimum confidence of 60%. Rule R has a support of 5% and a confidence of 45%. How should R be classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A strong rule, because its support exceeds the minimum support",
      "Not a strong rule, because it fails the minimum support threshold",
      "A strong rule, because support outweighs confidence in the decision",
      "Not a strong rule, because it fails the minimum confidence threshold"
    ],
    "answer": "Not a strong rule, because it fails the minimum confidence threshold",
    "explanation": "A **strong rule** must satisfy both thresholds. R passes minimum support (5% ≥ 2%) but its confidence of 45% is below the required 60%."
  },
  {
    "question": "Association rule mining is usually treated as a two-step process. Which sequence of steps is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Generate strong association rules, then find the frequent itemsets that support them",
      "Compute the lift of every itemset, then keep itemsets whose lift exceeds 1",
      "Generate every possible rule, then discard rules below the minimum support",
      "Find all frequent itemsets, then generate strong association rules from them"
    ],
    "answer": "Find all frequent itemsets, then generate strong association rules from them",
    "explanation": "First, all itemsets meeting the **minimum support count** are found. Second, **strong association rules** meeting minimum support and confidence are generated from those frequent itemsets."
  },
  {
    "question": "A transaction database contains only two transactions, {a1, a2, ..., a100} and {a1, a2, ..., a50}, and the minimum support count is 1. Which itemsets are maximal frequent itemsets?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only {a1, a2, ..., a100}",
      "Both {a1, a2, ..., a100} and {a1, a2, ..., a50}",
      "All 2^100 − 1 frequent itemsets",
      "Only {a1, a2, ..., a50}"
    ],
    "answer": "Only {a1, a2, ..., a100}",
    "explanation": "A **maximal frequent itemset** has no frequent superset. {a1, ..., a50} is excluded because its superset {a1, ..., a100} is frequent, although both are closed frequent itemsets."
  },
  {
    "question": "For the database with transactions {a1, ..., a100} and {a1, ..., a50}, the closed frequent itemsets are C = {{a1, ..., a100} : 1; {a1, ..., a50} : 2}. What is the support count of {a2, a45}?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot be found, because closed itemsets do not keep support counts",
      "2, because it is a subset of {a1, ..., a50}, whose support count is 2",
      "1, because it is a subset of {a1, ..., a100}, whose support count is 1",
      "0, because {a2, a45} is not itself listed as a closed itemset"
    ],
    "answer": "2, because it is a subset of {a1, ..., a50}, whose support count is 2",
    "explanation": "The set of **closed frequent itemsets** keeps complete support information: {a2, a45} lies inside {a1, ..., a50}, so its support count is 2. Only the maximal itemsets lose the precise counts."
  },
  {
    "question": "Let L2 = {{I1, I2}, {I1, I3}, {I1, I5}, {I2, I3}, {I2, I4}, {I2, I5}}. The join of L2 with itself gives {I1, I2, I3}, {I1, I2, I5}, {I1, I3, I5}, {I2, I3, I4}, {I2, I3, I5} and {I2, I4, I5}. Which candidates remain in C3 after the prune step?",
    "codeBlock": "",
    "language": "",
    "options": [
      "{I1, I3, I5} and {I2, I4, I5}",
      "All six itemsets produced by the join",
      "{I1, I2, I3}, {I1, I2, I5} and {I2, I3, I5}",
      "{I1, I2, I3} and {I1, I2, I5}"
    ],
    "answer": "{I1, I2, I3} and {I1, I2, I5}",
    "explanation": "By the **Apriori property**, a candidate is removed if any 2-item subset is not in L2. {I3, I5}, {I3, I4} and {I4, I5} are not in L2, so only {I1, I2, I3} and {I1, I2, I5} survive."
  },
  {
    "question": "A frequent itemset l = {bread, milk, butter} has a support count of 300, and its subset s = {bread, milk} has a support count of 500. With min_conf = 70%, what happens to the rule {bread, milk} ⇒ {butter}?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its confidence is 60%, so it is output",
      "Its confidence is 30%, so it is not output",
      "Its confidence is 60%, so it is not output",
      "Its confidence is about 167%, so it is output"
    ],
    "answer": "Its confidence is 60%, so it is not output",
    "explanation": "Confidence = support_count(l) / support_count(s) = 300 / 500 = **60%**. A rule s ⇒ (l − s) is output only if this reaches min_conf, and 60% is below 70%."
  },
  {
    "question": "While scanning transactions to find L1, every 2-itemset of each transaction is hashed into a bucket and the bucket count is increased. The minimum support count is 3, and a 2-itemset falls into a bucket whose count is 2. What happens to this 2-itemset?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is placed directly into L2 because its bucket was filled",
      "It cannot be frequent, so it is left out of the candidate set C2",
      "It is kept in C2 and its exact count is checked in the next scan",
      "It causes its transactions to be removed from later scans"
    ],
    "answer": "It cannot be frequent, so it is left out of the candidate set C2",
    "explanation": "In the **hash-based technique**, a 2-itemset whose bucket count is below the support threshold cannot be frequent, so it is eliminated from the candidates, shrinking C2."
  },
  {
    "question": "During Apriori, a transaction is found to contain no frequent 3-itemsets. How does the transaction reduction technique treat this transaction?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is flagged or excluded from later scans for larger itemsets",
      "It is hashed into a bucket to estimate future candidate counts",
      "It is moved into a separate partition for local mining",
      "It is placed in a random sample and re-checked at a lower threshold"
    ],
    "answer": "It is flagged or excluded from later scans for larger itemsets",
    "explanation": "A transaction with no frequent k-itemsets cannot contain any frequent (k+1)-itemsets, so **transaction reduction** removes it from later scans for j-itemsets with j > k."
  },
  {
    "question": "In the partitioning technique, why is it enough to use the local frequent itemsets of all partitions as the global candidate itemsets in phase II?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each partition is a random sample mined with a lowered support threshold",
      "Only the largest partition needs to be scanned to confirm support",
      "A locally frequent itemset is always frequent across the whole database",
      "A globally frequent itemset must be frequent in at least one partition"
    ],
    "answer": "A globally frequent itemset must be frequent in at least one partition",
    "explanation": "Any itemset frequent in D must be frequent in **at least one partition**, so the union of local frequent itemsets cannot miss it. A local frequent itemset need not be globally frequent, which is why phase II rescans D."
  },
  {
    "question": "In the sampling technique, why are the frequent itemsets of the sample S found using a support threshold lower than the minimum support?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To reduce the chance of missing itemsets that are frequent in the whole database",
      "To remove transactions that contain none of the frequent items",
      "To guarantee that the full database never has to be scanned at all",
      "To make the sample small enough to be held in main memory"
    ],
    "answer": "To reduce the chance of missing itemsets that are frequent in the whole database",
    "explanation": "Because the search runs on S rather than D, some **global frequent itemsets** might be missed. A **lower support threshold** for S makes this less likely."
  },
  {
    "question": "How does dynamic itemset counting differ from the basic Apriori algorithm?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It builds a compressed tree so that no candidate itemsets are generated",
      "It decides new candidate itemsets only just before each full database scan",
      "It splits the data into partitions so that exactly two scans are needed",
      "It can add new candidate itemsets at different start points during a scan"
    ],
    "answer": "It can add new candidate itemsets at different start points during a scan",
    "explanation": "**Dynamic itemset counting** divides the database into blocks with start points and adds candidates as soon as their count-so-far exceeds minimum support, giving fewer database scans than Apriori, which adds candidates only before each complete scan."
  },
  {
    "question": "Which cost of the Apriori method does FP-growth set out to avoid, and how does it do so?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Large database size, by mining a random sample instead of all transactions",
      "Costly rule generation, by hashing itemsets into buckets of a hash table",
      "Misleading strong rules, by adding a correlation measure to each rule",
      "Costly candidate generation, by mining a compressed FP-tree through conditional databases"
    ],
    "answer": "Costly candidate generation, by mining a compressed FP-tree through conditional databases",
    "explanation": "**FP-growth** mines frequent itemsets without the expensive candidate generation of Apriori. It builds an **FP-tree** and divides it into conditional databases, each linked to one pattern fragment and mined separately."
  },
  {
    "question": "The rule buys(X, “computer games”) ⇒ buys(X, “videos”) has support 40% and confidence 66%, so it meets thresholds of 30% support and 60% confidence. Overall, 75% of customers buy videos. Why is this strong rule misleading?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its support is lower than the minimum support threshold of 30%",
      "Rules about two product types cannot be judged by support and confidence",
      "Buying games actually makes buying videos less likely than the overall 75%",
      "Its confidence is higher than the overall probability of buying videos"
    ],
    "answer": "Buying games actually makes buying videos less likely than the overall 75%",
    "explanation": "The confidence of 66% is **below** the 75% chance that any customer buys videos, so buying games lowers the likelihood of buying videos. The rule hides a **negative correlation**."
  },
  {
    "question": "In a set of transactions, P(game) = 0.60, P(video) = 0.75 and P(game, video) = 0.40. What is the lift of game ⇒ video, and what does it indicate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0.67, so game and video are negatively correlated",
      "0.89, so game and video are negatively correlated",
      "0.45, so game and video are independent",
      "1.13, so game and video are positively correlated"
    ],
    "answer": "0.89, so game and video are negatively correlated",
    "explanation": "Lift = P(game, video) / (P(game) × P(video)) = 0.40 / (0.60 × 0.75) = **0.89**. A value below 1 means a **negative** correlation. 0.67 is the confidence, not the lift."
  },
  {
    "question": "For a rule A ⇒ B, conf(A ⇒ B) = 0.5 and sup(B) = 0.5. What does the lift of the rule show about A and B?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lift is 1, so A and B are positively correlated",
      "Lift is 1, so A and B are independent",
      "Lift is 2, so A and B are positively correlated",
      "Lift is 0.25, so A and B are negatively correlated"
    ],
    "answer": "Lift is 1, so A and B are independent",
    "explanation": "Lift = conf(A ⇒ B) / sup(B) = 0.5 / 0.5 = **1**. A lift equal to 1 means A and B are **independent**, with no correlation; only values above 1 indicate positive correlation."
  },
  {
    "question": "A supermarket's total number of daily transactions fluctuates widely, while the numbers of transactions containing milk, coffee, or both stay the same. Which pair of measures would give unstable values for the milk–coffee association?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Kulczynski and cosine",
      "Lift and χ2",
      "Cosine and max confidence",
      "All confidence and max confidence"
    ],
    "answer": "Lift and χ2",
    "explanation": "The change affects only **null-transactions** (those containing neither item). **Lift and χ2** are the only measures among the six that are not null-invariant, so their values shift; the other four depend only on the supports of A, B and A∪B."
  },
  {
    "question": "For two itemsets A and B, P(B|A) = 0.9 and P(A|B) = 0.5. What are the Kulczynski measure Kulc(A, B) and the max confidence measure max_conf(A, B)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Kulc = 0.7 and max_conf = 0.5",
      "Kulc = 1.4 and max_conf = 0.9",
      "Kulc = 0.7 and max_conf = 0.9",
      "Kulc = 0.45 and max_conf = 0.9"
    ],
    "answer": "Kulc = 0.7 and max_conf = 0.9",
    "explanation": "**Kulc** is the average of the two conditional probabilities: (0.9 + 0.5) / 2 = 0.7. **max_conf** is the higher confidence of A ⇒ B (0.9) and B ⇒ A (0.5), which is 0.9."
  },
  {
    "question": "The cosine measure can be seen as a harmonised lift measure. How does it differ from lift, and what is the consequence?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It squares the product P(A)×P(B), so its value grows with the total number of transactions",
      "It adds P(A) and P(B), so null-transactions raise its value as they increase",
      "It ignores the support of A∪B, so it depends only on the supports of A and B",
      "It takes the square root of P(A)×P(B), so the total number of transactions does not affect it"
    ],
    "answer": "It takes the square root of P(A)×P(B), so the total number of transactions does not affect it",
    "explanation": "Cosine uses the **square root** of the product of the probabilities of A and B. Because of this, its value depends only on the supports of A, B and A∪B, **not on the total number of transactions**, unlike lift."
  },
  {
    "question": "For itemsets A and B, the two directional implications A ⇒ B and B ⇒ A turn out to be identical. What is the imbalance ratio IR(A, B)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "1",
      "It cannot be computed without the number of null-transactions",
      "0",
      "0.5"
    ],
    "answer": "0",
    "explanation": "**IR** measures how unbalanced the two implications are: it is **zero** when they are identical and grows as they differ. It does not depend on the total or null transaction counts."
  },
  {
    "question": "In the second phase of classification, a newly built loan classifier is run on a separate test data set. Why is this done before using it on new loan applications?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To replace missing values in the test records with the most frequent values",
      "To supply the class labels that the classifier needs to learn its rules",
      "To gauge the accuracy of the classifier before its rules are applied to new records",
      "To decide how many clusters the loan applications should be divided into"
    ],
    "answer": "To gauge the accuracy of the classifier before its rules are applied to new records",
    "explanation": "In the **applying the classifier** phase, test data are used to judge how accurate the classifier is; only if the accuracy is sufficient are the rules extended to additional data records."
  },
  {
    "question": "In the data classification lifecycle, at which stage is every piece of sensitive data tagged with security restrictions based on internal protection policies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Role-based practice",
      "Storage",
      "Archive",
      "Origin"
    ],
    "answer": "Role-based practice",
    "explanation": "At the **role-based practice** stage, all sensitive data is tagged with role-based security restrictions according to internal protection policies and agreement guidelines. Storage is the later stage where collected data is kept with encryption and access restrictions."
  },
  {
    "question": "While preparing customer data for classification, an analyst finds that the 'occupation' attribute is missing for some records. Which data cleaning step is described for this problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Scale all values of the attribute so that they fall in a narrow range",
      "Replace the attribute with a higher-level concept from a hierarchy",
      "Use correlation analysis to decide whether the attribute is connected to others",
      "Replace each missing value with the most frequent value of that attribute"
    ],
    "answer": "Replace each missing value with the most frequent value of that attribute",
    "explanation": "**Data cleaning** treats missing values by replacing each one with the value that occurs most frequently for that attribute, and uses smoothing to reduce noise. Correlation analysis belongs to relevance analysis."
  },
  {
    "question": "Why is relevance analysis carried out when data is prepared for classification and prediction?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The attribute values vary widely, and scaling them to a narrow range helps neural networks",
      "The test records lack class labels, and the classifier must estimate its own accuracy",
      "The data contains noise, and smoothing techniques are needed to reduce it before learning",
      "The database may contain unnecessary attributes, and correlation analysis shows which attributes are connected"
    ],
    "answer": "The database may contain unnecessary attributes, and correlation analysis shows which attributes are connected",
    "explanation": "**Relevance analysis** deals with unnecessary attributes: correlation analysis is used to determine whether two given attributes are connected. Smoothing is part of data cleaning, and scaling is normalisation."
  },
  {
    "question": "A team will train a neural network on customer data in which annual income ranges up to several lakhs while age ranges only from 18 to 80. Which data transformation should be applied first?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data discrimination",
      "Generalization",
      "Relevance analysis",
      "Normalization"
    ],
    "answer": "Normalization",
    "explanation": "**Normalization** scales all values of an attribute so that they fall inside a narrow range, and it is performed when neural networks or other measurement-based approaches are used in the learning phase. Generalization instead replaces data with higher-level concepts using hierarchies."
  },
  {
    "question": "Two classifiers achieve the same accuracy on clean test data, but only one keeps making accurate predictions when the input data contains noise. Which comparison criterion favours that classifier?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Scalability",
      "Speed",
      "Interpretability",
      "Robustness"
    ],
    "answer": "Robustness",
    "explanation": "**Robustness** is the ability of a classifier or predictor to make accurate predictions from noisy data. Scalability concerns building the model efficiently on very large amounts of data."
  },
  {
    "question": "In a handwritten character recognition system, people write the digit 2 in several different ways. How can clustering improve the system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By removing unusual ways of writing 2 as noise before recognition begins",
      "By labelling every handwritten image as 2 or not 2 using a training set of examples",
      "By merging the images of 2 with those of similar-looking digits into one class",
      "By finding subclasses of 2, each a different writing style, so models built on them can be combined"
    ],
    "answer": "By finding subclasses of 2, each a different writing style, so models built on them can be combined",
    "explanation": "Clustering can find **subclasses** of a digit, each standing for a different way of writing it; combining several models built on these subclasses increases overall recognition accuracy."
  },
  {
    "question": "A clustering program produces quite different clusters when the same customer records are loaded in a different order, and it must recompute everything from the start whenever new records arrive. Which clustering requirement does it fail?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Requirements for domain knowledge to determine input parameters",
      "Incremental clustering and insensitivity to input order",
      "Discovery of clusters with arbitrary shape",
      "Capability of clustering high-dimensionality data"
    ],
    "answer": "Incremental clustering and insensitivity to input order",
    "explanation": "The requirement of **incremental clustering and insensitivity to input order** asks for algorithms that absorb incremental updates and give the same result whatever the order of the input objects."
  },
  {
    "question": "A bank clusters households to choose locations for a fixed number of new ATMs, while respecting the city's rivers, road network and the number of clients each cluster should serve. Which kind of clustering does this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Grid-based clustering",
      "Constraint-based clustering",
      "Subspace clustering",
      "Divisive hierarchical clustering"
    ],
    "answer": "Constraint-based clustering",
    "explanation": "Clustering under real-world restrictions such as waterways, transport networks and client numbers per cluster is **constraint-based clustering**."
  },
  {
    "question": "When news documents are grouped into themes, one article may belong to both 'politics' and 'sports'. Which property of the resulting clusters does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The clusters are found in a subspace",
      "The clusters are not mutually exclusive",
      "The clusters are of arbitrary shape",
      "The clusters are all on the same level"
    ],
    "answer": "The clusters are not mutually exclusive",
    "explanation": "Under the **separation of clusters** aspect, some methods allow a data object to belong to more than one cluster, so the clusters are not mutually exclusive, as with documents related to many subjects."
  },
  {
    "question": "How does the partitioning method improve the clusters it creates?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By iterative relocation, moving objects from one group to another",
      "By growing each cluster while its neighbourhood density exceeds a threshold",
      "By quantizing the object space into cells and clustering the cells",
      "By merging the two closest groups until a termination condition is met"
    ],
    "answer": "By iterative relocation, moving objects from one group to another",
    "explanation": "The partitioning method uses **iterative relocation**: it moves an object from one group to another to optimise the partitioning. Merging close groups is the agglomerative hierarchical approach."
  },
  {
    "question": "An analyst using a pure hierarchical clustering method later finds that one of the early merges was a poor choice. What can the method do about it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Relocate the wrongly merged objects to a better cluster in the next iteration",
      "Restart from microclusters and repeat only the faulty merge",
      "Split the bad merge again at the next level of the hierarchy",
      "Nothing, because a merge or split decision cannot be changed once made"
    ],
    "answer": "Nothing, because a merge or split decision cannot be changed once made",
    "explanation": "A pure **hierarchical clustering** method cannot go back and change a merge or split decision even if it turns out to be bad, which hinders its performance. Relocating objects between groups is a feature of partitioning."
  },
  {
    "question": "Why does a grid-based clustering method such as STING usually have a fast processing time?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It hypothesises a model for every cluster and fits the data to these models",
      "It examines only a small random sample of the data objects instead of all of them",
      "Its time depends on the number of cells in each dimension, not on the number of data objects",
      "It stops as soon as each grid cell contains exactly one data object"
    ],
    "answer": "Its time depends on the number of cells in each dimension, not on the number of data objects",
    "explanation": "**Grid-based** methods quantize the object space into a fixed number of cells and cluster on that grid, so processing time is usually unaffected by the quantity of data objects."
  },
  {
    "question": "A real estate firm wants to cluster geographically only those homes that cost more than a million dollars. How is this type of constraint usually handled?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By preprocessing to select those homes, after which ordinary unrestricted clustering is run",
      "By setting the number of clusters k to match the number of expensive homes",
      "By giving the price attribute a higher weight in the distance function",
      "By labelling pairs of homes as belonging to the same or different clusters"
    ],
    "answer": "By preprocessing to select those homes, after which ordinary unrestricted clustering is run",
    "explanation": "This is a **constraint on individual objects**: it limits which objects are clustered, so preprocessing handles it and the problem reduces to unrestricted clustering. Pair labels are used in semi-supervised clustering instead."
  },
  {
    "question": "What is semi-supervised clustering?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Clustering in which only a sample of a very large data collection is examined",
      "Clustering improved by pair-wise constraints that label pairs of objects as same or different cluster",
      "Clustering in which a user chooses the values of parameters such as k or the radius",
      "Clustering in which objects are grouped first into microclusters and then into macroclusters"
    ],
    "answer": "Clustering improved by pair-wise constraints that label pairs of objects as same or different cluster",
    "explanation": "**Semi-supervised clustering** uses a mild form of supervision, pair-wise constraints on objects, to enhance the quality of unsupervised clustering. User-chosen parameters such as k are usually not regarded as constraint-based clustering."
  },
  {
    "question": "Documents described by thousands of keywords are to be clustered. Why is it often better to search for clusters in subspaces than in the full data space?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The full data space cannot represent binary or nominal attributes",
      "Subspace clustering always finds spherical clusters of similar size and density",
      "Many features are unimportant, so similarity over the full space becomes suspect",
      "Searching subspaces removes the need to state the number of clusters"
    ],
    "answer": "Many features are unimportant, so similarity over the full space becomes suspect",
    "explanation": "High-dimensional data may contain many unimportant features, which makes similarity measurements suspect and clusters found in the whole space meaningless; **subspace clustering** (for example CLIQUE and PROCLUS) looks inside subspaces instead."
  },
  {
    "question": "A computer on a network suddenly broadcasts a huge number of packets in a short time, far unlike its normal communication. Which type of outlier is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Local outlier",
      "Global outlier",
      "Collective outlier",
      "Contextual outlier"
    ],
    "answer": "Global outlier",
    "explanation": "The single machine's behaviour deviates significantly from typical patterns of the whole data set, which makes it a **global (point) outlier**, and the machine may have been hacked."
  },
  {
    "question": "A supply chain manager handles thousands of shipments a day. Single late shipments are common, but on one day 100 orders are delayed. Which statement about this situation is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The 100 orders form a contextual outlier, because delays are common on other days",
      "The 100 orders together form a collective outlier, even if no single order is an outlier",
      "Each of the 100 orders is a global outlier, since every one of them was delayed",
      "The 100 orders are noise and should be deleted before analysis"
    ],
    "answer": "The 100 orders together form a collective outlier, even if no single order is an outlier",
    "explanation": "A **collective outlier** is a subset of objects that together deviate from the whole data set; the individual objects in it need not be outliers themselves."
  },
  {
    "question": "Why does collective outlier detection need background knowledge that global outlier detection does not?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must label every data item as noise or error before the analysis",
      "It must know in advance which single object deviates most from the data set",
      "It must know the time and place in which each data item was recorded",
      "It must consider the relationships among data items, such as their distance or similarity"
    ],
    "answer": "It must consider the relationships among data items, such as their distance or similarity",
    "explanation": "Collective outlier detection looks at the behaviour of groups as well as individual objects, so **prior knowledge of the relationships among data items** is required. Time and place are contextual attributes used in contextual outlier detection."
  },
  {
    "question": "A bank looks for unusual credit card customers using the attributes income group, city, and percentage of credit limit used each month. For contextual outlier detection, which of these is a behavioural attribute?",
    "codeBlock": "",
    "language": "",
    "options": [
      "City in which the customer lives",
      "Income group of the customer",
      "Percentage of credit limit used each month",
      "Income group combined with city"
    ],
    "answer": "Percentage of credit limit used each month",
    "explanation": "**Contextual attributes** (here income group and city) define the context, while **behavioural attributes** such as credit-limit usage are judged within that context to decide whether the object is an outlier, just as temperature is judged within time and place."
  },
  {
    "question": "Under what condition does contextual outlier detection become the same as global outlier detection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the set of contextual attributes is empty",
      "When the objects are examined as a group",
      "When the local density of each object is known",
      "When the set of behavioural attributes is empty"
    ],
    "answer": "When the set of contextual attributes is empty",
    "explanation": "Global outlier detection is a **special case of contextual outlier detection** with no contextual attributes; the whole data set then serves as the background."
  },
  {
    "question": "In density-based outlier analysis, what is a local outlier?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An object whose density differs considerably from the neighbourhood in which it lies",
      "An object that lies inside a grid cell with very few other objects",
      "A group of objects that together deviate from the whole data set",
      "An object that differs considerably from all other objects in the whole data set"
    ],
    "answer": "An object whose density differs considerably from the neighbourhood in which it lies",
    "explanation": "A **local outlier**, a generalisation of contextual outliers, is judged against its own neighbourhood density rather than the whole data set, which is the basis for global outliers."
  },
  {
    "question": "In the PVT recommender system, which suggests TV programmes to viewers, the Apriori algorithm is applied to user profiles. How are the profiles and ratings mapped to Apriori's input?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each programme is a transaction and the users who rated it form the itemsets",
      "Each user profile is a transaction and the programme ratings in it form the itemsets",
      "Each user profile is a class label and the programme ratings are its predictors",
      "Each programme rating is a cluster and the users in it form the transactions"
    ],
    "answer": "Each user profile is a transaction and the programme ratings in it form the itemsets",
    "explanation": "By treating **user profiles as transactions** and the programme ratings inside them as **itemsets**, Apriori produces rules and confidence levels between programmes, which then serve as similarity scores."
  },
  {
    "question": "A data set contains customer records with no class labels, and the analyst wants the algorithm to discover groupings in it on its own. What is this kind of learning called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Semi-supervised learning",
      "Unsupervised learning",
      "Multiclass classification",
      "Supervised learning"
    ],
    "answer": "Unsupervised learning",
    "explanation": "Clustering works without class label information, so it is **unsupervised learning**, or learning by observation; classification is supervised because class labels are provided."
  },
  {
    "question": "Which clustering technique repeatedly merges groups of objects that are close to one another until a termination condition is met?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Grid-based clustering",
      "Model-based clustering",
      "Hierarchical clustering",
      "Partitioning clustering"
    ],
    "answer": "Hierarchical clustering",
    "explanation": "The agglomerative (bottom-up) approach of **hierarchical clustering** keeps combining close groups that share characteristics until the termination condition is met. Partitioning instead relocates objects between a fixed set of groups."
  },
  {
    "question": "In the linear regression equation Y = a + b*X + e, which term gives the slope of the regression line?",
    "codeBlock": "",
    "language": "",
    "options": [
      "b",
      "e",
      "a",
      "Y"
    ],
    "answer": "b",
    "explanation": "In Y = a + b*X + e, **a** is the intercept, **b** is the slope of the regression line, **e** is the error, and X and Y are the predictor and target variables."
  },
  {
    "question": "Two marketing analysts disagree about whether the same strong association rule is interesting. How can boring rules still be removed in a way that does not depend on each user's opinion?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Let each analyst delete the rules they personally dislike",
      "Report only the rules with the highest support count",
      "Use objective interestingness measures based on the statistics behind the data",
      "Raise the minimum confidence until only one rule is left"
    ],
    "answer": "Use objective interestingness measures based on the statistics behind the data",
    "explanation": "Whether a rule is interesting is in the end a **subjective** judgement that may vary from user to user. To eliminate boring rules, **objective** interestingness measures based on the statistics \"behind\" the data can be used."
  }
];
