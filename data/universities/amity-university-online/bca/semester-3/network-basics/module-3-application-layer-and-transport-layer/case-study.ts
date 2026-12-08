import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Tracing an Admission Letter at a Training Institute",
    "description": "Northfield Skills Institute, a fictional training centre, sends admission letters by e-mail. Its office staff write messages in a mail program on their desktop computers, and the institute's mail domain is northfield.example. Applicants use addresses at many other domains.\n\nOn Monday, a clerk named Asha prepares an admission letter for an applicant, Dev, whose address is dev@brightmail.example. She types the subject, writes the letter and presses Send. Dev is travelling and does not open his mail until Wednesday evening.\n\nOn the same day Asha has two other tasks. First, she sends a fee reminder to an address in which the recipient part has been typed wrongly. Second, the institute wants to send notices to a partner centre in a remote area whose users do not use the TCP/IP protocol. The institute also plans to send one welcome notice, with a campus photograph, to all sixty new applicants.\n\nThe institute's new IT assistant has been asked to explain to the office staff what happens to a message after the Send button is pressed, which component does each job, and what the staff should expect when something goes wrong. At present the staff believe that a letter travels straight from Asha's desktop to Dev's laptop, and that it will be lost if the laptop is switched off.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "To find where Asha's letter to Dev should be sent, what does the Mail Transfer Agent look up?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The MX record for brightmail.example in the Domain Name System",
          "The MX record for northfield.example in the Domain Name System",
          "The username dev in the address book of Asha's mail program",
          "The IP address of Dev's laptop in Asha's Mail User Agent"
        ],
        "answer": "The MX record for brightmail.example in the Domain Name System",
        "explanation": "The MTA looks for the destination domain through its **MX record** in DNS."
      },
      {
        "question": "Dev's laptop stays switched off from Monday until Wednesday. Where does the admission letter wait after it reaches his mail domain?",
        "codeBlock": "",
        "language": "",
        "options": [
          "In Asha's Mail User Agent, which resends it when he logs in",
          "At the Mail Delivery Agent, which stores it until he retrieves it",
          "On the sending MTA, which holds it until his laptop replies",
          "In the DNS server, beside the MX record of his mail domain"
        ],
        "answer": "At the Mail Delivery Agent, which stores it until he retrieves it",
        "explanation": "The incoming server, the **Mail Delivery Agent**, stores the e-mail and waits for the user to retrieve it."
      },
      {
        "question": "What should Asha expect for the fee reminder whose recipient address is wrong?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The receiving server corrects the address and delivers it",
          "The user agent rewrites the body to report the mistake",
          "The mail gateway delivers it without using TCP/IP",
          "The receiving server responds with an error message"
        ],
        "answer": "The receiving server responds with an error message",
        "explanation": "SMTP servers can deal with problems such as bad addresses: the **receiving server replies with an error message**."
      },
      {
        "question": "Which arrangement allows the institute's notices to reach the users at the partner centre?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Relaying the mail through a mail gateway",
          "Submitting each notice twice on TCP port 25",
          "Adding a second user agent on Asha's computer",
          "Looking up the MX record of the sender's domain"
        ],
        "answer": "Relaying the mail through a mail gateway",
        "explanation": "Through the relaying system, a **mail gateway** can send e-mail to users who do not use the TCP/IP protocol."
      }
    ],
    "briefs": [
      {
        "question": "Trace the journey of Asha's admission letter from composition until Dev reads it, and correct the staff's belief that it travels directly between the two computers.",
        "answer": "The letter does not travel straight from Asha's desktop to Dev's laptop. It passes through several agents, each with its own job, and is stored for Dev until he asks for it.\n\n### 1. Composition\nAsha writes the letter in a **Mail User Agent (MUA)**, software that sends and receives mail. The message has two parts. The **header** holds the sender and recipient addresses and descriptive information such as the subject. The **body** holds the letter itself. The header is like an envelope with the recipient's address, and the body is like the letter inside.\n\n### 2. Submission\nWhen Asha presses Send, her mail client uses **SMTP on TCP port 25** to pass the finished message to the SMTP server.\n\n### 3. Distribution\nDev's address has two parts: the username `dev` and the domain `brightmail.example`. This domain differs from the sender's domain, northfield.example, so the message is forwarded to a **Mail Transfer Agent (MTA)**. The MTA looks up the **MX record** for the destination domain in the Domain Name System. Once the record is found, the MTA connects to the exchange server and sends the message. With relaying, further MTAs may carry it on the way.\n\n### 4. Receipt and processing\nThe exchange server hands the incoming message to the incoming server, the **Mail Delivery Agent (MDA)**. The MDA stores it and waits for Dev to retrieve it.\n\n### 5. Access and retrieval\nOn Wednesday, Dev uses his MUA to retrieve the letter saved in the MDA. He must give a login and password.\n\n### What the staff should understand\n\n| Belief | What actually happens |\n|---|---|\n| The letter goes directly to Dev's laptop | It goes through the SMTP server, MTA, exchange server and MDA |\n| It is lost if the laptop is off | The MDA keeps it until Dev retrieves it |\n| Sending and reading happen together | Delivery and retrieval are separate stages |\n\nThis separation of delivery from retrieval is why Dev can open the letter two days after it was sent.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Advise the institute on how SMTP deals with its other needs: the wrongly typed address, the partner centre that does not use TCP/IP, and the welcome notice with a photograph for sixty applicants.",
        "answer": "SMTP is a set of communication rules that lets applications send electronic mail over the internet. It is mostly used to establish communication rules between servers, and its features cover all three of the institute's needs.\n\n### Wrongly typed address\nSMTP servers have a mechanism for identifying themselves and stating the type of communication they are attempting. They also have a system for dealing with problems such as an inaccurate e-mail address. When the fee reminder carries an incorrect recipient address, the **receiving server responds with an error message**.\n\nAdvice to staff:\n1. Read any error message returned after sending.\n2. Check both parts of the address, the username and the domain name.\n3. Correct the address and send the reminder again.\n\n### Partner centre without TCP/IP\nA simple arrangement has one **Mail Transfer Agent (MTA)** on the sending side and one on the receiving side. SMTP can be extended with a **relaying system**, in which more MTAs, each acting as a client or a server, pass the message along. Using relaying, a **mail gateway** can send e-mail to users who do not use the TCP/IP protocol. The gateway is itself a message transfer agent. The institute should therefore reach the partner centre through such a gateway rather than assume direct TCP/IP delivery. SMTP can also deliver messages through networks that are not connected to the internet.\n\n### Welcome notice for sixty applicants\nSMTP can send a **single message to one or many recipients**, so Asha need not write sixty separate letters. The message can contain text, audio, video and images, so the campus photograph can go with the written welcome.\n\n### Summary\n\n| Need | SMTP feature |\n|---|---|\n| Bad address | Error message from the receiving server |\n| Non-TCP/IP partner | Relaying through a mail gateway |\n| Bulk notice with a photograph | One message, many recipients, several media types |\n\nThe institute can meet all three needs with SMTP, provided that staff act on error messages and that the partner centre is served through a gateway.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Transport Protocol Choices for a College's Online Examination System",
    "description": "Hillview College is building an online examination system for 600 candidates, who sit in four computer laboratories and connect to one examination server across the campus network. The server has a single IP address and runs three services.\n\nFirst, at the end of the paper each candidate uploads an answer script of about 2 MB. Every byte must reach the server, in the correct order, because a damaged or incomplete script cannot be marked. Most candidates are expected to upload within the same two minutes.\n\nSecond, the server sends each candidate a short message every second giving the time remaining. If one message is lost, the next one replaces it a second later, so there is no value in sending an old message again.\n\nThird, candidates can type queries to a help desk through a text chat, and every query must reach the invigilator.\n\nDuring a trial run, the network team noticed that the link to the server became congested when many uploads started together. A developer asked whether the upload service could be written over UDP to avoid being slowed down. Another team member wondered how the server would keep the data of hundreds of candidates and three services apart when everything arrives at the same IP address. You are asked to advise the team on the transport layer design of the system.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which transport protocol should carry the answer scripts that candidates upload at the end of the examination?",
        "codeBlock": "",
        "language": "",
        "options": [
          "UDP, because it checks errors and resends lost data",
          "IP alone, because it guarantees that segments arrive",
          "TCP, because it delivers data accurately and in order",
          "UDP, because it delivers data accurately and in order"
        ],
        "answer": "TCP, because it delivers data accurately and in order",
        "explanation": "Scripts must arrive complete, and **TCP** guarantees accurate, in-order delivery using sequence numbers, acknowledgements and timers."
      },
      {
        "question": "The team proposes sending the live timer updates over UDP. What must they accept?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Some updates may not reach the candidate's process intact",
          "The updates will be slowed by UDP's congestion control",
          "Each update must wait until a connection has been established",
          "The updates cannot be directed to a particular process"
        ],
        "answer": "Some updates may not reach the candidate's process intact",
        "explanation": "**UDP is unreliable**: it cannot ensure that data from one process reaches the target process intact, though it still delivers process to process."
      },
      {
        "question": "On the examination server, uploads, timer messages and help-desk chat all arrive at one IP address. What lets the transport layer separate them?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The window size advertised by each candidate's computer",
          "Routing by the intermediate routers using application names",
          "The congestion window maintained by each candidate's computer",
          "Demultiplexing to sockets using fields such as port numbers"
        ],
        "answer": "Demultiplexing to sockets using fields such as port numbers",
        "explanation": "Transport-layer **demultiplexing** reads the segment fields, including the destination port, and passes each segment to the right socket."
      },
      {
        "question": "What is the strongest network-wide objection to the developer's idea of uploading the scripts over UDP so that they are not slowed down?",
        "codeBlock": "",
        "language": "",
        "options": [
          "UDP carries no port numbers, so uploads cannot be told from chat",
          "UDP senders slow down more sharply than TCP senders when links fill",
          "Unregulated senders can cause heavy loss and crowd out TCP sessions",
          "UDP requires a connection for each candidate, which overloads routers"
        ],
        "answer": "Unregulated senders can cause heavy loss and crowd out TCP sessions",
        "explanation": "UDP has **no congestion control**, so many fast senders can overflow routers, raise loss rates and crowd out TCP sessions."
      }
    ],
    "briefs": [
      {
        "question": "Recommend a transport protocol for the script uploads and for the live timer updates, and justify each choice.",
        "answer": "The two services have different needs, and the application developer must choose between **TCP** and **UDP** when creating each network application.\n\n### Script uploads: TCP\nAn answer script is useful only if it arrives whole. IP underneath gives only best-effort service: it does not ensure delivery, ordering or integrity. TCP adds the missing guarantees.\n\n1. It offers a dependable, **connection-oriented** service.\n2. Sequence numbers, acknowledgements and timers ensure the data is transferred accurately and in order.\n3. Flow control keeps a candidate's laptop from overrunning the receiving side.\n4. A checksum detects corrupted segments, which are discarded and retransmitted.\n5. Congestion control limits the sending rate when 600 candidates upload together, which helps stop any one connection from flooding the links and routers.\n\nThe cost is that uploads may slow down at the closing time, because TCP deliberately restrains senders on a congested network. The team should allow for this when fixing the deadline.\n\n### Timer updates: UDP\nA timer message is sent every second, so an old value is quickly replaced by the next one. UDP is a suitable choice because:\n\n- it is **connectionless**, so no link has to be established before sending;\n- it still provides process-to-process delivery and error checking;\n- a lost update need not be recovered, as a newer one follows.\n\nThe team must accept that UDP is unreliable: some updates may not arrive, and UDP traffic is not controlled by any congestion mechanism. The client program should therefore keep counting locally and correct itself when an update arrives. If the college required every message to arrive, reliability would have to be built into the application with acknowledgements and retransmission, which is difficult and time-consuming to develop, or TCP would have to be used.\n\n### Summary\n\n| Service | Protocol | Main reason |\n|---|---|---|\n| Script upload | TCP | Complete, ordered delivery |\n| Timer update | UDP | No setup, loss is tolerable |\n\nThe choice therefore follows from whether the service can tolerate loss.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Trace what happens to a candidate's answer script from the moment the examination client hands it to the transport layer until the server application receives it.",
        "answer": "The transport layer provides **logical communication** between the client program on the candidate's laptop and the server program. To the applications, the two machines appear directly connected, although campus switches and routers lie between them.\n\n### At the candidate's laptop\n\n1. The client application passes the script, as a message, through its socket to the transport layer.\n2. Because the script is large, the transport layer divides it into smaller chunks.\n3. It adds a transport header to each chunk, producing **segments**. The header includes source and destination port numbers.\n4. Data from this socket is multiplexed with data from any other sockets on the laptop, such as the help-desk chat.\n5. Each segment is passed to the network layer, which encases it in a network-layer packet, a **datagram**.\n\n### Across the network\nRouters act only on the network-layer part of the datagram. They do not process the transport segment inside, since transport protocols are implemented in end systems. IP makes a best effort but gives no assurance of delivery, order or integrity.\n\n### At the server\n\n1. The network layer takes the segment out of the datagram and passes it up to the transport layer.\n2. The transport layer processes the segment. With TCP, a checksum is used to detect corruption, and a damaged segment is discarded and treated as lost.\n3. Acknowledgements and timers allow lost segments to be retransmitted.\n4. Segments that arrive out of order are usually stored until the missing one arrives, so that the application receives data in sequence.\n5. Demultiplexing directs the data to the correct socket. With TCP, the socket is identified by source IP address, source port, destination IP address and destination port, so each of the 600 candidates is kept separate.\n6. The server application reads the data from that socket.\n\n### Result\nThe server obtains the script complete and in order, even though the underlying IP service is unreliable. The applications never handle the physical infrastructure themselves, which is the benefit of placing this work in the transport layer.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
