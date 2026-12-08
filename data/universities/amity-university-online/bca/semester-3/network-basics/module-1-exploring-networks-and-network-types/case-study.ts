import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Planning the Network of a Literacy Trust's Field Camp and City Office",
    "description": "Akshar Setu is a small literacy trust. For a three-month enrolment drive it is opening a temporary field camp in a village, where five volunteers will each bring a laptop. The volunteers need to pass files to one another and share one printer. The camp has no money for a dedicated server and no network specialist, and the coordinator wants the other laptops to keep working if one of them breaks down.\n\nAt the city office, 30 teachers and coordinators already work on the trust's network. Many of them also want to use their own phones and tablets to reach teaching records, both at the office and from home. The director has drafted an agreement for them to sign. It says how personal devices may be used on the trust's network and states what those devices may access and how.\n\nThe trust also wants teachers in the city and volunteers in the field to plan lessons together. Teachers expect the planning tools to work equally well on the office network and over a phone's mobile connection. Recorded demonstration lessons and video calls are to be used for training, so that trainers travel less.\n\nA trustee has proposed taking the lesson-planning and record-keeping applications from a cloud provider instead of buying a new server and software. Before approving this, the board wants to know what it can reasonably expect.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which advice on the architecture of the field camp is correct?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Use client/server, as it avoids the expense of a high-memory computer",
          "Use peer-to-peer, but expect all laptops to halt if any one of them fails",
          "Use client/server, as five machines are too many to connect as equals",
          "Use peer-to-peer, but expect trouble when a sharing laptop is down"
        ],
        "answer": "Use peer-to-peer, but expect trouble when a sharing laptop is down",
        "explanation": "A **peer-to-peer** network suits up to ten machines and needs no dedicated server, and the other computers keep working if one fails; however, a resource held on a computer that is down causes a problem."
      },
      {
        "question": "Judged against what a BYOD end-user agreement must contain, what is still missing from the director's draft?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A guarantee of the connection speed for each device",
          "A rule limiting access to devices the trust has bought",
          "A list of the phone and tablet models staff must buy",
          "Procedures for dealing with lost or stolen devices"
        ],
        "answer": "Procedures for dealing with lost or stolen devices",
        "explanation": "End-user agreements must cover usage, rules on how and what devices can access, and **procedures for lost or stolen devices**. The draft has only the first two."
      },
      {
        "question": "A coordinator asks why teachers' own phones call for added user controls when the office desktops are managed without them. What is the best reason?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Such devices are seldom inspected and supervised as closely",
          "Such devices are used for work only away from the main office",
          "Such devices raise the total number of devices on the network",
          "Such devices cannot be given the services offered on office PCs"
        ],
        "answer": "Such devices are seldom inspected and supervised as closely",
        "explanation": "Mobile and remote-access devices are **rarely subjected to the same inspection and supervision** as company-provided PCs. A larger device count is real but concerns capacity."
      },
      {
        "question": "The board lists what it expects from the cloud proposal. Which expectation is NOT correct?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The trust must first add its own infrastructure to run the services",
          "The trust will pay by subscription or according to how much it uses",
          "Staff will be able to reach information from any place using a browser",
          "Money saved on hardware and applications can be put to other uses"
        ],
        "answer": "The trust must first add its own infrastructure to run the services",
        "explanation": "Cloud computing expands IT capability **without needing additional infrastructure**; the other three expectations are stated features or advantages."
      }
    ],
    "briefs": [
      {
        "question": "Advise Akshar Setu on how to put in place online collaboration, including video, between the city teachers and the field volunteers. Set out the steps and the points the trust must manage.",
        "answer": "Akshar Setu wants two groups in different places to plan and train together. Putting a collaboration plan in place is not always simple, and there may be several obstacles, so the trust should proceed in an ordered way.\n\n### 1. Assess needs first\nThe trust should first assess its collaboration needs, here joint lesson planning, training of volunteers and less travel by trainers. It should then evaluate which technologies best satisfy those needs. Available choices include mobile apps, telepresence and online web-conferencing platforms.\n\n### 2. Plan for what users expect\nEnd users expect application performance to be consistent across time, place and device. They also expect collaboration capabilities regardless of service provider. The chosen tools must therefore work on the office network and equally over a teacher's or volunteer's mobile connection.\n\n### 3. Manage network performance\nThe trust must be able to prioritise traffic, and to monitor and control the performance of the collaboration tools. This matters when planning sessions and video calls share the network with other traffic.\n\n### 4. Protect data\nSecurity needs for collaboration must be examined, and proper-use regulations developed, so that the trust's data stays safe. This is especially relevant because staff use their own devices to reach teaching records.\n\n### 5. Use video well\n- Video conferencing and person-to-person video calling are effective for conducting work remotely.\n- Video can reduce costs and environmental impact by removing the need for travel, which serves the aim of less travel by trainers.\n- Desktop video can be integrated into the collaboration solution to connect remote people and bring teams closer.\n- Audio and video conferencing can coexist, so voice-only sessions need not be abandoned.\n- Viewers expect to watch material on any device at any time, so recorded demonstration lessons should be made available in that way.\n\n### Suggested order of work\n1. List the collaboration needs of both groups.\n2. Compare candidate technologies against that list.\n3. Set traffic priorities and decide how performance will be monitored.\n4. Write the proper-use rules.\n5. Introduce video calls and recorded lessons, then review performance.\n\nThe trust should treat collaboration as a managed service with defined needs, priorities and rules, not merely as an application to be installed.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Prepare a note for the board of Akshar Setu explaining what cloud computing is, how it would change the trust's spending, and what advantages it could bring.",
        "answer": "The trustee proposes obtaining the lesson-planning and record-keeping applications as services instead of buying a new server and software. This approach is cloud computing.\n\n### What it is\nCloud computing is the use of computer resources, both hardware and software, offered as a service through a network. The trust would pay the provider a service charge for using the provider's hardware and software. Services are subscription-based or pay-per-use, delivered in real time over the Internet, and supplied on demand.\n\n### What changes on the trust's computers\nLocal computers no longer have to do all the heavy work of running network applications, because the cloud's network of computers handles it. The users' hardware and software needs are reduced. Each computer needs software, such as a web browser, to communicate with the cloud.\n\n### Effect on spending\n\n| Aspect | With cloud computing |\n|---|---|\n| Type of cost | Continuing operating costs replace one-time capital expenditure |\n| Infrastructure | Capability expands without additional infrastructure |\n| Training and licences | No added people training or software licence is needed |\n| Payment | By subscription or by use |\n\nThe board should therefore expect a recurring charge in its budget in place of a single large purchase.\n\n### Possible advantages\n1. **Organisational flexibility:** teachers and volunteers can reach information through a web browser at any time and from any location, which suits both the city office and the field camp.\n2. **Agility and quick deployment:** the IT staff can concentrate on providing tools to analyse and share data and knowledge.\n3. **Refocused IT resources:** savings on hardware and applications can be put to better use elsewhere.\n4. **New business models:** because applications and resources are readily available, the trust can respond quickly to the needs of those it serves.\n\n### Sharing across the organisation\nCloud computing also enables IT staff to share cloud solution assets and give dynamic, on-demand service delivery to the whole organisation.\n\nCloud computing would let the trust gain new capability for a recurring charge, with access from wherever its people work.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Moving Encrypted Configurations and Tightening Management at a Hospital Network",
    "description": "Nirmal Care Hospital's network team manages one Cisco router and two switches that run Cisco NX-OS 5.2. The switches authenticate users through TACACS+. AES (type-6) password encryption is enabled on them and a master key is configured.\n\nThree jobs are planned for the coming month.\n\nFirst, one switch is to be replaced. Farida, the team lead, intends to copy its configuration, with the encrypted passwords as they are, to the replacement switch.\n\nSecond, a monitoring application has a fault with the present software, so the other switch must be taken back from NX-OS 5.2 to an earlier release.\n\nThird, the router is to be protected with Management Plane Protection. Its interface FastEthernet 0/0, which faces the IT room, will be designated as the management interface, with only SSH and SNMP allowed on it. A technician has habitually managed this router with Telnet from the IT room.\n\nThe router is mounted in a locked cabinet. It has a console port and an AUX port. Technicians normally reach it over the network, but they sometimes work on it while standing at the cabinet.\n\nA junior technician who does not have administrative privileges has offered to carry out the encryption-related steps overnight to save Farida's time. Farida wants the whole plan checked before any change is made.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Farida wants to move the old switch's configuration to the replacement without decrypting it first. What must she do so that the configuration can be applied?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Set the same master key on the replacement switch",
          "Set a new, different master key on the replacement switch",
          "Set the same line passwords on the replacement switch",
          "Enable AES encryption on the replacement without a key"
        ],
        "answer": "Set the same master key on the replacement switch",
        "explanation": "A configuration is moved either by decrypting it first or by setting **the same master key** on each device."
      },
      {
        "question": "Which preparation is required on the second switch before it is taken back to the earlier release?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Disable AES encryption but retain the master key and type-6 passwords",
          "Convert all of its weakly encrypted passwords to type-6 encrypted passwords",
          "Disable AES encryption, destroy the master key and decode type-6 passwords",
          "Keep AES encryption enabled and copy its master key to the other switch"
        ],
        "answer": "Disable AES encryption, destroy the master key and decode type-6 passwords",
        "explanation": "Before downgrading from NX-OS 5.2, AES encryption must be **disabled**, the master key destroyed and all type-6 passwords decoded."
      },
      {
        "question": "After Management Plane Protection is configured as planned, the technician tries to manage the router from the IT room through FastEthernet 0/0 using Telnet. What should the technician expect?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It is refused, as Telnet is not among the permitted protocols",
          "It is refused, as management is then possible only from the console",
          "It is accepted, provided that a valid VTY line password is entered",
          "It is accepted, as the session arrives on the management interface"
        ],
        "answer": "It is refused, as Telnet is not among the permitted protocols",
        "explanation": "Setting up the management interface determines **which management protocols are permitted** on it, and only SSH and SNMP have been allowed."
      },
      {
        "question": "During the planned work, the master key on a switch that uses type-6 encryption is deleted by mistake. What happens to the type-6 encrypted passwords on that switch?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Type-6 encryption stays active and the type-6 passwords remain readable",
          "Type-6 encryption is disabled and the type-6 passwords become unreadable",
          "Type-6 encryption pauses and the passwords move to weaker encryption",
          "Type-6 encryption is disabled and the passwords revert to plain text"
        ],
        "answer": "Type-6 encryption is disabled and the type-6 passwords become unreadable",
        "explanation": "Deleting the master key disables type-6 encryption and leaves all **type-6 encrypted passwords unreadable**."
      }
    ],
    "briefs": [
      {
        "question": "Explain to the hospital team what Management Plane Protection will change on the router, how it is configured for the planned interface and protocols, and what benefits it brings.",
        "answer": "### What changes\nThe **management plane** is the logical channel for all traffic related to administering the routing platform, and the router is managed over its network connection through it. **Management Plane Protection (MPP)** limits the interfaces over which network management packets can reach the device.\n\nAt the hospital, FastEthernet 0/0 will be designated as the management interface. Once MPP is enabled:\n- only that interface may send and receive device management communications;\n- no other interface accepts management traffic intended for the router;\n- on FastEthernet 0/0, only the permitted protocols, SSH and SNMP, are allowed.\n\nThe technician who habitually uses Telnet must therefore change to SSH, because Telnet is not on the permitted list. Telnet can also carry passwords in clear text, so this change improves security in itself.\n\n### Configuration steps\n1. Enter privileged EXEC mode with `enable`, giving the password if prompted.\n2. Enter global configuration mode with `configure terminal`.\n3. Enter control-plane host mode with `control-plane host`.\n4. Name the management interface and its allowed protocols: `management-interface FastEthernet 0/0 allow ssh snmp`.\n5. Return to privileged EXEC mode with Ctrl+Z.\n6. View the management interface details to confirm the setup. These include the interface type, the protocols enabled on it, and the numbers of processed and lost packets.\n\n### Benefits\n- Greater control over how the device is managed, and so better security.\n- Faster handling of data packets on the non-management interfaces.\n- Support for network scalability.\n- A flood of management packets on the routing and switching interfaces is prevented from reaching the CPU.\n\n### Advice before the change\nTechnicians who work over the network must be able to reach the router through FastEthernet 0/0, which faces the IT room. The team should agree on SSH for interactive sessions and keep SNMP only for the monitoring that needs it. The administration interface can later be modified or deleted with CLI commands if the hospital's arrangement changes.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain the roles of the console, AUX and VTY lines on the hospital's router, and describe how access through these lines can be authenticated.",
        "answer": "A router can be reached through several line types. Each suits a different situation, and each can require password authentication.\n\n### Console (CTY) line\nThe console port is a serial port, mostly used to access the local system through a console terminal. It appears in the configuration as line con 0 and in the output of the show line command as cty. It is used to set up a brand-new router that has no IP address yet. At the hospital, a technician standing at the cabinet would use it.\n\n### AUX line\nThis is the auxiliary port. Not all routers include one, but the hospital's router does. It is used only when the technician is locked out of the console port, so it acts as a fallback.\n\n### VTY lines\nThese are virtual terminal lines, a software function with no associated hardware. They mainly control inbound Telnet connections and can be used to check the configuration or adjust status. Most routers have five, numbered 0 to 4, and more can be created. The technicians' normal network access uses these lines. The transport input command specifies whether Telnet or SSH is used.\n\n| Line | Nature | Typical use |\n|---|---|---|\n| Console | Serial port | Local and first-time setup |\n| AUX | Auxiliary port | When locked out of the console |\n| VTY | Virtual, in software | Access over the network |\n\n### Authentication\nPassword authentication can be specified for each of these line types. A line may use:\n- a single password for all users, or\n- a separate password for each user.\n\nUser-specific passwords can be specified locally on the router, or authentication can be provided by an authentication server.\n\n### Caution with Telnet\nA line password is only the most basic step. With Telnet, passwords may cross the wire in clear text, so someone sniffing the line could read them and gain access. Since Management Plane Protection will allow only SSH and SNMP on FastEthernet 0/0, technicians managing through that interface should use SSH.\n\n### Conclusion\nThe team should use SSH on the VTY lines for routine work, keep the console for local work and the AUX port as a fallback, and require authentication on all three.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
