import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Turning Kestrel Telecom's Co-location Data Centres into a Cloud IDC",
    "description": "Kestrel Telecom, a regional telecom operator, runs three Internet Data Centers (IDCs) that serve about 400 business customers. Almost all of its IDC income comes from basic co-location and hosting: customers rent rack space and Kestrel keeps their servers powered and connected. Value-added services bring in only a small share of revenue.\n\nCustomers increasingly ask for load balancing, disaster recovery, data flow analysis and resource utilisation reports, which Kestrel cannot supply. Each new service takes months to launch, because technicians configure servers and install software by hand. Operating costs grow with every server added.\n\nTwo customer groups show the pressure clearly. The state education board hosts its examination portal with Kestrel. On application days and on results day, traffic rises many times above normal for a few hours, but for most of the year the board's rented servers sit almost idle. Meanwhile, dozens of small firms want their first websites and information systems, but they cannot afford expensive hardware, software licences or IT staff up front.\n\nKestrel's management is now considering a cloud computing platform. Under the proposal, virtualization would pool the servers, storage and networks of all three centres, and one management platform would schedule and deploy them. Customers would be billed for the resources they actually rent. Kestrel also plans to open a fourth data centre next year and wants it to fit into whatever model it chooses now.\n\nYou are advising Kestrel's management on whether the move is worthwhile and how it would affect both Kestrel and its customers.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "On results day, traffic to the education board's site hosted by Kestrel rises many times above normal for a few hours. With a cloud platform in place, how is this peak handled?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Requests above the fixed hosting capacity are turned away",
          "Idle resources are temporarily deployed to meet the peak demand",
          "The board is moved to a larger dedicated co-located server",
          "Staff install extra physical servers in the hall by hand"
        ],
        "answer": "Idle resources are temporarily deployed to meet the peak demand",
        "explanation": "The **dynamic architecture** of cloud computing deploys resources flexibly at peak demand, temporarily deploying idle resources during peak hours; exam application and inquiry days are named as such peaks."
      },
      {
        "question": "The education board objects to paying all year for capacity it needs mainly on results day. Which pricing method of a cloud IDC answers this objection?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A fixed annual fee for a dedicated physical server",
          "A flat co-location charge for each rack of equipment",
          "Billing by resource rental, paying only for actual use",
          "A one-time licence fee for each software package"
        ],
        "answer": "Billing by resource rental, paying only for actual use",
        "explanation": "Cloud IDCs **bill clients by the terms of resource rental**, so clients pay only for what they really use, which also makes charges more transparent."
      },
      {
        "question": "Kestrel plans to open a fourth data centre next year. With a cloud management platform already running its three centres, how should the new centre's resources be brought under management?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Expand the existing platform so they are managed consistently",
          "Install a second, independent platform for the new centre",
          "Run the new centre on a separate co-location model",
          "Assign the new servers permanently to single customers"
        ],
        "answer": "Expand the existing platform so they are managed consistently",
        "explanation": "Management through a **single platform** supports IDC growth: the existing cloud management platform is expanded to accommodate additional resources, which are then managed and deployed consistently."
      },
      {
        "question": "Kestrel wants to launch its new data flow analysis service months sooner than its old manual process allowed. Which capability of the cloud platform shortens the time-to-market?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Separate billing for every physical machine",
          "Basic collocation of customer-owned servers",
          "Manual configuration of each server by technicians",
          "Automatic resource deployment and software installation"
        ],
        "answer": "Automatic resource deployment and software installation",
        "explanation": "**Automatic resource deployment and software installation** ensure the timely release of new services and shorten the time-to-market."
      }
    ],
    "briefs": [
      {
        "question": "Recommend whether Kestrel Telecom should move from its co-location model to a cloud-based IDC. Justify your recommendation using the value cloud computing brings to IDC service providers.",
        "answer": "Kestrel shows the typical bottleneck of a traditional IDC: its services are highly homogenised, basic co-location brings in most of the revenue, and customer demands for load balancing, disaster recovery and data flow analysis go unmet. Moving to a cloud-based IDC is recommended for the following reasons.\n\n### 1. One resource pool, one platform\nThrough virtualization, the servers, storage and networks of all three centres are combined into a vast resource pool. Administrators monitor, schedule and deploy all resources from a single cloud management platform, which improves IDC operation, scheduling effectiveness and resource utilisation while reducing management complexity. When the fourth centre opens, the existing platform is expanded so the new resources are managed and deployed consistently.\n\n### 2. Flexibility at peak demand\nThe dynamic architecture of cloud computing deploys resources flexibly when demand peaks. On the education board's application and results days, idle resources are deployed temporarily, so Kestrel need not keep dedicated servers sized for the busiest hour.\n\n### 3. New services at low marginal cost\nUnder the Long Tail Theory, cloud computing offers plug-and-play infrastructure whose marginal management expenses are almost nil in the market tail. Kestrel can expand its product line within the same investment scope and add value-added services such as data flow analysis. Automatic resource deployment and software installation ensure timely release of new services and shorten time-to-market.\n\n### 4. Higher return on investment\nBy increasing the usage and management efficiency of resources, cloud computing lowers the cost of computing resources, electricity consumption and human resources. Software upgrades and new features become a continuous process handled by intelligent monitoring and an automatic installation programme rather than manual labour.\n\n### 5. Transparent pricing\nClients are billed by the terms of resource rental and pay only for what they use. This increases charge transparency and may attract additional clients.\n\n| Kestrel's problem | Cloud capability |\n|---|---|\n| Revenue tied to co-location | Value-added services at low marginal cost |\n| Slow manual service launches | Automatic deployment and installation |\n| Short traffic peaks | Temporary deployment of idle resources |\n| Growth to a fourth centre | Expansion of the single management platform |\n\nKestrel should therefore adopt one cloud management platform across all its centres.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain what Kestrel's customers, the education board and the small businesses, would gain as IDC users if Kestrel adopts cloud computing.",
        "answer": "The education board and the small firms are IDC users. Cloud computing changes what they pay for and how quickly Kestrel can serve them.\n\n### 1. Lower startup costs, running costs and risks\nIDC customers no longer need to buy pricey software licences or expensive hardware up front. They rent only the hardware and software resources they actually need and pay only usage-related fees. Small firms building their first websites and information systems can achieve digital transformation with relatively little expenditure and fewer IT staff, which removes their main barrier.\n\n### 2. Resources on time as needs grow\nA platform for automatic, streamlined and unified service management lets customers meet growing resource needs and obtain resources on time. Companies may modify the resources they rent as business development requires and pay fees based on resource utilisation. For the education board, this means extra capacity on application and results days without paying for idle servers for the rest of the year.\n\n### 3. Faster responses and more value-added services\nThe unified service delivery platform lets users submit customised requests, receive a prompt answer, and use numerous value-added services, instead of the near-uniform hosting Kestrel offers today.\n\n### 4. Greater responsiveness to the market\nBecause they obtain resources quickly, customers can respond faster to market demands and promote business innovation. New services also reach them sooner, since automatic resource deployment and software installation shorten the time-to-market.\n\n### 5. Transparent payment\nBilling follows the terms of resource rental, so clients pay only for what they really use and can see what they are charged for. In one European cloud IDC, customers pay for fixed or usage-based variable services through a credit card bill.\n\n| User | Main gain |\n|---|---|\n| Education board | Peak capacity rented only when needed |\n| Small firms | No up-front hardware or licences, fewer IT staff |\n| All customers | Customised requests, value-added services, prompt answers |\n\nFor Kestrel's customers, cloud computing replaces up-front purchases with usage-based rental and gives them faster, more varied service.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Securing a Shared Core-Banking Cloud for the Harbourline Co-operative Banks",
    "description": "Six small co-operative banks have formed the Harbourline group to share one core-banking application instead of each running its own data centre. The application is delivered as Software as a Service by a cloud service provider, Nimbara Cloud. Each bank is a separate tenant, and their workloads run on virtual machines that share the same physical hosts. At month-end, when Nimbara's own resources run short, it forwards some requests to a partner provider's cloud.\n\nAbout 900 bank staff use the application through web browsers from branch offices. Each bank defines its own roles, and several banks have roles with the same names, such as \"Manager\" and \"Teller\", but with different permissions. Two banks still run on-premises loan systems that must exchange data with the cloud application.\n\nRecent events have worried the group's board:\n\n- A branch manager suspected that a customer's balance had been changed in cloud storage, but no one could prove whether the record had been altered.\n- A customer denied having authorised a large transfer that the system had recorded.\n- The banking regulator now requires an overall assessment of how vulnerable the multitier cloud infrastructure is, and expects regular security audits.\n- Nimbara's contract is up for renewal, and the board wants to compare the cost of each Nimbara offering with the quality it provides.\n\nThe board has asked its IT security lead to set out the security requirements for the shared cloud, including access control, integrity, privacy, auditing and non-repudiation, and to propose measures for each.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Each Harbourline bank has its own roles named 'Manager' and 'Teller' in the shared SaaS application, and these role names clash across banks. Which solution is designed for this multi-tenant problem?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Multi-party non-repudiation protocol",
          "SaaS Role Based Access Control model",
          "Cloud community watch service",
          "Virtual Network Framework"
        ],
        "answer": "SaaS Role Based Access Control model",
        "explanation": "In multi-tenant environments, role name conflicts, cross-level management and the makeup of tenants' access control must be handled; the **S-RBAC model** is a solution for these needs. The Virtual Network Framework handles VM isolation instead."
      },
      {
        "question": "The banking regulator asks Harbourline for an overall assessment of how vulnerable its multitier cloud infrastructure is. Which security auditing approach meets this request?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Evaluate each VM's vulnerabilities and combine them using attack graphs",
          "Separate customer data from the application software used by staff",
          "Apply the MPNR protocol to every stored record in the banking cloud",
          "Place a cloud firewall in front of each branch office network"
        ],
        "answer": "Evaluate each VM's vulnerabilities and combine them using attack graphs",
        "explanation": "Security auditing approaches rest on configuration management and **vulnerability assessment**: the vulnerabilities of each VM are evaluated and combined into a general evaluation of the multitier infrastructure using attack graphs."
      },
      {
        "question": "Branch managers need a way to check whether a customer's account record in cloud storage has been altered, even if a server or several servers act maliciously. Which technique fits?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A cloud community watch service",
          "A proxy-based firewall/NAT traversal solution",
          "Cryptographic capability tokens in browsers",
          "Authenticate codes and digital signatures"
        ],
        "answer": "Authenticate codes and digital signatures",
        "explanation": "To let the CSU or CSP check whether a record has been updated in cloud storage, **authenticate codes and digital signatures** can be used; they resist Byzantine failure, malicious data alteration and server collusion attacks."
      },
      {
        "question": "Harbourline's board wants to compare the costs of Nimbara Cloud's offerings against the quality each one provides before renewing its contract. Which approach supports this assessment?",
        "codeBlock": "",
        "language": "",
        "options": [
          "European Network and Information Security Agency guidance",
          "Control Objectives for Information and Related Technology",
          "Service Portfolio Management",
          "System Security Engineering Capability Maturity Model"
        ],
        "answer": "Service Portfolio Management",
        "explanation": "A service portfolio gives a commercial value assessment of a provider's offerings, and **Service Portfolio Management (SPM)** lets managers evaluate expenses and the associated quality requirements. COBIT is a set of governance and control practices."
      }
    ],
    "briefs": [
      {
        "question": "Explain the three factors Harbourline must consider when setting its access control requirements, and recommend a measure for each.",
        "answer": "Access control requirements address how strictly a system keeps unauthorised parties, such as human users, programs, processes and devices, away from its resources. Parties must be identified, confirmed to be who they claim to be, and granted access only to the resources they are authorised to use. For Harbourline, three factors shape these requirements.\n\n### 1. Method of access to the cloud\nBank staff reach the core-banking SaaS through a web application, which is often thought of as cloud computing's weakest link. Because browsers cannot generate XML-based security tokens on their own, current browser-based authentication protocols for the cloud are insecure.\n**Measure:** encrypt data while it is kept by Nimbara and while it is sent to the banks.\n\n### 2. Architecture of the cloud\nAll six banks run on virtual machines that share physical hosts. Isolation is a major issue in virtualization: when many VMs sit on the same hardware, one VM may be unlawfully accessed through another.\n**Measure:** a Virtual Network Framework with three layers (routing layer, firewall and shared network) that regulates intercommunication among the VMs with improved security.\n\n### 3. Features of the multi-tenant environment\nSeveral banks use the same role names with different permissions, so role name conflicts, cross-level management and the makeup of each tenant's access control can cause problems.\n**Measure:** the SaaS Role Based Access Control (S-RBAC) model or a reference architecture based on \"interoperable security\". These also separate \"home clouds\" from \"foreign clouds\", which matters when Nimbara sends federation requests to its partner at month-end.\n\n### Supporting controls\nIdentity and Access Management (IAM) strategies impose rules and policies on users, such as enforcing login passwords, giving users access and provisioning their accounts, to protect company resources and data. The Security Access Control Service (SACS) combines Access Authorization, Cloud Connection Security for users requesting cloud services, and a Security API that ensures safe use of services after access is gained. Capability-based access control, with permissions encoded in cryptographic capability tokens, and a mix of symmetric and asymmetric encryption add further protection.\n\n| Factor | Risk at Harbourline | Measure |\n|---|---|---|\n| Access method | Insecure browser authentication | Encryption of stored and transmitted data |\n| Architecture | VM-to-VM access on shared hosts | Virtual Network Framework |\n| Multi-tenancy | Clashing role names | S-RBAC |\n\nTogether these measures let each bank's staff reach only their own bank's resources.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Recommend how Harbourline should meet its integrity, privacy and non-repudiation requirements in the shared cloud.",
        "answer": "Beyond access control, Harbourline must protect records from corruption, keep customer data from unauthorised parties, and stop any party from denying a transaction. Each need maps to a separate security requirement.\n\n### 1. Integrity\nIntegrity is how well components are guarded against unauthorised and purposeful corruption. Its four components are data, hardware, personal and software integrity.\n- **Storage and transmission:** a data tunnel combined with a cryptography model protects data while it is stored and transmitted.\n- **Shared hosts:** a malicious user in control of one VM may try to take over other VMs' resources, exhaust system resources or steal server-based data. VM-focused techniques that raise VM security standards guard against this.\n- **Checking records:** to settle the disputed balance, the banks need a way to check whether a record has been updated in cloud storage. Authenticate codes and digital signatures are effective and resist Byzantine failure, malicious data alteration and server collusion attacks.\n- **On-premises links:** for the two on-premises loan systems, a proxy-based firewall/NAT traversal solution keeps them secure while the SaaS application interfaces with them, without firewall reconfiguration.\n\n### 2. Privacy\nPrivacy protects sensitive information from being obtained by unauthorised parties, and it has two features: anonymity and secrecy. Harbourline should define relevant, understandable and worthwhile privacy metrics so its privacy needs are clearly specified, and it can separate customer data from the software staff use. Personal information here means any information relating to a named or identifiable customer.\n\n### 3. Non-repudiation\nNon-repudiation rules prevent one party to a cloud interaction from rejecting it, which addresses the denied transfer. A technique that locates the origin of users captures visitor information and makes misrepresenting identity very difficult. The multi-party non-repudiation (MPNR) protocol offers a fair non-repudiation storage cloud and guards against roll-back attacks.\n\n| Requirement | Harbourline incident | Measure |\n|---|---|---|\n| Integrity | Possibly altered balance | Digital signatures, VM-focused techniques |\n| Privacy | Exposure of customer data | Privacy metrics, data separation |\n| Non-repudiation | Denied transfer | Origin tracing, MPNR |\n\nEach requirement covers a different threat, so Harbourline needs all three alongside access control.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
