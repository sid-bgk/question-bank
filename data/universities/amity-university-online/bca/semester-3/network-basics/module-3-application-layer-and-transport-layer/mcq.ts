import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which port numbers does FTP use for its data port and its control port, in that order?",
    "codeBlock": "",
    "language": "",
    "options": [
      "20 and 21",
      "21 and 20",
      "67 and 68",
      "25 and 69"
    ],
    "answer": "20 and 21",
    "explanation": "FTP uses **port 20 for data** and **port 21 for control**."
  },
  {
    "question": "A technician already knows the exact name and location of a configuration file and wants a stripped-down protocol to copy it from one network device to another. Which protocol fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TFTP",
      "LPD",
      "SNMP",
      "NFS"
    ],
    "answer": "TFTP",
    "explanation": "**TFTP** is a stripped-down version of FTP, meant for use when you know exactly what you want and where to get it."
  },
  {
    "question": "An administrator wants users on many computers to work with directories kept on a central server as if those directories were on their own disks. Which protocol should be set up?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "NFS",
      "SMTP",
      "TFTP"
    ],
    "answer": "NFS",
    "explanation": "**NFS** lets remote computers mount file systems across a network and use them as if they were local, which is more than transferring files."
  },
  {
    "question": "A modest office computer answers requests from a far more powerful machine for a list of stored records. In this exchange, what makes the modest computer the server?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is the physically larger of the connected systems",
      "It starts the exchange by sending the first request",
      "It has the greater computational capability of the two",
      "It has the capacity to service the requests made to it"
    ],
    "answer": "It has the capacity to service the requests made to it",
    "explanation": "What marks a machine as a server is its **capacity to service requests**, not its type, size or computing power."
  },
  {
    "question": "A user types a website's URL into a browser, and the DNS server returns the web server's IP address. What happens next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The browser renders the web page using its CSS interpreter",
      "The browser asks the DNS server to send the website's files",
      "The browser sends an HTTP or HTTPS request to that IP address",
      "The web server sends the website's files to the DNS server"
    ],
    "answer": "The browser sends an HTTP or HTTPS request to that IP address",
    "explanation": "Once the address is known, the browser sends an **HTTP/HTTPS request** to the web server; files are returned and rendered afterwards."
  },
  {
    "question": "In socket communication, how does the behaviour of the server process differ from that of the client process once each has a socket?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The server waits for an incoming request, while the client sends a request first",
      "The client waits for an incoming request, while the server sends a request first",
      "The server marshals the parameters, while the client unmarshals them on arrival",
      "The client listens on a well-known port, while the server issues the first request"
    ],
    "answer": "The server waits for an incoming request, while the client sends a request first",
    "explanation": "The **server** creates a socket on a known port and waits; the **client** also creates a socket but initiates the request."
  },
  {
    "question": "In a Remote Procedure Call, where are the arguments sent by the client unmarshalled?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In the client stub before transmission",
      "In the kernel of the sending machine",
      "In the client process after the result",
      "In the server stub on the remote host"
    ],
    "answer": "In the server stub on the remote host",
    "explanation": "Data reaches the remote host and is passed to the **server stub**, where it is unmarshalled before the procedure runs."
  },
  {
    "question": "Which of the following is an advantage of the client-server model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Servers are rarely the target of Denial of Service attacks",
      "Data packets cannot be altered while they are in transit",
      "Client and server capacities can be changed independently",
      "Clients share their own assets directly with one another"
    ],
    "answer": "Client and server capacities can be changed independently",
    "explanation": "In the client-server model, the **capacities of client and server can be modified independently**."
  },
  {
    "question": "In SMTP, how is the work divided between the user agent (UA) and the mail transfer agent (MTA)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The MTA composes the message and envelope; the UA transfers the mail",
      "The MTA shows stored mail to the user; the UA relays it between servers",
      "The UA looks up the destination domain; the MTA writes the message",
      "The UA composes the message and envelope; the MTA transfers the mail"
    ],
    "answer": "The UA composes the message and envelope; the MTA transfers the mail",
    "explanation": "The **UA** prepares the message and puts it in an envelope, and the **MTA** carries it across the internet."
  },
  {
    "question": "In an e-mail, a student enters the subject \"Project review\", the recipient's address and three paragraphs of text. Which of these belong to the header?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The subject and the three paragraphs",
      "The subject and the recipient's address",
      "The three paragraphs of text only",
      "The recipient's address and the paragraphs"
    ],
    "answer": "The subject and the recipient's address",
    "explanation": "The **header** holds sender and recipient addresses and descriptive information such as the subject; the paragraphs form the body."
  },
  {
    "question": "Over which port does a mail client submit a finished message to the SMTP server?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TCP port 21",
      "TCP port 69",
      "TCP port 515",
      "TCP port 25"
    ],
    "answer": "TCP port 25",
    "explanation": "For mail submission the client uses **SMTP on TCP port 25**."
  },
  {
    "question": "A user whose address is at the domain college.example sends mail to ravi@library.example. Why is the message forwarded to a Mail Transfer Agent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The recipient's domain name differs from the sender's domain name",
      "The recipient has to log in before the message can be sent out",
      "The message must be composed again before it can leave the sender",
      "The recipient's username differs from the sender's own username"
    ],
    "answer": "The recipient's domain name differs from the sender's domain name",
    "explanation": "When the recipient's **domain differs** from the sender's, the message is forwarded to the MTA, which looks for the destination domain."
  },
  {
    "question": "A server stores files only for authorised clients. When a request arrives, it knows the client's IP address and must find the matching name to check its approved list. Which division of the domain name space serves this query?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Generic domain",
      "Second-level domain",
      "Country domain",
      "Inverse domain"
    ],
    "answer": "Inverse domain",
    "explanation": "The **inverse domain** is used to map an address back to a name, which the server needs to check the client against its list."
  },
  {
    "question": "HTTP and FTP both move files, yet HTTP is considered easier to use. What accounts for this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP stores each file and forwards it to the client later",
      "HTTP uses one data connection and no control connection",
      "HTTP keeps a record of every request the client has made",
      "HTTP uses two data connections and one control connection"
    ],
    "answer": "HTTP uses one data connection and no control connection",
    "explanation": "HTTP **uses just one connection** to transport data and has no separate control connection."
  },
  {
    "question": "HTTP resembles SMTP because both transfer data between a client and a server. How do their messages differ in the way they are handled?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP messages carry only plain text; SMTP messages carry any data type",
      "HTTP messages need a control connection; SMTP messages need no server",
      "HTTP messages are stored and sent; SMTP messages are delivered quickly",
      "HTTP messages are delivered quickly; SMTP messages are stored and sent"
    ],
    "answer": "HTTP messages are delivered quickly; SMTP messages are stored and sent",
    "explanation": "HTTP communications are **delivered quickly**, whereas SMTP messages are saved first and then sent."
  },
  {
    "question": "A user opens a product page and then a second page on the same site. The server, using plain HTTP alone, keeps nothing about the first request when the second arrives. Which property of HTTP explains this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is a media neutral protocol",
      "It is a stateless protocol",
      "It is an encrypting protocol",
      "It is a store-and-forward protocol"
    ],
    "answer": "It is a stateless protocol",
    "explanation": "HTTP is **stateless**: neither client nor server keeps track of information between web page requests."
  },
  {
    "question": "HTTP is media neutral, so many kinds of data can be sent over it. What must the client and server do for this to work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Define the content type in the MIME-type header",
      "Open a separate control connection for each type",
      "Convert every file to plain text before sending it",
      "Agree on a different port number for each type"
    ],
    "answer": "Define the content type in the MIME-type header",
    "explanation": "Any data can be transferred if both sides know how to handle it, and both must define the **content type in the MIME-type header**."
  },
  {
    "question": "A customer submits a credit card number to an online shop whose address begins with https://, and an attacker intercepts the traffic. What does the attacker obtain?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The card number in readable plain text",
      "A copy of the site's web pages in HTML",
      "Encrypted data that is unrecognisable",
      "Only the card number, without the headers"
    ],
    "answer": "Encrypted data that is unrecognisable",
    "explanation": "**HTTPS** encrypts the data using SSL, so intercepted data would be unrecognisable."
  },
  {
    "question": "A web server at www.example.com listens on port 8080, and the file index.html is in its docs directory. Which URL is correctly formed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "http://www.example.com/docs/index.html:8080",
      "http://www.example.com:8080/docs/index.html",
      "http://8080:www.example.com/docs/index.html",
      "http://www.example.com/docs:8080/index.html"
    ],
    "answer": "http://www.example.com:8080/docs/index.html",
    "explanation": "When a port number is used, it is placed **between the host and the path** and separated from the host by a colon."
  },
  {
    "question": "A studio wants an archive copy of a recording that retains as much of the original file's integrity as possible, and storage space is not a concern. Which kind of format suits this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A lossy format with a reduced frame rate",
      "A lossless format, despite its larger file size",
      "A lossless format, because it limits the colours used",
      "A lossy format, because it removes part of the data"
    ],
    "answer": "A lossless format, despite its larger file size",
    "explanation": "**Lossless** formats capture more of the original file's integrity at the cost of larger files, whereas lossy formats discard part of the data."
  },
  {
    "question": "When a web server sends a page to a browser, what is TCP's part in the exchange?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Defining the content and formatting of the requests and the responses",
      "Breaking HTTP communications into segments and controlling the rate of sending",
      "Converting the host name typed by the user into a numerical address",
      "Encapsulating segments into packets and choosing the path to the destination"
    ],
    "answer": "Breaking HTTP communications into segments and controlling the rate of sending",
    "explanation": "**TCP** splits HTTP communications into segments and limits the amount and speed of messages sent between server and client; HTTP defines their format."
  },
  {
    "question": "An employee reads mail on an office PC, a laptop and a phone, and wants every device to show the same up-to-date mailbox. Which mail access protocol should be configured?",
    "codeBlock": "",
    "language": "",
    "options": [
      "POP3",
      "IMAP",
      "SNMP",
      "SMTP"
    ],
    "answer": "IMAP",
    "explanation": "**IMAP** syncs the server and client inboxes, keeping mail up to date on all devices, whereas POP3 sends everything to the client and empties the server."
  },
  {
    "question": "Which TCP port does IMAP use for secure and encrypted communication?",
    "codeBlock": "",
    "language": "",
    "options": [
      "995",
      "465",
      "993",
      "143"
    ],
    "answer": "993",
    "explanation": "IMAP uses TCP port **993** for secure communication; 995 is the secure port of POP3 and 143 is the ordinary IMAP port."
  },
  {
    "question": "A mail client is to send mail securely using TLS. Which TCP port does SMTP use for this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "25",
      "995",
      "587",
      "465"
    ],
    "answer": "587",
    "explanation": "SMTP uses TCP port **587 with TLS**; port 465 is used with SSL and port 25 for upfront communication."
  },
  {
    "question": "An administrator manages routers remotely with Telnet and wants to move to its secure version. Which service and server port should be used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "SSH on TCP port 23",
      "TFTP on UDP port 69",
      "SNMP on UDP port 162",
      "SSH on TCP port 22"
    ],
    "answer": "SSH on TCP port 22",
    "explanation": "**SSH** is the secure version of Telnet and uses TCP port 22, while the Telnet server uses port 23."
  },
  {
    "question": "How does SFTP provide a secure alternative to ordinary FTP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It transfers files over UDP with less overhead",
      "It uses the two ordinary FTP ports with a password",
      "It transfers files over an SSH connection",
      "It relays each file through an SMTP mail server"
    ],
    "answer": "It transfers files over an SSH connection",
    "explanation": "FTP is not safe, and **SFTP** uses SSH on TCP port 22 for secure connections."
  },
  {
    "question": "A client's browser requests a page from a web server using ordinary HTTP. How are the TCP port numbers of this socket chosen on the client's side?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A random dynamic source port and destination port 80",
      "Source port 53 and destination port 8080 by default",
      "Port 80 as both the source and the destination port",
      "Source port 80 and a random dynamic destination port"
    ],
    "answer": "A random dynamic source port and destination port 80",
    "explanation": "The client's transport layer picks a **random dynamic port as the source** and uses port 80, the HTTP service, as the destination."
  },
  {
    "question": "Why is UDP useful to DNS, even though DNS can also use TCP on the same port number when needed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its encryption protects every query from being read by others",
      "Its minimal overhead lets many client requests be served fast",
      "Its separate control connection keeps queries in order",
      "Its connection setup guarantees that each reply arrives"
    ],
    "answer": "Its minimal overhead lets many client requests be served fast",
    "explanation": "Because of **UDP's minimal overhead**, DNS can serve many client requests quickly, and it can use TCP on port 53 when required."
  },
  {
    "question": "In the name mail.ccnahub.com, which domain level does the sub-domain mail represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inverse level",
      "Third level",
      "Second level",
      "Top level"
    ],
    "answer": "Third level",
    "explanation": "In this name .com is the top level, ccnahub.com the second level, and a sub-domain such as **mail** forms the third level."
  },
  {
    "question": "A host has an IP datagram ready. The IP address must now be translated into a physical address and the datagram placed into a frame. Which TCP/IP layer does this work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Internet layer",
      "Application layer",
      "Network Access layer",
      "Host-to-Host layer"
    ],
    "answer": "Network Access layer",
    "explanation": "The **Network Access layer** encapsulates IP datagrams into frames and translates IP addresses into physical addresses."
  },
  {
    "question": "Which statement correctly relates the TCP/IP model to the OSI model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TCP/IP came earlier and uses the same seven layers",
      "TCP/IP came earlier and has a distinct architecture",
      "TCP/IP came later and condenses OSI into five layers",
      "TCP/IP came later and copies the OSI architecture"
    ],
    "answer": "TCP/IP came earlier and has a distinct architecture",
    "explanation": "The two are thought to be comparable, but they have **distinct architectures** and TCP/IP was introduced before the OSI model."
  },
  {
    "question": "A software company wants to register a port number for its new inventory service, without using the well-known range. Which number is suitable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "55000",
      "990",
      "587",
      "5500"
    ],
    "answer": "5500",
    "explanation": "**Registered ports** run from 1024 to 49151, so 5500 qualifies. 587 and 990 are well-known ports and 55000 lies above the registered range."
  },
  {
    "question": "A firewall must let staff download their mail with POP3, but only over an SSL-encrypted connection. Which TCP port should be opened?",
    "codeBlock": "",
    "language": "",
    "options": [
      "110",
      "993",
      "465",
      "995"
    ],
    "answer": "995",
    "explanation": "**Port 995** is POP3 over SSL. Port 110 is ordinary POP3, 993 is IMAP4 over SSL and 465 is listed for SMTP over SSL."
  },
  {
    "question": "The clocks on several servers have drifted apart, and the administrator must permit time synchronisation traffic through a filter. Which rule is needed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Allow UDP port 123",
      "Allow UDP port 520",
      "Allow TCP port 179",
      "Allow UDP port 514"
    ],
    "answer": "Allow UDP port 123",
    "explanation": "**NTP**, used for time synchronisation, runs on UDP port 123. UDP 514 is syslog, UDP 520 is RIP and TCP 179 is BGP."
  },
  {
    "question": "Port 514 is listed for the rsh protocol under TCP and for the syslog protocol under UDP. What does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "One port number can serve different services under TCP and UDP",
      "A port number is reserved for one service across both transports",
      "Port numbers below 1023 apply to UDP services but not TCP",
      "TCP and UDP must always share the service on a port number"
    ],
    "answer": "One port number can serve different services under TCP and UDP",
    "explanation": "The table lists **TCP 514** and **UDP 514** separately with unrelated services, so the transport protocol matters along with the number."
  },
  {
    "question": "Two services exchange payment messages that need guaranteed delivery, acknowledgements and retries. Which interaction mechanism should be chosen?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A direct programmatic interface call",
      "A plain in-memory VM queue",
      "A full-fledged JMS queue",
      "A UDP socket without handshaking"
    ],
    "answer": "A full-fledged JMS queue",
    "explanation": "A **JMS queue** offers guaranteed delivery, acknowledgements and retries. An in-memory queue is chosen for speed."
  },
  {
    "question": "Why does placing an intermediate queue between two services reduce their coupling?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It forces them to complete every exchange synchronously",
      "It isolates them from each other's programmatic interfaces",
      "It limits both of them to a single message type",
      "It lets each one compile against the other's classes"
    ],
    "answer": "It isolates them from each other's programmatic interfaces",
    "explanation": "With a queue as the point of contact, services are **decoupled** from implementation concerns such as each other's programmatic interfaces."
  },
  {
    "question": "Why is UDP described as a connectionless protocol?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No error checking is applied to the segment",
      "No handshake precedes the sending of a segment",
      "No port numbers are placed in the segment header",
      "No IP datagram is used to carry the segment"
    ],
    "answer": "No handshake precedes the sending of a segment",
    "explanation": "UDP needs **no handshaking** between the sending and receiving transport entities before a segment is transferred."
  },
  {
    "question": "What does UDP add to the service provided by IP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Connection set-up and ordered delivery",
      "Acknowledgements and retransmission of lost segments",
      "Congestion control and minimal flow control",
      "Multiplexing/demultiplexing and minimal error checking"
    ],
    "answer": "Multiplexing/demultiplexing and minimal error checking",
    "explanation": "UDP adds nothing to IP except the **multiplexing/demultiplexing** function and some minimal error checking."
  },
  {
    "question": "A host's DNS program sends a query over UDP, and the reply is lost in the network. What can happen next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The network layer holds the query until a reply returns",
      "UDP retransmits the query when no acknowledgement arrives",
      "UDP reopens the connection and resends from its buffer",
      "The DNS program retries or reports that no reply came"
    ],
    "answer": "The DNS program retries or reports that no reply came",
    "explanation": "UDP gives no recovery, so the **DNS program itself** either retries the query or tells the calling program it cannot get a response."
  },
  {
    "question": "RIP sends its routing table updates over UDP. Why is the loss of one update acceptable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The IP layer guarantees a second copy",
      "UDP resends it after a timeout expires",
      "A newer periodic update soon replaces it",
      "Routers acknowledge it before using it"
    ],
    "answer": "A newer periodic update soon replaces it",
    "explanation": "RIP updates are sent **regularly**, so a lost update is superseded by a more current one."
  },
  {
    "question": "A developer is building an internet phone application that can tolerate a few lost packets but suffers when the sending rate is throttled. Which choice and reason fit best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "UDP, because it retransmits lost packets quickly",
      "UDP, because it applies no congestion control",
      "TCP, because it avoids connection set-up delay",
      "TCP, because it applies congestion control"
    ],
    "answer": "UDP, because it applies no congestion control",
    "explanation": "TCP's **congestion control** hurts real-time applications, and modest loss is tolerable, so developers may opt for UDP."
  },
  {
    "question": "A programmer wants reliable data transfer but does not want to be limited by TCP's congestion-control sending rate. What approach is available?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Use TCP and omit the handshake so that congestion control is skipped",
      "Use UDP and build acknowledgements and retransmission into the application",
      "Use UDP and switch on its built-in acknowledgement and retransmission",
      "Use IP and rely on its best-effort delivery to recover lost datagrams"
    ],
    "answer": "Use UDP and build acknowledgements and retransmission into the application",
    "explanation": "An application can add **reliability itself** on top of UDP, avoiding TCP's rate limits, although this is difficult to develop."
  },
  {
    "question": "A UDP segment is handed to the network layer on the sending host. How is it treated from there?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is put in an IP datagram and delivered with a guarantee",
      "It is put in an IP datagram and delivered on a best-effort basis",
      "It is given new port numbers and delivered over a virtual circuit",
      "It is held until the receiving host completes a handshake"
    ],
    "answer": "It is put in an IP datagram and delivered on a best-effort basis",
    "explanation": "The network layer encapsulates the segment in an **IP datagram** and makes a best-effort attempt to deliver it."
  },
  {
    "question": "Two UDP segments come from different hosts and different source ports, but carry the same destination IP address and destination port number. Where are they delivered?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each goes to a separate socket for its source port",
      "Each goes to a separate socket for its source host",
      "The first is delivered and the second is refused",
      "Both go to the same socket"
    ],
    "answer": "Both go to the same socket",
    "explanation": "A UDP socket is identified completely by the **two-tuple** of destination IP address and destination port, so the source does not select the socket."
  },
  {
    "question": "Host B receives a UDP segment with source port 6000 and destination port 9000, and wants to reply. Which destination port should the reply carry?",
    "codeBlock": "",
    "language": "",
    "options": [
      "9001",
      "6001",
      "6000",
      "9000"
    ],
    "answer": "6000",
    "explanation": "The sender's source port serves as the **return address**, so the reply is addressed to port 6000."
  },
  {
    "question": "Why might data units sent with a connectionless protocol arrive out of order?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each is routed independently and may take a different path",
      "All follow one virtual circuit that reorders them",
      "All are held in a buffer until the connection is released",
      "Each waits for the previous one to be acknowledged"
    ],
    "answer": "Each is routed independently and may take a different path",
    "explanation": "Every unit carries its own routing information and travels **independently**, possibly along different paths."
  },
  {
    "question": "A connection is being closed with orderly release while some data is still waiting in the buffer. What happens to that data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is kept for use by the next connection",
      "It is transferred before the connection closes",
      "It is discarded as soon as closing begins",
      "It is sent later as separate connectionless datagrams"
    ],
    "answer": "It is transferred before the connection closes",
    "explanation": "With **orderly release**, any data left in the buffer is transferred before the connection is closed."
  },
  {
    "question": "A receiver advertises plenty of free buffer space, yet TCP still limits how much the sender may transmit. What explains this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The receiver's advertised space is ignored once data starts flowing",
      "The network also determines the size of the sender's window",
      "The destination port number limits the amount of data in transit",
      "The sender's window is fixed when the connection is first set up"
    ],
    "answer": "The network also determines the size of the sender's window",
    "explanation": "The sender's window depends on the **network** as well as the receiver: if the network cannot carry data as fast as it is created, the sender must slow down."
  },
  {
    "question": "A TCP sender is in the congestion avoidance phase with cwnd = 20. If four more round-trip times pass without congestion, what is cwnd?",
    "codeBlock": "",
    "language": "",
    "options": [
      "24",
      "320",
      "80",
      "21"
    ],
    "answer": "24",
    "explanation": "Congestion avoidance is **additive**: cwnd = cwnd + 1 after each RTT, so four RTTs take 20 to 24."
  },
  {
    "question": "A TCP sender's congestion window is 24 when its retransmission timer expires. What does the congestion policy do next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sets ssthresh to 12, sets cwnd to 12 and avoids congestion",
      "Sets ssthresh to 1, sets cwnd to 12 and avoids congestion",
      "Sets ssthresh to 12, sets cwnd to 1 and restarts slow start",
      "Sets ssthresh to 24, sets cwnd to 1 and restarts slow start"
    ],
    "answer": "Sets ssthresh to 12, sets cwnd to 1 and restarts slow start",
    "explanation": "On a **timeout**, ssthresh becomes half the current window, cwnd is set to 1 and slow start begins again."
  },
  {
    "question": "With a congestion window of 30, a TCP sender receives three duplicate acknowledgements. Which values and phase follow?",
    "codeBlock": "",
    "language": "",
    "options": [
      "ssthresh = 15, cwnd = 1, slow start",
      "ssthresh = 15, cwnd = 30, slow start",
      "ssthresh = 15, cwnd = 15, congestion avoidance",
      "ssthresh = 30, cwnd = 15, congestion avoidance"
    ],
    "answer": "ssthresh = 15, cwnd = 15, congestion avoidance",
    "explanation": "After **three duplicate ACKs**, ssthresh is halved, cwnd is set equal to ssthresh and congestion avoidance begins."
  },
  {
    "question": "Why does TCP react more severely to a retransmission timeout than to three duplicate acknowledgements?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Duplicate acknowledgements occur only before the threshold is reached",
      "A timeout indicates a considerably higher likelihood of congestion",
      "A timeout shows that the receiver has advertised a window of zero",
      "Duplicate acknowledgements show that no segment needs to be resent"
    ],
    "answer": "A timeout indicates a considerably higher likelihood of congestion",
    "explanation": "Congestion is **considerably likely** after a timeout but less likely when three duplicate ACKs arrive, so only the timeout drops cwnd to 1."
  },
  {
    "question": "What gives a TCP sender reason to believe that congestion has occurred in the network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It finds that a segment has to be retransmitted",
      "It reaches the slow start threshold value",
      "It finds the congestion window growing additively",
      "It receives the first acknowledgement for a segment"
    ],
    "answer": "It finds that a segment has to be retransmitted",
    "explanation": "Only the need to **retransmit a segment** leads the sender to infer congestion, since the lost packet is thought to have been dropped by a router."
  },
  {
    "question": "In a multi-hop ad hoc wireless network, a flow's throughput falls although only nearby links have become busier. What is the cause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routers on the path running their own transport layer protocols",
      "Port numbers shared between the flows of neighbouring nodes",
      "A completely decoupled transport layer that discards nearby traffic",
      "Induced traffic arising from the broadcast, contention-based channel"
    ],
    "answer": "Induced traffic arising from the broadcast, contention-based channel",
    "explanation": "**Induced traffic** is traffic on a link caused by activity on nearby links, owing to the broadcast channel and location-dependent contention, and it affects transport throughput."
  },
  {
    "question": "Why can a transport protocol for ad hoc wireless networks perform better if it handles congestion control separately from reliability and flow control?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Separating them removes the need for any additional control messages",
      "Congestion can be local, while reliability and flow control are end-to-end",
      "Congestion is end-to-end, while reliability and flow control are local",
      "Separating them lets every node ignore its power and bandwidth limits"
    ],
    "answer": "Congestion can be local, while reliability and flow control are end-to-end",
    "explanation": "**Congestion** can be a local matter at one intermediate link, whereas reliability and flow control concern the two ends; separation should still keep extra control overhead low."
  },
  {
    "question": "In an ad hoc wireless network, a packet is lost because an intermediate node moved and broke the route. A traditional transport protocol detects the loss. What is the risk?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It may wrongly treat the loss as a sign of network congestion",
      "It may wrongly treat the loss as a full buffer at the receiver",
      "It may wrongly treat the loss as a change of destination port",
      "It may wrongly treat the loss as a request to close the connection"
    ],
    "answer": "It may wrongly treat the loss as a sign of network congestion",
    "explanation": "Packet loss and timeout are unreliable congestion signals here, because losses also come from **route breaks**, channel errors, collisions and node failure."
  },
  {
    "question": "What design feature helps a transport protocol adapt to the changing environment of an ad hoc wireless network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cross-layer interaction with the network and MAC layers",
      "Reliance on retransmission timeouts as the only signal",
      "Complete separation from the network and MAC layers",
      "Moving the transport protocol into intermediate routers"
    ],
    "answer": "Cross-layer interaction with the network and MAC layers",
    "explanation": "Unlike wired networks, where lower tiers are almost totally separated, ad hoc networks need **cross-layer interaction** so the transport layer can adapt."
  },
  {
    "question": "By the usual TCP/IP convention, what does the Class B address 150.20.0.0, with a host number of zero, refer to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A multicast group on network 150.20",
      "The network 150.20 itself",
      "The local loopback interface",
      "The first host on network 150.20"
    ],
    "answer": "The network 150.20 itself",
    "explanation": "A **host number of 0** is used by convention to refer to the network itself."
  },
  {
    "question": "Using the classful first-octet ranges, which of these IP addresses belongs to Class A?",
    "codeBlock": "",
    "language": "",
    "options": [
      "100.25.4.9",
      "230.25.4.9",
      "150.25.4.9",
      "200.25.4.9"
    ],
    "answer": "100.25.4.9",
    "explanation": "A **Class A** address has a first octet from **1 to 126**, so 100.25.4.9 is Class A. 150 falls in the Class B range and 200 in the Class C range."
  },
  {
    "question": "A host has the classful address 150.10.20.30. How is this address divided?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Network part 150.10.20 and host part 30",
      "Network part 150 and host part 10.20.30",
      "Network part 150.10 and host part 20.30",
      "Network part 20.30 and host part 150.10"
    ],
    "answer": "Network part 150.10 and host part 20.30",
    "explanation": "A first octet of 150 lies in 128-191, so this is **Class B**: a 16-bit network address followed by a 16-bit host address."
  },
  {
    "question": "A small business will connect about 120 hosts in a single network and expects no large growth. Which address class is likely to be suitable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Class A",
      "Class C",
      "Class B",
      "Class D"
    ],
    "answer": "Class C",
    "explanation": "A **Class C** address suits a small business with fewer than 256 hosts; Class D is used for multicast."
  },
  {
    "question": "A company holds a single Internet network address but wants a separate logical network for each department. What does subnet addressing offer it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Departmental subnets inside, with one network address visible outside",
      "A separate official network address visible outside for each department",
      "Longer 64-bit addresses that make room for every department",
      "A single flat network in which local routing is no longer needed"
    ],
    "answer": "Departmental subnets inside, with one network address visible outside",
    "explanation": "**Subnet addressing** divides one network into logical subnets while outsiders see a single address, which saves network addresses and improves local routing."
  },
  {
    "question": "A host ANDs a destination address with its local subnet mask, then exclusive-ORs the result with the local interface's network address, and gets all zeros. What does the host conclude?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The destination lies outside every subnet the host is attached to",
      "The destination is directly reachable through that local interface",
      "The destination address is invalid and the packet is discarded",
      "The destination is a broadcast address for all linked networks"
    ],
    "answer": "The destination is directly reachable through that local interface",
    "explanation": "An **all-zero** result means the destination's network part matches the local one, so the target is presumed directly reachable."
  },
  {
    "question": "Two clients with different IP addresses each send TCP segments to port 80 of one web server over their established connections. How does the server handle them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It directs them to two different sockets using the source details",
      "It accepts one client and rejects the other until port 80 is free",
      "It moves the second client to a new well-known destination port",
      "It directs them to one socket because the destination port matches"
    ],
    "answer": "It directs them to two different sockets using the source details",
    "explanation": "A **TCP socket** is identified by four values, so segments differing in source IP address or source port go to distinct sockets."
  },
  {
    "question": "A busy web server serves many clients using only one process. How is this consistent with each client having its own connection socket?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The process creates a thread with a new connection socket per client",
      "The process reuses one connection socket for every client in turn",
      "The process switches the clients from TCP to UDP after connecting",
      "The process assigns each client a different server port number"
    ],
    "answer": "The process creates a thread with a new connection socket per client",
    "explanation": "Connection sockets and processes need not be **one-to-one**: a server can use one process and create a new thread with its own socket for each client."
  },
  {
    "question": "A browser makes five request/response exchanges with a server over non-persistent connections. How many TCP connections are made and terminated?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two",
      "One",
      "Five",
      "Ten"
    ],
    "answer": "Five",
    "explanation": "With **non-persistent** connections a new TCP connection is made and terminated for each request/response, so five exchanges need five."
  },
  {
    "question": "A sender transmits 10 messages per second and the receiver takes in 5 per second, with no flow control. Assuming none is dropped yet, how many messages are waiting in the receiver queue after 4 seconds?",
    "codeBlock": "",
    "language": "",
    "options": [
      "10",
      "40",
      "20",
      "5"
    ],
    "answer": "20",
    "explanation": "The queue grows by 10 - 5 = **5 messages per second**, giving 20 after four seconds."
  },
  {
    "question": "Why does TCP's reliable delivery make the absence of flow control especially harmful when a receiver is slow?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dropped segments are resent repeatedly, worsening the situation",
      "Dropped segments are forgotten, leaving gaps in the stream",
      "The receiver raises its sending rate to empty its own queue",
      "The connection switches to UDP and stops checking for errors"
    ],
    "answer": "Dropped segments are resent repeatedly, worsening the situation",
    "explanation": "Because TCP **retries lost segments**, a slow receiver that drops data would keep receiving resends, and conditions would deteriorate."
  },
  {
    "question": "During a transfer, host B sends host A a TCP segment whose window size is 0. What should host A do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Continue at half the rate until a timeout occurs",
      "Retransmit the last segment until host B replies",
      "Stop sending until a segment shows a nonzero window",
      "Close the connection and open a new one with host B"
    ],
    "answer": "Stop sending until a segment shows a nonzero window",
    "explanation": "A **window size of 0** means host B can accept no more, so A holds back until it receives a nonzero window."
  },
  {
    "question": "What is the most basic task that both UDP and TCP perform on top of IP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Setting up a connection before any data leaves the host",
      "Extending host-to-host delivery to process-to-process delivery",
      "Guaranteeing that all data arrives in the order it was sent",
      "Extending process-to-process delivery to hop-by-hop delivery"
    ],
    "answer": "Extending host-to-host delivery to process-to-process delivery",
    "explanation": "IP delivers between end systems; **transport-layer multiplexing and demultiplexing** extend this to the processes on them."
  },
  {
    "question": "Where are transport layer protocols implemented in a path from one host through several routers to another host?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In the sending host and first router",
      "In the routers along the path only",
      "In the two end systems only",
      "In both end systems and every router"
    ],
    "answer": "In the two end systems only",
    "explanation": "Transport protocols run in **end systems**; routers act only on the network-layer part of the datagram."
  },
  {
    "question": "Which three tools does TCP use to detect and correct errors?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Checksum, acknowledgement and time-out",
      "Acknowledgement, window size and port",
      "Sequence number, socket and time-out",
      "Checksum, port number and window size"
    ],
    "answer": "Checksum, acknowledgement and time-out",
    "explanation": "TCP error detection and repair rest on the **checksum**, **acknowledgement** and **time-out**."
  },
  {
    "question": "A TCP sender has segments 5, 6 and 7 sent but not acknowledged when its retransmission time-out expires. Which segment is retransmitted?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Segment 6",
      "Segment 7",
      "Segment 8",
      "Segment 5"
    ],
    "answer": "Segment 5",
    "explanation": "A single RTO timer covers all outstanding segments, and when it expires the **earliest outstanding segment** is resent."
  },
  {
    "question": "Segment 3 is delayed, and segments 4 and 5 reach a present-day TCP receiver first. What does the receiver usually do with segments 4 and 5?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Returns them to the sender to be renumbered and sent once more",
      "Discards them so that segments 3, 4 and 5 must all be sent again",
      "Passes them to the process at once and delivers segment 3 later",
      "Holds them and delivers nothing past the gap until segment 3 arrives"
    ],
    "answer": "Holds them and delivers nothing past the gap until segment 3 arrives",
    "explanation": "Modern implementations **store out-of-order segments** but do not give them to the process until the missing one arrives."
  },
  {
    "question": "An ACK-only segment from a TCP receiver is lost. Why is that particular segment not retransmitted?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Segments that carry acknowledgements have no header fields",
      "The IP layer guarantees that acknowledgements are delivered",
      "Segments that use no sequence numbers are not retransmitted",
      "A lost segment is resent only after three further ACK losses"
    ],
    "answer": "Segments that use no sequence numbers are not retransmitted",
    "explanation": "A pure **ACK** consumes no sequence number, and such segments are not retransmitted."
  },
  {
    "question": "The transport layer collects data chunks from several sockets at the source host, adds header information to form segments and passes them to the network layer. What is this task called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Demultiplexing",
      "Multiplexing",
      "Flow control",
      "Error control"
    ],
    "answer": "Multiplexing",
    "explanation": "**Multiplexing** gathers data from different sockets, encapsulates it into segments and hands them to the network layer."
  },
  {
    "question": "A transport protocol numbers its segments so that the receiver can pass them to the application in the order sent. Which side effect can this cause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Broadcast flooding",
      "Head-of-line blocking",
      "Loss of port numbers",
      "Receive buffer underrun"
    ],
    "answer": "Head-of-line blocking",
    "explanation": "Delivering segments strictly **in order** by segment numbering can cause **head-of-line blocking**."
  },
  {
    "question": "A user logs in to a server with an FTP client and downloads three files one after another before quitting. What is true of the control connection during this time?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is opened afresh for each file",
      "It stays open for the whole session",
      "It carries the contents of each file",
      "It closes once the login is complete"
    ],
    "answer": "It stays open for the whole session",
    "explanation": "The **control connection** remains open throughout the interactive FTP session; file contents travel on the separate data connection."
  },
  {
    "question": "An office is checking whether FTP alone can meet its file-handling needs. Which of these needs can FTP NOT meet?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Moving picture files as well as ASCII text files",
      "Delivering one file to many recipients at once",
      "Letting staff send files back to the same server",
      "Exchanging files between unlike operating systems"
    ],
    "answer": "Delivering one file to many recipients at once",
    "explanation": "FTP **does not send data to several recipients at the same time**, although it works across unlike systems, moves files in both directions and handles several file types."
  },
  {
    "question": "A web designer has finished the pages of a new site on her own PC. What is the typical role of FTP at this stage?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Copying the page files to the computer that will serve them",
      "Delivering the pages to visitors as their browsers request them",
      "Translating the site's domain name into the server's address",
      "Formatting the page files and linking them with hyperlinks"
    ],
    "answer": "Copying the page files to the computer that will serve them",
    "explanation": "FTP is mostly used to **transport web page files from their originator to the server** computer; serving pages to browsers is the work of HTTP."
  },
  {
    "question": "An FTP server demands a username and password before granting access. Why may this still fail to protect an account from someone monitoring the network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The password is checked only after the files have been sent",
      "The password itself crosses the network as readable text",
      "The username is accepted on the data link without a password",
      "The login is requested for uploads but skipped for downloads"
    ],
    "answer": "The password itself crosses the network as readable text",
    "explanation": "With ordinary FTP, **passwords and file contents are transferred in clear text**, so a listener can read them."
  },
  {
    "question": "Which of these tasks is a forward DNS lookup?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Obtaining the host name that belongs to 132.147.165.50",
      "Checking which name is held by a visiting client's address",
      "Turning the address in a server's access record into a name",
      "Obtaining the IP address for ftp.EduSoft.com"
    ],
    "answer": "Obtaining the IP address for ftp.EduSoft.com",
    "explanation": "A **forward lookup** starts with a name and returns an IP address; the other tasks start with an address and are reverse lookups."
  },
  {
    "question": "A website's domain name ends in a two-character abbreviation instead of a three-character organisational one. To which division of the domain name space does it belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Country domain",
      "Third-level domain",
      "Generic domain",
      "Inverse domain"
    ],
    "answer": "Country domain",
    "explanation": "A **country domain** uses two-character abbreviations, whereas generic domains use three-character organisational ones."
  },
  {
    "question": "An administrator already uses SNMP to collect status reports from network devices. What else does SNMP allow the administrator to do with them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Copy new operating system images onto them",
      "Assign them IP addresses when they register",
      "Change settings that were defined beforehand",
      "Mount their file systems as if they were local"
    ],
    "answer": "Change settings that were defined beforehand",
    "explanation": "Besides reporting status, **SNMP** gives administrators a way to **change pre-defined settings**."
  },
  {
    "question": "A laptop joining an office network registers for an IP address, and the server that responds also offers it other information. Which protocol is at work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "DHCP",
      "SNMP",
      "DNS",
      "TFTP"
    ],
    "answer": "DHCP",
    "explanation": "With **DHCP**, a computer registers for an IP address with a DHCP server, which can also offer the host further information."
  },
  {
    "question": "Staff at many desks send documents to one shared output device in the office. Which protocol is designed to take these requests and process them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TFTP",
      "NFS",
      "SNMP",
      "LPD"
    ],
    "answer": "LPD",
    "explanation": "**LPD** is made for shared printers: it takes each request and processes it."
  },
  {
    "question": "Which statement correctly relates the World Wide Web to the internet?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The Web is the part of the internet that carries e-mail messages",
      "The internet is one of the services that runs on top of the Web",
      "The Web is a body of pages on servers reached over the internet",
      "The two are different names for the same set of linked pages"
    ],
    "answer": "The Web is a body of pages on servers reached over the internet",
    "explanation": "The **Web** is a collection of web pages held on web servers and **accessible through the internet**; activities such as e-mail use the internet without being the Web."
  },
  {
    "question": "A web page is travelling from a server to a browser using HTTP, TCP and IP. Which of these jobs is done by IP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dividing the web messages into segments",
      "Defining the format of requests and replies",
      "Choosing the path to the destination host",
      "Limiting the speed at which messages are sent"
    ],
    "answer": "Choosing the path to the destination host",
    "explanation": "**IP** puts TCP segments into packets, assigns addresses and **chooses the path**; message format belongs to HTTP, while segmenting and rate limiting belong to TCP."
  },
  {
    "question": "A gateway is to be identified by an endpoint identifier (EID). What kind of value serves as the EID?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A URL with its path",
      "An IPv4 or IPv6 address",
      "A registered port number",
      "A DNS domain name"
    ],
    "answer": "An IPv4 or IPv6 address",
    "explanation": "**Endpoint identifiers** are IPv4 or IPv6 addresses used to identify a network endpoint."
  }
];
