import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Choosing a Knowledge Representation Approach for a Rural Clinic Triage Assistant",
    "description": "Greenfield Clinics runs five small rural clinics. The management wants a knowledge-based triage assistant that helps nurses decide whether a patient can be treated locally or must be referred to the district hospital. The knowledge will be written by two senior doctors who are not programmers. A typical piece of knowledge is: if a patient has a fever above 39 degrees and a rash, then refer the patient to the hospital.\n\nThe assistant must read each patient's history from the existing patient-records database and must also look up drug information from a web service run by the health department. The clinics' computers run Windows, while the head office server runs Linux, and the same knowledge base must work on both. New rules for seasonal diseases are expected every few months, and the doctors would like to add them without rebuilding the system. Nurses will mostly use a graphical screen to enter observations and to view and check the rules the system applies.\n\nThe management has also stated that the nurses must be able to see why a patient was referred, not only the decision, and that answers must come within a reasonable time even when hundreds of rules are loaded. The project team is comparing knowledge representation approaches and a list of requirements for the knowledge representation system before choosing one.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "The triage assistant must read patient histories from an existing records database and look up drugs on a web service. Which requirement does this describe?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Naturalness",
          "Meta-Reasoning",
          "Foreign System Interface",
          "Explanation of Inference"
        ],
        "answer": "Foreign System Interface",
        "explanation": "A **foreign system interface** lets the knowledge representation system connect to other systems, especially databases and the Internet."
      },
      {
        "question": "The same knowledge base must run on Windows clinic computers and on a Linux head-office server. Which requirement is being applied?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Cost",
          "Scalability",
          "Portability",
          "Robustness"
        ],
        "answer": "Portability",
        "explanation": "**Portability** means the system should be simple to move between different platforms."
      },
      {
        "question": "The doctors want to add rules for seasonal diseases every few months without rebuilding the assistant. Which requirement supports this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Semantic Clarity",
          "Documentation",
          "Extensibility",
          "Efficiency"
        ],
        "answer": "Extensibility",
        "explanation": "**Extensibility** requires that adding new features or functionality be simple."
      },
      {
        "question": "Nurses with no programming background will enter observations and view the rules applied. Which requirement does a graphical screen for them address?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Inference",
          "Graphics",
          "Expressiveness",
          "Foreign System Interface"
        ],
        "answer": "Graphics",
        "explanation": "The **Graphics** requirement asks for a user-friendly graphical editor to enter, view and apply knowledge."
      }
    ],
    "briefs": [
      {
        "question": "Which approach to knowledge representation would you recommend for the triage rules at Greenfield Clinics? Compare the four approaches and justify your choice.",
        "answer": "A good choice for the triage rules is the procedural knowledge approach, possibly combined with the inferential approach for facts that need logical reasoning. The module describes four approaches, and the comparison below shows how they fit this case.\n\n### Fit of each approach\n| Approach | How it stores knowledge | Fit for triage |\n|---|---|---|\n| Simple relational | Facts in columns, as in database systems | Suits patient records, but there are few opportunities for inference |\n| Inheritable | Hierarchy of classes, values acquired from other class members | Useful for grouping diseases, but does not state triage actions |\n| Inferential | Formal logic, so more facts can be derived with accuracy assurance | Useful for deriving more facts with accuracy assurance, but it is not stated as a rule form |\n| Procedural | Short programs and If-Then rules saying how to act | Matches rules such as \"if fever and rash, then refer\" |\n\n### Why procedural fits\n1. The doctors' knowledge is already in If-Then form, and the procedural approach uses the If-Then rule as its key rule.\n2. The approach easily represents heuristics and domain-specific knowledge, which is what experienced doctors hold.\n3. The approach uses short programs and codes that specify how to carry out particular actions, which fits rules that say what to do.\n\n### Limits to plan for\nThe procedural technique does not necessarily represent all scenarios. Facts about patients should stay in the relational patient database, and any logical derivations that rules cannot express can use the inferential approach.\n\n### Why not the others alone\nThe relational approach would only store the facts, and the inheritable approach would only organise them. Neither says how to act on them, and the inferential approach asks the doctors to write formal logic.\n\n### Recommendation\nUse If-Then rules as the main representation, read patient facts from the relational records, and add inferential logic only where new facts must be derived. This keeps the doctors' knowledge direct while covering the weaknesses of a single approach.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "List and justify the requirements of a knowledge representation system that matter most for Greenfield Clinics, and say which ones you would treat as lower priority.",
        "answer": "The module lists many requirements for a knowledge representation system. For Greenfield Clinics the following matter most, because they come directly from the scenario.\n\n### Requirements from the scenario\n1. **Foreign System Interface.** The system must connect to other systems, especially databases and the Internet. This covers the patient-records database and the drug web service.\n2. **Portability.** It ought to be simple to move between different platforms, so one knowledge base works on Windows clinics and the Linux server.\n3. **Extensibility.** Adding new features or functionality ought to be simple, so seasonal rules can be added without rebuilding.\n4. **Graphics.** A user-friendly graphical editor should be provided to enter, view and apply knowledge, which suits nurses.\n5. **Explanation of Inference.** The system should explain how and why an answer was reached, so nurses can see why a patient was referred.\n6. **Efficiency and Scalability.** Questions must be answered in a reasonable amount of time, and the system must be memory- and time-efficient, including with a big knowledge base loaded.\n7. **Naturalness and Support for Knowledge Entry.** The doctors are not programmers, so the language should be natural and syntactically friendly. The knowledge base should also react when contradictions or strange assertions are entered, for example by limiting entries with templates.\n\n### Why the order matters\nIf the interface to the records database or the drug service is missing, the assistant cannot use the data it needs. If it cannot be moved between platforms, it fails at either the clinics or the head office. The remaining requirements improve use but depend on these.\n\n### Requirements of lower priority\nCost, Documentation and Robustness also appear in the module's list, but nothing in the scenario depends on them. The scenario does not mention meta-reasoning or compositional modelling, so these are lower priority here.\n\n### Conclusion\nThe first priority is to connect to existing data, run on both platforms and be explainable, because the case depends on those requirements. Naturalness and knowledge-entry support come next, since the doctors will write the knowledge themselves.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Scripting a Pharmacy Counter Visit for a Hospital Assistant",
    "description": "Greenfield Polyclinic, a fictional hospital, is building a virtual assistant that guides first-time patients through a visit to its pharmacy counter and answers questions such as 'what happens next?'. The software team decides to store the visit as a script. A patient arrives holding a prescription written by the clinic doctor and carrying enough money to pay. The patient walks to the counter, hands the prescription to the pharmacist, who reads it and decides which medicines to give. The pharmacist then hands over the medicines, the patient pays and leaves. The team breaks the visit into scenes: reaching the counter, handing over the prescription, collecting the medicines and paying.\n\nThe team writes each step in Conceptual Dependency form, for example 'P ATRANS prescription to M', where P is the patient and M is the pharmacist, who is called the medicine seller. An analyst argues that a plain semantic network would be enough for the assistant. A senior engineer prefers CD, because it fixes the primitives and dependency types that may be used. Later, a manager asks whether the same script structure could also hold the hospital's billing rules, and a tester wonders whether the assistant can say what the pharmacist will do next once it sees the prescription handed over. The team must decide the entry condition and result, justify the CD choice, and explain what the script can and cannot do.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which statement is the best entry condition for the pharmacy counter script?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The pharmacist has finished handing over the medicines",
          "The patient now has less money than at the start",
          "The patient has a prescription and money to pay",
          "The patient has paid and left the pharmacy counter"
        ],
        "answer": "The patient has a prescription and money to pay",
        "explanation": "An **entry condition** must be true before the script's events occur, so it describes the patient arriving ready to buy. The other options describe the end of the visit."
      },
      {
        "question": "In the CD style used by the team, which line correctly shows the patient paying the pharmacist?",
        "codeBlock": "",
        "language": "",
        "options": [
          "P MBUILD money to M",
          "P ATTEND money to M",
          "P ATRANS money to M",
          "P INGEST money from M"
        ],
        "answer": "P ATRANS money to M",
        "explanation": "In the example scripts, money is handed over with **ATRANS**, as in 'C ATRANS money to TS'. ATRANS is the primitive act used for giving."
      },
      {
        "question": "The tester asks what the assistant can do after it sees the patient hand over the prescription. What does an activated script allow?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It can store the whole visit as one single slot that has no default value at all",
          "It can only repeat the events already seen, without predicting any others",
          "It can predict next events, such as the pharmacist reading the prescription",
          "It can change the entry condition so that the visit never actually ends"
        ],
        "answer": "It can predict next events, such as the pharmacist reading the prescription",
        "explanation": "A script can **foretell** future events not yet explicitly observed, because the events form a causal chain that the script already contains."
      },
      {
        "question": "The manager wants to reuse the same script structure to hold all of the hospital's billing rules. What is the best response?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Scripts fit the knowledge they were designed for, not all knowledge types",
          "Scripts can hold any knowledge, provided each slot has no default",
          "Scripts are more universal than frames, so they can hold every kind of knowledge",
          "Scripts are only primitive acts, so they cannot hold any rules"
        ],
        "answer": "Scripts fit the knowledge they were designed for, not all knowledge types",
        "explanation": "Scripts are **less universal than frames**. They illustrate well the particular knowledge they were intended for, such as routine event sequences."
      },
      {
        "question": "Which argument best supports the senior engineer's choice of CD over a plain semantic network?",
        "codeBlock": "",
        "language": "",
        "options": [
          "CD lists the kinds of nodes and arcs, while a semantic net leaves labels to the user",
          "CD can only be built by translating a semantic network into predicate logic",
          "CD avoids using any primitives or dependency types",
          "CD specifies only the form of the network, while a semantic network lists the primitive acts"
        ],
        "answer": "CD lists the kinds of nodes and arcs, while a semantic net leaves labels to the user",
        "explanation": "CD is a **content theory** with fixed primitives and dependencies, so two sentences of the same meaning get the same form. A semantic network fixes only structure."
      }
    ],
    "briefs": [
      {
        "question": "Describe how the team should write the pharmacy counter visit as a script. Include the entry condition, scenes, CD-style lines and result.",
        "answer": "A **script** is a formal description of a predetermined course of action in a certain situation. It is frame-like and portrays routine occurrences such as eating out or seeing a doctor. It is made up of slots, and each slot may hold information about the kinds of values it can take and a default value used when no other information is present. The events form a causal chain, which suits the pharmacy visit.\n\n### Entry condition\nThe entry condition must be true before the script's events occur. For the pharmacy counter it would be that the patient has a prescription and money to pay. This parallels the restaurant script, where the customer has money and is hungry.\n\n### Scenes\nThe script is divided into scenes, as the movie and doctor scripts are. For the pharmacy the scenes could be: reaching the counter, handing over the prescription, collecting the medicines, and paying. Each scene is a short sequence of CD lines.\n\n### CD-style lines\nEach line names the actor, a primitive act and its object. Following the doctor script's medicine-shop scene, the lines could be:\n\n- P PTRANS P towards medicine counter\n- P ATRANS prescription to M\n- M ATTEND eyes into the prescription\n- M MBUILD which medicine to give\n- M ATRANS medicines to P\n- P ATRANS money to M\n- P PTRANS P from the pharmacy\n\nHere P is the patient and M the medicine seller. ATRANS is the primitive used for giving, so both the prescription and the money transfers use it.\n\n### Result\nThe result must be true after the script's events have occurred. In the doctor script the patient has less money and has the prescription and medicine. For the pharmacy the result would be that the patient has the medicines and less money.\n\n### Benefit\nOnce the script is activated, the assistant can foretell events not yet observed, such as the pharmacist reading the prescription after it is handed over, and can combine observations into one interpretation.\n\nThe script therefore gives the assistant an ordered, predictable picture of the visit.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Compare conceptual dependency with semantic networks and explain which suits the assistant's sentences, giving reasons.",
        "answer": "Conceptual dependency (CD) and semantic networks are often grouped in one family, but they differ in focus. CD is a **content theory**, whereas semantic networks are a **structural theory**.\n\n### Semantic networks\nA semantic network focuses on how knowledge should be arranged, with nodes and arcs linking them. It also gives a general understanding of how to interpret the structure and of inheritance. It does not specify what will be represented: the labels for nodes and arcs, and which arcs to use where, are left to the user's discretion. All a semantic network can predict is the structural form of the representation.\n\n### Conceptual dependency\nCD attempts to list the different kinds of nodes and arcs that may be used to build representations, so it specifies the contents of representations rather than their structure. Its fundamental components are the primitives and the kinds of dependencies that connect them. The primitives include ACTs (actions), PPs (objects), AAs (modifiers of actions), PAs (modifiers of PPs) and TS (time of action). It is based on representing any natural language assertion using a small set of simple concepts and formation principles, and it gives a canonical form of sentence meaning.\n\n### Comparison\n| Point | Semantic network | CD |\n|---|---|---|\n| Type of theory | Structural | Content |\n| Node and arc labels | Chosen by the user | Fixed primitives and dependency types |\n| Predicts | Form of the representation | Contents of the representation |\n\n### Predicate logic\nCD primitives such as ACTs, dependencies and states could define a list of predicates for predicate calculus statements. In contrast, converting a semantic net into first-order predicate logic would make it useless, because it would not improve FOPL.\n\n### Recommendation\nThe assistant must handle lines like 'P ATRANS prescription to M' and 'M ATRANS medicines to P', which use one primitive for giving in all cases. CD therefore suits it better, because the team does not have to invent labels for each sentence. The senior engineer's choice is justified.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
