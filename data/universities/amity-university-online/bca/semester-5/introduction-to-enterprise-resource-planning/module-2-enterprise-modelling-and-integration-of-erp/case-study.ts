import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Connecting a Second Vendor's HR Module to the ERP Suite at Kestrel Telecom",
    "description": "Kestrel Telecom is a regional telephone and data provider with 4,000 employees. Its back office runs on ten loosely connected systems built up over twenty years. Several are poorly documented, and staff re-enter the same data into two or three of them. The board has approved an ERP project, and after a market review the IS department chose the Arcon ERP suite for finance, logistics and planning.\n\nArcon's HR module, however, lacks bilingual payroll reports and remote access, and the HR department needs a working solution within 12 months, while the full Arcon rollout will take about three years. Kestrel therefore plans to buy the HR and payroll module of a second vendor, Belmont, and connect it to Arcon. Payroll costs must flow one way, as journal vouchers, from the Belmont module into the Arcon general ledger. Until the rollout ends, the Belmont module must also exchange data with the old back-office systems that are still running.\n\nThe IS team is debating how to connect everything. One architect proposes linking each system directly to every other one; another proposes a common interface layer. Each system stores data in its own format. Several old servers cannot run the new software, and some legacy applications will only be retired at the end of the rollout. Arcon, Belmont and a middleware supplier will each work on their own part of the project, and the steering committee wants to know who will answer for the integration as a whole.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Kestrel's first architect proposes linking each of the ten back-office systems directly to every other system. How many individual integrations would this star approach need?",
        "codeBlock": "",
        "language": "",
        "options": [
          "45",
          "9",
          "90",
          "10"
        ],
        "answer": "45",
        "explanation": "In **star integration** every subsystem is linked to every other one, so ten systems need **45** integrations; ten is the figure for a common interface layer, not for star links."
      },
      {
        "question": "Kestrel adopts a common interface layer (an Enterprise Service Bus) instead. Two years later, one old billing system is replaced. What integration work does the replacement cause?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The shared layer is replaced by direct links",
          "Only the replaced system's own interface is built again",
          "Every interface on the shared layer is rebuilt",
          "Nine connections to the other systems are redone"
        ],
        "answer": "Only the replaced system's own interface is built again",
        "explanation": "In **horizontal integration** any subsystem can be modified or replaced without redoing the interfaces of the other systems. Redoing nine connections is the cost of a change under star integration."
      },
      {
        "question": "Each of Kestrel's systems stores data in its own format. The team wants every system to perform only one translation, from its native format to a shared format and back. Which integration method meets this aim?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Common data format integration",
          "Star integration",
          "Point-to-point integration",
          "Vertical integration"
        ],
        "answer": "Common data format integration",
        "explanation": "**Common data format integration** lets each system do one translation to the common format, so the number of transformations equals the number of subsystems instead of growing system-by-system as in star integration."
      },
      {
        "question": "Several of Kestrel's old servers cannot run the new software, and legacy applications must be supported through middleware until they are retired. This work belongs to which kind of integration?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Electronic Document Interchange",
          "Logical system integration",
          "Vertical integration",
          "Physical system integration"
        ],
        "answer": "Physical system integration",
        "explanation": "**Physical integration** concerns the system architecture; before an ERP is implemented the organisation may need to upgrade legacy hardware and software, add middleware or remove legacy systems. Logical integration deals with business processes and people."
      },
      {
        "question": "Arcon, Belmont and the middleware supplier will each look after their own part of the integration. Which step best prevents the finger-pointing that often follows a failure in such projects?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Make one party manage and answer for the whole integration",
          "Delay the HR module until the Arcon rollout is complete",
          "Add a second middleware supplier as a backup provider",
          "Let each vendor test only its own part of the integration"
        ],
        "answer": "Make one party manage and answer for the whole integration",
        "explanation": "**Lack of responsibility** is a typical cause of failure: each stakeholder manages only its own portion. If a single party manages the project, it is accountable for its success and there is no doubt about who is responsible."
      }
    ],
    "briefs": [
      {
        "question": "Compare star integration and horizontal integration for Kestrel Telecom's ten systems, and recommend the method Kestrel should use. Justify your recommendation.",
        "answer": "Kestrel Telecom must connect ten back-office systems, including the new Arcon ERP suite and the Belmont HR module. The integration method decides how many interfaces the IS team builds and how much rework each later change causes.\n\n### Star integration\nIn star integration every subsystem is linked to every other one through point-to-point links. It makes more functionality possible, but the number of integrations rises with the number of systems and management becomes increasingly difficult. Connecting **ten systems needs 45 individual integrations**, and if one system changes, **nine connections** may have to be redone.\n\n### Horizontal integration (ESB)\nIn horizontal integration a separate subsystem acts as a common interface layer, usually called the **Enterprise Service Bus (ESB)**. Each subsystem communicates with all the others through a single interface, so ten systems need only **ten connections**. Any subsystem can be modified or even replaced without redoing the interfaces of the other systems.\n\n### Comparison\n| Point | Star | Horizontal (ESB) |\n|---|---|---|\n| Connections for 10 systems | 45 | 10 |\n| Effect of changing one system | Up to 9 links redone | Only its own interface |\n| Management as systems grow | Increasingly difficult | One shared layer |\n\n### Other methods considered\n- **Point-to-point integration** links only two components and usually handles a single function. It suits one simple link, not ten systems.\n- **Vertical integration** builds functional silos from the bottom up. It is simple for a small number of systems (usually no more than two) but inflexible and harder to maintain, because every new function needs its own silo.\n- **Common data format integration** can be combined with the ESB: each system translates once between its native format and the common format, so the number of transformations equals the number of subsystems.\n\n### Recommendation\nKestrel should adopt horizontal integration through an ESB, with a common data format. Its systems will change constantly over the next three years: the Belmont module goes live first, Arcon modules follow, and legacy systems are retired one by one. With an ESB, each retired or new system touches only its own interface, while the HR module's link to the general ledger stays unchanged. Star integration would multiply the links and the rework at every stage of that migration.\n\nHorizontal integration keeps Kestrel at ten connections and limits each change to a single interface.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain the logical and the physical integration work Kestrel Telecom needs for this project, and describe the role the ERP suite plays in each.",
        "answer": "System integration brings together a system's physical elements (machines, computers, stocks) and its virtual part (data held in computers, servers and applications) into a unified whole. Kestrel's project needs both logical and physical integration.\n\n### Logical integration\nLogical or human systems integration concentrates on **business processes and personnel changes**, encouraging people to share information across functional domains with reasonable ease. For Kestrel this means HR and finance staff agreeing how payroll costs become journal vouchers in the general ledger, and departments sharing data instead of keeping their own copies.\n\nA **logical data integration model** captures the first-cut source mappings, business rules and target data sets, and shows the extract, data quality, transform and load needs. It is independent of technology, so Kestrel can prepare it before choosing tools.\n\n**ERP's role:**\n- ERP makes the business concentrate on business processes rather than functions.\n- It provides pre-built workflows for standard operations and applies best practices, such as built-in stages for an order passing through several departments.\n- It enables co-influence across departments and removes the silo mentality.\n\n### Physical integration\nPhysical integration creates a **system architecture** that supports many applications and makes them work together without glitches. For Kestrel this covers the servers, the Arcon suite, the Belmont module, middleware and the old back-office systems.\n\n**ERP's role:**\n- Before implementation, the organisation may need to upgrade legacy hardware and software, add middleware, or remove legacy systems.\n- Integration is needed at the data, client and application levels.\n- ERP pushes the business to prioritise updating and removing legacy systems and to increase flexibility.\n\n### Procedure Kestrel can follow\n1. Inventory hardware and software and find vendors that support it.\n2. Check compliance and database standards such as JDBC/ODBC.\n3. Develop support for legacy systems.\n4. Use middleware as a temporary workaround for outdated systems.\n5. Set up authentication and permissions to protect sensitive data.\n\n| Aspect | Logical | Physical |\n|---|---|---|\n| Focus | Processes and people | Architecture and technology |\n| Kestrel example | Payroll-to-ledger process | Old servers, middleware |\n\nPhysical integration carries Kestrel's data between systems; logical integration makes its people and processes use that data.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Planning, Distribution and Design Data Problems at Ravel Pumps",
    "description": "Ravel Pumps Ltd makes centrifugal pumps at one plant and sells them through three distribution centres: North, South and West. A standard pump has about 140 parts arranged in sub-assemblies such as the motor, impeller housing and seal unit. Last quarter the assembly line stopped twice because the bill of materials for a new model omitted a seal kit; each time, the missing parts had to be found and a new production order raised.\n\nThe planning team builds a master production schedule from customer orders and forecasts and keeps a BOM for each model, but stock on hand is recorded in spreadsheets updated once a week. The production system and the accounting system are separate, and accountants re-key inventory counts every month to value stock.\n\nIn the peak season DC North regularly runs out of pumps while DC South holds surplus stock. This year total stock is expected to fall short of demand across all three centres.\n\nIn the design office, eight engineers report that searching for drawings, waiting for copies and filing new data take nearly a quarter of their week. Last month two engineers edited the same impeller drawing at the same time, producing two conflicting versions. The error was found only during quality assurance, and engineering change orders (ECOs) have risen. Management wants a manufacturing ERP that deals with planning, distribution and product data together.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Ravel's planners have a master production schedule and a BOM for each model. Which third MRP input is missing because stock is recorded only in weekly spreadsheets?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Distribution requirements plan",
          "Engineering change order",
          "Inventory status file",
          "Capacity planning report"
        ],
        "answer": "Inventory status file",
        "explanation": "An MRP system needs the MPS, the BOM and the **inventory status file (ISF)**, which holds current data on what is in stock and where. Weekly spreadsheets do not provide it."
      },
      {
        "question": "A Ravel planner wants to see how the complete pump breaks down into its sub-assemblies and then into individual parts at the lowest level. Which BOM display suits this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "BOM explosion display",
          "BOM implosion display",
          "Engineering BOM",
          "Master production schedule"
        ],
        "answer": "BOM explosion display",
        "explanation": "A **BOM explosion** breaks the top-level assembly down into its components and lowest-level parts. An implosion works in the other direction, showing how low-level parts connect to a higher assembly."
      },
      {
        "question": "Ravel's accountants re-key inventory counts every month because production and accounting run separate systems. Which approach removes this duplicate work?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Replace MRP with DRP at the manufacturing plant",
          "Expand MRP into MRP II so accounting uses its inventory records",
          "Use a BOM implosion display to value the stock on hand",
          "Keep both systems and reconcile the counts every week"
        ],
        "answer": "Expand MRP into MRP II so accounting uses its inventory records",
        "explanation": "MRP keeps up-to-date inventory records which, combined with cost data, give accountants precise inventory values. **MRP II** extends MRP to serve both functions instead of keeping separate accounting and production systems."
      },
      {
        "question": "This peak season Ravel's total stock will not cover demand at all three distribution centres. Which allocation rule does DRP support in this situation?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Hold all stock at the plant until production recovers",
          "Supply stock so that it lasts equally long at each centre",
          "Send all stock to the centre that is nearest the plant",
          "Ship equal quantities to every centre regardless of demand"
        ],
        "answer": "Supply stock so that it lasts equally long at each centre",
        "explanation": "When overall inventory is insufficient, **DRP** provides a basis for allocation decisions, such as favouring the best customers or making inventory last the same length of time at each distribution centre."
      },
      {
        "question": "Which PDM practice would have prevented two Ravel engineers from editing the same impeller drawing at the same time?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Recording only the changes in the drawing's ownership",
          "One master in the vault, with reference copies for others",
          "Emailing the drawing to every engineer after each edit",
          "A private master copy of the drawing for each engineer"
        ],
        "answer": "One master in the vault, with reference copies for others",
        "explanation": "PDM keeps **master data** once in a secure vault; only one user can work on a master design at a time, while colleagues receive **reference copies** of the latest master."
      }
    ],
    "briefs": [
      {
        "question": "Recommend how Ravel Pumps should use MRP, MRP II and DRP to deal with its production stoppages, duplicate accounting entries and stock imbalance between distribution centres. Justify each step.",
        "answer": "Ravel's three problems sit at three points of one planning chain: materials for the plant, information for other departments, and stock in the distribution network. MRP, MRP II and DRP address them in turn.\n\n### 1. Accurate BOM and complete MRP inputs\nAn MRP system needs three inputs: the **master production schedule (MPS)**, the **inventory status file (ISF)** and the **bill of materials (BOM)**. Ravel has the MPS and a BOM but keeps stock in weekly spreadsheets, so it lacks a current ISF. The BOM must also be accurate: an incorrect BOM can stop production while missing parts are found or a new production order is started, which is exactly what the missing seal kit caused. Time-phasing component needs from the BOM structure, with known lead times, ensures parts are available when orders reach the shop floor or suppliers.\n\n### 2. Closed-loop MRP\nClosed-loop MRP adds capacity planning and feedback from the shop floor and purchasing. When a supplier or the shop floor cannot meet a due date, timely feedback lets planners change the MPS or order release dates, or use on-hand inventory and safety stock to build a smaller quantity of the parent item.\n\n### 3. MRP II for accounting\nMRP keeps up-to-date inventory records. Combined with cost data, these give accountants precise inventory values, so Ravel can expand MRP to serve both functions instead of running separate accounting and production systems. MRP II also supplies material receipts for accounts payable, turns materials schedules into capital requirements and offers order promising to sales staff. This ends the monthly re-keying.\n\n### 4. DRP for the distribution centres\nDRP brings the physical distribution system into MRP logic. For each centre it uses forecast requirements, stock on hand, stock in transit, transport lead time, safety stock and standard shipping quantities to plan time-phased shipments. It moves inventory from the plant to the centres where it is most needed, which addresses the North/South imbalance. When total stock is short, it supports allocation rules such as favouring the best customers or making stock last equally long at every centre.\n\n| Problem | Tool |\n|---|---|\n| Line stoppages | Accurate BOM, current ISF, closed-loop MRP |\n| Re-keyed inventory | MRP II |\n| Stock imbalance between centres | DRP |\n\nTogether these tools connect Ravel's forecasts, master schedule, accounts and distribution centres in one planning flow.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain how a PDM system would reduce the time Ravel's design engineers lose and prevent conflicting versions of drawings. Refer to the vault, process management and the benefits of PDM.",
        "answer": "Product Data Management (PDM) keeps control of product data while sending it automatically to the right people at the right time. Ravel's engineers lose time searching for drawings and produced two conflicting versions of one impeller design; PDM is built to solve both problems.\n\n### The vault\nMaster data is stored **only once** in a secure vault, where its integrity is guaranteed and every modification is tracked, managed and documented. Users in other departments receive duplicate reference copies for design, review and approval. When data is changed, a signed and dated modified copy is kept in the vault beside the original, which stays as a permanent record.\n\n### Finding data quickly\n- **Classification**: components and documents (drawings, 3D models, spreadsheets) are grouped into classes with attributes.\n- **Product structure**: links between assemblies and their parts give a full BOM with related documents.\n- **Data querying**: data can be called up by name, part number or attribute, or by browsing a classification tree.\n\n### Process management\n1. **Work management** records all new and changed data and its version, acting as the engineer's workspace. With \"user packets\", only one user works on a master design at a time, while colleagues are told of the update and receive reference copies.\n2. **Workflow management** moves work through states such as Initiated, Submitted, Checked, Approved and Released.\n3. **Work history management** keeps an audit trail of past states, which supports ISO 9000 audits and lets the team return to an earlier development point.\n\n### Benefits for Ravel\n| Ravel problem | PDM benefit |\n|---|---|\n| Time spent searching | Managing information took up to 25-30% of a design engineer's work; PDM almost removes this dead time |\n| Conflicting drawings | Everyone uses the same up-to-date data, so overlapping or inconsistent designs are removed |\n| Rising ECOs | Fewer design issues surface in production or QA, so fewer ECOs are needed |\n| Redesign from scratch | Existing comparable designs can be found, reused and modified |\n\nPDM also protects data integrity through the single central vault and improves engineering change management, because every revision and version is signed and dated.\n\nA PDM system gives Ravel one controlled master for each design and a recorded route for every change, cutting both search time and rework.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
