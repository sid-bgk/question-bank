import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Which application layer protocol uses separate control and data connections?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP",
      "SMTP",
      "FTP",
      "DNS"
    ],
    "answer": "FTP",
    "explanation": "FTP uses port 21 for control and port 20 for data transfer."
  },
  {
    "question": "Which protocol follows a store-and-forward mechanism for message delivery?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP",
      "SMTP",
      "FTP",
      "SNMP"
    ],
    "answer": "SMTP",
    "explanation": "SMTP stores mail temporarily and forwards it to the destination server."
  },
  {
    "question": "Which protocol translates domain names into IP addresses?",
    "codeBlock": "",
    "language": "",
    "options": [
      "DHCP",
      "ARP",
      "DNS",
      "HTTP"
    ],
    "answer": "DNS",
    "explanation": "DNS resolves human-readable domain names to numerical IP addresses."
  },
  {
    "question": "Which feature makes HTTP unsuitable for maintaining user sessions by default?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Connection-oriented design",
      "Statelessness",
      "Encryption",
      "High overhead"
    ],
    "answer": "Statelessness",
    "explanation": "HTTP does not retain client information between requests."
  },
  {
    "question": "Which protocol secures web communication using SSL/TLS?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP",
      "FTP",
      "HTTPS",
      "SMTP"
    ],
    "answer": "HTTPS",
    "explanation": "HTTPS encrypts HTTP data using SSL/TLS."
  },
  {
    "question": "Which organization manages and standardizes web technologies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IANA",
      "ISO",
      "W3C",
      "IEEE"
    ],
    "answer": "W3C",
    "explanation": "W3C is responsible for standardizing web technologies."
  },
  {
    "question": "Which application layer service enables real-time audio and video delivery?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "Streaming",
      "SMTP",
      "DNS"
    ],
    "answer": "Streaming",
    "explanation": "Streaming delivers media content continuously without full download."
  },
  {
    "question": "Which codec type removes some data to reduce file size?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lossless",
      "Lossy",
      "Encrypted",
      "Symmetric"
    ],
    "answer": "Lossy",
    "explanation": "Lossy codecs discard non-essential data to save bandwidth."
  },
  {
    "question": "Which transport layer protocol is connectionless?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TCP",
      "UDP",
      "HTTP",
      "SMTP"
    ],
    "answer": "UDP",
    "explanation": "UDP sends data without establishing a connection."
  },
  {
    "question": "Which transport layer protocol provides reliable and ordered delivery?",
    "codeBlock": "",
    "language": "",
    "options": [
      "UDP",
      "IP",
      "TCP",
      "DNS"
    ],
    "answer": "TCP",
    "explanation": "TCP ensures reliable, ordered, and error-free delivery."
  },
  {
    "question": "Which mechanism is used by TCP to establish a connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two-way handshake",
      "Polling",
      "Three-way handshake",
      "Broadcast"
    ],
    "answer": "Three-way handshake",
    "explanation": "TCP establishes a connection using a three-way handshake."
  },
  {
    "question": "Which field in the TCP header supports flow control?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sequence number",
      "Acknowledgement number",
      "Window size",
      "Checksum"
    ],
    "answer": "Window size",
    "explanation": "Window size specifies how much data the receiver can accept."
  },
  {
    "question": "Which TCP phase increases the congestion window exponentially?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Congestion avoidance",
      "Slow start",
      "Fast recovery",
      "Timeout"
    ],
    "answer": "Slow start",
    "explanation": "Slow start increases the congestion window exponentially."
  },
  {
    "question": "Which TCP event indicates mild congestion?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Timeout",
      "Checksum error",
      "Three duplicate ACKs",
      "Window size zero"
    ],
    "answer": "Three duplicate ACKs",
    "explanation": "Three duplicate ACKs indicate packet loss with moderate congestion."
  },
  {
    "question": "Which service allows multiple applications to share the network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routing",
      "Multiplexing",
      "Fragmentation",
      "Encryption"
    ],
    "answer": "Multiplexing",
    "explanation": "Multiplexing combines data from multiple applications."
  },
  {
    "question": "Which term refers to delivering received data to the correct application?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Segmentation",
      "Multiplexing",
      "Demultiplexing",
      "Encapsulation"
    ],
    "answer": "Demultiplexing",
    "explanation": "Demultiplexing forwards segments to the correct socket."
  },
  {
    "question": "Which four values uniquely identify a TCP connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Source IP and destination IP",
      "Source port and destination port",
      "Source IP, source port, destination IP, destination port",
      "MAC address and IP address"
    ],
    "answer": "Source IP, source port, destination IP, destination port",
    "explanation": "TCP connections are identified using a four-tuple."
  },
  {
    "question": "Which IP address is used for local loopback testing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0.0.0.0",
      "255.255.255.255",
      "127.0.0.1",
      "192.168.1.1"
    ],
    "answer": "127.0.0.1",
    "explanation": "127.0.0.1 allows a host to communicate with itself."
  },
  {
    "question": "Which transport layer mechanism detects corrupted segments?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Acknowledgement",
      "Checksum",
      "Window size",
      "Port number"
    ],
    "answer": "Checksum",
    "explanation": "Checksum verifies data integrity in transport segments."
  },
  {
    "question": "Which statement correctly differentiates flow control and congestion control?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both regulate router speed",
      "Flow control is end-to-end; congestion control is network-based",
      "Congestion control manages receiver buffers",
      "Flow control is handled by IP"
    ],
    "answer": "Flow control is end-to-end; congestion control is network-based",
    "explanation": "Flow control protects receivers, while congestion control protects the network."
  },
  {
    "question": "Which layer of the TCP/IP model provides communication protocols used by end-user applications such as FTP, SMTP, and DNS?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Transport Layer",
      "Network Layer",
      "Application Layer",
      "Data Link Layer"
    ],
    "answer": "Application Layer",
    "explanation": "The Application Layer supports end-user services and protocols like FTP, SMTP, DNS, and HTTP."
  },
  {
    "question": "Which of the following best describes the role of the Application Layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ensures error-free data transmission",
      "Controls hardware transmission",
      "Acts as an interface between user applications and the network",
      "Provides logical addressing"
    ],
    "answer": "Acts as an interface between user applications and the network",
    "explanation": "The Application Layer allows users to interact with network services through application protocols."
  },
  {
    "question": "Which protocol allows users to remotely log into another computer in a text-based interface?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "Telnet",
      "SMTP",
      "DNS"
    ],
    "answer": "Telnet",
    "explanation": "Telnet is an application layer protocol used for remote login via a command-line interface."
  },
  {
    "question": "Which ports are used by FTP for data transfer and control respectively?",
    "codeBlock": "",
    "language": "",
    "options": [
      "21 and 22",
      "20 and 21",
      "23 and 25",
      "69 and 80"
    ],
    "answer": "20 and 21",
    "explanation": "FTP uses port 21 for control commands and port 20 for data transfer."
  },
  {
    "question": "Which protocol is a simplified version of FTP and uses UDP port 69?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "SMTP",
      "TFTP",
      "NFS"
    ],
    "answer": "TFTP",
    "explanation": "TFTP (Trivial File Transfer Protocol) is a lightweight version of FTP using UDP port 69."
  },
  {
    "question": "Which Application Layer protocol follows a 'store and forward' mechanism for message delivery?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "SMTP",
      "HTTP",
      "DNS"
    ],
    "answer": "SMTP",
    "explanation": "SMTP uses a store-and-forward technique to deliver emails across networks."
  },
  {
    "question": "Which service converts domain names like www.abc.com into IP addresses?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP",
      "SMTP",
      "DNS",
      "DHCP"
    ],
    "answer": "DNS",
    "explanation": "DNS translates human-readable domain names into numerical IP addresses."
  },
  {
    "question": "Which of the following is NOT a feature of HTTP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Stateless protocol",
      "Connection-oriented communication",
      "Media-independent data transfer",
      "Client-server request-response model"
    ],
    "answer": "Connection-oriented communication",
    "explanation": "HTTP is a stateless and connectionless protocol."
  },
  {
    "question": "Which protocol secures HTTP communication using SSL encryption?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "SMTP",
      "HTTPS",
      "SNMP"
    ],
    "answer": "HTTPS",
    "explanation": "HTTPS encrypts HTTP data using SSL to ensure secure communication."
  },
  {
    "question": "Who is known as the 'Father of the World Wide Web'?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Vint Cerf",
      "Tim Berners-Lee",
      "Dennis Ritchie",
      "Robert Cailliau"
    ],
    "answer": "Tim Berners-Lee",
    "explanation": "Tim Berners-Lee invented the World Wide Web in 1989 while working at CERN."
  },
  {
    "question": "Which model divides tasks between service providers and service requesters in a network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Peer-to-peer model",
      "Client-server model",
      "Layered model",
      "Distributed database model"
    ],
    "answer": "Client-server model",
    "explanation": "In the client-server model, clients request services and servers provide them."
  },
  {
    "question": "In the client-server model, which component is responsible for fulfilling client requests?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Client",
      "Router",
      "Server",
      "Gateway"
    ],
    "answer": "Server",
    "explanation": "The server stores resources and responds to requests made by clients."
  },
  {
    "question": "Which mechanism allows communication between client and server processes using port numbers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Remote Procedure Call",
      "Sockets",
      "DNS resolution",
      "Packet switching"
    ],
    "answer": "Sockets",
    "explanation": "Sockets enable process-to-process communication using IP addresses and port numbers."
  },
  {
    "question": "Which step occurs first when a user enters a URL in a web browser?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP request is sent to server",
      "DNS resolves the domain name",
      "Web page is rendered",
      "TCP connection is terminated"
    ],
    "answer": "DNS resolves the domain name",
    "explanation": "The browser first contacts the DNS server to obtain the IP address of the web server."
  },
  {
    "question": "Which protocol allows remote computers to mount file systems as if they were local?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "NFS",
      "TFTP",
      "SMTP"
    ],
    "answer": "NFS",
    "explanation": "Network File System (NFS) enables remote file systems to be mounted locally."
  },
  {
    "question": "Which port number is used by the Network File System (NFS)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "21",
      "69",
      "2049",
      "515"
    ],
    "answer": "2049",
    "explanation": "NFS uses port number 2049 for file system communication."
  },
  {
    "question": "Which protocol is primarily used for managing and monitoring network devices?",
    "codeBlock": "",
    "language": "",
    "options": [
      "SMTP",
      "SNMP",
      "FTP",
      "HTTP"
    ],
    "answer": "SNMP",
    "explanation": "SNMP is used to monitor network devices and collect management information."
  },
  {
    "question": "Which ports are used by SNMP for communication and traps respectively?",
    "codeBlock": "",
    "language": "",
    "options": [
      "161 and 162",
      "25 and 110",
      "20 and 21",
      "80 and 443"
    ],
    "answer": "161 and 162",
    "explanation": "SNMP uses port 161 for requests and port 162 for traps."
  },
  {
    "question": "Which of the following best describes HTTP as a protocol?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Stateful and connection-oriented",
      "Stateless and connectionless",
      "Encrypted by default",
      "Used only for file transfer"
    ],
    "answer": "Stateless and connectionless",
    "explanation": "HTTP does not maintain session information and closes the connection after each request-response."
  },
  {
    "question": "Which component renders web pages using HTML, CSS, and JavaScript?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Web server",
      "DNS server",
      "Web browser",
      "Application server"
    ],
    "answer": "Web browser",
    "explanation": "The browser uses DOM, CSS interpreter, and JavaScript engine to render web pages."
  },
  {
    "question": "Which statement correctly defines a client in the client-server model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A system that permanently stores network data",
      "A remote computer that provides services",
      "A host that requests services from a server",
      "A device that routes packets between networks"
    ],
    "answer": "A host that requests services from a server",
    "explanation": "A client is a computer or process that requests services or resources from a server."
  },
  {
    "question": "Which entity resolves domain names into IP addresses during web communication?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Web browser",
      "DNS server",
      "HTTP server",
      "Application server"
    ],
    "answer": "DNS server",
    "explanation": "The DNS server converts domain names into corresponding IP addresses."
  },
  {
    "question": "Which of the following is an advantage of the client-server model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Clients share resources among themselves",
      "Decentralized data storage",
      "Centralized data management",
      "Eliminates security threats"
    ],
    "answer": "Centralized data management",
    "explanation": "Client-server architecture stores data centrally, simplifying management and recovery."
  },
  {
    "question": "Which of the following is a major drawback of the client-server model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lack of scalability",
      "Vulnerability to DoS attacks",
      "Inability to share files",
      "Absence of authentication"
    ],
    "answer": "Vulnerability to DoS attacks",
    "explanation": "Servers are common targets of Denial of Service (DoS) attacks."
  },
  {
    "question": "Which protocol uses MIME-like message formatting for data transmission?",
    "codeBlock": "",
    "language": "",
    "options": [
      "SMTP",
      "FTP",
      "HTTP",
      "SNMP"
    ],
    "answer": "HTTP",
    "explanation": "HTTP transmits data using a MIME-like format."
  },
  {
    "question": "Which protocol is media-independent and can transfer text, audio, and video?",
    "codeBlock": "",
    "language": "",
    "options": [
      "DNS",
      "HTTP",
      "SMTP",
      "TFTP"
    ],
    "answer": "HTTP",
    "explanation": "HTTP is media-independent as long as both client and server understand the content type."
  },
  {
    "question": "Which feature ensures that HTTP does not retain user session information?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Connection-oriented nature",
      "Statelessness",
      "Encryption",
      "Port independence"
    ],
    "answer": "Statelessness",
    "explanation": "HTTP does not store client information between requests, making it stateless."
  },
  {
    "question": "Which protocol encrypts data using SSL to ensure secure communication?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP",
      "FTP",
      "HTTPS",
      "SMTP"
    ],
    "answer": "HTTPS",
    "explanation": "HTTPS uses SSL to encrypt data exchanged between client and server."
  },
  {
    "question": "Which identifier uniquely specifies the location of a resource on the World Wide Web?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IP address",
      "MAC address",
      "URL",
      "Port number"
    ],
    "answer": "URL",
    "explanation": "A URL (Uniform Resource Locator) specifies the protocol, host, and path of a web resource."
  },
  {
    "question": "Which protocol, along with HTML and browsers, forms the foundation of the World Wide Web?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "SMTP",
      "HTTP",
      "SNMP"
    ],
    "answer": "HTTP",
    "explanation": "The World Wide Web is built using HTTP, HTML, and web browsers."
  },
  {
    "question": "Which organization is responsible for standardizing and promoting web technologies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IEEE",
      "W3C",
      "ISO",
      "IANA"
    ],
    "answer": "W3C",
    "explanation": "The World Wide Web Consortium (W3C), led by Tim Berners-Lee, develops web standards."
  },
  {
    "question": "Which three core technologies formed the foundation of the World Wide Web?",
    "codeBlock": "",
    "language": "",
    "options": [
      "HTTP, HTML, URL",
      "FTP, SMTP, DNS",
      "TCP, UDP, IP",
      "SSL, HTTPS, MIME"
    ],
    "answer": "HTTP, HTML, URL",
    "explanation": "The WWW is built on HyperText Transfer Protocol (HTTP), HyperText Markup Language (HTML), and URLs."
  },
  {
    "question": "Which component stores web pages and responds to browser requests?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Web browser",
      "DNS server",
      "Web server",
      "Application client"
    ],
    "answer": "Web server",
    "explanation": "Web servers host web pages and deliver them to clients using HTTP."
  },
  {
    "question": "Which application layer service enables continuous delivery of audio and video content?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "Streaming",
      "SMTP",
      "SNMP"
    ],
    "answer": "Streaming",
    "explanation": "Streaming allows real-time or on-demand delivery of audio and video without full download."
  },
  {
    "question": "Which factor allows streaming services to reduce file size while maintaining acceptable quality?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fragmentation",
      "Encryption",
      "Codecs",
      "Routing"
    ],
    "answer": "Codecs",
    "explanation": "Codecs compress and decompress media data to optimize streaming performance."
  },
  {
    "question": "Which type of codec removes some data to reduce file size?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lossless codec",
      "Symmetric codec",
      "Lossy codec",
      "Encrypted codec"
    ],
    "answer": "Lossy codec",
    "explanation": "Lossy codecs discard non-essential data to reduce bandwidth usage."
  },
  {
    "question": "Which protocol governs communication between a web browser and a web server?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FTP",
      "SMTP",
      "HTTP",
      "SNMP"
    ],
    "answer": "HTTP",
    "explanation": "HTTP defines request and response communication between browser and server."
  },
  {
    "question": "Which protocol works at the transport layer to support HTTP communication?",
    "codeBlock": "",
    "language": "",
    "options": [
      "UDP",
      "TCP",
      "IP",
      "ICMP"
    ],
    "answer": "TCP",
    "explanation": "TCP provides reliable transport for HTTP data exchange."
  },
  {
    "question": "Which service assigns IP addresses dynamically to hosts in a network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "DNS",
      "DHCP",
      "SNMP",
      "SMTP"
    ],
    "answer": "DHCP",
    "explanation": "DHCP automatically assigns IP addresses and configuration details to hosts."
  },
  {
    "question": "Which statement correctly differentiates internet and World Wide Web usage?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Internet and WWW are identical",
      "WWW provides network hardware",
      "Internet is infrastructure; WWW is a service over it",
      "WWW controls IP routing"
    ],
    "answer": "Internet is infrastructure; WWW is a service over it",
    "explanation": "The internet is the global network, while the WWW is a service that runs on top of it."
  },
  {
    "question": "Which layer of the TCP/IP model is responsible for logical communication between application processes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Network Layer",
      "Application Layer",
      "Transport Layer",
      "Internet Layer"
    ],
    "answer": "Transport Layer",
    "explanation": "The transport layer provides process-to-process logical communication between hosts."
  },
  {
    "question": "How many layers are there in the TCP/IP model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Seven",
      "Five",
      "Four",
      "Three"
    ],
    "answer": "Four",
    "explanation": "The TCP/IP model consists of four layers: Network Access, Internet, Transport, and Application."
  },
  {
    "question": "Which of the following is a connection-oriented transport layer protocol?",
    "codeBlock": "",
    "language": "",
    "options": [
      "UDP",
      "IP",
      "TCP",
      "ICMP"
    ],
    "answer": "TCP",
    "explanation": "TCP establishes a connection before data transmission and ensures reliable delivery."
  },
  {
    "question": "Which transport layer protocol is connectionless and provides minimal services?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TCP",
      "UDP",
      "HTTP",
      "FTP"
    ],
    "answer": "UDP",
    "explanation": "UDP is connectionless and offers only multiplexing and basic error checking."
  },
  {
    "question": "Which service is NOT provided by the transport layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Process-to-process delivery",
      "Flow control",
      "Routing",
      "Error control"
    ],
    "answer": "Routing",
    "explanation": "Routing is handled by the network layer, not the transport layer."
  },
  {
    "question": "Which identifier is used by the transport layer to distinguish between multiple applications?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IP address",
      "MAC address",
      "Port number",
      "Subnet mask"
    ],
    "answer": "Port number",
    "explanation": "Port numbers uniquely identify application processes on a host."
  },
  {
    "question": "What is the transport-layer packet called in TCP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Frame",
      "Datagram",
      "Segment",
      "Packet"
    ],
    "answer": "Segment",
    "explanation": "In TCP, the transport-layer packet is known as a segment."
  },
  {
    "question": "Which of the following best describes UDP reliability?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fully reliable",
      "Reliable with acknowledgements",
      "Unreliable and best-effort",
      "Encrypted by default"
    ],
    "answer": "Unreliable and best-effort",
    "explanation": "UDP does not guarantee delivery, order, or retransmission."
  },
  {
    "question": "Which transport layer function breaks application data into smaller units for transmission?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Encapsulation",
      "Segmentation",
      "Routing",
      "Address translation"
    ],
    "answer": "Segmentation",
    "explanation": "Segmentation divides large data into smaller segments before transmission."
  },
  {
    "question": "Which protocol provides congestion control as a service to applications?",
    "codeBlock": "",
    "language": "",
    "options": [
      "UDP",
      "IP",
      "TCP",
      "DNS"
    ],
    "answer": "TCP",
    "explanation": "TCP includes congestion control mechanisms to prevent network overload."
  },
  {
    "question": "Which concept is used to identify a specific process running on a host in the transport layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IP address",
      "MAC address",
      "Endpoint",
      "Port number"
    ],
    "answer": "Port number",
    "explanation": "Port numbers are used by the transport layer to identify specific application processes."
  },
  {
    "question": "What is an endpoint in the context of transport layer communication?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A physical network device",
      "A connecting point of a network service or application",
      "A routing table entry",
      "A firewall rule"
    ],
    "answer": "A connecting point of a network service or application",
    "explanation": "An endpoint acts as an access point through which applications communicate over a network."
  },
  {
    "question": "Which range of port numbers is classified as well-known ports?",
    "codeBlock": "",
    "language": "",
    "options": [
      "1024–49151",
      "49152–65535",
      "0–1023",
      "1000–2000"
    ],
    "answer": "0–1023",
    "explanation": "Well-known ports range from 0 to 1023 and are reserved for standard services."
  },
  {
    "question": "Which organization is responsible for assigning well-known port numbers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "ISO",
      "IEEE",
      "IANA",
      "W3C"
    ],
    "answer": "IANA",
    "explanation": "The Internet Assigned Numbers Authority (IANA) assigns port numbers and protocol identifiers."
  },
  {
    "question": "Which port number is used by HTTP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "21",
      "25",
      "80",
      "110"
    ],
    "answer": "80",
    "explanation": "HTTP uses TCP port 80 for web communication."
  },
  {
    "question": "Which port number is associated with HTTPS?",
    "codeBlock": "",
    "language": "",
    "options": [
      "443",
      "23",
      "53",
      "8080"
    ],
    "answer": "443",
    "explanation": "HTTPS uses TCP port 443 for secure web communication."
  },
  {
    "question": "Which protocol uses port numbers 67 and 68?",
    "codeBlock": "",
    "language": "",
    "options": [
      "DNS",
      "SMTP",
      "DHCP",
      "FTP"
    ],
    "answer": "DHCP",
    "explanation": "DHCP uses UDP ports 67 (server) and 68 (client)."
  },
  {
    "question": "Which transport layer protocol is preferred for DNS queries due to low overhead?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TCP",
      "UDP",
      "ICMP",
      "HTTP"
    ],
    "answer": "UDP",
    "explanation": "DNS typically uses UDP to avoid connection setup delays."
  },
  {
    "question": "Which type of port numbers are generally used by client applications?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Well-known ports",
      "Registered ports",
      "Dynamic (ephemeral) ports",
      "Reserved ports"
    ],
    "answer": "Dynamic (ephemeral) ports",
    "explanation": "Client applications usually use ports from the dynamic range (49152–65535)."
  },
  {
    "question": "Which of the following is an example of a registered port range?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0–1023",
      "1024–49151",
      "49152–65535",
      "1–255"
    ],
    "answer": "1024–49151",
    "explanation": "Registered ports are allocated for specific services and range from 1024 to 49151."
  },
  {
    "question": "Why is UDP referred to as a connectionless protocol?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It encrypts data before transmission",
      "It does not establish a connection before sending data",
      "It guarantees ordered delivery",
      "It uses acknowledgements for every packet"
    ],
    "answer": "It does not establish a connection before sending data",
    "explanation": "UDP sends data without performing any handshaking or connection setup."
  },
  {
    "question": "Which minimum services are provided by UDP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reliable delivery and congestion control",
      "Flow control and sequencing",
      "Multiplexing/demultiplexing and error checking",
      "Encryption and authentication"
    ],
    "answer": "Multiplexing/demultiplexing and error checking",
    "explanation": "UDP adds port numbers and checksum for basic error detection."
  },
  {
    "question": "Which field in the UDP header is used to deliver data to the correct application?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Checksum",
      "Length",
      "Destination port number",
      "Source IP address"
    ],
    "answer": "Destination port number",
    "explanation": "The destination port identifies the receiving application process."
  },
  {
    "question": "Which application layer protocol commonly uses UDP to avoid connection setup delay?",
    "codeBlock": "",
    "language": "",
    "options": [
      "SMTP",
      "HTTP",
      "DNS",
      "FTP"
    ],
    "answer": "DNS",
    "explanation": "DNS typically uses UDP to reduce latency caused by TCP connection establishment."
  },
  {
    "question": "Why is UDP suitable for multimedia applications like video streaming?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It guarantees zero packet loss",
      "It provides encryption by default",
      "It avoids congestion control delays",
      "It ensures in-order delivery"
    ],
    "answer": "It avoids congestion control delays",
    "explanation": "UDP does not impose congestion control, making it suitable for real-time media."
  },
  {
    "question": "Which routing protocol uses UDP because lost updates are replaced by newer ones?",
    "codeBlock": "",
    "language": "",
    "options": [
      "OSPF",
      "BGP",
      "RIP",
      "EIGRP"
    ],
    "answer": "RIP",
    "explanation": "RIP periodically sends updates, so lost packets are not critical."
  },
  {
    "question": "What is multiplexing in the transport layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Combining data from multiple applications into one stream",
      "Breaking packets into frames",
      "Routing packets through multiple paths",
      "Encrypting transport segments"
    ],
    "answer": "Combining data from multiple applications into one stream",
    "explanation": "Multiplexing allows multiple application data streams to share the network."
  },
  {
    "question": "What is demultiplexing in the transport layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Delivering received segments to the correct socket",
      "Splitting IP addresses",
      "Fragmenting packets",
      "Encoding application data"
    ],
    "answer": "Delivering received segments to the correct socket",
    "explanation": "Demultiplexing uses port numbers to deliver data to the right application."
  },
  {
    "question": "Which tuple uniquely identifies a UDP socket?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Source IP and source port",
      "Destination IP and destination port",
      "Source MAC and destination MAC",
      "IP address and protocol number"
    ],
    "answer": "Destination IP and destination port",
    "explanation": "A UDP socket is identified by destination IP address and destination port number."
  },
  {
    "question": "Which drawback of UDP can lead to network congestion?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Lack of segmentation",
      "Absence of congestion control",
      "Large header size",
      "Slow transmission rate"
    ],
    "answer": "Absence of congestion control",
    "explanation": "UDP does not regulate traffic flow, which may cause congestion."
  },
  {
    "question": "Why is TCP classified as a connection-oriented protocol?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It sends data without acknowledgements",
      "It establishes a logical connection before data transfer",
      "It does not use port numbers",
      "It avoids retransmission"
    ],
    "answer": "It establishes a logical connection before data transfer",
    "explanation": "TCP requires a connection setup between sender and receiver before data exchange."
  },
  {
    "question": "Which mechanism is used by TCP to establish a connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two-way handshake",
      "Four-way handshake",
      "Three-way handshake",
      "Polling mechanism"
    ],
    "answer": "Three-way handshake",
    "explanation": "TCP establishes a connection using a three-way handshake between client and server."
  },
  {
    "question": "Which transport layer service ensures that data is delivered in the same order as sent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Flow control",
      "Sequencing",
      "Congestion control",
      "Multiplexing"
    ],
    "answer": "Sequencing",
    "explanation": "TCP uses sequence numbers to ensure in-order delivery of segments."
  },
  {
    "question": "Which TCP mechanism prevents a fast sender from overwhelming a slow receiver?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Congestion control",
      "Flow control",
      "Segmentation",
      "Acknowledgement"
    ],
    "answer": "Flow control",
    "explanation": "Flow control regulates the sender’s rate based on receiver capacity."
  },
  {
    "question": "Which field in the TCP header is used for flow control?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sequence number",
      "Acknowledgement number",
      "Window size",
      "Checksum"
    ],
    "answer": "Window size",
    "explanation": "The window size field indicates how much data the receiver can accept."
  },
  {
    "question": "Which TCP congestion control phase increases the congestion window exponentially?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Congestion avoidance",
      "Slow start",
      "Fast recovery",
      "Congestion detection"
    ],
    "answer": "Slow start",
    "explanation": "During slow start, the congestion window grows exponentially until a threshold is reached."
  },
  {
    "question": "Which TCP congestion control phase uses additive increase?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Slow start",
      "Congestion avoidance",
      "Fast retransmit",
      "Timeout phase"
    ],
    "answer": "Congestion avoidance",
    "explanation": "In congestion avoidance, the congestion window increases linearly."
  },
  {
    "question": "What happens to the congestion window when a TCP timeout occurs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is doubled",
      "It is reduced to half and slow start restarts",
      "It remains unchanged",
      "It is set to maximum value"
    ],
    "answer": "It is reduced to half and slow start restarts",
    "explanation": "On timeout, TCP assumes heavy congestion and restarts slow start."
  },
  {
    "question": "Which event indicates possible congestion but is less severe than a timeout?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Checksum error",
      "Three duplicate acknowledgements",
      "Window size zero",
      "Segment reordering"
    ],
    "answer": "Three duplicate acknowledgements",
    "explanation": "Three duplicate ACKs indicate mild congestion, triggering fast retransmit."
  },
  {
    "question": "Which type of application is most likely to use TCP instead of UDP for streaming today?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Live gaming",
      "Video conferencing",
      "On-demand video streaming",
      "Routing updates"
    ],
    "answer": "On-demand video streaming",
    "explanation": "Modern streaming increasingly uses TCP when packet loss is low and reliability is needed."
  },
  {
    "question": "Which problem arises in ad hoc wireless networks due to the broadcast nature of the channel?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routing loops",
      "Induced traffic",
      "Address exhaustion",
      "Fragmentation"
    ],
    "answer": "Induced traffic",
    "explanation": "Induced traffic is generated because transmissions affect neighboring nodes in wireless networks."
  },
  {
    "question": "What causes throughput unfairness at the transport layer in wireless networks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Encryption overhead",
      "Unfairness at lower layers such as MAC and network layers",
      "Large TCP headers",
      "Use of static routing"
    ],
    "answer": "Unfairness at lower layers such as MAC and network layers",
    "explanation": "Transport layer unfairness is influenced by unfair resource allocation at lower layers."
  },
  {
    "question": "Why is congestion misinterpretation common in ad hoc wireless networks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Packet loss always indicates congestion",
      "Packet loss can occur due to mobility and channel errors",
      "UDP does not support acknowledgements",
      "TCP headers are large"
    ],
    "answer": "Packet loss can occur due to mobility and channel errors",
    "explanation": "In wireless networks, losses may be due to errors or mobility rather than congestion."
  },
  {
    "question": "Which Internet address consists of a network address and a host address?",
    "codeBlock": "",
    "language": "",
    "options": [
      "MAC address",
      "Port address",
      "IP address",
      "URL"
    ],
    "answer": "IP address",
    "explanation": "An IP address is divided into network and host portions."
  },
  {
    "question": "Which class of IP address has the first octet in the range 1 to 126?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Class A",
      "Class B",
      "Class C",
      "Class D"
    ],
    "answer": "Class A",
    "explanation": "Class A addresses use the first octet range from 1 to 126."
  },
  {
    "question": "Which IP address class supports approximately 65,536 hosts per network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Class A",
      "Class B",
      "Class C",
      "Class D"
    ],
    "answer": "Class B",
    "explanation": "Class B addresses have a 16-bit host portion, allowing 65,536 hosts."
  },
  {
    "question": "Which special IP address is used for local loopback testing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0.0.0.0",
      "255.255.255.255",
      "127.0.0.1",
      "192.168.1.1"
    ],
    "answer": "127.0.0.1",
    "explanation": "The loopback address allows a host to send messages to itself."
  },
  {
    "question": "Which term describes combining data from multiple sockets into segments at the sender?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Segmentation",
      "Encapsulation",
      "Multiplexing",
      "Demultiplexing"
    ],
    "answer": "Multiplexing",
    "explanation": "Multiplexing combines data from multiple applications before transmission."
  },
  {
    "question": "Which tuple uniquely identifies a TCP connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Destination IP and destination port",
      "Source IP and destination IP",
      "Source port and destination port",
      "Source IP, source port, destination IP, destination port"
    ],
    "answer": "Source IP, source port, destination IP, destination port",
    "explanation": "A TCP connection is uniquely identified by a four-tuple."
  },
  {
    "question": "Which mechanism is used by TCP to detect corrupted segments?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Acknowledgement",
      "Sequence number",
      "Checksum",
      "Window size"
    ],
    "answer": "Checksum",
    "explanation": "TCP uses a checksum field to detect errors in transmitted segments."
  }
]


  ;
