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
  }
];
