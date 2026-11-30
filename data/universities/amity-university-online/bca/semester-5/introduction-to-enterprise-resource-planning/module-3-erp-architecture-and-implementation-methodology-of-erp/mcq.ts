import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which feature distinguishes an actual ERP system from an ordinary IT system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Batch updates exchanged between departments",
      "Integration of financial activities with logistics",
      "Storage of each function's data in separate databases",
      "A common user interface on every desktop"
    ],
    "answer": "Integration of financial activities with logistics",
    "explanation": "The heart of every ERP system connects **financial activities with logistics**, and this integration is what separates a real ERP from a plain IT system. Separate databases and batch changes describe the pre-ERP way of working."
  },
  {
    "question": "ERP architecture is built on two pillars. One is the ERP's business capacity and process breadth. What is the other?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The number of user licences bought",
      "The ERP's database programming language",
      "The ERP's instance strategy",
      "The ERP vendor's global coverage"
    ],
    "answer": "The ERP's instance strategy",
    "explanation": "The second pillar is the **instance strategy**: whether the ERP runs as a single instance, regional instances or business division instances."
  },
  {
    "question": "Why can a generic ERP system end up costing a chemical manufacturer more in the long run, even though it is cheaper to implement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It needs many modifications, integrations and add-ons",
      "It stores all data in a single shared database",
      "It covers too many operation-related functions",
      "It forces the company to run regional instances"
    ],
    "answer": "It needs many modifications, integrations and add-ons",
    "explanation": "A **generic ERP** has little capability for specialised sectors, so it needs several modifications, adaptations, integrations and add-ons, which raises cost and risk. It actually offers relatively limited operation-related functionality."
  },
  {
    "question": "An online bookstore wants its ERP to remember what each customer has already bought and suggest related titles. Which ERP component provides this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Customer Relationship Management",
      "Sales-Order Management",
      "Supply Chain Management",
      "Business Intelligence"
    ],
    "answer": "Customer Relationship Management",
    "explanation": "The **CRM** component logs extensive details about each customer, tracks purchase patterns and suggests related items based on past purchases. BI analyses data about company procedures rather than individual customers' buying history."
  },
  {
    "question": "In the three-tier ERP architecture, why does the client no longer interact with the database directly?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A layer implementing the business logic is placed between them",
      "The presentation layer is split into web services and browsers",
      "The database is stored and managed by a third party",
      "Every business service runs as a separate system"
    ],
    "answer": "A layer implementing the business logic is placed between them",
    "explanation": "Three-tier architecture adds an **application layer** that implements business logic, between the presentation and database layers. Splitting the presentation layer into web services and browsers describes the web-based architecture."
  },
  {
    "question": "In web-based ERP architecture, into which two components is the presentation layer divided?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Client components and service registry",
      "Web services and web browsers",
      "Application server and database server",
      "Service provider and service consumer"
    ],
    "answer": "Web services and web browsers",
    "explanation": "To give remote users access across the internet, web-based architecture divides the presentation layer into **web services and web browsers**, while keeping application and database levels like the three-tier design."
  },
  {
    "question": "An institute built its ERP without external access because none was needed at first. As it expands, staff now need remote access, so the existing architecture is modified to meet this new demand. What is the resulting architecture called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Service-oriented architecture",
      "Two-tier client/server architecture",
      "Web-enabled architecture",
      "Three-tier architecture"
    ],
    "answer": "Web-enabled architecture",
    "explanation": "An architecture modified to become web-enabled because of new demands is a **web-enabled architecture**; it is the remedy when remote access becomes necessary as an institute grows."
  },
  {
    "question": "How does service-oriented architecture (SOA) differ from the three-tier and web-based ERP architectures?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It removes the database layer from the ERP system",
      "It does not depend on a specific technology or networking approach",
      "It gives remote users access only through web browsers",
      "It requires all services to run on a single central server"
    ],
    "answer": "It does not depend on a specific technology or networking approach",
    "explanation": "**SOA** is a strategy for building an architecture from services regardless of the networking techniques used, unlike the three-tier and web-based systems."
  },
  {
    "question": "What does loose coupling of service interfaces allow in a service-oriented architecture?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Services must be rebuilt for every new development project",
      "Services can share one database without any interfaces",
      "Services can be used without deep knowledge of the underlying integration",
      "Services can be controlled from one central point"
    ],
    "answer": "Services can be used without deep knowledge of the underlying integration",
    "explanation": "Because service interfaces are **loosely coupled**, a service can be used without deep knowledge of how the integration underneath works. Rebuilding deep point-to-point integration for every project is what SOA removed."
  },
  {
    "question": "A bank publishes a contract in a registry that details its credit-check service's characteristics, usage instructions, necessary components and costs, and it keeps maintaining the service. Which SOA role is the bank playing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Service provider",
      "Service orchestrator",
      "Service consumer",
      "Service choreographer"
    ],
    "answer": "Service provider",
    "explanation": "A **service provider** offers and maintains the service and advertises it by publishing a contract in a registry. A service consumer is the one who finds those details in the registry and builds client components to use the service."
  },
  {
    "question": "Which SOA interaction pattern involves the coordinated interaction of services without a central point of control?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Service findability",
      "Service orchestration",
      "Service choreography",
      "Service abstraction"
    ],
    "answer": "Service choreography",
    "explanation": "**Service choreography** is the coordinated interaction of services with no central point of control. Orchestration is when services aggregate data from other services or create service processes to satisfy a specific request."
  },
  {
    "question": "Why does SOA suffer from extensive overhead?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Services cannot be deployed on more than one server",
      "Each service must be rewritten when another service changes",
      "Input parameters are checked each time two services communicate",
      "Legacy systems cannot be exposed as service interfaces"
    ],
    "answer": "Input parameters are checked each time two services communicate",
    "explanation": "The **overhead** of SOA comes from checking input parameters every time two services communicate, which adds work and delays answers. Services are in fact independent and can be deployed to several servers."
  },
  {
    "question": "A purchasing department wants its ERP to automate the requesting of quotes from vendors and the monitoring and assessment of the bids received. Which ERP module should it use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Marketing automation module",
      "Inventory management module",
      "Order management module",
      "Procurement module"
    ],
    "answer": "Procurement module",
    "explanation": "The **procurement (purchasing) module** tracks approved vendors and can automate requesting quotes and assessing bids, then helps create purchase orders. Order management tracks customer orders from receipt to delivery."
  },
  {
    "question": "Which systems are described as the ancestors of modern ERP software?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Manufacturing execution systems (MES)",
      "Professional services automation (PSA) systems",
      "Customer relationship management (CRM) systems",
      "Material requirements planning (MRP) systems"
    ],
    "answer": "Material requirements planning (MRP) systems",
    "explanation": "**MRP systems** are the ancestors of modern ERP. MES is a module that today's ERP software often includes, not its predecessor."
  },
  {
    "question": "Which ERP module supports picking strategies such as batch picking, wave picking and zone picking?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inventory management module",
      "Warehouse management module",
      "Order management module",
      "Supply chain management module"
    ],
    "answer": "Warehouse management module",
    "explanation": "The **warehouse management module** guides employees from putaway through picking, packing and shipping, and allows batch, wave and zone picking. Inventory management controls stock down to the SKU level."
  },
  {
    "question": "Which ERP module is also known as the service resource management (SRM) module?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Customer relationship management module",
      "Professional services automation module",
      "Human resources management module",
      "Workforce management module"
    ],
    "answer": "Professional services automation module",
    "explanation": "The **professional services automation (PSA)** module is also called the service resource management module; it helps a business organise and control projects, budgets and time sheets."
  },
  {
    "question": "What is the main source of pressure in the big bang approach to ERP implementation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Errors might affect the entire company's operations",
      "Two systems must be maintained at the same time",
      "The old system remains available as a fallback",
      "Each business unit goes live on a different date"
    ],
    "answer": "Errors might affect the entire company's operations",
    "explanation": "In the **big bang approach** the system goes live in every department on one date, so errors can affect the whole company's operations. Running two systems at once belongs to the parallel approach."
  },
  {
    "question": "A manufacturer with four plants decides to roll out its ERP one manufacturing site at a time. It accepts a longer implementation so that any mistake does not have a widespread impact. Which implementation approach is it using?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Big bang approach",
      "Parallel approach",
      "Phased approach",
      "Vanilla implementation"
    ],
    "answer": "Phased approach",
    "explanation": "The **phased approach** implements ERP for a subset of business processes at a time, organised by division, region or manufacturing site. It takes longer but is safer than big bang because mistakes do not affect the whole business."
  },
  {
    "question": "Why does the parallel approach lower the risk of an ERP implementation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only one business process is changed at a time",
      "The previous system can be relied on if the new one fails",
      "The new system goes live in every department on one day",
      "Implementation and IT expertise are not needed"
    ],
    "answer": "The previous system can be relied on if the new one fails",
    "explanation": "In the **parallel approach** the existing software keeps running alongside the new ERP, so the company can fall back on it if the new system fails. The trade-off is technical difficulty and a higher installation cost."
  },
  {
    "question": "Which step is described as the most crucial and time-consuming in the ERP decision process?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assessing the financial status of the vendor",
      "Checking references from satisfied customers",
      "Determining how the software's functionality fits the company",
      "Negotiating the price of software licences"
    ],
    "answer": "Determining how the software's functionality fits the company",
    "explanation": "The **practical fit** step, finding how the functionality of software products and services fits the company, is the most crucial and time-consuming. It involves examining software, viewing demos, meeting solution experts and internal talks."
  },
  {
    "question": "A finance manager compares ERP products only by their software licence prices. A colleague says the comparison should also include cloud hosting, implementation, supporting applications, maintenance, training and ongoing support. Which cost concept is the colleague applying?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Return on investment",
      "Total cost of ownership",
      "Vendor viability",
      "Implementation statement of work"
    ],
    "answer": "Total cost of ownership",
    "explanation": "**Total cost of ownership (TCO)** considers both direct and indirect costs, including licences, modules, equipment, cloud hosting, implementation, supporting applications, maintenance, training and support. ROI instead measures the savings and benefits the new ERP brings."
  },
  {
    "question": "An ERP selection team asks how long the product has been on the market, what its future software roadmap is, how many active users it has and how financially stable the provider is. Which selection criterion are they evaluating?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Scalability",
      "References",
      "Industry experience",
      "ERP vendor viability"
    ],
    "answer": "ERP vendor viability",
    "explanation": "**Vendor viability** covers product viability (time on the market, roadmap, R&D spending), size of the customer base and financial status of the provider. Industry experience asks whether the vendor has succeeded in your sector."
  },
  {
    "question": "At what point in the ERP selection process should a proof-of-concept (PoC) be carried out?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Between seeing the vendor demonstrations and choosing what to buy",
      "During the vendor's initial demo of every feature",
      "Before any internal discussion of business requirements",
      "After the system has gone live in every department"
    ],
    "answer": "Between seeing the vendor demonstrations and choosing what to buy",
    "explanation": "A **PoC** is the test case that comes between the demonstrations and the purchase decision. The initial demo is only a preview, while the PoC shows how the software performs on the scenario the buyer supplies."
  },
  {
    "question": "Which type of proof-of-concept is created for only one of the client's divisions or departments in order to save time?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Division Level POC",
      "Module Specific POC",
      "Suite Specific POC",
      "Enterprise Wide POC"
    ],
    "answer": "Division Level POC",
    "explanation": "A **Division Level POC** is built for one division or department of the client to save time. An Enterprise Wide POC covers the whole company, and a Module Specific POC implements a single module."
  },
  {
    "question": "Before any ERP product has been shortlisted, a company forms a team of senior stakeholders, technical leads, external consultants and department representatives to study its current systems and processes and map out the problems they cause. Which ERP implementation phase is this team carrying out?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Discovery",
      "Deployment",
      "Design",
      "Migration"
    ],
    "answer": "Discovery",
    "explanation": "The **discovery** phase happens before choosing an ERP solution and gathers data on current systems and processes to detail the problem landscape. Design comes later and uses the findings of discovery and planning."
  },
  {
    "question": "What is the main output of the analysis phase of an ERP implementation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A user acceptance testing schedule",
      "A set of UX/UI wireframes for end users",
      "A business case defining project objectives",
      "A data migration rulebook for legacy data"
    ],
    "answer": "A business case defining project objectives",
    "explanation": "The **analysis** phase usually results in a thorough **business case** that defines the project objectives and how the ERP implementation will meet them. This lets the organisation assess the advantages, risks and expenses of adoption."
  },
  {
    "question": "Besides the implementation roadmap, goals and activities, which of the following should a change management plan for an ERP project contain?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Process maps showing how end users will experience each workflow",
      "Standards for communication, handling serious concerns and tracking progress",
      "Software licence costs and cloud infrastructure charges",
      "Configuration tables defining data entry screens and messages"
    ],
    "answer": "Standards for communication, handling serious concerns and tracking progress",
    "explanation": "The **change management plan** outlines the transition from siloed systems to the new ERP and should set standards for general communication, how serious concerns are handled and how progress is tracked. Process maps belong to the design phase."
  },
  {
    "question": "Which deliverable is a major output of the design phase of ERP implementation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A business case listing risks and expenses",
      "Process maps of the workflows the system will enable",
      "Cleaned legacy data ready for import",
      "A contingency fund for unforeseen expenses"
    ],
    "answer": "Process maps of the workflows the system will enable",
    "explanation": "**Process maps**, which visually depict the work flow the system will enable and how end users will experience it, are a major output of the design phase. They may be combined with UX/UI wireframes."
  },
  {
    "question": "A company is moving customer records from three legacy systems, each using a different database type, into its new ERP. Some records have missing fields and others contain wrong values. What should the implementation team do before the migration?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Import all records as they are and correct them after go-live",
      "Keep the legacy systems as the master source for customer data",
      "Customise the ERP database to accept each legacy format unchanged",
      "Set clear rules for incomplete data and clean or remove inaccurate data"
    ],
    "answer": "Set clear rules for incomplete data and clean or remove inaccurate data",
    "explanation": "In the **migration** phase the team must create clear rules for managing incomplete or missing data and make sure inaccurate data is cleaned up or eliminated **prior to migration**."
  },
  {
    "question": "A bank cannot risk losing any transaction data during its ERP go-live and has the budget to run its old and new systems side by side until the new one is fully working. Which deployment approach suits it best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All at once deployment",
      "Phased deployment",
      "Vanilla deployment",
      "Parallel deployment"
    ],
    "answer": "Parallel deployment",
    "explanation": "A **parallel** deployment keeps the old system until the new one is entirely operational, which lowers the chance of data loss but costs more because two systems must be maintained and operated."
  },
  {
    "question": "What is the main advantage of a phased ERP deployment over an all at once deployment?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It allows individual components to be tested as they go online",
      "It needs less organisational alignment and no user training",
      "It removes the need to maintain any legacy system during go-live",
      "It completes the transition on a single day across the organisation"
    ],
    "answer": "It allows individual components to be tested as they go online",
    "explanation": "A **phased** approach releases discrete modules or components, which can take longer but gives greater freedom to test ERP components as they come online. Going live on one day describes the all at once approach."
  },
  {
    "question": "After an ERP system goes live, how should a business assess its effectiveness?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Measure how quickly the legacy systems were switched off after launch",
      "Check whether the project stayed within its 25% budget contingency",
      "Count the number of modules customised during the development phase",
      "Compare it with the initial business case using ROI, cost savings and employee happiness"
    ],
    "answer": "Compare it with the initial business case using ROI, cost savings and employee happiness",
    "explanation": "In the **support** phase, businesses should assess the new system against the **initial business case** by looking at return on investment, cost savings and employee happiness."
  },
  {
    "question": "Before deployment, the QA team checks that the ERP finance module and inventory module exchange data correctly with each other. Which type of testing is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Unit testing",
      "System testing",
      "Integration testing",
      "User acceptance testing"
    ],
    "answer": "Integration testing",
    "explanation": "**Integration testing** makes sure the system's components work together. Unit testing checks each component separately, and UAT lets actual end users test the system."
  },
  {
    "question": "What does a \"plain vanilla\" ERP implementation mean?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An ERP run in parallel with the legacy system until stable",
      "An out-of-the-box approach with minimal or no changes to the core code design",
      "An ERP rolled out module by module across business units",
      "A fully custom ERP built from scratch for one organisation"
    ],
    "answer": "An out-of-the-box approach with minimal or no changes to the core code design",
    "explanation": "**Plain vanilla** refers to an out-of-the-box implementation that makes minimal to no changes to the fundamental design of the ERP system code, promoting the use of basic ERP features."
  },
  {
    "question": "A manufacturer finds that a vanilla ERP covers about 80% of its processes, while the remaining 20% reflect practices unique to the firm. Following the reasoning behind vanilla ERP, what should it do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Adopt the vanilla ERP and drop the unique 20% of its processes",
      "Adopt the vanilla ERP and invest in customisation only for the remaining 20%",
      "Customise all modules so every process matches current practice",
      "Reject the vanilla ERP and commission a fully customised system"
    ],
    "answer": "Adopt the vanilla ERP and invest in customisation only for the remaining 20%",
    "explanation": "Vanilla ERPs follow **Pareto's 80-20 rule**: 80% of functionality fits most businesses, so it is wise to invest in customisation for the remaining 20% or less rather than choose a fully customised ERP."
  },
  {
    "question": "Why does a heavily customised ERP pose a greater threat to business continuity than a vanilla ERP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot be accessed from mobile devices",
      "It locks users out after failed login attempts",
      "It cannot integrate the finance and HR modules",
      "It depends heavily on the system developer"
    ],
    "answer": "It depends heavily on the system developer",
    "explanation": "Customised ERPs **rely heavily on the system developer**, which creates vendor dependence and a severe threat to business continuity. Vanilla ERPs have less vendor dependence."
  },
  {
    "question": "Why can a plain vanilla ERP limit a company's innovation and R&D?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its cloud hosting prevents access to research data from overseas",
      "Rivals using the same non-customised solution can quickly copy its ideas",
      "Its upgrades break the fundamental architecture of the software",
      "It needs frequent vendor updates that block new development work"
    ],
    "answer": "Rivals using the same non-customised solution can quickly copy its ideas",
    "explanation": "A listed drawback of vanilla ERP is that it **limits innovation and R&D** because rivals can quickly copy ideas built on non-customised solutions. Smooth upgrades are a listed advantage, not a drawback."
  },
  {
    "question": "When implementing a vanilla ERP, why should companies take measures to keep customisations to a minimum?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To make later updates less expensive and less disruptive",
      "To give competitors less insight into internal processes",
      "To increase the number of configuration tables available",
      "To allow the legacy system to stay in parallel operation"
    ],
    "answer": "To make later updates less expensive and less disruptive",
    "explanation": "Among the **customisation criteria** for vanilla ERP, companies need to keep customisations minimal so that updates are less expensive and disruptive."
  },
  {
    "question": "A finance team needs its ERP to match the balances on its bank statements with the amounts in the General Ledger cash accounts. Which ERP function should be on its evaluation checklist?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Customer Credit Management",
      "Advanced Allocations",
      "Bank Reconciliation",
      "Accounts Payable Reporting"
    ],
    "answer": "Bank Reconciliation",
    "explanation": "**Bank Reconciliation** helps a company balance bank statement balances with the amount in the General Ledger cash accounts. Accounts payable reporting supports collections and account ageing instead."
  },
  {
    "question": "Which ERP module is used to identify the resources needed to achieve production needs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "BOM (Bill of Materials)",
      "MRP (Material Requirements Planning)",
      "ATP (Available-To-Promise)",
      "CRP (Capacity Requirements Planning)"
    ],
    "answer": "CRP (Capacity Requirements Planning)",
    "explanation": "A **CRP** module is needed to identify the resources required to meet production needs. MRP covers inventory control, scheduling and production planning, a close but different function."
  },
  {
    "question": "An evaluation committee wants to confirm that an ERP vendor on its shortlist is financially sound before signing a long contract. Which step fits the Financial Stability criterion?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Check the vendor through a service such as Dun & Bradstreet",
      "Ask whether the vendor offers 24-7 chat and phone support",
      "Read analyst reports on the vendor's feature ratings",
      "Review the vendor's past project performance with the company"
    ],
    "answer": "Check the vendor through a service such as Dun & Bradstreet",
    "explanation": "Under **Financial Stability**, services like Dun & Bradstreet are used to check a vendor's financial status, along with headcount and funding history. Past project performance belongs to the Previous Experience with Vendor criterion."
  },
  {
    "question": "Which ERP capability is described as essential for reducing closing cycles and improving financial reporting accuracy?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Advanced Allocations",
      "Engineering Change Management",
      "Lean Manufacturing",
      "Flexible Network Design"
    ],
    "answer": "Advanced Allocations",
    "explanation": "Sophisticated **advanced allocations** capabilities are essential to reduce closing cycles and increase efficiency and financial reporting accuracy."
  },
  {
    "question": "Why must the ERP selection process show careful consideration rather than a quick choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A subpar ERP wastes the investment and commits the firm to a limiting solution",
      "A careful process removes the need for user training after go-live",
      "An ERP cannot be configured after its modules have been purchased",
      "A vendor cannot be replaced once its proof of concept has been accepted"
    ],
    "answer": "A subpar ERP wastes the investment and commits the firm to a limiting solution",
    "explanation": "Rolling out a **subpar ERP** wastes the initial investment and commits the company to a solution that may limit operational capabilities and frustrate users for years."
  },
  {
    "question": "Why is Module/API Integration an evaluation criterion for an ERP package?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Module links reduce the number of support channels the vendor must provide",
      "Third-party APIs replace the need for a central ERP database",
      "Each department must keep its own separate database for security reasons",
      "Information must flow across the organisation so BI can report organisation-wide results"
    ],
    "answer": "Information must flow across the organisation so BI can report organisation-wide results",
    "explanation": "**Module/API integration** connects modules and third-party platforms so that information flows across the organisation and BI reports on organisation-wide results."
  },
  {
    "question": "Which three groups should be included in some form in the ERP project organisation of any business?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Board of directors, vendor account team, external audit committee",
      "Discovery team, quality assurance team, report-writing team",
      "Super users, departmental end users, IT helpdesk support staff",
      "Executive steering committee, project management team, core implementation group"
    ],
    "answer": "Executive steering committee, project management team, core implementation group",
    "explanation": "Whatever the size or structure of the organisation, an **executive steering committee**, a **project management team** and a **core implementation group** should all be included."
  },
  {
    "question": "A company spends months documenting its ERP requirements but assembles the implementation team in a single afternoon. Why is this a risk?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Vendors refuse to give demos to teams formed at short notice",
      "A late team delays the purchase of software licences",
      "Requirements cannot be documented without a steering committee",
      "The project team is the most important factor in ERP success"
    ],
    "answer": "The project team is the most important factor in ERP success",
    "explanation": "Companies often spend little time on the team, yet the **ERP project team** is the most important success factor and can decide whether a project succeeds or fails."
  },
  {
    "question": "Which two design criteria most influence the creation of a project management structure?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Level of expertise and requirement for coordination",
      "Number of locations and choice of vendor",
      "Project budget and software licence cost",
      "Deployment method and data migration volume"
    ],
    "answer": "Level of expertise and requirement for coordination",
    "explanation": "The project management structure is heavily influenced by two design criteria: the **level of expertise** (specialisation) and the **requirement for coordination**."
  },
  {
    "question": "A project has an education component and a reconstruction component. What kind of structure suits the education component?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An open, informal framework with a longer time horizon",
      "A structure with clear objectives and limited idea sharing",
      "A rigorous hierarchy with a fixed time frame",
      "A pyramid chart with all authority held by the sponsor"
    ],
    "answer": "An open, informal framework with a longer time horizon",
    "explanation": "To foster innovation, the **education component** needs a more open and informal framework with a longer time horizon and emphasis on sharing ideas. A rigid hierarchy and limited idea sharing fit the reconstruction component."
  },
  {
    "question": "What does a work breakdown structure (WBS) do in project organisation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lists the evaluation criteria used to compare ERP vendors",
      "Shows formal supervision lines between team members",
      "Breaks overall project goals into specific tasks for each component",
      "Records the contingency reserved for unforeseen expenses"
    ],
    "answer": "Breaks overall project goals into specific tasks for each component",
    "explanation": "Project work is organised around a **WBS**, which breaks down the overall project goals into specific activities or tasks for each project area or component. Supervision lines are shown by the organisational chart."
  },
  {
    "question": "Which role in an ERP project is responsible for ensuring that the team accomplishes the goals of the firm, without being directly involved in the implementation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Project manager",
      "Functional team member",
      "Super user",
      "Project owner"
    ],
    "answer": "Project owner",
    "explanation": "The **project owner or project champion** is not directly involved in implementation but is responsible for ensuring the team accomplishes the firm's goals, and may act as liaison with top management. The project manager runs every phase directly."
  },
  {
    "question": "In a large company, the HR department nominates one employee to receive extensive training on the new ERP so that she can explain its features to HR staff and help train them. Which role does she fill?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Report writer",
      "Project owner",
      "Super user",
      "Project manager"
    ],
    "answer": "Super user",
    "explanation": "**Super users** undergo extensive training to fully understand the ERP's capabilities; large enterprises may have one per department to convey features to end users and aid with training."
  },
  {
    "question": "Which ERP architecture has as its primary objective giving distant users access to the ERP system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two-tier client/server architecture",
      "Web-based architecture",
      "Service-oriented architecture",
      "Three-tier architecture"
    ],
    "answer": "Web-based architecture",
    "explanation": "The **web-based architecture** exists mainly to give distant users access; it splits the presentation layer into web services and web browsers for mobility over the internet."
  },
  {
    "question": "In service-oriented architecture, who locates the service details in the registry and then creates the client components required to bind and use the service?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Service provider",
      "Service consumer",
      "Service orchestrator",
      "Service registry"
    ],
    "answer": "Service consumer",
    "explanation": "The **service consumer** finds the service in the registry and builds the client components to bind and use it. The service provider is the one that publishes the contract in the registry."
  },
  {
    "question": "\"Evidence which proves that a business model or idea is possible\" is the definition of a ______.",
    "codeBlock": "",
    "language": "",
    "options": [
      "user acceptance test",
      "business case",
      "proof of concept",
      "statement of work"
    ],
    "answer": "proof of concept",
    "explanation": "A **proof of concept (POC)** is evidence that a business model or idea is possible; in ERP selection it shows how well a solution meets present and future needs."
  },
  {
    "question": "During the migration phase of an ERP implementation, which team begins organising the data migration from older systems into the unified ERP system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The QA or testing team",
      "The implementation team",
      "The discovery team",
      "The project oversight committee"
    ],
    "answer": "The implementation team",
    "explanation": "In the **migration phase** the **implementation team** organises moving data from legacy systems, sets rules for missing data and cleans inaccurate data first. The QA team acts later, in testing."
  }
];
