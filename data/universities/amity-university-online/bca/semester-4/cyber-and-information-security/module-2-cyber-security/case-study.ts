import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "A Mail Server Compromise at Marigold Tours",
    "description": "Marigold Tours is a travel agency with 30 employees, eight of whom work from home. It runs its own mail server, which holds booking correspondence, copies of customers' passports and payment queries. The office has one part-time administrator, Kavya.\n\nOver one month the following happened. Several clients received invoices that asked them to pay into a new bank account. The messages came from the genuine address of a Marigold booking agent, whose mailbox had been taken over. A home-based employee opened an attachment in a message about a \"cancelled flight\", and her laptop was later found to be running spyware. In the same week the mail server failed for two days. The last copy of its data was five months old, so recent booking mail could not be recovered.\n\nKavya also reported that no scanning is done on the mail server itself; only some office computers have a malware scanner. A firewall was installed last year, but nobody has checked whether it is configured correctly or does what it was bought to do. Staff have never been told how to recognise fraudulent messages. Server logging is switched off.\n\nSome customers live in the European Union. Two corporate clients have already said that they are reconsidering their contracts. The owner, Mr. Dsouza, asks for an assessment of what the agency stands to lose and a plan to secure its e-mail.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "A colleague calls the false invoices a case of e-mail spoofing, but they left a booking agent's real mailbox. Which of these other events would be e-mail spoofing?",
        "codeBlock": "",
        "language": "",
        "options": [
          "An outsider breaks into the mail server and collects the agents' passwords",
          "An outsider reads invoices as they cross an untrusted network to clients",
          "An outsider's own system sends invoices that show the agent as their sender",
          "An agent sends one client's invoice to a different client by mistake"
        ],
        "answer": "An outsider's own system sends invoices that show the agent as their sender",
        "explanation": "**E-mail spoofing** impersonates someone by altering the sender information shown in a message so that its genuine origin is concealed."
      },
      {
        "question": "Mr. Dsouza also fears a risk that did not arise that month: an honest agent attaching one customer's passport copy to a message meant for someone else. Which control is aimed most directly at this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A PKI-based solution for signing mail",
          "Malware scanning at the mail client",
          "A data leakage prevention solution",
          "Encryption of the user login session"
        ],
        "answer": "A data leakage prevention solution",
        "explanation": "**Data leakage prevention** (like digital rights management) is used to prevent the unintended leakage of sensitive data. Protecting the login or scanning for malware does not stop an authorised user sending the wrong attachment."
      },
      {
        "question": "Mr. Dsouza wants a written arrangement for how booking work will carry on if the mail server fails again. Which management control is he asking for?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Risk assessment",
          "Security awareness training",
          "Contingency planning",
          "Configuration management"
        ],
        "answer": "Contingency planning",
        "explanation": "Management controls include risk assessments, configuration management and change control, and **contingency planning**. Preparing to cope with a failure is contingency planning."
      },
      {
        "question": "Kavya wants one activity that will show whether the safeguards Marigold already has are producing the result they were meant to. Which should she schedule?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A written risk assessment",
          "Regular log file analysis",
          "Periodic security testing",
          "Formal change control work"
        ],
        "answer": "Periodic security testing",
        "explanation": "**Periodic security testing** confirms that protective measures are implemented correctly, operating as intended and producing the desired outcome."
      }
    ],
    "briefs": [
      {
        "question": "Assess the consequences Marigold Tours may face as a result of these incidents.",
        "answer": "The incidents expose Marigold Tours to harm well beyond the two days of server failure. The effect of a breach differs between organisations, depending on its date, duration and the industry, but several consequences apply here.\n\n### Reputational damage\nThe most damaging effect of cybercrime is loss of customer and shareholder trust. Clients received fraudulent invoices from a genuine Marigold address, so they may doubt every future message. People often refuse to do business with a company that has been hacked, especially one that failed to protect customers' data. The two corporate clients reconsidering their contracts are an early sign. Lost trust reduces revenue and the value of the brand.\n\n### Theft\nMoney can be lost through cyber-enabled fraud if any client paid into the new account. Stolen data, such as passport copies and login details, can be worth even more to attackers, particularly when sold on the Dark Web. As a small business with limited defences, Marigold is a softer target than a large organisation.\n\n### Financial losses\nCybercrime costs small businesses disproportionately more than large ones. The longer a breach goes unnoticed, the greater its financial effect. With server logging switched off, Marigold may have no record of when the mailbox was taken over or what was accessed, which makes late discovery and costly investigation more likely.\n\n### Fines\nBusinesses that fail to comply with data privacy legislation may face monetary penalties. Because some customers are in the European Union, the GDPR is relevant. Violations can bring fines of up to 20 million euros per infringement or 4% of global annual revenue, whichever is greater. Whether Marigold has violated the law needs to be established; the figure is a maximum, not an automatic charge.\n\n### Priority\n| Consequence | Evidence in the case |\n|---|---|\n| Reputation | Clients reconsidering contracts |\n| Theft | Fraudulent invoices, passport copies at risk |\n| Financial loss | Server outage, unrecovered mail, investigation |\n| Fine | Personal data of EU customers |\n\nMarigold's immediate concern should be restoring client trust while finding out what data was exposed.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Recommend a plan to secure Marigold Tours' e-mail system, and justify each recommendation using the facts of the case.",
        "answer": "Securing Marigold's e-mail needs management, operational and technical protections, so that the system and its data meet confidentiality, integrity and availability requirements.\n\n### 1. Management controls\nWrite an information security policy, carry out a risk assessment, control configuration changes and prepare a contingency plan. The two-day outage shows that the agency had no workable recovery arrangement.\n\n### 2. Awareness and training\nMany attacks rely on social engineering. Train all staff to recognise fraudulent messages and attachments, giving special attention to the eight home workers. The \"cancelled flight\" attachment shows the need.\n\n### 3. Secure the mail server\nRun only the minimum mail services, remove unneeded ones, and apply patches and upgrades. Configure user authentication, access and resource controls, because a mailbox has already been taken over.\n\n### 4. Secure transmission\nMost major e-mail protocols send authentication data and content unencrypted by default. At the very least, encrypt login sessions. For sensitive material such as passport copies, use a secure e-mail solution that encrypts and signs messages with PKI, and consider data leakage prevention.\n\n### 5. Protect against malware\nDeploy malware scanning and spam filtering on both the mail system and every client, including home laptops, since spyware reached one of them.\n\n### 6. Logging\nSwitch logging on and assign procedures and tools to analyse logs and alerts. Logs may be the only record of suspicious activity and help in recovery and investigation.\n\n### 7. Backups\nBack up the mail server regularly. A copy five months old caused permanent loss of recent booking mail.\n\n### 8. Supporting environment and testing\nUse firewalls, routers and intrusion detection and prevention systems as the first line of defence before the mail server. Test security periodically, for example by vulnerability scanning, to confirm that the firewall and other measures work as intended.\n\n### Order of work\nStart with the account takeover, backups, scanning and logging, which address weaknesses already exposed. Then complete the policy, encryption and testing programme.\n\nMaintaining mail security is a continual task that needs steady effort, resources and monitoring.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Stolen Logins and a Leaked Film at an Animation Studio",
    "description": "Kestrel Frame is a fictional animation studio with 60 employees. It is six weeks away from releasing its first feature film.\n\nOn Monday, an accounts assistant, Meera, received an unexpected e-mail that looked like a receipt for an expensive rendering workstation. She had ordered no such thing. Worried, she opened the attached \"invoice viewer\" and ran it. The viewer showed a blank page, so she closed it and forgot about it.\n\nOn Wednesday, the production manager, Arjun, received an e-mail that appeared to come from the studio's mail provider. It asked him to confirm his account. The link opened a page identical to the usual sign-in screen, and he entered his username and password. The page then simply reloaded.\n\nOver the following fortnight, the IT team noticed several things. Someone had signed in to Arjun's mailbox from an unfamiliar location. The webcam light on Meera's computer came on when she was not using it, and the studio's payment portal showed activity under her password, which she had never written down or shared.\n\nFinally, a complete copy of the unreleased film appeared on a torrent sharing site run from another country, along with the studio's character designs and a database of its distributors. The directors want to know how the attackers got in, what exactly has been taken, and what can be done when the people sharing the material are abroad.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "A payment that Meera approved once is carried out a second time. The team finds that an outsider had recorded her traffic and later sent a copy of it to the portal. Which attack is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Masquerade",
          "Traffic analysis",
          "Modification of messages",
          "Replay"
        ],
        "answer": "Replay",
        "explanation": "A **replay** is the passive capture of a data stream followed by its retransmission to achieve an unlawful effect. Nothing in the message was altered."
      },
      {
        "question": "Which finding would best show that the message sent to Arjun was spear phishing rather than ordinary phishing?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It was aimed at him because of the assets his role can reach",
          "It copied the sign-in page of a provider that he already used",
          "It claimed to come from an organisation that he trusted",
          "It was sent in bulk to every address on a purchased list"
        ],
        "answer": "It was aimed at him because of the assets his role can reach",
        "explanation": "Spear phishing goes further by **targeting** organisations or persons likely to have access to high-value assets. Imitating a trusted party is common to all phishing."
      },
      {
        "question": "The directors hope to rely on the TRIPs agreement against the people sharing the film abroad. What should they first check about the country from which the site is run?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Whether it has a field office of the Motion Picture Association",
          "Whether its intellectual property laws match those at home",
          "Whether it was counted as a developed country in 1995",
          "Whether it is a member of the World Trade Organization"
        ],
        "answer": "Whether it is a member of the World Trade Organization",
        "explanation": "**TRIPs** covers the members of the World Trade Organization; developing and least-developed members were also brought in, on later dates."
      },
      {
        "question": "The IT team warns the directors that for one possible threat it cannot expect to notice the attack, so effort must go chiefly into preventing its success. Which threat is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "An outsider resending a captured instruction to the portal",
          "An outsider flooding the studio's website from many machines",
          "An outsider reading drafts sent between two studio computers",
          "An outsider altering payment orders sent to a distributor"
        ],
        "answer": "An outsider reading drafts sent between two studio computers",
        "explanation": "Reading transmissions is a **passive attack**: since no data changes it is extremely difficult to detect, so the emphasis is on prevention, for example by encryption."
      }
    ],
    "briefs": [
      {
        "question": "Trace how the attackers gained access at Kestrel Frame, identifying each threat used and the evidence for it, and suggest how staff could have recognised the warning signs.",
        "answer": "Two separate deceptions gave the attackers a foothold, and both depended on persuading an employee to act.\n\n### 1. Malware delivered by spam\nMeera's e-mail is an example of spam used to spread malware, either through an infected program or document, or a link to a malicious website. Its disguise as a receipt for an expensive order she never placed is a typical device to make a victim open it. The \"invoice viewer\" behaved as a Trojan horse: harmful code hiding behind an apparently genuine program so that the user runs it freely.\n\n**Evidence:** her webcam activated when unused, and her password was used on the payment portal. A Trojan can hijack a webcam, capture passwords by monitoring keystrokes and steal sensitive data. This explains how a password she never wrote down or shared was obtained.\n\n### 2. Phishing\nArjun's message impersonated a trusted party, the mail provider, and asked him to confirm his account, which is a common phishing pattern. The link led to a page that looked exactly like the real sign-in screen, and the credentials he entered were forwarded to the phisher.\n\n**Evidence:** the later sign-in to his mailbox from an unfamiliar location.\n\n### Warning signs\n\n| Sign | Why it matters |\n|---|---|\n| Receipt for something never ordered | Deceptive content meant to provoke opening |\n| Attached program that must be run | Trojans rely on the user running them |\n| Request to confirm an account | Typical phishing instruction |\n| Login page reached through an e-mail link | Phishing sites copy real pages |\n\n### Recommended behaviour\nStaff should treat unexpected receipts and account requests with suspicion, avoid running attached programs, and check such requests before entering credentials. The studio can add antivirus software or an intrusion prevention system to detect and prevent malware, and an anomaly-based intrusion detection system to monitor and log network traffic for later analysis. A firewall alone is not enough, since it may fail to check for harmful content such as Trojans.\n\nIn short, the intrusion combined a Trojan delivered by spam with credential theft by phishing.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Advise the directors of Kestrel Frame on what kind of loss the leak represents, which areas of law protect their work, and why action across borders is needed.",
        "answer": "The leak is a case of intellectual property theft. Such theft includes stealing trade secrets, databases, digital music and movies, electronic documents, software and similar items. The film is a digital movie, the distributor list is a database, and the character designs are creative work of the studio.\n\n### Nature of the right\nIntellectual property is the notion that people can be granted legal rights over intangible property that arises from their minds and appears in new and distinctive ideas. Authors, producers, performers, designers and other creators have specific rights under national laws.\n\n### Areas of law\nIt takes legal form in four areas, each protected to differing degrees by the criminal and civil law of individual countries:\n\n1. Copyrights\n2. Trademarks\n3. Trade secrets\n4. Patents\n\nThe directors should examine which of these apply to each item taken, since the level of protection varies from one country to another.\n\n### Why borders matter\nTheft of intellectual property occurs both at home and abroad and cannot be contained by district, state or national borders. Domestic and international enforcement measures are therefore required. For piracy of films, music and software in particular, these operate through both the public sector (government) and the commercial sector (industry associations).\n\nBecause national rules are not uniform, a number of international treaties on intellectual property rights have been formed. An example is the Agreement on Trade-Related Aspects of Intellectual Property Rights (TRIPs), which covers members of the World Trade Organization.\n\n### Advice\n- Identify each stolen item and the right that protects it.\n- Report the matter to government authorities and approach the relevant industry association.\n- Pursue action where the material is being shared, relying on applicable national law and treaties.\n- Improve security and respond quickly to new technology, since organisations lose intellectual property through failures in both.\n\nIn summary, the studio has lost protected intangible assets, and an effective response needs national and international action together.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "A Free Video Editor at a Coaching Centre",
    "description": "Bluepeak Tutorials is a small coaching centre with six office computers on one LAN that reaches the Internet through a single router. To save money, a staff member downloaded a \"free video editor\" from an unfamiliar website, linked in a chat room message, and installed it on the front-desk computer without reading the terms. The same computer is used to collect fees online.\n\nOver the next two weeks the staff reported several problems. Web pages on the front-desk computer showed banners offering bogus software upgrades, and ordinary words on pages had turned into hyperlinks. The computer became slow and several programs crashed repeatedly. A technician found spyware running under the receptionist's login. He learned that she keeps the fee portal password in a document and copies and pastes it into the login form each morning.\n\nThe technician also noticed something on a second computer, belonging to the accounts clerk. Its ARP cache listed the router's IP address against the same MAC address as the front-desk computer, which is not the router. The clerk's Internet access still worked normally.\n\nThe centre has no antivirus program or firewall, and staff install whatever software they find useful. The computers are often left unlocked during lunch, when parents and visitors wait near the desk. The owner wants to know what has happened, how to clean up the affected computer, and what rules and tools to introduce so that it does not happen again.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "So far the front-desk adware has been seen to show bogus upgrade banners and to turn words into links. Which new behaviour would raise it to the red level, but no higher?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Showing pop-ups that propose other fake software",
          "Adding a bot to the front-desk computer without notice",
          "Installing a banking Trojan on the front-desk computer",
          "Tracking her online activity to personalise its adverts"
        ],
        "answer": "Tracking her online activity to personalise its adverts",
        "explanation": "At the **red level** adware tracks activity and collects personal information, or changes browser settings. Installing Trojans or bots is the black level."
      },
      {
        "question": "The owner says the card numbers staff typed must be safe, because the fee portal encrypts everything it receives. Why is this mistaken?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Spyware breaks the encryption by studying the portal's packets",
          "Spyware reads each reply between the router and the Internet",
          "Keystrokes are captured before the target program processes them",
          "Encrypted entries are later saved unprotected in browser cookies"
        ],
        "answer": "Keystrokes are captured before the target program processes them",
        "explanation": "A software key logger collects keyboard events **before** they are forwarded to the target program, so later encryption does not protect them."
      },
      {
        "question": "Spam now reaches parents whose addresses exist only in an old fee spreadsheet on the front-desk computer. Nobody has opened it since the infection, and the addresses were never used for mail. How could the spyware have obtained them?",
        "codeBlock": "",
        "language": "",
        "options": [
          "By watching incoming and outgoing packets linked to e-mail",
          "By reading the passwords and fields in the Protected Store",
          "By scanning stored files for text shaped like e-mail addresses",
          "By listing the address books of the installed e-mail programs"
        ],
        "answer": "By scanning stored files for text shaped like e-mail addresses",
        "explanation": "Spyware can **scan files on the discs** for strings that match the format of an e-mail address. Address books and mail traffic would not contain addresses never used for mail."
      },
      {
        "question": "The front-desk computer passes the clerk's web requests on so that they still reach the Internet. For this to work, what must its own ARP table hold against the router's IP address?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The MAC address of the visited web server",
          "The MAC address of the clerk's computer",
          "The genuine MAC address of the router",
          "The MAC address of the front-desk computer"
        ],
        "answer": "The genuine MAC address of the router",
        "explanation": "With forwarding enabled, the attacking machine passes each packet on according to its **own ARP database, which holds the legitimate information**; only the victim's tables are poisoned."
      }
    ],
    "briefs": [
      {
        "question": "Analyse how the free video editor could have led to the symptoms seen on the front-desk computer, and what further risks Bluepeak faces if the infection is left in place.",
        "answer": "The editor was free software from an unfamiliar source, a common route for hidden malware. The observed symptoms and the likely further risks follow from that.\n\n### How the infection arrived\nFreeware or shareware may install adware without the user's consent. Details of bundled products can be buried in terms that nobody reads, which the staff member accepted blindly. Chat room offers are also a known route for Trojan horses, which succeed by fooling a user into admitting them.\n\n### Explaining the symptoms\n1. **Bogus upgrade banners and text turned into links** are typical adware behaviour at the yellow level.\n2. **Slowness** follows because spyware wastes system resources and network traffic while monitoring and reporting.\n3. **Crashes** follow because spyware is not always well written or tested, leaving systems unreliable.\n\n### Further risks\n- **Escalation**: adware may infect the machine with more serious malware, such as banking Trojans and bots.\n- **Theft of credentials**: the spyware runs under the receptionist's profile and can capture keystrokes, clipboard contents, screenshots and network traffic. The fee portal password is exposed.\n- **Wider access**: if that password is reused elsewhere, systems that are not infected can also be entered.\n- **Remote control**: spyware backdoors allow the operator to command the machine to download and run any program.\n- **Botnet membership**: a computer controlled through a backdoor can be enlisted as a zombie, used to send spam or join DDoS attacks without the centre knowing.\n- **Privacy and money**: personal information of fee payers or staff can be stolen, sold, or used for financial crime and identity theft.\n\nThe ARP entry on the clerk's computer is a further warning that the front-desk machine may already be intercepting other users' traffic.\n\nLeaving the infection in place therefore risks far more than annoying advertisements: it endangers the centre's accounts, its other computers and the people whose data it holds. Immediate isolation and cleaning are justified.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Recommend a set of rules and tools to protect Bluepeak against adware and Trojan horses, and justify each choice.",
        "answer": "Bluepeak's weaknesses are uncontrolled downloads, no protective software and unlocked computers. The plan below addresses each.\n\n### Control of access\n- Know who can reach each computer. **Lock, password-protect or disconnect** machines not in use, especially at lunch when visitors wait nearby. Someone with physical access can simply copy a Trojan onto the disk.\n\n### Software sources\n- Download only from the **vendor's official website**. Programs from other sites may carry a Trojan.\n- Refuse programs offered by email, chat room or instant message.\n- Ban pirated software and hacker tools.\n- Avoid third-party app stores on office phones and check names carefully for look-alikes.\n- Read terms and agreements before accepting them, since unwanted bundles are declared there.\n\n### Protective tools\n\n| Tool | Justification |\n|---|---|\n| Antivirus program | Adds defence against Trojans installed despite care |\n| Anti-Trojan application | Targets Trojan horses specifically |\n| Rollback programme | Recommended as a further safeguard |\n| Firewall | Shuts ports to stop remote access, logs attempts and raises alerts |\n| Ad blocker | Stops advertisements, reducing risky clicks and drive-by downloads |\n| Adware scanner | Checks whether a device is already affected |\n\nThe scanner must come from a reliable antivirus company, because malware often masquerades as such tools.\n\n### Maintenance\nKeep browsers, operating systems and applications **up to date** with security patches. Ask the Internet or telecom provider whether it offers network-based security that blocks adware.\n\n### Limits to explain to the owner\nA firewall will not by itself stop a Trojan from infecting a computer, so it cannot replace careful downloading. No amount of care removes all risk, which is why several defences are combined with common sense.\n\n### Priority\nFirst, clean the front-desk computer; next, enforce locking and the download rule, which cost nothing; then install the software defences and schedule updates.\n\nTogether these measures close the route used this time and limit damage if another attempt gets through.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
