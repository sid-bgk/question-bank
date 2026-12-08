import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A file reaches exactly the intended user, but several of its bits were changed on the way. Which characteristic of an effective data communication system has failed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data delivery",
      "Accuracy",
      "Jitter",
      "Timeliness"
    ],
    "answer": "Accuracy",
    "explanation": "**Accuracy** requires data to be sent precisely and without mistakes. Data delivery was met, since the file reached the relevant user."
  },
  {
    "question": "Two security guards use handheld radios: either guard can talk or listen, but while one is talking the other can only listen. Which mode of communication do the radios use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Parallel",
      "Half-duplex",
      "Full duplex",
      "Simplex"
    ],
    "answer": "Half-duplex",
    "explanation": "In **half-duplex** communication both devices may transmit and receive, but not at the same time, as with a walkie-talkie."
  },
  {
    "question": "In a coaxial cable, what are the respective roles of the inner core and the outer shield?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The core reflects light; the shield carries the signal",
      "The core carries light; the shield reflects it back",
      "The core carries the signal; the shield acts as ground",
      "The core acts as ground; the shield carries the signal"
    ],
    "answer": "The core carries the signal; the shield acts as ground",
    "explanation": "The signal is carried by the **inner core**, while the outside shield serves as a ground."
  },
  {
    "question": "Which part of a fibre optic cable covers the core and reflects light back into it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Outer ground",
      "Cladding",
      "Sheath",
      "Foil shield"
    ],
    "answer": "Cladding",
    "explanation": "The **cladding** covers the core and reflects light back to it. The sheath is the protective covering against the environment."
  },
  {
    "question": "A manufacturer's connector design has not been certified by any organisation, but it is so widely used that other firms treat it as the standard. How is such a standard classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "De jure standard",
      "Legal regulation",
      "Certified specification",
      "De facto standard"
    ],
    "answer": "De facto standard",
    "explanation": "A **de facto** (by convention) standard is not certified by any organisation but is adopted because of widespread use. De jure standards are authorised by official bodies."
  },
  {
    "question": "An organisation wants Fast Ethernet over fibre optic cable for one of its links. Which standard should it choose?",
    "codeBlock": "",
    "language": "",
    "options": [
      "100Base-FX",
      "100Base-T4",
      "100Base-TX",
      "10Base-FL"
    ],
    "answer": "100Base-FX",
    "explanation": "**100Base-FX** is the Fast Ethernet type that uses fibre optic cable. 10Base-FL is a fibre standard but not one of the Fast Ethernet types, and 100Base-TX and 100Base-T4 use UTP."
  },
  {
    "question": "On a traditional bus Ethernet, host A sends a frame addressed to host B. What happens at a third host, C, on the same bus?",
    "codeBlock": "",
    "language": "",
    "options": [
      "C receives the frame and asks host A to retransmit it directly to B",
      "C never receives the frame, because the bus delivers it only to host B",
      "C receives the frame, sees another address in the header and discards it",
      "C receives the frame, reads its data and then forwards it on to host B"
    ],
    "answer": "C receives the frame, sees another address in the header and discards it",
    "explanation": "Ethernet data reaches **all devices**; each compares its own address with the one in the frame header and reads or discards the frame."
  },
  {
    "question": "Ethernet devices check whether the medium is free before transmitting. Why can a collision still occur?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Frames without a receiver address are sent again by every other device",
      "A device checks the medium only after it has finished sending its frame",
      "A busy medium is reported as free whenever a frame is of maximum length",
      "Two devices may check at about the same time and both start sending"
    ],
    "answer": "Two devices may check at about the same time and both start sending",
    "explanation": "Two devices can run the availability check at roughly the same moment, find the medium free and **broadcast simultaneously**."
  },
  {
    "question": "Why can a link running the full-duplex Ethernet protocol do without CSMA/CD?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The two points share a bus on which a collision simply goes unreported",
      "The two points take turns, so only one of them ever transmits on the link",
      "The two points can send and receive at once without needing to listen",
      "The two points send frames that carry no sender or receiver addresses"
    ],
    "answer": "The two points can send and receive at once without needing to listen",
    "explanation": "**Full-duplex Ethernet** allows simultaneous sending and receiving between two points without listening first."
  },
  {
    "question": "Part of a message is lost on the way and has to be sent again, while the receiver also needs the flow of data to be regulated. Which DoD model layer handles these duties?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Host-to-Host Layer",
      "Internet Layer",
      "Network Access Layer",
      "Process Layer"
    ],
    "answer": "Host-to-Host Layer",
    "explanation": "The **Host-to-Host Layer** handles connection rendezvous, flow control and retransmission of lost data, with TCP and UDP as its key protocols."
  },
  {
    "question": "How does the job of the Internet Layer differ from that of the Network Access Layer in the DoD model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It retransmits lost data and controls its flow, not the route between networks",
      "It moves data across multiple physical networks, not just over the medium in use",
      "It implements user tasks such as mail delivery, not the movement of data",
      "It moves data over the hardware medium in use, not across multiple networks"
    ],
    "answer": "It moves data across multiple physical networks, not just over the medium in use",
    "explanation": "The **Internet Layer** transports data through a network of physical networks joining source and destination, whereas Network Access transmits over the hardware medium in use."
  },
  {
    "question": "Which pair of OSI layers is implemented using both hardware and software?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Presentation and application",
      "Transport and session",
      "Session and presentation",
      "Data link and physical"
    ],
    "answer": "Data link and physical",
    "explanation": "The **data link and physical layers** are implemented with hardware and software, whereas the application-related top of the model is implemented exclusively in software."
  },
  {
    "question": "The data link layer has two sublayers. Which task belongs to the Logical Link Control (LLC) sublayer rather than to the Media Access Control (MAC) sublayer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Putting data bits on the physical media",
      "Choosing the best path between networks",
      "Regulating the flow of information",
      "Connecting LLC to the physical layer"
    ],
    "answer": "Regulating the flow of information",
    "explanation": "**LLC** passes packets to the network layer and regulates the flow of information, while **MAC** is the sublayer that connects LLC to the physical layer."
  },
  {
    "question": "An internetwork offers three possible paths between a source and a destination. The best one must be picked, taking network conditions and service priority into account. Which device and OSI layer provide this service?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A router, at the transport layer",
      "A switch, at the session layer",
      "A router, at the network layer",
      "A repeater, at the physical layer"
    ],
    "answer": "A router, at the network layer",
    "explanation": "**Routers** are layer 3 devices, and the **network layer** calculates the best way to move data based on network circumstances and service priority."
  },
  {
    "question": "A long message is split into five segments by the sending host, and the segments reach the destination in the order 2, 1, 5, 3, 4. What lets the transport layer rebuild the original message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The hardware address held in each frame header",
      "The sequence number given to each segment",
      "The port address placed in each segment header",
      "The checkpoint inserted by the session layer"
    ],
    "answer": "The sequence number given to each segment",
    "explanation": "The transport layer gives every segment a **sequence number** and reassembles the message from these numbers; the port address only identifies the process."
  },
  {
    "question": "Which statement correctly describes the application layer of the OSI model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is a window through which users and processes reach network services",
      "It is the translator that converts data between the formats of two systems",
      "It is the layer that places a program's data directly on the physical media",
      "It is the user's application program itself, installed to perform a task"
    ],
    "answer": "It is a window through which users and processes reach network services",
    "explanation": "The application layer acts as a **window** to network services; it is not itself an application."
  },
  {
    "question": "A developer is designing a new protocol that needs IP packet routing and also needs connection-oriented message delivery. Where in the OSI model should the new protocol sit?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Above the transport layer",
      "Just above the data link layer",
      "Just above the physical layer",
      "Just below the network layer"
    ],
    "answer": "Above the transport layer",
    "explanation": "Routing alone would place it above the network layer, but needing **connection-oriented delivery** places it above the **transport layer**."
  },
  {
    "question": "A laptop joins a home network and, acting as a client, asks the internet router to give it an IP address. Which protocol is being used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "DNS",
      "DHCP",
      "ARP",
      "ICMP"
    ],
    "answer": "DHCP",
    "explanation": "With **DHCP**, the connecting machine acts as a client and requests an IP address from a server, here the router."
  },
  {
    "question": "How is the Internet Protocol (IP) positioned with respect to its neighbouring OSI layers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "At layer 3, using transport layer functions and serving the data link layer",
      "At layer 4, using network layer functions and serving the session layer",
      "At layer 2, using physical layer functions and serving the network layer",
      "At layer 3, using data link functions and serving the transport layer"
    ],
    "answer": "At layer 3, using data link functions and serving the transport layer",
    "explanation": "IP is a **layer 3** protocol that uses the functions of the data link layer below it and provides services to the transport layer above it."
  },
  {
    "question": "A function that the OSI model places in its presentation layer has to be provided in a system built on the TCP/IP model. Which TCP/IP layer is responsible for it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Internet layer",
      "Host-to-host layer",
      "Application layer",
      "Network access layer"
    ],
    "answer": "Application layer",
    "explanation": "The TCP/IP **application layer** covers the functions of the OSI application, presentation and session layers."
  },
  {
    "question": "Why does TCP carry considerably more overhead than UDP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It does hardware addressing and signalling to send the bits physically",
      "It does sequencing, acknowledgement and flow control for reliability",
      "It does encryption, compression and translation to protect user data",
      "It does routing, logical addressing and path selection for datagrams"
    ],
    "answer": "It does sequencing, acknowledgement and flow control for reliability",
    "explanation": "**TCP** provides segmentation, sequencing, acknowledgements and flow control, and these qualities cost overhead that UDP avoids."
  },
  {
    "question": "A bank finds that a workstation records a transaction at 2:30 p.m. while the server records it at 2:28 p.m. Which protocol is meant to prevent this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "SMTP",
      "NFS",
      "NTP",
      "SNMP"
    ],
    "answer": "NTP",
    "explanation": "**Network Time Protocol (NTP)** synchronises computer clocks to a single common time source."
  },
  {
    "question": "A host receives an Ethernet frame carrying application data sent using TCP/IP. In what order are the headers removed as the data moves up to the application?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ethernet header, then IP header, then TCP header",
      "IP header, then Ethernet header, then TCP header",
      "TCP header, then IP header, then Ethernet header",
      "Ethernet header, then TCP header, then IP header"
    ],
    "answer": "Ethernet header, then IP header, then TCP header",
    "explanation": "Each layer removes its matching header on the way up: the **network interface** layer removes the Ethernet header, IP removes the IP header and TCP removes the TCP header."
  },
  {
    "question": "How do the network layers of the OSI model and the TCP/IP model differ in the services they offer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "OSI offers both connection types; TCP/IP offers only connectionless",
      "OSI offers only connection-oriented service; TCP/IP offers both types",
      "OSI offers only connectionless service; TCP/IP offers both types",
      "OSI offers both connection types; TCP/IP offers only connection-oriented"
    ],
    "answer": "OSI offers both connection types; TCP/IP offers only connectionless",
    "explanation": "The OSI network layer provides **connection-oriented and connectionless** services, whereas the TCP/IP network layer provides connectionless service."
  },
  {
    "question": "A committee wants a general standard to guide a new network design without tying it to any particular set of protocols. Which model suits this purpose, and why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "TCP/IP, because it explicitly separates out its protocols",
      "OSI, because it grew up around the Internet's protocols",
      "OSI, because it is a protocol-independent standard",
      "TCP/IP, because it is a protocol-independent standard"
    ],
    "answer": "OSI, because it is a protocol-independent standard",
    "explanation": "**OSI** is a protocol-independent general standard, while TCP/IP is built on the common protocols around which the Internet grew."
  },
  {
    "question": "Which statement correctly compares how the two reference models treat services, interfaces and protocols?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both models separate the three in an equally explicit way",
      "TCP/IP separates them explicitly, whereas OSI does not",
      "OSI separates them explicitly, whereas TCP/IP does not",
      "Neither model treats the three as different from one another"
    ],
    "answer": "OSI separates them explicitly, whereas TCP/IP does not",
    "explanation": "The **OSI model** explicitly specifies services, interfaces and protocols and the differences between them; TCP/IP does not explicitly separate them."
  },
  {
    "question": "A designer connects a field sensor to a control room over a simplex link. The sensor must learn whether each reading reached the control room. What is the problem with this design?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The link needs start and stop bits before it can carry a reply",
      "The link gives the receiver no way to send an acknowledgement",
      "The link splits its capacity between the two directions of flow",
      "The link lets the sensor send only after the control room has sent"
    ],
    "answer": "The link gives the receiver no way to send an acknowledgement",
    "explanation": "A simplex link is one-way, so there is **no mechanism for acknowledgement** back to the sender."
  },
  {
    "question": "The byte 10001101 is to be sent in asynchronous mode using the usual start and stop bit values, with one stop bit. Which sequence shows the byte with its added bits, written as start bit, data, stop bit?",
    "codeBlock": "",
    "language": "",
    "options": [
      "1 10001101 0",
      "0 10001101 0",
      "0 10001101 1",
      "1 10001101 1"
    ],
    "answer": "0 10001101 1",
    "explanation": "In asynchronous transmission the **start bit** is usually 0 and the stop (end) bit is usually 1."
  },
  {
    "question": "A user types at a terminal, pausing for different lengths of time between characters. Each character is sent on its own as soon as its key is pressed. Which transmission mode fits this traffic?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Simplex block transmission",
      "Parallel block transmission",
      "Asynchronous transmission",
      "Synchronous transmission"
    ],
    "answer": "Asynchronous transmission",
    "explanation": "**Asynchronous** transmission lets data be sent at any time, one byte at a time, at unpredictable intervals, as with keyboard input."
  },
  {
    "question": "A parallel link is upgraded so that 16 bits, instead of 8, are sent simultaneously. What follows for the link?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It needs a single line but twice as many clock cycles",
      "It needs 16 start bits and stop bits on one shared line",
      "It needs 16 transmission lines and becomes more complex",
      "It needs 8 transmission lines that each run twice as fast"
    ],
    "answer": "It needs 16 transmission lines and becomes more complex",
    "explanation": "Parallel transmission needs **n lines for n bits**, so more simultaneous bits means more lines and more complexity."
  },
  {
    "question": "Parallel transmission sends several bits at once, yet in practice it is often slower than serial transmission. What is the reason?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The lines must take turns, so that only one of them carries a bit during any clock cycle",
      "The sender must add start and stop bits to every one of the parallel lines before sending",
      "The receiver must return each set of bits to the sender before it accepts the following set",
      "The receiver must wait for bits arriving at different times before the next set is sent"
    ],
    "answer": "The receiver must wait for bits arriving at different times before the next set is sent",
    "explanation": "Signals on separate cables can take different times, so a **waiting interval for synchronisation** is needed and the clock speed cannot be raised as far."
  },
  {
    "question": "An engineer is choosing an interface for a tiny embedded device that has very little room for connectors. Why is a parallel interface a poor choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its one-way data flow prevents the device from replying",
      "Its larger number of pins makes ports and slots bigger",
      "Its single data line makes every transfer too slow",
      "Its clock rate is too high for small circuit boards"
    ],
    "answer": "Its larger number of pins makes ports and slots bigger",
    "explanation": "Parallel transmission requires **more pins**, which enlarges ports and slots and makes it unsuitable for tiny embedded devices."
  },
  {
    "question": "Why are signals in serial transmission free from the crosstalk that can trouble parallel transmission?",
    "codeBlock": "",
    "language": "",
    "options": [
      "There is a waiting interval after each bit that lets the noise fade",
      "There is a lower clock rate that prevents the signals from mixing",
      "There are no adjoining parallel lines to interfere with the signal",
      "There are redundant parity bits that cancel the noise on the line"
    ],
    "answer": "There are no adjoining parallel lines to interfere with the signal",
    "explanation": "Crosstalk comes from **adjoining lines**; a serial link has no nearby parallel lines."
  },
  {
    "question": "Which description explains how a full-duplex channel carries data in both directions simultaneously?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is a set of eight lines carrying one byte one way",
      "It is one simplex line whose direction is reversed",
      "It is made up of two simplex lines",
      "It is one line that the two stations use in turns"
    ],
    "answer": "It is made up of two simplex lines",
    "explanation": "A **full-duplex** channel consists of two simplex lines, whereas a half-duplex channel is like a simplex channel whose direction can be altered."
  },
  {
    "question": "An NRZ-I signal is at the low level just before the bits 0, 1, 1, 0 are sent. Which sequence of levels is produced for these four bits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Low, High, Low, Low",
      "High, Low, Low, High",
      "Low, High, Low, High",
      "Low, High, High, Low"
    ],
    "answer": "Low, High, Low, Low",
    "explanation": "**NRZ-I** changes the voltage level only when a 1 is found: 0 stays low, the first 1 goes high, the second returns to low, and 0 stays low."
  },
  {
    "question": "The bits 1 0 1 1 are sent using bipolar encoding, and the first 1 is sent as a positive voltage. Which sequence of voltages results?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Positive, Zero, Negative, Negative",
      "Positive, Zero, Positive, Positive",
      "Positive, Zero, Negative, Positive",
      "Positive, Negative, Positive, Positive"
    ],
    "answer": "Positive, Zero, Negative, Positive",
    "explanation": "In **bipolar** encoding 0 is zero voltage, while successive 1s vary between positive and negative."
  },
  {
    "question": "A sender uses even parity and has the 7-bit data 1011000. Which parity bit must be inserted, and why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "1, so that the frame holds an even number of 1s",
      "1, so that the frame holds equal numbers of 1s and 0s",
      "0, so that the data already has an even number of 1s",
      "0, so that the frame holds an odd number of 1s"
    ],
    "answer": "1, so that the frame holds an even number of 1s",
    "explanation": "The data has three 1s, so **even parity** adds a 1 to make the count four."
  },
  {
    "question": "What does a 4B/5B block coding scheme do to the data before it is line coded?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It adds 5 redundant bits to every 4-byte frame",
      "It sends 4 blocks of data using 5 voltage levels",
      "It replaces each 4-bit block with a 5-bit block",
      "It replaces each 5-bit block with a 4-bit block"
    ],
    "answer": "It replaces each 4-bit block with a 5-bit block",
    "explanation": "In **mB/nB** notation, an m-bit block is replaced by an n-bit block, where n > m."
  },
  {
    "question": "An analogue signal with a maximum frequency of 5,000 Hz is to be digitised. According to the Nyquist Theorem, what is the minimum sampling rate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "5,000 samples per second",
      "2,500 samples per second",
      "10,000 samples per second",
      "20,000 samples per second"
    ],
    "answer": "10,000 samples per second",
    "explanation": "The **Nyquist Theorem** requires a sample rate of at least twice the maximum frequency: 2 x 5,000 = 10,000."
  },
  {
    "question": "In PCM, what does quantisation do to the sampled signal?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It adds a redundant bit to check each sample's accuracy",
      "It converts each estimated value into binary form",
      "It approximates each instantaneous analogue value",
      "It measures the signal once during every interval T"
    ],
    "answer": "It approximates each instantaneous analogue value",
    "explanation": "**Quantisation** approximates the immediate analogue value between the maximum and minimum amplitudes; conversion to binary is the encoding step."
  },
  {
    "question": "Which set names the three phases involved in block coding?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sampling, substitution and encoding",
      "Sampling, quantisation and encoding",
      "Division, modulation and combination",
      "Division, substitution and combination"
    ],
    "answer": "Division, substitution and combination",
    "explanation": "Block coding proceeds through **division, substitution and combination**. Sampling, quantisation and encoding are the steps of Pulse Code Modulation."
  },
  {
    "question": "A payroll file meant for the accounts officer arrives promptly and with no bit changed, but it lands on a computer in the sales department. Which characteristic of effective data communication has failed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Jitter",
      "Accuracy",
      "Timeliness",
      "Data delivery"
    ],
    "answer": "Data delivery",
    "explanation": "**Data delivery** requires data to reach the relevant user and destination. The file is unchanged, so accuracy has not failed."
  },
  {
    "question": "In a live audio call, every packet reaches the correct listener undamaged and evenly spaced, but each one arrives several seconds late. Which characteristic of effective data communication is mainly not being met?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Accuracy",
      "Timeliness",
      "Data delivery",
      "Jitter"
    ],
    "answer": "Timeliness",
    "explanation": "**Timeliness** requires audio and video to be supplied without delay. Jitter concerns differences between packet arrival times, and here the packets are evenly spaced."
  },
  {
    "question": "An office plans to use coaxial cable where it had earlier planned to use twisted-pair cable. Which trade-off should it expect?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Poorer data transmission at a higher cost",
      "Better data transmission at a lower cost",
      "Better data transmission at a higher cost",
      "Poorer data transmission at a lower cost"
    ],
    "answer": "Better data transmission at a higher cost",
    "explanation": "Compared with twisted pair, **coaxial cable** transmits data better but is more costly."
  },
  {
    "question": "Which part of OSI has had the greatest effect on the development of Internet protocols?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its X.25-based data networks",
      "Its set of specific protocols",
      "Its committee design method",
      "Its abstract layered model"
    ],
    "answer": "Its abstract layered model",
    "explanation": "The **abstract model** has affected Internet protocol development more than any other part of OSI."
  },
  {
    "question": "Which statement correctly contrasts the physical layer with the data link layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The physical layer encloses data in frames; the data link layer sends raw data",
      "The physical layer assigns packet addresses; the data link layer defines pin-outs",
      "The physical layer controls media access; the data link layer defines connectors",
      "The physical layer sends raw data; the data link layer encloses data in frames"
    ],
    "answer": "The physical layer sends raw data; the data link layer encloses data in frames",
    "explanation": "The **physical layer** sends raw data over the media and covers connectors and pin-outs, while the **data link layer** formats the frame that encloses data."
  },
  {
    "question": "Which set of functions is entirely characteristic of the OSI network layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Packet switching, data compression and encryption",
      "Logical addressing, signalling and cable connectors",
      "Routing, media access control and frame formatting",
      "Routing, packet switching and logical addressing"
    ],
    "answer": "Routing, packet switching and logical addressing",
    "explanation": "The **network layer** is characterised by routing, packet switching and logical network addresses. Each other set includes work of the data link, presentation or physical layer."
  }
];
