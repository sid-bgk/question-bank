import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Extending and Upgrading the Ethernet of a District Library",
    "description": "The Hillview District Library runs a traditional 10 Mbps Ethernet. Twelve staff and public computers in the main reading hall are connected through an Ethernet hub, so they share one transmission medium. The librarians report that during busy hours, when many computers are sending at once, work on the network slows down noticeably.\n\nThree changes are planned. First, a new children's section will open at the far end of the building. The cable run from the hub to this section is about 170 metres, and a single cable span of about 100 metres is the most the installer is willing to rely on. Second, the library has bought a small wireless network for visitors and wants it joined to the wired Ethernet. Third, two servers in the back office exchange a nightly backup of 90,000 megabits. The backup must finish within 150 seconds, because both servers are restarted soon afterwards. The two servers will be given a direct link of their own, separate from the shared segment in the reading hall.\n\nThe library's manager, Ms. Rao, has asked a trainee to explain which devices and which Ethernet speed are needed, and why the reading hall becomes slow when many people use it. She has a limited budget and wants each purchase to be justified by a clear need. For calculations, assume that a link delivers its full rated speed and that protocol overhead can be ignored.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which device should be placed on the run to the children's section so that the longer distance can be covered?",
        "codeBlock": "",
        "language": "",
        "options": [
          "USB-to-Ethernet dongle",
          "Bridge",
          "Network adapter",
          "Repeater"
        ],
        "answer": "Repeater",
        "explanation": "A **repeater** connects cables and lets Ethernet cover longer distances than a single span."
      },
      {
        "question": "Which device is suited to joining the visitors' wireless network to the library's Ethernet?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Hub",
          "Bridge",
          "Network adapter",
          "Repeater"
        ],
        "answer": "Bridge",
        "explanation": "A **bridge** connects an Ethernet network to another form of network, such as a wireless one."
      },
      {
        "question": "What is the slowest Ethernet generation on the server link that meets the backup deadline?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Traditional Ethernet",
          "Fast Ethernet",
          "Gigabit Ethernet",
          "10 Gigabit Ethernet"
        ],
        "answer": "Gigabit Ethernet",
        "explanation": "90,000 megabits take 900 seconds at 100 Mbps but only 90 seconds at 1,000 Mbps, so **Gigabit Ethernet** is the slowest option within 150 seconds."
      },
      {
        "question": "At a busy moment, two reading hall computers find the medium free and start sending together. A trainee says only the computer that started slightly later has to send again. What actually happens?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The hub holds the later frame and forwards it after the earlier one",
          "Only the later transmission fails, and the earlier one is delivered",
          "Both frames are delivered, but each arrives at half the normal speed",
          "Both transmissions fail, and both computers must send again"
        ],
        "answer": "Both transmissions fail, and both computers must send again",
        "explanation": "When a **collision** happens, both transmissions fail, so both transmitting computers have to retransmit, after delays worked out using random times."
      }
    ],
    "briefs": [
      {
        "question": "Explain to Ms. Rao why the reading hall network slows down when many computers send at once.",
        "answer": "The slowdown follows from the way traditional Ethernet shares one medium among all its devices.\n\n### One shared medium\n\nThe twelve computers in the hall use a single transmission medium. Each has an Ethernet (MAC) address, and a sending computer uses these addresses to name the intended recipient. Data travels in **frames**, each made of a header, a data section and a footer, with a total length of no more than 1,518 bytes. The header holds both the receiver's and the sender's addresses. Every frame reaches all devices; each one compares the address in the header with its own and then reads or discards the frame.\n\n### How a computer sends\n\n1. Before transmitting, a computer checks whether the medium is available or a transmission is already in progress.\n2. If the medium is available, it broadcasts onto the cable.\n3. Two computers may run this check at roughly the same time, both find the medium free and broadcast together.\n\n### Collisions and retransmission\n\nEthernet does not forbid simultaneous broadcasts; this is a deliberate performance compromise. When a **collision** happens, both transmissions fail and both computers must send again. An algorithm based on random delay times decides how long each waits before retransmitting. The network adapter carries out this method. The conventional protocol covering broadcasting, listening and collision detection is **CSMA/CD**.\n\n### Application to the library\n\nDuring busy hours many computers want to send at once, so the chance that two of them start together is higher. Every collision wastes both attempts, and the data has to be sent a second time after a delay. The medium is therefore occupied by failed transmissions and repeats, and users experience slow work.\n\n### The server link\n\nSome later Ethernet versions use the full-duplex protocol instead of CSMA/CD. It lets two points send and receive simultaneously without listening, which suits a direct link between the two servers.\n\nIn short, the hall slows because shared access allows collisions, and each collision forces repeated work.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Recommend the equipment and Ethernet speed for the library's three planned changes, and justify each choice.",
        "answer": "Each change has a different need, so each purchase should answer one of them.\n\n### 1. Children's section: a repeater\n\nThe run is about 170 metres, longer than the 100-metre span the installer will rely on. The reach of Ethernet cables is restricted. A **repeater** connects cables and allows longer distances to be covered, so one placed part of the way along divides the run into two spans, each within 100 metres. The existing hub is itself a common form of repeater equipment. Switches and routers are different devices, although they are sometimes mistaken for hubs.\n\n### 2. Visitors' wireless network: a bridge\n\nHere the need is not distance but joining two different forms of network. A **bridge** connects an Ethernet network to another form of network, such as a wireless network. A repeater would only extend the cabling.\n\n### 3. Server backup: Gigabit Ethernet\n\nThe backup of 90,000 megabits must finish within 150 seconds.\n\n| Ethernet type | Speed | Transfer time |\n|---|---|---|\n| Traditional | 10 Mbps | 9,000 s |\n| Fast | 100 Mbps | 900 s |\n| Gigabit | 1,000 Mbps | 90 s |\n\nOnly **Gigabit Ethernet** among these meets the deadline. 10 Gigabit Ethernet would also be fast enough, but it is far more than the requirement and is not available to the typical consumer, so it is hard to justify on a limited budget.\n\nBecause the servers have a direct link between two points, a full-duplex Ethernet connection is appropriate: both ends can send and receive at the same time without first listening to the medium.\n\n### Connecting the servers\n\nEach server needs an Ethernet network adapter and port for the chosen speed. An Ethernet cable is plugged into the port; a device without Ethernet connectivity can use an adapter dongle.\n\nThe recommendation is therefore a repeater for distance, a bridge for the wireless network and a Gigabit full-duplex link for the backup, with each item tied to a stated requirement.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Moving Scan Files Between Two Branches of a Diagnostic Centre",
    "description": "Neelkanth Diagnostics runs a collection branch and a head office in two different towns, joined through an internetwork of routers. At the branch, twelve workstations are connected to the same communication channel. Each evening a technician sends the day's scan files, about 900 MB in all, to a server at the head office. On that server an imaging program and a billing program run at the same time.\n\nThe centre has recorded the following complaints and concerns:\n\n- On three evenings the link failed when roughly 700 MB had been sent, and the technician had to send everything again from the first byte.\n- An auditor has pointed out that patient names and results cross the network in readable form.\n- The head office computers use a different method of encoding characters from the branch computers, so some patient names appear as meaningless symbols.\n- Staff want to be sure that scan data reaches the imaging program and not the billing program.\n- Several branch workstations often have data ready to send at the same moment.\n\nThe centre's IT consultant has decided to examine each point against the seven layers of the OSI model, so that the correct function can be added or checked in the new transfer software and network.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which change would stop the technician from having to resend all the files after the link fails at about 700 MB?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Presentation layer compression that prevents link failure",
          "Network layer routing that gives each packet a port address",
          "Data link layer addresses that name each frame's destination",
          "Session layer checkpoints from which transfer can restart"
        ],
        "answer": "Session layer checkpoints from which transfer can restart",
        "explanation": "The **session layer** inserts checkpoints, and after a fault the transmission restarts from a checkpoint instead of from the beginning."
      },
      {
        "question": "To answer the auditor, the consultant wants patient details changed into a different format before they are sent over the network. Which OSI function is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Segmentation at the transport layer",
          "Dialogue control at the session layer",
          "Framing at the data link layer",
          "Encryption at the presentation layer"
        ],
        "answer": "Encryption at the presentation layer",
        "explanation": "**Encryption**, a presentation layer function, changes the sender's information into a different format to guarantee privacy."
      },
      {
        "question": "What must the transport layer include so that scan data arriving at the head office server is handed to the imaging program?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A checkpoint in the data series",
          "A hardware address in the header",
          "A CRC value in the frame trailer",
          "A port address in the header"
        ],
        "answer": "A port address in the header",
        "explanation": "The transport layer inserts the **service-point address**, or port address, so that data reaches the right process and not just the right computer."
      },
      {
        "question": "Several branch workstations on the shared channel have data ready at the same moment. Which layer's protocols decide which workstation has control of the channel?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Session layer",
          "Transport layer",
          "Data link layer",
          "Network layer"
        ],
        "answer": "Data link layer",
        "explanation": "When devices share one channel, **data link layer** protocols determine which device controls it at a given time."
      }
    ],
    "briefs": [
      {
        "question": "Recommend how session layer and presentation layer functions should be used to deal with the centre's interrupted transfers, readable patient details and garbled names. Justify your recommendation.",
        "answer": "Three of the centre's complaints concern how the exchange is organised and how the information is represented, which are the concerns of the session and presentation layers.\n\n### Interrupted transfers: session layer\nThe session layer establishes, maintains and synchronises communication between devices. When data is transferred in a series, it inserts **checkpoints**. The new software should therefore place checkpoints at regular points in the 900 MB transfer. If the link then fails at about 700 MB, transmission restarts from a checkpoint rather than from the first byte. This method is called synchronisation and recovery.\n\n### Readable patient details: encryption\nPatient names and results should be **encrypted** before transmission. Encryption is the process of changing the sender's information into a different format and sending the resulting message through the network. It is required to guarantee privacy, so it directly answers the auditor's concern.\n\n### Garbled names: translation\nDifferent computers may use different encoding methods, and the presentation layer is responsible for ensuring compatibility between them. It should **translate** the data from the sender's own format into a common format, with conversion again at the receiving end. This is why the presentation layer is described as a network's data translator.\n\n### Justification\n\n| Complaint | Layer | Function |\n|---|---|---|\n| Full resend after failure | Session | Checkpoints and recovery |\n| Readable patient data | Presentation | Encryption |\n| Meaningless symbols | Presentation | Translation |\n\nEach remedy sits in the layer that already owns that duty. Since OSI layers are self-contained and perform their tasks separately, the consultant can add and check these functions as distinct tasks. Routing and addressing in the lower layers move the data to the head office but do not deal with its format or meaning, so changing them would not solve these three complaints.\n\nA further optional step is **data compression**, also a presentation layer function, which reduces the number of bits to be transferred and so lightens the evening transfer.\n\nIn short, the centre should add checkpoints at the session layer, and encryption and translation at the presentation layer.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain how the transport, network and data link layers together carry a scan file from a branch workstation to the imaging program on the head office server.",
        "answer": "Delivering a scan file requires reaching the correct program, the correct computer and the correct device on a local link. The three layers divide this work.\n\n### 1. Transport layer: process to process\nThe transport layer receives the file's data from the layer above and splits it into **segments**, giving each a sequence number. It inserts a header carrying the **port address**, which picks out the imaging program rather than the billing program running on the same server. At the destination it uses the sequence numbers to reassemble the data. Its flow control and error control work end to end, from the branch workstation to the head office server.\n\nA connection-oriented service would suit this transfer: a connection is established with the transport layer of the server before packets are delivered, and all packets travel by a single path.\n\n### 2. Network layer: computer to computer\nThe network layer turns what it receives into **packets** and adds source and destination addresses that identify devices on the internet. Between the two towns it performs **routing**, identifying the best path from source to destination among many paths, and taking account of network circumstances and service priority. Routers are the layer 3 devices that provide this service.\n\n### 3. Data link layer: across the link\nThe data link layer places the data in **frames**, adding a header with hardware source and destination addresses and a trailer. A CRC value in the trailer allows errors to be detected so that corrupted frames can be retransmitted. On the branch's shared channel, its protocols decide which of the twelve workstations has control at any moment.\n\n| Layer | Unit | Main concern |\n|---|---|---|\n| Transport | Segment | Right process, complete message |\n| Network | Packet | Right computer, best path |\n| Data link | Frame | Error-free transfer between devices |\n\nBelow these, the physical layer transports the individual bits from one node to another.\n\nTogether, the three layers ensure that the file arrives complete at the intended program, follows a suitable route and crosses each link reliably.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
