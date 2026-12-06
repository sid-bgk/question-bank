import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Choosing and Proving an ERP for a Three-Campus Engineering Institute",
    "description": "Northbridge Institute of Technology has three campuses, about 9,000 students and 700 staff. Finance, HR, admissions and examinations each run on a separate database, updated in batches, and a consolidated fee or staffing report takes weeks to prepare. Staff at the two satellite campuses, and faculty working from home, cannot reach any of these systems. Over the next five years the institute plans to add hostel, library, alumni and online course services, and its single central server already slows down badly during the admission season. The governing council has said it is not yet willing to let a third party store and manage all student and staff data.\n\nA selection committee made up of the registrar, the finance officer and the head of IT has shortlisted two vendors. Vendor A offers a generic ERP with the lowest licence cost; it is strong in accounting and finance but has almost no education-specific features, and its sales team admits that many add-ons and integrations would be needed. Vendor B offers a vanilla ERP for higher education whose standard modules match about 80% of Northbridge's processes; it is configured through tables, and Vendor B recommends minimal customisation.\n\nBefore buying, the committee wants each vendor to run a proof of concept covering every process of the admissions department, so that it can compare the two products against the same scenario. It also plans to invite admissions clerks and faculty, not only senior officers, to take part in the test case.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Northbridge's first requirement is that staff at the satellite campuses and faculty at home can use the ERP. Which ERP architecture is designed mainly to meet this need?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Three-tier architecture",
          "Two-tier client/server architecture",
          "Cloud computing architecture",
          "Web-based architecture"
        ],
        "answer": "Web-based architecture",
        "explanation": "The **web-based architecture** has the primary objective of giving distant users access, splitting presentation into web services and web browsers. Cloud computing also conflicts with the council's refusal to let a third party hold its data."
      },
      {
        "question": "As Northbridge adds hostel, library, alumni and online course services, its single server may not cope with the transaction volume. Which architecture handles this by launching a system for each service and promoting reuse of existing services?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Service-oriented architecture (SOA)",
          "Web-enabled architecture",
          "Web-based architecture",
          "Three-tier architecture"
        ],
        "answer": "Service-oriented architecture (SOA)",
        "explanation": "In **SOA**, when an institute's services grow beyond what a single system can handle, a system is launched for each service, and existing services can be reused. Web-based and three-tier designs still rely on one application and database layer."
      },
      {
        "question": "Northbridge's committee asks each vendor to run a proof of concept covering every process of the admissions department only, to save time. Which POC strategy is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Enterprise Wide POC",
          "Module Specific POC",
          "Division Level POC",
          "Suite Specific POC"
        ],
        "answer": "Division Level POC",
        "explanation": "A **Division Level POC** is created for one of the client's divisions or departments to save time. A Module Specific POC would cover a single module rather than a whole department."
      },
      {
        "question": "Vendor A's generic ERP has the lowest licence cost. What is the main long-term risk of choosing it for a specialised user such as Northbridge?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Heavy dependence on a single service registry",
          "Many modifications and add-ons that raise cost and risk",
          "Too much industry-specific functionality to configure",
          "Inability to handle accounting and finance work"
        ],
        "answer": "Many modifications and add-ons that raise cost and risk",
        "explanation": "A **generic ERP** may be cheaper to implement but has little capability for specialised sectors, so it needs **many modifications, integrations and add-ons**, which raises cost and risk. Accounting and finance are in fact its strength."
      },
      {
        "question": "The committee invites admissions clerks and faculty, not only senior officers, to take part in the POC test case. What is the main benefit of doing this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It gets future users on board and avoids issues once the tool is live",
          "It removes the need for end-user training after the system goes live",
          "It lets the vendors skip the customised demonstration of their software",
          "It allows the committee to compare vendors without drawing up a shortlist"
        ],
        "answer": "It gets future users on board and avoids issues once the tool is live",
        "explanation": "Every employee will use the ERP daily, so asking them to **participate in the test case** gets them on board, avoids issues once the tool is operational and brings insights into ergonomics and usability."
      }
    ],
    "briefs": [
      {
        "question": "Recommend an ERP architecture for Northbridge both for its present needs and for its five-year growth plan. Compare the three-tier, web-based, service-oriented and cloud computing architectures, and justify your recommendation.",
        "answer": "Northbridge needs an architecture that serves its three campuses now and its new services later. ERP architecture should be able to incorporate evolving technologies and be extensible and maintainable to meet future requirements. The module describes four architecture types.\n\n### Three-tier architecture\nA scaling up of the two-tier client/server design, with presentation, application and database layers. The client no longer talks to the database directly; logic and business rules sit in the application layer, so users can work on less powerful devices. It does not by itself address remote access.\n\n### Web-based architecture\nIts primary objective is to give distant users access. It keeps the application and database layers but divides the presentation layer into web services and web browsers to support mobility over the internet. Many institutions skip it at first because external access is not needed, but as they expand remote access becomes necessary. An architecture modified later to become web-enabled tends to reduce the capability and functionality of remote systems.\n\n### Service-oriented architecture (SOA)\nSOA is not tied to a specific technology or networking approach. As institutes grow, a single system may not handle the volume of transactions, so a system is launched for each service. SOA lets organisations alter and personalise the ERP quickly and reuse existing services, with XML standardising communication. Its drawbacks are a very high initial cost, overhead from checking input parameters on every call, and complex service management.\n\n### Cloud computing architecture\nCloud computing is growing in popularity, but it is unclear whether a reputable institution would entrust a third party to store and manage all its data, which is exactly the concern of Northbridge's council.\n\n| Architecture | Fit for Northbridge |\n|---|---|\n| Three-tier | Provides the base layers, no remote focus |\n| Web-based | Meets campus and home access now |\n| SOA | Meets growth in services and load |\n| Cloud | Blocked by the data-custody concern |\n\n### Recommendation\nNorthbridge should build on a **web-based** design from the start rather than converting later, because a web-enabled retrofit reduces remote capability. As hostel, library, alumni and online course services are added and admission-season load grows, it should move toward **SOA**, so each service runs on its own system and can be reused, and it should budget for SOA's high initial cost. Cloud computing should wait until the council accepts third-party storage of its data.\n\nThis path meets today's access need and leaves room for the institute's planned growth.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Northbridge must choose between Vendor A's generic ERP and Vendor B's vanilla ERP. Advise the selection committee: explain the advantages and drawbacks of a vanilla ERP, the factors the institute must manage if it chooses one, and give your recommendation.",
        "answer": "Northbridge's choice is between a low-cost **generic ERP** and a **vanilla ERP** whose standard modules fit about 80% of its processes. The decision affects both cost and how much the institute must change its own ways of working.\n\n### Risks of the generic ERP (Vendor A)\nGeneric systems serve many sectors and mainly handle accounting and finance, with limited operational functionality. They may be cheaper to implement but can cost more in the long run, because specialised needs require many modifications, integrations and add-ons, which raises cost and risk. Implementation is also costly because developers must first learn the business.\n\n### What a vanilla ERP offers (Vendor B)\nVanilla ERP installs conventional modules for basic business operations, with minimal or no changes to the core code design. It follows the 80-20 rule: about 80% of procedures are the same for most firms, so customisation should be limited to the remaining 20% or less.\n\n| Advantages | Drawbacks |\n|---|---|\n| Less time and money to implement | Rivals can copy ideas, limiting innovation |\n| Less dependence on the vendor | May not work with current systems |\n| Lower total cost of ownership | Later change requests can be expensive |\n| Smoother upgrades, easy maintenance | Rigid and hard to adapt |\n| Fewer change management difficulties | Needs extra work from local staff |\n\n### Factors Northbridge must manage\n- **Strategy**: a change management system, because processes must be mapped so the basic ERP can support them; a solid implementation team; user participation; and a project champion.\n- **Business alignment**: choose the product whose standard modules best match its processes, weigh strategic and financial effects, understand the culture, since user resistance is a more common obstacle than technology, and assess its capacity for process change.\n- **Customisation**: measures to keep customisation minimal so updates are cheaper, persuading users that the standard system needs no customisation, and setting up configuration tables and modules to the project's requirements.\n\n### Recommendation\nVendor B suits Northbridge better. The 80% fit means customisation can stay within the 20% band, its lower total cost of ownership protects a limited budget, and lower vendor dependence reduces the threat to continuity. Vendor A's low licence price would probably be offset by the add-ons needed for education-specific work. Northbridge must, however, prepare staff for process changes and resist pressure for extra customisation.\n\nA vanilla ERP is the safer long-term choice if Northbridge adapts its processes to the standard modules.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Replacing an Unreliable Legacy Suite at a Fast-Growing Router Maker",
    "description": "Kestrel Networks makes network routers and has been growing at about 80% a year. Its order entry, manufacturing and finance run on an ageing UNIX-based software suite that suffers frequent outages; the worst one almost shut the company down for two days. Until now each department head has decided independently what to change in their own IT systems, and systems were fixed only when something broke.\n\nAfter the outage, the CFO, Arun Mehta, sets up a selection team of about 20 people: staff from several departments plus an external consulting partner with ERP experience. The team visits other firms, issues a request for proposal (RFP), gives vendors two weeks to reply and invites the shortlisted vendors to a three-day software demonstration. It picks a vendor that is strong in manufacturing, has its head office close to Kestrel's and is keen to work closely with Kestrel, even though another bidder has a bigger global brand.\n\nManagement then decides that every department will start using the new ERP on one live date, nine months away. The budget is fixed at $15 million without a detailed financial study and with no contingency. To save time, a configuration workshop for 40 people is squeezed into two days, and application training for the deployment team is cut from five days to two long days. Two months into design, the team realises that far more customisation is needed than planned. Kestrel also has to pay for temporary staff to replace the senior employees it moved onto the project, a cost that was never budgeted. No one has been formally named as accountable for the project, and the roles of the people involved have not been written down.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Kestrel plans for every department to start using the new ERP on one live date. Which implementation approach is this, and what is its main risk?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Parallel, because two systems must be run and maintained together",
          "Phased, because the rollout takes longer to finish across all sites",
          "Big bang, because the old system must keep running alongside it",
          "Big bang, because errors can affect the whole company's operations"
        ],
        "answer": "Big bang, because errors can affect the whole company's operations",
        "explanation": "A single-date, company-wide rollout is the **big bang** approach; because everything goes live at once, errors can affect the entire company. Running the old system alongside is a feature of the parallel approach, not big bang."
      },
      {
        "question": "Kestrel's ERP budget of $15 million includes no contingency. Following recommended ERP implementation best practice, what is the minimum contingency it should have set aside?",
        "codeBlock": "",
        "language": "",
        "options": [
          "$0.75 million",
          "$3.75 million",
          "$1.5 million",
          "$7.5 million"
        ],
        "answer": "$3.75 million",
        "explanation": "Best practice is a budget contingency of **at least 25%** for unforeseen expenses: 25% of $15 million is **$3.75 million**. The unbudgeted temporary staff costs are exactly the kind of expense it covers."
      },
      {
        "question": "Kestrel chose a vendor with a nearby office that was keen to work closely with it, over a bidder with a bigger global brand. Which principle of ERP supplier choice supports this decision?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The lowest licence price should decide the choice between ERP suppliers",
          "Global coverage of a supplier matters more than its closeness to the client",
          "A well-known brand name is the best guide to a reliable ERP supplier",
          "Closeness and willingness to engage matter more than name and global coverage"
        ],
        "answer": "Closeness and willingness to engage matter more than name and global coverage",
        "explanation": "The **closeness, approachability and desire** of the supplier to work on the client's problems are more significant than the ERP name and **worldwide coverage**, so the brand-based options are wrong."
      },
      {
        "question": "Two months into design, Kestrel finds it needs far more customisation than planned. Under the vanilla ERP approach, how much of the system is it considered wise to customise?",
        "codeBlock": "",
        "language": "",
        "options": [
          "20% or less",
          "About 50%",
          "Between 30% and 40%",
          "80% or more"
        ],
        "answer": "20% or less",
        "explanation": "Vanilla ERPs follow the **80-20 rule**: about 80% of functionality fits most firms, so customisation should be limited to the remaining **20% or less**. Going beyond this raises upgrade costs and vendor dependence."
      },
      {
        "question": "Kestrel decides that its COO will not configure the system but will be accountable for making sure the team meets the firm's goals, and will link the core team with the senior executives' committee. Which role is the COO taking?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Project manager",
          "Super user",
          "Report writer",
          "Project champion"
        ],
        "answer": "Project champion",
        "explanation": "The **project owner or project champion** is not directly involved in implementation but is responsible for the team achieving the firm's goals and can act as **liaison** between the core team and top management. The project manager runs every phase day to day."
      }
    ],
    "briefs": [
      {
        "question": "Kestrel chose to go live in every department at once within nine months. Compare the big bang, phased and parallel implementation approaches, and recommend which one Kestrel should have used, justifying your choice with the facts of the case.",
        "answer": "Kestrel's plan to switch every department to the new ERP on a single date is a **big bang** rollout. The three main methods for implementing ERP are big bang, phased and parallel, and each has its own benefits and drawbacks that must be matched to the firm's situation.\n\n### Big bang\nThe software is rolled out across the whole organisation at the same time, so every department uses it from the live date. Because release happens on a specific day, it needs careful preparation, and there is heavy pressure to work accurately since errors can affect the entire company's operations. Kestrel's preparation was weak: a 40-person configuration workshop squeezed into two days, training cut from five days to two, and extra customisation discovered only after design had started.\n\n### Phased\nThe system is implemented for a subset of business processes at a time, organised by company division, geographical area or manufacturing site. It takes longer but is safer than big bang, because a mistake does not have a widespread impact on the business, and the implementation team is less stressed. It also gives freedom to test individual ERP components as they come online.\n\n### Parallel\nThe new ERP runs while the existing software continues to function, so the firm can fall back on the old system if the new one fails catastrophically. This lowers implementation risk and the chance of data loss, but running two systems creates technical challenges and needs implementation and IT expertise throughout, which raises the cost.\n\n| Approach | How it goes live | Main drawback |\n|---|---|---|\n| Big bang | All departments on one date | Errors hit the whole company |\n| Phased | One division, site or process at a time | Takes longer |\n| Parallel | New and old systems run together | Higher cost, technical challenges |\n\n### Recommendation\nA **phased** rollout, site by site or process by process, suits Kestrel best. Parallel running would mean keeping the unreliable UNIX suite alive, the very system that nearly shut the company down, while paying to run two systems. Big bang put all the risk on one date for a project whose preparation had been compressed. A first phase would have exposed the extra customisation needs before they reached every department, and the lower pressure would have helped a team already working with shortened training. The price is a longer overall timeline than nine months, which management would have to accept.\n\nPhasing trades speed for contained risk, which fits Kestrel's rushed preparation.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "No one at Kestrel has been formally made accountable for the ERP project and the roles have not been defined. Design an ERP implementation team structure for Kestrel, describing each role and its responsibilities and showing how the structure would address problems in the case.",
        "answer": "The ERP project team is the most important success factor and can decide whether a project succeeds or fails. A large, multi-department firm such as Kestrel should include an executive steering committee, a project owner and a core implementation group, with roles shown on an organisational chart.\n\n### 1. Project oversight (steering) committee\nSenior executives and decision-makers such as the CEO, COO, CFO and vice-presidents monitor the overall implementation. They are not directly involved in the work, but they receive regular updates from the project team and provide the assistance and resources needed to finish.\n\n### 2. Project owner or project champion\nOne senior person, for example the CFO Arun Mehta, is accountable for ensuring the team achieves the firm's goals. The owner helps the team deal with unexpected problems and acts as liaison between the core team and top management.\n\n### 3. Core implementation team\nThis group organises and implements the ERP and works directly with departments and staff.\n- **Project manager**: defines objectives and scope with the owner or committee, selects team members, compares and selects vendors, creates the project plan, updates the owner and keeps the project on schedule. If Kestrel has several sites, each site team gets its own supervisor under one overall project manager.\n- **Super users**: staff given extensive training on the system's features. A large firm needs one per department to advise on using the system and help train end users.\n- **Functional team members**: department leaders, managers and supervisors from finance, HR and operations. They define requirements for their own areas, make sure the ERP supports their processes and train staff in their departments.\n- **Report writer**: reviews existing report processes and builds new ones on the ERP's central database.\n\n### How the structure fixes Kestrel's problems\n| Problem in the case | Role that addresses it |\n|---|---|\n| Departments acted independently on IT | Steering committee and project owner give one direction |\n| No one accountable | Project owner answers for results |\n| Training cut to two days | Super users and functional members train each department |\n| Customisation found late | Functional members define requirements for their areas |\n\n### Designing the structure\nThe organisational chart shows authority and reduces the ambiguity common at project start. The structure should be neither too stiff nor too loose, and should promote teamwork while minimising overlaps and duplicated effort.\n\nA defined structure gives Kestrel one accountable owner and trained people in every department.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
