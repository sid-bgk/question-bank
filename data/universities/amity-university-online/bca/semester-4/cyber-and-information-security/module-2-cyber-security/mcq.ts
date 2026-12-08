import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which three elements does cyber security primarily bring together to reduce threats and vulnerabilities and to respond to incidents?",
    "codeBlock": "",
    "language": "",
    "options": [
      "People, processes and technologies",
      "Systems, networks and programmes",
      "Hardware, software and electronic data",
      "Confidentiality, integrity and availability"
    ],
    "answer": "People, processes and technologies",
    "explanation": "Cyber security is primarily about **people, processes and technologies** collaborating across threat reduction, incident response and recovery."
  },
  {
    "question": "A firm wants to strengthen the confidentiality of its payroll system. Which pair of measures is listed specifically for that purpose?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cryptographic checksums and strict file permissions",
      "Data redundancy and backup power supplies",
      "Firewalls and backups to external drives",
      "Two-factor authentication and biometric verification"
    ],
    "answer": "Two-factor authentication and biometric verification",
    "explanation": "**Two-factor authentication** and **biometric verification** are standard steps for confidentiality, along with data encryption and security tokens."
  },
  {
    "question": "Which of the following is a frequent way in which the confidentiality of information is jeopardised?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Failure of the main power supply",
      "Cracking improperly encrypted data",
      "Lack of any redundant copy of data",
      "Loss of the only copy of a file"
    ],
    "answer": "Cracking improperly encrypted data",
    "explanation": "**Cracking improperly encrypted data** exposes data to unauthorised parties, as do MITM attacks and disclosure of sensitive data."
  },
  {
    "question": "A user installs a free game that works as advertised but secretly contains harmful features. It cannot spread to other machines unless users help it. Which malware type fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Worm",
      "Rootkit",
      "Virus",
      "Trojan"
    ],
    "answer": "Trojan",
    "explanation": "A **Trojan** contains hidden features that threaten the device and cannot propagate without the user's help."
  },
  {
    "question": "Investigators find that a server is infected, yet its tools list no malicious program because another piece of software is concealing it. What is the concealing software?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Keylogger",
      "Ransomware",
      "Adware",
      "Rootkit"
    ],
    "answer": "Rootkit",
    "explanation": "A **rootkit** is software that allows the presence of malicious software on a device to be masked."
  },
  {
    "question": "Which type of malware contains hidden functions and opens computer communication ports?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Spyware",
      "Backdoor",
      "Adware",
      "Keylogger"
    ],
    "answer": "Backdoor",
    "explanation": "A **backdoor** contains hidden functions and opens computer communication ports."
  },
  {
    "question": "How did the second generation of ransomware differ from the first?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It encrypted the user's data rather than just blocking the account",
      "It blocked only the account rather than encrypting any user data",
      "It showed unwanted advertising rather than demanding any payment",
      "It returned all data automatically rather than waiting for payment"
    ],
    "answer": "It encrypted the user's data rather than just blocking the account",
    "explanation": "The first version locked users out of their accounts; the second **locks and encrypts private data**."
  },
  {
    "question": "A business hit by ransomware plans simply to pay, assuming that this will certainly restore its files. What is wrong with this assumption?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data availability is not guaranteed even after payment",
      "Payment is relevant only when a user account is locked",
      "Ransomware deletes data and never uses any encryption",
      "Encrypted files unlock on their own after a short period"
    ],
    "answer": "Data availability is not guaranteed even after payment",
    "explanation": "The most serious ransomware threat is loss of critical data, and **availability is not guaranteed even after the ransom is paid**."
  },
  {
    "question": "A user receives an unsolicited message announcing that she has inherited a large sum from an unknown relative abroad. Which type of spam is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Phishing",
      "Scam",
      "Hoax",
      "Malware"
    ],
    "answer": "Scam",
    "explanation": "A promise of inherited money is the typical example of a **scam**; a hoax is a chain message."
  },
  {
    "question": "A customer types her bank's correct web address, yet lands on a false site because the DNS server of her Internet provider has been attacked. Which threat is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pharming",
      "Spear phishing",
      "Cracking",
      "Sniffing"
    ],
    "answer": "Pharming",
    "explanation": "**Pharming** attacks an Internet provider's DNS server so the user does not realise that he is visiting a false website."
  },
  {
    "question": "A user installs a cracked program to avoid paying for it. What is the biggest hazard to this user?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Flooding of the software vendor's server",
      "Infection of the computer with malware",
      "Loss of intellectual property rights",
      "Attack on the Internet provider's DNS server"
    ],
    "answer": "Infection of the computer with malware",
    "explanation": "For a **user of compromised software**, the biggest hazards come from infection with malware; the threat to intellectual property falls on the programme owner."
  },
  {
    "question": "A network administrator uses special software to analyse TCP packets in order to find malfunctioning communication. How should this activity be described?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sniffing with a legal objective",
      "Sniffing with an illegal objective",
      "Pharming against the local network",
      "Cracking of the network software"
    ],
    "answer": "Sniffing with a legal objective",
    "explanation": "**Sniffing** has a legal objective: analysing the network to improve it or to find undesired or malfunctioning communication."
  },
  {
    "question": "How do DoS, DDoS and DRDoS attacks make a server unavailable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By encrypting its data until a ransom has been paid",
      "By secretly reading the passwords stored on its disks",
      "By overwhelming it with very large volumes of requests",
      "By redirecting its visitors through a changed DNS entry"
    ],
    "answer": "By overwhelming it with very large volumes of requests",
    "explanation": "These attacks send queries or demand responses **in such large volumes** that the server becomes overburdened and unresponsive."
  },
  {
    "question": "What is the most common motive for an attack on a company?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Financial gain",
      "Intellectual challenge",
      "Business competition",
      "Political protest"
    ],
    "answer": "Financial gain",
    "explanation": "**Financial gain** is the most common reason for an attack on a company."
  },
  {
    "question": "Annoyed by a corporation's public stand on an issue, a group with limited technical skill uses a ready-made tool to disrupt its website. Which motive is at work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Gaining money from bank accounts",
      "Making a political or social point",
      "Winning customers from a competitor",
      "Waging state-backed cyberwarfare"
    ],
    "answer": "Making a political or social point",
    "explanation": "Attackers who disagree with their targets disrupt their websites to **make a political or social point**, and tend to use pre-made tools."
  },
  {
    "question": "A bank and a manufacturer each suffer a data breach. Why may the consequences for the two differ?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Effects depend on the industry and on a breach's date and duration",
      "Effects are equal in size but are reported to different agencies",
      "Effects arise only in firms that sell their products on the Internet",
      "Effects depend solely on the type of malware the attacker has used"
    ],
    "answer": "Effects depend on the industry and on a breach's date and duration",
    "explanation": "Each organisation is affected differently, depending on the **date and duration** of the breach and the **industry** in which it works."
  },
  {
    "question": "Attackers have been inside a company's systems for many months without being noticed. What does this suggest about the financial effect of the breach?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is likely to be smaller because nothing was reported",
      "It is fixed by the size of the first intrusion alone",
      "It is likely to be greater than for a breach caught early",
      "It is limited to whatever fines regulators may impose"
    ],
    "answer": "It is likely to be greater than for a breach caught early",
    "explanation": "The **longer a breach goes unnoticed**, the greater its financial effect."
  },
  {
    "question": "A company with a global annual revenue of 900 million euros violates the GDPR. What is the maximum fine for the infringement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "36 million euros",
      "20 million euros",
      "56 million euros",
      "45 million euros"
    ],
    "answer": "36 million euros",
    "explanation": "The limit is 20 million euros or **4% of global annual revenue, whichever is greater**; 4% of 900 million is 36 million."
  },
  {
    "question": "Major e-mail protocols send data in the clear by default. If an organisation does not encrypt the e-mail content, what should it at the very least encrypt?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The server log files",
      "The mail backup media",
      "The spam filter rules",
      "The user login session"
    ],
    "answer": "The user login session",
    "explanation": "Even if message data is not encrypted, most businesses should at least **encrypt the user login session**."
  },
  {
    "question": "An employee only opens a genuine news website that, unknown to its owners, has been hacked. Without any click or approval from her, harmful content is downloaded onto her laptop. Which web threat is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Browser-based cryptomining",
      "Man-in-the-browser attack",
      "Drive-by download",
      "UI-redress attack"
    ],
    "answer": "Drive-by download",
    "explanation": "A **drive-by download** places harmful content on an endpoint without any user engagement; visiting a rogue or a hacked genuine website is enough."
  },
  {
    "question": "A user clicks what appears to be a harmless \"like\" button. A hidden iframe placed there means the click actually triggers a destructive action. Which attack is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Drive-by download",
      "Cryptojacking",
      "Clickjacking",
      "Man-in-the-browser"
    ],
    "answer": "Clickjacking",
    "explanation": "**Clickjacking** (a UI-redress attack) hides the real click action behind hidden iframes, text boxes or style sheets."
  },
  {
    "question": "Login details stolen from a shopper by browser malware are later used to enter the network of the company where he works. What mainly makes this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Financial sites forward their customer passwords to employers",
      "Business networks accept any login that arrives from a browser",
      "The malware copies itself to the company whenever the user shops",
      "Many users reuse the same password across several accounts"
    ],
    "answer": "Many users reuse the same password across several accounts",
    "explanation": "Stolen data is traded on underground markets and can open business networks, especially because of **password reuse** across accounts."
  },
  {
    "question": "Whenever staff visit a certain website, their computers slow down and processor use rises sharply, although no file is installed. A script on the page is found to be using their machines to earn cryptocurrency for someone else. What is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A drive-by download of adware",
      "A man-in-the-browser attack",
      "A UI-redress attack",
      "Browser-based cryptojacking"
    ],
    "answer": "Browser-based cryptojacking",
    "explanation": "In **browser-based cryptojacking**, coin-mining JavaScript injected into a website runs in the visitor's browser and takes computing resources."
  },
  {
    "question": "A firm finds that browser-based cryptomining has been running on its office computers. Which harm should it mainly expect from the mining itself?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Slower operations and higher organisational costs",
      "Permanent corruption of the files kept on each computer",
      "Theft of the login details typed into banking pages",
      "Disclosure of stored intellectual property to rivals"
    ],
    "answer": "Slower operations and higher organisational costs",
    "explanation": "Browser-based mining is not a threat to data or IP security, but it can **slow operations**, consume CPU and other resources, and raise costs."
  },
  {
    "question": "What do some browser-based cryptojacking attacks use so that mining continues even when the browser seems to be closed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A fake antivirus alert box",
      "An injected web form field",
      "A disguised pop-under window",
      "A hidden iframe over a button"
    ],
    "answer": "A disguised pop-under window",
    "explanation": "A disguised **pop-under window** lets the infected site keep mining after the browser appears closed."
  },
  {
    "question": "A student guesses the weak password of a neighbour's computer. Without the neighbour's consent he logs in, looks around and leaves without changing or copying anything. How should this act be regarded?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hacking, since he gained access without consent",
      "Hacking only if he later damages the neighbour's work",
      "Not hacking, since no data was altered or copied",
      "Not hacking, since a weak password invites access"
    ],
    "answer": "Hacking, since he gained access without consent",
    "explanation": "**Hacking** is gaining access to another person's computer without their consent; damage is not part of that definition."
  },
  {
    "question": "A person with no right to use a company's computers obtains a staff member's login details and works through that account, getting round the access rules. In Anderson's classification, what is this intruder?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Misfeasor",
      "Negligent insider",
      "Masquerader",
      "Clandestine user"
    ],
    "answer": "Masquerader",
    "explanation": "A **masquerader** is not permitted to use the computer and exploits a legitimate user's account."
  },
  {
    "question": "A billing clerk is allowed to view customer accounts for billing, but uses that permission to look up the details of celebrities for his own interest. In Anderson's classification, what is he?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Clandestine user",
      "Hacktivist",
      "Misfeasor",
      "Masquerader"
    ],
    "answer": "Misfeasor",
    "explanation": "A **misfeasor** is a genuine user who accesses what was not granted, or abuses privileges that were granted."
  },
  {
    "question": "An intruder gains supervisory control of a server and then switches off the collection of audit records so that later actions leave no trace. Which class of intruder is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Masquerader",
      "Misfeasor",
      "Hacktivist",
      "Clandestine user"
    ],
    "answer": "Clandestine user",
    "explanation": "A **clandestine user** seizes supervisory control and uses it to evade auditing and access controls or suppress audit collection."
  },
  {
    "question": "How does target selection by criminal hackers usually differ from that of traditional hackers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Criminals avoid financial records; traditional hackers look mainly for card files",
      "Criminals attack only government systems; traditional hackers attack only banks",
      "Criminals seek whatever is open; traditional hackers choose specific victims",
      "Criminals have specific targets in mind; traditional hackers seek opportunities"
    ],
    "answer": "Criminals have specific targets in mind; traditional hackers seek opportunities",
    "explanation": "**Criminal hackers** often have particular targets or classes of targets, whereas traditional hackers hunt for targets of opportunity."
  },
  {
    "question": "A system protects its password file with a one-way function. How does it check a password entered at login?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It transforms the entry and compares the result with the stored value",
      "It reverses the stored value and compares the result with the entry",
      "It compares the entry with a plain copy kept in a restricted account",
      "It sends the entry to the administrator to be matched against a list"
    ],
    "answer": "It transforms the entry and compares the result with the stored value",
    "explanation": "With a **one-way function** only a function value is stored; the entry is converted in the same way and compared, and the transformation is not reversed."
  },
  {
    "question": "To stop complaints from staff, an administrator makes an intrusion detection system flag only a very narrow range of behaviour as hostile. What is the most likely result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fewer false negatives, with more intruders being detected",
      "No errors at all, as intruder and user behaviour never overlap",
      "More false negatives, with real intruders going unnoticed",
      "More false positives, with real users flagged as intruders"
    ],
    "answer": "More false negatives, with real intruders going unnoticed",
    "explanation": "A narrow interpretation of intruder behaviour increases **false negatives**; a broad one produces more false positives."
  },
  {
    "question": "An employee knows the security policy but still holds a secure door open so that a person without a pass can follow him in. Which type of insider threat does he represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Accidental",
      "Intentional",
      "Negligent",
      "Collusive"
    ],
    "answer": "Negligent",
    "explanation": "A **negligent** insider is aware of the policies but chooses to disregard them; allowing someone to piggyback through a secure entrance is an example."
  },
  {
    "question": "A rival gang pays a company's purchasing officer to help it steal design documents, and the gang advises him on how to avoid discovery. Which threat is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Negligent threat",
      "Third-party threat",
      "Accidental threat",
      "Collusive threat"
    ],
    "answer": "Collusive threat",
    "explanation": "A **collusive threat** arises when one or more insiders work with an external threat actor to compromise the organisation."
  },
  {
    "question": "A maintenance supplier is given remote access to a firm's building controls. A flaw in the supplier's system, with no deliberate act by its staff, leaves the firm's resources open to attackers. How is this best classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Direct third-party risk",
      "Collusive insider threat",
      "Intentional insider threat",
      "Indirect third-party risk"
    ],
    "answer": "Indirect third-party risk",
    "explanation": "A **third-party** risk is indirect when system vulnerabilities expose resources to threat actors, and direct when specific individuals compromise the business."
  },
  {
    "question": "Why is raising employee satisfaction treated as part of protection against insider attacks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It helps address the motives behind hostile activity",
      "It lets staff share what they develop more freely",
      "It stops outsiders from guessing staff passwords",
      "It removes the need to document company policies"
    ],
    "answer": "It helps address the motives behind hostile activity",
    "explanation": "Alongside education, **employee satisfaction** is sought to counter negligence and address the motives for hostile acts."
  },
  {
    "question": "Why can name jacking get around the anti-cybersquatting provisions of the ACPA?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It uses misspelt trademarks that search engines never list at all",
      "It uses non-trademarked names and does not aim to sell them back",
      "It uses lapsed domain names that the law forbids anyone to renew",
      "It uses famous trademarks but sells only to buyers outside the US"
    ],
    "answer": "It uses non-trademarked names and does not aim to sell them back",
    "explanation": "**Name-jacked** domains are built on non-trademarked personal names and serve a purpose other than selling the domain back to the person."
  },
  {
    "question": "An Indian firm complains that another person's domain name passes off that person's services as the firm's. Which question is central to the court's test?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Whether the holder paid more for the domain than the firm would have paid",
      "Whether the public is likely to be confused about whose services these are",
      "Whether the holder broke a section of the IT Act dealing with cyber squatting",
      "Whether the firm had registered every domain extension before the holder did"
    ],
    "answer": "Whether the public is likely to be confused about whose services these are",
    "explanation": "Courts apply a **likelihood of confusion** standard: if the public is likely to be confused, an injunction against the domain use is readily granted."
  },
  {
    "question": "A person argues that he may use a domain name resembling a known company's name simply because he has registered it. How have Indian courts treated this view?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Registration alone gives no right to use it, and infringement may arise",
      "Registration is conclusive, so the company has to buy the name from him",
      "Registration protects him unless the company opened an office near him",
      "Registration protects him since a domain name is merely a network address"
    ],
    "answer": "Registration alone gives no right to use it, and infringement may arise",
    "explanation": "A registrant gains **no legal right** to use a domain merely by registering it and can still be liable for trademark infringement."
  },
  {
    "question": "A company registers its brand under many domain extensions as a defence against squatters. What is a limitation of this approach?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It does not protect against misspelt or confusingly similar names",
      "It leaves the registered extensions open for others to use freely",
      "It cancels the right of the company to bring a passing off action",
      "It is permitted only after a trademark case has been won in court"
    ],
    "answer": "It does not protect against misspelt or confusingly similar names",
    "explanation": "**Defensive registration** can be costly and still does not cover misspelt domains or confusingly similar marks."
  },
  {
    "question": "What evidential value does a registered trademark have for its owner in an infringement action?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is prima facie proof of ownership of the mark",
      "It is no proof until an arbitrator has approved it",
      "It is conclusive proof that no one can copy the mark",
      "It is proof of ownership under one extension only"
    ],
    "answer": "It is prima facie proof of ownership of the mark",
    "explanation": "A **registered trademark** serves as prima facie proof of ownership of a mark or trade name and can be used as evidence by the owner."
  },
  {
    "question": "Why might a small business prefer arbitration under ICANN policy to an ordinary court case for a domain name dispute?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is run online and costs only a fraction as much",
      "It is decided without any hearing of the other side",
      "It imposes prison terms that courts cannot impose",
      "It is free of charge and decided by the registrar"
    ],
    "answer": "It is run online and costs only a fraction as much",
    "explanation": "ICANN policy provides **online arbitration** through bodies such as the WIPO centre, at a fraction of the cost of ordinary litigation."
  },
  {
    "question": "A man first sends a woman threatening messages online. He then discovers where she lives and works and begins following her. Which description fits this conduct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cyber stalking that begins and ends entirely on the internet",
      "Cyber stalking that starts online and spreads to the real world",
      "Physical stalking alone, since the online messages do not count",
      "Cyber deception, since he obtained her details without paying"
    ],
    "answer": "Cyber stalking that starts online and spreads to the real world",
    "explanation": "One category of **cyber stalking** begins online and moves offline once the offender learns the victim's personal information and follows the victim."
  },
  {
    "question": "A harasser sends thousands of unwanted messages to a victim's mailbox so that the account becomes useless. What is this called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Email forgery",
      "Mail bombing",
      "Flaming",
      "Keystroke logging"
    ],
    "answer": "Mail bombing",
    "explanation": "Flooding a mailbox with thousands of unwanted messages to render it worthless is **mail bombing**."
  },
  {
    "question": "In the context of cyber stalking, what does the term \"flaming\" mean?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sending damaging email in the name of the victim",
      "Recording every key that the victim types on a PC",
      "Abusing a person verbally online, as in live chat",
      "Flooding a mailbox until the account is unusable"
    ],
    "answer": "Abusing a person verbally online, as in live chat",
    "explanation": "**Flaming** is online verbal abuse, such as abusing a user through live chat."
  },
  {
    "question": "A youth harasses a randomly chosen stranger, against whom he holds no grudge, to show off his skills to his friends. Which motive is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hate or revenge vendetta",
      "Love obsession",
      "Power or ego trip",
      "Financial gain"
    ],
    "answer": "Power or ego trip",
    "explanation": "In **power or ego trips** the victim is usually chosen at random and used to display the harasser's abilities to himself and his group."
  },
  {
    "question": "Which situation fits the idea of deception as an interaction between a deceiver and a target?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A person openly demands money from a victim by threatening harm",
      "A target believes a false story and acts to the teller's benefit",
      "A person passes on wrong information by mistake and gains nothing",
      "A target sees through a false story and refuses to act upon it"
    ],
    "answer": "A target believes a false story and acts to the teller's benefit",
    "explanation": "**Deception** means the deceiver successfully gets the target to accept an inaccurate version of reality, aiming at action that favours the deceiver."
  },
  {
    "question": "Why is it easier to pose as someone else in an email than in a face-to-face meeting?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Email programs confirm the identity of each author on delivery",
      "Cues such as body language and voice are missing from email",
      "Email carries more detail about the sender than a meeting does",
      "Email messages are permanent and cannot be altered once sent"
    ],
    "answer": "Cues such as body language and voice are missing from email",
    "explanation": "Internet channels carry less information than face-to-face contact, and the lost **cues** allow spoofing."
  },
  {
    "question": "A fraudulent web shop takes payments for a week and then vanishes along with its email address. Which feature of cyberspace does this mainly exploit?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Easy inspection of goods before any money has to be paid",
      "Low permanence, which makes responsibility hard to assign",
      "Firm links between software labels and the people behind them",
      "Lost voice cues, which make messages sound more convincing"
    ],
    "answer": "Low permanence, which makes responsibility hard to assign",
    "explanation": "Information in cyberspace changes quickly and has **minimal permanence**: sites and addresses can disappear, making it hard to assign responsibility."
  },
  {
    "question": "Fraudsters spread false good news about a thinly traded company, wait for the share price to climb sharply, and then sell their own shares before it falls. What is this scheme?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pump-and-dump",
      "False stock issue",
      "Chain letter",
      "Ponzi scheme"
    ],
    "answer": "Pump-and-dump",
    "explanation": "In a **pump-and-dump** scam false information inflates the price (pump) and the fraudsters then sell their holdings (dump)."
  },
  {
    "question": "Why do most participants in a Ponzi or pyramid scheme eventually lose their money?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The card details of investors are sold on to a third party",
      "Share prices collapse once the organisers sell their stock",
      "Returns depend on new investors, and the supply runs out",
      "The company issues extra stock to itself without permission"
    ],
    "answer": "Returns depend on new investors, and the supply runs out",
    "explanation": "Money is made by **recruiting new investors**; when the scheme runs out of them, most players lose."
  },
  {
    "question": "A moderator is sorting reported web material. Which item would usually NOT be classed as a content crime, even though it may appear within criminal communications?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A website that spreads traitorous or sacrilegious content",
      "A misleading advertisement made with fraudulent intent",
      "A message that distributes racist content to many users",
      "A text that incites religious hatred among its readers"
    ],
    "answer": "A misleading advertisement made with fraudulent intent",
    "explanation": "Counterfeit identities, **misleading advertising** and other deliberately deceptive representations made for fraud are not usually considered content crimes."
  },
  {
    "question": "A network administrator leaves a hidden way into a server that lets its user skip the login check, and an outsider later finds and uses it. What is this weakness called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Worm",
      "Spyware",
      "Time bomb",
      "Trapdoor"
    ],
    "answer": "Trapdoor",
    "explanation": "A **trapdoor** works like a rear door that can circumvent the authentication scheme, and it may be left by an administrator on purpose or by accident."
  },
  {
    "question": "A security team expects attacks that no one has described before and wants a detector that is trained and then judges how a program behaves. Which detection method fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Leakage current analysis",
      "Digital signature matching",
      "Client health validation",
      "Neural networks technique"
    ],
    "answer": "Neural networks technique",
    "explanation": "The **neural networks technique** is suited to unusual or unexpected dangers: the algorithm is trained and then applied to software to check its behaviour."
  },
  {
    "question": "A group knocks a non-essential entertainment site offline. The only result is lost revenue for its owner, with no violence, injury or public fear. How should this attack be classed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cyber terrorism, as the owner of the site has lost revenue",
      "Cyber terrorism, as any attack on a website counts as one",
      "Not cyber terrorism, as websites can never be its targets",
      "Not cyber terrorism, as it is mainly a financial burden"
    ],
    "answer": "Not cyber terrorism, as it is mainly a financial burden",
    "explanation": "To count as cyber terrorism an attack must result in violence or at least enough harm to cause fear; attacks on **non-essential services** or mainly financial burdens do not qualify."
  },
  {
    "question": "A terrorist group uses the Internet to recruit members, raise funds and plan operations, without attacking any system. Which goal of cyber terrorism does this activity serve?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pure cyber terrorism",
      "Organisational goal",
      "Destruction of property",
      "Disruption of services"
    ],
    "answer": "Organisational goal",
    "explanation": "The **organisational goal** covers functions such as recruiting, incitement training, fundraising, communication, planning and espionage."
  },
  {
    "question": "Which planned operation would be an example of pure cyber terrorism?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hijacking a dam's control computer to flood a town and kill people",
      "Replacing a government ministry's home page with a political slogan",
      "Posting propaganda on social media sites to attract new members",
      "Collecting donations online to pay for a terrorist group's expenses"
    ],
    "answer": "Hijacking a dam's control computer to flood a town and kill people",
    "explanation": "**Pure cyber terrorism** aims at the same consequences as traditional terrorism: damage to tangible property and death or harm to humans through computer technology."
  },
  {
    "question": "The definition of cyber terrorism can be separated into which two categories?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Host-based and network-based",
      "Religion-based and profit-based",
      "Intent-based and effect-based",
      "Signature-based and anomaly-based"
    ],
    "answer": "Intent-based and effect-based",
    "explanation": "With no universally accepted definition, it can be divided into **intent-based** and **effect-based** categories."
  },
  {
    "question": "A burglar breaks into a flat mainly to take bank statements and identity papers, ignoring most of the valuables. Which link between identity theft and crime does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Identity theft as a motive for another crime",
      "Identity theft through a fake online store front",
      "Identity theft by tampering with a card's magnetic strip",
      "Identity theft used as a way of avoiding arrest"
    ],
    "answer": "Identity theft as a motive for another crime",
    "explanation": "Classic theft-related crimes may be committed with the main goal of obtaining personal information, so identity theft acts as a **motive for other crimes**."
  },
  {
    "question": "Besides poor security, what explains why organisations continue to lose intellectual property, as the music business did?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They adopt online sales before customers are ready",
      "They fail to react quickly enough to new technology",
      "They publish the details of every investigation they run",
      "They hold no legal rights over the works they produce"
    ],
    "answer": "They fail to react quickly enough to new technology",
    "explanation": "Loss is partly due to a **failure to react rapidly to new technology**; the music business held on to CDs and cassettes until it was too late."
  },
  {
    "question": "What is the first step in network security?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Encrypting all traffic that passes between any two hosts",
      "Authenticating the user, typically by username and password",
      "Installing antivirus software on each machine in the network",
      "Logging wire traffic so that it can be audited afterwards"
    ],
    "answer": "Authenticating the user, typically by username and password",
    "explanation": "Network security begins with **authenticating the user**, after which a firewall enforces access policies."
  },
  {
    "question": "A firewall admits only authenticated users to permitted services, yet a worm carried inside an allowed transfer still spreads. Which addition best addresses this gap?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A longer username for each of the authenticated accounts",
      "A higher bandwidth for the link between the two hosts",
      "An intrusion prevention system or antivirus software",
      "A second firewall rule listing the permitted services"
    ],
    "answer": "An intrusion prevention system or antivirus software",
    "explanation": "A firewall may fail to check content such as worms, while **antivirus software or an IPS** can help detect and prevent malware."
  },
  {
    "question": "What is the role of an anomaly-based intrusion detection system in a network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Monitoring traffic and logging it for later auditing and analysis",
      "Verifying usernames and passwords before any access is granted",
      "Deciding which services an authenticated user is allowed to access",
      "Encrypting messages so that two hosts keep their data private"
    ],
    "answer": "Monitoring traffic and logging it for later auditing and analysis",
    "explanation": "An **anomaly-based IDS** monitors network traffic and logs it for auditing and high-level analysis afterwards."
  },
  {
    "question": "An intruder holds back several legitimate payment instructions and releases them in a different order to gain an unlawful advantage. Which active attack is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Masquerade",
      "Release of message contents",
      "Modification of messages",
      "Traffic analysis"
    ],
    "answer": "Modification of messages",
    "explanation": "**Modification of messages** includes altering part of a legitimate message and also delaying or reordering messages."
  },
  {
    "question": "Why is a distributed denial-of-service attack more difficult for the victim to find and defend against than an attack from a single machine?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its traffic is too small in volume to affect the web server",
      "Its source is always a computer inside the victim's network",
      "Its traffic comes from many different IP addresses at once",
      "Its packets are encrypted with the victim's own public key"
    ],
    "answer": "Its traffic comes from many different IP addresses at once",
    "explanation": "A DDoS attack originates from **many IP addresses at the same time**, which makes it far harder to find and block."
  },
  {
    "question": "In a man-in-the-middle attack, A sends B a public key, but the attacker swaps in their own key while posing as A. B then encrypts a message for A with the key received. What follows?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A can open it directly with the private key matching A's own key",
      "Any host on the network can open it, since the key was public",
      "The attacker cannot read it, since B encrypted it before sending",
      "The attacker can intercept it and open it with their private key"
    ],
    "answer": "The attacker can intercept it and open it with their private key",
    "explanation": "B has unknowingly encrypted with the **attacker's public key**, so the attacker intercepts the message and opens it with the matching private key."
  },
  {
    "question": "What chiefly distinguishes a fileless attack from an attack that drops a new malicious program onto the victim's disk?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It announces itself by flooding the target with pop-ups",
      "It works with features already present on the target system",
      "It spreads only by copying itself onto removable storage",
      "It requires the attacker to have physical access to the machine"
    ],
    "answer": "It works with features already present on the target system",
    "explanation": "A **fileless attack** relies on feature attributes already available in the target system instead of creating new files or payloads."
  },
  {
    "question": "Many cameras and phones are infected at the same time. Later, under bot coordination, some scan, some flood and some steal data according to assigned roles. Which attack does this describe?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fileless attack",
      "Swarm attack",
      "Masquerade attack",
      "Man-in-the-middle attack"
    ],
    "answer": "Swarm attack",
    "explanation": "A **swarm attack** infects several devices at once, each later performing a distinct activity based on its role in the bot-coordinated attack."
  },
  {
    "question": "How does rogue security software typically persuade users to put malware on their own machines?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By replaying the user's earlier login to a trusted website",
      "By overloading the browser until the user restarts the system",
      "By falsely claiming a security problem and offering to fix it",
      "By posing as their bank and asking them to verify identity"
    ],
    "answer": "By falsely claiming a security problem and offering to fix it",
    "explanation": "**Rogue security software** deceives users into thinking they have a virus or outdated protection, then asks them to download or pay for a remedy that installs malware."
  },
  {
    "question": "Program X spreads only by copying its code into other files and runs when a user opens one. Program Y is standalone and spreads through network shares and flaws. How are they classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "X is a worm and Y is a virus",
      "X is a Trojan and Y is a virus",
      "X is a virus and Y is a Trojan",
      "X is a virus and Y is a worm"
    ],
    "answer": "X is a virus and Y is a worm",
    "explanation": "A **virus** is not self-contained and must infect a host file, while a **worm** is a standalone program that spreads through network sharing and flaws."
  },
  {
    "question": "A virus sits on a system without spreading or running its payload because it is still waiting for a particular event to occur. Which state is it in?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dormancy",
      "Propagation",
      "Payload execution",
      "Replication"
    ],
    "answer": "Dormancy",
    "explanation": "In **dormancy** the virus waits for a triggering event before moving on to propagation or to running its payload."
  },
  {
    "question": "The same attacking host tries to infect a target several times, and the content of the exploit packet differs on each attempt. What property of the malware does this indicate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is a boot-sector virus",
      "It is a logic bomb",
      "It is polymorphic",
      "It is non-replicating"
    ],
    "answer": "It is polymorphic",
    "explanation": "Changing exploit content from the same attacker indicates **polymorphic** malware, as seen with Conficker.A."
  },
  {
    "question": "Why does the Conficker worm use encryption, digital signatures and hash techniques?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To stop third parties from taking over the hosts it has infected",
      "To let security vendors confirm which hosts have been cleaned",
      "To protect the files of infected users from being read by others",
      "To make infected machines install official security updates"
    ],
    "answer": "To stop third parties from taking over the hosts it has infected",
    "explanation": "These mechanisms **prevent other groups from hijacking** infected hosts or uploading code to them."
  },
  {
    "question": "On inserting a USB drive, a user sees an option reading \"Open folder to view files\", but choosing it launches Conficker.B. Which technique is being combined with USB propagation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Brute force guessing of the password to an admin share",
      "Deletion of restore points to prevent any system rollback",
      "Exploitation of a server service through port 445/TCP",
      "Social engineering through an altered autorun.inf file"
    ],
    "answer": "Social engineering through an altered autorun.inf file",
    "explanation": "Conficker.B changes a keyword in **autorun.inf** to this text, a **social-engineering** trick that deceives users into launching the worm."
  },
  {
    "question": "Which weaknesses does Conficker.B exploit to move across enterprise and home networks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Open network shares and passwords open to brute force",
      "Substituted public keys and forged replies from servers",
      "Cached cookies and misleading adverts on web pages",
      "Open mail relays and messages sent to many recipients"
    ],
    "answer": "Open network shares and passwords open to brute force",
    "explanation": "Conficker.B takes advantage of **weak security policies**, using open NetBIOS shares and brute force attempts with a list of popular passwords."
  },
  {
    "question": "What does Conficker.C achieve by deleting all restore points that existed before the infection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It hides the registry keys that it has created",
      "It stops other hosts from reaching port 445",
      "It prevents the worm from running at start-up",
      "It prevents the system from being rolled back"
    ],
    "answer": "It prevents the system from being rolled back",
    "explanation": "Restore points are removed **to prevent rollback** to a state before infection."
  },
  {
    "question": "Under which condition does spam inevitably appear in a communication medium?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each recipient pays a small fee for every message read",
      "Messages can be exchanged only between known coworkers",
      "Every sender must register an identity before sending",
      "Many messages can be sent without paying for each one"
    ],
    "answer": "Many messages can be sent without paying for each one",
    "explanation": "Spam occurs whenever a medium permits **large numbers of messages with no per-message cost**."
  },
  {
    "question": "Why is 'unsolicited commercial e-mail' often used in place of defining spam as unsolicited bulk messages?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot be established whether a given message was ever delivered",
      "Bulk messages are lawful in every country that regulates e-mail",
      "Commercial messages are the only ones that are able to carry malware",
      "It cannot be established whether a given message was sent in bulk"
    ],
    "answer": "It cannot be established whether a given message was sent in bulk",
    "explanation": "Because bulk sending **cannot be established** for a particular message, the commercial definition is used on the assumption that most unwanted mail is commercial."
  },
  {
    "question": "In the United States, a firm e-mails an honest advertisement to a person who never asked for it and has never asked the firm to stop. How does the CAN SPAM statute treat this message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is prohibited as unsolicited mail",
      "It is not prohibited by the statute",
      "It is prohibited as fraudulent mail",
      "It is prohibited as commercial mail"
    ],
    "answer": "It is not prohibited by the statute",
    "explanation": "CAN SPAM prohibits only **fraudulent** commercial e-mail or e-mail sent after the receiver has asked the sender to stop."
  },
  {
    "question": "A free weather app shows advertisements in places chosen by its developer, who earns money from them. A second program floods the user with advertisements unrelated to the page being viewed and redirects searches to advertising sites. How should the two be distinguished?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The first is an advertising business model; the second is malicious adware",
      "Both are legitimate business models, since neither one charges the user",
      "Both are malicious adware, since any in-app advertising is fraudulent",
      "The first is malicious adware; the second is an advertising business model"
    ],
    "answer": "The first is an advertising business model; the second is malicious adware",
    "explanation": "Free programs often earn money through **advertising integrated by the provider**. Dangerous adware shows unrelated advertisements and redirects search requests."
  },
  {
    "question": "A user finds an app that is causing pop-ups and uninstalls its icon in the normal way. The pop-ups continue as before. Which adware stealth technique most likely explains this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The app hid its real icon, so only a shortcut was removed",
      "The app created hyperlinks from text on the web pages",
      "The app changed the default search engine of the browser",
      "The app imitated a Google icon in the recent apps list"
    ],
    "answer": "The app hid its real icon, so only a shortcut was removed",
    "explanation": "Adware may **hide its icon and put a shortcut in its place**, so uninstalling removes only the shortcut while the software keeps running."
  },
  {
    "question": "What allows companies that bundle unwanted programs with popular software to operate lawfully?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Users pay a licence fee that covers every program in the bundle",
      "Users accept terms in which the bundle is mentioned but rarely read",
      "Developers of the popular software always approve each bundled item",
      "Antivirus vendors certify the bundle before it is offered for download"
    ],
    "answer": "Users accept terms in which the bundle is mentioned but rarely read",
    "explanation": "Details of the bundled products are **buried in the terms and conditions** the user agrees to, and that permission document makes the operation lawful."
  },
  {
    "question": "After installing a free tool, a user notices that his home page and default search engine have changed without his permission. What is the program responsible called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A key logger",
      "A browser hijacker",
      "A web bug",
      "A dropper"
    ],
    "answer": "A browser hijacker",
    "explanation": "Adware that changes browser settings without permission or knowledge is known as a **browser hijacker**."
  },
  {
    "question": "A program records a user's browsing habits, but only after the user has read and agreed to a licence agreement that clearly describes this data gathering. How is the program regarded?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is not defined as spyware, because the user gave informed agreement",
      "It is spyware, because any gathering of browsing habits is theft",
      "It is a Trojan horse, because it was installed by the user personally",
      "It is a backdoor, because it sends the data outside the computer"
    ],
    "answer": "It is not defined as spyware, because the user gave informed agreement",
    "explanation": "Software installed after the user has read and agreed to a **clear privacy policy or EULA** describing the data gathering is not defined as spyware."
  },
  {
    "question": "A contract cleaner with lawful access to an office installs a program on a manager's computer to collect company information for later sale. Under which group of spyware users does the cleaner fall?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Organized crime",
      "Online attackers",
      "Trusted insiders",
      "Marketing organizations"
    ],
    "answer": "Trusted insiders",
    "explanation": "Those with **physical access to computer systems for lawful purposes**, including cleaning crews, are trusted insiders."
  },
  {
    "question": "The Windows Protected Store keeps passwords in encrypted form. Why can spyware still collect them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The store keeps a second unencrypted copy of each password on the clipboard",
      "Spyware usually breaks the encryption by trying every possible key in turn",
      "The store decrypts its contents whenever the computer is connected to the Internet",
      "Spyware usually runs with the profile of the logged-on user, who controls access"
    ],
    "answer": "Spyware usually runs with the profile of the logged-on user, who controls access",
    "explanation": "Access to the PStore is controlled by the owner's **login credentials**, and most spyware runs under the security profile of that logged-on user."
  },
  {
    "question": "What is one restriction of a hardware key logger that a software key logger does not share?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It records data only after the target program has processed it",
      "The attacker needs physical access to fit it and collect its data",
      "It is easy to notice because it cannot be hidden in a keyboard",
      "It can record keystrokes only in web browsers and email clients"
    ],
    "answer": "The attacker needs physical access to fit it and collect its data",
    "explanation": "A hardware unit requires **physical access to install and retrieve** the device and its data."
  },
  {
    "question": "What is the purpose of the type of malware called a dropper?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To store user preferences for a web server's later use",
      "To deliver other malware onto the system being infected",
      "To record every key that is pressed on the infected system",
      "To redirect the browser to sites that pay a commission"
    ],
    "answer": "To deliver other malware onto the system being infected",
    "explanation": "A **dropper** is designed to transmit other malware to the client it is attempting to infect."
  },
  {
    "question": "How does the way a Trojan horse enters a system differ from the way a virus does?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A Trojan fools the user into admitting it, while a virus enters unseen",
      "A Trojan needs an open port, while a virus needs the user's permission",
      "A Trojan enters unseen, while a virus fools the user into admitting it",
      "A Trojan copies itself across disks, while a virus waits to be installed"
    ],
    "answer": "A Trojan fools the user into admitting it, while a virus enters unseen",
    "explanation": "Viruses infiltrate invisibly, whereas a **Trojan horse infiltrates by fooling a user** who then permits or invites it in."
  },
  {
    "question": "Why is a Trojan whose rootkit infects the master boot record (MBR) almost invisible to software-based security systems?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The MBR is encrypted with the login credentials of the current user",
      "The MBR is erased and rebuilt each time the operating system closes",
      "The MBR is loaded before anything else, including the operating system",
      "The MBR is held on a remote drop server that scanners cannot reach"
    ],
    "answer": "The MBR is loaded before anything else, including the operating system",
    "explanation": "The MBR sits in the first sector of the hard drive and is **loaded before Windows**, ahead of software security tools."
  },
  {
    "question": "A computer with an Award BIOS is infected by the Mebromi Trojan. Why does replacing the hard drive fail to remove the infection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The code on the old drive is copied by the antivirus program",
      "The code in the router sends the Trojan again after each restart",
      "The code in the BIOS reinfects the new drive when it next runs",
      "The code in the browser cache is restored from the user's account"
    ],
    "answer": "The code in the BIOS reinfects the new drive when it next runs",
    "explanation": "Mebromi hooks into the **BIOS**, so the infection cycle begins again when the BIOS module next runs, even with a wiped or changed drive."
  },
  {
    "question": "An administrator installs a firewall and tells staff that no Trojan can now infect their computers. Which correction is accurate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It removes Trojans already installed, but it cannot block new traffic",
      "It may not stop infection, but it can block outsiders using open ports",
      "It stops all infection, but it cannot record any attempts to get access",
      "It protects only against pirated software, not against remote intruders"
    ],
    "answer": "It may not stop infection, but it can block outsiders using open ports",
    "explanation": "A firewall **cannot stop a Trojan from infecting** a computer, but it can monitor and shut down external traffic through open ports."
  },
  {
    "question": "Why have researchers recommended information flow security techniques, in addition to access control models, to stop covert leakage in cyber-physical systems?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Access control models require every message to be sent without encryption",
      "Access control models cannot verify the passwords of any of the users",
      "Access control models cannot constrain how information propagates",
      "Access control models work only when the system has no physical parts"
    ],
    "answer": "Access control models cannot constrain how information propagates",
    "explanation": "Access control based models **cannot impose constraints on information propagation**, so information flow enforcement is advised."
  },
  {
    "question": "Why do backdoors frequently communicate using HTTP over port 80?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP encrypts all traffic, so no firewall is able to read its contents",
      "Port 80 skips the routers, so the traffic never leaves the local network",
      "HTTP carries most outgoing traffic, so the malicious traffic blends in",
      "Port 80 is closed to users, so only malicious software can make use of it"
    ],
    "answer": "HTTP carries most outgoing traffic, so the malicious traffic blends in",
    "explanation": "HTTP is the **most widely used protocol for outgoing network data**, giving malicious traffic the best chance of blending in."
  },
  {
    "question": "Which three basic components make up a botnet?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bots, command and control servers, and botmasters",
      "Zombies, default gateways, and DHCP servers",
      "Trojans, firewalls, and command and control servers",
      "Bots, drop servers, and browser helper objects"
    ],
    "answer": "Bots, command and control servers, and botmasters",
    "explanation": "A botnet consists of **bots, command and control (C&C) servers and botmasters**."
  },
  {
    "question": "What is IP spoofing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sending false replies that map an IP address to a wrong MAC address",
      "Fabricating IP packets that carry someone else's source address",
      "Cloning a real website so that visitors enter their passwords on it",
      "Taking over a browser so that it opens sites chosen by an attacker"
    ],
    "answer": "Fabricating IP packets that carry someone else's source address",
    "explanation": "**IP spoofing** is the fabrication of IP packets with the source addresses of someone else."
  },
  {
    "question": "A person forges the source IP address of his packets, expecting to browse websites anonymously. What will actually happen?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Replies reach him as usual, while the web server records a false address",
      "Replies go to the wrong place, so a normal connection is not established",
      "Replies are returned encrypted, so only the forged host is able to read them",
      "Routers discard every packet at once because the source address is false"
    ],
    "answer": "Replies go to the wrong place, so a normal connection is not established",
    "explanation": "With a forged source address the **responses are misdirected**, so spoofing does not give anonymous browsing."
  },
  {
    "question": "Why does ordinary IP routing allow a packet with a false source address to be delivered?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routers replace the source address with their own address at every hop",
      "Routers check the source address only after the packet has been delivered",
      "Routers decide where to forward it using only the destination address",
      "Routers send all packets of a connection along one previously verified path"
    ],
    "answer": "Routers decide where to forward it using only the destination address",
    "explanation": "Routers need only the **destination IP address** to make routing decisions, so a wrong source address does not hinder delivery."
  },
  {
    "question": "Why is blind spoofing more complicated than non-blind spoofing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The sequence and acknowledgement numbers are not available to the attacker",
      "The victim and the attacker have to be connected to the very same subnet",
      "The attacker has to control the default gateway of the victim's network",
      "The destination address of the victim has to be changed at every router"
    ],
    "answer": "The sequence and acknowledgement numbers are not available to the attacker",
    "explanation": "In **blind spoofing** the attacker cannot see the sequence and acknowledgement numbers and has to work around that."
  },
  {
    "question": "Why do attackers running a denial of service flood usually fake the source IP addresses of their packets?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To receive the replies of the victim and complete each handshake",
      "To obtain the sequence numbers needed to take over a user session",
      "To make the attack hard to trace and stop, so that it lasts longer",
      "To reduce the bandwidth that the flood consumes at the victim's end"
    ],
    "answer": "To make the attack hard to trace and stop, so that it lasts longer",
    "explanation": "Fake sources make **tracing and stopping the DoS** difficult, prolonging its effect; completing handshakes does not matter to the attacker."
  },
  {
    "question": "In a LAN, for what purpose does a node use ARP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To find the domain name that belongs to a known web server address",
      "To choose the route that a packet follows across the Internet",
      "To obtain an IP address for itself when it first joins the network",
      "To find the MAC address that belongs to a known local IP address"
    ],
    "answer": "To find the MAC address that belongs to a known local IP address",
    "explanation": "**ARP** is used when a node has the IP address of a local destination and wants its MAC address."
  },
  {
    "question": "The real gateway also answers a victim's ARP request. How can an attacker still get a false mapping stored in the victim's ARP cache?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By forging the destination IP address, since routers do not examine that field",
      "By sending many faked replies, since the most recent reply takes precedence",
      "By replying only once, since the first reply received can never be replaced",
      "By changing the router's MAC address, since replies are checked against it"
    ],
    "answer": "By sending many faked replies, since the most recent reply takes precedence",
    "explanation": "In ARP the **most recent reply takes precedence**, so repeated faked replies overwrite the gateway's genuine one."
  },
  {
    "question": "An attacker has poisoned only the victim's ARP cache, so outgoing traffic passes through the attacker. What further step makes traffic coming to the victim from outside the LAN pass through too?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Flood the web server so that it stops answering the victim",
      "Send faked ARP replies to the gateway to alter its ARP table",
      "Send faked ARP replies to the victim to restore its ARP table",
      "Switch off packet forwarding on the attacker's own computer"
    ],
    "answer": "Send faked ARP replies to the gateway to alter its ARP table",
    "explanation": "The same method is applied to the **gateway's ARP table**, so packets destined for the victim are delivered to the attacker."
  },
  {
    "question": "After poisoning a victim's ARP cache, an attacker discards every packet the victim sends towards the gateway. What kind of attack is the victim now experiencing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A blind spoofing attack",
      "A denial of service attack",
      "A drive-by download attack",
      "A man-in-the-middle attack"
    ],
    "answer": "A denial of service attack",
    "explanation": "If the attacker **drops** the packets, the victim cannot browse, which is DoS; relaying them to the real destination would make it MITM."
  },
  {
    "question": "Why must forwarding be enabled on the attacking machine for a man-in-the-middle attack based on ARP spoofing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Otherwise its ARP replies are never broadcast to the nodes on the LAN",
      "Otherwise the gateway cannot obtain an IP address from the DHCP server",
      "Otherwise the victim's browser refuses to open any page on an HTTP server",
      "Otherwise its network layer drops packets whose IP address is not its own"
    ],
    "answer": "Otherwise its network layer drops packets whose IP address is not its own",
    "explanation": "A machine's network layer **drops packets not intended for it**, so forwarding is needed to relay the victim's traffic."
  },
  {
    "question": "In active session hijacking, what is the correct order of the attacker's actions?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Launch a DoS attack, pose as the valid user, then sniff the packets",
      "Pose as the valid user, sniff the packets, then launch a DoS attack",
      "Sniff the packets, pose as the valid user, then log the server out",
      "Sniff the packets, launch a DoS attack, then pose as the valid user"
    ],
    "answer": "Sniff the packets, launch a DoS attack, then pose as the valid user",
    "explanation": "The attacker first **captures packets**, then launches the **DoS** assault, and finally sends an acknowledgement to the server disguised as the valid user."
  },
  {
    "question": "An attacker doing passive session hijacking is reading the data between a user and a server when the user logs out. What follows for the attacker?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Access to the data packets is lost as the session ends",
      "Access resumes once the attacker floods the server with traffic",
      "Access continues, because the attacker now owns the session",
      "Access moves to the next user who logs in to the same server"
    ],
    "answer": "Access to the data packets is lost as the session ends",
    "explanation": "A passive hijacker can read data **only while the session is ongoing**; a logout or a server reset ends it."
  },
  {
    "question": "For months a shop's website has been sluggish but never unavailable. Investigation shows that infected computers periodically send it bursts of low-intensity traffic. What is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A degradation-of-service attack using pulsing zombies",
      "A session hijacking attack using a captured connection",
      "A click fraud attack using pay-per-click advertisements",
      "A sabotage attack using code aimed at control systems"
    ],
    "answer": "A degradation-of-service attack using pulsing zombies",
    "explanation": "**Pulsing zombies** saturate a site periodically at low intensity to slow it rather than block it, which is hard to spot."
  },
  {
    "question": "A website owner is paid for every click on the adverts it carries. He rents infected computers to click them repeatedly. What is being done with these zombies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sabotage that destroys the advertiser's equipment",
      "Hijacking that takes over the advertiser's sessions",
      "Fraud that falsely inflates the number of hits",
      "Phishing that collects the advertiser's passwords"
    ],
    "answer": "Fraud that falsely inflates the number of hits",
    "explanation": "Zombies are used for fraud against **pay-per-click** advertising by falsely inflating the number of hits."
  },
  {
    "question": "What prompted the formation of international treaties on intellectual property rights?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No country gave creators any legal rights",
      "National laws on creators' rights lacked uniformity",
      "Trade secrets could not be stored in digital form",
      "Industry associations refused to investigate piracy"
    ],
    "answer": "National laws on creators' rights lacked uniformity",
    "explanation": "Creators have rights under national laws, but the **lack of uniformity** in these rules led to international treaties such as TRIPS."
  },
  {
    "question": "A careful, well-meaning employee mistypes an address and sends a valuable business document to a competitor. How is this insider threat classed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Intentional",
      "Accidental",
      "Collusive",
      "Negligent"
    ],
    "answer": "Accidental",
    "explanation": "Mistyping an address is an **accidental** act: an honest mistake, not a chosen disregard of policy."
  }
];
