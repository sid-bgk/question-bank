import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Separating Departments on the Switch of a Small Accounting Firm",
    "description": "Meridian Ledger Associates is a fictional accounting firm with 24 employees on one floor. All of their computers are connected to a single switch that has never had any VLAN configured. The staff belong to two departments: Accounts, with 10 computers, and Sales, with 14 computers.\n\nTwo problems have been reported. First, Accounts handles confidential payroll data, and the partners are worried that broadcasts from that department can be received by every computer in the office. Second, a lot of broadcast and multicast traffic meant for one department also reaches the other, wasting bandwidth.\n\nThe network trainee proposes creating VLAN 10 for Accounts and VLAN 20 for Sales on the existing switch. Ports fa0/1 to fa0/10 will serve Accounts, and ports fa0/11 to fa0/24 will serve Sales. The computers are ordinary machines that do not understand VLAN formats or membership. The partners also want Accounts staff to be able to send selected files to a Sales computer after the change. The firm has a limited budget and would prefer not to buy a separate switch for each department.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Before the trainee makes any change, in which VLAN are the computers of both departments?",
        "codeBlock": "",
        "language": "",
        "options": [
          "VLAN 0",
          "VLAN 1002",
          "VLAN 2",
          "VLAN 1"
        ],
        "answer": "VLAN 1",
        "explanation": "VLAN 1 is the switch's **default VLAN**, so ports that have not been reassigned belong to it."
      },
      {
        "question": "Which command sequence correctly places the Accounts ports in their VLAN?",
        "codeBlock": "",
        "language": "",
        "options": [
          "int range fa0/1-10, switchport mode access, switchport access vlan 20",
          "int range fa0/11-24, switchport mode access, switchport access vlan 10",
          "int range fa0/1-10, switchport mode access, switchport access vlan 10",
          "int range fa0/1-10, switchport mode access, switchport access vlan 1"
        ],
        "answer": "int range fa0/1-10, switchport mode access, switchport access vlan 10",
        "explanation": "The Accounts ports are fa0/1 to fa0/10, so that **interface range** is set to access mode and assigned to VLAN 10."
      },
      {
        "question": "The firm later adds a second VLAN-aware switch and wants one link between the two switches on which every device is VLAN-aware and frames are tagged. Which link is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Hybrid link",
          "Trunk link",
          "Access link",
          "Untagged link"
        ],
        "answer": "Trunk link",
        "explanation": "A **trunk link** requires all connected devices to be VLAN-aware and carries tagged frames."
      },
      {
        "question": "After the change, a new Sales employee's computer is plugged into port fa0/5 and the switch configuration is left as it is. Whose broadcasts will this computer receive?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Those of both department VLANs",
          "Those of neither department VLAN",
          "Those of the Accounts VLAN",
          "Those of the Sales VLAN"
        ],
        "answer": "Those of the Accounts VLAN",
        "explanation": "VLAN membership was given to **switch ports**. Port fa0/5 is in VLAN 10, so the computer is in the Accounts broadcast domain whatever its user's department."
      }
    ],
    "briefs": [
      {
        "question": "Write a step-by-step plan for implementing the trainee's proposal on the firm's switch, covering the choice of VLAN numbers, VLAN creation, port assignment and checks of the result.",
        "answer": "The plan creates two logical groups on the existing switch, so that each department has its own broadcast domain.\n\n### 1. Choose the VLAN numbers\nVLAN 10 (Accounts) and VLAN 20 (Sales) lie in the standard range of 2-1001, so they can be created, edited and later deleted. VLAN 1 is the default and cannot be edited or deleted, while VLANs 0 and 4095 are reserved.\n\n### 2. Create the VLANs\nCreating a VLAN requires a VLAN ID and a VLAN name. In configuration mode, define VLAN 10 with a name for Accounts, then VLAN 20 with a name for Sales.\n\n### 3. Assign the ports\nThis is the most crucial step, because creating VLANs alone does not place any computer in them. Ports can be configured as ranges:\n\n1. Select the interface range for fa0/1 to fa0/10.\n2. Set the switchport mode to access.\n3. Set the access VLAN to 10.\n4. Select the interface range for fa0/11 to fa0/24.\n5. Set the mode to access and the access VLAN to 20.\n\nAccess mode suits these computers because they are VLAN-unaware, and frames on access links are untagged.\n\n### 4. Check the separation\n\n| Check | Expected result |\n|---|---|\n| Broadcast from an Accounts computer | Received only within VLAN 10 |\n| Broadcast from a Sales computer | Received only within VLAN 20 |\n| Packets between departments | Not forwarded without inter-VLAN routing |\n\n### 5. Allow the required exchange\nBecause the partners want selected files to reach Sales, configure inter-VLAN routing between VLAN 10 and VLAN 20, and then repeat the checks. Access between the groups can be restricted, for example with a firewall.\n\n### 6. Maintain\nWhen staff join, leave or change department, hosts can be added or removed and ports assigned to the appropriate VLAN. No separate switch per department is needed.\n\nThe result is two broadcast domains on one switch, which addresses both reported problems.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Justify to the partners why VLANs on the existing switch address their concerns about confidentiality, wasted bandwidth and cost. State what VLANs alone will not do.",
        "answer": "The proposal keeps the existing switch and divides it logically, which responds to each of the three concerns.\n\n### Confidentiality\nAt present the 24 computers form one broadcast domain, so sensitive data broadcast by Accounts can reach any machine, including one used by an outsider. With a separate VLAN for Accounts, the firm can regulate the broadcast domain, set up firewalls and restrict access. VLANs can also be used to notify the network administrator of an intrusion.\n\n### Wasted bandwidth\nA network carries a lot of broadcast and multicast traffic. Without VLANs, traffic meant for a few users is delivered to every device in the domain. With two VLANs, a broadcast from Sales stays among the Sales computers and one from Accounts among the Accounts computers. Irrelevant destinations no longer receive it, so less capacity is wasted.\n\n### Cost and management\nVLANs can build broadcast domains without costly routers, and the firm does not need a separate switch for each department. Smaller broadcast domains are easier to manage than one large domain. Grouping by department also matches how the firm is organised, and hosts can be added or removed as staff numbers change.\n\n### What VLANs alone will not do\n\n| Need | What is also required |\n|---|---|\n| Sending files from Accounts to Sales | Inter-VLAN routing |\n| Removing malware from a computer | Antivirus software |\n| Protecting individual shared resources | A unique name and password |\n| Checking traffic to and from the internet | A firewall |\n\nThe partners should understand that separation is the starting point. Once routing is enabled between the two VLANs, they must still decide what access is allowed, and each computer still needs its own protection against malware.\n\nOn balance, the VLAN design gives each department its own domain, reduces unnecessary traffic and avoids extra hardware for separation, provided that access between departments is deliberately controlled and other safeguards remain in place.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
