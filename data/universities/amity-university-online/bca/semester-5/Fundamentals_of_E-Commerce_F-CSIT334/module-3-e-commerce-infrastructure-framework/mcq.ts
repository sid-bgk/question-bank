import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "How does the programme flow, such as the checkout procedure, in an e-commerce framework differ from that in a monolithic shop system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In the framework, only the page appearance can change, while the checkout steps stay fixed",
      "In the framework, the current flow can be completely changed to meet the user's needs",
      "In the framework, no flow is provided, so a monolithic system must supply the checkout",
      "In the framework, the flow is fixed, whereas a monolithic system lets users redesign it"
    ],
    "answer": "In the framework, the current flow can be completely changed to meet the user's needs",
    "explanation": "Unlike monolithic shop systems, an e-commerce framework puts in place an overall programme flow that **can be totally altered** to meet the user's demands."
  },
  {
    "question": "In a shop application, the stock display repeatedly checks the inventory object to see whether it has changed. The developer wants the inventory object to notify the display when a change occurs. Which design technique fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dependency Injection",
      "Factories",
      "Publish and subscribe",
      "Decorators"
    ],
    "answer": "Publish and subscribe",
    "explanation": "In the **publish and subscribe** model, listening objects are notified about changes instead of polling for updates."
  },
  {
    "question": "The designers of a new communication protocol are writing the guidance on how the two communicating entities coordinate and how errors are handled. Which component of the protocol are they defining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Syntax",
      "Timing",
      "Layering",
      "Semantics"
    ],
    "answer": "Semantics",
    "explanation": "**Semantics** contains the guidance for coordinating and handling errors; syntax covers items such as data structure and signal levels, and timing covers sequencing and pace matching."
  },
  {
    "question": "A computer is fitted with two network cards and is configured to use TCP/IP. How are IP addresses assigned to it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each card receives its own IP address, but both must be static",
      "Each card receives its own IP address, which may be static or dynamic",
      "The computer receives one IP address, which both cards must share",
      "Only the first card receives an address, and the second borrows it"
    ],
    "answer": "Each card receives its own IP address, which may be static or dynamic",
    "explanation": "IP addresses are given to **interfaces, not computers**, so each network card has a unique address that can be static or dynamic."
  },
  {
    "question": "In the design of the Internet, how does the principle of simplicity benefit application programmers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Every PC comes from one supplier, so programmers deal with one kind of hardware",
      "Each layer repeats the services of the other layers, so any one layer may be removed",
      "Each layer offers only a few services, so the complexity of the hardware is hidden",
      "The network layer interprets all data, so programmers need not process its meaning"
    ],
    "answer": "Each layer offers only a few services, so the complexity of the hardware is hidden",
    "explanation": "Under the **simple** principle each layer offers only a small number of services, which conceals the complexity of the underlying hardware from application programmers."
  },
  {
    "question": "A recursive resolver has just resolved a domain name by contacting other DNS servers. Shortly afterwards, it receives another request for the same name. What can it do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Return an error, since each DNS record can be used only once",
      "Answer the user directly using the A record held in its cache",
      "Forward the request to the web server that hosts that domain",
      "Repeat the full search, starting again from a root name server"
    ],
    "answer": "Answer the user directly using the A record held in its cache",
    "explanation": "The recursive server keeps the **A record** in its **cache**, so for a later request it can reply directly without asking other servers."
  },
  {
    "question": "A client inside an organisation's domain asks the organisation's DNS server for the address of a name that lies outside that domain. What does the server do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rejects the request, because it answers only for names inside its domain",
      "Gives an authoritative response, because the client is within its domain",
      "Sends the request to another server, typically one run by the client's ISP",
      "Creates a new address for the outside name and returns it to the client"
    ],
    "answer": "Sends the request to another server, typically one run by the client's ISP",
    "explanation": "For a name outside its domain requested by a client inside it, the server **passes the request to another server**, typically one run by the client's ISP."
  },
  {
    "question": "Which statement correctly describes how many partners a client and a server deal with in client-server computing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A client may use many servers at once, while a server deals with one client at a time",
      "A server may serve many clients at once, while a client interacts with one server at a time",
      "A client may use many servers at once, while a server is limited to two clients at a time",
      "A server may serve only one client at once, and a client may use only one server in total"
    ],
    "answer": "A server may serve many clients at once, while a client interacts with one server at a time",
    "explanation": "A server may provide services to **numerous clients concurrently**, while a client interacts with only one server at a time."
  },
  {
    "question": "Why is it relatively simple to secure data and to provide authentication and authorisation in the client-server model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All clients and servers must share one platform",
      "The server houses all the necessary data",
      "The server must be located close to every client",
      "Each client keeps its own copy of all data"
    ],
    "answer": "The server houses all the necessary data",
    "explanation": "Since the **server houses all the necessary data**, it is simple to secure the data and to control who may access it."
  },
  {
    "question": "A company's client-server application depends on a single server, and that server breaks down one morning. What is the expected effect?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Service continues as normal, because each node is independent of the others",
      "The clients take over its role and answer one another's requests",
      "No client requests can be satisfied, so the client-server network fails",
      "Only the newest clients are affected, while older ones are still served"
    ],
    "answer": "No client requests can be satisfied, so the client-server network fails",
    "explanation": "If the **server malfunctions**, none of the clients' requests can be satisfied, which causes the client-server network to fail."
  },
  {
    "question": "A firm must represent its invoices and transactions using elements that it defines itself, with the emphasis on what the data is rather than how it appears. Which markup language is most suitable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTML",
      "JavaScript",
      "CSS",
      "XML"
    ],
    "answer": "XML",
    "explanation": "**XML** employs custom tags, focuses on what the data is and is used to represent invoices and transactions. HTML relies on preset tags."
  },
  {
    "question": "A developer makes a mistake in the markup of a page written in XHTML. What is the likely result when a browser handles the page, given XHTML's treatment of errors?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The page is shown, because XHTML is more lenient than HTML",
      "The page is shown after the browser converts it into SGML",
      "The page is shown with only its head and title sections",
      "The page is not shown, because XHTML is stricter than HTML"
    ],
    "answer": "The page is not shown, because XHTML is stricter than HTML",
    "explanation": "**XHTML is stricter than HTML** in handling errors, so a browser will not show a page whose markup contains mistakes."
  },
  {
    "question": "What distinguishes the role of SGML among markup languages?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It offers preset tags for showing tables and forms",
      "It offers a standard for defining markup languages",
      "It works as a protocol for sending pages to browsers",
      "It works as a scripting language inside web pages"
    ],
    "answer": "It offers a standard for defining markup languages",
    "explanation": "**SGML** offers a standard for **defining markup languages**; preset tags such as table and form belong to HTML."
  },
  {
    "question": "A user enters a URL in a browser's address bar. Which sequence correctly shows the steps that follow?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Receive the page, find the IP address, send an HTTP request, display it",
      "Find the IP address, receive the page, send an HTTP request, display it",
      "Find the IP address, send an HTTP request, receive the page, display it",
      "Send an HTTP request, find the IP address, receive the page, display it"
    ],
    "answer": "Find the IP address, send an HTTP request, receive the page, display it",
    "explanation": "The browser first obtains the **IP address** through DNS or its cache, then requests the file by **HTTP**; the server returns the page, which the browser displays."
  },
  {
    "question": "A single server machine runs web, email and FTP server software. How are requests from a user's Web browser and email programme handled?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each client has to connect to a separate physical machine to get its service",
      "Each client sends its queries to the server software that matches its purpose",
      "Both clients send their queries to the web server software, which does every task",
      "The machine accepts only one of them, since it can offer only a single service"
    ],
    "answer": "Each client sends its queries to the server software that matches its purpose",
    "explanation": "One server machine may offer **several services**, and each client sends its queries to the particular server software that matches its purpose."
  },
  {
    "question": "Which statement correctly distinguishes the job of web server software from that of web server hardware?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Software ranks websites for user queries; hardware crawls the Internet to find new websites",
      "Software manages access to hosted files; hardware connects to the Internet to exchange data",
      "Software connects to the Internet to exchange data; hardware manages access to hosted files",
      "Software displays pages on the user's screen; hardware converts domain names to IP addresses"
    ],
    "answer": "Software manages access to hosted files; hardware connects to the Internet to exchange data",
    "explanation": "**Server software** manages how a user accesses hosted files, while **server hardware** connects to the Internet and exchanges data with other devices."
  },
  {
    "question": "Why should a website owner give priority to making sure that search engine programmes can access the site properly?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Material that cannot be found gets no ranking or search engine traffic",
      "Material that can be accessed is certain to be listed first for related queries",
      "Material that cannot be found can no longer be opened by web browsers",
      "Material that can be accessed is certain to be kept in the index in full"
    ],
    "answer": "Material that cannot be found gets no ranking or search engine traffic",
    "explanation": "**Crawling** comes first: a site whose material search engines cannot find receives no ranking and no search engine traffic."
  },
  {
    "question": "A search engine's crawler has found a new web page, but the page is not placed in the search engine's index. What is the consequence?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The page will be deleted from its web server",
      "The page will be ranked first because it is new",
      "The page will show up only as a paid advertisement",
      "The page will not show up in search results"
    ],
    "answer": "The page will not show up in search results",
    "explanation": "A site that is **not in the index** will not show up for any searches; indexing categorises, sorts and stores crawled data for the ranking system."
  },
  {
    "question": "A search engine recognises that the queries \"how to change a light bulb\" and \"how to replace a light bulb\" mean the same thing. In which activity does this understanding mainly occur?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Presenting the results page",
      "Analysing the user's query",
      "Crawling accessible websites",
      "Indexing page titles"
    ],
    "answer": "Analysing the user's query",
    "explanation": "In **analysing the user query**, the engine breaks it into useful terms to work out what the user seeks, and can recognise that differently worded queries have the same meaning."
  },
  {
    "question": "A software agent responds when a user triggers an event: it consults a list of pre-set rules and produces the programmed outcome, taking no account of the past. Which type of agent is it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Model-based agent",
      "Learning agent",
      "Reflex agent",
      "Utility-based agent"
    ],
    "answer": "Reflex agent",
    "explanation": "A **reflex agent** operates in the present and applies the **event-condition-action** rule."
  },
  {
    "question": "What gives a model-based agent a more thorough understanding of its surroundings than a reflex agent has?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An internal world model that includes the agent's past",
      "A longer list of events that the user is able to trigger",
      "A utility measure that ranks every possible scenario",
      "A learning component that uses feedback to change itself"
    ],
    "answer": "An internal world model that includes the agent's past",
    "explanation": "A **model-based agent** is programmed with an internal **world model** that includes its past, whereas a reflex agent disregards the past."
  },
  {
    "question": "A delivery-planning agent knows the desired result. It also ranks each possible route using the likelihood of success and the resources needed, and picks the one that maximises the result. Which type of agent best fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reflex agent",
      "Model-based agent",
      "Utility-based agent",
      "Goal-based agent"
    ],
    "answer": "Utility-based agent",
    "explanation": "A **utility-based agent** resembles a goal-based agent but adds a utility measure that ranks each scenario and selects the action that maximises the result."
  },
  {
    "question": "Members of a study group are rarely free at the same hour, and each wants time to prepare a careful reply before posting it. Why does an online forum suit them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It runs as a live chat room that requires all members to be present",
      "It accepts only text, so every reply is short and quickly typed",
      "It is asynchronous, so members need not be online at the same time",
      "It is synchronous, so each member receives an answer immediately"
    ],
    "answer": "It is asynchronous, so members need not be online at the same time",
    "explanation": "A forum is an **asynchronous communication** tool: users can take as long as they need to prepare a message before submitting it."
  },
  {
    "question": "A travel writer publishes entries on 3 March, 10 March and 17 March on a website that is run as a blog. In what order would a visitor normally see these entries, from the top of the page?",
    "codeBlock": "",
    "language": "",
    "options": [
      "10 March, 3 March, 17 March",
      "17 March, 10 March, 3 March",
      "3 March, 10 March, 17 March",
      "10 March, 17 March, 3 March"
    ],
    "answer": "17 March, 10 March, 3 March",
    "explanation": "A blog arranges its postings in **reverse chronological order**, so the most recent post appears first."
  },
  {
    "question": "Which statement correctly relates Internet telephony to Voice over IP (VoIP)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "VoIP is one type of technology within the broader field of Internet telephony",
      "The two terms have exactly the same meaning and cover exactly the same scope",
      "VoIP relies on circuit-switched lines, while Internet telephony relies on IP",
      "Internet telephony is one type of technology within the broader field of VoIP"
    ],
    "answer": "VoIP is one type of technology within the broader field of Internet telephony",
    "explanation": "**Internet telephony** is the broad field of IP-based voice and telephone-like communication over the open Internet, and **VoIP** is just one type of it, even though the terms are sometimes used interchangeably."
  },
  {
    "question": "A company choosing an Internet telephony system insists on having complete control over the system, and it can keep the servers and related components at its own site. Which option fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A hosted (virtual) IP PBX system",
      "An IP-PBX run at a provider's location",
      "An on-premises IP telephony system",
      "A cloud system sold as a managed service"
    ],
    "answer": "An on-premises IP telephony system",
    "explanation": "The key benefit of an **on-premises** system is complete control, with the IP PBX components kept on-site."
  },
  {
    "question": "In a model of the I-way, satellite networks and long-distance phone lines link users in one continent with information held in another. To which component do these belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Consumer access equipment",
      "Global information distribution networks",
      "Local infrastructure access",
      "Operating systems and web browsers"
    ],
    "answer": "Global information distribution networks",
    "explanation": "**Global information distribution networks** provide the infrastructure for linking people and information across nations and continents, including satellite networks and long-distance phone lines."
  },
  {
    "question": "Why does local infrastructure access create operating difficulties for enterprises that want global connectivity?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data communications standards differ between developed and developing nations",
      "Local infrastructure is much the same everywhere, which leaves firms no real choice",
      "All nations follow a single data communications standard that is too strict to meet",
      "State-owned telecom firms are absent, so no body handles any international traffic"
    ],
    "answer": "Data communications standards differ between developed and developing nations",
    "explanation": "The **disparity in data communications standards** between developed and developing nations affects global connectivity and causes operational annoyance for enterprises."
  },
  {
    "question": "A manufacturer lets approved suppliers log in and reach selected parts of its internal company network, while the general public is kept out. Which type of network is this arrangement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Wireless local area network",
      "Internet",
      "Intranet",
      "Extranet"
    ],
    "answer": "Extranet",
    "explanation": "An **extranet** gives outside users access to an enterprise's intranet; an intranet by itself is meant only for people inside the organisation."
  },
  {
    "question": "Which option correctly gives the ownership of the Internet, an intranet and an extranet, in that order?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A single organisation; no owner; one or more organisations",
      "One or more organisations; a single organisation; no owner",
      "No owner; a single organisation; one or more organisations",
      "No owner; one or more organisations; no owner"
    ],
    "answer": "No owner; a single organisation; one or more organisations",
    "explanation": "No one owns the **Internet**, an **intranet** belongs to a single organisation, and an **extranet** may involve a single organisation or multiple organisations."
  },
  {
    "question": "Which statement correctly describes how the three networks are related?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The Internet is derived from the intranet, and the intranet from the extranet",
      "The intranet is derived from the extranet, and the extranet from the Internet",
      "The extranet is derived from the Internet, and the Internet from the intranet",
      "The intranet is derived from the Internet, and the extranet from the intranet"
    ],
    "answer": "The intranet is derived from the Internet, and the extranet from the intranet",
    "explanation": "The Internet is the **network of networks**; the intranet is derived from it, and the extranet is derived from the intranet."
  },
  {
    "question": "In an office, laptops with wireless adapters tune into the signal emitted by one device, which also gives them the Internet connection of the existing wired network. Which device is it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Access point",
      "Wireless network adapter",
      "USB expansion port",
      "WAP gateway"
    ],
    "answer": "Access point",
    "explanation": "The **access point** is the central component of a wireless network; it emits the signal computers tune into and often serves as a gateway to wired network resources."
  },
  {
    "question": "A user requests a website from a phone's micro-browser using WAP. Which sequence of events follows?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A WAP gateway turns the request into an HTTP request for the web server, and the reply returns through a gateway",
      "The web server gets the request directly, turns it into a WAP request, and the reply returns without a gateway",
      "The phone turns the request into HTTP, the web server receives it, and a WAP gateway writes the reply itself",
      "The web server sends its whole site to the phone, and a WAP gateway then receives the user's page request"
    ],
    "answer": "A WAP gateway turns the request into an HTTP request for the web server, and the reply returns through a gateway",
    "explanation": "The **WAP gateway** converts the WAP request into a standard HTTP URL request; the web server's response goes back to the mobile device over a gateway as a WML file."
  },
  {
    "question": "Which markup language does WAP employ in place of HTML to build mobile-friendly web applications?",
    "codeBlock": "",
    "language": "",
    "options": [
      "XHTML",
      "WSP",
      "WML",
      "SGML"
    ],
    "answer": "WML",
    "explanation": "WAP uses **WML (Wireless Markup Language)**, an XML 1.0 application, instead of HTML; WSP is a protocol, not a markup language."
  },
  {
    "question": "A user's mobile link keeps dropping and returning, so a WAP service must disconnect and reconnect its connections quickly. Which layer of the WAP protocol stack offers this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Application layer",
      "Session layer",
      "Transport layer",
      "Security layer"
    ],
    "answer": "Session layer",
    "explanation": "The **session layer** contains the Wireless Session Protocol (WSP), which offers quick disconnecting and reconnecting of connections."
  },
  {
    "question": "What does the Wireless Datagram Protocol provide to the higher layers of the WAP protocol stack?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Quick reconnection of sessions",
      "Authentication of each user",
      "A language for creating content",
      "A standardised data format"
    ],
    "answer": "A standardised data format",
    "explanation": "The transport layer's **Wireless Datagram Protocol** gives the higher layers of the WAP stack a **standardised data format**."
  },
  {
    "question": "Attackers repeatedly type a wrong password for a customer's banking account until it is locked, so the real owner cannot use it. Which category of cyberattack is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Denial-of-service attack",
      "Direct-access attack",
      "Backdoor attack",
      "Virus-based copying attack"
    ],
    "answer": "Denial-of-service attack",
    "explanation": "A **denial-of-service** attack stops the legitimate user from using the system, for example by getting the account locked through repeated wrong passwords."
  },
  {
    "question": "Because of a developer's mistake, a banking system accepts an unusual, unintended way of authenticating, and a criminal uses it to get in. How is this attack classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Backdoor attack",
      "Denial-of-service attack",
      "Direct-access attack",
      "Account lock-out attack"
    ],
    "answer": "Backdoor attack",
    "explanation": "In a **backdoor attack** criminals exploit non-conventional ways of authentication; a backdoor may be a deliberate feature or the result of human error."
  },
  {
    "question": "Which of the following activities is NOT an example of e-banking?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Withdrawing cash from an automated teller machine",
      "Checking an account balance through phone banking",
      "Depositing a cheque with a teller at a branch counter",
      "Viewing loan product details over the bank's network"
    ],
    "answer": "Depositing a cheque with a teller at a branch counter",
    "explanation": "**E-banking** covers financial transactions and information obtained electronically without going to a branch, and it includes ATMs and phone banking. A counter transaction with a teller requires a branch visit."
  },
  {
    "question": "A small bank has only a few financial products of its own and wants to earn more through e-banking. Which option makes use of the change e-banking has brought to the retail banking business model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Producing every service it sells entirely within its own organisation",
      "Withdrawing its limited products and offering only account information",
      "Selling and managing services that are provided by other banks",
      "Opening more branches so that its existing products reach more people"
    ],
    "answer": "Selling and managing services that are provided by other banks",
    "explanation": "E-banking lets the **creation and provision** of financial services be separated, so a bank can sell and control services of other banks. This is especially attractive to small banks with few products."
  },
  {
    "question": "According to the general view of e-banking costs, why does the cost per transaction tend to fall as a bank gains more online customers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Variable costs far exceed fixed costs, so each new customer lowers them",
      "Variable costs are shifted from the bank to the customers' own branches",
      "Fixed costs disappear completely once the online service has been launched",
      "Fixed costs far exceed variable costs, so more customers lower the unit cost"
    ],
    "answer": "Fixed costs far exceed variable costs, so more customers lower the unit cost",
    "explanation": "E-banking's **fixed costs** are considered much higher than its variable costs, so a larger customer base lowers the cost of each transaction."
  },
  {
    "question": "Ravi wants to buy a laptop by card using money lent by the bank, up to a limit set by the bank, and repay it within an agreed period. Which service should he use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Debit card",
      "Credit card",
      "Internet Banking",
      "Electronic Fund Transfer"
    ],
    "answer": "Credit card",
    "explanation": "A **credit card** lets the holder borrow up to a pre-approved limit and repay later, possibly with fees. A debit card takes the money immediately from the holder's own account."
  },
  {
    "question": "Which statement correctly describes the Cashier in the e-banking process?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Responds to transaction requests but cannot access any database independently",
      "Sets loan policies for all branches and alters the loan management system",
      "Maintains all databases and decides how the branch Manager is to be used",
      "Approves loan requests and then updates the employee database independently"
    ],
    "answer": "Responds to transaction requests but cannot access any database independently",
    "explanation": "The **Cashier** actively responds to every transaction request and helps the Manager and customers, but cannot access any database on their own."
  },
  {
    "question": "Which statement correctly describes a legal difficulty of Internet banking?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The service is limited to one state, so national laws do not concern it",
      "The service has no borders, so no state or national law can apply to it",
      "The service stops at national borders, but banking laws apply worldwide",
      "The service is not bounded by state or national borders, but the law is"
    ],
    "answer": "The service is not bounded by state or national borders, but the law is",
    "explanation": "Internet banking has no national or state **boundaries**, whereas the law does have them."
  },
  {
    "question": "For which of these investors is offline trading likely to be the better choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "One who wants to make decisions without reference to any other person",
      "One who is tech-savvy and wants to follow the stock markets from any place",
      "One who wants live market information shown on a user-friendly platform",
      "One who values personalised help and continuing advice on each transaction"
    ],
    "answer": "One who values personalised help and continuing advice on each transaction",
    "explanation": "**Offline trading** suits people who value customised assistance and ongoing counsel, although much depends on the kind of broker."
  },
  {
    "question": "An investor wants to buy a share only at a specific price, with the instruction remaining valid for a chosen time frame. Which kind of order should she place?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A transaction request",
      "A stop-payment request",
      "A market order",
      "A limit order"
    ],
    "answer": "A limit order",
    "explanation": "A **limit order** executes only at a specific price and within a set time frame. A market order is executed instantly."
  },
  {
    "question": "In the processing of an online share order, what does the term \"settlement\" refer to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The swapping of money and stock between brokers",
      "The disclosure of price and order to oversight bodies",
      "The entry of the purchase order into a database",
      "The issue of a confirmation to the buyer and seller"
    ],
    "answer": "The swapping of money and stock between brokers",
    "explanation": "**Settlement** is the process in which the brokers swap the money and the stock, after which the cash or shares are formally in the account."
  },
  {
    "question": "An accounting software firm cuts its conventional advertisements. It now publishes articles on topics its customers care about, answering their most urgent questions and gradually leading them towards purchase. What is the firm mainly doing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Using mass-media marketing built around repeated broadcast slots",
      "Using push marketing built around interruption of the audience",
      "Using direct selling built around face-to-face showroom meetings",
      "Using inbound marketing built around content and information"
    ],
    "answer": "Using inbound marketing built around content and information",
    "explanation": "**Inbound marketing** puts a strong emphasis on content about topics that interest customers, which answers their questions and guides them through the purchasing process."
  },
  {
    "question": "Why is the CPC pricing model regarded as an active model, whereas the CPM model is viewed as passive?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Under CPC, the website owner must change the advertisement after each visit",
      "Under CPC, the ad's fair market value depends on what viewers do next",
      "Under CPC, the advertiser pays a fixed fee before any visitor sees the page",
      "Under CPC, the ad's fair market value depends on an agreed number of displays"
    ],
    "answer": "Under CPC, the ad's fair market value depends on what viewers do next",
    "explanation": "In **CPC**, fair market value relies on the viewer's subsequent action, while **CPM** bases it on an agreed number of impressions or chances to see the ad."
  },
  {
    "question": "During rate negotiations with a website owner, which situation could reasonably lead to a reduced CPM or CPC price for an advertiser?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The advertiser declines to state how long the campaign is to last",
      "The advertiser buys a sizeable amount of banner advertising space",
      "The advertiser asks the owner to promise that each viewer reads the ad",
      "The advertiser buys only a certain share of the page impressions"
    ],
    "answer": "The advertiser buys a sizeable amount of banner advertising space",
    "explanation": "A **sizeable purchase** of advertising space could lower CPM or CPC pricing, whereas buying only a certain percentage of page impressions might bring a higher rate."
  },
  {
    "question": "A viewer starts an online video and must sit through a commercial before the chosen clip begins. Why does this fit the idea of interruption marketing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The viewer has to pay the advertiser before the chosen clip can start",
      "The viewer has to pause the intended activity because of the message",
      "The viewer has to search for the product before the message appears",
      "The viewer has to recommend the message to others before continuing"
    ],
    "answer": "The viewer has to pause the intended activity because of the message",
    "explanation": "**Interruption marketing**, common in push advertising, requires potential consumers to pause what they are doing in order to respond to the message in some way."
  },
  {
    "question": "Which of these is one of the primary goals of push marketing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Leading consumers to persuade merchants to start stocking an item",
      "Building a devoted group of followers over a long period of time",
      "Shortening the time between seeing a product and deciding to buy it",
      "Lengthening the period in which a buyer compares rival products"
    ],
    "answer": "Shortening the time between seeing a product and deciding to buy it",
    "explanation": "A primary goal of **push marketing** is to cut the time that passes between a customer viewing a product and deciding to buy it."
  },
  {
    "question": "A young clothing label cares less about immediate sales than about creating a brand identity and a loyal following. Which approach is more appropriate for this aim, and why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pull marketing, since it is better suited to developing lasting loyalty",
      "Push marketing, since it is better suited to developing lasting loyalty",
      "Pull marketing, since it is mainly aimed at making a sale very quickly",
      "Push marketing, since it draws buyers without ever intruding on them"
    ],
    "answer": "Pull marketing, since it is better suited to developing lasting loyalty",
    "explanation": "**Pull marketing** is more appropriate for brand identity and devoted clients, while push marketing focuses more on a quick sale than on long-lasting relationships."
  },
  {
    "question": "A kitchen appliance maker wants to put a new mixer in front of shoppers by using a push technique. Which option should it choose?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Setting up point-of-sale displays for the mixer",
      "Waiting for word of mouth about the mixer to spread",
      "Seeking media coverage that makes people ask for it",
      "Optimising web pages so that searchers find the mixer"
    ],
    "answer": "Setting up point-of-sale displays for the mixer",
    "explanation": "**Point-of-sale displays** are a push technique used to introduce or remind consumers about a product; word of mouth, media coverage and SEO work by pulling."
  },
  {
    "question": "A manufacturer follows a pull strategy for a new snack. Which sequence of events matches the way this strategy works?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Campaigns reach retailers, who then stock the snack, and consumers first notice it on the shelves",
      "Retailers order the snack, the maker then runs campaigns, and consumers are urged to buy at once",
      "The maker ships stock to retailers, who promote it, and consumers later ask the maker for more",
      "Campaigns reach consumers, who ask merchants for the snack, and retailers then contact the maker"
    ],
    "answer": "Campaigns reach consumers, who ask merchants for the snack, and retailers then contact the maker",
    "explanation": "In a **pull strategy**, marketing aimed at consumers makes them seek the product from merchants, and retailers then approach the manufacturer to stock it."
  },
  {
    "question": "A manager treats the phases of digital marketing as a straight timeline that ends once the last phase is complete. Why is this view mistaken?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The phases form a continuous working plan that is run again after review",
      "The phases are independent tasks that a firm may carry out only one time",
      "The phases all take place at once, so none can be said to follow another",
      "The phases apply only to a firm's first campaign and are skipped later on"
    ],
    "answer": "The phases form a continuous working plan that is run again after review",
    "explanation": "The phases are meant to be viewed as a **continuous functioning plan**, not a linear chronology, so the work starts again after the final phase."
  },
  {
    "question": "A fitness studio has engaged its audience for some time and has already turned some of them into members. It now wants to widen its audience during the conversion and expansion phase. Which step fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Asking which competitors offer value that the studio could also provide",
      "Offering a referral programme to the people who have already converted",
      "Installing analytics tools on its website before any content goes out",
      "Defining for the first time whom the studio is trying to reach online"
    ],
    "answer": "Offering a referral programme to the people who have already converted",
    "explanation": "Offering **referral programmes** to previously converted consumers is a way to broaden the audience in this phase."
  },
  {
    "question": "A firm spends most of its budget on paid advertisements, yet its email marketing earns a higher return on investment. What may this indicate about its audience?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It may ignore email, so the email budget should move to paid advertisements",
      "It may prefer messages that reach a mass audience through paid placements",
      "It may have changed so little that the campaign data needs no further review",
      "It may prefer communication that is more personal or relationship-based"
    ],
    "answer": "It may prefer communication that is more personal or relationship-based",
    "explanation": "A higher **ROI** from email despite heavier spending on paid ads may show that the audience prefers more **individualised or relational** communication."
  },
  {
    "question": "A music app suggests playlists based on what each listener does inside the app. A card-printing site lets each buyer choose the fonts, colours and layout of a design. How should these two features be classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both use personalisation, because each result differs between users",
      "The app uses personalisation, and the card site uses customisation",
      "Both use customisation, because each user's behaviour shapes the result",
      "The app uses customisation, and the card site uses personalisation"
    ],
    "answer": "The app uses personalisation, and the card site uses customisation",
    "explanation": "**Personalisation** tailors recommendations from users' actions, whereas **customisation** gives users the freedom to tailor a product to their own tastes."
  },
  {
    "question": "An online store shows items that go well with the goods already in a shopper's basket during checkout. What is the expected business outcome?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A lower average order value, as shoppers remove items to compare them",
      "A lower need for product pages, as shoppers buy only what they searched for",
      "A higher average order value, as shoppers find items without searching",
      "A higher search ranking, as shoppers add outside links to the store pages"
    ],
    "answer": "A higher average order value, as shoppers find items without searching",
    "explanation": "**Checkout recommendations** let people discover items without having to search for them, with increased average order value as the outcome."
  },
  {
    "question": "A ticket-selling site must decide at which hours to place more support staff and wants to find where the site breaks under heavy load. Which kind of log information is most useful?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data on search spider crawls",
      "Data on visitor geolocation",
      "Data on peak activity times",
      "Data on top referring links"
    ],
    "answer": "Data on peak activity times",
    "explanation": "**Peak activity time** logs show minute-by-minute traffic and its effect on the site, which supports staffing plans and reveals breaking points."
  },
  {
    "question": "A seller wants to learn whether buyers skip important pages and how long they study product pages before buying, so that weak pages can be improved. Which logged measure should it examine?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Crawl frequency",
      "Session duration",
      "Page load time",
      "HTTP error rate"
    ],
    "answer": "Session duration",
    "explanation": "Knowledge of **session lengths** helps optimise poorly performing pages and the sales funnels they support."
  },
  {
    "question": "When a shopper returns to a furniture site, it shows links to pages of that same site that the shopper viewed recently. What typically makes this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cross-site advertising trackers",
      "Third-party tracking cookies",
      "First-party tracking cookies",
      "Search engine crawl records"
    ],
    "answer": "First-party tracking cookies",
    "explanation": "**First-party cookies** recall a user's activity across visits to a website, which allows links to recently visited pages on that site."
  },
  {
    "question": "An E-CRM system receives customer enquiries, raises the priority of the serious ones and warns managers about problems that remain unresolved. Which feature is doing this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Back-end integration",
      "Account management",
      "Case management",
      "Knowledge management"
    ],
    "answer": "Case management",
    "explanation": "**Case management** obtains inquiries, elevates important cases and alerts management to unresolved problems."
  },
  {
    "question": "A company wants information gathered at its website and call centre to connect with its billing, inventory and logistics systems. Which E-CRM software feature does it need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Case management",
      "Reporting and analysis",
      "Account management",
      "Back-end integration"
    ],
    "answer": "Back-end integration",
    "explanation": "**Back-end integration** uses customer touch points such as websites and call centres to link with billing, inventory and logistics systems."
  },
  {
    "question": "A student types an original short story on her laptop. She has not printed, published or sold it. What is the position of her digital copyright in the story?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It will begin only when the story has been sold or shared with readers",
      "It will begin only when a physical copy of the story has been printed",
      "It will begin only when DRM software has been applied to the file",
      "It exists already, because protection begins when the work is created"
    ],
    "answer": "It exists already, because protection begins when the work is created",
    "explanation": "A digital copyright **is established as soon as the work is created**, so typing an original story into a computer makes its writer the owner. DRM is a way of safeguarding a copyright, not the step that creates it."
  },
  {
    "question": "A user disables the DRM on a computer game so that it runs without the required certification. Why could this be treated as a copyright violation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Disabling DRM transfers a physical duplicate of the game to others",
      "Disabling DRM cancels the protection given to all other digital media",
      "The DRM protection might itself be a component of the copyright",
      "The DRM software is what first creates the copyright in the game"
    ],
    "answer": "The DRM protection might itself be a component of the copyright",
    "explanation": "Circumventing or disabling DRM can be considered a violation because this form of **digital copyright protection might be a component of the copyright itself**."
  },
  {
    "question": "A person who makes unauthorised copies of digital films argues that this is not theft, because no physical item is taken from anyone. Which reply is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Any copy is lawful if the original digital file stays with the copyright owner",
      "A digital copyright covers the original file but leaves later copies unprotected",
      "An illegal copy violates the copyright and so may be theft of intellectual property",
      "Copying becomes theft only if a physical disc is also taken from the copyright owner"
    ],
    "answer": "An illegal copy violates the copyright and so may be theft of intellectual property",
    "explanation": "Copies may be transferred legally through a sale or the owner's consent, but **an illegal copy violates the copyright** and is potentially theft of intellectual property, even if nothing physical moves."
  },
  {
    "question": "A company's customers in many countries attend its product training at different times. The company wants all of them to receive the same instruction, unaffected by how an individual trainer interprets it. Which characteristic of on-demand training meets this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Convenient",
      "Instant access",
      "Consistent",
      "Bite-sized content"
    ],
    "answer": "Consistent",
    "explanation": "On-demand content is **consistent**: it does not vary with instructor interpretation, so customers everywhere experience the same instruction whenever they attend."
  },
  {
    "question": "In an e-learning programme, one person supervises the educational process on an ongoing basis, handles student enrolment, creates training curricula and identifies new training needs. Which role is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Subject-matter instructor",
      "Instructional administrator",
      "Infrastructure system manager",
      "Electronic text developer"
    ],
    "answer": "Instructional administrator",
    "explanation": "**Instructional administrators** are accountable for ongoing supervision, enrolment, curricula and detecting new training requirements, whereas system managers run and maintain the infrastructure."
  },
  {
    "question": "Which key element of e-learning programmes consists of information that assists database searches?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Meta data",
      "Author software",
      "Connection point",
      "Learning management system"
    ],
    "answer": "Meta data",
    "explanation": "**Meta data** is the information that assists database searches, whereas author software is used to create and organise educational materials."
  },
  {
    "question": "A course is taught mainly online, with only a few offline elements, such as meetings with professors, to supplement the lectures and curriculum. Which virtual classroom type is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Enriched virtual type",
      "Flexible type",
      "Mix-and-match type",
      "Rotation type"
    ],
    "answer": "Enriched virtual type",
    "explanation": "The **enriched virtual** type is primarily online, with a few offline components that supplement it."
  },
  {
    "question": "An online business sells its own shoes to shoppers through its website. On the same website, independent sellers also list goods that shoppers buy from them. Which pair of e-commerce strategies is it combining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A direct online retail channel and a third-party online marketplace",
      "A third-party online marketplace and business-to-business buying and selling",
      "A direct online retail channel and pre-launch activities for new goods",
      "A direct online retail channel and electronic data exchange between businesses"
    ],
    "answer": "A direct online retail channel and a third-party online marketplace",
    "explanation": "Selling its own goods straight to shoppers is a **direct retail channel**, while hosting purchases from independent sellers is running a **marketplace**."
  },
  {
    "question": "A developer has working cart objects in a shop application. While the program runs, some of them must gain an extra gift-message capability. Which design technique is meant for this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dependency Injection",
      "Factories",
      "Decorators",
      "Publish and subscribe"
    ],
    "answer": "Decorators",
    "explanation": "**Decorators** add functionality dynamically to objects that already exist. Factories deal with creating objects."
  },
  {
    "question": "A firm needs the part of its business telephony system that routes calls and connects them to and from the public telecommunications network. Which component is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "PBX",
      "VoIP",
      "IP desk phone",
      "PSTN"
    ],
    "answer": "PBX",
    "explanation": "The **PBX (Private Branch Exchange)** acts as the \"brains\" of a business telephony system, routing and connecting calls to and from the public network."
  },
  {
    "question": "A company replaces its on-premises IP telephony system with a hosted one. Which arrangement should it expect afterwards?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The IP-PBX sits at the provider's site; desk phones and some connectivity gear stay on-site",
      "The IP-PBX stays on-site; desk phones and connectivity gear move to the provider's site",
      "The IP-PBX and desk phones move to the provider's site; the servers stay on-site",
      "The IP-PBX stays on-site under the company's control; the provider supplies the desk phones"
    ],
    "answer": "The IP-PBX sits at the provider's site; desk phones and some connectivity gear stay on-site",
    "explanation": "In a **hosted IP PBX** system, the IP-PBX is at a third party's location, and only **IP desk phones** and a few connectivity components are needed on-site."
  },
  {
    "question": "Malicious code gets into a bank's system, where it copies customer data and alters some of it. Under which category of cyberattack does this fall?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Phishing attack",
      "Denial-of-service attack",
      "Backdoor attack",
      "Direct-access attack"
    ],
    "answer": "Direct-access attack",
    "explanation": "Viruses and bugs that get into a system and **copy or modify its data** make up a **direct-access attack**. A backdoor attack exploits non-conventional ways of authentication."
  },
  {
    "question": "A bank's remote banking service runs on equipment that another firm operates for it under an outsourcing contract. How does this affect its status as e-banking?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is classed as EFT, since an outside firm handles the bank's transactions",
      "It is not e-banking, since the bank must directly control the equipment",
      "It is classed as EDI, since two firms now share the work of the service",
      "It can be e-banking, since equipment may be run under such a contract"
    ],
    "answer": "It can be e-banking, since equipment may be run under such a contract",
    "explanation": "E-banking covers remote services run on equipment **under the bank's direct control or under an outsourcing contract**."
  },
  {
    "question": "In the online banking process, one of the loan policies on offer has to be changed. Which participant has the ability to alter the Loan Management System for this reason?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The Customer",
      "The Bank",
      "The Cashier",
      "The Manager"
    ],
    "answer": "The Bank",
    "explanation": "**The Bank** can set or change its loan policies, so it can alter the **Loan Management System**. The Manager's part is to approve or reject loan requests."
  },
  {
    "question": "Which statement correctly describes how the nature of the banking industry has changed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It has moved from labour-intensive and variable-cost to capital-intensive and fixed-cost",
      "It has moved from capital-intensive and variable-cost to labour-intensive and fixed-cost",
      "It has moved from capital-intensive and fixed-cost to labour-intensive and variable-cost",
      "It has moved from labour-intensive and fixed-cost to capital-intensive and variable-cost"
    ],
    "answer": "It has moved from labour-intensive and variable-cost to capital-intensive and fixed-cost",
    "explanation": "Banking has changed from a **labour-intensive, variable-cost** industry into a more **capital-intensive, fixed-cost** one."
  },
  {
    "question": "A bank offers Internet banking, but one of its customers has no wish to use it. How may the service still benefit the bank in this customer's case?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By being available, it can make the customer see the bank as being on the cutting edge",
      "By being available, it moves this customer's branch dealings to an almost paperless system",
      "By being available, it spares the bank from giving this customer support through its staff",
      "By being available, it lowers the bank's cost for each visit this customer makes to a branch"
    ],
    "answer": "By being available, it can make the customer see the bank as being on the cutting edge",
    "explanation": "Offering Internet banking projects a **modern image**: even non-users may feel that their bank is **on the cutting edge**."
  },
  {
    "question": "In the long run, from which combination can a bank save money through Internet banking?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Forgoing customer support costs, and charging more for transactions made at branches",
      "Forgoing security costs, and shifting legal duties for online dealings to customers",
      "Forgoing software costs, and paying lower interest to customers who bank online",
      "Forgoing teller or branch management staff costs, and cheaper Internet transactions"
    ],
    "answer": "Forgoing teller or branch management staff costs, and cheaper Internet transactions",
    "explanation": "A bank can save by **forgoing the cost of employing tellers or branch management**, and **transactions over the internet are less expensive**."
  },
  {
    "question": "How did the work of the committee set up to investigate online banking lead to its introduction in Indian banks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The government revised its guidelines, and each bank then drew up rules of its own",
      "The RBI accepted its recommendations, and banks were then given implementation plans",
      "The IT Act, 2000 was passed on its report, and the committee then licensed each bank",
      "The banks accepted its recommendations, and the RBI then drafted a law to enforce them"
    ],
    "answer": "The RBI accepted its recommendations, and banks were then given implementation plans",
    "explanation": "The **Reserve Bank of India** acknowledged the Working Committee's recommendations and guiding principles, and as a result **banks were given plans** to implement online banking."
  },
  {
    "question": "An investor's order has been executed and confirmed to both the buyer and the seller. Why must the trade data also be sent back out to the systems that gather and display prices?",
    "codeBlock": "",
    "language": "",
    "options": [
      "So that the two brokers can swap the money and stock without any settlement period",
      "So that account details can be recovered if the investor's brokerage firm fails",
      "So that other market players see the pricing, which enables trading in a wider market",
      "So that the investor's account balance is kept current for dividends and capital gains"
    ],
    "answer": "So that other market players see the pricing, which enables trading in a wider market",
    "explanation": "The data goes back to price collection and display systems **to enable trading in a larger market** by showing pricing to other participants."
  },
  {
    "question": "A brokerage's e-trading system handles one-off buy and sell orders correctly, but a client cannot set up a monthly transfer from her personal bank account to fund her investments. Which operational requirement is unmet?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Concurrent communication between the exchange and all brokerage systems",
      "Continuous collection of data on actions taken by companies",
      "Representation of each available exchange in the electronic interface",
      "Support for planned recurring transactions as well as occasional ones"
    ],
    "answer": "Support for planned recurring transactions as well as occasional ones",
    "explanation": "The system must support **both sporadic and planned recurrent transactions**, including transfers to and from the investor's personal bank account."
  },
  {
    "question": "An e-trading firm already has a fast and accurate computerised matching engine. For what main reason does it still need backup solutions?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To keep comparing exchanges so that the best trade price is delivered",
      "To keep limit orders active for periods of up to several months",
      "To keep a record showing that each deal was timely and economical",
      "To keep accounts accessible and tradable whenever markets are open"
    ],
    "answer": "To keep accounts accessible and tradable whenever markets are open",
    "explanation": "**Backup solutions** ensure investors can reach their accounts and trade every minute the markets are open. The other options concern record keeping, order types and price delivery."
  },
  {
    "question": "A shoe company presents itself as the one brand made for people who work standing all day, a place no rival holds in buyers' minds, so that shoppers recall it easily. Which marketing idea is it applying?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inbound marketing",
      "Positioning",
      "Multi-channel marketing",
      "Sales enablement"
    ],
    "answer": "Positioning",
    "explanation": "**Positioning** places a business, service or product in a different space in the customer's mind, which helps easy brand recall."
  },
  {
    "question": "A shoe brand lets buyers alter a shoe's design and then post their version on social media. Apart from giving buyers control over the product, how can this posting benefit the brand?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The brand can detect each buyer's region and suggest seasonal shoes",
      "The brand can recommend matching items to the buyer at checkout",
      "The brand's pages gain meta tags that improve internal optimisation",
      "Others who see the design may visit the brand's website and buy"
    ],
    "answer": "Others who see the design may visit the brand's website and buy",
    "explanation": "Showing off a design flatters the shopper, and it may bring **more visitors to the website** who then purchase."
  },
  {
    "question": "In a client company, replacements for departed staff must learn a product, and some existing employees missed the earlier training because of timetable clashes. Which feature of on-demand training answers both needs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Training can be given again whenever a new or absent user needs it",
      "Training lets each user choose advanced topics suited to a special role",
      "Training is delivered without variation from one instructor to another",
      "Training includes interactive tests that check what each user knows"
    ],
    "answer": "Training can be given again whenever a new or absent user needs it",
    "explanation": "On-demand training lets accounts be **quickly re-onboarded** after turnover and also serves those who missed training or need a refresher."
  },
  {
    "question": "An established university decides to use technology to carry out and improve some of its activities. To which kind of business is it most comparable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A dot-com firm that exists and carries on all of its operations only in virtual form",
      "A bookshop that closes its store and sells its titles only online",
      "A brick-and-mortar firm that is also creating an e-commerce platform",
      "A new online firm that sells content with low barriers to entry"
    ],
    "answer": "A brick-and-mortar firm that is also creating an e-commerce platform",
    "explanation": "Such a university resembles a **brick-and-mortar company adding an e-commerce platform**; the dot-com that exists only virtually corresponds to an online university."
  },
  {
    "question": "A university library stops keeping several bound copies of each prescribed reading and instead offers one scanned version to registered students. Which saving follows?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No scanning is needed before students can view the reading",
      "No royalty is payable for protecting the copyright in the reading",
      "No set of copies has to be inspected for missing or defaced pages",
      "No technology is needed to limit who can open the reading"
    ],
    "answer": "No set of copies has to be inspected for missing or defaced pages",
    "explanation": "Only **one copy has to be scanned**, instead of several bound copies that must be inspected for missing pages or defaced content. Access still has to be restricted to protect copyright."
  },
  {
    "question": "A student's bursary, renewed only if she passes each year, has to be paid straight into her academic and housing accounts. In an e-commerced university, what might provide for this payment?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Integration of databases",
      "Meta data attached to course texts",
      "Software for authoring study material",
      "Online viewing of prescribed readings"
    ],
    "answer": "Integration of databases",
    "explanation": "A **database integration** might provide direct payment to the student's academic and housing accounts, where bursary renewal often depends on passing."
  },
  {
    "question": "In the mature publishing industry, many businesses that take up electronic publishing see it as having what effect on their printed editions?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It can raise the barriers that keep new rivals out of print",
      "It can allow the paper edition to be withdrawn to save cost",
      "It can move most readers of the paper edition to e-books",
      "It can help make the paper edition more profitable"
    ],
    "answer": "It can help make the paper edition more profitable",
    "explanation": "Many businesses believe that by pursuing electronic publishing **as well**, they can increase the **profitability of the paper edition**."
  },
  {
    "question": "A bookshop processes information electronically along its whole value chain, so order details typed in once are never typed again. Which result follows directly from this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lower shipping and packaging expenses",
      "Fewer errors and lower staff expenses",
      "Extra income from renting out website space",
      "A wider pool of potential new customers"
    ],
    "answer": "Fewer errors and lower staff expenses",
    "explanation": "Avoiding **re-entry of data** reduces errors, lowers staff expenses and speeds up the procedure. The other benefits come from e-books, online marketing and website advertising."
  },
  {
    "question": "eLearning and distance learning overlap but are described with different emphases. Which of these is stated as the aim of eLearning as a method of instruction?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To show how technology fills the gap between teacher and student",
      "To let adults get content without limits set by room capacity",
      "To set up an online dialogue between instructor and pupil",
      "To give instruction that no trainer's interpretation can vary"
    ],
    "answer": "To set up an online dialogue between instructor and pupil",
    "explanation": "eLearning **aims to establish an online dialogue** between instructor and pupil; the focus on the gap that technology fills belongs to distance learning."
  }
];
