import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A hospital AI can store patient records and drug data, but its designers find that some kinds of knowledge it needs cannot be expressed in its representation scheme at all. Which required quality is missing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Adequacy of Representation",
      "Adequacy of Inference",
      "Efficient Acquisition",
      "Inference Efficiency"
    ],
    "answer": "Adequacy of Representation",
    "explanation": "**Adequacy of Representation** means the scheme can represent all types of knowledge the AI system requires."
  },
  {
    "question": "A knowledge base holds many correct facts, yet the system cannot derive new conclusions from them by altering the representation. Which quality does it lack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inference Efficiency",
      "Adequacy of Inference",
      "Efficient Acquisition",
      "Adequacy of Representation"
    ],
    "answer": "Adequacy of Inference",
    "explanation": "**Adequacy of Inference** is the ability to infer everything needed from the given knowledge structures by altering the representation. Missing facts would be a representation problem instead."
  },
  {
    "question": "Each time a new rule arrives, engineers must rebuild the whole knowledge structure by hand, and the system cannot update itself. Which quality of a knowledge representation system is not met?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Adequacy of Representation",
      "Adequacy of Inference",
      "Efficient Acquisition",
      "Inference Efficiency"
    ],
    "answer": "Efficient Acquisition",
    "explanation": "**Efficient Acquisition** requires that new information can be acquired efficiently and automatically, with knowledge updated routinely."
  },
  {
    "question": "An expert system is given a patient's symptoms and applies IF-THEN rules step by step until it reaches a diagnosis. Another system starts from a suspected diagnosis and works out how to reach it. Which pairing is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The first uses forward chaining, the second uses backward chaining",
      "Both use forward chaining",
      "Both use backward chaining",
      "The first uses backward chaining, the second uses forward chaining"
    ],
    "answer": "The first uses forward chaining, the second uses backward chaining",
    "explanation": "**Forward chaining** starts from a set of criteria and moves toward a conclusion. **Backward chaining** is used when the conclusion is known but the way to reach it is not."
  },
  {
    "question": "A designer stores information about a student as a set of attributes such as name, age and course, each with a value, and groups similar students together. Which representation technique does this match?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Frames, using slots and fillers",
      "Propositional logic, using Boolean values",
      "Semantic networks, using nodes and arcs",
      "Production rules, using a recognise-act cycle"
    ],
    "answer": "Frames, using slots and fillers",
    "explanation": "A **frame** is a group of associated qualities and values, built from slots (attributes) and fillers (their values), much like data in a DBMS."
  },
  {
    "question": "Why can logical representation be hard to use for describing everyday knowledge?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot be understood by machines at all",
      "It stores knowledge only as graphical diagrams",
      "It lacks a natural flow and is rigid because it is highly logical",
      "It has no defined syntax or rules of meaning"
    ],
    "answer": "It lacks a natural flow and is rigid because it is highly logical",
    "explanation": "Logical representation has a clear syntax, which machines handle well, but it lacks a natural flow and is sometimes less effective owing to its rigorous nature."
  },
  {
    "question": "In a semantic network, what represents the objects and what represents the connections between them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Slots represent objects and fillers represent connections",
      "Predicates represent objects and quantifiers represent connections",
      "Nodes represent objects and arcs or edges represent connections",
      "Rules represent objects and actions represent connections"
    ],
    "answer": "Nodes represent objects and arcs or edges represent connections",
    "explanation": "A **semantic network** is a graph: nodes for the items and arcs or edges for the links between them."
  },
  {
    "question": "Compared with logical representation, which is a drawback of semantic networks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are hard to grasp because they have no natural flow",
      "They can only work with True/False values",
      "They cannot show connections between objects",
      "They are computationally expensive and lack quantifiers"
    ],
    "answer": "They are computationally expensive and lack quantifiers",
    "explanation": "Semantic networks are natural and easy to grasp, but they are **computationally expensive** and lack the quantifiers of logical representation."
  },
  {
    "question": "A production-rule system solves a problem, but when the same problem comes up later it starts from scratch and gains nothing from the earlier run. Which drawback of production rules is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Previous results are not stored, so no experience is gained",
      "Rules can only be written in propositional logic",
      "Rules cannot be updated or discarded once written",
      "Rules cannot be expressed in natural language"
    ],
    "answer": "Previous results are not stored, so no experience is gained",
    "explanation": "A listed drawback of **production rules** is the lack of experience gained from not storing previous results."
  },
  {
    "question": "A system stores 'Ravi owns a car' in one record and 'A car belongs to Ravi' in another, treating them as different facts. Which weakness of natural-language representation does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lack of syntax, since natural language has no structure at all",
      "Limited expressiveness, since natural language cannot convey thoughts",
      "Ambiguity, since one word can have several meanings depending on context",
      "Lack of uniformity, since statements with the same meaning can take different forms"
    ],
    "answer": "Lack of uniformity, since statements with the same meaning can take different forms",
    "explanation": "Because the same meaning can be portrayed in several structures, natural language lacks **uniformity** of representation."
  },
  {
    "question": "A system keeps information about the other knowledge it holds, for example which of its knowledge areas are complete. Which kind of knowledge is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Declarative knowledge",
      "Meta-knowledge",
      "Structural knowledge",
      "Heuristic knowledge"
    ],
    "answer": "Meta-knowledge",
    "explanation": "**Meta-knowledge** is information about other sorts of knowledge, or awareness of what we are aware of."
  },
  {
    "question": "Why is knowledge representation said to be more than storing data in a database?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It makes data entry faster than a database",
      "It lets a computer learn from experience and act intelligently",
      "It removes the need for any stored facts",
      "It converts all data into natural language text"
    ],
    "answer": "It lets a computer learn from experience and act intelligently",
    "explanation": "Representation allows a computer to learn from knowledge and experiences and act intelligently like a person, which goes beyond merely storing data."
  },
  {
    "question": "An experienced technician follows a skill learned by practice: she knows how to tune an engine but cannot easily put it into words. Which kind of knowledge is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Procedural knowledge",
      "Declarative knowledge",
      "Structural knowledge",
      "Meta-knowledge"
    ],
    "answer": "Procedural knowledge",
    "explanation": "**Procedural knowledge** answers 'how' questions and is implicit, acquired by experience, giving a precise understanding of how to perform something."
  },
  {
    "question": "A senior engineer advises: 'When the server slows down, check the disk first. This usually works, but not always.' Which kind of knowledge is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Declarative knowledge",
      "Heuristic knowledge",
      "Structural knowledge",
      "Procedural knowledge"
    ],
    "answer": "Heuristic knowledge",
    "explanation": "**Heuristic knowledge** is made of rules of thumb from prior experience that are likely to succeed but not with absolute certainty."
  },
  {
    "question": "Which kind of knowledge explains how concepts relate, such as the sort, component and grouping of something?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Structural knowledge",
      "Procedural knowledge",
      "Heuristic knowledge",
      "Declarative knowledge"
    ],
    "answer": "Structural knowledge",
    "explanation": "**Structural knowledge** is basic knowledge for solving problems and describes the connections between concepts such as sort, component and grouping."
  },
  {
    "question": "What is the main advantage of structural models in the structural modelling (SM) technique?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They store only surface facts about a system in one flat table",
      "They represent only knowledge about ideal settings and never causes",
      "They represent both superficial expert experience and deep causal knowledge",
      "They remove the need for any domain model of the system"
    ],
    "answer": "They represent both superficial expert experience and deep causal knowledge",
    "explanation": "Structural models can capture **superficial** (expert experience) and **deep** (causal) information together, which is their key advantage."
  },
  {
    "question": "A warehouse AI collects temperature readings, camera video and audio from its surroundings. Which element of the AI knowledge cycle does this activity belong to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Perception",
      "Planning",
      "Learning",
      "Execution"
    ],
    "answer": "Perception",
    "explanation": "The **perception** component gathers information or data from the surroundings through sensors such as audio, video and temperature."
  },
  {
    "question": "In the AI knowledge cycle, which component draws knowledge from the data collected by the Perception Component?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Learning Component",
      "Execution Component",
      "Planning Component",
      "Reasoning Component"
    ],
    "answer": "Learning Component",
    "explanation": "The **Learning Component** comes after perception and draws knowledge from the data the perception component has collected."
  },
  {
    "question": "A delivery AI is given its starting position, the preconditions and effects of its moves, and a goal location. What does the Planning component do with this information?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Carries out the finished sequence of actions in the real world",
      "Formulates a series of actions that reaches a state where the goal is realised",
      "Gathers raw data about the surroundings through its sensors",
      "Trains learning models on data passed from the perception block"
    ],
    "answer": "Formulates a series of actions that reaches a state where the goal is realised",
    "explanation": "**Planning** takes an initial state, preconditions and effects, and builds a series of activities that reach the goal state. Carrying them out is the later execution step."
  },
  {
    "question": "How does knowledge representation and reasoning approach the task of building intelligence?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By programming every single action directly instead of reasoning",
      "By collecting sensor data only, without any stored knowledge",
      "Top-down, by focusing on what an agent needs to know to behave intelligently",
      "Bottom-up, by trying to build brains from simple units first"
    ],
    "answer": "Top-down, by focusing on what an agent needs to know to behave intelligently",
    "explanation": "Knowledge representation works **top-down**, asking what an agent must know to act intelligently, rather than trying to build brains from the bottom up."
  },
  {
    "question": "A knowledge base stores Vehicle as a general class with Car and Truck below it. Car gets its \"has wheels\" value from Vehicle without storing it again. Which approach is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inheritable knowledge",
      "Simple relational knowledge",
      "Procedural knowledge",
      "Inferential knowledge"
    ],
    "answer": "Inheritable knowledge",
    "explanation": "**Inheritable knowledge** keeps information in a hierarchy of classes, and elements acquire values from other class members through inheritance."
  },
  {
    "question": "A system holds the statements \"Marcus is a man\" and \"All men are mortal\" as formal logic: man(Marcus) and a rule for all x, man(x) implies mortal(x). Which approach to knowledge representation is used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inferential knowledge",
      "Inheritable knowledge",
      "Simple relational knowledge",
      "Procedural knowledge"
    ],
    "answer": "Inferential knowledge",
    "explanation": "**Inferential knowledge** represents knowledge with formal logic, so new facts such as mortal(Marcus) can be derived."
  },
  {
    "question": "A knowledge engineer finds that many facts about the domain cannot be stated in the knowledge base language at all. Which requirement of a knowledge representation system is not met?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Documentation",
      "Extensibility",
      "Portability",
      "Expressiveness"
    ],
    "answer": "Expressiveness",
    "explanation": "**Expressiveness** means the engineer should be able to say most of what they want to say using the KB language."
  },
  {
    "question": "A doctor using a knowledge-based diagnosis system wants to see why it reached a particular conclusion, not just the conclusion itself. Which requirement covers this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Support for Knowledge Entry",
      "Foreign System Interface",
      "Extensibility",
      "Explanation of Inference"
    ],
    "answer": "Explanation of Inference",
    "explanation": "A system with **Explanation of Inference** can explain how or why an answer was reached instead of only inferring replies to queries."
  },
  {
    "question": "A knowledge base restricts what an engineer can type by offering fixed templates. Which purpose of the Support for Knowledge Entry requirement does this serve?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Helping the engineer debug an inconsistent rule once found",
      "Preventing inconsistencies from being entered in the first place",
      "Reporting contradictions after they have been added to the base",
      "Warning about assertions that appear to be strange ones"
    ],
    "answer": "Preventing inconsistencies from being entered in the first place",
    "explanation": "Limiting entries, for example with **templates**, stops the engineer from inputting inconsistencies at all. The other options react to errors after they are entered."
  },
  {
    "question": "A system must keep two alternative, possibly conflicting representations of the same machine without them interfering. Which requirement supports this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Contexts and Knowledge Encapsulation",
      "Support for Knowledge Entry",
      "Explanation of Inference",
      "Foreign System Interface"
    ],
    "answer": "Contexts and Knowledge Encapsulation",
    "explanation": "**Multiple modelling** needs a way to encapsulate and isolate representations so that conflicting ones can coexist."
  },
  {
    "question": "Which type of associative network associates each vector with itself and so can clean up noisy input vectors?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Heteroassociative network with scalar outputs",
      "Content addressable memory chip",
      "Pattern recognition network",
      "Autoassociative network"
    ],
    "answer": "Autoassociative network",
    "explanation": "In an **autoassociative** network each vector maps to itself (yi = xi), so a noisy version is mapped back to the clean vector."
  },
  {
    "question": "A network receives an input vector and its only output is the \"name\" of the pattern, as a single scalar. Which type of associative network is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Recurrent network without weights",
      "Pattern recognition network",
      "Autoassociative network",
      "Cluster centroid network"
    ],
    "answer": "Pattern recognition network",
    "explanation": "A **pattern recognition network** is a special hetero associative network whose aim is to determine the input pattern’s name."
  },
  {
    "question": "What advantage do associative memories have over choosing the firing unit from cluster centroids?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They always converge to a stable state after starting",
      "They avoid the use of weights altogether in learning",
      "Each unit responds only to information passing through its own weights",
      "They need information from all of the other units to decide"
    ],
    "answer": "Each unit responds only to information passing through its own weights",
    "explanation": "Associative memories use only **local** information, which matters for biological analogy and for VLSI. Convergence is not guaranteed for every network."
  },
  {
    "question": "Why must a nonlinearity be introduced into the units of an associative network instead of keeping them linear?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To remove the need for any stored vectors in the network",
      "To make the network output the same vector for every input",
      "To reduce all the weights of the network to exactly zero",
      "To create many attractors, each with a bounded region of effect"
    ],
    "answer": "To create many attractors, each with a bounded region of effect",
    "explanation": "A linear eigenvector automaton has one vector that dominates the whole input space, so a **nonlinearity** is added to get many separate attractors."
  },
  {
    "question": "Which set names the three most crucial characteristics of frames?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Slots, facets and demons",
      "Perception, learning and planning",
      "Class hierarchy, inheritance and a specified representation form",
      "Adequacy of representation, adequacy of inference and efficient acquisition"
    ],
    "answer": "Class hierarchy, inheritance and a specified representation form",
    "explanation": "Frames are characterised by a **class hierarchy**, **inheritance** and a specified representation form. Slots and facets are parts of a frame, not the three named characteristics."
  },
  {
    "question": "In a frame hierarchy, the frame Sparrow is a subframe of the frame Bird, and the slot 'covering' is defined only in Bird. What does inheritance do here?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Passes the slot up from Sparrow to Bird",
      "Blocks the slot in Sparrow until it is redefined there",
      "Passes the slot down from Bird to Sparrow",
      "Copies the slot into every frame in the knowledge base"
    ],
    "answer": "Passes the slot down from Bird to Sparrow",
    "explanation": "Inheritance enables knowledge sharing between frames: properties are sent **down the hierarchy from superframes to subframes**, so Sparrow receives what Bird defines."
  },
  {
    "question": "Which relations are used to build the class or type hierarchies through which frames inherit properties?",
    "codeBlock": "",
    "language": "",
    "options": [
      "ATRANS or PTRANS",
      "IS-A or A-KIND-OF",
      "IF-NEEDED or IF-ADDED",
      "Object-Attribute-Value"
    ],
    "answer": "IS-A or A-KIND-OF",
    "explanation": "Inheritance hierarchies are built with the generalization-specialization relations **IS-A** or **A-KIND-OF**. IF-NEEDED and IF-ADDED are procedures attached to slots."
  },
  {
    "question": "A frame for an employee has an 'age' slot whose value should be worked out only at the moment some program asks for it. Which kind of slot procedure fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IF-NEEDED, since it is called only when the slot is required",
      "A facet restriction, since it forbids the slot from holding any value",
      "IF-ADDED, since it is called whenever linked information is updated",
      "A default value, since it is stored before any request is made"
    ],
    "answer": "IF-NEEDED, since it is called only when the slot is required",
    "explanation": "An **IF-NEEDED** procedure gives deferred evaluation: it runs only when the slot's information is required. IF-ADDED instead updates linked information when a value is added."
  },
  {
    "question": "Why is it useful that a frame slot's value is allowed to be unknown?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It eases handling of situations where information is unavailable",
      "It removes the need for any default value in every other slot of the frame",
      "It lets the slot be inherited by every frame in the whole system at once",
      "It turns the slot into a procedure that runs whenever a value is added"
    ],
    "answer": "It eases handling of situations where information is unavailable",
    "explanation": "A slot's value may be **unknown**, so a frame can still be built when some information is missing."
  },
  {
    "question": "In a frame, the slot IS-A holds the value 'person'. What kind of slot value is 'person'?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An unknown value",
      "A descriptive variable",
      "Another frame name",
      "A rule or procedure"
    ],
    "answer": "Another frame name",
    "explanation": "In frame-based approaches the slot value is most usually **another frame name**; 'person' for IS-A is the example given. A descriptive variable would be something like red for colour."
  },
  {
    "question": "In conceptual dependency, how is a concept judged to be dependent on another concept?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It explains the governor further and cannot make sense without the governor",
      "It always appears earlier in the sentence than the governor of that concept",
      "It is always a longer phrase than the concept that governs it in the sentence",
      "It is always a verb that names the main action of the whole sentence"
    ],
    "answer": "It explains the governor further and cannot make sense without the governor",
    "explanation": "The simple criterion is that the dependent concept further explains the **governor** and cannot make sense without it, as 'red' depends on 'book'."
  },
  {
    "question": "In the CD sentence 'Ram is tall', which primitive does 'tall' correspond to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An ACT, an action that is performed by the actor Ram",
      "A PP, an object that is a picture producer in the sentence",
      "An AA, a modifier of an action that tells how it is done",
      "A PA, a modifier of a PP that identifies a trait"
    ],
    "answer": "A PA, a modifier of a PP that identifies a trait",
    "explanation": "In 'Ram is tall' the PP is Ram and the **PA** (Picture Aider) 'tall' identifies a trait of that PP. An AA would modify an action."
  },
  {
    "question": "In the CD analysis of 'Rahul gave a book to Sourav', which role does Sourav have?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The recipient, marked R, who benefits from the action",
      "The instrument, marked I, which is used to perform the action itself",
      "The object, marked O, that is transferred during the action itself",
      "The tense, marked P, which shows when the action happened to occur"
    ],
    "answer": "The recipient, marked R, who benefits from the action",
    "explanation": "In the giving rule one PP is the donor and a different PP is the beneficiary, marked **R (Recipient)**. The book is the object O."
  },
  {
    "question": "In the movie script, which statement belongs to the Result part rather than the entry condition?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The customer is interested in watching a movie",
      "The customer has money",
      "The customer has less money",
      "The customer is at the cinema hall track"
    ],
    "answer": "The customer has less money",
    "explanation": "The **Result** must be true after the script's events, and the movie script ends with a customer who is happy and has less money. Having money and interest are entry conditions."
  },
  {
    "question": "A knowledge base records that a school's fire drill took place last Monday. Which kind of knowledge to represent does this record belong to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Meta-knowledge, awareness of what we are aware of",
      "Performance, knowing how to carry out an activity",
      "Objects, all the information about things in our planet",
      "Events, the things that take place in our world"
    ],
    "answer": "Events, the things that take place in our world",
    "explanation": "A drill that took place is an **event**: something that happened in the world. An object would describe a thing, such as a trumpet being a brass instrument."
  },
  {
    "question": "Which kind of knowledge describes activity that requires understanding of how to perform things?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Objects",
      "Performance",
      "Events",
      "Meta-knowledge"
    ],
    "answer": "Performance",
    "explanation": "**Performance** knowledge describes activity that needs an understanding of how to perform things. Events are things that happen in the world."
  }
];
