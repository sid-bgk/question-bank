import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Building a Hosted EDI Service for Fresh-Produce Distributors at Harrowfield Consulting",
    "description": "Harrowfield Consulting is a privately held firm of about 55 consultants. Fifteen years ago it built FreshLine, an order-entry, warehousing and inventory package used by 40 fresh-produce distributors. These distributors traditionally took orders by phone and on paper.\n\nTwo large supermarket chains have now told their produce suppliers that all purchase orders and invoices must be exchanged electronically within six months. Until now Harrowfield has written a separate conversion program for each distributor, and each distributor has had to sign a contract with a third-party network that collects EDI documents in electronic mailboxes and forwards them to the supermarkets. This costs each distributor a monthly fee plus a charge per thousand characters sent.\n\nHarrowfield's project manager, Ravi Menon, proposes a shared service: distributors would upload flat files of invoices to a Harrowfield server, where one translator would map their fields (names, part numbers, quantities, amounts) into the standard format each supermarket expects, wrap the documents in batches and route them to the right trading partner. Ravi estimates that a paper invoice costs a distributor about Rs. 400 to handle manually, against about Rs. 40 electronically.\n\nThe firm's president is doubtful: Harrowfield earns its money from consulting, the sales team dislikes the low price, and he has given the project only three months to start earning revenue. In the first trial, one supermarket rejected 12% of the invoices because the delivery-date field was missing or placed in the wrong position.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "The distributors currently contract with a third-party network that collects EDI documents in electronic mailboxes and forwards them to the supermarkets. Which category of EDI connection is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Value-added network (VAN)",
          "Trading partner agreement (TPA)",
          "Applicability Statement 2 (AS2)",
          "Point-to-point direct connection"
        ],
        "answer": "Value-added network (VAN)",
        "explanation": "A **value-added network** is a third-party network that uses a mail boxing paradigm to handle data transfer. A point-to-point connection links the two companies' systems directly over the internet with no intermediary."
      },
      {
        "question": "Ravi's translator would convert each distributor's fields, such as names, part numbers, quantities and amounts, into the standard format each supermarket expects. Which EDI implementation element is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Translation or mapping software",
          "Batch enveloping and de-enveloping",
          "Message rerouting mechanism",
          "Trading partner agreement"
        ],
        "answer": "Translation or mapping software",
        "explanation": "**Translation or mapping software** maps data like names, part numbers and quantities from the forms used by business applications into the forms of standardised documents, and back. Enveloping only wraps and unwraps batches of transactions."
      },
      {
        "question": "In the trial, one supermarket rejected 12% of invoices because the delivery-date field was missing or in the wrong position. Which explanation best accounts for the rejections?",
        "codeBlock": "",
        "language": "",
        "options": [
          "EDI translators accept any layout as long as the sender ID is present",
          "EDI messages can only be transmitted through a value-added network",
          "EDI standards specify where each item of information sits and in what sequence",
          "EDI documents cannot carry dates and must be sent with paper copies"
        ],
        "answer": "EDI standards specify where each item of information sits and in what sequence",
        "explanation": "**EDI standards** specify the location of information in a document and its sequence, so a document with a missing or misplaced field may not be processed properly. This is why data-quality governance is essential."
      },
      {
        "question": "Harrowfield later wants distributors to send documents directly to the supermarkets over the internet instead of through a third-party network. Which of the following is an internet transmission protocol used for EDI?",
        "codeBlock": "",
        "language": "",
        "options": [
          "TRADACOMS",
          "AS2",
          "ODETTE",
          "GS1"
        ],
        "answer": "AS2",
        "explanation": "**Applicability Statement 2 (AS2)**, a protocol based on HTTPS, is one of the internet transmission protocols for EDI, along with SFTP and SOAP. ODETTE, TRADACOMS and GS1 are organisations that define EDI message standards."
      },
      {
        "question": "Before connecting each distributor to a supermarket, Ravi wants a document that clarifies terms and conditions, sets standards for business documentation and defines the communication procedures between the two parties. What is this document called?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Trading partner agreement",
          "Envelope header",
          "Bill of materials",
          "Master production schedule"
        ],
        "answer": "Trading partner agreement",
        "explanation": "A **trading partner agreement (TPA)** clarifies terms and conditions, establishes standards for business documentation and defines communications and business procedures between trade partners."
      }
    ],
    "briefs": [
      {
        "question": "Ravi must convince the doubtful president and the distributors. Explain the benefits of EDI that Harrowfield's shared service would bring to the distributors, and the implementation difficulties it must plan for.",
        "answer": "Electronic Data Interchange (EDI) replaces paper documents such as invoices and purchase orders with a standardised electronic format exchanged directly between companies. For Harrowfield's produce distributors, who must go paperless to keep their supermarket customers, the shared service turns a compliance demand into an operational gain, but only if the implementation difficulties are managed.\n\n### Benefits for the distributors\n1. **Time and money savings.** EDI automates processes previously carried out manually with paper. Ravi's estimate of Rs. 400 for a manual invoice against about Rs. 40 electronically reflects this saving.\n2. **Efficiency and productivity.** More business documents are processed in less time with greater accuracy, which matters for distributors handling daily perishable orders.\n3. **Fewer errors.** EDI's stringent standards make sure data is properly prepared before it enters corporate processes or applications, removing the risk of costly mistakes caused by human processing.\n4. **Traceability and reporting.** Electronic documents can be connected to other IT systems such as FreshLine, improving data collection, visibility and analysis.\n5. **Customer satisfaction.** Transactions are executed effectively and products are delivered quickly and dependably, which is what the supermarkets demand.\n\nEDI also gives smaller enterprises better opportunities to integrate with larger firms that have substantial resources and influence, which is exactly the position of the distributors relative to the supermarket chains.\n\n### Implementation difficulties\n- **Changing rules and standards.** The service must stay compatible with ever-changing regulations and standards.\n- **Partner-specific formats.** Each business partner in a B2B network may have its own criteria; even when two parties agree on the document, their formatting requirements may differ. Harrowfield's translator must handle these variations for each supermarket.\n- **Data quality.** The 12% rejection rate in the trial shows that missing or misplaced fields stop documents being processed, so data-quality governance is required.\n- **Required capabilities.** Agreement on document formats, secure transmission, and the necessary hardware and software must be in place.\n\nThe complexity of these requirements is why many businesses outsource EDI management, which is the argument for distributors to use Harrowfield's hosted service rather than build their own.\n\nThe service is therefore worth pursuing if Harrowfield invests in data-quality checks and partner-specific mapping from the start.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Describe the technical components Harrowfield's hosted EDI service must include, from receiving a distributor's flat file to delivering a valid document to the right supermarket. Relate each component to the case.",
        "answer": "A successful EDI implementation, whether in-house or outsourced, depends on agreement on document formats, a means of secure transmission and the necessary hardware and software. Harrowfield's service sits between 40 distributors and several supermarkets, so it needs each of the following components working together.\n\n### 1. Translation or mapping software\nThis software maps data such as names, addresses, currency amounts, part numbers and quantities from the forms used by business applications into those used by standardised documents, and back. In the case, it converts FreshLine flat files into the format each supermarket expects, replacing the separate conversion program Harrowfield previously wrote for each distributor.\n\n### 2. Batch enveloping and de-enveloping\nEnvelopes organise data and carry the sender's and recipient's addresses. Enveloping lets senders and receivers wrap and unwrap transactions so that EDI messages can be sent in large batches, which suits a distributor uploading a day's invoices at once. After de-enveloping, transactions can be assigned to a trade partner's departments or split into groups.\n\n### 3. Message rerouting mechanisms\nOnce a message is de-encapsulated, routing mechanisms sort the messages into groups and deliver them to the right recipients. Message transformation may be needed so the message arrives in the format required at its destination. This replaces the forwarding role the third-party network currently performs.\n\n### 4. Secure transmission\nThe service may use point-to-point connections over the internet with protocols such as SFTP, AS2 (based on HTTPS) or SOAP, instead of a value-added network that uses a mailbox model.\n\n### 5. Standards and data quality\nEDI message standards, defined by bodies such as ASC X12, specify the location and sequence of information. The trial rejections show that the translator must validate fields like the delivery date before sending.\n\n### 6. Trading partner agreements\nA TPA with each supermarket clarifies terms and conditions, sets documentation standards and defines communication procedures.\n\n| Component | Role in the case |\n|---|---|\n| Mapping software | FreshLine file to supermarket format |\n| Enveloping | Batch upload of invoices |\n| Routing | Correct supermarket receives each document |\n| TPA | Agreed rules per supermarket |\n\nTogether these components let one shared service replace dozens of custom conversion programs.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Reengineering Order Fulfilment and Material Planning at Kestrel Pumps",
    "description": "Kestrel Pumps Pvt. Ltd. manufactures 12 models of agricultural water pumps in two plants and employs 420 people. Each pump is assembled from 60 to 90 components, some made in-house and some bought from 35 suppliers.\n\nOver the last two years the managing director, Anita Rao, has seen several warning signs. Customer complaints and refund requests have risen by 30%, finished-goods and component stock has grown by 25% while profitability has fallen, and only 70% of orders are shipped on the promised date. When the senior stores clerk went on leave in March, nobody could say which components were on order.\n\nEach department runs its own system: sales uses spreadsheets, stores keeps a separate stock register, production plans from a whiteboard, and accounts has a standalone package. The same customer order is typed in four times, and stock records often show more components than are physically on the shelves. Sales staff cannot see a customer's past purchases when the customer calls.\n\nAnita has formed a team to redesign the order-to-delivery process and then implement an ERP system with an MRP-based production planning module, an integrated CRM module and OLAP reporting. The head of sales wants to analyse sales by region, pump model and quarter, and drill down from yearly totals to individual months. Some supervisors fear job losses and are resisting the project.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Kestrel's rising complaints and refunds, growing inventory, falling profitability and late orders, together with disorder when an experienced clerk went on leave, most directly indicate which of the following?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The company needs only a new data warehouse",
          "The MRP system has been running correctly",
          "It could be time to start a BPR project",
          "The company should move to a buyer's market"
        ],
        "answer": "It could be time to start a BPR project",
        "explanation": "Growing complaints and refunds, falling profitability, growing inventory, late orders and disorder when experienced staff take leave are all listed as **signs that it could be time to start a BPR project**."
      },
      {
        "question": "After choosing the order-to-delivery process, Kestrel's team builds a high-level baseline model of the process in its AS-IS condition and uses activity-based costing because cost reduction is the main goal. Which phase of the BPR methodology is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Evaluating",
          "Visioning",
          "Analysing",
          "Redesigning"
        ],
        "answer": "Analysing",
        "explanation": "In the **Analysing** phase the team carries out a first investigation, creates an AS-IS baseline model and uses activity-based costing when cost reduction is the aim. Redesigning comes next and develops new alternative processes."
      },
      {
        "question": "For the new MRP module to calculate which pump components are needed, in what quantity and when, which three records must Kestrel maintain accurately?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Master production schedule, inventory records and bill of materials",
          "Customer profiles, lead lists and sales pipeline",
          "Supplier quotations, freight bills and tax returns",
          "Sales invoices, payroll register and general ledger"
        ],
        "answer": "Master production schedule, inventory records and bill of materials",
        "explanation": "MRP uses the **master production schedule, inventory data and the bill of materials** to determine material requirements; if data is missing from these three records it cannot define the build timetable or needed materials."
      },
      {
        "question": "Kestrel's stock records often show more components than are actually on the shelves. If this continues after MRP is implemented, what is the most likely result?",
        "codeBlock": "",
        "language": "",
        "options": [
          "MRP will detect and correct the stock figures automatically",
          "Planning will be inaccurate and production schedules will slip",
          "Lead times from vendors will become shorter",
          "Carrying costs will fall because less stock is ordered"
        ],
        "answer": "Planning will be inaccurate and production schedules will slip",
        "explanation": "MRP planning is **only as good as the data entered**; inconsistent store records, such as listed stock exceeding actual stock, make it hard to keep the correct timetable and incorrect inputs cause manufacturing and shipping delays."
      },
      {
        "question": "The head of sales wants to analyse sales by region, pump model and quarter, and drill down from yearly totals to monthly figures without asking a programmer. Which technology best meets this need?",
        "codeBlock": "",
        "language": "",
        "options": [
          "OLAP",
          "EDI",
          "BPR",
          "MIS"
        ],
        "answer": "OLAP",
        "explanation": "**OLAP** gives multidimensional, ad hoc analysis of records across several dimensions, with roll-up and drill-down operations. EDI exchanges documents between companies and does not analyse data."
      }
    ],
    "briefs": [
      {
        "question": "Recommend how Kestrel's team should carry out the reengineering of its order-to-delivery process using the BPR methodology, and explain how it should handle the supervisors' resistance.",
        "answer": "Business process reengineering is the complete redesign of company processes to achieve large gains in quality, cost, service and speed. Kestrel's problems are spread across sales, stores, production and accounts, so it should follow a structured BPR methodology rather than patch individual departments.\n\n### Recommended phases\n1. **Visioning.** Anita should develop a new common vision with employee input, build a reengineering commitment across the organisation and present a business case for action, using figures such as the 30% rise in complaints and 70% on-time shipping.\n2. **Identifying.** Create a high-level process map based on the value chain model to show how processes depend on each other, choose the processes to reengineer (order-to-delivery first), name the process owners and set priorities.\n3. **Analysing.** Carry out a first investigation, build an AS-IS baseline model of the current process, use activity-based costing because cost reduction matters, and track key metrics such as order cycle time for benchmarking.\n4. **Redesigning.** Think beyond the box, examine enabling technologies such as ERP, and streamline, parallelise, merge or delete sub-processes. Typing each order four times is an obvious candidate for deletion.\n5. **Evaluating.** Set standards for assessing alternatives, calculate costs, benefits and risks of each design, and choose one.\n6. **Implementing.** Put the redesigned process into action; execution is as important as redesign.\n7. **Improving.** Process owners monitor performance indicators and apply continuous process improvement.\n\n### Guiding principles for Kestrel\n- Focus on customer-facing procedures and support front-line staff.\n- Do not simply automate existing processes; use IT to make new ones possible.\n- Use tried-and-true tools; many BPR projects fail because no suitable process is followed.\n\n### Handling resistance\nResistance to drastic change is the most challenging problem a BPR team faces, and job losses are listed among BPR's challenges. The project should therefore be managed as a **planned change**. Stakeholders' interests must be considered from the start to mobilise support and reduce resistance. The team should identify problems affecting all stakeholders, always explain the reasons for the change, and use a team strategy to encourage engagement. Steadfast support from management, starting with Anita, must be visible throughout.\n\nFollowing these phases gives Kestrel a controlled path from today's fragmented process to a redesigned one ready for ERP.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain how an ERP system with integrated MRP, CRM and supply chain functions would solve Kestrel's specific problems. Refer to ERP characteristics and components in your answer.",
        "answer": "An ERP system is a business software suite that integrates all departments and functions of an organisation. At Kestrel, four separate systems (spreadsheets, a stock register, a whiteboard and an accounts package) cause duplicate data entry, inaccurate stock and poor visibility. ERP addresses each of these through its characteristics and components.\n\n### 1. Central common database: one entry, shared by all\nIn ERP, data is entered and saved once and used concurrently by all departments, which prevents data-entry mistakes. The customer order typed four times at Kestrel would be entered once and flow to stores, production and accounts.\n\n### 2. Modular design\nModules for manufacturing, finance, accounting and distribution each handle one department's duties but are connected so data flows continuously between them, giving operational transparency.\n\n### 3. MRP-based production planning\nMRP determines what materials are required, how many and when, using the master production schedule, inventory records and bill of materials. It reduces unnecessary inventory, cuts production and delivery lead times and supports realistic delivery commitments, addressing Kestrel's 25% stock growth and 70% on-time shipping. Accurate stock records are essential, because planning is only as good as the data entered.\n\n### 4. Supply chain and inventory management\nThe SCM component compares vendors on cost, quantity and delivery time and places orders for essential materials before stock falls below a threshold. Inventory tracking reduces manual control, so no one depends on a single stores clerk to know what is on order.\n\n### 5. Integrated CRM\nThe CRM module stores customer details, purchase history and previous conversations, so any sales person who takes a call knows the customer's history. Integrated CRM lets users view purchase history and customer information in the same system.\n\n### 6. Automatic generation of information and visibility\nERP dashboards display key performance indicators and highlight anomalies, and jobs are tracked from enquiry to invoice, ending Kestrel's lack of shop-floor visibility.\n\n| Kestrel problem | ERP feature |\n|---|---|\n| Order typed four times | Central common database |\n| Excess stock, late orders | MRP planning |\n| Unknown orders when clerk absent | SCM and inventory tracking |\n| No customer history | Integrated CRM |\n\nERP therefore replaces Kestrel's fragmented systems with one integrated source of accurate information.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
