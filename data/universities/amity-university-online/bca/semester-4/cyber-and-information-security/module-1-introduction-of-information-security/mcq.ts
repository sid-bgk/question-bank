import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "An employee leaves a company, but the accounts department's records still show the person as working there. Which security goal is affected most directly?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Availability",
      "Confidentiality",
      "Authentication",
      "Integrity"
    ],
    "answer": "Integrity",
    "explanation": "**Integrity** concerns the accuracy and completeness of data, so records in every department should be updated to show that the person has left."
  },
  {
    "question": "A power outage leaves staff unable to open the customer database for several hours, although no data is changed or disclosed. Which property has been lost?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Authentication",
      "Integrity",
      "Confidentiality",
      "Availability"
    ],
    "answer": "Availability",
    "explanation": "**Availability** is the capacity to access data when it is needed, and a power outage is one of the things that can cause its loss."
  },
  {
    "question": "How does the aim of computer forensics differ from the aim of computer security?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Forensics protects data in transit; security protects only the data stored on equipment",
      "Forensics prevents equipment theft; security prevents illegal changes to stored data",
      "Forensics explains how a policy was broken; security keeps the system working as it should",
      "Forensics keeps the system working as it should; security explains how a policy was broken"
    ],
    "answer": "Forensics explains how a policy was broken; security keeps the system working as it should",
    "explanation": "**Computer security** seeks to keep a system running as defined by its security policies, while **computer forensics** aims to explain how a policy was broken."
  },
  {
    "question": "Which of the following is an administrative network security control, as opposed to a physical or technical one?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A lock restricting who can open the cabinet that holds the cabling",
      "A process fixing how users are verified and what access level they get",
      "A mechanism protecting data that is stored on devices in the network",
      "A mechanism protecting data while it is in transit out of the network"
    ],
    "answer": "A process fixing how users are verified and what access level they get",
    "explanation": "**Administrative security controls** are rules and processes that manage user behaviour, including how users are verified and their level of access."
  },
  {
    "question": "A firm wants its administrators to have network access but not to open certain confidential folders or connect their personal devices. Which solution fits this requirement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Antivirus and antimalware software",
      "Virtual private network (VPN)",
      "Network access control (NAC)",
      "Physical locks on cabling cabinets"
    ],
    "answer": "Network access control (NAC)",
    "explanation": "**Network access control** applies detailed access policies to both people and devices, including limits on folders and personal devices."
  },
  {
    "question": "A merchant fully protects credit card details while they travel from the customer's computer to its server. Why can the card numbers still be stolen?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are removed from the server before the payment is obtained",
      "They are stored in the merchant's database, which can be broken into",
      "They are visible on the Internet as soon as the order is validated",
      "They are sent a second time without protection to the customer"
    ],
    "answer": "They are stored in the merchant's database, which can be broken into",
    "explanation": "Securing the transit alone is not enough, because the merchant saves the card details in a **database** that an attacker may access."
  },
  {
    "question": "Why can taking a tiny sum from each of a million bank accounts be worthwhile for a computer criminal, when a similar petty scheme in the physical world may not be?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Computers perform repetitive tasks very quickly and efficiently",
      "Small sums can be moved only between accounts in different nations",
      "Computer data about accounts is not considered worth protecting",
      "Banks keep no records of transactions that involve small sums"
    ],
    "answer": "Computers perform repetitive tasks very quickly and efficiently",
    "explanation": "In **automating attacks**, the speed of computers lets a repetitive theft be carried out across huge numbers of accounts in minutes."
  },
  {
    "question": "Data mining programs combine records showing where a person shops, eats and travels, and a firm sells the profile to a buyer. Which characteristic of modern attacks does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Privacy concerns",
      "Security through obscurity",
      "Automating attacks",
      "Distance does not matter"
    ],
    "answer": "Privacy concerns",
    "explanation": "Collecting information about people and then misusing or selling it is the **privacy concern** of modern attacks."
  },
  {
    "question": "In a trusted system, what is the reference monitor mainly responsible for?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Scanning all files for malicious code",
      "Recording all costs of the security policy",
      "Making all access control decisions",
      "Encrypting all data held in databases"
    ],
    "answer": "Making all access control decisions",
    "explanation": "The **reference monitor** is a logical entity at the centre of the system that is in charge of all access control decisions."
  },
  {
    "question": "Two designs enforce the same security policy, but design X has a much smaller trusted computing base (TCB) than design Y. What follows for trusted-system assurance?",
    "codeBlock": "",
    "language": "",
    "options": [
      "X can offer the higher level of assurance",
      "X needs no hardware or firmware in its TCB",
      "Y alone is able to enforce the security policy",
      "Y can offer the higher level of assurance"
    ],
    "answer": "X can offer the higher level of assurance",
    "explanation": "The TCB is the hardware, software and firmware enforcing the policy, and **the smaller the TCB, the higher the assurance**."
  },
  {
    "question": "In a system described by the Bell-LaPadula model, a process reads a file and sends it to a printer. How are these three items classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The file is a subject; the process and printer are objects",
      "The process is a subject; the file and printer are objects",
      "The printer is a subject; the process and file are objects",
      "The process and file are subjects; the printer is an object"
    ],
    "answer": "The process is a subject; the file and printer are objects",
    "explanation": "**Subjects** are active entities such as users, processes or threads, while **objects** such as files, drives and printers are passive."
  },
  {
    "question": "A designer applies only the Bell-LaPadula model to a system. Which concern does the model leave unaddressed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sensitivity labels on objects",
      "Integrity of information",
      "Secrecy of information",
      "Information flow set by subjects"
    ],
    "answer": "Integrity of information",
    "explanation": "The **Bell-LaPadula** model discusses only confidentiality or secrecy and says nothing about information integrity."
  },
  {
    "question": "A firm runs a server at an unpublished address with no other protection, expecting that attackers will never find it. Which approach is this, and what is its weakness?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No security; the firm has deliberately chosen to leave the server open",
      "Network security; it controls access but ignores each host's services",
      "Host security; it is hard to apply as the number of machines grows",
      "Security through obscurity; adversaries have many ways to learn of it"
    ],
    "answer": "Security through obscurity; adversaries have many ways to learn of it",
    "explanation": "**Security through obscurity** relies on nobody knowing about the system, and it does not last because an adversary can find out in many ways."
  },
  {
    "question": "As an organisation grows to many varied machines, why is the network security model preferred to the host security model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Securing each host separately scales better than controlling network access to hosts",
      "Enforcing security on every host separately is unsafe even in a very small organisation",
      "Controlling network access to hosts scales better than securing each host separately",
      "Hiding the hosts from outsiders removes the need to control access to their services"
    ],
    "answer": "Controlling network access to hosts scales better than securing each host separately",
    "explanation": "**Host security** is fairly safe but hard to scale; the **network security** model controls access to hosts and services and is both efficient and scalable."
  },
  {
    "question": "Which pair of security principles is tied to the system as a whole rather than to a particular message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Integrity and access control",
      "Confidentiality and integrity",
      "Access control and availability",
      "Authentication and non-repudiation"
    ],
    "answer": "Access control and availability",
    "explanation": "**Access control and availability** are not specific to a message, unlike the four main principles, which concern the message itself."
  },
  {
    "question": "User C secretly obtains and reads an email that A sent to B, without changing it. What is this type of attack called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fabrication",
      "Impersonation",
      "Interception",
      "Modification"
    ],
    "answer": "Interception",
    "explanation": "Access to a message without the permission of sender and receiver is **interception**, which causes loss of confidentiality."
  },
  {
    "question": "User C creates a funds transfer request, presents it as coming from user A, and sends it to A's bank, which acts on it. Which type of attack has occurred?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Interception",
      "Repudiation",
      "Fabrication",
      "Modification"
    ],
    "answer": "Fabrication",
    "explanation": "Creating a message while pretending to be someone else exploits the absence of authentication and is called **fabrication**. Nothing that A actually sent was altered."
  },
  {
    "question": "B receives a cheque by post and wants to be sure that it was really written by A and not by someone posing as A. Which principle addresses this concern?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Authentication",
      "Integrity",
      "Access control",
      "Confidentiality"
    ],
    "answer": "Authentication",
    "explanation": "**Authentication** is concerned with whether the item really comes from the claimed sender, whereas integrity concerns whether its contents were tampered with."
  },
  {
    "question": "A warehouse database lists 500 monitors in stock, but a physical count finds only 460 on the shelves. Which integrity requirement is not being met?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Traffic confidentiality",
      "Message authentication",
      "Internal consistency",
      "External consistency"
    ],
    "answer": "External consistency",
    "explanation": "**External consistency** requires the database to agree with reality, while internal consistency concerns agreement among the data held within it."
  },
  {
    "question": "An employee with legitimate edit rights accidentally overwrites several customer balances. How do the goals of integrity regard this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "As a confidentiality matter, since the employee could open the balances",
      "As a concern, since accidental changes by authorised users must be prevented",
      "As an availability matter, since integrity covers only messages in transit",
      "As no concern, since only changes made by unauthorised users are covered"
    ],
    "answer": "As a concern, since accidental changes by authorised users must be prevented",
    "explanation": "One goal of **integrity** is to prevent authorised users from making inadvertent or unauthorised changes to data, not only to keep outsiders out."
  },
  {
    "question": "In access control, how does rule management differ from role management?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It deals with how the contents of stored records are kept consistent",
      "It deals with which resources are accessible, and under what circumstances",
      "It deals with which users are allowed to carry out which kinds of actions",
      "It deals with how a sender is prevented from denying an earlier request"
    ],
    "answer": "It deals with which resources are accessible, and under what circumstances",
    "explanation": "**Rule management** looks at the resource side, whereas role management looks at the user side (which users may do what)."
  },
  {
    "question": "What is the relationship between an Access Control List (ACL) and an access-control matrix?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An ACL is a subset of the access-control matrix",
      "An ACL replaces the access-control matrix entirely",
      "An access-control matrix is a subset of the ACL",
      "An ACL is unrelated to the access-control matrix"
    ],
    "answer": "An ACL is a subset of the access-control matrix",
    "explanation": "The access-control matrix lists users against the items they can access, and an **ACL** is a subset of it."
  },
  {
    "question": "A research firm and a hospital disagree about who owns a set of collected data and who has authority to grant access to it. Under which category of ethical challenge does this fall?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Accessibility",
      "Privacy",
      "Property",
      "Accuracy"
    ],
    "answer": "Property",
    "explanation": "The **property** category covers who owns the data and who has authority over access to it."
  },
  {
    "question": "In the RFC 4949 view, how are security services related to security policies and security mechanisms?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Services implement policies and are implemented by mechanisms",
      "Policies implement services and are implemented by mechanisms",
      "Services implement mechanisms and are implemented by policies",
      "Mechanisms implement policies and are implemented by services"
    ],
    "answer": "Services implement policies and are implemented by mechanisms",
    "explanation": "RFC 4949 states that **security services** implement security policies (regulations) and are in turn implemented by security mechanisms."
  },
  {
    "question": "A terminal has connected to a host and the session is in progress. Besides verifying both entities at the start, what must the authentication service ensure?",
    "codeBlock": "",
    "language": "",
    "options": [
      "That each side receives only the access rights suited to it",
      "That observers cannot learn how often the two sides exchange data",
      "That neither side can later deny the data it sent in the session",
      "That no third party can interfere and impersonate either side"
    ],
    "answer": "That no third party can interfere and impersonate either side",
    "explanation": "In an ongoing interaction, the **authentication service** must also stop a third party from masquerading as a legitimate party to send or receive unauthorised data."
  },
  {
    "question": "Two TCP modules in different systems set up an association, and each needs assurance that the other is not masquerading or replaying an earlier connection. Which service is required?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data origin authentication",
      "Traffic flow confidentiality",
      "Connectionless data integrity",
      "Peer entity authentication"
    ],
    "answer": "Peer entity authentication",
    "explanation": "**Peer entity authentication** verifies the identity of a peer in an association and tries to prevent masquerade or unauthorised replay."
  },
  {
    "question": "An application relies only on data origin authentication for the messages it receives. Which risk remains unaddressed by this service?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A data unit may be duplicated or altered",
      "The source of a data unit stays unverified",
      "The parties must have met before using it",
      "Strangers cannot use it to exchange email"
    ],
    "answer": "A data unit may be duplicated or altered",
    "explanation": "**Data origin authentication** verifies the source of a data unit but gives no protection against its duplication or change."
  },
  {
    "question": "A system must ensure that a stream of messages arrives with no reordering, insertion or replay. Which service meets this requirement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Connection-oriented integrity",
      "Traffic flow confidentiality",
      "Data origin authentication",
      "Connectionless integrity"
    ],
    "answer": "Connection-oriented integrity",
    "explanation": "**Connection-oriented integrity** covers the whole stream, whereas connectionless integrity handles individual messages and protects only against tampering."
  },
  {
    "question": "A supplier receives an order but later claims that it never arrived. The buyer, who sent the order, can show that the supplier did receive it. Which service is the buyer relying on?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Access control",
      "Data integrity",
      "Data origin authentication",
      "Nonrepudiation"
    ],
    "answer": "Nonrepudiation",
    "explanation": "**Nonrepudiation** lets the sender demonstrate that the supposed receiver received the message, so the receiver cannot dispute it."
  },
  {
    "question": "The availability service addresses the security problems raised by denial-of-service attacks. On what does it depend?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Proper management and control of system resources",
      "Protection of selected fields within each message",
      "Concealment of traffic sources and destinations",
      "Proof that each message was sent and received"
    ],
    "answer": "Proper management and control of system resources",
    "explanation": "The **availability service** relies on proper management and control of system resources, along with access control and other security services."
  },
  {
    "question": "Which of the following describes a security attack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An attempt to gain unauthorised access to, or damage, information systems",
      "A property of a system being usable on demand by any authorised system entity",
      "The likelihood that a particular event will result in losses to a business",
      "A flaw in a system that lets an adversary compromise information assurance"
    ],
    "answer": "An attempt to gain unauthorised access to, or damage, information systems",
    "explanation": "A **security attack** is an attempt to get unauthorised access to information resources or to damage information systems. A flaw in a system is a vulnerability, not an attack."
  },
  {
    "question": "Two listed companies announce breaches. At company P, outsiders unlawfully accessed confidential data; company Q suffered a breach of a different kind. Going by the findings of Campbell et al., what is the likely stock market response?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A significant negative reaction for P, but no substantial one for Q",
      "An equally strong negative reaction for both of the two companies",
      "No substantial reaction for either, as breach type does not matter",
      "A significant negative reaction for Q, but no substantial one for P"
    ],
    "answer": "A significant negative reaction for P, but no substantial one for Q",
    "explanation": "The study concluded that economic impact depends on the **kind of breach**: unlawful access to confidential data drew a significant unfavourable reaction, while other forms did not."
  },
  {
    "question": "An attacker takes over a client's IP address and, posing as that client, persuades a service provider to send sensitive information. Which breach is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Passive eavesdropping attack",
      "Distributed denial-of-service attack",
      "Cross-site scripting attack",
      "Man-in-the-middle attack"
    ],
    "answer": "Man-in-the-middle attack",
    "explanation": "Impersonating the customer by taking the client's IP address is one of the two ways a **man-in-the-middle (MitM)** attack is carried out. Passive eavesdropping only listens and does not pose as anyone."
  },
  {
    "question": "What mainly distinguishes a DDoS attack from a simple DoS attack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It reads the network traffic quietly instead of overloading it",
      "It uses botnets to send traffic from many different sources",
      "It sends a fake email that appears to come from a trusted firm",
      "It plants a malicious script that runs in the visitor's browser"
    ],
    "answer": "It uses botnets to send traffic from many different sources",
    "explanation": "A DoS attack floods a network or service until it cannot cope; a **distributed** DoS attack uses botnets to seize devices and deliver that traffic from many sources."
  },
  {
    "question": "A company's website is being flooded with traffic and the whole IT team is busy restoring it. Why should the team also check other systems for intrusions?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The flood may be a smokescreen hiding another attack elsewhere",
      "The flood by itself always copies data out of the company's servers",
      "The flood turns the web server into a sender of phishing emails",
      "The flood automatically changes every password stored by the firm"
    ],
    "answer": "The flood may be a smokescreen hiding another attack elsewhere",
    "explanation": "A DDoS attack is not itself a data breach, but it can be used as a **smokescreen** for other attacks taking place behind the scenes."
  },
  {
    "question": "A hacker studies an accountant's social media pages, learns who employs her, and then emails her while posing as that employer to request a money transfer. What is this called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Spear phishing",
      "Cross-site scripting",
      "Bulk phishing",
      "Brute force attack"
    ],
    "answer": "Spear phishing",
    "explanation": "**Spear phishing** targets a single individual, often after research on that person. Ordinary bulk phishing goes to many recipients without a defined target."
  },
  {
    "question": "A dismissed programmer leaves hidden code in a payroll system that stays dormant until midnight on 31 March and then deletes records. Which kind of malware is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Worm",
      "File infector",
      "Stealth virus",
      "Logic bomb"
    ],
    "answer": "Logic bomb",
    "explanation": "A **logic bomb** is launched in response to a particular event, such as a date and time. A worm is defined by spreading through a network."
  },
  {
    "question": "A firm's hardware and software are fully patched, but its written procedure lets the help desk reset any password on a phone request without checking the caller. Where does the vulnerability lie?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In the policies and processes",
      "In the system hardware",
      "In the application software",
      "In the communication protocols"
    ],
    "answer": "In the policies and processes",
    "explanation": "Vulnerabilities are not limited to hardware or software; they can also be flaws in the **policies and processes** in place or in the system's users."
  },
  {
    "question": "A scan of a company's network finds several servers still missing security fixes that vendors released months ago. Which measure addresses this weakness most directly?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A patch management schedule that applies patches as soon as they are issued",
      "A rule that all communication between internal systems must be encrypted",
      "A network segmentation plan based on employees' seniority and experience",
      "A staff training course on choosing login details that are hard to guess"
    ],
    "answer": "A patch management schedule that applies patches as soon as they are issued",
    "explanation": "**Unpatched software** is addressed by a patch management schedule that ensures system patches are applied promptly. The other measures deal with different weaknesses."
  },
  {
    "question": "A registration program reserves a small block of memory for a last name and does not check the length. A user submits 2000 characters, the adjacent memory is overwritten and the program crashes. Which vulnerability is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Buffer overflow",
      "Command injection",
      "Null pointer dereference",
      "Directory traversal"
    ],
    "answer": "Buffer overflow",
    "explanation": "A **buffer overflow** occurs when software is allowed to write more data into a buffer than its memory allotment holds, so the extra data overwrites the next memory."
  },
  {
    "question": "In a command injection attack, why might the attacker place a semicolon in the data supplied to a program?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To make the server skip its check of the user's password",
      "To hide the supplied data from any network sniffing tools",
      "To mark the end of one instruction and the start of another",
      "To fill the memory buffer beyond its allotted size limit"
    ],
    "answer": "To mark the end of one instruction and the start of another",
    "explanation": "The **semicolon** ends one instruction and begins another, so untrusted data that is part of a command string gets executed as an extra command."
  },
  {
    "question": "A web program builds a file path directly from a name typed by the user and does not check it. By crafting the name, an attacker reads and overwrites critical files. Which vulnerability has been exploited?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Buffer overflow",
      "Directory traversal",
      "Client-side authentication",
      "Null pointer dereference"
    ],
    "answer": "Directory traversal",
    "explanation": "**Directory traversal** arises when file paths are not checked because of incorrect input validation, letting an attacker access, overwrite or create critical files."
  },
  {
    "question": "Why is it unsafe for an application to authenticate users locally, keeping the required information on the client side?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Local checks make network packets unreadable to the server",
      "An attacker can alter the client data or remove its checks",
      "The server can no longer receive any values sent by the client",
      "The client cannot store the data long enough to finish a login"
    ],
    "answer": "An attacker can alter the client data or remove its checks",
    "explanation": "With **client-side authentication** an attacker can retrieve or alter the credentials or remove the checks; the server then receives changed values and performs the illegal transaction."
  },
  {
    "question": "A power utility runs one flat network with no zones or port security, joined directly to its business network with no firewall. Which design strategy has it most clearly failed to employ?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Input validation",
      "Defense in depth",
      "Patch management",
      "Nonrepudiation"
    ],
    "answer": "Defense in depth",
    "explanation": "Poorly designed networks that do not employ **defense in depth** lack several levels of security and use flat networks with no perimeters or zones."
  },
  {
    "question": "A beginner downloads a ready-made password cracker and tries it on a firm's website just to test his own skill. How is this threat classified, and can it matter?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Structured threat, and it can still cause significant damage",
      "Structured threat, and it is harmless as he is only testing",
      "Unstructured threat, and it is harmless as he is only testing",
      "Unstructured threat, and it can still cause significant damage"
    ],
    "answer": "Unstructured threat, and it can still cause significant damage",
    "explanation": "Novices using readily available tools form **unstructured threats**, and even those run only to test a hacker's abilities can seriously damage an organisation."
  },
  {
    "question": "An employee who holds a valid account on the company server uses it to copy confidential files for personal gain. Which category of network security threat is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "External threat",
      "Water hole attack",
      "Unstructured threat",
      "Internal threat"
    ],
    "answer": "Internal threat",
    "explanation": "Someone with an **account on a server or physical access** to the network who misuses it is an internal threat; external threats come from outsiders who are not permitted access."
  },
  {
    "question": "In a broad sense, how is the term risk defined?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A flaw that allows an intruder to run unwanted commands",
      "The likelihood of an event resulting in certain losses",
      "An attempt to gain unauthorised access to a resource",
      "A service that stops a sender from denying a message"
    ],
    "answer": "The likelihood of an event resulting in certain losses",
    "explanation": "**Risk** is the likelihood that an event will result in losses such as physical injury, loss of property or damage to the organisation."
  },
  {
    "question": "How does an SQL injection attack obtain information that the attacker is not supposed to see?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By disguising itself as genuine software that users install",
      "By modifying the queries delivered to a service or server",
      "By listening silently to traffic between a user and a host",
      "By flooding the server with requests until it slows down"
    ],
    "answer": "By modifying the queries delivered to a service or server",
    "explanation": "In **SQL injection**, malicious parties manipulate SQL queries, the request strings sent to a server, to retrieve sensitive information."
  },
  {
    "question": "Attackers notice that the staff of one organisation regularly visit a particular industry news site, so they infect that site to deliver a malicious payload to those staff. What is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Water hole attack",
      "Cryptojacking attack",
      "Man-in-the-Middle attack",
      "Distributed denial of service attack"
    ],
    "answer": "Water hole attack",
    "explanation": "A **water hole attack** infects websites that a specific organisation frequently visits in order to load a payload from them."
  },
  {
    "question": "A pop-up warns a user that her machine is infected and offers a free scan. The scanning tool looks genuine but actually installs malware. Which threat does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cryptojacking",
      "Logic bomb",
      "Traffic interception",
      "Trojan"
    ],
    "answer": "Trojan",
    "explanation": "**Trojan** malware disguises itself as genuine software to deliver its payload, as with a fake scan that installs the infection."
  },
  {
    "question": "Why is a passive attack usually very difficult to detect?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It leaves the transmitted data unaltered",
      "It affects only files stored by the receiver",
      "It uses the identity of an authorised user",
      "It always travels as encrypted traffic"
    ],
    "answer": "It leaves the transmitted data unaltered",
    "explanation": "A passive attacker only reads or observes, so the **data is not affected** and neither the sender nor the receiver notices a third party."
  },
  {
    "question": "Two offices encrypt every message they exchange. An outsider who cannot read any of them still records which hosts communicate, how often, and how long each message is, and infers that a major deal is being negotiated. Which attack is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Release of message contents",
      "Replay",
      "Masquerade",
      "Traffic analysis"
    ],
    "answer": "Traffic analysis",
    "explanation": "**Traffic analysis** studies the pattern of messages, such as host identity, frequency and length, which remains visible even when contents are encrypted."
  },
  {
    "question": "An intruder on a network link reads an unencrypted e-mail containing a company's salary list. The e-mail reaches its receiver unchanged. Which attack has taken place?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Modification of the message",
      "Masquerade as the receiver",
      "Release of message contents",
      "Analysis of the traffic pattern"
    ],
    "answer": "Release of message contents",
    "explanation": "The confidential substance of the transmission has been read, which is the **release of message contents**; traffic analysis works from patterns rather than the contents."
  },
  {
    "question": "User C records a genuine message in which user A asks a bank to transfer money to C. Later C sends the same message to the bank again, unchanged, and the bank pays a second time. Which attack is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Masquerade attack",
      "Replay attack",
      "Traffic analysis",
      "Denial of Service attack"
    ],
    "answer": "Replay attack",
    "explanation": "In a **replay attack** captured data units are re-sent, so the receiver treats the duplicate as a new request."
  },
  {
    "question": "What is a security model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A label that names the security attributes of each resource",
      "A device that detects and recovers from a security assault",
      "A record of data collected to support a later security audit",
      "A statement of requirements for supporting a security policy"
    ],
    "answer": "A statement of requirements for supporting a security policy",
    "explanation": "A **security model** lays out what is required to properly support and implement a particular security policy."
  },
  {
    "question": "How are pervasive security mechanisms distinguished from specific security mechanisms?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are used only to encrypt data at the TCP layer",
      "They are built into one particular OSI protocol layer",
      "They are applied only when a third party approves them",
      "They are not tied to any OSI service or protocol layer"
    ],
    "answer": "They are not tied to any OSI service or protocol layer",
    "explanation": "**Pervasive** mechanisms are independent of any OSI security service or protocol layer, whereas specific mechanisms may be built into the relevant layer."
  },
  {
    "question": "To stop an eavesdropper from learning anything from the amount of data moving between two sites, extra bits are inserted into the gaps in the data stream. Which mechanism is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Encipherment",
      "Routing control",
      "Traffic padding",
      "Notarization"
    ],
    "answer": "Traffic padding",
    "explanation": "**Traffic padding** inserts bits into gaps in a data stream to thwart traffic analysis."
  },
  {
    "question": "What does a digital signature enable the recipient of a data unit to do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Prove the unit's source and integrity",
      "Choose a secure physical path for it",
      "Hide the unit's length and frequency",
      "Control which resources the sender uses"
    ],
    "answer": "Prove the unit's source and integrity",
    "explanation": "A **digital signature** lets the recipient prove the source and integrity of the data unit and protects against forgery."
  },
  {
    "question": "After a breach is detected on one link, a network is adjusted so that particularly sensitive data now travels only over physically secure paths. Which security mechanism is being used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routing control",
      "Traffic padding",
      "Access control",
      "Security label"
    ],
    "answer": "Routing control",
    "explanation": "**Routing control** allows secure paths to be selected for specific data and routes to be changed, especially when a breach is detected."
  },
  {
    "question": "In the network security model, which two components does every technique for securing a transmission have?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A routing adjustment and a stream of inserted padding bits",
      "A security label on each resource and an event detector",
      "A transformation of the information and a shared secret",
      "A gatekeeper login and a set of internal monitoring controls"
    ],
    "answer": "A transformation of the information and a shared secret",
    "explanation": "Each technique applies a **security-related transformation** to the information and uses **secret information** shared by the two principals, such as an encryption key."
  },
  {
    "question": "An unwanted user has already got past the password login of a system. Which defence in the network access security model is meant to deal with this situation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A gatekeeper function that screens password-based logins",
      "A trusted third party that arbitrates between the parties",
      "An encryption key shared by the two communicating parties",
      "Internal controls that monitor activity and analyse data"
    ],
    "answer": "Internal controls that monitor activity and analyse data",
    "explanation": "The **second line of defence** consists of internal controls that try to detect intruders once they have gained access; the gatekeeper acts at the point of entry."
  },
  {
    "question": "A malicious program exploits a weakness in a computer so that genuine users can no longer use one of its facilities. Under which category of program threat does this fall?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Service threat",
      "Information access threat",
      "Passive attack",
      "Traffic analysis"
    ],
    "answer": "Service threat",
    "explanation": "**Service threats** exploit service weaknesses to stop genuine users from using them, while information access threats intercept or change data."
  },
  {
    "question": "How do the IETF and the IESG share the decision on which RFCs become Internet standards?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The IETF proposes, and the IAB makes the choice",
      "The IESG proposes, and the IETF makes the choice",
      "The IETF proposes, and the IESG makes the choice",
      "The IAB proposes, and the IETF makes the choice"
    ],
    "answer": "The IETF proposes, and the IESG makes the choice",
    "explanation": "The **IESG** chooses which RFCs become Internet standards on the basis of the **IETF's** proposal."
  },
  {
    "question": "A working group posted an Internet Draft seven months ago. In that time it was neither revised nor advanced to RFC status. What has happened to the draft?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It has been published as an Experimental RFC",
      "It has been given an STD number for later review",
      "It has automatically become a Proposed Standard",
      "It has been removed from the drafts directory"
    ],
    "answer": "It has been removed from the drafts directory",
    "explanation": "An Internet Draft that has not progressed to an RFC within **six months** is removed from the directory, although a revised version may be published later."
  },
  {
    "question": "Which feature of the criteria for Internet standards sets them apart fundamentally from the criteria used for ITU international standards?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The involvement of a standards body",
      "The need for a written specification",
      "The emphasis on operational experience",
      "The assignment of a document number"
    ],
    "answer": "The emphasis on operational experience",
    "explanation": "Internet standards require extensive **operational experience** with independent, interoperable implementations, and this emphasis is the fundamental difference."
  },
  {
    "question": "A Proposed Standard has been under review for a year, but only one working implementation of it exists. Why can it not yet be upgraded to Draft Standard?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It lacks a second independent, interoperable implementation",
      "It must first be published again as a Best Current Practice",
      "It must remain a Proposed Standard for at least two years",
      "It has not yet been given an STD number along with its RFC number"
    ],
    "answer": "It lacks a second independent, interoperable implementation",
    "explanation": "Advancement to **Draft Standard** needs at least two independent and interoperable implementations with sufficient operating experience."
  },
  {
    "question": "A document states how, and under what conditions, two existing technical specifications are to be used together to support a particular Internet capability. What is this document?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An Experimental RFC",
      "A technical specification",
      "An Internet Draft",
      "An applicability statement"
    ],
    "answer": "An applicability statement",
    "explanation": "An **applicability statement (AS)** says how and under what conditions one or more technical specifications are used; a TS describes the protocol or format itself."
  },
  {
    "question": "Researchers want to publish a new protocol as an RFC, although more work is needed before it is fit for standardisation. Which type of RFC suits it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Best Current Practice RFC",
      "Experimental RFC",
      "Proposed Standard RFC",
      "Draft Standard RFC"
    ],
    "answer": "Experimental RFC",
    "explanation": "An **Experimental RFC** publishes a specification that is not yet suitable for standardisation; it may be resubmitted after more work."
  },
  {
    "question": "Which statement about documents in the RFC series is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All of them expire if not advanced in six months",
      "Many of them will never become Internet standards",
      "Each of them is an Internet standard when issued",
      "All of them specify protocols of the TCP/IP suite"
    ],
    "answer": "Many of them will never become Internet standards",
    "explanation": "RFCs are working notes that range from meeting reports to standard specifications, and many **never become Internet standards**."
  },
  {
    "question": "Through a clerk's carelessness, a visitor with no right to see a payroll file reads it. Nothing in the file is changed and it remains available to staff. Which security principle has been violated?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Availability",
      "Confidentiality",
      "Integrity",
      "Non-repudiation"
    ],
    "answer": "Confidentiality",
    "explanation": "**Confidentiality** protects sensitive information from unauthorised disclosure, whether the disclosure is deliberate or due to negligence."
  },
  {
    "question": "Which security service is concerned with protecting transmitted data against passive attacks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data confidentiality",
      "Peer entity authentication",
      "Access control",
      "Data integrity"
    ],
    "answer": "Data confidentiality",
    "explanation": "**Confidentiality** protects transmitted data from passive attacks, including the protection of traffic flow from analysis."
  },
  {
    "question": "A virus takes control of a computer and then keeps changing a filename so that scanners fail to spot it. Which kind of virus is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Macrovirus",
      "Boot-record infector",
      "File infector",
      "Stealth virus"
    ],
    "answer": "Stealth virus",
    "explanation": "A **stealth virus** takes control and then uses obfuscation, such as changing the filename, to avoid detection."
  },
  {
    "question": "Intruders repeatedly guess employees' login details until one combination lets them into the network. Which vulnerability are they exploiting?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Missing or poor data encryption",
      "Missing or weak authorization credentials",
      "Out of date or unpatched software",
      "A zero-day vulnerability"
    ],
    "answer": "Missing or weak authorization credentials",
    "explanation": "Guessing credentials by brute force succeeds where **authorization credentials are weak or missing**."
  },
  {
    "question": "Two firms ask an independent organisation that both trust to assure that their data exchange has certain properties. Which security mechanism are they using?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Traffic padding",
      "Notarization",
      "Routing control",
      "Authentication exchange"
    ],
    "answer": "Notarization",
    "explanation": "**Notarization** uses a trusted third party to ensure that a data exchange has particular qualities."
  },
  {
    "question": "A document became a Proposed Standard in January and met every other requirement at once. What is the earliest it could leave this status?",
    "codeBlock": "",
    "language": "",
    "options": [
      "After at least one month",
      "After at least six months",
      "After at least four months",
      "After at least twelve months"
    ],
    "answer": "After at least six months",
    "explanation": "A document must stay a **Proposed Standard for at least six months** (and a Draft Standard for at least four)."
  }
];
