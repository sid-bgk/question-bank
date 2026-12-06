import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Verifying Door-Access Rules at Marlow Research Park",
    "description": "Marlow Research Park runs an automated access-control system for its laboratories. The security team has written the entry policy as a propositional knowledge base KB. It contains 40 proposition variables, such as \"badge is valid\", \"escort is present\" and \"lab door opens\", and the policy is stored as 12 clauses in conjunctive normal form.\n\nThe team wants to check automatically that policy statements follow from KB. A trainee first tried the truth table method: she wrote KB ⇒ Q for a query Q and began evaluating it under every interpretation of the 40 variables. After several hours the program was still running, and the team lead asked for a different proof technique.\n\nThe lead suggests resolution, and a colleague proposes a small test case before the full rule base is used. The test uses three propositions: A (badge is valid), B (escort is present) and C (lab door opens). The test knowledge base has three clauses: (A ∨ B), (¬A ∨ C) and (¬B ∨ C). The query Q is C: \"the lab door opens\".\n\nA second concern is about the quality of the tool. Some engineers worry that the tool might miss proofs, others that it might prove statements that do not follow. A senior engineer answers that resolution is sound and complete for unsatisfiability of CNF formulas, and that the check is meaningful only if the policy itself is not self-contradictory.\n\nFinally, an analyst notices that if every policy rule could be written as a Horn clause, a faster special-purpose technique might apply.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "The team wants to prove by resolution that Q follows from KB. What should they do first?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Add the negated query ¬Q to KB and look for a contradiction",
          "Add the query Q to KB and look for a tautology",
          "Replace KB with the disjunction of its clauses",
          "Remove the clauses that mention Q from KB"
        ],
        "answer": "Add the negated query ¬Q to KB and look for a contradiction",
        "explanation": "KB entails Q if and only if KB ∧ ¬Q is unsatisfiable, so the proof adds the negated query and derives a contradiction."
      },
      {
        "question": "The rule base has 40 variables but only 12 clauses. Which method is likely to be quicker than the truth table method?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Resolution, because there are many clauses and few variables",
          "The truth table, because there are few clauses and many variables",
          "Resolution, because there are few clauses and many variables",
          "The truth table, because every clause is in CNF"
        ],
        "answer": "Resolution, because there are few clauses and many variables",
        "explanation": "The truth table method suits many clauses with few variables, while **resolution** is likely quicker with few clauses and many variables."
      },
      {
        "question": "Resolution is run on KB ∧ ¬Q and stops with no empty clause derivable. What can the team conclude?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Nothing, because a sound calculus never derives the empty clause",
          "KB is inconsistent, because resolution was applied to it",
          "Q follows from KB, because no contradiction was found",
          "Q does not follow from KB, because a complete calculus would have found the contradiction"
        ],
        "answer": "Q does not follow from KB, because a complete calculus would have found the contradiction",
        "explanation": "Resolution is **sound and complete** for unsatisfiability of CNF, so if KB ∧ ¬Q were unsatisfiable the empty clause would be derived. Q follows from KB only in that case."
      },
      {
        "question": "All policy rules turn out to be Horn clauses. What does this mean for checking satisfiability?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Satisfiability becomes undecidable",
          "The computation time grows only linearly with the number of literals",
          "The truth table must still be evaluated for every interpretation",
          "The computation time grows exponentially with the number of clauses"
        ],
        "answer": "The computation time grows only linearly with the number of literals",
        "explanation": "There is a technique for **Horn clauses** whose time for checking satisfiability grows only linearly with the number of literals."
      }
    ],
    "briefs": [
      {
        "question": "Recommend a proof method for the 40-variable, 12-clause rule base at Marlow Research Park. Compare the truth table method, the semantic tree technique and resolution, and explain the role of Horn clauses.",
        "answer": "The team needs a way to decide whether a query follows from a knowledge base KB with 40 variables and 12 clauses. The recommended method is **resolution**, with a faster special technique if the rules are Horn clauses.\n\n### Why the truth table fails\nThe truth table method is the most straightforward semantic proof system. It proves that KB implies Q by showing that KB ⇒ Q is a tautology. In the worst case it must evaluate the formula for all interpretations of the n variables, so the computation time grows exponentially with the number of variables. With 40 variables this explains why the trainee's program kept running.\n\n### The semantic tree optimisation\nAn optimisation such as the semantic tree technique reduces the time by avoiding variables that do not appear in the clauses. In the worst case, though, it is also exponential, so it does not remove the problem.\n\n### Why resolution fits\nFor resolution, the worst case is that the ratio of derived clauses to initial clauses grows exponentially. The module's generalisation is that:\n\n| Situation | Likely better method |\n|---|---|\n| Many clauses, few variables | Truth table |\n| Few clauses, many variables | Resolution |\n\nThe rule base has few clauses and many variables, so resolution is likely quicker. Resolution also works on formulas in conjunctive normal form, which the policy already is, and uses only two inference rules. This reduces the number of possible rule applications at each step and so the search space.\n\n### Reliability\nThe resolution calculus for unsatisfiability of CNF formulas is sound and complete, so it produces no false consequences and misses none. The knowledge base must be consistent; otherwise anything can be deduced.\n\n### Horn clauses and limits\nSatisfiability of 3-SAT, which has exactly three literals per clause, is NP-complete, so a polynomial algorithm is unlikely in general. For Horn clauses, however, the time for checking satisfiability grows only linearly with the number of literals. If the policy can be written in Horn form, that technique is faster still.\n\n**Recommendation:** use resolution on the CNF policy, and switch to the Horn-clause technique if every rule is a Horn clause.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "For the test knowledge base (A ∨ B), (¬A ∨ C), (¬B ∨ C) and the query C, show step by step how resolution proves the query. Explain why this result can be trusted.",
        "answer": "Resolution proves a query by contradiction. The negated query is added to the knowledge base, and the empty clause is derived by repeated resolution.\n\n### Method\nThe query Q is C, and KB follows Q if and only if KB ∧ ¬Q is unsatisfiable. The negation ¬C is added to the three clauses, so the clause set is:\n1. (A ∨ B)\n2. (¬A ∨ C)\n3. (¬B ∨ C)\n4. (¬C)\n\nAll clauses are already in conjunctive normal form, which is the form resolution works on.\n\n### Resolution steps\nThe resolution rule removes a pair of complementary literals and merges the remaining literals into a new clause.\n- Resolve clauses 2 and 4 on C and ¬C. The result is (¬A).\n- Resolve clauses 3 and 4 on C and ¬C. The result is (¬B).\n- Resolve clauses 1 and (¬A) on A and ¬A. The result is (B).\n- Resolve (B) and (¬B) on B and ¬B. The result is the **empty clause**.\n\nDeriving the empty clause is a contradiction, so KB ∧ ¬C is unsatisfiable. Therefore C follows from KB: the lab door opens whenever the badge is valid or an escort is present.\n\n### Why the result can be trusted\n- The resolution calculus for proving unsatisfiability of CNF formulas is **sound**, so every derived assertion follows semantically and no false consequences are produced.\n- It is also **complete**, so if the query follows from the knowledge base a proof will always be found.\n- The check is meaningful only if KB is **consistent**. From an inconsistent KB anything can be deduced, so the derived contradiction would say nothing about the query.\n- No factorization was needed here. Factorization, which erases duplicate copies of a literal in a clause, is required only for cases such as (A ∨ A) ∧ (¬A ∨ ¬A), where the rule alone cannot reach the empty clause.\n\n**Conclusion:** four steps reach the empty clause, and soundness and completeness make that outcome reliable for a consistent knowledge base.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Recording Family Relations in a Village Records Office",
    "description": "The Hillview Records Office wants to store family relations in a small logic-based knowledge base so that clerks can ask questions about spouses and siblings without searching paper registers. The system designer decides to use first-order predicate logic, because the facts talk about individual people and the rules must hold for any person.\n\nThe designer writes the following facts. The first argument of each predicate is the parent, and the second is the child.\n- mother(meera, tara).\n- mother(meera, dev).\n- father(kiran, tara).\n- father(kiran, dev).\n\nShe then adds general rules modelled on a kinship example. In them, x, y and z are variables:\n- ∀x∀y∀z[father(y, x) ∧ mother(z, x) ⇒ spouse(y, z)]\n- ∀x∀y∀z[mother(z, x) ∧ mother(z, y) ⇒ sibling(x, y)]\n\nA junior clerk asks why the rules begin with the symbols ∀x∀y∀z and why names such as kiran are written in lower case without any quantifier. The designer explains that the symbols name the kinds of things in the language: constants for named entities, variables for unnamed objects, predicates for relations, operators for combining statements and quantifiers for saying how many objects a statement covers.\n\nThe clerk then wants the system to answer two questions: who is the spouse of Kiran, and are Tara and Dev siblings. She also wants to add to the rule base the natural-language statement that a person who has not been told a fact cannot learn it, written in the same predicate style as the other rules.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which fact can be derived from the facts and the first rule?",
        "codeBlock": "",
        "language": "",
        "options": [
          "sibling(kiran, meera)",
          "spouse(kiran, meera)",
          "mother(kiran, tara)",
          "spouse(tara, dev)"
        ],
        "answer": "spouse(kiran, meera)",
        "explanation": "Substituting x = tara, y = kiran and z = meera makes father(y, x) and mother(z, x) true, so the rule gives spouse(kiran, meera)."
      },
      {
        "question": "Which fact can be derived from the facts and the second rule?",
        "codeBlock": "",
        "language": "",
        "options": [
          "spouse(tara, dev)",
          "sibling(tara, dev)",
          "father(meera, dev)",
          "sibling(kiran, meera)"
        ],
        "answer": "sibling(tara, dev)",
        "explanation": "Meera is the mother of both Tara and Dev, so mother(z, x) and mother(z, y) hold with z = meera, x = tara and y = dev. The rule then gives sibling(tara, dev)."
      },
      {
        "question": "How should father(kiran, dev) be read, given that the module reads mother(namrata, priti) as “Namrata is mother of Preeti”?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Kiran and Dev are brothers",
          "Kiran is the father of Dev",
          "Dev is the father of Kiran",
          "Kiran is the spouse of Dev"
        ],
        "answer": "Kiran is the father of Dev",
        "explanation": "In the module's kinship example the first argument is the parent and the second is the child, so the same order applies here."
      },
      {
        "question": "Which list correctly classifies the symbols in the spouse rule ∀x∀y∀z[father(y, x) ∧ mother(z, x) ⇒ spouse(y, z)]?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Predicates: father, mother, spouse; variables: x, y, z; operators: ∧, ⇒; quantifier: ∀",
          "Predicates: x, y, z; variables: father, mother, spouse; operators: ∀; quantifier: ∧, ⇒",
          "Predicates: ∧, ⇒; variables: father, mother, spouse; operators: x, y, z; quantifier: ∀",
          "Predicates: father, spouse; variables: mother; operators: ∀; quantifier: x, y, z"
        ],
        "answer": "Predicates: father, mother, spouse; variables: x, y, z; operators: ∧, ⇒; quantifier: ∀",
        "explanation": "The predicate language consists of predicates, variables, operators such as ⇒ and ∧, and quantifiers such as ∀ and ∃."
      }
    ],
    "briefs": [
      {
        "question": "Explain how the Hillview Records Office can represent family relations in first-order predicate logic. Describe the roles of constants, variables, predicates, operators and quantifiers, and show how the spouse and sibling questions are answered.",
        "answer": "First-order predicate logic can describe individual people and general rules together, which is what the records office needs. A predicate formula is built from a small set of symbol kinds, and a knowledge base is a list of facts and rules written with them.\n\n### Components of the language\n- **Predicates** express relations, such as father(y, x), mother(z, x) and spouse(y, z).\n- **Variables** such as x, y, z stand for unnamed objects. By convention, letters at the end of the alphabet (u, v, w) are variables.\n- **Constants** name particular things or entities. By convention, letters at the beginning of the alphabet (a, b, c) are constants, and in the kinship example names such as namrata and priti are written in lower case.\n- **Operators** are ⇒, ∧, ∨ and ¬.\n- **Quantifiers** are ∀ (\"for all\") and ∃ (\"there exists\"). The universal quantifier signifies that an expression is true for all objects.\n\n### Facts and rules\nFacts are written as predicates with constants as arguments: mother(meera, tara), mother(meera, dev), father(kiran, tara), father(kiran, dev). As in the module's kinship example, the first argument is the parent and the second is the child.\n\nGeneral knowledge is written as universally quantified rules:\n1. ∀x∀y∀z[father(y, x) ∧ mother(z, x) ⇒ spouse(y, z)]\n2. ∀x∀y∀z[mother(z, x) ∧ mother(z, y) ⇒ sibling(x, y)]\n\n### Answering the questions\n- **Spouse of Kiran.** Take x = tara, y = kiran, z = meera. Both conditions of rule 1 hold, so spouse(kiran, meera) follows.\n- **Are Tara and Dev siblings?** Take z = meera, x = tara, y = dev. Both conditions of rule 2 hold, so sibling(tara, dev) follows.\n\n### Adding a new statement\nThe statement \"a software cannot learn a fact if it cannot be revealed to it\" is written in the module as ∀x[(program(x) ∧ ¬told(x, fact)) → ¬learn(x, fact)]. The clerk's rule about persons can be written in the same style.\n\n**Conclusion:** constants name the people, predicates state the relations, and quantified rules let the system derive new facts for any person.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Describe how English sentences are translated into predicate logic, using the module's examples. Explain the difference between the universal and existential quantifiers and the order of quantifiers in a sentence such as “Every person has a mother”.",
        "answer": "First-order predicate logic is a formal way of expressing text written in natural language. Translation turns an English sentence into a well-formed formula built from predicates, variables, operators and quantifiers.\n\n### Simple sentences\nFacts about named entities become predicates over constants.\n- \"Ram is man and Sita is women\" becomes man(Ram) ∧ woman(Sita).\n- \"Ram is married to Sita\" becomes married(Ram, Sita).\n\n### The universal quantifier\nThe symbol ∀ means \"for all\" and signifies that an expression is universally true. The adage \"Anything with feathers is a bird\" becomes ∀x[hasfeathers(x) ⇒ isbird(x)]. A rule that covers every object is an implication under ∀.\n\n### The existential quantifier\nThe symbol ∃ means \"there exists\". Some formulations are not always true but are true for some objects. The statement ∃x[bird(x)], when true, denotes the existence of at least one object that makes the expression in brackets true when substituted for x.\n\n### Combining quantifiers\n\"Every person has a mother\" is restructured as: if x is a person, then y is x's mother, and for all x there exists a y. The predicate form is ∀x∃y[person(x) ⇒ hasmother(x, y)]. Here ∀x comes first because the claim covers every person x, and ∃y follows because some y (a mother) exists for each x.\n\nA longer sentence such as \"If x and y are parents of a child z, and x is man, then y is not man\" uses two ∀ quantifiers and operators together: ∀x∀y[[parents(x, z) ∧ parents(y, z) ∧ man(x)] ⇒ ¬man(y)].\n\n### Steps to follow\n1. Identify the entities and relations and choose predicates.\n2. Decide which names are constants and which objects are variables.\n3. Choose ∀ for statements about all objects and ∃ for statements about some object.\n4. Link the parts with the operators ⇒, ∧, ∨ and ¬.\n\n**Conclusion:** the quantifier chosen and its position decide the meaning, so each translated formula must be read back against the English sentence.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
