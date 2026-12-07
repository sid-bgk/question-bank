import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Easing Morning Congestion in a Hospital and Clinic Network",
    "description": "Nilgiri Valley Health Trust (a fictional organisation) links its main hospital with four rural clinics over a **datagram** network. Packets are routed independently and no virtual circuits are set up. Three kinds of traffic share the links: live video consultations, transfers of patient scan files, and short appointment messages.\n\nEach weekday between 10 a.m. and noon, the router at the main hospital becomes crowded. Video calls freeze, and scan transfers take far longer than usual. The administrator has set a resource-use threshold of 80% on every output line of this router. During one such morning the measured use is:\n\n| Output line | Use |\n|---|---|\n| To Clinic A | 55% |\n| To Clinic B | 93% |\n| To Clinic C | 62% |\n| To Clinic D | 48% |\n\nMost of the traffic on the Clinic B line is a scan archive sent by a server at Clinic C to a computer at Clinic B, through the main hospital router.\n\nThe team also finds that receiving computers send a separate acknowledgement for every single packet. A consultant has proposed four steps: apply backpressure at the crowded router, send choke packets, change the acknowledgement behaviour, and give packets priority classes so that the router can choose what to drop if everything else fails. You have been asked to review the plan before any money is spent on new equipment.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "The consultant proposes backpressure for this network. What is the main objection?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Backpressure prevents congestion in advance, and here it has already occurred",
          "Backpressure needs each receiver to acknowledge packets in groups of N",
          "Backpressure works only on virtual circuits, and this network uses datagrams",
          "Backpressure works only on datagram networks, and this uses virtual circuits"
        ],
        "answer": "Backpressure works only on virtual circuits, and this network uses datagrams",
        "explanation": "**Backpressure** can be used only on virtual circuits, where each node knows about the node above it."
      },
      {
        "question": "With choke packets enabled and the measured values shown, what should the main hospital router do about the line to Clinic B?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Send a choke packet to the computer at Clinic B, asking it to receive faster",
          "Send a choke packet to the source of the traffic, the server at Clinic C",
          "Send nothing, because the average use of the four lines is still below 80%",
          "Send a choke packet to every clinic, asking each one to stop all sending"
        ],
        "answer": "Send a choke packet to the source of the traffic, the server at Clinic C",
        "explanation": "Use of 93% exceeds the 80% threshold, so the router sends a **choke packet to the source**, telling it to reduce traffic."
      },
      {
        "question": "The receivers now follow an acknowledgement policy designed to reduce load. A computer at Clinic B has received a few packets of the scan archive and has no packet of its own to send back. When should it acknowledge them?",
        "codeBlock": "",
        "language": "",
        "options": [
          "When its acknowledgement timer expires",
          "As soon as each of the packets arrives",
          "When the router sends it a choke packet",
          "After the whole scan archive has arrived"
        ],
        "answer": "When its acknowledgement timer expires",
        "explanation": "Under this **acknowledgement policy** the receiver acknowledges only when it has a packet to send or when a timer expires."
      },
      {
        "question": "Load shedding becomes necessary, and the router has to drop some packets of a video consultation. Which should it discard first?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Packets of the highest priority class in the stream",
          "Older video packets, since newer ones matter more",
          "Newer video packets, since older ones matter more",
          "Packets in a random order, since all matter equally"
        ],
        "answer": "Older video packets, since newer ones matter more",
        "explanation": "Multimedia follows the **milk** policy: a fresh packet is more significant than an old one."
      }
    ],
    "briefs": [
      {
        "question": "Review the consultant's plan for the hospital network. Recommend which measures to adopt, in what order, and justify your choices.",
        "answer": "The plan should be adjusted to fit a datagram network, combining measures that prevent congestion with measures that relieve it.\n\n### Reject backpressure\nBackpressure makes a crowded node refuse packets from upstream nodes, and this spreads opposite to the data flow. It can be used only on virtual circuits, where each node knows about the node above it. The Trust routes datagrams, so it does not apply.\n\n### Use choke packets for the current hotspot\nThe technique works on both datagram and virtual circuit subnets. Each router monitors its resources and the use of its output lines. The line to Clinic B is at 93%, above the 80% threshold, so the router should send a choke packet to the source, the Clinic C server, asking it to reduce its traffic. Intermediate nodes are not informed, so relief depends on the source slowing down.\n\n### Reduce avoidable load\n1. Change the acknowledgement policy so that receivers acknowledge N packets together, or send an acknowledgement only when they have a packet to send or a timer expires. Acknowledgements are part of the network load.\n2. Prefer Selective Repeat to Go-back-N for scan transfers, because it resends only the missed packet and avoids duplicates.\n3. Design retransmission timers so that they do not add to congestion.\n\nThese are open loop policies: they aim to stop congestion building up each morning.\n\n### Keep load shedding as the last resort\nIf these efforts fail, the router may discard packets according to priority classes.\n\n| Measure | Role |\n|---|---|\n| Acknowledgement, window and timer policies | Prevention |\n| Choke packets | Relief once congestion occurs |\n| Load shedding | Final step if relief fails |\n\n### Before buying equipment\nCongestion arises when load exceeds resources. If long-term records show that demand at the main router keeps growing, provisioning more links or routers over the coming months is justified. Measurements of average load, queueing latency and packet loss will show whether the changes are working.\n\nThe recommended order is therefore to reduce avoidable load, control the hotspot with choke packets, and shed load only if both fail.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Design a load shedding policy for the hospital router that treats video consultations, scan file transfers and appointment messages appropriately.",
        "answer": "Load shedding means that a router swamped with packets it cannot handle throws some of them away. A router may drop any packet, but the Trust can choose far better by using the nature of each application.\n\n### Discard behaviour by application\n1. **Video consultations:** a fresh packet is more significant than an old one. This is the **milk** policy, so older video packets should be dropped first.\n2. **Scan file transfers:** an old packet is more crucial than a new one. This is the **wine** policy, so newer packets are the better ones to discard.\n\n### Priority classes\nAn intelligent discard policy needs the sender's cooperation. Each application should assign a priority class to its packets to show their importance. The router then drops packets of the lowest class first, followed by the next lowest, and so on.\n\nFor example, the Trust could place appointment messages in the lowest class and consultation and scan traffic in higher classes, after clinicians agree which matters most.\n\n### Header support\nOne or more header bits are needed to record the class. In ATM, for example, one bit in every cell header marks the cell as low or high priority. A single bit gives only two classes, so a finer ranking would need more bits.\n\n| Traffic | Which packet to keep | Policy |\n|---|---|---|\n| Live video | Newer | Milk |\n| Scan files | Older | Wine |\n\n### Why it should not be the main remedy\nLoad shedding is used only when methods such as admission control, choke packets and fair queuing fail to relieve the congestion. Discarded packets of a file may have to be retransmitted, and retransmission can itself make the network more congested. Retransmission timers should therefore be designed carefully, and Selective Repeat should be used so that only the missed packets are sent again.\n\n### Value of a good choice\nChoosing well which packets to reject helps the network avoid congestion collapse. Monitoring average load, queueing latency and packet loss will show whether congestion is still rising.\n\nA priority-based, application-aware discard policy therefore limits the harm done to users when dropping cannot be avoided.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Dividing One Class C Network Among Four Departments of a Training Institute",
    "description": "Meridian Skill Institute, a fictional organisation, runs its whole campus on the single class C network 192.168.50.0 with the mask 255.255.255.0. Computers, printers, IP phones and IP cameras of four departments share this one network: Admissions, Accounts, the Computer Lab and the Library. Staff complain that traffic from one department disturbs the others, and the management wants each department to be administered separately for better order and security.\n\nThe network administrator, Farida, decides to create four equal subnets from the existing block, one for each department, without requesting any new addresses. The present address requirements, including each department's router interface, are:\n\n- Admissions: 40 addresses\n- Accounts: 25 addresses\n- Computer Lab: 55 addresses\n- Library: 30 addresses\n\nThe subnets are allotted in address order: the first to Admissions, the second to Accounts, the third to the Computer Lab and the fourth to the Library.\n\nA week after the change, a junior technician reports that a new printer in the Computer Lab does not work. He had configured it with the address 192.168.50.191 because no other device in the lab was using it.\n\nIn the same week, the management announces that the Computer Lab will soon be expanded and will need 70 addresses. Farida must check her addressing plan, explain the printer fault and decide whether four equal subnets can still serve the institute.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which subnet mask should Farida apply to create the four equal subnets?",
        "codeBlock": "",
        "language": "",
        "options": [
          "255.255.255.192",
          "255.255.255.128",
          "255.255.255.224",
          "255.255.255.252"
        ],
        "answer": "255.255.255.192",
        "explanation": "Four subnets need two bits borrowed from the host portion (2^2 = 4), giving a **/26** mask, 255.255.255.192."
      },
      {
        "question": "A computer in Accounts has the address 192.168.50.99. What is the broadcast address of its subnet?",
        "codeBlock": "",
        "language": "",
        "options": [
          "192.168.50.126",
          "192.168.50.127",
          "192.168.50.255",
          "192.168.50.63"
        ],
        "answer": "192.168.50.127",
        "explanation": "The Accounts subnet starts at 192.168.50.64; setting its six host bits to 1 gives **192.168.50.127**."
      },
      {
        "question": "Why does the printer configured with 192.168.50.191 fail to work?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It was given the network address of the lab subnet",
          "It was given an address outside the institute's block",
          "It was given a host address from the Library subnet",
          "It was given the broadcast address of the lab subnet"
        ],
        "answer": "It was given the broadcast address of the lab subnet",
        "explanation": "The third subnet runs from 192.168.50.128 to 192.168.50.191, so .191 is its **broadcast address** and cannot be assigned to a host."
      },
      {
        "question": "What is the range of valid host addresses for the Library, which holds the fourth subnet?",
        "codeBlock": "",
        "language": "",
        "options": [
          "192.168.50.193 to 192.168.50.254",
          "192.168.50.129 to 192.168.50.190",
          "192.168.50.225 to 192.168.50.254",
          "192.168.50.192 to 192.168.50.255"
        ],
        "answer": "192.168.50.193 to 192.168.50.254",
        "explanation": "The fourth subnet address is .192 and it holds 62 hosts, so hosts run from **.193** (subnet address + 1) to **.254** (subnet address + 62)."
      },
      {
        "question": "What is the longest prefix that gives a single subnet enough host addresses for the expanded Computer Lab?",
        "codeBlock": "",
        "language": "",
        "options": [
          "/25",
          "/24",
          "/26",
          "/27"
        ],
        "answer": "/25",
        "explanation": "A /26 holds only 2^6 - 2 = 62 hosts, while a **/25** holds 2^7 - 2 = 126; /24 would also be large enough but is not the longest such prefix."
      }
    ],
    "briefs": [
      {
        "question": "Prepare Farida's addressing plan for the four departments. For each, give the subnet address, host range and broadcast address, and justify that the plan meets the present requirement.",
        "answer": "The institute has one class C network, 192.168.50.0/24, and needs four subnets. Subnetting breaks this network into smaller networks by using bits from the host portion.\n\n### Choosing the mask\nFour subnets require two bits, because 2^2 = 4. Subnetting bits in a class C network start at bit 25 and run from left to right without gaps, so bits 25 and 26 are used. The mask becomes **/26**, or 255.255.255.192.\n\n### Hosts per subnet\nSix host bits remain, so each subnet holds 2^(32 - 26) - 2 = **62 hosts**. The block size is 64: one network address, 62 host addresses and one broadcast address.\n\n### Addressing plan\n| Department | Subnet address | First host | Last host | Broadcast | Needed |\n|---|---|---|---|---|---|\n| Admissions | 192.168.50.0 | .1 | .62 | .63 | 40 |\n| Accounts | 192.168.50.64 | .65 | .126 | .127 | 25 |\n| Computer Lab | 192.168.50.128 | .129 | .190 | .191 | 55 |\n| Library | 192.168.50.192 | .193 | .254 | .255 | 30 |\n\nThe first host is the subnet address plus one, the last host is the subnet address plus 62, and the broadcast address has all host bits set to 1.\n\n### Justification\n- The largest requirement, 55 addresses in the Computer Lab, fits within 62.\n- The other three departments also fit and have room for some additions.\n- Every device that sends data using IP, including printers, phones and cameras, can receive a valid host address.\n- Each department is now a separate network, which serves the aim of better administration and security.\n- No new addresses are requested, since all four subnets come from the original block.\n\n### Checking a host\nTo confirm which subnet a device belongs to, its address is ANDed with 255.255.255.192. For example, 192.168.50.150 gives 192.168.50.128, so that device belongs to the Computer Lab. A device placed in the wrong range for its department should be given a new address.\n\nThe /26 plan therefore satisfies the present requirement of all four departments.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "The Computer Lab will need 70 addresses. Analyse whether the four equal subnets can still be used, and recommend a way forward using only the existing 192.168.50.0 block.",
        "answer": "The present plan divides 192.168.50.0 into four /26 subnets. The expansion must be tested against the host capacity of that plan.\n\n### Capacity of the present plan\nA /26 subnet has six host bits, so it holds 2^6 - 2 = **62 hosts**. Seventy addresses do not fit. The network and broadcast addresses cannot be used to make up the shortfall, because they cannot be allocated to hosts.\n\n### Size needed\nA /25 subnet has seven host bits and holds 2^7 - 2 = **126 hosts**. This is the smallest subnet that serves 70 addresses.\n\n### Why four equal subnets no longer work\nA /25 takes 128 of the 256 addresses, half of the whole block. Four subnets of that size cannot be made from one class C network, so equal sizes must be given up.\n\n### Recommended plan\nDivide the block into contiguous sub-blocks of different sizes:\n\n| Department | Subnet | Hosts available | Needed |\n|---|---|---|---|\n| Computer Lab | 192.168.50.0/25 | 126 | 70 |\n| Admissions | 192.168.50.128/26 | 62 | 40 |\n| Library | 192.168.50.192/27 | 30 | 30 |\n| Accounts | 192.168.50.224/27 | 30 | 25 |\n\nThe broadcast addresses are .127, .191, .223 and .255 respectively. The block sizes add up to 128 + 64 + 32 + 32 = 256 addresses, so the sub-blocks fill the network without overlapping.\n\n### Points to watch\n- The Library's 30 addresses exactly fill its /27, leaving no room for growth.\n- Accounts has only five spare addresses.\n- Router interfaces and devices must be reconfigured, since each router interface needs its own IP address and subnet.\n- The faulty printer must be given a valid host address, lying between its subnet address and broadcast address, and not already in use.\n\nIf further growth is expected in the Library or Accounts, this block will be insufficient and more addresses will be needed.\n\nUnequal subnets can therefore accommodate the expansion within the existing block, but with little spare capacity.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
