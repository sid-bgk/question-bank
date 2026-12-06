import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A manufacturing enterprise moves its servers and data centre operations to a cloud provider. Which advantage does this outsourcing of computing infrastructure mainly give the enterprise?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It can concentrate on its core skills with more efficiency",
      "It no longer needs any network connection to reach its data",
      "It can stop paying for the computing resources it actually uses",
      "It gains complete physical control over the provider's datacenters"
    ],
    "answer": "It can concentrate on its core skills with more efficiency",
    "explanation": "Cloud computing lets enterprise firms **outsource computing infrastructure** so that they can **concentrate on their core skills** more efficiently. Resources are still paid for on a pay-per-use basis."
  },
  {
    "question": "Why is the Internet frequently depicted as a cloud in network diagrams?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It marks the part of the network that is owned by the customer",
      "It indicates that Internet services are available only to large enterprises",
      "It highlights the Internet's enormous reach while reducing its complexity",
      "It shows that Internet data is stored in a single central location"
    ],
    "answer": "It highlights the Internet's enormous reach while reducing its complexity",
    "explanation": "The **cloud** symbol hides the numerous network connections and computer systems behind Internet services, highlighting the Internet's **enormous reach** while **reducing its complexity**."
  },
  {
    "question": "A finance manager notes that since moving to an enterprise cloud, the company's IT costs have become lower, simpler to estimate and more predictable. Which feature of the enterprise cloud mainly explains this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Non-disruptive recovery testing and managed failover after a disaster",
      "Dynamic scaling that lowers the obstacles to testing new services",
      "System-wide identity and access management across the entire network",
      "Pay-as-you-go pricing with no need to buy servers or lease a data centre"
    ],
    "answer": "Pay-as-you-go pricing with no need to buy servers or lease a data centre",
    "explanation": "The **cost savings** impetus comes from **pay-as-you-go pricing** and from avoiding upfront spending on servers, data centres and physical infrastructure, which makes IT costs lower and more predictable. The other options describe the security, disaster recovery and flexibility impetuses."
  },
  {
    "question": "A company wants to try out a new service without a large capital outlay, and to grow or shrink its resource use depending on how the trial goes. Which reason for choosing the enterprise cloud matches this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Business resilience and disaster recovery",
      "Flexibility and innovation",
      "Data governance and auditing",
      "Security"
    ],
    "answer": "Flexibility and innovation",
    "explanation": "Under **flexibility and innovation**, businesses scale resource consumption up or down as needed, which reduces obstacles to innovation and the upfront capital cost of testing a new service."
  },
  {
    "question": "When can true Database as a Service (DBaaS) be said to have been attained?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When application developers merely invoke database services and the database is taken care of",
      "When a database administrator is hired to maintain the database on the provider's servers",
      "When application developers install and tune their preferred database instance in the cloud",
      "When the database runs on the organisation's own hardware but is reached over the Internet"
    ],
    "answer": "When application developers merely invoke database services and the database is taken care of",
    "explanation": "True **DBaaS** frees the application team from routine database management: developers only **invoke database services**, and scaling, maintenance, upgrades, backups and server failure are handled for them."
  },
  {
    "question": "A DBaaS customer's database has a limit on connections and peak CPU usage to meet the QoS terms of its service level agreement. Demand rises past this limit. How does a DBaaS respond?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It automatically adds a new database instance to share the load",
      "It schedules the extra requests as a nightly batch process",
      "It asks the application developer to tune the queries manually",
      "It rejects new connections until the customer upgrades the plan"
    ],
    "answer": "It automatically adds a new database instance to share the load",
    "explanation": "Elastic scale-out is automated by business rules: when the SLA-based limit is exceeded, the DBaaS **automatically adds a new database instance** to share the load."
  },
  {
    "question": "A development team uses a cloud database service offered by a PaaS company. Which task remains the team's responsibility rather than the cloud provider's?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Database backup",
      "Managing the logs",
      "Database recovery",
      "Query optimization"
    ],
    "answer": "Query optimization",
    "explanation": "The provider handles **physical** administration such as backup, recovery and managing the logs, while the developer remains in charge of **logical** administration, including table tuning and **query optimization**."
  },
  {
    "question": "Why are people costs expected to dominate the cost of traditional database solutions in the future?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hardware prices are expected to rise faster than salaries of administrators",
      "Technology, software and network costs are expected to fall, but people costs are not",
      "Network connectivity can no longer be purchased by individual enterprises",
      "Database products are becoming free, so only cloud fees remain to be paid"
    ],
    "answer": "Technology, software and network costs are expected to fall, but people costs are not",
    "explanation": "While the costs of **technology, software and networks** are anticipated to decrease, the **costs of people** do not, so they will most likely dominate computing solution costs."
  },
  {
    "question": "A large corporation runs several individual databases across its departments and wants to move them to a cloud database offering. Which DBaaS deployment use-case fits this situation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Handing them to a third-party testing service with its own tools",
      "Keeping each database on a dedicated server in a departmental data centre",
      "Outsourcing them to a public cloud provider serving many small businesses",
      "Transferring the databases to the organisation's private cloud"
    ],
    "answer": "Transferring the databases to the organisation's private cloud",
    "explanation": "The first DBaaS use-case is a **single huge corporation** with several individual databases moved to the organisation's **private cloud**; the public-cloud use-case is for small and medium-sized organisations."
  },
  {
    "question": "Why is elasticity, the capacity to adapt to changing workloads, an essential requirement of a true DBaaS offering?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It lets each user choose a different database product for every application",
      "It removes the need for any security and privacy guarantees from the provider",
      "It meets user SLAs while lowering infrastructure, power and administration costs for the provider",
      "It allows the developer to take over backup and recovery from the provider"
    ],
    "answer": "It meets user SLAs while lowering infrastructure, power and administration costs for the provider",
    "explanation": "**Elasticity** is essential to meet user **SLAs** while lowering infrastructure, power and administration costs for the cloud provider."
  },
  {
    "question": "Why are private clouds described as preferable to public clouds for supplying database services?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They let a single provider serve a large number of small and medium-sized businesses",
      "They always come with strong availability SLAs written by an outside provider",
      "They give IT departments entire control over performance and availability service levels and data governance",
      "They remove the need to consolidate servers, storage and database workloads"
    ],
    "answer": "They give IT departments entire control over performance and availability service levels and data governance",
    "explanation": "Public clouds carry significant data security hazards and often provide little or no availability or performance SLAs, whereas **private clouds** give IT departments **entire control** over service levels and the ability to implement **data governance** and auditing policies."
  },
  {
    "question": "Which set names the three major difficulties that DBaaS providers must handle?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Regression testing, performance testing and compatibility testing",
      "Table tuning, query optimization and log management",
      "Efficient multi-tenancy, elastic scalability and database privacy",
      "Server consolidation, metered access and self-service"
    ],
    "answer": "Efficient multi-tenancy, elastic scalability and database privacy",
    "explanation": "The three major difficulties for DBaaS providers are **efficient multi-tenancy, elastic scalability and database privacy**."
  },
  {
    "question": "An IT department uses separate management products for each part of its converged network and finds them costly to buy and hard to integrate. What benefit would Management as a Service (MaaS) bring compared with these silos?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Management knowledge is no longer needed by the IT professionals",
      "Each device keeps its own management tool, so no integration is needed",
      "Installation costs rise, but the full range of features is guaranteed",
      "Problems are recognised and resolved faster, more precisely and less expensively"
    ],
    "answer": "Problems are recognised and resolved faster, more precisely and less expensively",
    "explanation": "**MaaS** lets enterprises leverage their converged network by recognising and resolving problems faster, more precisely, less expensively and with greater visibility than silos, with lower installation costs."
  },
  {
    "question": "Why do software companies find it simpler and more cost-effective to contract a third party for testing than to maintain their own test environment?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Software built on service-oriented architecture cannot be tested by its own developers",
      "Each client's needs are unique, so keeping a matching environment in-house is costly",
      "Third-party testers know the company's internal architecture better than its developers",
      "In-house tests cannot check quality measures such as security, usability and portability"
    ],
    "answer": "Each client's needs are unique, so keeping a matching environment in-house is costly",
    "explanation": "Software must be tested against specific criteria in a specific environment, and because **each client requirement is unique**, administering that environment is very costly. A third party that already owns the tools, hardware, simulators and devices can do it more cheaply."
  },
  {
    "question": "A company wants its testers to build deep, in-depth knowledge of its own system architecture and infrastructure while testing. How well does Testing as a Service fit this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Poorly, because TaaS suits testing that needs little understanding of the architecture",
      "Well, because TaaS providers receive full design documents and act as the architects",
      "Poorly, because TaaS can only be used by small companies with no in-house IT staff",
      "Well, because TaaS is mainly used for testing that depends on detailed internal knowledge"
    ],
    "answer": "Poorly, because TaaS suits testing that needs little understanding of the architecture",
    "explanation": "TaaS is **best suited for specific testing efforts that do not need extensive understanding of the architecture or system**, and it may not be the best option for enterprises that want in-depth knowledge of their infrastructure."
  },
  {
    "question": "The primary advantages of Testing as a Service are said to be the same as those of any outsourcing arrangement. What fact do these advantages revolve around?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The client does not host or maintain the testing processes and technology",
      "The provider takes over the client's software development as well as testing",
      "The client keeps full control of the testers and the test environment",
      "The provider guarantees that testing removes every error from the software"
    ],
    "answer": "The client does not host or maintain the testing processes and technology",
    "explanation": "TaaS advantages such as reduced costs and less rote maintenance follow from one fact: the **company paying for the service does not host or maintain the testing processes and technology**. The module also notes that testing can never be guaranteed to eradicate every error."
  },
  {
    "question": "A software firm is worried that its own developers, who know the product well, unconsciously influence test results. Which benefit of Testing as a Service addresses this concern?",
    "codeBlock": "",
    "language": "",
    "options": [
      "High availability",
      "Data integrity",
      "Less-biased testers",
      "Pay as you go pricing"
    ],
    "answer": "Less-biased testers",
    "explanation": "With **less-biased testers**, the test is done by a third party with little understanding of the product or firm, so internal personnel do not influence it. Data integrity concerns the vendor cleaning test data and running tests in controlled conditions."
  },
  {
    "question": "A network administrator replaces the company's large tape library with Storage as a Service for backups. One night a set of files is corrupted. What does the administrator do to recover them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Wait for the next scheduled backup to overwrite the corrupted files",
      "Rebuild the files from the on-premises block storage volumes",
      "Contact the storage provider and request a copy of the data",
      "Retrieve the matching tapes from an off-site tape vault"
    ],
    "answer": "Contact the storage provider and request a copy of the data",
    "explanation": "In this backup arrangement the company's data is transferred automatically to the provider at set times, so **if data becomes corrupted or lost, the administrator contacts the supplier and asks for a copy**. Tape vaulting is exactly what the service replaces."
  },
  {
    "question": "An organisation using cloud storage needs volumes that give low-latency I/O for a busy transactional application. Which storage technology should it choose?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Object storage",
      "Bulk data transfer",
      "Block storage",
      "Backup and restore"
    ],
    "answer": "Block storage",
    "explanation": "Customers use **block storage** to provision block storage volumes for low-latency I/O. Object storage systems have high latency and are used for data analytics, disaster recovery and cloud applications."
  },
  {
    "question": "Why is security listed both as an advantage and as a disadvantage of Storage as a Service?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data is never encrypted in transit, although it is always encrypted at rest",
      "Cloud storage removes all security risk, but it raises the overall storage cost",
      "Measures vary by provider, and sensitive business data may be sent to the cloud",
      "Only on-premises storage can be encrypted, while public cloud storage cannot be"
    ],
    "answer": "Measures vary by provider, and sensitive business data may be sent to the cloud",
    "explanation": "Because **security measures vary by provider**, security can be an advantage (data is often encrypted in transit and at rest) or a drawback, since business-sensitive or mission-critical data may be sent to the cloud, making the choice of a dependable provider crucial."
  },
  {
    "question": "Which disadvantage of Storage as a Service arises because the cloud infrastructure is owned and managed by the service provider?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data integrity",
      "Limited customization",
      "Potential downtimes",
      "Potential storage costs"
    ],
    "answer": "Limited customization",
    "explanation": "The infrastructure is **less adaptable because the provider owns and manages it**, so customers get limited customization. Potential storage costs come from exceeding bandwidth limits, and downtimes from vendor outages."
  },
  {
    "question": "Why is John McCarthy's time-sharing idea of the early 1960s regarded as a pioneer of cloud computing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It allowed several operating systems to run as virtual machines",
      "It let a company use one expensive mainframe concurrently",
      "It offered business applications to customers through a website",
      "It connected local networks into a global network of resources"
    ],
    "answer": "It let a company use one expensive mainframe concurrently",
    "explanation": "McCarthy's **time-sharing** idea let a costly mainframe be used concurrently, sharing one powerful resource, which is why it is seen as a pioneer of cloud computing. Running several operating systems as virtual machines came later with virtualization."
  },
  {
    "question": "Xen, first released publicly in 2003, is a Virtual Machine Monitor (hypervisor). What does it make possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dividing one task into parts that separate connected machines each handle",
      "Letting users access a whole cluster through a single system image",
      "Running many virtual guest operating systems concurrently on a single machine",
      "Joining many networked computers so they act as a single supercomputer"
    ],
    "answer": "Running many virtual guest operating systems concurrently on a single machine",
    "explanation": "Xen is a **hypervisor (VMM)** that lets many virtual guest operating systems run at the same time on one machine. Acting as a single supercomputer describes grid computing, and the single system image is provided by clustering middleware."
  },
  {
    "question": "An engineering team splits one large simulation into several parts, and each part runs on a separate connected computer; the computers communicate to solve the problem and together behave as one unit. Which approach is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Time-sharing on a mainframe",
      "Distributed computing",
      "Web 2.0 collaboration",
      "Hardware virtualization"
    ],
    "answer": "Distributed computing",
    "explanation": "In **distributed computing** a single task is divided into parts handled by separate machines, which are connected and communicate so that, done correctly, they operate as a single unit. Virtualization does the opposite: it divides one computer into several virtual machines."
  },
  {
    "question": "Which computing architecture lets networked computers collaborate on a job and act as a single supercomputer, so that it can solve problems too big for one supercomputer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hardware virtualization",
      "Grid computing",
      "Time-sharing",
      "Mainframe computing"
    ],
    "answer": "Grid computing",
    "explanation": "**Grid computing** lets network computers collaborate on a job and act as a single supercomputer, and it is designed to solve problems too big for a supercomputer. A mainframe is one robust computer, and virtualization divides a single computer into several VMs."
  },
  {
    "question": "How does virtualization let an organisation get a higher return on its hardware investment?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Expensive custom-built hardware replaces many cheap off-the-shelf computers",
      "Several physical computers joined by a fast LAN appear to users as one system",
      "Software splits one computer's hardware into several VMs, using it more efficiently",
      "Separate machines each handle part of a divided task and report to a server"
    ],
    "answer": "Software splits one computer's hardware into several VMs, using it more efficiently",
    "explanation": "**Virtualization** uses software to divide a single computer's hardware into several VMs, each running its own OS, which makes far more efficient use of the physical hardware and so raises the return on that investment. Joining computers over a fast LAN describes cluster computing."
  },
  {
    "question": "A company built its applications for one cloud platform. When it tries to move them to a different provider, it finds that the providers' resources, services and APIs do not correspond, and the move would bring large costs. Which cloud computing challenge is the company facing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multi-cloud environments",
      "Downtime",
      "Lack of resources",
      "Vendor lock-in"
    ],
    "answer": "Vendor lock-in",
    "explanation": "In **vendor lock-in**, clients depend on a single cloud provider and cannot migrate to another vendor without large costs, regulatory constraints or technological incompatibilities."
  },
  {
    "question": "Why is downtime described as the most common cloud computing difficulty?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No cloud provider guarantees a platform free of downtime",
      "Changing the cloud to meet demand is often expensive",
      "Customers are locked in to a single cloud provider",
      "Moving existing programmes to the cloud always takes longer"
    ],
    "answer": "No cloud provider guarantees a platform free of downtime",
    "explanation": "**Downtime** is the most common difficulty because no provider guarantees a downtime-free platform; an unreliable company internet connection adds to the problem."
  },
  {
    "question": "Cloud security is shared between the cloud provider and the customer. Which security task is the customer's own responsibility?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Keeping a good password, not sharing it and updating it regularly",
      "Resolving issues caused by data stored outside the firewall",
      "Implementing security procedures that protect all customer data",
      "Preventing disruptions to the provider's encrypted file system"
    ],
    "answer": "Keeping a good password, not sharing it and updating it regularly",
    "explanation": "Security is also the **customer's liability**: the customer must keep a good password, not share it and update it regularly. Protecting customer data and resolving issues with data outside the firewall are tasks of the provider."
  },
  {
    "question": "A small business finds that adjusting its cloud setup to meet changing demand, and moving data from the cloud back to its own premises, has become expensive. Which cloud computing challenge does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reliability and flexibility",
      "Cost",
      "Downtime",
      "Interoperability and portability"
    ],
    "answer": "Cost",
    "explanation": "Under the **cost** challenge, cloud computing is inexpensive, but changing the cloud to meet demand can be costly, especially for small businesses, and data transport from the cloud to the premises can be pricey."
  },
  {
    "question": "A firm stores personal data of customers inside the European Union and wants to copy it to a cloud data centre in another country. Under the EU's Data Privacy Directive, when may the data leave the EU?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only when the data is encrypted before it is transferred",
      "Only when the affected individuals have been notified first",
      "Only when the cloud provider is based inside the EU",
      "Only when it goes to a country with a higher degree of security"
    ],
    "answer": "Only when it goes to a country with a higher degree of security",
    "explanation": "The **EU Data Privacy Directive** states that data can only leave the EU if it goes to a \"higher degree of security\" country; this restricts data transfer. Notifying affected individuals is the US data-breach rule, not a transfer condition."
  },
  {
    "question": "Which sequence lists the cloud computing layers in order from the bottom (most fundamental) layer to the top layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IaaS, SaaS, PaaS",
      "IaaS, PaaS, SaaS",
      "SaaS, PaaS, IaaS",
      "PaaS, IaaS, SaaS"
    ],
    "answer": "IaaS, PaaS, SaaS",
    "explanation": "**IaaS** is the first and most fundamental layer, **PaaS** is the central (second) layer, and **SaaS** is the uppermost (third) tier."
  },
  {
    "question": "An organisation rents a customer relationship management (CRM) application that its staff open through a web browser. Who is responsible for the servers, operating system, databases and application patches needed to run it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The SaaS vendor",
      "The organisation's end users",
      "A separate IaaS customer",
      "The organisation's IT staff"
    ],
    "answer": "The SaaS vendor",
    "explanation": "A rented application used online is **SaaS**, and the SaaS vendor manages the IT framework (servers, operating system, databases) and procedures such as patches and updates. The client is freed from installing and maintaining the application."
  },
  {
    "question": "A company wants to rent servers, storage and networking from a provider, pay per use, and install its own operating systems, platforms and applications on them, without owning or maintaining the hardware. Which cloud layer fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Platform as a Service",
      "Software as a Service",
      "Infrastructure as a Service",
      "Database as a Service"
    ],
    "answer": "Infrastructure as a Service",
    "explanation": "In **IaaS** the provider owns and maintains the hardware, while the customer controls the operating systems, storage and deployed applications and is charged per use. PaaS would hide the operating system from the customer."
  },
  {
    "question": "Why does Platform as a Service reduce the amount of coding a business needs to do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The provider rents out a complete finished application",
      "The customer controls the operating system and storage",
      "The platform already has pre-coded application components",
      "Hardware assets are shared through virtualization"
    ],
    "answer": "The platform already has pre-coded application components",
    "explanation": "**PaaS** reduces the coding required because the platform already contains pre-coded application components. Renting a complete finished application describes SaaS."
  },
  {
    "question": "Why can SaaS make high-end enterprise applications such as ERP affordable for all businesses?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Businesses receive pre-coded components to build apps",
      "Businesses pay only for the services they actually use",
      "Businesses rent bare servers and manage the software",
      "Businesses install the software on their own servers"
    ],
    "answer": "Businesses pay only for the services they actually use",
    "explanation": "With **SaaS**, companies use enterprise apps without setting them up or managing them; the provider buys and updates the hardware, middleware and software, and businesses pay only for what they use."
  },
  {
    "question": "Why can private cloud usage be significantly more secure than public cloud usage?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is supplied over the Internet by an off-site provider",
      "Only the organisation and its designated partners can use it",
      "Resources are billed on a fine-grained pay-per-use basis",
      "Several organisations with a common purpose share it"
    ],
    "answer": "Only the organisation and its designated partners can use it",
    "explanation": "A **private cloud** is installed in the organisation's own data centre and governed by the organisation, and only the organisation and its designated partners may work on it. Off-site supply and pay-per-use billing describe the public cloud; sharing among several organisations describes the community cloud."
  },
  {
    "question": "An organisation runs a private cloud and links it to an outside cloud service. Both are centrally managed, provisioned as a single unit and protected by a secure system. Which deployment model is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hybrid cloud",
      "Virtual-private cloud",
      "Public cloud",
      "Community cloud"
    ],
    "answer": "Hybrid cloud",
    "explanation": "A **hybrid cloud** is a private cloud linked to at least one outside cloud service, centrally managed and provisioned as a single unit. A virtual-private cloud is instead a public cloud used privately."
  },
  {
    "question": "Several educational institutions agree to share one cloud infrastructure for a common purpose, managed either by themselves or by a third-party provider. Which deployment model is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hybrid cloud",
      "Mobile cloud computing",
      "Private cloud",
      "Community cloud"
    ],
    "answer": "Community cloud",
    "explanation": "A **community cloud** is infrastructure shared by a few organisations for a common purpose, usually based on an agreement between similar associations such as educational ones, and managed by them or a third party."
  },
  {
    "question": "What is a virtual-private cloud?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A cloud whose services are reached mainly through mobile phones",
      "A cloud shared by several organisations for a common purpose",
      "A public cloud used privately and linked to the client's internal resources",
      "A private cloud linked to at least one outside cloud service"
    ],
    "answer": "A public cloud used privately and linked to the client's internal resources",
    "explanation": "In a **virtual-private cloud**, a public (open) cloud is used privately and linked to the internal resources of the client's data centre. A private cloud linked to an outside service is a hybrid cloud."
  },
  {
    "question": "A small business with only two IT staff and no dedicated information security team is considering a public cloud. Why might its data be safer with a public cloud service provider (CSP) than on its own servers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A public CSP gives each small business a dedicated physical server",
      "Its limited security resources mean the CSP's security level may be higher",
      "Privacy laws apply only to large enterprises that run their own servers",
      "Public clouds are linked to no outside administration, so attacks cannot reach them"
    ],
    "answer": "Its limited security resources mean the CSP's security level may be higher",
    "explanation": "Small and medium-sized businesses have **constrained IT and dedicated security resources**, so they give security little attention; for them a public CSP's level of security may be higher. Large enterprises, by contrast, often find public cloud security less reliable than their own."
  },
  {
    "question": "Cloud service users usually reach cloud environments through a web application. Why are the current browser-based authentication protocols for the cloud considered insecure?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Browsers share a single virtual machine among all tenants",
      "Browsers rely on cryptographic capability tokens for every request",
      "Browsers cannot generate XML-based security tokens on their own",
      "Browsers send every request through the routing layer of a firewall"
    ],
    "answer": "Browsers cannot generate XML-based security tokens on their own",
    "explanation": "The web application is seen as cloud computing's weakest link because **browsers cannot generate XML-based security tokens** themselves. Capability tokens are a protection method used by services such as Amazon EC2, not the weakness."
  },
  {
    "question": "A cloud provider runs virtual machines of several customers on the same physical host and fears that one VM could be used to unlawfully access another. Which solution regulates communication among the VMs to prevent this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "SaaS Role Based Access Control model",
      "Multi-party non-repudiation protocol",
      "Virtual Network Framework",
      "Service Portfolio Management"
    ],
    "answer": "Virtual Network Framework",
    "explanation": "The **Virtual Network Framework** has three layers (routing layer, firewall and shared network) and regulates intercommunication among VMs on physical computers. S-RBAC addresses role conflicts in multi-tenant environments, not VM isolation."
  },
  {
    "question": "A cloud provider subscribes to a service that continuously analyses data gathered from millions of cloud users to spot newly inserted malware, and that sees far more web traffic than the provider alone. Which category of attack detection solution is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Security measurement framework for SaaS",
      "Cloud community watch service",
      "Cloud firewall",
      "Network-based Intrusion Prevention System"
    ],
    "answer": "Cloud community watch service",
    "explanation": "**Cloud community watch services** analyse data from millions of CSUs to find new malware, and because they receive more web traffic than an individual CSP they can use more defences. Cloud firewalls are instead an attack prevention filtering method."
  },
  {
    "question": "A company's SaaS payroll application in the cloud must exchange data with the company's on-premises HR application. The IT team wants to keep the on-premises system secure without reconfiguring its firewall. Which solution meets this integrity need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A cloud firewall acting as an attack filter",
      "A Virtual Network Framework between VMs",
      "Capability-based access control with tokens",
      "A proxy-based firewall/NAT traversal solution"
    ],
    "answer": "A proxy-based firewall/NAT traversal solution",
    "explanation": "Integrity issues arise when SaaS applications contact on-premises applications. A **proxy-based firewall/NAT traversal solution** keeps the on-premises applications secure while letting SaaS applications interface with them without firewall reconfiguration."
  },
  {
    "question": "A cloud customer later claims that it never sent a storage request that the provider has on record. Which security requirement contains the rules meant to stop a party from rejecting such a cloud interaction?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Non-repudiation",
      "Privacy",
      "Integrity",
      "Access control"
    ],
    "answer": "Non-repudiation",
    "explanation": "**Non-repudiation** contains rules that prevent one party to a cloud interaction from rejecting the interaction; the MPNR protocol is one option for it. Privacy instead protects sensitive information from unauthorised parties."
  },
  {
    "question": "A firm replaces its installed desktop office suite with a web-based cloud application. How does this change the way staff receive software updates?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The latest version is available on logging in, with no upgrade step",
      "The firm's administrator must install each update on every PC",
      "Updates arrive only when the yearly software licence is renewed",
      "Each update must be downloaded by staff before they can log in"
    ],
    "answer": "The latest version is available on logging in, with no upgrade step",
    "explanation": "Under **immediate software updates**, a cloud application's updates happen immediately and are accessible after logging in, so the most recent version is available without an upgrade."
  },
  {
    "question": "A college has older PCs with little processing power and no DVD drives, yet it wants students to run office and design applications. Which benefit of cloud computing makes this workable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Universal document access",
      "Disaster recovery",
      "Limitless storage capacity",
      "Inferior computer cost"
    ],
    "answer": "Inferior computer cost",
    "explanation": "Under **inferior (lower) computer cost**, cloud applications do not need a powerful machine, the computing power, the hard disc space or even a DVD drive that desktop software needs. Limitless storage concerns capacity, not the processing power of the PC."
  },
  {
    "question": "Members of a project team use different desktop word processors, and shared files often open with broken layouts. The team moves to one web-based programme in the same cloud. Which benefit addresses their problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Newest version availability",
      "Limitless storage capacity",
      "Immediate software updates",
      "Enhanced document format compatibility"
    ],
    "answer": "Enhanced document format compatibility",
    "explanation": "With **enhanced document format compatibility**, all documents created by a web-based programme are accessible to its other users, and sharing documents and apps in the same cloud causes fewer format mismatches."
  },
  {
    "question": "A remote field office connects to the Internet through a high-capacity satellite link, yet its cloud applications still respond slowly. Which explanation fits this drawback of cloud computing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "High latency on the link still causes poor performance",
      "The vendor agreement is rigid and non-negotiable",
      "The office software is incompatible with cloud applications",
      "The satellite link lacks enough capacity for cloud traffic"
    ],
    "answer": "High latency on the link still causes poor performance",
    "explanation": "Cloud use needs good connectivity, and **high latency** can cause poor performance even with a high capacity satellite connection. The link's capacity is not the problem in this case."
  },
  {
    "question": "Why do businesses that use cloud computing have little control over how the hardware and software behind their applications work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The applications and services run on a distant server",
      "Vendor agreements forbid changes to the applications",
      "Cloud applications need a separate hard drive on each PC",
      "Users must rely on FAQs and user manuals for support"
    ],
    "answer": "The applications and services run on a distant server",
    "explanation": "Under **minimum flexibility**, the applications and services run on a distant server, so the business has little control over the hardware and software and cannot run the applications locally."
  },
  {
    "question": "Why is data recovery usually quicker for a business using cloud computing than for one relying on its own personal business servers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All the data is automatically backed up on the cloud",
      "Each user's PC keeps a mirror copy of all project data",
      "The firm's own IT staff restore the data from local tapes",
      "Cloud servers are guaranteed never to suffer hardware failure"
    ],
    "answer": "All the data is automatically backed up on the cloud",
    "explanation": "Because **all data is automatically backed up on the cloud**, it can be recovered quickly, whereas recovery on personal business servers is very expensive or not possible."
  },
  {
    "question": "Customers of a traditional Internet Data Center (IDC) ask for load balancing, disaster recovery and data flow analysis, but the IDC cannot provide them. Which feature of the traditional IDC business explains this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All resources are pooled and shared through virtualization technology",
      "Revenue comes mostly from collocation, not value-added services",
      "Customers rent all resources strictly on a pay-per-use basis",
      "Value-added services bring most revenue, with little hosting"
    ],
    "answer": "Revenue comes mostly from collocation, not value-added services",
    "explanation": "Traditional IDCs offer **highly homogenised** services: basic collocation accounts for most revenue and value-added services for only a small portion, so demands such as load balancing and disaster recovery cannot be met."
  },
  {
    "question": "How does cloud computing let an IDC manage the servers, storage and networks of its centres as a single resource that can be allocated to users?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Co-location assigns each customer a fixed physical rack",
      "Clustering middleware turns them into one mainframe",
      "Value-added services replace them with leased hardware",
      "Virtualization combines them into one vast resource pool"
    ],
    "answer": "Virtualization combines them into one vast resource pool",
    "explanation": "Through **virtualization technologies**, the servers, storage and networks of IDC centres are combined into a vast resource pool, which administrators then monitor, schedule and deploy from a cloud management platform."
  },
  {
    "question": "An IDC operator wants to offer many niche, low-volume services without large new investment. Under the Long Tail Theory, why does a cloud computing platform make this viable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It earns most of its revenue from basic collocation of servers",
      "Its marginal management expenses in the market tail are almost nil",
      "It sizes infrastructure only for the largest single customer",
      "It needs a dedicated physical server set up for each new service"
    ],
    "answer": "Its marginal management expenses in the market tail are almost nil",
    "explanation": "Cloud computing offers **plug-and-play infrastructure with marginal management expenses that are almost nil** in the market tail, so operators can expand product lines within a given investment and exploit the Long Tail effect."
  },
  {
    "question": "Which term applies to applications and services that are made available to users over the Internet?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cloud enterprise",
      "Web hosting",
      "Cloud computing",
      "Web searching"
    ],
    "answer": "Cloud computing",
    "explanation": "**Cloud computing** refers to applications and services made available through the Internet, offered from data centres located all over the world."
  },
  {
    "question": "An application team no longer wants to back up, upgrade and maintain its database or hire a database administrator. It wants a database service administered by a cloud operator. Which service fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Software as a Service",
      "Storage as a Service",
      "Infrastructure as a Service",
      "Database as a Service"
    ],
    "answer": "Database as a Service",
    "explanation": "**Database-as-a-Service (DBaaS)** is administered by a cloud operator and frees the application team from routine database management tasks, so developers need not be database professionals or pay a DBA."
  },
  {
    "question": "A company hands the regression and performance testing of its software to an outside firm that specialises in mimicking real-world testing environments, instead of using its own employees. Which model is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Database as a Service",
      "Testing as a Service",
      "Platform as a Service",
      "Software as a Service"
    ],
    "answer": "Testing as a Service",
    "explanation": "**Testing as a Service (TaaS)** is an outsourcing model in which software testing is performed by a third-party service provider rather than by the organisation's employees."
  },
  {
    "question": "A national statistics office keeps all its census data in one robust central computer that acts as the primary data store, and staff reach it through less capable terminals. Which kind of system is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "LAN",
      "Cluster",
      "Mainframe",
      "Grid"
    ],
    "answer": "Mainframe",
    "explanation": "A **mainframe** is a robust computer that frequently acts as the primary data store for an organisation and communicates with users through terminals; large enterprises use it for mass data such as censuses."
  },
  {
    "question": "A cluster is a group of connected, independent computers that act as one centralised computing tool. Which feature distinguishes a cluster from a mainframe?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It serves as a single repository reached through terminals",
      "It is built from custom-made hardware and software",
      "It can be expanded by adding new nodes",
      "It has no redundancy when one component fails"
    ],
    "answer": "It can be expanded by adding new nodes",
    "explanation": "Unlike a mainframe, a **cluster can be expanded by adding new nodes** or upgraded, and its redundant machines reduce the effect of a single component failure. Custom-built hardware and lack of redundancy describe mainframes."
  },
  {
    "question": "A development team deploys and tests its applications on a provider's platform. It controls its deployed apps and their configurations but does not manage the operating system, servers or storage. Which cloud service model is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Software as a Service",
      "Database as a Service",
      "Platform as a Service",
      "Infrastructure as a Service"
    ],
    "answer": "Platform as a Service",
    "explanation": "**Platform as a Service (PaaS)** delivers a computing platform and solution stack as a service; the client does not manage the operating system, servers or storage but controls the deployed apps and possibly their configurations."
  },
  {
    "question": "J.C.R. Licklider, associated with ARPANET in 1969, advocated an \"Intergalactic Computer Network\". What was the goal of this idea?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To run many virtual guest operating systems on one machine",
      "To let one company share a single pricey mainframe by time-sharing",
      "To rent storage space on a cost-per-gigabyte basis",
      "To connect everyone on the planet and give universal access to data and applications"
    ],
    "answer": "To connect everyone on the planet and give universal access to data and applications",
    "explanation": "Licklider's \"Galactic Network\" idea, akin to the current Internet, aimed **to connect everyone on the planet and enable universal access to data and applications**. Time-sharing was McCarthy's idea, and running many guest operating systems describes the Xen hypervisor."
  }
];
