import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Security Gaps at a Chain of Diagnostic Laboratories",
    "description": "Nirmal Path Labs, a fictional chain of diagnostic laboratories, has a head office and six collection centres. Patient reports are stored on one server at the head office, and patients download them through the company website.\n\nA consultant records the following facts:\n\n- The report server runs software for which the vendor released a security fix five months ago. The fix has not been installed.\n- A firewall exists at the head office, but two collection centres are connected through links that bypass it.\n- Staff at the collection centres send their usernames and passwords to the report server without encryption.\n- All computers, including reception desktops and the report server, sit on one network with no security zones.\n- Several employees use the same simple password for their office email and the report system.\n- Last month a receptionist received an email that appeared to come from the software vendor, asking her to open an attachment.\n\nThe consultant also warns that criminal groups have recently been using ransomware against healthcare providers. No incident has yet been confirmed at Nirmal Path Labs. The owner believes that because the company has a firewall and antivirus software, nothing more is needed. The consultant disagrees and asks for a review of the weaknesses, the likely threats and the possible losses before the next quarter.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "In the consultant's findings for Nirmal Path Labs, which pairing correctly identifies a threat and a vulnerability?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Threat: the head office firewall; vulnerability: the patients",
          "Threat: the uninstalled fix; vulnerability: ransomware groups",
          "Threat: the single flat network; vulnerability: ransomware groups",
          "Threat: ransomware groups; vulnerability: the uninstalled fix"
        ],
        "answer": "Threat: ransomware groups; vulnerability: the uninstalled fix",
        "explanation": "The **threat** is the potential hazard that could exploit a weakness; the missing fix is a flaw, or **vulnerability**, that it could use."
      },
      {
        "question": "A manager calls the weakness on the report server a zero-day vulnerability. How should it be classified instead?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Unpatched software, since a fix has already been released",
          "Network design error, since all computers share one network",
          "Insider threat, since employees are able to reach the server",
          "Zero-day vulnerability, since the fix is not yet installed"
        ],
        "answer": "Unpatched software, since a fix has already been released",
        "explanation": "A **zero-day** flaw has no known fix because the vendor has not been told of it. Here a fix exists but was not applied, so the problem is **unpatched software**."
      },
      {
        "question": "What is the direct security consequence of the two collection-centre links that bypass the firewall?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Passwords sent on those links are altered by the firewall",
          "The security fix can be installed only at the head office",
          "Data can pass between the networks without being checked",
          "The report server can no longer receive traffic from them"
        ],
        "answer": "Data can pass between the networks without being checked",
        "explanation": "A firewall can check only what passes through it; connections that avoid it let unauthorised data and malware travel between networks **unchecked**."
      },
      {
        "question": "An outsider captures the traffic between a collection centre and the report server. Given the consultant's findings, what is the most immediate danger?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The website will run the outsider's script in patients' browsers",
          "The report server will overwrite the memory next to its buffers",
          "Staff computers will begin mining cryptocurrency for the outsider",
          "Staff usernames and passwords can be read from the captured data"
        ],
        "answer": "Staff usernames and passwords can be read from the captured data",
        "explanation": "Data sent **without adequate encryption** travels in clear, so an attacker who captures it can obtain usernames and passwords."
      }
    ],
    "briefs": [
      {
        "question": "Analyse the technical and human weaknesses at Nirmal Path Labs and recommend a measure for each. Respond to the owner's view that a firewall and antivirus software are enough.",
        "answer": "A vulnerability is a flaw that lets an adversary compromise information assurance. Such flaws may lie in hardware, software, policies, processes or users, so the laboratory needs more than two protective products.\n\n### Weaknesses and measures\n\n| Weakness in the case | Why it matters | Recommended measure |\n|---|---|---|\n| Security fix not installed | Attackers scan for unpatched systems and steal data | Keep a patch management schedule and apply patches as soon as issued |\n| Links bypassing the firewall | Data and malware move without being checked | Pass all remote connections through a correctly configured firewall |\n| Unencrypted logins | Usernames and passwords can be captured | Use strong encryption for data sent over the network |\n| One network with no zones | An exploit can take complete control of the system | Create security zones with access control rules |\n| Shared, simple passwords | One guessed password can be tried elsewhere | Use unique, complex passwords, possibly with a password manager |\n| Email with attachment | The attachment may carry malware | Educate staff to recognise phishing messages |\n\n### Order of action\n1. Install the missing fix, since a remedy already exists.\n2. Close the firewall bypass and encrypt the logins.\n3. Segment the network so that the report server sits in a protected zone.\n4. Improve password practice and staff awareness.\n\n### The owner's view\nFirewalls, intrusion detection systems, antivirus software and vulnerability scanners are methods for guarding against attacks, but using such hardware and software does not by itself protect a network. The laboratory shows why: its firewall is bypassed by two links, and neither a firewall nor antivirus software corrects a reused password or a missed patch. A defense-in-depth strategy, with several levels of security, is required. Systems should also be monitored constantly for vulnerabilities, because zero-day flaws have no known fix when they are first exploited.\n\nThe laboratory should therefore combine technical controls, sound network design and informed users.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Assess the cyber risk facing Nirmal Path Labs. Explain three likely attacks that could arise from the facts given and the losses they could cause.",
        "answer": "Risk is the likelihood of an event resulting in losses. Cyber risk is any danger of financial loss, disruption or damage to reputation arising from a failure of information technology systems. The laboratory holds patient reports, so each of the following attacks could cause such harm.\n\n### 1. Phishing\nPhishing relies on social engineering. A message that looks authoritative, with legitimate-looking addresses, persuades a person to click a link or open an attachment. The email received by the receptionist, apparently from the software vendor, fits this pattern. The attachment could contain malware that infects her computer, or could ask for sensitive information such as a password.\n\n### 2. Password attack\nEmployees use the same simple password for email and the report system. Attackers can guess such passwords through social engineering or brute force. A password found for one service can then be tried on the other. This could lead to breached accounts, stolen identities and, for a business, the loss of crucial information.\n\n### 3. Ransomware\nRansomware infects a computer or network and limits access to features, wholly or partly, until a ransom is paid. The consultant reports that criminal groups use it against healthcare providers. If it reached the report server, patient reports could become inaccessible. Because the network has no security zones, an intrusion that begins at a reception desktop has few barriers before it reaches important systems.\n\n### Possible losses\n\n| Loss | How it could arise |\n|---|---|\n| Financial | Ransom payment, theft or fraud |\n| Disruption | Reports unavailable to patients and staff |\n| Reputation | Patient information exposed to outsiders |\n\n### Reducing the risk\nStaff should treat unexpected attachments with care. Each account should have its own complex password. Antivirus software should be kept up to date, the missing security fix installed, and the network divided into zones.\n\nThe risk deserves prompt attention because plausible threats coincide with several known weaknesses, even though no incident has yet been confirmed.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Protecting Payment Instructions at a Cooperative Credit Society",
    "description": "Sahyadri Credit Society (a fictional institution) has a head office and six village branches. Branch clerks send payment instructions to the head office over the Internet using TCP/IP. Each instruction states the member's account, the beneficiary and the amount, and is currently sent as plain text. About 200 instructions are sent each working day.\n\nThe society's new administrator, Meera, has recorded four incidents from the past quarter:\n\n1. An instruction to pay Rs 5,000 to a seed supplier reached the head office showing Rs 50,000 and a different beneficiary account.\n2. On the last working day of a month, an unknown source sent thousands of login requests with many different user IDs to the head-office server within a few minutes. Genuine clerks could not log in for two hours.\n3. A branch manager denies having sent an instruction that the head office has already paid. The head office insists it came from that branch, and neither side can prove its case.\n4. A visiting technician was able to read several instructions while they travelled across a branch network.\n\nMeera proposes to encrypt every instruction and to attach to it a code that depends on its contents, so that the sender can be verified. She has chosen a well-tested algorithm and has generated a separate secret key for each branch. Her plan does not yet say how those keys will reach the branches. The managing committee wants to know what each incident was, which protections apply to it, and what is still missing from the plan before it is put into use.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which type of attack does incident 1 describe?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Masquerade",
          "Message modification",
          "Traffic analysis",
          "Denial of service"
        ],
        "answer": "Message modification",
        "explanation": "The beneficiary and amount of a genuine instruction were changed on the way, which is **message modification**."
      },
      {
        "question": "Which type of attack caused the two-hour outage in incident 2?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Message modification",
          "Release of message contents",
          "Replay",
          "Denial of service"
        ],
        "answer": "Denial of service",
        "explanation": "Flooding the server with login requests stopped genuine users from getting service, a **denial of service** attack."
      },
      {
        "question": "Which element of the network security model is intended for a dispute like the one in incident 3?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Internal controls that watch for intruders",
          "A trusted third party that arbitrates",
          "A shared key that scrambles the message",
          "A gatekeeper that screens out viruses"
        ],
        "answer": "A trusted third party that arbitrates",
        "explanation": "A **trusted third party** may be needed to arbitrate between the two parties about the legitimacy of a message transmission."
      },
      {
        "question": "Meera has dealt with the algorithm and the keys. Which basic design task concerning them is still missing from her plan?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Designing the transformation algorithm",
          "Generating the secret information",
          "Distributing the secret information",
          "Choosing the information to transform"
        ],
        "answer": "Distributing the secret information",
        "explanation": "She has an algorithm and keys, but no method for the **transfer and sharing** of the secret information."
      }
    ],
    "briefs": [
      {
        "question": "Recommend security mechanisms that address incidents 1, 3 and 4 at the society, and justify each recommendation. State why incident 2 needs a different response.",
        "answer": "The incidents involve different harms, so no single mechanism is enough. Each recommendation is matched to what went wrong.\n\n### Incident 1: altered instruction\nThe amount and beneficiary were changed in transit.\n\n- **Digital signature:** data appended to, or a cryptographic alteration of, each instruction lets the head office prove its source and integrity and guards against forgery.\n- **Data integrity mechanisms:** procedures that ensure the integrity of a single data unit or a stream of data units, so that instructions can be checked for change before payment.\n\n### Incident 3: denial by the branch manager\n- **Digital signature:** a signed instruction lets the head office, as recipient, prove where the data unit came from.\n- **Notarization:** a trusted third party ensures that the data exchange has particular qualities. In the network security model such a party may also arbitrate disputes about whether a message transmission was legitimate.\n\n### Incident 4: technician reading instructions\n- **Encipherment:** mathematical methods and keys turn the instruction into a form that is difficult to understand, and the head office recovers it using the algorithm and key. This counters the release of message contents.\n- **Traffic padding:** if the society also wants to hide traffic patterns, bits can be inserted into gaps in the data stream to thwart traffic analysis.\n\n### Incident 2: flood of login requests\nThis attack aims to stop genuine users from getting service rather than to read or change an instruction, so encrypting or signing instructions does not address it. It is an active attack, and active attacks are extremely difficult to prevent completely. The society should therefore plan to **detect and recover**:\n\n- **Event detection** to notice security-relevant events, such as a sudden burst of login requests.\n- **Security audit trail** to keep data that supports an impartial examination of what happened.\n- **Security recovery** to respond to requests from event handling and perform recovery activities.\n\n### Supporting measures\n**Access control** procedures should enforce which users may use which resources, and an **authentication exchange** should confirm each clerk's identity through an exchange of information.\n\nIn summary, encipherment protects secrecy, signatures and notarization protect integrity and proof of origin, and detection with recovery handles the attack on service.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Using the network security model, set out a complete design for sending payment instructions securely from a branch to the head office. Identify what Meera has already done and what remains.",
        "answer": "In the network security model, two **principals**, here a branch and the head office, cooperate to build a logical information channel over the Internet using communication protocols such as TCP/IP. Security measures are needed because an adversary may threaten the confidentiality or authenticity of the instructions.\n\n### Components of the technique\n1. **Security-related transformation:** each instruction is encrypted so that it is unreadable to an opponent. A code depending on its contents is added so that the sender's identity can be verified.\n2. **Secret information:** the two principals share a secret that is hopefully unknown to the adversary. Here it is the branch's key, used to scramble the instruction before transmission and unscramble it at the head office.\n\n### Role of a third party\nA trusted third party may be required in two ways:\n\n- to deliver the secret information to the two principals while keeping it hidden from adversaries;\n- to arbitrate between them about the legitimacy of a message, which is relevant to the disputed payment.\n\n### The four basic tasks\n\n| Task | Status in Meera's plan |\n|---|---|\n| Design an algorithm that an adversary cannot defeat | Done: a well-tested algorithm is chosen |\n| Generate the secret information | Done: a separate key per branch |\n| Develop methods to distribute and share it | Missing |\n| Specify a protocol using the algorithm and secret | Not yet described |\n\n### What remains\nFirst, a safe method of distributing the six branch keys is needed, for instance through a trusted third party. Sending the keys as plain text over the same network would expose them to anyone able to read the traffic. Second, the society should specify the **protocol** that branch and head office follow: how an instruction is encrypted, how its verification code is attached, and how the receiver unscrambles and checks it before paying. Third, it should decide who arbitrates disputes.\n\n### Protecting the systems themselves\nSecuring the transmission does not by itself protect the head-office computer from unwanted access. A **gatekeeper** function, with password-based login and screening for worms and viruses, should be backed by internal controls that monitor activities and try to detect intruders who have got in.\n\nThe design is complete only when the algorithm, keys, key distribution and protocol are all in place.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
