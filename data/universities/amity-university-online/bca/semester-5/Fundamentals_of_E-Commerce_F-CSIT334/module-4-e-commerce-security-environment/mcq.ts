import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Why does the Internet lack several basic security protections that older networks such as the telephone system have?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It was designed only for anonymous users who never buy or sell goods",
      "It was never intended to be a global marketplace with billions of users",
      "It was planned as a closed network that needed no outside security",
      "It was built on broadcast television networks that had no protection"
    ],
    "answer": "It was never intended to be a global marketplace with billions of users",
    "explanation": "The Internet was **never intended to be a global marketplace** with billions of users, so it is an open network with a vulnerable design rather than a closed one."
  },
  {
    "question": "Why is the risk of fraud in an electronic payment system described as very high?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The system sends every payment to the Internal Revenue Service first",
      "The system authorises anyone whose password and security answers match",
      "The system processes payments by hand, so clerks can change amounts",
      "The system needs a physical signature before releasing any payment"
    ],
    "answer": "The system authorises anyone whose password and security answers match",
    "explanation": "Passwords and security questions do not give absolute assurance of identity: **the system does not care who is on the other side** as long as the answers match, so anyone who knows them can take the money."
  },
  {
    "question": "Why do electronic payment systems make tax evasion easier?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Electronic payment systems delete transaction records as soon as a payment is made",
      "The IRS taxes only paper cheques and has exempted all electronic payments by law",
      "The business decides whether to declare its electronic payments, and the IRS cannot check",
      "Electronic payments are processed abroad, outside the reach of any national tax law"
    ],
    "answer": "The business decides whether to declare its electronic payments, and the IRS cannot check",
    "explanation": "Electronic systems do not fit the paper-records model of tax compliance. **Declaring electronic payments is left to the business**, and the IRS has no way of knowing whether it is telling the truth."
  },
  {
    "question": "A company uses an automated electronic system to pay large amounts to many recipients every month. Its employees never check their pay slips, and a technical fault goes unnoticed for several pay periods. Which risk of electronic payment systems does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Risk of eavesdropping",
      "Risk of payment conflicts",
      "Risk of fraud",
      "Risk of tax evasion"
    ],
    "answer": "Risk of payment conflicts",
    "explanation": "Payments handled by automated systems for many recipients are prone to errors; failing to verify pay slips leads to **payment conflicts** caused by anomalies and technological problems."
  },
  {
    "question": "Who bears the cost of using an e-cash system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The consumer and the vendor in equal shares",
      "The card-issuing bank alone, through its fees",
      "The vendors, while it is free for the consumer",
      "The consumer, while it is free for the vendors"
    ],
    "answer": "The vendors, while it is free for the consumer",
    "explanation": "**E-cash is free for the consumer, but it costs the vendors money.** It is a paperless cash system that allows anonymous money transfers."
  },
  {
    "question": "An attacker gains entry to an e-cash wallet server without going through the normal login procedure. The program he planted runs in the background and hides itself from the user, so it is hard to find and remove. Which threat is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Eavesdropping",
      "Denial of service attack",
      "Backdoor attack",
      "Direct access attack"
    ],
    "answer": "Backdoor attack",
    "explanation": "A **backdoor attack** gets around standard authentication to give unauthorised access, and it conceals itself from the user. A direct access attack instead needs physical access to the computer."
  },
  {
    "question": "Why does eavesdropping on private network traffic usually go unnoticed by the people communicating?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The targeted system keeps functioning normally without any interference",
      "The attacker must sit at the victim's computer to read the messages",
      "The messages are changed in transit, so both sides see what they expect",
      "The attacker blocks the users from the device while reading the traffic"
    ],
    "answer": "The targeted system keeps functioning normally without any interference",
    "explanation": "In **eavesdropping** the target system continues to work normally, so neither the sender nor the recipient knows the discussion is being tracked. Blocking users would be a denial of service attack."
  },
  {
    "question": "A bank finds a small device fitted inside the card reader of one of its ATMs. Customers who used that ATM later report misuse of their card number, name, CVV and expiry date. Which method did the fraudsters use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Vishing",
      "POS theft",
      "Skimming",
      "Unwanted presence"
    ],
    "answer": "Skimming",
    "explanation": "**Skimming** installs a data-skimming gadget in the ATM card reader; the data on the magnetic strip is copied to the device when the card is swiped."
  },
  {
    "question": "At a clothing store, the cashier takes a customer's card to process the payment and, without the customer noticing, copies the card details. Which card risk is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "POS theft",
      "Phishing",
      "Unwanted presence at an ATM",
      "Online transaction theft"
    ],
    "answer": "POS theft",
    "explanation": "**POS theft** happens at the time of a point-of-sale transaction in merchant stores, when the salesman stealthily copies the card information while taking the card for payment. Unwanted presence concerns people hanging around an ATM, phishing obtains details through fake messages, and online transaction theft happens during web purchases."
  },
  {
    "question": "What is the primary goal of vishing and phishing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To obtain a customer's PIN, account information and passwords",
      "To block a customer from using the bank's online services",
      "To copy card data from the magnetic strip at an ATM",
      "To install a gadget in the card reader of a POS terminal"
    ],
    "answer": "To obtain a customer's PIN, account information and passwords",
    "explanation": "Messages in **vishing and phishing** seem to come from a reputable source, and their primary goal is to obtain the customer's PIN, account information and passwords."
  },
  {
    "question": "A customer orders a bank transfer online. An unauthorised person intercepts the message and changes it so that the money goes into a different account. Which dimension of e-commerce security has been compromised?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Nonrepudiation",
      "Integrity",
      "Privacy",
      "Availability"
    ],
    "answer": "Integrity",
    "explanation": "**Integrity** guarantees that data sent or received has not been modified by an unauthorised person. Once the transfer is rerouted, the message no longer reflects what the sender intended."
  },
  {
    "question": "What does a cryptographic hash function produce from its input?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An encrypted copy of the data that is the same size as the input",
      "A digital certificate that names the owner of the input data",
      "A variable-length key that grows with the size of the input data",
      "A fixed-size string or hash value from an arbitrary block of data"
    ],
    "answer": "A fixed-size string or hash value from an arbitrary block of data",
    "explanation": "A **cryptographic hash function** accepts an arbitrary block of data and outputs a fixed-size string or hash value, which is why it is used to protect the integrity of data and software."
  },
  {
    "question": "An attacker wants to write a fake document whose hash equals the hash of a genuine document. Which characteristic of an ideal hash function works against him?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is challenging to create a text with a specific hash",
      "The hash is calculated from a random salt kept in the code",
      "The hash is stored in clear in the header of the file",
      "The hash of any given set of data can be easily calculated"
    ],
    "answer": "It is challenging to create a text with a specific hash",
    "explanation": "An ideal hash function makes it **challenging to create a text with a specific hash**, so the attacker cannot easily produce a forgery that matches. Easy calculation of a hash helps the checker, not the attacker."
  },
  {
    "question": "A customer buys goods online using his real name and e-mail address and later denies placing the order. Why will the credit card issuer normally side with the customer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The merchant has no physical signature, so it lacks legally sufficient evidence",
      "The merchant's website was not available when the order was placed",
      "The customer used a free e-mail account with an alias name to place the order",
      "The order details were changed in transit by an unauthorised person"
    ],
    "answer": "The merchant has no physical signature, so it lacks legally sufficient evidence",
    "explanation": "This is a **nonrepudiation** problem: merchants typically do not receive a physical copy of a signature, so they lack legally sufficient evidence that the customer placed the order."
  },
  {
    "question": "How does privacy differ from confidentiality in e-commerce security?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Privacy keeps a site running as planned; confidentiality keeps a customer from denying an order",
      "Privacy is about managing how a client's information is handled; confidentiality limits who may read data",
      "Privacy limits who may read messages; confidentiality is about how a site uses customer information",
      "Privacy proves who sent a message; confidentiality proves the message has not been changed"
    ],
    "answer": "Privacy is about managing how a client's information is handled; confidentiality limits who may read data",
    "explanation": "**Confidentiality** ensures messages and data are accessible only to those allowed to read them, while **privacy** is the power to manage how information a client gives an online retailer is handled."
  },
  {
    "question": "Hackers break into an online store and copy the credit card details its customers had supplied. Which dimensions of e-commerce security are violated?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Integrity of the data and nonrepudiation of the orders",
      "Privacy of the customers and confidentiality of the data",
      "Availability of the site and integrity of the data",
      "Nonrepudiation of the orders and authenticity of the site"
    ],
    "answer": "Privacy of the customers and confidentiality of the data",
    "explanation": "When hackers obtain credit card information from a site, they violate both the **privacy** of the people who provided it and the **confidentiality** of the data. Nothing was altered or made unavailable."
  },
  {
    "question": "Why should the configuration data and include files of a Web application be placed outside the root directory provided by the Web server?",
    "codeBlock": "",
    "language": "",
    "options": [
      "So the files can be encrypted with a key stored in the root directory",
      "So the Web server cannot deliver them as Web pages, keeping them confidential",
      "So the Web server can recover them quickly after a denial of service attack",
      "So customers cannot later deny the orders recorded in those files"
    ],
    "answer": "So the Web server cannot deliver them as Web pages, keeping them confidential",
    "explanation": "Keeping these files **outside the document root** preserves their confidentiality, because the Web server will not be able to deliver them as Web pages."
  },
  {
    "question": "When is software described as \"survivable\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When it encrypts all its data so that attackers cannot read anything they steal",
      "When it accepts only users whose passwords and security answers match",
      "When it resists most known attacks and recovers quickly with little damage from the rest",
      "When it records every user action so no customer can deny a transaction"
    ],
    "answer": "When it resists most known attacks and recovers quickly with little damage from the rest",
    "explanation": "**Survivable** software can recover as quickly and with as little damage as possible from attacks it cannot repel, and is resilient enough to protect itself from most known and many novel attacks."
  },
  {
    "question": "During a DoS attack over the Internet, an online booking system slows its response times to successive requests. Users get a lower level of service, but the site stays available. Which response is the software using?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fault isolation",
      "Graceful degradation",
      "Containment",
      "Automatic fail-over"
    ],
    "answer": "Graceful degradation",
    "explanation": "In **graceful degradation** the program alters its response times, giving a lesser level of service while keeping some availability. Containment would disconnect the compromised connectivity point instead."
  },
  {
    "question": "What is a \"carding forum\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A website where banks warn customers about newly stolen card numbers",
      "A website that enables the sale of stolen credit and debit card numbers",
      "A group of zombie computers used to test stolen card numbers",
      "A device fitted in an ATM card reader to copy card information"
    ],
    "answer": "A website that enables the sale of stolen credit and debit card numbers",
    "explanation": "**Carding forums** are websites that enable the sale of stolen credit and debit card numbers; several were pursued and closed by the U.S. government, but new gangs replaced them."
  },
  {
    "question": "An online retailer is choosing its security level. If it adds very heavy security, and if it adds too little, what results can be expected?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Heavy security can harm profitability; too little security can cause business failure",
      "Heavy security only adds storage costs; too little security has no business effect",
      "Heavy security can cause business failure; too little security can harm profitability",
      "Heavy security always raises sales; too little security only slows the processors"
    ],
    "answer": "Heavy security can harm profitability; too little security can cause business failure",
    "explanation": "Security is a business and technology expense: **excessive security can harm profitability**, while **insufficient security could result in business failure**."
  },
  {
    "question": "Why has customers' tolerance for stronger security grown in recent years?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Governments have closed most carding forums",
      "Website logins have become simpler for shoppers",
      "Many high-profile data breaches have occurred",
      "Processors and storage devices have become faster"
    ],
    "answer": "Many high-profile data breaches have occurred",
    "explanation": "Because there have been **so many high-profile data breaches** in recent years, customers' tolerance for better security has grown."
  },
  {
    "question": "What unavoidable conflict arises between public safety and the use of the Internet?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Merchants' need for profit against customers' wish for simple and fast website logins",
      "Citizens' need to act anonymously against the government's duty to uphold public safety",
      "Hosting firms' need for privacy against advertisers' wish to show Flash adverts",
      "Banks' need for card fees against customers' wish to pay with anonymous e-cash"
    ],
    "answer": "Citizens' need to act anonymously against the government's duty to uphold public safety",
    "explanation": "There is an **unavoidable conflict between citizens' need to act anonymously** and government authorities' obligation to uphold public safety against terrorists or criminals. The trade-off between security and ease of use is a separate issue."
  },
  {
    "question": "How has the typical author and purpose of malicious code changed over time?",
    "codeBlock": "",
    "language": "",
    "options": [
      "From lone hackers slowing down computers to organised groups stealing credentials and financial data",
      "From software vendors finding flaws to advertisers who embed code in online adverts",
      "From organised groups stealing financial data to lone hackers who only slow down computers",
      "From governments testing their networks to lone hackers who only display messages"
    ],
    "answer": "From lone hackers slowing down computers to organised groups stealing credentials and financial data",
    "explanation": "Malicious code used to be written by **lone hackers** to slow computers; today it is more likely made by **groups of hackers or nation-state-backed groups** to steal email addresses, credentials, personal and financial information."
  },
  {
    "question": "Why do exploit kits allow even beginners to become cybercriminals?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are sold only to nation-state groups with trained hackers",
      "They are distributed free of charge inside Adobe Flash adverts",
      "Using one usually does not require a lot of technical knowledge",
      "They replicate on their own without needing any user at all"
    ],
    "answer": "Using one usually does not require a lot of technical knowledge",
    "explanation": "**Exploit kits** are packaged exploits rented out or offered as a service, often with attractive interfaces and analytics; because using one does not require much technical knowledge, beginners can use them."
  },
  {
    "question": "A news website shows adverts supplied through a chain of ad networks. One advert, when clicked, hijacks the visitor's computer, encrypts the user's data and demands a ransom. What is this practice of delivering malware called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Credential stuffing",
      "Phishing",
      "Exploit kit rental",
      "Malvertising"
    ],
    "answer": "Malvertising",
    "explanation": "**Malvertising** is embedding malicious code in an online advertising chain; such adverts, when clicked, have hijacked computers, encrypted user data and demanded ransom."
  },
  {
    "question": "Why do Mozilla Firefox, Apple's Safari and Google's Chrome now prevent Flash adverts from playing automatically?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Flash adverts were the main way of spreading the Slammer worm to SQL Server",
      "Flash adverts slowed down processors and filled storage devices with data",
      "Malicious adverts used drive-by downloads exploiting zero-day flaws in Adobe Flash",
      "Ad networks refused to check Flash adverts for phishing content before release"
    ],
    "answer": "Malicious adverts used drive-by downloads exploiting zero-day flaws in Adobe Flash",
    "explanation": "Most malicious advertising took the form of **drive-by downloads** exploiting the many **zero-day security flaws in Adobe Flash**, which was widely used for adverts; as a result the browsers block Flash ads from auto-playing."
  },
  {
    "question": "What is a drive-by download?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Malware that spreads from computer to computer without any user activating it",
      "Malware downloaded together with a file that was accidentally or purposely requested",
      "Malware that makes a computer a zombie controlled by an outside bot-herder",
      "Malware that locks files and demands a ransom payment in Bitcoin to open them"
    ],
    "answer": "Malware downloaded together with a file that was accidentally or purposely requested",
    "explanation": "A **drive-by download** is malware that comes down together with a file the user requested, accidentally or on purpose; it is one of the most popular ways to infect computers."
  },
  {
    "question": "Besides the ability to spread, what else do most computer viruses generate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A ransom note that demands payment in Bitcoin",
      "A backdoor that always formats the computer's hard disc",
      "A botnet that is controlled by an outside bot-herder",
      "A payload, which may be destructive or relatively benign"
    ],
    "answer": "A payload, which may be destructive or relatively benign",
    "explanation": "Most viruses can proliferate and generate a **payload**, which may delete files or format the hard disc, or be relatively benign, such as displaying a message or picture."
  },
  {
    "question": "How does a worm differ from a virus?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A worm only displays a message and never carries any destructive payload",
      "A worm spreads only from file to file and must be opened by a user to run",
      "A worm never replicates itself and must be brought in by a Trojan horse",
      "A worm spreads from computer to computer and need not be activated by a user"
    ],
    "answer": "A worm spreads from computer to computer and need not be activated by a user",
    "explanation": "A virus spreads to other files, but a **worm** is made to spread from computer to computer, and its replication does not always require activation by a user or application."
  },
  {
    "question": "Why do ransomware attackers frequently demand payment in Bitcoin?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To conceal their transactions from the authorities",
      "To pay the managed service providers they work with",
      "Because victims' files are encrypted with Bitcoin keys",
      "Because Bitcoin is free for consumers but not vendors"
    ],
    "answer": "To conceal their transactions from the authorities",
    "explanation": "The growth of ransomware is linked to **Bitcoin**: hackers demand it so they can **conceal their transactions from authorities**."
  },
  {
    "question": "Why is a Trojan horse not considered a virus in itself?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It needs physical access to the computer before it can be installed",
      "It does not replicate, although it often brings in viruses or other harmful code",
      "It always shows its harmful behaviour openly to the user when started",
      "It replicates only from computer to computer and never from file to file"
    ],
    "answer": "It does not replicate, although it often brings in viruses or other harmful code",
    "explanation": "A **Trojan horse** appears harmless but acts unexpectedly. It is not a virus because **it does not replicate**, but it is often a means of introducing viruses, bots or rootkits."
  },
  {
    "question": "After a user's PC connects to the Internet, a program is secretly installed on it. From then on, the PC carries out commands sent by an outsider and is used with other seized PCs to send spam. What has the PC become?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A victim of a direct access attack",
      "A zombie in a botnet run by a bot-herder",
      "A carrier of a macro virus",
      "A host for a ransomware payload"
    ],
    "answer": "A zombie in a botnet run by a bot-herder",
    "explanation": "Once a **bot** is installed, the computer becomes a **zombie** controlled by the bot-herder; groups of such computers form **botnets** used for spamming, DDoS attacks and other crimes."
  },
  {
    "question": "How do malicious code attacks at the server level compare with those at the client level?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Server attacks are far more frequent; client attacks can shut down a whole site but are rare",
      "Server and client attacks happen equally often and cause the same amount of damage",
      "Server attacks affect only one user; client attacks shut down whole sites every day",
      "Server attacks can shut down a whole site but are rare; client attacks are far more frequent"
    ],
    "answer": "Server attacks can shut down a whole site but are rare; client attacks are far more frequent",
    "explanation": "Server-level malicious code can **shut down a whole website**, but such events are rare because servers have stronger anti-malware protection. **Client-level attacks happen far more frequently** and can spread fast to millions of machines."
  },
  {
    "question": "McAfee treats potentially unwanted programs (PUPs) as a separate category from viruses, Trojan horses and worms. What is the basis for this distinction?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A PUP cannot collect user data such as keystrokes or passwords",
      "A PUP reaches the computer without any download by the user",
      "A PUP can always be removed completely through normal uninstallation",
      "A PUP's download agreement contains the information needed for informed permission"
    ],
    "answer": "A PUP's download agreement contains the information needed for informed permission",
    "explanation": "PUPs are installed through a **download agreement** that technically discloses them, so marketing companies objected to calling them spyware; viruses, Trojans and worms can be presumed unwanted. PUPs can still spy on users and are often hard to uninstall."
  },
  {
    "question": "While installing a free video player, a user sees a second screen offering a toolbar. Its checkbox is already ticked and the option to decline is worded vaguely. The user clicks Next quickly. What has most likely happened?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A worm has copied itself from another computer",
      "A botnet has taken command of the computer",
      "A cloned merchant site has captured card details",
      "A PUP bundled with free software has been accepted"
    ],
    "answer": "A PUP bundled with free software has been accepted",
    "explanation": "**PUPs frequently come included with free software**: a pre-checked box and vague opt-out wording lead a rushing user to consent to extra, unwanted software that installs along with the desired program."
  },
  {
    "question": "After installing a free utility, a user finds that the browser's home page has changed and that a list of the websites she visits is being sent to an unknown remote computer. Which type of program is responsible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Worm",
      "Ransomware",
      "Botnet",
      "Browser parasite"
    ],
    "answer": "Browser parasite",
    "explanation": "A **browser parasite** (browser-setting hijacker) monitors and alters browser settings, such as changing the home page or sending information about visited websites to a remote computer."
  },
  {
    "question": "Which resource of the victim's computer does cryptojacking exploit?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its processing capacity, to mine cryptocurrencies",
      "Its stored passwords, to enter bank accounts",
      "Its webcam, to capture images of the user",
      "Its email contacts, to send spam messages"
    ],
    "answer": "Its processing capacity, to mine cryptocurrencies",
    "explanation": "**Cryptojacking** installs a browser parasite, without the user's knowledge, that uses the computer's processing capacity to mine cryptocurrencies."
  },
  {
    "question": "Which capability is characteristic of spyware?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sending large volumes of requests to shut down a website",
      "Using the processor to mine cryptocurrencies for an attacker",
      "Capturing keystrokes, emails and screenshots to obtain passwords",
      "Encrypting the user's files and demanding a ransom"
    ],
    "answer": "Capturing keystrokes, emails and screenshots to obtain passwords",
    "explanation": "**Spyware** can obtain keystrokes, copies of emails and instant conversations, and screenshots, and thereby capture passwords or other confidential data. Mining cryptocurrency describes cryptojacking."
  },
  {
    "question": "The Superfish adware preinstalled on some laptops inserted its own shopping results into web searches. Why was it also a security risk for users?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It used the laptop's processor to mine cryptocurrency for its makers",
      "Other users of a Wi-Fi network could hijack the browser and gather entered data",
      "It copied itself to other laptops by sending infected email attachments",
      "It encrypted files on the laptop and demanded payment to unlock them"
    ],
    "answer": "Other users of a Wi-Fi network could hijack the browser and gather entered data",
    "explanation": "Besides inserting its own results, **Superfish** let other users of a Wi-Fi network covertly hijack the browser and gather any data entered into it, so it exposed users to a security risk."
  },
  {
    "question": "Microsoft and reliable security companies have redefined adware programmes as malware. What is the purpose of this redefinition?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To exempt adware makers from any legal action",
      "To deter manufacturers from releasing products that contain adware",
      "To allow adware to be sold legally with a licence agreement",
      "To make pop-up advertising compulsory on free software"
    ],
    "answer": "To deter manufacturers from releasing products that contain adware",
    "explanation": "Adware was **redefined as malware** to deter manufacturers from shipping products with adware preinstalled, as happened with Superfish."
  },
  {
    "question": "Phishing messages often warn that the recipient's account will be frozen unless details are supplied at once. Why do scammers use this tactic?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To install anti-malware software on the victim's computer",
      "To prove to victims that the message comes from the real company",
      "To pressure victims into giving information immediately without checking",
      "To make victims type the web address into the browser themselves"
    ],
    "answer": "To pressure victims into giving information immediately without checking",
    "explanation": "Scammers try to convince victims that they **must provide personal information immediately** or suffer serious consequences such as frozen accounts, so the victim acts before thinking."
  },
  {
    "question": "A customer receives an email that appears to come from her bank, asking her to follow a link and update her account details. What is the recommended safe response?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reply to the email with the details so the bank can verify them",
      "Click the link and check whether the page carries the bank's logo",
      "Open any attachment first to confirm the sender is genuine",
      "Type the bank's address into the browser instead of clicking the link"
    ],
    "answer": "Type the bank's address into the browser instead of clicking the link",
    "explanation": "Users should **never click links or open attachments** unless sure of the source; instead they should type the address into the browser. A familiar logo proves nothing, because phishers spoof trusted logos."
  },
  {
    "question": "How do phishing scammers give their victims a false sense of security?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By installing anti-malware software on the victim's device",
      "By sending their messages only through encrypted channels",
      "By offering two-factor authentication on their fake sites",
      "By spoofing the trusted logos of well-known, legal businesses"
    ],
    "answer": "By spoofing the trusted logos of well-known, legal businesses",
    "explanation": "Phishers **mimic or spoof the recognisable logos** of legitimate businesses, or pose as the victim's friends or family, so the message looks trustworthy."
  },
  {
    "question": "What distinguishes cyber vandalism from digital espionage?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Vandalism aims to steal and exploit data; espionage aims to damage or disable systems",
      "Vandalism is carried out only by insiders; espionage only by outside hackers",
      "Vandalism targets only individuals; espionage targets only government bodies",
      "Vandalism aims to damage or disable systems; espionage aims to steal and exploit data"
    ],
    "answer": "Vandalism aims to damage or disable systems; espionage aims to steal and exploit data",
    "explanation": "**Digital vandalism** aims to harm, destroy or render inoperable data, computers or networks, whereas **digital espionage** has the theft and exploitation of data as its goal."
  },
  {
    "question": "Why do corporate security organisations sometimes hire groups of hackers known as tiger squads?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To take down the websites of competing firms",
      "To attack their own systems from outside and find gaps in the defences",
      "To publish the company's confidential data for public scrutiny",
      "To trace and prosecute criminals who attacked the company"
    ],
    "answer": "To attack their own systems from outside and find gaps in the defences",
    "explanation": "**Tiger squads** are paid, under contract, to attack the company's system from outside so that it can find gaps in its defences; the company agrees not to hold them accountable."
  },
  {
    "question": "An activist group opposed to a politician collects his home address and family details from old emails and social network posts and publishes them online. Which hacktivist tactic is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cryptojacking",
      "Zoombombing",
      "Doxing",
      "Skimming"
    ],
    "answer": "Doxing",
    "explanation": "**Doxing** is gathering and exposing the personal information of public figures, typically from emails, social network posts and other documents; hacktivists often use it against politicians."
  },
  {
    "question": "What motivation sets hacktivists apart from other hackers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Payment under contract from the company whose systems they attack",
      "Profit from selling stolen card numbers to criminal networks",
      "A political aim and the belief that information should be available to everyone",
      "The prestige of finding a flaw, without any other reward"
    ],
    "answer": "A political aim and the belief that information should be available to everyone",
    "explanation": "**Hacktivism** gives hacking a political spin; hacktivists share private information because they believe knowledge should be available to everyone. Contract hackers are tiger squads."
  },
  {
    "question": "During an online college lecture, intruders exploit flaws in the videoconferencing software to join the meeting and broadcast offensive images to the students. What type of threat is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Identity fraud",
      "Phishing",
      "Digital espionage",
      "Cybervandalism"
    ],
    "answer": "Cybervandalism",
    "explanation": "This is **Zoombombing**, a type of cybervandalism: the intruders disrupt the meeting rather than steal data, which would be espionage."
  },
  {
    "question": "Some hackers break into systems and publicly disclose the security flaws they find, without damaging the site or seeking money. Why do their actions still raise concern?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Disclosing the holes makes it simpler for other thieves to access the system",
      "Disclosing a flaw automatically shuts down the affected website",
      "They are paid by competitors to damage the company's reputation",
      "They always sell the disclosed flaws to criminal organisations"
    ],
    "answer": "Disclosing the holes makes it simpler for other thieves to access the system",
    "explanation": "These hackers seek only **prestige**, but exposing security holes publicly can make it simpler for other thieves to access the system."
  },
  {
    "question": "Why does a card-not-present purchase, such as an online order, carry a higher fraud threat for the merchant than an in-store purchase?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Online payments cannot be reversed through a chargeback",
      "The merchant cannot use physical checks such as a signature or photo ID",
      "Cardholders bear full liability for online fraud by law",
      "Online card numbers are not checked by the card-issuing bank"
    ],
    "answer": "The merchant cannot use physical checks such as a signature or photo ID",
    "explanation": "In a **card-not-present** situation the merchant loses the protection of physical verification such as a signature check or photo ID, so it is nearly impossible to know who is on the other end of the transaction."
  },
  {
    "question": "An online shop ships a laptop to an address given with a stolen card. The real cardholder disputes the charge, and the issuing bank sends a chargeback. The shop has no delivery signature or other physical evidence. What is the likely outcome?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The issuing bank absorbs the loss and cancels the chargeback",
      "The shop bears the full cost of the fraudulent transaction",
      "The cardholder pays for the laptop because the card was used",
      "The acquiring bank refunds the shop once the dispute is filed"
    ],
    "answer": "The shop bears the full cost of the fraudulent transaction",
    "explanation": "Without **physical evidence** such as a delivery signature, a chargeback is nearly impossible to reverse, so the merchant pays the full cost of the fraudulent transaction."
  },
  {
    "question": "A bank posts a new credit card to a customer, but a thief takes the envelope from the post before it reaches her and starts using the card. Which type of application fraud is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Account takeover",
      "Not-received item (NRI)",
      "Financial fraud",
      "Assumed identity"
    ],
    "answer": "Not-received item (NRI)",
    "explanation": "A card stolen from the postal service before it reaches its owner is a **not-received item (NRI)**, also called a postal intercept."
  },
  {
    "question": "In an account takeover, the fraudster already has the customer's personal information and card number. How does the fraudster then obtain a working card?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By having mail redirected and reporting the card lost to get a replacement",
      "By copying the magnetic stripe with a pocket skimming device",
      "By building a new card from scratch with sophisticated machines",
      "By generating new card numbers with the Luhn method"
    ],
    "answer": "By having mail redirected and reporting the card lost to get a replacement",
    "explanation": "Posing as the cardholder, the fraudster asks the card company to **forward mail to a different address**, reports the card as lost and requests a replacement, which goes to the new address."
  },
  {
    "question": "At a restaurant, a cashier swipes each customer's card through a small battery-operated reader hidden in his pocket while the customer waits for the terminal to approve the payment. Which fraud technique is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Skimming",
      "Erasing the magnetic strip",
      "Re-embossing",
      "White plastic"
    ],
    "answer": "Skimming",
    "explanation": "**Skimming** is electronically copying a card's magnetic stripe data, often by staff using a pocket skimming device while the customer waits; it happens secretly and the cardholder may notice only when the statement arrives."
  },
  {
    "question": "A fraudster can alter card details by re-embossing or by re-encoding. How do these two methods differ?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Re-embossing adds a fake hologram; re-encoding prints the card on white plastic",
      "Re-embossing erases the stripe with a magnet; re-encoding copies another card's stripe data",
      "Re-embossing uses heat and pressure on the raised details; re-encoding uses software to change stripe data",
      "Re-embossing uses software to change stripe data; re-encoding uses heat and pressure on the raised details"
    ],
    "answer": "Re-embossing uses heat and pressure on the raised details; re-encoding uses software to change stripe data",
    "explanation": "**Re-embossing** applies heat and pressure to the information originally embossed on the card, while **re-encoding** uses computer software to change how the magnetic stripe data is encoded."
  },
  {
    "question": "A white plastic card carries genuine magnetic stripe data but looks like a hotel room key. Why do fraudsters use it mainly at places such as petrol pumps and ATMs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Those machines read only holograms and ignore the stripe",
      "Those machines run card-not-present transactions only",
      "Those machines accept cards without any magnetic stripe data",
      "Those POS machines do not require card validation or verification"
    ],
    "answer": "Those POS machines do not require card validation or verification",
    "explanation": "The stripe data on **white plastic** is real, but the card would fail a visual check, so it is used at POS machines that do not require card validation or verification."
  },
  {
    "question": "A website sells branded goods at steep discounts. When a customer orders and enters her card number, the operator buys the item from a legitimate store using a different stolen card and has it shipped to her, then uses her card number for further purchases. Which fraud is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Merchant collusion",
      "Triangulation",
      "False merchant site",
      "Site cloning"
    ],
    "answer": "Triangulation",
    "explanation": "In **triangulation** a fake site offers discounted goods, collects customers' card details, buys the goods from a legitimate site with stolen card information, and later uses the customers' cards; the confusion lets it run long enough to amass goods."
  },
  {
    "question": "A website promises free access to its content but requires a valid credit card number to verify the visitor's age, and it never charges the card. What is the real purpose of such a false merchant site?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To check the visitor's credit history before access",
      "To meet the card association's age verification rule",
      "To collect as many credit card numbers as possible",
      "To test whether the card has been reported stolen"
    ],
    "answer": "To collect as many credit card numbers as possible",
    "explanation": "**False merchant sites** exist to collect card numbers, which their criminal network sells to minor fraudsters or uses to generate cash; the age check is only a pretext."
  },
  {
    "question": "Under card association policies, what may happen to a merchant whose chargeback rate over a three-month period exceeds the predetermined rate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its customers' card liability is raised",
      "It is exempted from merchant bank fees",
      "Its chargebacks are passed to the issuing bank",
      "It may be charged a fee for each chargeback"
    ],
    "answer": "It may be charged a fee for each chargeback",
    "explanation": "Visa and MasterCard penalise merchants with too many chargebacks: above the **predetermined rate** a fee may be charged per chargeback, and in exceptional cases the agreement to accept cards can be terminated."
  },
  {
    "question": "Analysis shows an average delay of about 72 days between a fraudulent transaction and the chargeback notification. Why does this make fraud prevention difficult?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fraudsters can cause serious harm before the affected parties become aware",
      "Cardholders become fully liable once the delay has passed",
      "Chargebacks older than the delay period can no longer be issued",
      "Merchants receive their chargeback fees back after the delay"
    ],
    "answer": "Fraudsters can cause serious harm before the affected parties become aware",
    "explanation": "The long **gap between transaction and chargeback** means that, without fraud protection measures, fraudsters can quickly harm a company before stakeholders even know there is a problem."
  },
  {
    "question": "A customer receives an email that appears to come from her bank's support address, but the sender address was forged by an attacker to hide his real identity. What is this attack called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Spoofing",
      "Link farming",
      "Email wiretapping",
      "Sniffing"
    ],
    "answer": "Spoofing",
    "explanation": "**Spoofing** is concealing one's genuine identity by using another person's email or IP address, for example a forged sender address. Sniffing and wiretapping capture traffic rather than fake an identity."
  },
  {
    "question": "What does an attacker do in IP spoofing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Redirects a web link to a different TCP/IP address than intended",
      "Floods a server with TCP/IP packets from many hijacked hosts",
      "Records TCP/IP packets as they travel through the network",
      "Creates TCP/IP packets carrying another person's source IP address"
    ],
    "answer": "Creates TCP/IP packets carrying another person's source IP address",
    "explanation": "**IP spoofing** creates TCP/IP packets with someone else's source IP address so they appear to come from a reliable host. Recording packets is sniffing, and redirecting links is pharming."
  },
  {
    "question": "Hackers alter a shop's links so that customers land on a near-perfect copy of the shop's website, which then takes and processes their orders. Which technique is being used to spoof the site?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rate limiting",
      "Blackhole routing",
      "Pharming",
      "Sniffing"
    ],
    "answer": "Pharming",
    "explanation": "**Pharming** automatically directs a web link to a different location from the one intended, so a fake site appears to be the intended destination."
  },
  {
    "question": "Spoofing does not physically harm files or network servers. Which two e-commerce security dimensions does it still compromise?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Confidentiality and privacy",
      "Confidentiality and availability",
      "Availability and nonrepudiation",
      "Integrity and authenticity"
    ],
    "answer": "Integrity and authenticity",
    "explanation": "Spoofing compromises a site's **integrity** (orders can be taken or altered) and its **authenticity**, because the real source of a message cannot be identified."
  },
  {
    "question": "A user searches for local weather, clicks a result that promises a forecast, and finds a page that shows only advertisements for other websites. What kind of site is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A sniffer that monitors traffic",
      "A botnet command-and-control server",
      "A pharming site that steals orders",
      "A spam website or link farm"
    ],
    "answer": "A spam website or link farm",
    "explanation": "**Spam (junk) websites**, also called link farms, claim to offer a good or service but are only a collection of adverts for other websites; they often appear in search engine results."
  },
  {
    "question": "Why is a sniffer described as both a useful tool and a security threat?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It filters spam websites, but it also redirects some valid links to fake sites",
      "It encrypts network traffic, but its keys can be stolen by insiders on the network",
      "It helps locate network problems, but hackers can use it to steal passwords and files",
      "It blocks spoofed packets, but it also blocks some legitimate customer traffic"
    ],
    "answer": "It helps locate network problems, but hackers can use it to steal passwords and files",
    "explanation": "A **sniffer** is an eavesdropping programme that tracks data moving through a network. Used properly it locates network problems; used illegally it can steal passwords, emails and business files and is hard to find."
  },
  {
    "question": "Two trading partners believe they are messaging each other directly, but an attacker sits between them, controls the conversation and changes the price in one message. How does this attack differ from ordinary sniffing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is a spoofing attack that forges the IP address, while sniffing forges the sender email address",
      "It is a passive man-in-the-middle attack that only reads content, while sniffing can alter messages",
      "It is an active man-in-the-middle attack that can alter content, while sniffing is passive monitoring",
      "It is a pharming attack that redirects links, while sniffing redirects messages to a black hole"
    ],
    "answer": "It is an active man-in-the-middle attack that can alter content, while sniffing is passive monitoring",
    "explanation": "In a **man-in-the-middle (MitM)** attack the attacker actively intercepts and controls communication between two parties and can alter its content; sniffing normally entails passive monitoring."
  },
  {
    "question": "Which statement about insider attacks on businesses is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Insider theft is a smaller financial threat than robberies by outsiders",
      "Insider theft poses a greater financial threat than robberies by outsiders",
      "Insider attacks cause service interruptions but never data theft",
      "Insider attacks affect banks but rarely affect e-commerce websites"
    ],
    "answer": "Insider theft poses a greater financial threat than robberies by outsiders",
    "explanation": "Although threats are often assumed to come from outside, **insider theft** poses a greater financial threat than robberies, and e-commerce sites experience the same; insiders have caused service interruptions and data theft."
  },
  {
    "question": "A loyal clerk at an online store carelessly shares a customer report on a public forum, and criminals later use it to defraud customers. What does this case show about insider threats?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Insider threats are controlled once outside attackers are blocked",
      "Only insiders who intend to cause harm count as an insider threat",
      "Careless data leaks are a form of DoS attack on the business",
      "Businesses must guard against careless insiders as well as malicious ones"
    ],
    "answer": "Businesses must guard against careless insiders as well as malicious ones",
    "explanation": "An insider may not intend any wrong but can **unintentionally reveal information** others use; businesses must be concerned about both malicious insiders and breaches caused by user carelessness."
  },
  {
    "question": "An online florist's site is flooded with requests just before a holiday, and the owner then receives a message offering to stop the flood in return for a large payment. What motive behind DoS attacks does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Stealing customer passwords through sniffing",
      "Coercing the site owner into paying money",
      "Altering customer orders to spoil inventory",
      "Testing the site's network for weak points"
    ],
    "answer": "Coercing the site owner into paying money",
    "explanation": "DoS attacks frequently involve attempts to **coerce site owners into paying hackers** in exchange for ending the attack."
  },
  {
    "question": "In the 2016 Mirai botnet attack on Dyn, how were Internet of Things devices such as security cameras turned into attack sources?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hackers installed sniffers on the devices' mail servers",
      "Hackers guessed their factory-default administrator passwords",
      "Hackers cracked the devices' 56-bit DES encryption keys",
      "Hackers sent them fake links through a pharming site"
    ],
    "answer": "Hackers guessed their factory-default administrator passwords",
    "explanation": "The hackers **guessed the administrator passwords** of popular devices, which are frequently factory defaults such as admin or 12345, and used the devices to attack Dyn's servers."
  },
  {
    "question": "Why does an application layer (layer 7) DDoS attack overload a server even though each request is cheap for the attacker to send?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The attacker saturates the network bandwidth through amplification by a DNS server",
      "The attacker exploits weaknesses in layer 3 and layer 4 of the protocol stack",
      "The server must keep half-open TCP handshakes waiting for a final acknowledgement",
      "The server must build pages, process queries and load database results for every request"
    ],
    "answer": "The server must build pages, process queries and load database results for every request",
    "explanation": "In **application layer attacks** creating a request puts little strain on the client, but fulfilling it places a heavy burden on the server, which must create pages, process queries and load database results. The other options describe SYN floods, volumetric and protocol attacks."
  },
  {
    "question": "A security report says an attack used a botnet with UDP Flood and NTP Amplification to consume the victim's network bandwidth. To which category of DDoS attack does it belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Application layer attack",
      "Protocol attack",
      "Volumetric attack",
      "Man-in-the-middle attack"
    ],
    "answer": "Volumetric attack",
    "explanation": "**Volumetric attacks** consume and saturate network bandwidth through amplification or a botnet; NTP Amplification, DNS Amplification and UDP Flood are examples. Protocol attacks such as SYN Flood exhaust server, firewall and load balancer resources instead."
  },
  {
    "question": "How does a SYN Flood attack exhaust a victim server?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It sends SYN messages from a fake IP address, so the server keeps responding without getting a final acknowledgement",
      "It sends many HTTP GET and POST requests at once, so the server must build a page for every request",
      "It asks a DNS server for large replies from a spoofed address, so the replies flood the victim's bandwidth",
      "It sends traffic to a black hole on the network, so both malicious and normal traffic is lost"
    ],
    "answer": "It sends SYN messages from a fake IP address, so the server keeps responding without getting a final acknowledgement",
    "explanation": "A **SYN Flood** takes advantage of the TCP handshake: SYN messages are sent with a fake IP address, and the victim server keeps responding despite never getting the concluding acknowledgement, like a doorbell rung by a child who runs away."
  },
  {
    "question": "An attacker sends small queries to a DNS server using the victim's IP address as the source, so the DNS server sends large replies to the victim. Which attack is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ping of Death",
      "DNS amplification",
      "SYN Flood attack",
      "HTTP flood attack"
    ],
    "answer": "DNS amplification",
    "explanation": "**DNS amplification** contacts a DNS server from a spoofed IP address and arranges the request so the DNS server replies to the intended victim with a substantial amount of data: a small input produces a huge outcome."
  },
  {
    "question": "A site applies rate limiting to its network interface. Against which threat is this measure weakest on its own?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Repeated requests from one client",
      "Brute-force login attempts",
      "Compound DDoS attacks",
      "Web scrapers"
    ],
    "answer": "Compound DDoS attacks",
    "explanation": "**Rate limiting** controls the rate of traffic sent or received by a network interface; it slows web scrapers and brute-force login attempts, but alone it is not likely to stop **compound DDoS attacks**."
  },
  {
    "question": "During an attack, a company configures its network so that only the IP addresses of its known payment partners can reach the order server, and all other traffic is refused. Which mitigation strategy is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rate limiting",
      "Blacklisting",
      "Blackhole routing",
      "Whitelisting"
    ],
    "answer": "Whitelisting",
    "explanation": "**Whitelisting** grants access to network resources only to the IP addresses, URLs or domain names on the list. Blacklisting does the opposite: it blocks the listed sources and allows all others."
  },
  {
    "question": "Why can a capable firewall usually stop a DoS attack but not a DDoS attack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A DoS comes from a single site whose connection can be cut, while a DDoS comes from many distant sites",
      "A DoS uses a botnet controlled by a C&C server, while a DDoS uses one script on a single machine",
      "A DoS sends encrypted traffic the firewall can read, while a DDoS sends traffic it cannot decrypt",
      "A DoS only targets layer 7 of the server, while a DDoS only targets the network bandwidth"
    ],
    "answer": "A DoS comes from a single site whose connection can be cut, while a DDoS comes from many distant sites",
    "explanation": "A **DoS** originates from a single site, so its source is easy to identify and disconnect, which a capable firewall can do; a **DDoS** hides its source by coming from numerous distant sites."
  },
  {
    "question": "How is a DDoS attack typically executed, compared with a DoS attack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A sniffer on the victim's network records traffic and replays it to the server",
      "An insider with server access shuts down the web servers from inside the firm",
      "Malware-infected bots form a botnet controlled by a command-and-control server",
      "A single script or tool runs the attack from one machine controlled by the hacker"
    ],
    "answer": "Malware-infected bots form a botnet controlled by a command-and-control server",
    "explanation": "A **DDoS** coordinates multiple malware-infected hosts (bots) into a **botnet** controlled by a command-and-control (C&C) server; a DoS usually uses a script or tool from a single machine."
  },
  {
    "question": "What is encryption?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Recording data as it moves through a network to locate problems",
      "Converting cypher text back into plain text by trying every possible key",
      "Hiding a sender's identity by using another person's IP address",
      "Converting plain text into cypher text that only the sender and recipient can read"
    ],
    "answer": "Converting plain text into cypher text that only the sender and recipient can read",
    "explanation": "**Encryption** converts ordinary text or data into cypher text that can only be read by the sender and the recipient; it protects both stored and transmitted information."
  },
  {
    "question": "A customer places an online order and later claims she never sent it. Which security dimension provided by encryption addresses this problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Message integrity",
      "Confidentiality",
      "Nonrepudiation",
      "Authentication"
    ],
    "answer": "Nonrepudiation",
    "explanation": "**Nonrepudiation** prevents the user from denying that he or she sent the message. Confidentiality concerns others reading it, and integrity concerns its alteration."
  },
  {
    "question": "Using the substitution cypher \"letter plus two\", in which every letter is replaced by the letter two places forward, what is the cypher text for the word CAT?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TAC",
      "DBU",
      "ECV",
      "CTA"
    ],
    "answer": "ECV",
    "explanation": "In a **substitution cypher** each letter is replaced by another; with \"letter plus two\" C becomes E, A becomes C and T becomes V, just as Hello becomes JGNNQ. TAC would be a transposition (reversal)."
  },
  {
    "question": "Leonardo Da Vinci wrote his shop notes backwards so they could only be read with a mirror. Which kind of cypher does this represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Public key cypher",
      "Transposition cypher",
      "Substitution cypher",
      "Triple DES cypher"
    ],
    "answer": "Transposition cypher",
    "explanation": "In a **transposition cypher** the letter order of each word is altered in a methodical manner, as in writing Hello as OLLEH. A substitution cypher replaces letters instead of reordering them."
  },
  {
    "question": "What defines symmetric key cryptography?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The message is encrypted three times with independent keys",
      "Sender and recipient use the same key to encrypt and decrypt",
      "Sender and recipient use different keys to encrypt and decrypt",
      "The letters of each word are reordered in a fixed pattern"
    ],
    "answer": "Sender and recipient use the same key to encrypt and decrypt",
    "explanation": "In **symmetric (secret) key cryptography** the communication is encrypted and decrypted using the **same key** by both the sender and the recipient."
  },
  {
    "question": "Two firms using symmetric key cryptography send their shared secret key to each other over the Internet. What is the main risk of this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The key may be too long for the recipient's computer to process",
      "The key may change in transit and produce a second public key",
      "The key may be taken in transit and used to decode their messages",
      "The key may let the sender deny that the message was sent"
    ],
    "answer": "The key may be taken in transit and used to decode their messages",
    "explanation": "Symmetric key cryptography needs a **shared key**, which must be sent across a supposedly unsafe medium where it could be taken and used to decode messages; if the key is stolen, the whole encryption process fails."
  },
  {
    "question": "A shopper uses symmetric key cryptography to deal securely with her bank, a department store and a government office, none of which should read each other's messages. What does she need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A separate secret key for each of the three parties",
      "One secret key shared by all three of the parties",
      "No key at all, only a transposition of the letters",
      "One public key and one private key for all parties"
    ],
    "answer": "A separate secret key for each of the three parties",
    "explanation": "In commercial use **you need a secret key for each party** you transact with, such as one for the bank, one for the department shop and one for the government, which makes symmetric keys impractical at Internet scale."
  },
  {
    "question": "Why can a message encrypted with an eight-bit key be cracked in seconds on a desktop PC?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only 256 possible keys exist, so all of them can be tried by brute force",
      "Eight-bit keys can only encrypt capital letters in ASCII code",
      "Eight-bit keys reorder letters but never substitute them",
      "The eight-bit key is always sent with the message in plain text"
    ],
    "answer": "Only 256 possible keys exist, so all of them can be tried by brute force",
    "explanation": "The strength of modern encryption depends on **key size**. An eight-bit key has only 256 possible combinations, so a hacker can **brute-force** all of them quickly; current techniques therefore use keys of 56, 128 or 512 bits."
  },
  {
    "question": "Which is today the most popular symmetric key algorithm, supporting key sizes of 128, 192 and 256 bits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data Encryption Standard (DES)",
      "Public key cryptography of Diffie and Hellman",
      "Triple DES Encryption Algorithm (TDEA)",
      "Advanced Encryption Standard (AES)"
    ],
    "answer": "Advanced Encryption Standard (AES)",
    "explanation": "**AES** supports 128, 192 and 256-bit keys and is the most popular symmetric key algorithm today. DES uses a 56-bit key, and Triple DES encrypts data three times with independent keys."
  },
  {
    "question": "Which weakness of symmetric key cryptography does public key cryptography resolve?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The inability to convert plain text into binary strings",
      "The lack of a fixed-length digest for each message",
      "The need to exchange a shared secret key between the parties",
      "The slow processing speed when encrypting large documents"
    ],
    "answer": "The need to exchange a shared secret key between the parties",
    "explanation": "Public key (asymmetric) cryptography resolves the **issue of exchanging keys**, because the public key can be published while the private key never leaves its owner. It is actually slower than symmetric encryption, not faster."
  },
  {
    "question": "Ravi sends Meera a confidential message by encrypting it with Meera's public key. Which key must Meera use to decrypt it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ravi's private key",
      "Ravi's public key",
      "Meera's private key",
      "Meera's public key"
    ],
    "answer": "Meera's private key",
    "explanation": "The public and private keys are **mathematically connected**, and the key used to encrypt cannot decrypt the same message. A message encrypted with Meera's public key is therefore opened with **Meera's private key**, which only she holds."
  },
  {
    "question": "Why is it practically impossible to work out a private key from its matching public key?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The private key is replaced after every message is sent",
      "The public key is shared only with the certification authority",
      "The keys come from one-way functions and are very long",
      "The two keys are generated with no relationship to each other"
    ],
    "answer": "The keys come from one-way functions and are very long",
    "explanation": "The keys are produced by **one-way irreversible functions**, and at 128, 256 or 512 bits they are long enough that deducing one from the other needs a tremendous amount of processing power. The keys are in fact mathematically related, so the last option is wrong."
  },
  {
    "question": "A message is encrypted only with the recipient's public key and sent. Which assurance does this basic use of public key cryptography give?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The message was not modified while in transit",
      "The message was not read by a third party",
      "The message really came from the named sender",
      "The sender cannot later deny sending the message"
    ],
    "answer": "The message was not read by a third party",
    "explanation": "Basic public key encryption gives **message secrecy**. It does not authenticate the sender, does not prevent repudiation and does not guarantee that the message was unchanged in transit."
  },
  {
    "question": "A broker's order reading \"Buy Cisco @ $16\" could be changed to \"Sell Cisco @ $16\" while in transit. Which step lets the recipient detect such a change?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Decrypting the message with the sender's public key",
      "Placing the symmetric key inside a digital envelope",
      "Recomputing the hash digest and comparing it with the one sent",
      "Checking the expiration date on the sender's certificate"
    ],
    "answer": "Recomputing the hash digest and comparing it with the one sent",
    "explanation": "A **hash function** creates a message digest to validate **integrity**. The recipient applies the same hash function to the received message, and if the result matches, the message has not changed. Using the sender's public key checks who sent it, not whether it was altered."
  },
  {
    "question": "In which order does the recipient of signed cypher text process it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rerun the hash function, then sender's public key, then own private key",
      "Sender's public key, then own private key, then rerun the hash function",
      "Own private key, then sender's public key, then rerun the hash function",
      "Sender's private key, then own public key, then rerun the hash function"
    ],
    "answer": "Sender's public key, then own private key, then rerun the hash function",
    "explanation": "The recipient **first** uses the **sender's public key** to authenticate the message, then uses **his or her private key** to get the hash value and original message, and finally reruns the hash function to compare results."
  },
  {
    "question": "In what way is a digital signature on a hashed document more distinctive than a handwritten signature?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is specific to the content and differs for each document",
      "It stays identical on every document a person signs",
      "It no longer needs the private key once a hash exists",
      "It can be produced by anyone who holds the public key"
    ],
    "answer": "It is specific to the content and differs for each document",
    "explanation": "Combined with a hash algorithm, a digital signature is exclusive to one person **and specific to the content**, so it **varies for each document**. A handwritten signature looks the same on every document."
  },
  {
    "question": "A firm must send a very large report securely over the Internet, and encrypting the whole report with public key cryptography would be too slow. Which approach suits this situation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sender's private key for the report; no separate key sent at all",
      "Symmetric key for the report; recipient's public key for that symmetric key",
      "Symmetric key for the report; that key sent unencrypted alongside it",
      "Recipient's public key for the report; symmetric key for the signature"
    ],
    "answer": "Symmetric key for the report; recipient's public key for that symmetric key",
    "explanation": "This is a **digital envelope**: fast symmetric encryption handles the large document, and the symmetric key is itself encrypted with the **recipient's public key**, giving a key within a key. Sending the symmetric key unencrypted would expose it on insecure lines."
  },
  {
    "question": "Which item is NOT included in a digital certificate issued by a certification authority (CA)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The subject's private key",
      "The CA's digital signature",
      "The subject's public key",
      "The certificate's expiration date"
    ],
    "answer": "The subject's private key",
    "explanation": "A digital certificate holds the subject's name and **public key**, a serial number, issuance and expiration dates and the CA's digital signature. The **private key** is kept secret by its owner and is never published in a certificate."
  },
  {
    "question": "Digital signatures and digital envelopes already protect messages. Why are digital certificates still needed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Symmetric keys cannot be carried in a digital envelope",
      "Hash functions cannot reveal changes made in transit",
      "Public keys cannot be used to verify a signed message",
      "Anyone can create a key pair and pose as someone else"
    ],
    "answer": "Anyone can create a key pair and pose as someone else",
    "explanation": "Since anyone can invent a public and private key pair while pretending to be someone else, a trusted third party is needed to confirm **digital identity**. Digital certificates and PKI address this."
  },
  {
    "question": "What does the term public key infrastructure (PKI) refer to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The encryption methods agreed during an SSL handshake",
      "The CAs and digital certificate processes recognised by all parties",
      "The symmetric keys carried inside digital envelopes",
      "The one-way mathematical functions used to generate key pairs"
    ],
    "answer": "The CAs and digital certificate processes recognised by all parties",
    "explanation": "**PKI** is the set of **certification authorities and digital certificate processes** that all parties recognise, supported by a hierarchy in which larger CAs certify smaller ones."
  },
  {
    "question": "Before entering card details, a shopper notices that the site's URL begins with https and the browser shows a closed lock. What does this indicate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The site holds a digital certificate from a reputable CA",
      "The site uses a stateful firewall to filter its packets",
      "The site stores all of its client data in encrypted form",
      "The site's employees cannot access any customer data"
    ],
    "answer": "The site holds a digital certificate from a reputable CA",
    "explanation": "An **https** URL and a **closed lock** show that the website has a **digital certificate from a reputable CA**, so it is presumably not a fake site. It says nothing about how the site stores data; most e-commerce sites do not keep client data encrypted."
  },
  {
    "question": "Which sequence correctly describes how a digital certificate is created?",
    "codeBlock": "",
    "language": "",
    "options": [
      "CA makes a key pair and sends the private key; user validates; CA issues and signs the certificate",
      "CA issues the certificate; user then makes a key pair; CA validates the public key afterwards",
      "User sends the private key to the CA; CA validates; CA encrypts the certificate with the user's key",
      "User makes a key pair and sends the public key; CA validates; CA issues and signs the certificate"
    ],
    "answer": "User makes a key pair and sends the public key; CA validates; CA issues and signs the certificate",
    "explanation": "The **user generates the key pair** and sends a certification request with the **public key**. The CA validates the data, issues a certificate containing that public key, and signs a digest of the certificate with **its own private key**."
  },
  {
    "question": "A developer offers a mobile app for direct download. Users want to confirm who wrote the app and that its code has not been altered. Which technique serves this purpose?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Change Cipher Spec",
      "Digital envelope",
      "Code signing",
      "Network address translation"
    ],
    "answer": "Code signing",
    "explanation": "In **code signing**, the developer encrypts a digital signature with a private key; users decrypt it with the matching public key, which verifies the **developer's identity** and the **integrity of the code**."
  },
  {
    "question": "An employee with authorised access to a company's customer database copies the records and sells them. Why does the company's PKI not prevent this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "PKI works only with symmetric keys, not with public keys",
      "PKI certificates expire before stored data can be protected",
      "PKI requires all employees to share a single private key",
      "PKI mainly protects messages in transit, not insider access"
    ],
    "answer": "PKI mainly protects messages in transit, not insider access",
    "explanation": "PKI is primarily used to safeguard **Internet messages in transit** and is **ineffective against insiders** who have authorised access to networks and consumer data."
  },
  {
    "question": "How do several digital signature regulations differ from credit card policies for mail-order and telephone orders?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The key holder is liable for all use of the private key, even by others",
      "The merchant is liable whenever a customer's private key is stolen",
      "The CA is liable for every misuse of a certificate it has issued",
      "The key holder may contest any charge made using the private key"
    ],
    "answer": "The key holder is liable for all use of the private key, even by others",
    "explanation": "Under several digital signature regulations you are **liable for anything your private key does**, even if someone else used it. Credit card policies for mail-order or telephone orders instead let you **contest the charge**."
  },
  {
    "question": "Where does the Secure Sockets Layer (SSL) place security within the TCP/IP protocol stack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inside each web page",
      "Below the IP layer",
      "Just above TCP",
      "At the IP level"
    ],
    "answer": "Just above TCP",
    "explanation": "SSL and its companion standard TLS are the best examples of adding security **just above TCP**. Security at the IP level is a different approach that can be transparent to programmes and end users."
  },
  {
    "question": "How is the Internet standard Transport Layer Security (TLS) related to SSL?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is an IP-level protocol that replaces SSLv3",
      "It can be seen as SSLv3.1, backwards compatible with SSLv3",
      "It is the Handshake Protocol layer inside SSLv3",
      "It is an older version of SSL, incompatible with SSLv3"
    ],
    "answer": "It can be seen as SSLv3.1, backwards compatible with SSLv3",
    "explanation": "**TLS** can be regarded as **SSLv3.1**: it is quite similar to SSLv3 and **backwards compatible** with it."
  },
  {
    "question": "SSL is made up of two layers of protocols. What is the role of the SSL Record Protocol in this arrangement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It uses TCP directly and gives basic security functions to higher protocols",
      "It sends warning and fatal alerts about SSL problems to the peer",
      "It negotiates keys and algorithms before any application data is sent",
      "It copies the pending state into the current state of the connection"
    ],
    "answer": "It uses TCP directly and gives basic security functions to higher protocols",
    "explanation": "The **SSL Record Protocol** is the lower layer that **directly uses TCP** and provides the fundamental security functions to higher layer protocols. Negotiation, alerts and state changes belong to the Handshake, Alert and Change Cipher Spec protocols."
  },
  {
    "question": "Which pairing correctly matches the two services of the SSL Record Protocol with the means used to provide them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Confidentiality by a MAC; integrity by conventional encryption",
      "Confidentiality by digital envelopes; integrity by certificates",
      "Confidentiality by compression; integrity by fragmentation",
      "Confidentiality by conventional encryption; integrity by a MAC"
    ],
    "answer": "Confidentiality by conventional encryption; integrity by a MAC",
    "explanation": "The Record Protocol gives **confidentiality** through **conventional encryption** and **message integrity** through a **Message Authentication Code (MAC)**."
  },
  {
    "question": "In which order does the SSL Record Protocol process an application message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Prepend header, fragment, add MAC, compress, encrypt",
      "Fragment, compress, add MAC, encrypt, prepend header",
      "Fragment, encrypt, compress, add MAC, prepend header",
      "Compress, fragment, encrypt, add MAC, prepend header"
    ],
    "answer": "Fragment, compress, add MAC, encrypt, prepend header",
    "explanation": "The message is first **broken into fragments**, optionally **compressed**, a **MAC** is computed and added, the compressed message and MAC are **encrypted**, and finally a **header** is prepended."
  },
  {
    "question": "What does the Change Cipher Spec Protocol do in an SSL connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Negotiates the MAC algorithm and cryptographic keys",
      "Breaks application messages into smaller fragments",
      "Reports SSL errors and warnings to the peer entity",
      "Updates the cypher suite by copying the pending state"
    ],
    "answer": "Updates the cypher suite by copying the pending state",
    "explanation": "The **Change Cipher Spec Protocol** is a single one-byte message that **copies the pending state into the current state**, updating the cypher suite used on the connection. Negotiation is done by the Handshake Protocol."
  },
  {
    "question": "In the client hello message of the SSL handshake, what does the CipherSuite field contain?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A 32-bit timestamp together with a 28-byte nonce",
      "Algorithms the client supports, in order of preference",
      "The highest SSL version that the client is able to understand",
      "A variable-length identifier for the client's session"
    ],
    "answer": "Algorithms the client supports, in order of preference",
    "explanation": "**CipherSuite** lists the **cryptoalgorithms supported by the client** in decreasing order of preference, defining key exchange and CipherSpec. The other options describe the Version, Random and Session ID fields."
  },
  {
    "question": "During the SSL handshake the server asks the client for a certificate, but the client has none. What does the client do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ends the connection with a fatal alert",
      "Sends a no certificate alert instead",
      "Restarts the handshake with a new hello",
      "Skips the client key exchange message"
    ],
    "answer": "Sends a no certificate alert instead",
    "explanation": "If a certificate is requested and none is available, the client sends a **no certificate alert** and then continues with the **client key exchange** message."
  },
  {
    "question": "A firewall creates a barrier between which two kinds of network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two untrusted networks that both lie on the public Internet",
      "Two trusted internal networks inside the same organisation",
      "A trusted internal network and an untrusted outside network",
      "A client browser network and a certification authority network"
    ],
    "answer": "A trusted internal network and an untrusted outside network",
    "explanation": "A **firewall** separates an **internal network believed to be reliable and secure** from another network, such as the Internet, that is **not believed to be reliable**, using an applied rule set."
  },
  {
    "question": "A stateful firewall receives a packet, and its status table shows the packet belongs to an existing connection. How is the packet handled?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is dropped without acknowledgment to the sender",
      "It is checked against the rule for new connections",
      "It is held until the user answers a prompt",
      "It passes without additional processing"
    ],
    "answer": "It passes without additional processing",
    "explanation": "A **stateful firewall** uses its **status table** to speed up processing: a packet matching an existing connection passes **without additional processing**. Only packets that match no existing connection are assessed against the rule for new connections."
  },
  {
    "question": "Compared with a stateful firewall, what is a drawback of a stateless firewall?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot filter stateless protocols that lack sessions",
      "It cannot make complex decisions about host-to-host traffic",
      "It needs more memory because it looks up every session",
      "It runs more slowly because its filters are more complex"
    ],
    "answer": "It cannot make complex decisions about host-to-host traffic",
    "explanation": "**Stateless firewalls** use less memory and run faster with basic filters, and can filter stateless protocols, but they **cannot make more difficult decisions** based on host-to-host communication."
  },
  {
    "question": "Application-layer firewalls check all packets for improper content. What trade-off does this inspection bring?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Packets are encrypted, but private host addresses are exposed",
      "Worms and trojans can be stopped, but forwarding may be slower",
      "Forwarding becomes faster, but worms can pass through unchecked",
      "Sessions are tracked, but stateless protocols are all blocked"
    ],
    "answer": "Worms and trojans can be stopped, but forwarding may be slower",
    "explanation": "By checking every packet for improper content, application-layer firewalls can **limit or stop worms and trojans**, but the **extra inspection** can delay forwarding packets to their destination."
  },
  {
    "question": "How do application firewalls that work as socket filters apply their allow/block rules?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Per session, by tracking connections in a status table",
      "Per process, by intercepting socket calls",
      "Per address, by replacing private IPs with public ones",
      "Per port, by filtering connections at the IP level"
    ],
    "answer": "Per process, by intercepting socket calls",
    "explanation": "Application firewalls that **intercept socket calls** are called **socket filters**, and they apply allow/block rules **per process** rather than filtering connections by port."
  },
  {
    "question": "Network address translation (NAT) was created for one purpose but is now valued in firewalls for another. Which pairing is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Created to hide protected hosts; now valued for saving scarce IPv4 addresses",
      "Created to issue certificates; now valued for stopping spoofed packets",
      "Created to block worms; now valued for speeding up packet forwarding",
      "Created to save scarce IPv4 addresses; now valued for hiding protected hosts"
    ],
    "answer": "Created to save scarce IPv4 addresses; now valued for hiding protected hosts",
    "explanation": "NAT was first created to deal with the **restricted number of IPv4 routable addresses** and reduce the cost of public addresses. **Hiding the addresses of protected devices** is now an increasingly important safeguard against network spying."
  },
  {
    "question": "An attacker phones an employee, poses as IT support and persuades the employee to reveal login details. Why can the company firewall not prevent this attack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Firewalls cannot defend against social engineering",
      "Firewalls block only packets from private addresses",
      "Firewalls protect only systems already compromised",
      "Firewalls inspect traffic only at the network layer"
    ],
    "answer": "Firewalls cannot defend against social engineering",
    "explanation": "Tricking a person into revealing details is **social engineering**, a non-technical threat that firewalls **cannot defend against**."
  },
  {
    "question": "Which of the following is NOT a limitation of firewalls?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They cannot stop the abuse of passwords",
      "They cannot stop files tainted with viruses",
      "They cannot protect compromised systems",
      "They cannot block packets that break the rule set"
    ],
    "answer": "They cannot block packets that break the rule set",
    "explanation": "Blocking packets that do not comply with the **rule set** is exactly what a firewall does. Firewalls **cannot** stop virus-tainted files or password abuse, and cannot protect compromised systems."
  },
  {
    "question": "A family wants to protect its home network beyond relying on the router's firewall. Which step is recommended?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Turn on NAT so that infected downloads are blocked",
      "Rely on the firewall alone as the first line of defence",
      "Routinely change the router's username and password",
      "Switch the firewall to stateless mode to save memory"
    ],
    "answer": "Routinely change the router's username and password",
    "explanation": "A firewall should not be the sole defence. **Router security** includes **routinely changing the router's username and password**, checking security configurations and setting up a guest network. NAT hides addresses but does not stop infected files."
  },
  {
    "question": "Which dimension of e-commerce security is the capacity to guarantee that an e-commerce site continues to operate as planned?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Integrity",
      "Confidentiality",
      "Availability",
      "Authenticity"
    ],
    "answer": "Availability",
    "explanation": "**Availability** is the capacity to guarantee that an e-commerce site **continues to operate as planned**."
  },
  {
    "question": "A user's screen shows a warning that a government agency has found unlawful conduct on the computer, and the files cannot be opened until a payment is made. Which type of malicious code is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Trojan horse",
      "Adware",
      "Ransomware",
      "Bot"
    ],
    "answer": "Ransomware",
    "explanation": "**Ransomware** locks the computer or files and often shows a warning claiming that an agency found unlawful conduct, **demanding payment** to unlock the machine."
  },
  {
    "question": "Fraudsters copy the purchase pages of a well-known online store so exactly that shoppers enter their card details on the copy without suspicion. What is this practice called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sniffing",
      "Email wiretap",
      "IP spoofing",
      "Site cloning"
    ],
    "answer": "Site cloning",
    "explanation": "**Site cloning** is con artists copying a full website or just the pages where purchases are made, so customers have no reason to suspect they are not dealing with the real business."
  },
  {
    "question": "A SYN Flood and a Ping of Death both target layer 3 and layer 4 weaknesses of the protocol stack and use up the resources of servers, firewalls and load balancers. Which category of DDoS attack are they?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Application layer attacks",
      "Amplification attacks",
      "Protocol attacks",
      "Volumetric attacks"
    ],
    "answer": "Protocol attacks",
    "explanation": "**Protocol attacks** (also called state-exhaustion attacks) target **layer 3 and layer 4** vulnerabilities and use up servers, firewalls and load balancers. SYN Flood and Ping of Death are the examples given. Application layer attacks target layer 7, and volumetric attacks consume bandwidth."
  },
  {
    "question": "A hacker walks into an office, sits at an unattended computer and installs software that undermines its security. What kind of attack is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Backdoor attack",
      "Direct access attack",
      "Eavesdropping",
      "Denial of service attack"
    ],
    "answer": "Direct access attack",
    "explanation": "A **direct access attack** happens when a hacker **physically gains access to the computer** to perform an unauthorised action or install software that undermines security. A backdoor bypasses authentication remotely, eavesdropping monitors traffic, and DoS bars authorised users."
  }
];
