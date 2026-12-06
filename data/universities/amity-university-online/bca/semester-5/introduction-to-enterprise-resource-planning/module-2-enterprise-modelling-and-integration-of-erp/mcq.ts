import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which form of enterprise integration finds, retrieves and compiles information from several sources into a uniform and organised picture?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Application integration",
      "Process integration",
      "Device integration",
      "Data integration"
    ],
    "answer": "Data integration",
    "explanation": "**Data integration** brings data from several sources together into one uniform, organised view. Application integration, by contrast, shares processes and data in real time between software programmes."
  },
  {
    "question": "A company wants to optimise and orchestrate an order-approval workflow that runs across its CRM, billing and warehouse applications. Which form of enterprise integration addresses this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data integration",
      "Process integration",
      "Point-to-point integration",
      "Device integration"
    ],
    "answer": "Process integration",
    "explanation": "**Process integration** optimises and orchestrates workflows that span several applications and systems. Data integration only compiles data from several sources into one picture."
  },
  {
    "question": "What is the goal of ERP system integration with platforms such as eCommerce apps or EDI?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To let each connected system keep its own independent inventory count",
      "To replace the ERP back end with a separate eCommerce database for all sales",
      "To create a single source of truth through consistent information sharing",
      "To move all order processing from the ERP to the EDI platform"
    ],
    "answer": "To create a single source of truth through consistent information sharing",
    "explanation": "ERP integration synchronises the ERP with other systems so that information is shared automatically and consistently, creating a **single source of truth**."
  },
  {
    "question": "A company tracks inventory in its ERP and has started selling online through a new eCommerce platform that is not connected to the ERP. What must happen every time an item is sold online?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Staff must manually update the inventory count in both systems",
      "The ERP automatically reduces the inventory count in real time",
      "The eCommerce platform forwards the order to the ERP through EDI",
      "Only the eCommerce application needs its inventory count updated"
    ],
    "answer": "Staff must manually update the inventory count in both systems",
    "explanation": "Without an eCommerce connection, the same data has to be entered **manually in both** the eCommerce application and the ERP; integration removes this repeated data entry."
  },
  {
    "question": "What does an \"outside-in\" approach to enterprise integration mean?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Integrating internal departmental systems first and connecting external customers and partners only later",
      "Outsourcing all integration work to an external systems integrator under contract",
      "Moving every internal application to an external cloud provider before integration",
      "Prioritising external customer and partner links and feeding them into internal systems"
    ],
    "answer": "Prioritising external customer and partner links and feeding them into internal systems",
    "explanation": "In the **outside-in** model, businesses build an ecosystem integration model that gives high importance to external customer and trade partner links and incorporates those data flows into internal systems."
  },
  {
    "question": "A technical writer explains a concept in the middle of a numbered list of steps. Which Information Mapping principle does this break?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Visuals should be placed near the pertinent text",
      "Each topic, image and table must have a clear label",
      "Vocabulary should stay constant throughout the document",
      "Different types of information should not be combined"
    ],
    "answer": "Different types of information should not be combined",
    "explanation": "Information Mapping holds that **various types of information should not be combined**: a concept should not be put inside a procedure, but clarified before the reader follows the steps."
  },
  {
    "question": "Information Mapping has three components: analysis, organisation and presentation. Under which component do bulleted lists, tables and graphics fall?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Presentation",
      "Organisation",
      "Analysis",
      "Chunking"
    ],
    "answer": "Presentation",
    "explanation": "**Presentation** is the way information is shown, for example through bulleted and numbered lists, tables and graphics. Organisation deals with grouping information into manageable, labelled bits."
  },
  {
    "question": "A reviewer finds that the screenshots in a user manual appear on pages far away from the steps they illustrate. Which Information Mapping guideline should be applied to fix this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Detail that is easy to get",
      "Chunking",
      "Integrated graphics",
      "Labeling"
    ],
    "answer": "Integrated graphics",
    "explanation": "The **integrated graphics** guideline says visuals should be as near to the pertinent text as feasible. Labeling concerns clear titles, not placement."
  },
  {
    "question": "When is an ERP system considered ideal?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When each software module keeps its own separate departmental database",
      "When it handles only back-office finance and human resource functions",
      "When a single database houses all the data for its software modules",
      "When it is linked to other systems only through point-to-point connections"
    ],
    "answer": "When a single database houses all the data for its software modules",
    "explanation": "An ERP is considered perfect when **one shared database** holds the data for all modules such as manufacturing, financials, HR, supply chain and projects."
  },
  {
    "question": "A firm installs an ERP package but keeps taking orders, shipping and billing exactly as before. What outcome is most likely?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lower costs from the software licence alone",
      "Immediate gains in order fulfilment speed and accuracy",
      "Little or no benefit, and possibly slower work",
      "Automatic redesign of its business processes"
    ],
    "answer": "Little or no benefit, and possibly slower work",
    "explanation": "The value of ERP comes from **changing how people work**, not from the software itself. Installing it without altering work practices may bring no advantage and can even slow the business down."
  },
  {
    "question": "Which statement best defines systems integration?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Separating business functions into independent stand-alone software solutions",
      "Replacing all existing applications with one newly developed custom software program",
      "Copying the same data into a separate storage area for every department",
      "Connecting computing systems and applications so they perform as a cohesive unit"
    ],
    "answer": "Connecting computing systems and applications so they perform as a cohesive unit",
    "explanation": "**Systems integration** physically or functionally connects various computing systems and applications so that they work as one cohesive unit, instead of as stand-alone solutions."
  },
  {
    "question": "Which type of system integration is a business-to-business connection whose capabilities include trading reports without paper?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Enterprise Application Integration (EAI)",
      "Data Integration (DI)",
      "Enterprise Service Bus (ESB)",
      "Electronic Document Interchange (EDI)"
    ],
    "answer": "Electronic Document Interchange (EDI)",
    "explanation": "**EDI** is a crucial business-to-business connection that supports electronic rules and paperless trading of reports. EAI is a help-based integration across several services."
  },
  {
    "question": "A retailer holds sales, customer and stock data in several separate data sets and wants managers to reach all of them from a single location. Which type of system integration fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Enterprise Application Integration (EAI)",
      "Vertical integration",
      "Electronic Document Integration/Interchange (EDI)",
      "Data Integration (DI)"
    ],
    "answer": "Data Integration (DI)",
    "explanation": "**Data Integration** is needed when there are many information sources or data sets and all of them must be accessible from one place."
  },
  {
    "question": "Which stage of the system integration process is described as the most time-consuming and difficult?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Design for system integration",
      "Routine maintenance",
      "Analysing operational viability",
      "Creating the management strategy"
    ],
    "answer": "Design for system integration",
    "explanation": "In the **design for system integration** stage the integrator carries out the actual integration from the architectural design while preventing data loss, which makes it the hardest stage. Maintenance is described as the most frequently skipped stage."
  },
  {
    "question": "Why is vertical integration considered hard to maintain over time?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Every new functionality needs its own functional silo",
      "Every system must translate data into a common format",
      "Every subsystem must be linked to every other subsystem",
      "Every change requires replacing the Enterprise Service Bus"
    ],
    "answer": "Every new functionality needs its own functional silo",
    "explanation": "Vertical integration builds functional **silos** from the bottom up. It is simple for a few systems, but inflexible because each new functionality calls for its own silo."
  },
  {
    "question": "A company expects to replace its HR subsystem next year and does not want to rebuild the interfaces of its other systems when it does. Which integration method best supports this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Star integration with point-to-point links between all subsystems",
      "Point-to-point integration between two systems",
      "Horizontal integration through an Enterprise Service Bus",
      "Vertical integration with functional silos"
    ],
    "answer": "Horizontal integration through an Enterprise Service Bus",
    "explanation": "In **horizontal integration** every subsystem talks through one common interface layer (the ESB), so a subsystem can be modified or replaced without redoing the interfaces of other systems."
  },
  {
    "question": "How does common data format integration reduce the number of data transformations?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each system translates only between its native format and the common format",
      "All systems are rebuilt to use the same native data format internally",
      "The receiving system translates incoming data from every sender's format",
      "Each system translates its data directly into the format of every receiving system"
    ],
    "answer": "Each system translates only between its native format and the common format",
    "explanation": "With a **common data format**, each system does one translation from its native format to the common one and back, so the number of transformations equals the number of subsystems instead of growing system-by-system."
  },
  {
    "question": "What causes the majority of system integration project failures?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Problems with project and change management",
      "Technical faults in the systems being integrated",
      "Lack of support for JDBC/ODBC standards",
      "Weaknesses in the integration technology used"
    ],
    "answer": "Problems with project and change management",
    "explanation": "Most integration failures come from **project and change management** problems, not from the integration technology or technical issues with the systems in scope."
  },
  {
    "question": "During an integration project involving several suppliers and system owners, each party manages only its own part, and failures lead to finger-pointing. What remedy addresses this problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Move from horizontal integration to star integration",
      "Have a single party manage and be accountable for the whole project",
      "Ask each system owner to integrate its own subsystem faster",
      "Divide the integration into more separately owned and managed sub-projects"
    ],
    "answer": "Have a single party manage and be accountable for the whole project",
    "explanation": "This is the **lack of responsibility** problem. When a single party manages the project, it is (typically contractually) accountable for its success, so there is no doubt about who is responsible."
  },
  {
    "question": "What does logical (human) systems integration concentrate on?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Upgrading legacy hardware and adding middleware before an ERP is installed",
      "Integrating business processes and personnel changes for effective system usage",
      "Building a system architecture that lets many applications run without glitches",
      "Linking machine systems, computers and inventories into one physical network"
    ],
    "answer": "Integrating business processes and personnel changes for effective system usage",
    "explanation": "**Logical integration** encourages people to share information across functional domains and focuses on business processes and personnel changes. Building a glitch-free architecture for many applications is physical integration."
  },
  {
    "question": "A logical data integration model captures source mappings, business rules and target data sets. How is such a model regarded with respect to technology?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is independent of technology",
      "It is defined by the physical server layout",
      "It depends on the middleware being used",
      "It is tied to a specific database product"
    ],
    "answer": "It is independent of technology",
    "explanation": "Logical data integration models describe the logical extract, data quality, transform and load needs, and are still seen as **independent of technology**."
  },
  {
    "question": "In the procedure for systems integration, what role do middleware tools play?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A temporary workaround used to support outdated systems",
      "A procedure for user authentication and permission",
      "A standard such as JDBC/ODBC used for compliance in database support",
      "An inventory of the gear and software in use"
    ],
    "answer": "A temporary workaround used to support outdated systems",
    "explanation": "In the fourth step, **middleware tools** act as a temporary workaround and support outdated (legacy) systems. JDBC/ODBC belongs to the compliance and standards step."
  },
  {
    "question": "After integration, one subsystem updates a customer's address. Why does this improve data accuracy across the organisation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The change is immediately updated for all other systems",
      "The systems are manually synchronised at the end of the day",
      "The change is kept only in the subsystem that made it",
      "Each department re-enters the change in its own store"
    ],
    "answer": "The change is immediately updated for all other systems",
    "explanation": "Integrated data is stored in one place, so an update by one subsystem is **immediately available to all others**; automated updating means users are less likely to access outdated data."
  },
  {
    "question": "Why is security listed as a drawback of system integration?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An attack on integrated systems may reach all data, not just a portion",
      "Integration removes the pathways that information uses between applications",
      "Integrated systems cannot use authentication or permission procedures",
      "Each integrated subsystem must keep a different level of protection"
    ],
    "answer": "An attack on integrated systems may reach all data, not just a portion",
    "explanation": "Once systems are integrated, **any fraud or attack might access all of the data**, because information now moves along pathways between applications."
  },
  {
    "question": "A company has integrated its accounting, CRM and inventory programmes. Its IT team now plans to modernise them. What difficulty should the team expect?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each programme still needs its own separate upgrade",
      "One upgrade will now modernise all three programmes",
      "Upgrades are no longer needed once integration is done",
      "The programmes must be merged into one before upgrading"
    ],
    "answer": "Each programme still needs its own separate upgrade",
    "explanation": "Integration only connects programmes and **does not transform them into a single programme**, so each still needs separate upgrades, which is long and complicated."
  },
  {
    "question": "Which feature of ERP systems supports logical integration of standard company operations?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pre-built workflows for standard operations",
      "Middleware tools added to support legacy systems",
      "Point-to-point links between departments",
      "Separate databases for each function"
    ],
    "answer": "Pre-built workflows for standard operations",
    "explanation": "For logical integration, ERP systems make businesses focus on processes rather than functions and provide **pre-built workflows** for a wide range of standard operations. Middleware relates to physical integration."
  },
  {
    "question": "What does ERP push businesses to do in terms of physical integration?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Concentrate on individual functions instead of processes",
      "Keep legacy systems running alongside the ERP permanently",
      "Prioritise updating and getting rid of legacy systems",
      "Organise each department around its own functional silo"
    ],
    "answer": "Prioritise updating and getting rid of legacy systems",
    "explanation": "With physical integration, ERP systems **compel businesses to update or remove legacy systems** and increase flexibility. ERP also removes the silo mentality, so silo-based options are wrong."
  },
  {
    "question": "Why is system integration described as a good alternative to custom software development for small businesses?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It eliminates every security risk of using several applications",
      "It replaces all independent applications with one custom-built programme",
      "It removes the need to pay for each software product separately",
      "It lets existing applications communicate without hiring developers"
    ],
    "answer": "It lets existing applications communicate without hiring developers",
    "explanation": "Integration lets **several applications communicate with one another**, giving businesses that lack resources or time to engage developers an alternative to specialised software. High per-software cost remains a limitation."
  },
  {
    "question": "Apart from every component that goes into a finished good, what else does a bill of materials (BOM) list?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The machine capacity and the shift schedule",
      "The amount needed and the assembly sequence",
      "The supplier price and the delivery date",
      "The sales forecast and the safety stock"
    ],
    "answer": "The amount needed and the assembly sequence",
    "explanation": "A **BOM** outlines the connections between parts and the finished good, listing each component with the **quantity needed** and the **assembly sequence**."
  },
  {
    "question": "Why is an inaccurate bill of materials costly for a manufacturer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sales staff can no longer give customers precise delivery dates for orders",
      "Engineers lose the signed and dated history of earlier design versions",
      "Distribution centres receive stock in the wrong standard shipping quantities",
      "Production may stop while missing parts or the correct assembly method are found"
    ],
    "answer": "Production may stop while missing parts or the correct assembly method are found",
    "explanation": "If the **BOM is incorrect**, production may halt while missing parts are found, a new production order is started or the proper assembly method is identified, which **raises operational expenses**."
  },
  {
    "question": "A planner starts with a complete computer and breaks it down step by step into processors, memory and hard drives, and then each processor into its arithmetic unit, control unit and register. Which BOM display is the planner using?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Explosion display",
      "Product structure query",
      "Classification tree",
      "Implosion display"
    ],
    "answer": "Explosion display",
    "explanation": "A **BOM explosion** goes from the highest-level assembly down to its individual components and lowest-level parts; an implosion works the other way, from lower-level parts up to the assembly."
  },
  {
    "question": "Which type of bill of materials covers the product in its final, shippable form, including the packing materials needed for transport to the customer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Engineering BOM",
      "Inventory status file",
      "Master production schedule",
      "Manufacturing BOM"
    ],
    "answer": "Manufacturing BOM",
    "explanation": "The **manufacturing BOM** details every part and assembly for the final, shippable product, including packing materials and processing steps; the engineering BOM is organised by engineers from the CAD design."
  },
  {
    "question": "Which bill of materials is usually organised by engineers with the help of a CAD design, and may exist in more than one version for the same finished product?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Distribution BOM",
      "Implosion BOM",
      "Manufacturing BOM",
      "Engineering BOM"
    ],
    "answer": "Engineering BOM",
    "explanation": "The **engineering BOM** is organised by engineers using CAD, and more than one may be created for a finished product as part of product lifecycle management."
  },
  {
    "question": "What is described as the key to material requirements planning (MRP)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Allocating central inventory among the distribution centres",
      "Storing master data only once in a secure vault",
      "Time phasing of component needs based on the BOM structure",
      "Linking customer orders to finished items through order promising"
    ],
    "answer": "Time phasing of component needs based on the BOM structure",
    "explanation": "**Time phasing** of component needs from the BOM structure is the key to MRP; knowing the lead time lets components be available when orders are released."
  },
  {
    "question": "While setting up an MRP system, a planner reviews client orders and demand projections to fix how many finished units will be produced and by what deadline. Which MRP input is being prepared?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Master production schedule",
      "Bill of materials",
      "Planned order release schedule",
      "Inventory status file"
    ],
    "answer": "Master production schedule",
    "explanation": "The **MPS** is the quantity of finished items and the deadline for producing them, estimated from client orders and demand projections."
  },
  {
    "question": "Which MRP input tells the planner what is currently in stock and where it is being stored?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Engineering change order",
      "Inventory status file",
      "Bill of materials",
      "Master production schedule"
    ],
    "answer": "Inventory status file",
    "explanation": "The **inventory status file (ISF)** holds current inventory data, showing what is in stock and where it is stored; the BOM lists the components needed instead."
  },
  {
    "question": "What does closed-loop MRP add to the basic MRP system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Component and document classification",
      "Capacity planning and feedback",
      "Order promising and payroll data",
      "Physical distribution planning"
    ],
    "answer": "Capacity planning and feedback",
    "explanation": "**Closed-loop MRP** uses capacity planning and feedback so that the production system can carry out tasks as intended; order promising belongs to MRP II."
  },
  {
    "question": "How does MRP II extend closed-loop MRP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It links the production schedule to warehouses and distribution centres",
      "It stores each master design once in a vault with signed revisions",
      "It controls the whole manufacturing organisation with cross-functional information",
      "It limits planning to materials and leaves accounting to separate systems"
    ],
    "answer": "It controls the whole manufacturing organisation with cross-functional information",
    "explanation": "**MRP II** expands closed-loop MRP to control a complete manufacturing organisation, providing **cross-functional communication** and information useful to all functional areas. Linking production to distribution centres is the role of DRP."
  },
  {
    "question": "A sales executive wants to tell a customer exactly when an order will be delivered by linking the order to finished items in the master production schedule. Which MRP II capability supports this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Workflow management",
      "Order promising",
      "Capacity planning",
      "BOM implosion"
    ],
    "answer": "Order promising",
    "explanation": "**Order promising** connects consumer orders to finished items in the MPS, so sales staff can give precise delivery dates and accurate availability information."
  },
  {
    "question": "Which factors does manufacturing resource planning analyse to set the optimal order quantity and frequency for raw materials?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Customer priority, shipping quantities and vehicle loading",
      "Supplier ratings, purchase prices and payment terms",
      "Design revisions, document types and approval states",
      "Historical usage, replenishment lead times and required safety stock"
    ],
    "answer": "Historical usage, replenishment lead times and required safety stock",
    "explanation": "Manufacturing resource planning analyses **historical usage**, forecasted **replenishment lead times** and the **safety stock** needed to prevent stock-outs."
  },
  {
    "question": "What does distribution requirements planning (DRP) incorporate into the MRP logic?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The physical distribution system",
      "The secure product data vault",
      "The engineering bill of materials",
      "The shop floor payroll records"
    ],
    "answer": "The physical distribution system",
    "explanation": "**DRP** brings the physical distribution system into MRP logic, linking production planning and scheduling with physical distribution."
  },
  {
    "question": "A DRP record is built in the same way as an MRP record. In a DRP record, inventory in transit to a distribution centre corresponds to which element of an MRP record?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Safety stock",
      "Scheduled receipts",
      "Gross requirements",
      "Time-phased planned orders"
    ],
    "answer": "Scheduled receipts",
    "explanation": "In DRP, inventory in transit to the distribution centre is analogous to **scheduled receipts** in MRP; predicted requirements replace gross requirements and standard shipping quantities match planned orders."
  },
  {
    "question": "A company's total inventory is not enough to meet the needs of all its distribution centres. How can DRP help?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It changes the engineering BOM to use cheaper substitute parts",
      "It moves the shortage into the accounts payable figures",
      "It freezes the master production schedule until stock arrives",
      "It gives a basis for allocation, such as favouring the best customers"
    ],
    "answer": "It gives a basis for allocation, such as favouring the best customers",
    "explanation": "When overall inventory is insufficient, **DRP** offers a basis for **allocation decisions**, such as preferring the best customers or making stock last the same length of time at each distribution centre."
  },
  {
    "question": "In a PDM system, what actually happens when master data is \"changed\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A signed, dated modified copy is kept in the vault with the original",
      "A reference copy is sent to each department and the vault is closed",
      "The change is recorded only when the file's ownership is transferred",
      "The original record is overwritten and the old version is deleted"
    ],
    "answer": "A signed, dated modified copy is kept in the vault with the original",
    "explanation": "PDM keeps a **signed and dated modified copy** in the vault alongside the original, which is **preserved as a permanent record**."
  },
  {
    "question": "How does process management in a PDM system differ from project management?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Process management only organises data for easy retrieval",
      "Process management examines the effects of tasks on data",
      "Process management only handles the delegation of tasks",
      "Process management only tracks the costs of each project"
    ],
    "answer": "Process management examines the effects of tasks on data",
    "explanation": "**Process management** examines how tasks affect data (active procedures), while **project management** solely handles delegating tasks."
  },
  {
    "question": "A PDM system routes a set of drawings from the design group to the checking group and then to approvers. Which process management task is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data querying",
      "Work management",
      "Work history management",
      "Workflow management"
    ],
    "answer": "Workflow management",
    "explanation": "**Workflow management** controls how information is shared between people; work management handles changes to data, and work history management records every action."
  },
  {
    "question": "An engineer passes a packet containing a master model to colleagues for informal advice. Why does this not disturb the formal workflow in the PDM system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The packet moves the file to the \"Released\" state before it is shared",
      "The system blocks every user except the project manager from viewing it",
      "The colleagues receive only a frozen copy that is deleted after review",
      "The authorisation to change the file's state is not sent with the packet"
    ],
    "answer": "The authorisation to change the file's state is not sent with the packet",
    "explanation": "Informal re-routing of a packet does not impair the formal workflow because the **authorisation to alter the file's state** stays with the specified person."
  },
  {
    "question": "Why is a PDM system that records history only when a file changes \"state\" weak for work history management?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Every save creates too many records for an audit to be possible",
      "Packets cannot be passed between team members until it is released",
      "Ownership of the document can no longer be traced at any time",
      "Weeks of design changes made without a status change are missed"
    ],
    "answer": "Weeks of design changes made without a status change are missed",
    "explanation": "Snapshots taken only on a **state change** can leave **significant gaps** in the workflow history, because a user may change a design for weeks without its status changing."
  },
  {
    "question": "Which benefit is described as the main advantage of a PDM system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reduced time-to-market",
      "Protected data integrity",
      "Convenience of use",
      "Better project control"
    ],
    "answer": "Reduced time-to-market",
    "explanation": "**Reduced time-to-market** is named as the PDM system's main advantage; it cuts time spent on tasks, time lost between jobs and time wasted on rework."
  },
  {
    "question": "In a PDM solution, ______ data is only stored once in a secure \"vault\" where its integrity can be guaranteed and all modifications can be tracked, managed, and documented.",
    "codeBlock": "",
    "language": "",
    "options": [
      "Review",
      "Reference",
      "Smart",
      "Master"
    ],
    "answer": "Master",
    "explanation": "**Master data** is held once in the vault; users in other departments get duplicate **reference** copies for design, review and approval, so reference data is not what the vault protects."
  },
  {
    "question": "In a system integration project, what is the scope of a systems integrator's job?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Facilitating data integrations among the end user's current systems",
      "Merging the end user's subsystems into one programme",
      "Deciding which departments of the end user may use the connected systems",
      "Replacing the end user's current systems with systems the integrator supplies"
    ],
    "answer": "Facilitating data integrations among the end user's current systems",
    "explanation": "The **systems integrator's** job is limited to facilitating data integrations between the end user's current systems as specified in the project scope."
  },
  {
    "question": "A manufacturer wants one reference that lists, for a finished good, every component, the amount needed and the assembly sequence. Which document provides this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Distribution requirements planning (DRP) record",
      "Bill of materials (BOM)",
      "Inventory status file (ISF)",
      "Master production schedule (MPS)"
    ],
    "answer": "Bill of materials (BOM)",
    "explanation": "The **BOM** lists every component that goes into a finished good, with the amount needed and the assembly sequence."
  },
  {
    "question": "A company wants its CRM and billing programmes to share processes and data in real time, so that insight, visibility and productivity improve across the business. Which form of enterprise integration is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Application integration",
      "Data integration of several sources",
      "Device integration of equipment",
      "Process integration of workflows"
    ],
    "answer": "Application integration",
    "explanation": "**Application integration** streamlines, combines and shares processes and data in real time among software programmes."
  },
  {
    "question": "A plant wants its scanners, machines and handheld terminals to interact and work together to meet corporate goals. Which form of enterprise integration is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Process integration",
      "Application integration",
      "Data integration",
      "Device integration"
    ],
    "answer": "Device integration",
    "explanation": "**Device integration** connects various devices so that they can interact, communicate and work together."
  },
  {
    "question": "Which benefit is attributed to workflow automation, where internal systems such as CRMs and ERPs are automated and connected?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A reduced need for human data entry and mistakes",
      "Linking of operations, partners and workers across technologies",
      "Faster connections with partners and customers",
      "Constant awareness of the status of B2B transactions"
    ],
    "answer": "A reduced need for human data entry and mistakes",
    "explanation": "Automating and connecting internal systems **reduces human data entry and mistakes**, increases transparency and eases administration; the distractors are other named benefits."
  },
  {
    "question": "A company wants to bring a new trade partner online in hours or days instead of weeks or months. Which feature of a contemporary enterprise integration service makes this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Support for flat files and XML only",
      "One-off bespoke integrations for each partner",
      "Preconfigured B2B connections",
      "A point-to-point link with each partner"
    ],
    "answer": "Preconfigured B2B connections",
    "explanation": "A contemporary enterprise integration service comes with **preconfigured B2B connections**, so a trade partner can be set up in hours or days."
  },
  {
    "question": "A documentation page explains how a company's order-processing system works internally and asks the reader to perform no action. Which Information Mapping information type is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Process",
      "Procedure",
      "Concept",
      "Presentation"
    ],
    "answer": "Process",
    "explanation": "A **process** describes how a system works, whereas a procedure explains how to carry out an activity."
  },
  {
    "question": "One chapter of a manual uses numbered steps and bold headings, the next uses plain paragraphs and underlined headings, and a third uses a different table layout. Which Information Mapping principle is being broken?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Relevance",
      "Consistency",
      "Integrated graphics",
      "Chunking"
    ],
    "answer": "Consistency",
    "explanation": "**Consistency** requires documentation to be as uniform as feasible in all areas."
  },
  {
    "question": "A customer service representative enters an order in an ERP system and can see the customer's credit score, the stock levels and the shipping dock's trucking schedule. What makes this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A standalone CRM system holds the data of every department",
      "The ERP system gives access to data from several departments in one place",
      "Each department emails its data to the representative whenever a request is made",
      "The representative keeps a separate inbox for each department"
    ],
    "answer": "The ERP system gives access to data from several departments in one place",
    "explanation": "In an **ERP system** the representative has access to data from the finance, warehouse and logistics modules while entering the order."
  },
  {
    "question": "Two trading partners want to exchange business documents electronically, without paper, as a key business-to-business connection. Which type of system integration covers this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Vertical integration",
      "Electronic Document Interchange (EDI)",
      "Data Integration (DI)",
      "Enterprise Application Integration (EAI)"
    ],
    "answer": "Electronic Document Interchange (EDI)",
    "explanation": "**EDI** is a crucial business-to-business connection that supports the trading of documents without paper."
  },
  {
    "question": "After testing, a team declares its newly integrated system finished and stops running scheduled diagnostics. Which stage of the system integration process has been neglected?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Maintenance",
      "Implementation",
      "Building design",
      "Create the management strategy"
    ],
    "answer": "Maintenance",
    "explanation": "**Maintenance** is the stage of scheduled diagnostics to find new defects, and it is the most frequently skipped one."
  },
  {
    "question": "The architecture has been designed and the management team has set the schedule, backup plans and risks. What happens in the next stage, system integration design?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The integrator investigates whether the future programme is technically possible",
      "The integrator carries out the actual integration while preventing data loss",
      "Users run routine diagnostics and report issues to the IT team",
      "The integrator checks the systems for defects and repeats operational testing"
    ],
    "answer": "The integrator carries out the actual integration while preventing data loss",
    "explanation": "In the **system integration design** stage, which is the most time-consuming and difficult, the integrator does the actual integration based on the architectural design."
  },
  {
    "question": "Why can point-to-point integration be argued not to be system integration in the traditional sense?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It links every subsystem to every other subsystem",
      "Only two system components are involved",
      "It requires data to be translated into a common format",
      "It needs a common interface layer for all subsystems"
    ],
    "answer": "Only two system components are involved",
    "explanation": "A **point-to-point** link connects just two components and usually handles a single function without intricate business logic."
  },
  {
    "question": "A mid-sized company has too few internal staff with integration skills. In what way does a systems integrator contribute most?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By removing the need to define a project scope",
      "By replacing the customer's subsystems with new ones",
      "By filling a gap in the customer's own integration capabilities",
      "By setting the business objectives and strategy for the customer"
    ],
    "answer": "By filling a gap in the customer's own integration capabilities",
    "explanation": "The systems integrator's contribution is most significant because it **fills a gap** in the customer's internal capabilities or available resources."
  },
  {
    "question": "A firm cannot attract or keep people with system integration skills, so even good integration technology is not succeeding. Which remedy does the module call the most effective?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Making each stakeholder responsible only for its own part of the integration",
      "Adopting an agile working approach",
      "Using an external third party that supplies both technology and knowledge",
      "Completing the integration faster using only the existing project team"
    ],
    "answer": "Using an external third party that supplies both technology and knowledge",
    "explanation": "For a **lack of qualified personnel**, an external third party that supplies integration technology and knowledge is the most effective method."
  },
  {
    "question": "Requirements keep shifting while an integration project is under way. Which approach does the module link to the effectiveness of the integration under such change?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dividing the work among as many suppliers as possible",
      "A scope fixed at the start of the project and never revisited",
      "An agile working approach that adapts to changing needs",
      "A longer schedule that allows more design time"
    ],
    "answer": "An agile working approach that adapts to changing needs",
    "explanation": "Because the integration landscape keeps changing, effectiveness depends on an **agile working approach**; completing initiatives quickly also raises the chance of success."
  },
  {
    "question": "When reading customer reviews of a systems integration vendor, which recommendations does the module say are the most relevant?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Those from the vendor's own partners",
      "Those from companies in other industries",
      "Those from companies with similar products and circumstances",
      "Those from the largest number of independent reviewers online"
    ],
    "answer": "Those from companies with similar products and circumstances",
    "explanation": "A large number of reviews signals an active user base, but recommendations from **similar companies** give a clearer picture of the vendor's capabilities."
  },
  {
    "question": "Before choosing any tool, a team records first-cut source mappings, business rules and target data sets for its integration. Which kind of model is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A logical data integration model",
      "A common data format",
      "A physical systems integration architecture",
      "An Enterprise Service Bus"
    ],
    "answer": "A logical data integration model",
    "explanation": "A **logical data integration model** captures source mappings, business rules and target data sets, and is seen as independent of technology."
  },
  {
    "question": "Each department of a firm optimises only its own functions. How does an ERP system address this under logical integration?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It stores each department's data in a separate database",
      "It requires legacy systems to be removed before any process is changed",
      "It makes the business concentrate on processes rather than only on functions",
      "It builds an architecture that makes many applications run together without glitches"
    ],
    "answer": "It makes the business concentrate on processes rather than only on functions",
    "explanation": "ERP supports logical integration by making businesses focus on **business processes and methods**; building the supporting architecture is physical integration."
  },
  {
    "question": "A manager spends days exporting data from each department's system and importing it into one report, checking for discrepancies. Which benefit of system integration removes this work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Access to performance insights through a central dashboard",
      "Security through isolated systems",
      "Scalability through shared cloud resources",
      "Cost-effectiveness through avoiding costly custom software development"
    ],
    "answer": "Access to performance insights through a central dashboard",
    "explanation": "Without integration, several imports and exports are needed; an integrated system offers a **central dashboard** over the core data repository."
  },
  {
    "question": "A board approves system integration but expects full payback within the first quarter. Which listed limitation conflicts with this expectation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Power and inter-departmental conflicts",
      "Advantages that appear only over an extended period of time",
      "Greater exposure of data to attacks",
      "Separate upgrades for each of the connected programmes over time"
    ],
    "answer": "Advantages that appear only over an extended period of time",
    "explanation": "One limitation of system integration is that the **ROI** shows its advantages only over an extended period."
  },
  {
    "question": "A BOM lists every part and assembly needed to create a product in its final, shippable form, including the packing materials for transport to the customer. Which type of BOM is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "BOM explosion display",
      "Engineering BOM",
      "Inventory status file",
      "Manufacturing BOM"
    ],
    "answer": "Manufacturing BOM",
    "explanation": "A **manufacturing BOM** covers everything from the product itself to the packing materials needed for transport."
  },
  {
    "question": "A planner wants components to be available when work orders reach the shop floor or outside suppliers. Which information must be known for each component?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its lead time",
      "Its part revision",
      "Its supplementary remarks",
      "Its unit of measure"
    ],
    "answer": "Its lead time",
    "explanation": "MRP time-phases component needs from the BOM, and availability can be ensured if the **lead time** is known."
  },
  {
    "question": "A batch of a component will not be finished in time, but on-hand inventory and safety stock cover some of the need. What can the MRP planner do with timely feedback?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Make a lower amount of the parent item to meet the MPS",
      "Release all remaining shop orders early",
      "Cancel the master production schedule until the batch arrives",
      "Add the late component to the bill of materials as a substitute"
    ],
    "answer": "Make a lower amount of the parent item to meet the MPS",
    "explanation": "Timely **feedback** lets planners lessen the impact: on-hand inventory and safety stock can support a lower quantity of the parent item."
  },
  {
    "question": "Which information from an MRP II system does the accounting department use to compute accounts payable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Long-term planned order release schedules",
      "Information on material receipts",
      "Order promising delivery dates",
      "Shop floor control data"
    ],
    "answer": "Information on material receipts",
    "explanation": "Accounting computes accounts payable from **material receipts**; shop floor control data is used to track hours for payroll."
  },
  {
    "question": "Management wants to see how three alternative master production schedules would affect materials, labour and capital spending. Which MRP II capability supports this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Allocating limited stock to several distribution centres",
      "Feedback on missed due dates",
      "Order promising for delivery dates",
      "Modelling alternative master production schedules"
    ],
    "answer": "Modelling alternative master production schedules",
    "explanation": "With **MRP II** a business can model how various master production schedules affect its use of materials, labour and capital expenditure."
  },
  {
    "question": "How does DRP improve the accuracy of demand predictions for each distribution centre?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By using one national forecast for all centres",
      "By replacing predicted requirements with the scheduled receipts",
      "By removing safety stock requirements",
      "By tailoring conventional forecasts to local demand patterns"
    ],
    "answer": "By tailoring conventional forecasts to local demand patterns",
    "explanation": "DRP **customises forecasts to local circumstances**, giving higher accuracy and lower inventory cost."
  },
  {
    "question": "A distribution manager wants to cut logistics costs by planning transportation capacity, vehicle loading, dispatching and warehouse receipts better. Which system supports this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Manufacturing resource planning (MRP II)",
      "Product data management (PDM) system",
      "Closed-loop MRP with capacity planning",
      "Distribution requirements planning (DRP)"
    ],
    "answer": "Distribution requirements planning (DRP)",
    "explanation": "Better planning of transport, loading, dispatching and receipts gives **DRP** considerable logistical savings."
  },
  {
    "question": "An engineer does not know a part's name or number but knows its size and weight. Which PDM data-querying method fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Searching by attribute or combination of attributes",
      "Searching for the part by name",
      "Searching for the part by part number",
      "Requesting a user packet from a colleague in another department"
    ],
    "answer": "Searching by attribute or combination of attributes",
    "explanation": "PDM data querying allows searching by name or number, or searching for groups of data by **attributes** or combinations of attributes."
  },
  {
    "question": "Why is it an advantage for a PDM system to store manufacturing, financial, maintenance and document structures, not only the physical connections between components?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only one user can view the master design",
      "The system can then use the stored structure in place of the bill of materials",
      "Specialists can examine the product structure from their own perspective",
      "Components no longer need to be classified"
    ],
    "answer": "Specialists can examine the product structure from their own perspective",
    "explanation": "Storing several kinds of **product structure** lets specialists view the product from their own perspective."
  },
  {
    "question": "An engineer tries a design approach, drops it and returns to an earlier iteration. How does a PDM system support this under work management?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It acts as the engineer's workspace, recording changes and tracking versions",
      "It classifies the data into a hierarchical network",
      "It keeps earlier iterations only at the moments when the file changes its state",
      "It routes the work to the checking group automatically"
    ],
    "answer": "It acts as the engineer's workspace, recording changes and tracking versions",
    "explanation": "In **work management** the PDM system records all new and modified data as it is created and keeps track of which version it is."
  },
  {
    "question": "A project manager wants the system to refuse approval of an assembly's release until each of its components has been issued. Which capability is needed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Informal re-routing of packets to colleagues for advice on a design",
      "Specifying task dependencies and organising files into hierarchies",
      "Redlining files with electronic post-it notes",
      "A moving-picture history that records every save of a modified file"
    ],
    "answer": "Specifying task dependencies and organising files into hierarchies",
    "explanation": "Systems that allow customisation can organise files into **hierarchies** and let task **dependencies** match the project structure."
  },
  {
    "question": "A quality manager must show that routine process audits are possible, as standards such as ISO9000 require. Which PDM process management task supplies the audit trail data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Work management of modifications",
      "Work history management",
      "Workflow management of information sharing",
      "Project management of task delegation"
    ],
    "answer": "Work history management",
    "explanation": "**Work history management** records the states a project has been through, giving a source of audit trail data."
  },
  {
    "question": "A released design waits for days in a production engineer's in-tray. Which of the three limits on time-to-market does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Time needed to complete tasks such as engineering design and tooling",
      "Time wasted redoing tasks",
      "Time spent training users on the PDM system",
      "Time lost in between jobs"
    ],
    "answer": "Time lost in between jobs",
    "explanation": "The **time lost between jobs**, such as a design waiting in an in-tray, is one of the three constraints on launching a product quickly."
  },
  {
    "question": "Designers often start a new design because they think it quicker than searching for an existing one. How does a PDM system address this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It deletes older versions of designs",
      "It prevents designers from modifying any design that has been released",
      "It makes reusing and modifying comparable designs commonplace",
      "It assigns the new design to another department"
    ],
    "answer": "It makes reusing and modifying comparable designs commonplace",
    "explanation": "PDM removes the \"re-invented wheel\" by making it routine to **reuse and modify** comparable designs."
  },
  {
    "question": "Why does a PDM system lead to fewer ECOs and fewer design issues that surface only in production or QA?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only the project manager can view reference copies",
      "Everyone uses the same up-to-date data, removing inconsistent designs",
      "Designers work strictly one after another and never simultaneously on a project",
      "Engineering change orders are no longer allowed"
    ],
    "answer": "Everyone uses the same up-to-date data, removing inconsistent designs",
    "explanation": "Because everyone uses the same **up-to-date data**, overlapping or inconsistent designs are removed even when people work simultaneously."
  },
  {
    "question": "An ERP team compares the system's functionality with the operational procedures needed to run the business, to find where the software does not meet process requirements. What is this examination called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Gap analysis",
      "Business process re-engineering",
      "Information mapping",
      "Feasibility study"
    ],
    "answer": "Gap analysis",
    "explanation": "**Gap analysis** examines system functionality against operational procedures; the \"gap\" is where the software falls short."
  },
  {
    "question": "A team has analysed a process, improved it and used integration tools, but a crucial task is still not covered by the ERP system. What should it assess next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Whether to merge the departments involved",
      "Whether to move all data to a new database",
      "Whether a bespoke bolt-on application is required",
      "Whether to abandon the ERP project and return to the old systems"
    ],
    "answer": "Whether a bespoke bolt-on application is required",
    "explanation": "The fourth measure for closing the gap is to assess a **bespoke bolt-on application** for a task the ERP does not cover."
  },
  {
    "question": "Why can a business that takes all modules from a single ERP vendor be at a disadvantage?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must integrate parts of several ERP packages from different vendors",
      "It cannot customise any module",
      "Its modules cannot share a common database",
      "It depends on one provider who may dictate its costs and technology"
    ],
    "answer": "It depends on one provider who may dictate its costs and technology",
    "explanation": "Avoiding mixed packages prevents integration issues but creates **dependence on a single ERP provider** that may control costs and technology."
  },
  {
    "question": "An integration tool stores a message from one system in a messaging server and forwards it to another system later, so the systems need not be online at the same moment. What type of integration is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Asynchronous integration",
      "Synchronised integration",
      "Star integration",
      "Point-to-point integration"
    ],
    "answer": "Asynchronous integration",
    "explanation": "**Asynchronous** integration does not require the systems to be online when communicating, and is preferred because keeping all systems synchronised is hard."
  },
  {
    "question": "In ERP, which part of a business does the term \"Enterprise\" in practice refer to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The whole business",
      "The shop floor only",
      "The customer-facing front office",
      "The back office"
    ],
    "answer": "The back office",
    "explanation": "The term \"Enterprise\" in ERP refers only to the **back office**, rarely the entire business."
  },
  {
    "question": "Both SAP R/3 and Oracle applications run on the Oracle database, yet in the S-Tel case they were kept separate and joined through an integration tool. What was the reason?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To ensure the flexibility of the architecture",
      "To avoid buying an integration tool",
      "Because the database cannot support SAP R/3",
      "Because their data formats cannot be translated"
    ],
    "answer": "To ensure the flexibility of the architecture",
    "explanation": "Keeping the systems separate and connected through an integration tool was deemed the best method for ensuring the **flexibility** of the architecture."
  },
  {
    "question": "An EAI vendor has ready-made adapters for most common applications, but none for a company's own application. What follows for the project?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The integration must be changed from asynchronous to synchronised",
      "A new adapter must be built, adding to the project length",
      "The networking and security services must be rebuilt for each integration",
      "The vendor's protocols and templates can no longer be used"
    ],
    "answer": "A new adapter must be built, adding to the project length",
    "explanation": "If no adapter exists, **one must be created** as part of the integration, which takes time and adds to the project's length."
  },
  {
    "question": "One of S-Tel's critical success factors was to avoid customisation as far as possible. What reason is given?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To provide real-time access to business information",
      "To support a fully paperless working environment",
      "To make future upgrades to new software versions easier",
      "To let end users manipulate and report all of the information"
    ],
    "answer": "To make future upgrades to new software versions easier",
    "explanation": "The IS goal was to avoid **customisation** to make future upgrades to new software versions easier."
  }
];
