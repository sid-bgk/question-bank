import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which part of a formal language is responsible for giving its sentences \"meaning\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The semantics",
      "The syntax",
      "The deductive rules",
      "The alphabet"
    ],
    "answer": "The semantics",
    "explanation": "The alphabet lists the symbols and the syntax lists the rules for grammatically correct sentences. The **semantics** gives the sentences meaning."
  },
  {
    "question": "Why is propositional logic not suitable for the statement \"Some children are lazy\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The statement contains a syntax error",
      "The statement is too short to be a sentence",
      "The statement joins several atomic propositions together",
      "The statement can be true or false depending on which children are meant"
    ],
    "answer": "The statement can be true or false depending on which children are meant",
    "explanation": "Propositional logic needs exactly two outcomes, true or false. A statement with **two or more conceivable outcomes** does not fit."
  },
  {
    "question": "Parentheses are listed among the logical constants of a formal language. What does this show about the symbols of a formal language?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They need not refer to any concept and may act like punctuation",
      "They can only be defined after an interpretation is chosen",
      "They must each stand for one real-world object",
      "They must always be assigned a truth value"
    ],
    "answer": "They need not refer to any concept and may act like punctuation",
    "explanation": "Logical constants such as parentheses work as **punctuation** within the language. Symbols need not represent anything."
  },
  {
    "question": "Which statement about a formal language is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its well-formed formulas are fixed by a truth table",
      "It is defined only through the meanings of its phrases",
      "It can be described without regard to meaning",
      "It always includes a set of inference rules"
    ],
    "answer": "It can be described without regard to meaning",
    "explanation": "A formal language is **syntactic**: its formation rules say which strings are well-formed formulas, with no reference to semantics. Inference rules belong to the formal system."
  },
  {
    "question": "A formal system is built from a formal language plus one more component. What is that component?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A parse-tree",
      "A set of interpretations",
      "A truth table",
      "A deductive apparatus"
    ],
    "answer": "A deductive apparatus",
    "explanation": "A **formal system** combines a formal language with a deductive apparatus (logical calculus), made of axioms, inference rules, or both."
  },
  {
    "question": "A formula P is a tautology. What can be said about its negation ¬P?",
    "codeBlock": "",
    "language": "",
    "options": [
      "¬P is satisfiable but not valid",
      "¬P is unsatisfiable",
      "¬P is also a tautology",
      "¬P is contingent"
    ],
    "answer": "¬P is unsatisfiable",
    "explanation": "P is **valid** exactly when ¬P is **unsatisfiable**: if P is true in every interpretation, ¬P is true in none."
  },
  {
    "question": "It is found that the sentence (P ∧ ¬Q) can never be satisfied. What follows?",
    "codeBlock": "",
    "language": "",
    "options": [
      "P logically entails Q",
      "Q logically entails P",
      "P and Q are both tautologies",
      "P and Q are both contradictions"
    ],
    "answer": "P logically entails Q",
    "explanation": "If P ∧ ¬Q is unsatisfiable, then whenever P is true, Q must be true, so **P |= Q**. This is proof by contradiction."
  },
  {
    "question": "A student shows that P ∨ Q and Q ∨ P always take the same truth value. What is the relation between them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Contradiction",
      "Logical equivalence",
      "Logical consequence only in one direction",
      "Implication"
    ],
    "answer": "Logical equivalence",
    "explanation": "Logically equivalent assertions always have the same truth values, as with **P ∨ Q ≡ Q ∨ P**."
  },
  {
    "question": "Following the rule for naming logical constants, which of the following is a valid logical constant?",
    "codeBlock": "",
    "language": "",
    "options": [
      "r32aining",
      "324567",
      "raining-or-snowing",
      "32raining"
    ],
    "answer": "r32aining",
    "explanation": "A logical constant is a string of alphanumeric characters that **starts with a lower case letter**. A leading digit or a hyphen makes the other strings invalid."
  },
  {
    "question": "In propositional logic, what do letters such as p, q, r represent, compared with variables in C or Fortran?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Whole propositions written symbolically",
      "Operators joining two formulas",
      "Predicates over some objects",
      "Integer values from a domain"
    ],
    "answer": "Whole propositions written symbolically",
    "explanation": "A propositional letter stands for a **proposition**, not for a range of values like an integer variable in a program."
  },
  {
    "question": "Using the recursive definition of a propositional formula, which string is a formula when p and q are formulas?",
    "codeBlock": "",
    "language": "",
    "options": [
      "p ∧ → q",
      "¬p → (q)",
      "∨ p q",
      "p ¬ q"
    ],
    "answer": "¬p → (q)",
    "explanation": "Formulas are built from p, q using ∧, ∨, ¬, → and parentheses, and nothing else is a formula. ¬p and (q) are formulas, so **¬p → (q)** is one."
  },
  {
    "question": "When a sentence is derived using BNF substitution rules, when does the derivation stop?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the syntax tree is drawn",
      "When the truth table is complete",
      "When only terminals remain",
      "When every non-terminal has become a formula"
    ],
    "answer": "When only terminals remain",
    "explanation": "A derivation starts with a **non-terminal** and applies substitution rules repeatedly until the terminals are reached, as in formula ⇒ ... ⇒ p ∧ q → r."
  },
  {
    "question": "Let p = \"it is raining\" and q = \"it is cold\". In the material conditional p → q, which part is the antecedent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The negation of q",
      "The arrow itself",
      "q, to the right of the arrow",
      "p, to the left of the arrow"
    ],
    "answer": "p, to the left of the arrow",
    "explanation": "The **antecedent** is the proposition on the left of the arrow and the **consequent** is the one on the right."
  },
  {
    "question": "For which truth values of p and q is the material conditional p → q false?",
    "codeBlock": "",
    "language": "",
    "options": [
      "p true and q false",
      "p false and q false",
      "p false and q true",
      "p true and q true"
    ],
    "answer": "p true and q false",
    "explanation": "p → q is true in all rows except the one where **p is true but q is false**."
  },
  {
    "question": "Why is it a mistake to read \"if it is raining, there is a cold over Kashmir\" as a statement of physical causality?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its antecedent must be a tautology",
      "It links two propositions only by truth values",
      "It always has a false consequent",
      "It can only join atomic constants"
    ],
    "answer": "It links two propositions only by truth values",
    "explanation": "The **material conditional** relates truth values, not cause and effect, though people often confuse the two."
  },
  {
    "question": "In propositional logic, what is a model for a formula?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A parse-tree of the formula",
      "An interpretation that falsifies the formula",
      "An interpretation that satisfies the formula",
      "A set of BNF rules for the formula"
    ],
    "answer": "An interpretation that satisfies the formula",
    "explanation": "A formula is satisfied if some interpretation makes it true, and that **satisfying interpretation** is a model."
  },
  {
    "question": "In a semantic tableau, one branch ends with the set of literals {r, ¬s, t} and another branch ends with {r, ¬r, s}. Which statement is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both sets can be satisfied because each of them contains the literal r",
      "The first set can be satisfied, but the second contains a complementary pair and cannot be",
      "Neither set can be satisfied because each of them contains a negated literal",
      "The second set can be satisfied because it has more literals than the first"
    ],
    "answer": "The first set can be satisfied, but the second contains a complementary pair and cannot be",
    "explanation": "A set of literals is satisfiable only if it has no **complementary pair** {p, ¬p}. The second set contains r and ¬r, so that branch closes."
  },
  {
    "question": "A semantic tableau for a formula A has been completed, and every leaf is marked closed. What does this show about A?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A is a tautology",
      "A is satisfiable with exactly one model",
      "A is satisfiable but not valid",
      "A is unsatisfiable"
    ],
    "answer": "A is unsatisfiable",
    "explanation": "If the finished tableau of a formula is **closed**, the formula cannot be satisfied. A single open leaf would have given a model."
  },
  {
    "question": "What does it mean to say that a knowledge base KB entails a formula Q?",
    "codeBlock": "",
    "language": "",
    "options": [
      "KB and Q are true in exactly the same interpretations",
      "KB is true in every interpretation in which Q is true",
      "Q is true in every interpretation in which KB is true",
      "Q is true in at least one interpretation in which KB is true"
    ],
    "answer": "Q is true in every interpretation in which KB is true",
    "explanation": "**Entailment** means that whenever KB is true, Q is true as well. It is a semantic idea because it refers to interpretations of the variables."
  },
  {
    "question": "A formula uses the simple sentences p, q and r. What does one interpretation of this formula consist of?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An English meaning given to each of p, q and r",
      "A proof that the formula can be satisfied",
      "One truth value assigned to each of p, q and r",
      "A full truth table listing every value of the formula"
    ],
    "answer": "One truth value assigned to each of p, q and r",
    "explanation": "An **interpretation** is a mapping that gives each simple sentence a truth value. Logic itself does not depend on what the sentences say."
  },
  {
    "question": "A knowledge base is tested against a query by checking KB ⇒ Q under every interpretation of its variables. What happens to the work as the number of proposition variables grows?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It grows exponentially, so the method is useless for many variables in the worst case",
      "It grows polynomially, because the formula keeps the same structure",
      "It stays constant, because the formula does not change",
      "It grows linearly, because each new variable adds a single check"
    ],
    "answer": "It grows exponentially, so the method is useless for many variables in the worst case",
    "explanation": "The truth table method must examine all interpretations in the worst case, so the **computation time increases exponentially** with the number of variables."
  },
  {
    "question": "What is true of syntactic derivation and semantic entailment in a calculus that is both sound and complete?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Derivation covers more formulas than entailment, because proofs can add new facts",
      "Entailment covers more formulas than derivation, because some truths cannot be proved",
      "They are unrelated, because one uses proofs and the other uses truth values",
      "They coincide: every derivable formula is entailed and every entailed formula is derivable"
    ],
    "answer": "They coincide: every derivable formula is entailed and every entailed formula is derivable",
    "explanation": "Soundness means every derived formula is a genuine consequence, and completeness means no consequence is left out. Together the two relations are **equivalent**."
  },
  {
    "question": "A proof calculus never derives a formula that fails to follow from the knowledge base, but for some formulas that do follow it finds no proof. How is the calculus described?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sound but not complete",
      "Neither sound nor complete",
      "Both sound and complete",
      "Complete but not sound"
    ],
    "answer": "Sound but not complete",
    "explanation": "Producing no false consequences makes a calculus **sound**; failing to find proofs of true consequences means it is not complete."
  },
  {
    "question": "The clauses (A ∨ B ∨ D) and (¬B ∨ E) are given. Resolving on the complementary literals B and ¬B gives which new clause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "(A ∨ D ∨ E)",
      "(A ∨ D)",
      "(A ∨ B ∨ D ∨ ¬B ∨ E)",
      "(B ∨ ¬B)"
    ],
    "answer": "(A ∨ D ∨ E)",
    "explanation": "The **resolution rule** removes the pair of complementary literals and merges the remaining literals of both clauses into one new clause."
  },
  {
    "question": "The empty clause cannot be derived from (A ∨ A) ∧ (¬A ∨ ¬A) with the resolution rule alone. Which addition to the calculus solves this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Addition of the negated query to the knowledge base",
      "Conversion of the clauses into disjunctive normal form",
      "Use of the deduction theorem to replace the implication",
      "Factorization, which erases duplicate copies of a literal within a clause"
    ],
    "answer": "Factorization, which erases duplicate copies of a literal within a clause",
    "explanation": "Applying **factorization** twice gives (A) ∧ (¬A), and one resolution step then yields the empty clause."
  },
  {
    "question": "Why must the knowledge base be consistent when resolution is used to derive a contradiction from KB ∧ ¬Q?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An inconsistent KB lets anything be deduced, so the contradiction would say nothing about Q",
      "An inconsistent KB has no clauses to which resolution could be applied",
      "Consistency is needed before the KB can be converted to conjunctive normal form",
      "Resolution can only be applied to formulas that are already tautologies"
    ],
    "answer": "An inconsistent KB lets anything be deduced, so the contradiction would say nothing about Q",
    "explanation": "From an inconsistent KB **anything can be deduced**, which is true for many calculi besides resolution. A contradiction is meaningful only if KB itself is consistent."
  },
  {
    "question": "S. Cook established that 3-SAT is NP-complete. What does this suggest about testing the satisfiability of 3-SAT formulas?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The truth table method becomes polynomial for it",
      "Every clause in it must be a Horn clause",
      "A polynomial-time algorithm for it is unlikely to exist",
      "Resolution always solves it in linear time"
    ],
    "answer": "A polynomial-time algorithm for it is unlikely to exist",
    "explanation": "3-SAT is the set of CNF formulae with exactly three literals per clause, and being NP-complete makes a **polynomial algorithm** unlikely. Only Horn clauses have a linear-time technique."
  },
  {
    "question": "Which feature sets first-order logic apart from propositional logic?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It assigns truth values to sentences",
      "It uses logical connectives such as ∧ and ¬",
      "It avoids interpretations altogether",
      "It uses quantified variables"
    ],
    "answer": "It uses quantified variables",
    "explanation": "**Quantified variables** distinguish first-order logic from propositional logic, which has only the connectives and truth values both share."
  },
  {
    "question": "Complete deductive systems exist for first-order logic. What still limits automated theorem proving in it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No deductive system for it is sound",
      "Quantifiers cannot be written in clausal form",
      "The logical consequence relation is only partially decidable",
      "Predicates cannot take more than one argument"
    ],
    "answer": "The logical consequence relation is only partially decidable",
    "explanation": "The consequence relation of first-order logic is only **partially decidable**, although automated theorem proving has still made good progress."
  },
  {
    "question": "Following the module's conversion of ∃x[p(x) ⇒ q(x)] into clausal form, how is ∃x[cheap(x) ⇒ tasty(x)] written?",
    "codeBlock": "",
    "language": "",
    "options": [
      "¬cheap(x) ∨ tasty(x), where x stays quantified",
      "cheap(a) ∨ ¬tasty(a), where a is a specific instance of x",
      "¬cheap(a) ∨ tasty(a), where a is a specific instance of x",
      "¬cheap(a) ∧ tasty(a), where a is a specific instance of x"
    ],
    "answer": "¬cheap(a) ∨ tasty(a), where a is a specific instance of x",
    "explanation": "The implication becomes a disjunction ¬p ∨ q, and the existentially quantified variable is replaced by a constant standing for a **specific instance**."
  },
  {
    "question": "Following the pattern used for “Every person has a mother”, which formula represents “Every employee has a manager”?",
    "codeBlock": "",
    "language": "",
    "options": [
      "∃x∃y[employee(x) ∧ hasmanager(x, y)]",
      "∀x∀y[employee(x) ∧ hasmanager(x, y)]",
      "∃x∀y[employee(x) ⇒ hasmanager(x, y)]",
      "∀x∃y[employee(x) ⇒ hasmanager(x, y)]"
    ],
    "answer": "∀x∃y[employee(x) ⇒ hasmanager(x, y)]",
    "explanation": "The sentence reads: for all x, there exists a y such that if x is an employee then y is x’s manager, so **∀x∃y** with an implication."
  },
  {
    "question": "Which statement needs the universal quantifier ∀ rather than the existential quantifier ∃?",
    "codeBlock": "",
    "language": "",
    "options": [
      "At least one bird exists",
      "Some room has its light switched on",
      "Anything with feathers is a bird",
      "A student in the hostel owns a laptop"
    ],
    "answer": "Anything with feathers is a bird",
    "explanation": "**∀** states that an expression is true for every object, as in ∀x[hasfeathers(x) ⇒ isbird(x)]. The other sentences only claim that some object exists."
  },
  {
    "question": "A blocks-world knowledge base states cuboid(a), cone(b), cuboid(c), cuboid(d), ontop(b, a), ontop(d, c), topclear(b) and topclear(d), with the rule: if x and y have clear tops and x is not a cone, then y may be put on x. Which move does the rule allow?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Putting b on d",
      "Putting d on b",
      "Putting b on a",
      "Putting d on c"
    ],
    "answer": "Putting b on d",
    "explanation": "Only d has a clear top and is not a cone, so it is the only valid x, and y may be b. Block b is a cone, and a and c do not have clear tops."
  },
  {
    "question": "In clausal syntax, A is an atomic formula. What is the expression ¬A called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A positive literal",
      "A Herbrand model",
      "A ground clause",
      "A negative literal"
    ],
    "answer": "A negative literal",
    "explanation": "An atomic formula is a literal with a positive sign, and its negation is a **literal with a negative sign**."
  },
  {
    "question": "Which of the following is a ground literal? Assume a and b are constants, f is a function symbol and x is a variable.",
    "codeBlock": "",
    "language": "",
    "options": [
      "¬P(f(x), a)",
      "P(a, f(x))",
      "P(x, b)",
      "¬P(a, f(b))"
    ],
    "answer": "¬P(a, f(b))",
    "explanation": "A **ground literal** contains no variables. Every other option contains the variable x inside one of its terms."
  },
  {
    "question": "In the syntax of FOPL, how is a constant such as a treated when terms are defined?",
    "codeBlock": "",
    "language": "",
    "options": [
      "As a function symbol of degree 0",
      "As a clause with no literals",
      "As a predicate symbol of degree 1",
      "As a literal with a positive sign"
    ],
    "answer": "As a function symbol of degree 0",
    "explanation": "Terms are built from function symbols and variables, and constants are **0-ary function symbols**, so they are terms."
  },
  {
    "question": "When a term t is substituted for a free variable x in a formula φ, some variables may have to be renamed first. What is the reason?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The substitution must be applied to bound variables too",
      "The term t must contain only constants",
      "Every variable in φ must be existentially quantified",
      "No variable of t may be bound by a quantifier in φ"
    ],
    "answer": "No variable of t may be bound by a quantifier in φ",
    "explanation": "The substitution φ[x/t] must not let t use variables that φ quantifies, so such variables are renamed to avoid changing the meaning."
  },
  {
    "question": "In the formula ∀x ∃y [¬p(x) ∨ q(y)], the existential variable y lies inside the scope of the universal variable x. How is it handled in clausal conversion?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is kept and the universal quantifier is dropped",
      "It is replaced by a single constant a",
      "It is replaced by a Skolem function f(x)",
      "It is replaced by the variable x"
    ],
    "answer": "It is replaced by a Skolem function f(x)",
    "explanation": "An existential variable that depends on a universal variable is replaced by a **Skolem function** of it, giving ∀x[¬p(x) ∨ q(f(x))]."
  },
  {
    "question": "In artificial intelligence, what is inference?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Converting a formula to normal form",
      "Replacing variables by constants",
      "Listing all ground terms of a clause set",
      "Drawing conclusions from facts and evidence"
    ],
    "answer": "Drawing conclusions from facts and evidence",
    "explanation": "**Inference** is the process of drawing conclusions based on facts and evidence, and inference rules are the blueprints for building valid arguments."
  },
  {
    "question": "Two statements are true: \"If the alarm rings, the staff leave the building\" and \"The alarm rings.\" Which rule gives the conclusion \"The staff leave the building\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Modus tollens",
      "Modus ponens",
      "Addition",
      "Hypothetical syllogism"
    ],
    "answer": "Modus ponens",
    "explanation": "From P → Q and P, **modus ponens** infers Q."
  },
  {
    "question": "It is known that \"If I am sleepy then I go to bed\" and that \"I do not go to the bed.\" Which conclusion follows by modus tollens?",
    "codeBlock": "",
    "language": "",
    "options": [
      "I go to bed",
      "I am sleepy",
      "I am not sleepy",
      "I am sleepy or I go to bed"
    ],
    "answer": "I am not sleepy",
    "explanation": "From P → Q and ¬Q, **modus tollens** infers ¬P: if the consequence is false, the condition must be false."
  },
  {
    "question": "Given \"If it rains, the roads are wet\" (P → Q) and \"If the roads are wet, traffic slows\" (Q → R), which inference rule yields \"If it rains, traffic slows\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Resolution",
      "Simplification",
      "Disjunctive syllogism",
      "Hypothetical syllogism"
    ],
    "answer": "Hypothetical syllogism",
    "explanation": "**Hypothetical syllogism** chains P → Q and Q → R into P → R."
  },
  {
    "question": "A fault is known to be in module A or module B, and testing shows it is not in module A. Which rule justifies concluding that it is in module B?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Disjunctive syllogism",
      "Modus tollens",
      "Addition",
      "Hypothetical syllogism"
    ],
    "answer": "Disjunctive syllogism",
    "explanation": "From P ∨ Q and ¬P, **disjunctive syllogism** concludes Q."
  },
  {
    "question": "A student knows only that P is true. Which rule allows the conclusion P ∨ Q for any proposition Q?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Simplification",
      "Addition",
      "Modus ponens",
      "Disjunctive syllogism"
    ],
    "answer": "Addition",
    "explanation": "The **addition** rule says that if P is true, then P ∨ Q is also true, as in \"I have vanilla ice-cream, so I have vanilla or chocolate ice-cream\"."
  },
  {
    "question": "What does unification of two atomic expressions achieve?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A substitution that makes the two expressions identical",
      "A conversion of both expressions to Skolem form",
      "A list of all ground terms in the two expressions",
      "A proof that the two expressions are both false"
    ],
    "answer": "A substitution that makes the two expressions identical",
    "explanation": "**Unification** finds a substitution (unifier) that transforms two literals into identical ones."
  },
  {
    "question": "Which pair of atomic expressions can be unified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Loves(x, Mary) and Likes(John, y)",
      "Loves(John, Mary) and Likes(John, Mary)",
      "Loves(x, Mary) and Loves(John, y)",
      "Loves(x, Mary) and Loves(John)"
    ],
    "answer": "Loves(x, Mary) and Loves(John, y)",
    "explanation": "Unification needs the same predicate symbol and the same number of arguments; only the first pair satisfies both, with the substitution {John/x, Mary/y}."
  },
  {
    "question": "The expressions P(x, y) and P(c, g(w)) are to be unified. Which substitution set does this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "{c/x, g(w)/y}",
      "{c/x, w/y}",
      "{x/c, y/g(w)}",
      "{c/y, g(w)/x}"
    ],
    "answer": "{c/x, g(w)/y}",
    "explanation": "As in the P(x, y) and P(a, f(z)) example, x is replaced by the constant and y by the function term, written term/variable."
  },
  {
    "question": "The unification algorithm is called on a variable x and the term f(x). What does it return?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FAILURE",
      "{x/f(x)}",
      "{f(x)/x}",
      "NIL"
    ],
    "answer": "FAILURE",
    "explanation": "When one expression is a variable that occurs in the other, the algorithm returns **FAILURE**, so no unifier exists."
  },
  {
    "question": "Why did Robinson's unification algorithm remove the combinatorial explosion that affected the earlier resolution method?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Formula instances are created during the proof only when needed",
      "Clauses are converted to ground form before resolving",
      "All instances of the formula are generated before the proof starts",
      "Only propositional clauses are allowed in the proof"
    ],
    "answer": "Formula instances are created during the proof only when needed",
    "explanation": "The earlier method needed instances of the formula everywhere, while the most general unifier lets instantiation happen **in demand** during the proof."
  },
  {
    "question": "Resolution that compares every clause with every other, level by level, is certain to find a proof if one exists. Why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only the shortest clauses are ever compared",
      "The search is guaranteed to stop in linear time",
      "Clauses containing negations are skipped",
      "Every clause in the collection is compared"
    ],
    "answer": "Every clause in the collection is compared",
    "explanation": "In the breadth-first strategy every clause is compared, so a proof, if one exists, is certain to emerge. This makes the procedure complete, though brute force."
  },
  {
    "question": "Brute-force resolution search is expensive. Which heuristic strategy is suggested for choosing clauses to resolve?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Resolve only ground clauses",
      "Use clauses with the fewest literals",
      "Use clauses with the most literals",
      "Resolve clauses in alphabetical order"
    ],
    "answer": "Use clauses with the fewest literals",
    "explanation": "One heuristic is to prefer **clauses with the least number of literals**; another is to employ negated clauses."
  },
  {
    "question": "A complete proof procedure for first-order predicate calculus is run on an expression that is not a theorem. What may happen?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It always stops after an exponential number of steps",
      "It always reports that the expression is false",
      "It converts the expression into a theorem",
      "The search may never terminate"
    ],
    "answer": "The search may never terminate",
    "explanation": "Such procedures are **semi-decidable**: they confirm a theorem only when the expression is one, and no search is guaranteed to end until a proof is found."
  }
];
