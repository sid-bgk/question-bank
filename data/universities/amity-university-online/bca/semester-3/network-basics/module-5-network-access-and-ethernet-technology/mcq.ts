import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A network layer program sends data without knowing anything about the cable or interface card underneath. Which behaviour of the data link layer makes this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It exposes hardware features so that upper layers can control them",
      "It hides hardware features and appears as a communication medium",
      "It chooses the outgoing interface by indexing a forwarding table",
      "It encrypts each payload with a session key before transmission"
    ],
    "answer": "It hides hardware features and appears as a communication medium",
    "explanation": "The data link layer **hides the underlying hardware** features and presents itself to the layer above as a communication medium."
  },
  {
    "question": "Which sequence describes what the data link layer does with incoming transmissions at a receiving machine?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assemble frames from the upper layer, collect signals, discard data",
      "Collect signals from hardware, assemble frames, pass data upward",
      "Collect packets from the upper layer, build frames, emit signals",
      "Pass signals upward, let the network layer assemble the frames"
    ],
    "answer": "Collect signals from hardware, assemble frames, pass data upward",
    "explanation": "At the receiver the layer takes **electrical signals** from the hardware, assembles them into a recognised frame format and passes the result to the layer above."
  },
  {
    "question": "How does a data link layer hardware address normally come to be present in a device?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is assigned according to the subnet in use",
      "It is programmed into the hardware at manufacture",
      "It is negotiated each time a frame is transmitted",
      "It is derived from the forwarding table of a router"
    ],
    "answer": "It is programmed into the hardware at manufacture",
    "explanation": "The Layer 2 **hardware address** is presumed unique on the connection and is programmed into the hardware when it is manufactured."
  },
  {
    "question": "A voice application needs the time gap between two consecutive packets at the receiver to equal the gap with which they were sent. Which network layer service does it need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bounded delay delivery",
      "Guaranteed maximum jitter",
      "Guaranteed delivery",
      "In-order packet delivery"
    ],
    "answer": "Guaranteed maximum jitter",
    "explanation": "**Guaranteed maximum jitter** keeps the spacing between consecutive transmissions the same at the receiver as at the sender."
  },
  {
    "question": "How does a station on a link detect that a new frame is starting?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By listening for the Starting Frame Delimiter pattern",
      "By counting the number of ones to compute a parity bit",
      "By waiting for an acknowledgement frame from the sender",
      "By reading the Frame Check Sequence field in the trailer"
    ],
    "answer": "By listening for the Starting Frame Delimiter pattern",
    "explanation": "Each station listens for the **SFD** (Starting Frame Delimiter), a particular bit sequence that marks the start of a frame."
  },
  {
    "question": "A protocol uses fixed-size frames, and a sender has less data than one frame holds. Which problem arises, and how is it handled?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Delimiter confusion, which is handled by bit stuffing",
      "Length field corruption, which is handled by an end delimiter",
      "Internal fragmentation, which is handled by padding",
      "Frame collision, which is handled by the CSMA/CD mechanism"
    ],
    "answer": "Internal fragmentation, which is handled by padding",
    "explanation": "When data is smaller than a fixed frame, **internal fragmentation** occurs and **padding** is the solution."
  },
  {
    "question": "A designer uses a length field to show where each variable-size frame ends. What is the weakness of this choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The length field itself can become corrupted",
      "The length pattern can appear inside the data",
      "The frames must all be padded to an equal size",
      "The receiver cannot handle frames of varying size"
    ],
    "answer": "The length field itself can become corrupted",
    "explanation": "A **length field** shows the frame's length, but the field can be corrupted. A pattern appearing in the data is the problem of an end delimiter."
  },
  {
    "question": "In a variable-size framing scheme that uses an end delimiter, why is stuffing needed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The delimiter pattern may also occur within the data",
      "The data may be shorter than the fixed frame size",
      "The receiver may be slower than the sending station",
      "The length field of the frame may have been corrupted"
    ],
    "answer": "The delimiter pattern may also occur within the data",
    "explanation": "An **end delimiter** can appear in the data, so stuffing is used to distinguish such data from the real end of the frame."
  },
  {
    "question": "In Stop-and-Wait ARQ, a sender transmits a frame but no ACK arrives within the time limit. What does the sender do next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sends the next frame and waits for its ACK",
      "Waits indefinitely until that ACK finally arrives",
      "Sends all the remaining frames without waiting",
      "Resends the same frame and waits for the ACK"
    ],
    "answer": "Resends the same frame and waits for the ACK",
    "explanation": "On a **time-out**, the sender retransmits the frame and again waits for its acknowledgement."
  },
  {
    "question": "A protocol restricts how fast data is sent using a built-in mechanism and does not need any acknowledgement from the receiver. Which category of flow control is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Feedback-based flow control",
      "Stop-and-wait flow control",
      "Sliding window flow control",
      "Rate-based flow control"
    ],
    "answer": "Rate-based flow control",
    "explanation": "**Rate-based** flow control limits the sending rate without needing the receiver's acknowledgement, unlike feedback-based methods."
  },
  {
    "question": "In the sliding window method of flow control, when does the sender stop to wait for an acknowledgement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When its transmitting window has become full",
      "When the receiver rejects the very first frame",
      "After each single frame that it has transmitted",
      "Only after every piece of its data has been sent"
    ],
    "answer": "When its transmitting window has become full",
    "explanation": "The sender transmits a series of frames and waits once its **window is full**, then advances the window as acknowledgements arrive."
  },
  {
    "question": "On a certain link, retransmission is cheap and takes very little time compared with what the application needs. Which way of handling a faulty frame is suitable and straightforward here?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The receiver asks the sender to retransmit the frame",
      "The receiver passes the faulty frame up to the top layer",
      "The receiver rebuilds the frame with a correcting code",
      "The sender doubles the size of every frame that follows"
    ],
    "answer": "The receiver asks the sender to retransmit the frame",
    "explanation": "**Requesting retransmission** is simple and effective when resending is not costly, as with fibre optics, and takes little time."
  },
  {
    "question": "A sender uses odd parity and has the data 1101001, which contains four 1s. Which parity bit does it add?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0, because the last bit of the data is already 1",
      "1, so that the total number of 1s becomes five",
      "1, so that the total number of 1s becomes even",
      "0, so that the total number of 1s remains four"
    ],
    "answer": "1, so that the total number of 1s becomes five",
    "explanation": "In **odd parity** the parity bit is 1 when the data has an even number of 1s, which gives an odd total."
  },
  {
    "question": "A frame is protected by even parity, and noise flips two of its bits during transmission. What happens at the receiver?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The frame is accepted because the count of 1s is still even",
      "The receiver rejects it because the parity bit is lost",
      "The frame is rejected because the count of 1s turns odd",
      "The receiver locates both flipped bits and restores them"
    ],
    "answer": "The frame is accepted because the count of 1s is still even",
    "explanation": "Flipping two bits leaves the count of 1s even, which is why a **parity check** is only good for detecting single bit errors."
  },
  {
    "question": "Which statement correctly describes how a CRC sender prepares a data unit?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It counts the 1s in the data and appends one bit to adjust their count",
      "It adds fixed-size segments in 1’s complement and appends their total",
      "It multiplies the data by an agreed divisor and appends the product bits",
      "It divides the data by an agreed divisor and appends the remainder bits"
    ],
    "answer": "It divides the data by an agreed divisor and appends the remainder bits",
    "explanation": "**CRC** is based on binary division: the remainder bits are appended so that the resulting unit divides exactly by the divisor."
  },
  {
    "question": "In the cyclic redundancy check, what is used to create the divisor on which both sides agree?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Polynomials",
      "Parity bits",
      "Sequence numbers",
      "Session keys"
    ],
    "answer": "Polynomials",
    "explanation": "The CRC **divisor** is agreed by the communicating system and is created using polynomials."
  },
  {
    "question": "A device is moved from one subnet to a different subnet. What happens to its Layer 2 physical address?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is dropped, as frames then carry only IP addresses",
      "It is replaced by an address from the new router",
      "It stays the same, as it does not identify a network",
      "It changes, as it is built from the subnet number"
    ],
    "answer": "It stays the same, as it does not identify a network",
    "explanation": "Physical addresses are **not hierarchical** and do not specify a network, so the device keeps the same address after moving."
  },
  {
    "question": "A packet must pass from one network segment to another through a router. What does the router do with the data link frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Replaces only the trailer and keeps the original frame header",
      "Removes the old frame and builds a new one for the packet",
      "Removes the packet header and forwards only the bare payload",
      "Forwards the original frame without changing its addresses"
    ],
    "answer": "Removes the old frame and builds a new one for the packet",
    "explanation": "The router **decapsulates** the original frame and constructs a new frame, with addressing suited to the next segment."
  },
  {
    "question": "Why may upper layer protocols still be needed to recover data when every frame is checked with a CRC?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The CRC value is checked only by the sender before transmission",
      "Bit errors may cancel out and leave a corrupt frame undetected",
      "The CRC works only on links that join exactly two of the nodes",
      "The FCS field covers the addresses but never the frame content"
    ],
    "answer": "Bit errors may cancel out and leave a corrupt frame undetected",
    "explanation": "A frame with a good **CRC result** can still be corrupt because errors in bits may cancel each other out."
  },
  {
    "question": "Why is the stop-and-wait method especially inefficient when two devices are far apart?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The sequence numbers run out before the ACKs can arrive",
      "Much time is lost while the sender waits for each ACK",
      "Every frame that follows a lost one has to be sent again",
      "Many unacknowledged frames pile up at the receiver side"
    ],
    "answer": "Much time is lost while the sender waits for each ACK",
    "explanation": "Only one frame is sent at a time, so over a long distance much time is lost **waiting for acknowledgements**."
  },
  {
    "question": "Frames carry a 2-bit sequence number that cycles through all its values, starting at 0. Which sequence number does the sixth frame carry?",
    "codeBlock": "",
    "language": "",
    "options": [
      "2",
      "0",
      "1",
      "5"
    ],
    "answer": "1",
    "explanation": "With two bits the numbers cycle **0, 1, 2, 3, 0, 1, ...**, so the sixth frame is numbered 1."
  },
  {
    "question": "In a sliding window protocol, what does the size of the receiving window refer to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The number of bits in each frame’s sequence number field",
      "The time the sender waits before it resends a lost frame",
      "The total frames the sender has queued for transmission",
      "The maximum frames the receiver may accept at one time"
    ],
    "answer": "The maximum frames the receiver may accept at one time",
    "explanation": "The **receiving window** size is the maximum number of frames the receiver may accept at one time."
  },
  {
    "question": "A Go-Back-N sender has sent frames 1 to 6, and the acknowledgement for frame 3 does not arrive within the specified time. How does recovery treat frames 4, 5 and 6?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are retransmitted because they follow frame 3",
      "They are kept in the receiver buffer and are not resent",
      "They are dropped by the sender and are never resent",
      "They are resent only if a NAK names each one of them"
    ],
    "answer": "They are retransmitted because they follow frame 3",
    "explanation": "In **Go-Back-N**, when an acknowledgement is not received in time, all frames following that frame are retransmitted."
  },
  {
    "question": "In Selective Repeat ARQ, one frame is lost but the frames sent after it arrive in good condition. What does the receiver do with those good frames?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It receives and buffers them",
      "It returns them to the sender unchanged",
      "It asks for each of them to be resent",
      "It discards them and awaits all again"
    ],
    "answer": "It receives and buffers them",
    "explanation": "**Selective Repeat** buffers the good frames, so only the incorrect or missing ones are retransmitted."
  },
  {
    "question": "IP routers are to carry IP packets in SONET frames over an optical fibre backbone. Which protocol do the routers use to accomplish this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Go-Back-N ARQ sliding window protocol",
      "Slotted ALOHA multiple access protocol",
      "Address Resolution Protocol (ARP)",
      "Point-to-Point Protocol (PPP)"
    ],
    "answer": "Point-to-Point Protocol (PPP)",
    "explanation": "Packet over SONET converts IP packets into SONET frames, and **PPP** is used on IP routers to accomplish this."
  },
  {
    "question": "A line needs a minimum density of 1s so that timing can be recovered. How is a payload with very long runs of 0s made to meet this requirement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By splitting the line into two frequency bands",
      "By scrambling the payload sent on the line",
      "By aligning its octets with STS octet boundaries",
      "By negotiating network layer settings with NCP"
    ],
    "answer": "By scrambling the payload sent on the line",
    "explanation": "**Scrambling** encodes the 1s and 0s so that the 1s density requirement is met, which supports timing recovery and synchronisation."
  },
  {
    "question": "In an ADSL service, data bits leave a subscriber's DSL modem over the local loop. Which device accepts them at the telephone company's end office?",
    "codeBlock": "",
    "language": "",
    "options": [
      "ADSL filter",
      "Access point",
      "DSLAM",
      "DSL modem"
    ],
    "answer": "DSLAM",
    "explanation": "The **Digital Subscriber Line Access Multiplexer (DSLAM)** accepts the bits at the end office and links multiple ADSL customers to the backbone."
  },
  {
    "question": "A household makes a telephone call while downloading a file over the same ADSL line. Why is this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Voice and data take turns in time slots on one band",
      "The DSLAM pauses the data transfer during each call",
      "The local loop has a second pair of wires for data",
      "Voice stays below 4 kHz, apart from the data bands"
    ],
    "answer": "Voice stays below 4 kHz, apart from the data bands",
    "explanation": "Voice uses frequencies **below 4 kHz**, while ADSL data uses higher bands, so both can be carried at the same time."
  },
  {
    "question": "An ADSL line uses frequency-division duplex. A data signal on it is observed at 600 kHz. What is this signal carrying?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two-way communication",
      "Voice communication",
      "Downstream communication",
      "Upstream communication"
    ],
    "answer": "Downstream communication",
    "explanation": "Downstream uses **138-1104 kHz**, so 600 kHz falls in it; upstream uses 26.075-137.825 kHz."
  },
  {
    "question": "In which situation is static allocation of a channel by Frequency Division Multiplexing a simple and efficient choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Users who must each take the whole bandwidth in turn",
      "A few users whose number does not change over time",
      "A large group of stations that each transmit only rarely",
      "Many users whose number changes from moment to moment"
    ],
    "answer": "A few users whose number does not change over time",
    "explanation": "**FDM** splits the bandwidth into equal parts, which works well when the number of users is small and fixed."
  },
  {
    "question": "What distinguishes a station with carrier sense from one without it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It can detect a busy channel before transmitting",
      "It relies only on a timeout to notice lost data",
      "It may transmit only at the start of a time slot",
      "It owns a separate frequency band on the channel"
    ],
    "answer": "It can detect a busy channel before transmitting",
    "explanation": "With **carrier sense**, a station can find out whether the channel is occupied before it transmits; without it, a timeout is used to detect data loss."
  },
  {
    "question": "A station may transmit only after it has collected information from the other stations to establish who has the authority to send. Which category of multiple access protocol is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Random access",
      "Controlled access",
      "Static allocation",
      "Channelization"
    ],
    "answer": "Controlled access",
    "explanation": "In **controlled access**, only one node sends at a time, and the right to send is established with the other nodes before transmission."
  },
  {
    "question": "Which set of techniques divides the available bandwidth among several nodes so that they can transport data simultaneously?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Channelization",
      "Token passing",
      "Reservation",
      "Random access"
    ],
    "answer": "Channelization",
    "explanation": "**Channelization** divides the bandwidth across nodes for simultaneous data transport."
  },
  {
    "question": "In pure ALOHA, why must a station wait a random length of time before resending a collided frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "With a fixed wait, the channel would always seem busy",
      "A random wait keeps the station clocks synchronised",
      "A random wait lets the receiver buffer both of the frames",
      "With a fixed wait, the same frames would collide again"
    ],
    "answer": "With a fixed wait, the same frames would collide again",
    "explanation": "If the waiting time were not **random**, the frames that collided would be resent together and collide again."
  },
  {
    "question": "In pure ALOHA, station B starts sending while station A is transmitting the last bit of its frame, so the two overlap by that bit. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only the last bit of station A's frame is resent",
      "Both frames survive, as only one bit overlaps",
      "Both frames are destroyed and must be resent",
      "Only the frame sent by station B must be resent"
    ],
    "answer": "Both frames are destroyed and must be resent",
    "explanation": "Even when the first bit of a new frame overlaps the last bit of an almost finished one, **both frames** are destroyed."
  },
  {
    "question": "A slotted ALOHA station gets a frame ready shortly after a time slot has begun. When may it send the frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "After a random delay within the current slot",
      "At once, if no other station is sending",
      "At the start of the following time slot",
      "At the midpoint of the current time slot"
    ],
    "answer": "At the start of the following time slot",
    "explanation": "Frames may be sent only at the **start of a slot**, so a station that misses it waits for the next one."
  },
  {
    "question": "Slotted ALOHA restricts when transmissions may begin. Under what condition can two frames still collide?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Two stations send at the start of adjacent slots",
      "One station starts in the middle of another's slot",
      "One station sends frames in two consecutive slots",
      "Two stations send at the start of the same slot"
    ],
    "answer": "Two stations send at the start of the same slot",
    "explanation": "Stations that use the **same slot** start together and collide; slotting reduces collisions but does not remove them."
  },
  {
    "question": "What additional requirement does slotted ALOHA place on the transmitting nodes compared with pure ALOHA?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Their channel must be divided by frequency",
      "Their timing must be synchronised",
      "Their right to send must come from a token",
      "Their addresses must be of equal length"
    ],
    "answer": "Their timing must be synchronised",
    "explanation": "Time is divided into slots, so the transmitting nodes need **synchronisation** to know when each slot begins."
  },
  {
    "question": "An ALOHA station has resent a frame a certain number of times and still has no acknowledgement. What does it do next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Switches to another frequency band",
      "Resends at once without any backoff",
      "Abandons the attempt to transmit",
      "Reserves the next slot for itself"
    ],
    "answer": "Abandons the attempt to transmit",
    "explanation": "After a certain number of unsuccessful attempts the station **abandons** the transmission."
  },
  {
    "question": "Why do data frames not collide under the bit-map protocol?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each station listens to the cable and stops if it hears a clash",
      "Stations announce in their own slots, so all know who sends",
      "Stations are split into subtrees until only one is left",
      "Each station waits a random time before sending its data"
    ],
    "answer": "Stations announce in their own slots, so all know who sends",
    "explanation": "In the contention period each station sets a **1 bit in its own slot** if it has a frame, so everyone agrees on who goes next."
  },
  {
    "question": "Under the binary countdown protocol, stations with addresses 0011, 0110, 1000 and 1010 all want the channel at once. Which station gets to transmit?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0110",
      "1010",
      "1000",
      "0011"
    ],
    "answer": "1010",
    "explanation": "Addresses are sent from the high-order bit and ORed, and a station that sees a 1 where it sent 0 drops out. 0011 and 0110 leave first, then 1000 yields to **1010**."
  },
  {
    "question": "A designer wants a protocol that combines the benefits of collision-based and collision-free methods. How should it behave?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Like bit-map at light load and like ALOHA at heavy load",
      "Like ALOHA at light load and like bit-map at heavy load",
      "Like countdown at light load and like ALOHA at heavy load",
      "Like pure ALOHA at light load and slotted ALOHA at heavy load"
    ],
    "answer": "Like ALOHA at light load and like bit-map at heavy load",
    "explanation": "Collision-based protocols suit **light load** and collision-free protocols suit **heavy load**, so the combination switches behaviour accordingly."
  },
  {
    "question": "An 802.11a network covers one room well, but its signal is weak behind thick walls. Which property of 802.11a explains this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It works in the low 2.4 GHz frequency band",
      "It works in the high 5 GHz frequency band",
      "It is limited to a data rate of 11 Mbps",
      "It relies on several antennas at each end"
    ],
    "answer": "It works in the high 5 GHz frequency band",
    "explanation": "The high **5 GHz** frequency of 802.11a makes it difficult for signals to penetrate walls and other obstacles."
  },
  {
    "question": "An office has many older 802.11b devices and installs an 802.11g wireless network. What can it expect of the older devices?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They must switch over to the 5 GHz band",
      "They can join only through a cabled link",
      "They must be replaced before they can join",
      "They can still work on the new network"
    ],
    "answer": "They can still work on the new network",
    "explanation": "**802.11g** is backward compatible with 802.11b devices."
  },
  {
    "question": "What does the use of MIMO in 802.11n involve?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multiple access points sharing a single antenna",
      "Multiple antennas at both transmitter and receiver",
      "One antenna switching between frequency bands",
      "Several stations taking turns on one antenna"
    ],
    "answer": "Multiple antennas at both transmitter and receiver",
    "explanation": "**Multiple Input/Multiple Output** uses multiple antennas on both the transmitting and receiving ends."
  },
  {
    "question": "A warehouse needs wireless bandwidth of several hundred Mbps with good coverage and can accept a costly implementation. Which variant fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "802.11g",
      "802.11a",
      "802.11n",
      "802.11b"
    ],
    "answer": "802.11n",
    "explanation": "**802.11n** offers up to 600 Mbps with good signal coverage, at a high implementation cost."
  },
  {
    "question": "Which task belongs to the Physical Layer of the OSI model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Adding source and destination MAC addresses",
      "Negotiating settings of the network layer",
      "Retransmitting unacknowledged data frames",
      "Defining how 0s and 1s are encoded in a signal"
    ],
    "answer": "Defining how 0s and 1s are encoded in a signal",
    "explanation": "The **Physical Layer** defines the types of encoding and transmits raw bit streams over the physical channel."
  },
  {
    "question": "Why can Ethernet serve as a single LAN technology when data crosses copper, optical fibre and wireless links at different speeds?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It turns every link into a point-to-point PPP link",
      "It uses one physical cable type for all of them",
      "It uses one data link layer standard on all of them",
      "It runs every one of the links at one common speed"
    ],
    "answer": "It uses one data link layer standard on all of them",
    "explanation": "Ethernet is a collection of standards that keeps the **same data link layer standard** across all channels."
  },
  {
    "question": "Why is the least significant bit of the first byte of an Ethernet source address always 0?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The bit is reserved for the frame delimiter",
      "The bit shows that no padding was needed",
      "A source address is always an individual address",
      "A source address is always shared by a group"
    ],
    "answer": "A source address is always an individual address",
    "explanation": "A source address is always an individual (**unicast**) address, so that bit stays 0."
  },
  {
    "question": "The data to be placed in an IEEE 802.3 frame is only 30 bytes long. How many bytes of padding are added to the data field?",
    "codeBlock": "",
    "language": "",
    "options": [
      "18",
      "16",
      "0",
      "34"
    ],
    "answer": "16",
    "explanation": "The data field has a minimum of **46 bytes**, so 46 - 30 = 16 bytes of padding zeros are appended."
  },
  {
    "question": "An IEEE 802.3 frame carries 200 bytes of data. Not counting the preamble and SFD, how large is the frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "226 bytes",
      "212 bytes",
      "214 bytes",
      "218 bytes"
    ],
    "answer": "218 bytes",
    "explanation": "Destination (6) + source (6) + length (2) + data (200) + **CRC (4)** gives 218 bytes."
  },
  {
    "question": "What does the Duration field of an IEEE 802.11 MAC frame indicate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "How long a station must back off after a frame has been lost",
      "Which number this frame has in the sequence of frames sent",
      "How many bytes of data from higher levels the frame carries",
      "How long the frame and its acknowledgement occupy the channel"
    ],
    "answer": "How long the frame and its acknowledgement occupy the channel",
    "explanation": "The two-byte **Duration** field indicates how long the frame and its acknowledgement will occupy the channel."
  },
  {
    "question": "A station using CSMA/CA has a frame ready and finds that the channel is not in use. What does it do next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Waits for an inter-frame gap, then sends the frame",
      "Broadcasts its address, beginning with the high bit",
      "Sends the frame at once and listens for a collision",
      "Waits for its own slot, then announces with a 1 bit"
    ],
    "answer": "Waits for an inter-frame gap, then sends the frame",
    "explanation": "On an idle channel the station first waits an **inter-frame gap (IFG)** and then transmits."
  },
  {
    "question": "Wireless stations form an Independent BSS and must coordinate their access to the channel. Which function is used for this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Frequency-division duplex (FDD) mode",
      "Link Control Protocol (LCP) of PPP",
      "Point Coordination Function (PCF)",
      "Distributed Coordination Function (DCF)"
    ],
    "answer": "Distributed Coordination Function (DCF)",
    "explanation": "**DCF** is used in both Infrastructure and Independent BSS, while PCF is used only in the Infrastructure BSS."
  },
  {
    "question": "How is the Point Coordination Function (PCF) of 802.11 characterised in contrast with the Distributed Coordination Function (DCF)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is required and gives access by contention",
      "It is optional and gives centralised access",
      "It is required and works without access points",
      "It is optional and serves an Independent BSS"
    ],
    "answer": "It is optional and gives centralised access",
    "explanation": "**PCF** is an optional function for centralised access, whereas DCF is required by CSMA/CA and uses distributed contention."
  },
  {
    "question": "A switch has 24 ports, each running at 1 Gbps full-duplex. What backplane capacity does it need to be non-blocking?",
    "codeBlock": "",
    "language": "",
    "options": [
      "48 Gbps",
      "96 Gbps",
      "12 Gbps",
      "24 Gbps"
    ],
    "answer": "48 Gbps",
    "explanation": "A non-blocking switch needs a **backplane** of 2 x number of ports x port speed, which is 2 x 24 x 1 = 48 Gbps."
  },
  {
    "question": "The link statistics of a host on a switched LAN show a collision count that is non-zero and keeps rising. What does this most likely indicate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The duplex mode is not being negotiated correctly",
      "The MTU of the interface is set below the frame size",
      "The network buffer memory of the host is running short",
      "The interface is filtering packets through iptables rules"
    ],
    "answer": "The duplex mode is not being negotiated correctly",
    "explanation": "On a switched LAN the collision count should be zero; a non-zero value indicates that the appropriate **duplex mode** is not being negotiated."
  },
  {
    "question": "The 1500-byte payload limit was set when Ethernet ran at 10 Mbps. Why can much larger frames be considered on far faster links?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A faster link raises the number of CPU interrupts for each frame",
      "A larger frame still has much lower latency at high speed",
      "A larger frame no longer needs a header or a CRC field at all",
      "A faster link removes the need for an MTU on the interface"
    ],
    "answer": "A larger frame still has much lower latency at high speed",
    "explanation": "The size limit restricts how long a host must wait for transmission; at 1,000 times the speed, **jumbo frames** still have significantly lower latency and interrupt the CPU less often."
  },
  {
    "question": "The owner of a personal computer on a 1 Mbps connection raises the ring buffer sizes of the network interface to the highest values. What is the likely drawback?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Packets may face seconds of queuing delay",
      "The CPU may receive one interrupt for each byte",
      "The interface may fall back to half-duplex mode",
      "Frames may be limited to 64 bytes of payload"
    ],
    "answer": "Packets may face seconds of queuing delay",
    "explanation": "Maximum **ring buffer** sizes suit servers on high-speed LANs; on a slow link a full buffer takes seconds to drain, which increases latency."
  },
  {
    "question": "What does interrupt coalescing on a network interface achieve?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A large packet is divided so that it raises several interrupts",
      "Packets are held in the NIC until the application asks for them",
      "Packets arriving in quick succession share one interrupt",
      "Several network adapters are joined to share one interrupt line"
    ],
    "answer": "Packets arriving in quick succession share one interrupt",
    "explanation": "**Interrupt coalescing** merges packets that arrive close together into a single interrupt, leaving the CPU more time to run the application."
  },
  {
    "question": "An administrator enables TCP segmentation offload on two servers. In which situation is this more likely to harm performance than to help it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The servers pass large segments of data to their NICs",
      "The servers have NICs that can add the TCP headers",
      "The servers are attached to the same high-speed LAN",
      "The servers communicate over a multi-hop WAN link"
    ],
    "answer": "The servers communicate over a multi-hop WAN link",
    "explanation": "**Segmentation offload** should improve performance on a high-speed LAN, but it is more likely to degrade it on a multi-hop WAN link."
  },
  {
    "question": "For IPv4 over a LAN, what are the sizes of the address that ARP takes as input and of the address it returns?",
    "codeBlock": "",
    "language": "",
    "options": [
      "128-bit input and 48-bit result",
      "32-bit input and 48-bit result",
      "48-bit input and 32-bit result",
      "32-bit input and 64-bit result"
    ],
    "answer": "32-bit input and 48-bit result",
    "explanation": "ARP converts a **32-bit** IPv4 address into a **48-bit** MAC address."
  },
  {
    "question": "Device A knows the IP address of device B on the same network, and A's ARP cache has no entry for it. In which order do the following happen?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Check cache, broadcast request, store mapping, receive reply",
      "Check cache, receive reply, broadcast request, store mapping",
      "Check cache, broadcast request, receive reply, store mapping",
      "Broadcast request, check cache, receive reply, store mapping"
    ],
    "answer": "Check cache, broadcast request, receive reply, store mapping",
    "explanation": "A first looks in its **ARP cache**, then broadcasts a request, receives the response carrying B's MAC address and stores it in the cache."
  },
  {
    "question": "How are the ARP request and the ARP response delivered?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The request is broadcast and the response is broadcast",
      "The request is broadcast and the response is unicast",
      "The request is unicast and the response is unicast",
      "The request is unicast and the response is broadcast"
    ],
    "answer": "The request is broadcast and the response is unicast",
    "explanation": "The requester is trying to find which device has the IP address, so the request is **broadcast**; the response is **unicast**."
  },
  {
    "question": "Why does a device keep IP-to-MAC mappings in an ARP cache after resolving them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To make each learned mapping permanent on the device",
      "To replace the IP address with the MAC address in packets",
      "To let hosts on other networks reach the device directly",
      "To avoid broadcasting again for later communication"
    ],
    "answer": "To avoid broadcasting again for later communication",
    "explanation": "The stored entry is used instead of sending another broadcast, which improves **network performance**."
  },
  {
    "question": "An administrator types the IP address and MAC address of a server into the ARP table of a workstation by hand. Which method of mapping is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Broadcast mapping",
      "Static mapping",
      "Dynamic mapping",
      "Reverse mapping"
    ],
    "answer": "Static mapping",
    "explanation": "In **static mapping** the IP and MAC addresses are inserted manually into the ARP table."
  },
  {
    "question": "An entry that appeared in a host's ARP table after an ARP broadcast request is no longer there some time later. Which explanation fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dynamic entries are temporary and cleared regularly",
      "The ARP cache keeps IP addresses but not MAC addresses",
      "Static entries are removed from the table after each use",
      "The ARP response for the entry was sent as a unicast"
    ],
    "answer": "Dynamic entries are temporary and cleared regularly",
    "explanation": "Entries created by an ARP request are **dynamic**: they are not permanent and are cleared on a regular basis."
  },
  {
    "question": "Host A wants to send data to host X, whose IP address it knows. In which case would A send an ARP request for X's MAC address?",
    "codeBlock": "",
    "language": "",
    "options": [
      "X is on a different network and is not in A's ARP cache",
      "X is on a different network and is already in A's ARP cache",
      "X is on A's network and is not in A's ARP cache",
      "X is on A's network and is already in A's ARP cache"
    ],
    "answer": "X is on A's network and is not in A's ARP cache",
    "explanation": "An ARP request is sent only when both devices are on the **same network**, and it is needed only if the cache has no entry for the IP address."
  },
  {
    "question": "In a LAN using a star topology, PC1 sends a message meant for PC4. What path does the message take?",
    "codeBlock": "",
    "language": "",
    "options": [
      "PC1 onto a single shared cable that links all PCs",
      "PC1 to the central node, which sends it on to PC4",
      "PC1 directly to PC4 over a link joining the two",
      "PC1 around a closed loop through PC2 and PC3"
    ],
    "answer": "PC1 to the central node, which sends it on to PC4",
    "explanation": "In a **star topology** devices are not linked to one another; the central node receives each message and sends it to the correct location."
  },
  {
    "question": "A network administrator installs a new switch to join three LAN segments. What must be done to the switch table?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each host's MAC address must be entered first",
      "It must be edited whenever a host is removed",
      "Each segment's IP address must be entered first",
      "Nothing, as it needs no manual configuration"
    ],
    "answer": "Nothing, as it needs no manual configuration",
    "explanation": "Switches are **plug-and-play**: the administrator connects the LAN segments to the interfaces, and the switch tables need no configuration at installation or when a host is removed."
  },
  {
    "question": "Why do the output interfaces of a switch have buffers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Frames cannot be received while the switch is sending others",
      "Frames may briefly arrive faster than the link can send them",
      "Frames must be converted from MAC addresses to IP addresses",
      "Frames must be held until the destination host asks for them"
    ],
    "answer": "Frames may briefly arrive faster than the link can send them",
    "explanation": "The rate of frames arriving for an output interface may temporarily exceed that link's capacity, so **buffers** hold them."
  },
  {
    "question": "A bridge separates a network of engineering workstations from a network of office PCs. One workstation sends a packet to another workstation. What does the bridge do for the office network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Keeps the packet off it, reducing its traffic",
      "Copies the packet to it to keep tables complete",
      "Amplifies the packet on it to extend coverage",
      "Routes the packet to it using an IP address"
    ],
    "answer": "Keeps the packet off it, reducing its traffic",
    "explanation": "If the destination is on the same network as the sender, the **bridge** need not forward the packet to other networks, which lowers traffic."
  },
  {
    "question": "Which statement correctly contrasts the addresses stored in the tables of a switch and a router?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A switch stores IP addresses; a router stores port numbers",
      "A switch stores IP addresses; a router stores MAC addresses",
      "A switch stores MAC addresses; a router stores IP addresses",
      "A switch stores port numbers; a router stores MAC addresses"
    ],
    "answer": "A switch stores MAC addresses; a router stores IP addresses",
    "explanation": "A switch keeps **MAC addresses** in a lookup table (Layer 2), while a router keeps **IP addresses** in its routing table (Layer 3)."
  },
  {
    "question": "Three ports of a router are each connected to a separate switch, every switch serves ten PCs, and no VLANs are configured. How many broadcast domains do these three LANs form?",
    "codeBlock": "",
    "language": "",
    "options": [
      "10",
      "30",
      "1",
      "3"
    ],
    "answer": "3",
    "explanation": "Each router port has its own **broadcast domain**, while a switch without VLANs has just one, giving three."
  },
  {
    "question": "Host A sends a frame to host B on a LAN, and a switch lies between them. To which device does host A address the frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To the switch, which readdresses it",
      "To all hosts, as a broadcast",
      "To the switch port facing host A",
      "To host B, not to the switch"
    ],
    "answer": "To host B, not to the switch",
    "explanation": "A host addresses a frame to the other host or router, **not to the switch**, and is unaware that a switch receives and forwards it."
  },
  {
    "question": "An office LAN reaches other networks through a gateway. Which of these exchanges does NOT pass through the gateway?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A PC sends a file to another PC on the same LAN",
      "A remote network sends data to a PC on the office LAN",
      "A PC requests a page from a server on another network",
      "A PC uploads a report to a server outside the LAN"
    ],
    "answer": "A PC sends a file to another PC on the same LAN",
    "explanation": "All traffic that passes across networks goes through the gateway; **internal communication between LAN nodes** does not."
  },
  {
    "question": "With respect to the OSI model, what distinguishes a gateway from other network devices?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It can function only at the data link layer",
      "It can function only at the transport layer",
      "It can function only at the physical layer",
      "It can function at any of the seven layers"
    ],
    "answer": "It can function at any of the seven layers",
    "explanation": "A **gateway** can operate at any OSI layer depending on its function, although the network gateway works at layer 3."
  },
  {
    "question": "Changes made at either of two nodes must be reflected at the other so that the two stay synchronised across networks. Which kind of gateway is suitable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bidirectional gateway",
      "Unidirectional gateway",
      "IoT gateway",
      "Internet-to-Orbit gateway"
    ],
    "answer": "Bidirectional gateway",
    "explanation": "A **bidirectional gateway** lets data travel in both directions and can serve as a synchronisation tool; a unidirectional one replicates changes one way only."
  },
  {
    "question": "A LAN must be extended over a long cable run, but the signal grows too weak before it reaches the far end. Which device, placed along the cable, addresses this problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Repeater",
      "Router",
      "Passive hub",
      "Gateway"
    ],
    "answer": "Repeater",
    "explanation": "A **repeater** amplifies or regenerates the attenuated signal at the physical layer before retransmitting it, increasing the coverage area."
  },
  {
    "question": "Four PCs are connected to a hub, and PC1 sends a data frame intended only for PC3. What does the hub do with the frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sends it out of all the other ports",
      "Routes it using PC3's IP address",
      "Holds it until PC3 requests it",
      "Sends it out of PC3's port and no other"
    ],
    "answer": "Sends it out of all the other ports",
    "explanation": "A **hub** cannot filter data; it broadcasts a frame to all other ports regardless of the intended destination."
  },
  {
    "question": "Several computers are connected through a single hub. How are they arranged in terms of collision domains?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All of them share one collision domain",
      "Each pair of them forms a collision domain",
      "Each of them has its own collision domain",
      "None of them belongs to a collision domain"
    ],
    "answer": "All of them share one collision domain",
    "explanation": "Because a hub broadcasts messages, every node connected through it stays in the **same collision domain**."
  },
  {
    "question": "What does an intelligent hub add to the capabilities of an active hub?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A longer maximum distance between nodes",
      "A power source of its own",
      "Regeneration of incoming signals",
      "Extra network management features"
    ],
    "answer": "Extra network management features",
    "explanation": "**Intelligent hubs** are active hubs with additional network management features; own power and signal regeneration already belong to active hubs."
  },
  {
    "question": "A switch has PC-A in VLAN 2 and PC-B in VLAN 3. What is needed for packets from PC-A to reach PC-B?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A broadcast sent by PC-A to all switch ports",
      "Inter-VLAN routing between the two VLANs",
      "A repeater placed between the two switch ports",
      "A second access link from the switch to PC-B"
    ],
    "answer": "Inter-VLAN routing between the two VLANs",
    "explanation": "Packets can pass from one VLAN to another only through **inter-VLAN routing**, because each VLAN is a separate broadcast domain."
  },
  {
    "question": "A switch has VLAN 1, a user-created VLAN 25 and the Cisco default VLAN 1002. An administrator wants to clean up the list. Which of these can be deleted?",
    "codeBlock": "",
    "language": "",
    "options": [
      "VLAN 1 and VLAN 25",
      "VLAN 25 only",
      "VLAN 1002 only",
      "VLAN 1 only"
    ],
    "answer": "VLAN 25 only",
    "explanation": "VLANs in the **2-1001** range can be created, edited and deleted. VLAN 1 and VLANs 1002-1005 cannot be removed."
  },
  {
    "question": "A large provider has used up the standard VLAN numbers and creates a VLAN with ID 2500. To which group does this ID belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The reserved VLAN IDs",
      "The standard VLAN range",
      "The FDDI and Token Ring defaults",
      "The extended VLAN range"
    ],
    "answer": "The extended VLAN range",
    "explanation": "IDs **1006-4094** form the extended VLAN range, while only 0 and 4095 are reserved."
  },
  {
    "question": "On a switch, port fa0/0 is assigned to VLAN 2, port fa0/1 to VLAN 3 and port fa0/2 to VLAN 2. A host on fa0/0 sends a broadcast. Which of the other two ports are in the same broadcast domain?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both fa0/1 and fa0/2",
      "Neither fa0/1 nor fa0/2",
      "Only fa0/2",
      "Only fa0/1"
    ],
    "answer": "Only fa0/2",
    "explanation": "Only fa0/2 shares **VLAN 2** with fa0/0; fa0/1 is in VLAN 3, a different broadcast domain."
  },
  {
    "question": "An old printer does not understand VLAN formats or membership. It is to be connected to a VLAN-aware bridge. Which link type and frame form should be used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Access link carrying tagged frames",
      "Trunk link carrying untagged frames",
      "Trunk link carrying tagged frames",
      "Access link carrying untagged frames"
    ],
    "answer": "Access link carrying untagged frames",
    "explanation": "**VLAN-unaware** devices connect through an access link, and all frames on that link must be untagged."
  },
  {
    "question": "Ten devices share one broadcast domain, but some multicast traffic is meant for only two of them. Why does placing those two users in their own VLAN improve performance?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The signals are regenerated before reaching the two users",
      "The switch no longer needs ports for the other devices",
      "The frames travel at a higher signal speed",
      "The traffic no longer reaches irrelevant devices"
    ],
    "answer": "The traffic no longer reaches irrelevant devices",
    "explanation": "A VLAN avoids sending broadcast and multicast traffic to **irrelevant locations**, which would otherwise waste bandwidth."
  },
  {
    "question": "A website lets private individuals auction their used bicycles and furniture to other private individuals. Which form of e-commerce is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "C2C",
      "B2B",
      "B2C",
      "G2C"
    ],
    "answer": "C2C",
    "explanation": "**C2C** (consumer-to-consumer) covers cases such as auctioning second-hand products online."
  },
  {
    "question": "Which description fits the usual role of an access point (AP)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A data link layer device that connects wireless devices to a network",
      "A device that converts digital data to analogue for a telephone line",
      "A transport layer device that translates between protocol families",
      "A physical layer device that sends every packet to all cable ports"
    ],
    "answer": "A data link layer device that connects wireless devices to a network",
    "explanation": "An **access point** generally refers to a wireless device, works at OSI layer 2 and can act as a bridge for wireless devices."
  },
  {
    "question": "An administrator wants an appliance that watches the network for harmful activity, logs information about it and reports it. Which one fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Web caching server",
      "Intrusion detection system",
      "Content filtering system",
      "Penetration testing device"
    ],
    "answer": "Intrusion detection system",
    "explanation": "An **intrusion detection system** monitors harmful or unauthorised traffic, records it and reports it."
  },
  {
    "question": "A water pipe is doubled in width, but water still flows at the same rate as before. What does this analogy show about networks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "More bandwidth always halves the latency of a connection",
      "More bandwidth does not by itself mean faster performance",
      "Throughput is always equal to the bandwidth of a link",
      "Jitter disappears once the capacity of a link is doubled"
    ],
    "answer": "More bandwidth does not by itself mean faster performance",
    "explanation": "**Bandwidth** is capacity, while speed is the transfer rate, so extra capacity alone does not increase speed."
  },
  {
    "question": "In which unit is the bandwidth of analogue equipment measured?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hertz",
      "Bits per second",
      "Frames per minute",
      "Milliseconds"
    ],
    "answer": "Hertz",
    "explanation": "Analogue bandwidth is measured in cycles per second, or **hertz (Hz)**."
  },
  {
    "question": "A link is rated at 50 Mbps, yet transfers over it actually achieve 32 Mbps. How are these two figures correctly described?",
    "codeBlock": "",
    "language": "",
    "options": [
      "50 Mbps is the bandwidth and 32 Mbps is the jitter",
      "50 Mbps is the throughput and 32 Mbps is the bandwidth",
      "50 Mbps is the throughput and 32 Mbps is the latency",
      "50 Mbps is the bandwidth and 32 Mbps is the throughput"
    ],
    "answer": "50 Mbps is the bandwidth and 32 Mbps is the throughput",
    "explanation": "**Bandwidth** is the potential of the network, whereas **throughput** is the actual measured rate of delivery."
  },
  {
    "question": "A network with 10 Mbps capacity passes an average of 18,000 frames per minute, each carrying 10,000 bits. What is its throughput?",
    "codeBlock": "",
    "language": "",
    "options": [
      "10 Mbps",
      "180 Mbps",
      "3 Mbps",
      "1.8 Mbps"
    ],
    "answer": "3 Mbps",
    "explanation": "**Throughput** = (18,000 x 10,000) / 60 = 3,000,000 bits per second, or 3 Mbps."
  },
  {
    "question": "The first bit of a message leaves the source at 0 ms. It reaches the destination at 20 ms, and the last bit of the message arrives at 70 ms. What is the latency of the message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "70 ms",
      "90 ms",
      "50 ms",
      "20 ms"
    ],
    "answer": "70 ms",
    "explanation": "**Latency** runs from the moment the first bit leaves the source until the final bit is delivered at the destination."
  },
  {
    "question": "A signal travels 3,000 km through a medium at a propagation speed of 2 x 10^8 m/s. What is the propagation time?",
    "codeBlock": "",
    "language": "",
    "options": [
      "150 ms",
      "1.5 ms",
      "60 ms",
      "15 ms"
    ],
    "answer": "15 ms",
    "explanation": "**Propagation time** = distance / propagation speed = 3 x 10^6 m / (2 x 10^8 m/s) = 0.015 s."
  },
  {
    "question": "What is the transmission time of a 4,000,000-bit message on a channel with a bandwidth of 8 Mbps?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0.05 second",
      "32 seconds",
      "2 seconds",
      "0.5 second"
    ],
    "answer": "0.5 second",
    "explanation": "**Transmission time** = message size / bandwidth = 4,000,000 / 8,000,000 = 0.5 s."
  },
  {
    "question": "On what does the time a router spends deciding where to send a packet mostly depend?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The bandwidth of the outgoing channel",
      "The length of the physical link",
      "The complexity of the protocol",
      "The number of packets already waiting"
    ],
    "answer": "The complexity of the protocol",
    "explanation": "This is the **processing delay**, and its cost is determined mostly by the complexity of the protocol."
  },
  {
    "question": "How does a jitter buffer reduce the effect of uneven packet arrival on a video stream?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It holds packets and supplies them at regular intervals",
      "It raises the bandwidth so that packets travel faster",
      "It discards late packets and resets the whole connection",
      "It sends every packet twice over two different links"
    ],
    "answer": "It holds packets and supplies them at regular intervals",
    "explanation": "The destination takes packets from the **jitter buffer**, which supplies each one at a regular interval."
  },
  {
    "question": "An administrator changes a router's settings after entering configure terminal and does not save them anywhere. What happens at the next system startup?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The router merges both files and keeps the newer commands",
      "The router is configured from the unchanged startup-config",
      "The router first copies the changes into startup-config",
      "The router is configured from the changed running-config"
    ],
    "answer": "The router is configured from the unchanged startup-config",
    "explanation": "**startup-config** is used during system startup, and the changes exist only in the running configuration unless they are copied to it."
  },
  {
    "question": "A router's current settings work correctly and must still be in place after a restart. Which command should be entered in privileged EXEC mode?",
    "codeBlock": "",
    "language": "",
    "options": [
      "show startup-config",
      "show running-config",
      "copy startup-config running-config",
      "copy running-config startup-config"
    ],
    "answer": "copy running-config startup-config",
    "explanation": "**copy running-config startup-config** saves the running configuration to the startup configuration, which is used at boot."
  },
  {
    "question": "A technician adds comment lines beginning with an exclamation mark while entering commands. Why are they missing when the active configuration is listed later?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Comments are executed as commands and then replaced",
      "Comments are displayed only after the router is rebooted",
      "Comments are not saved in the active copy or in NVRAM",
      "Comments are moved into the parser cache for later reuse"
    ],
    "answer": "Comments are not saved in the active copy or in NVRAM",
    "explanation": "**Comments** are not stored in the active configuration or NVRAM, although they can be listed in configuration files saved on a TFTP server."
  },
  {
    "question": "When the configure command asks for a source and the administrator chooses memory, what is loaded?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The startup configuration file",
      "Commands typed at the terminal",
      "Entries held in the parser cache",
      "A file held on a network server"
    ],
    "answer": "The startup configuration file",
    "explanation": "Configuring from **memory** loads the startup configuration file; the terminal and a network server are the other sources."
  },
  {
    "question": "Which configuration file would gain the most from the Parser Cache feature?",
    "codeBlock": "",
    "language": "",
    "options": [
      "One made up mostly of comment lines kept on a TFTP server",
      "One defining thousands of virtual circuits with changing numbers",
      "One in which every line is a different and unrelated command",
      "One containing a single hostname command and a few comments"
    ],
    "answer": "One defining thousands of virtual circuits with changing numbers",
    "explanation": "The **Parser Cache** reuses simplified parse graphs, so files that repeat similar commands with different numeric arguments benefit most."
  },
  {
    "question": "A control application accepts a packet only if it reaches the other host within 50 ms of being sent. Which network layer service does it need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Guaranteed delivery with bounded delay",
      "In-order delivery of packets",
      "Guaranteed delivery with no delay limit",
      "Guaranteed maximum jitter"
    ],
    "answer": "Guaranteed delivery with bounded delay",
    "explanation": "This service ensures that a packet arrives within a defined **host-to-host delay bound**."
  },
  {
    "question": "In Packet over SONET, at which level does SONET itself operate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Physical layer, carrying bit streams over fibre",
      "Application layer, converting files to frames",
      "Transport layer, ensuring reliable delivery",
      "Network layer, routing IP packets between hosts"
    ],
    "answer": "Physical layer, carrying bit streams over fibre",
    "explanation": "**SONET** is a physical layer protocol that sends digital bit streams over optical fibre."
  },
  {
    "question": "An administrator sets the MTU of an interface so that its frames carry 9000 bytes of payload. What are such frames called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Tagged frames",
      "Padded frames",
      "Runt frames",
      "Jumbo frames"
    ],
    "answer": "Jumbo frames",
    "explanation": "A frame with more than 1500 bytes of payload is a **jumbo frame**."
  },
  {
    "question": "Which LAN topology is the most extensively used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Tree topology",
      "Star topology",
      "Ring topology",
      "Bus topology"
    ],
    "answer": "Star topology",
    "explanation": "The **star** topology, with all nodes linked to a central node, is the most widely used."
  },
  {
    "question": "A hub passes signals on without cleaning or strengthening them, so the distance between nodes cannot be extended. What kind of hub is it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bridging router",
      "Active hub",
      "Intelligent hub",
      "Passive hub"
    ],
    "answer": "Passive hub",
    "explanation": "**Passive hubs** transmit signals without cleaning or enhancing them."
  },
  {
    "question": "One shared link must serve both VLAN-aware and VLAN-unaware devices, so it has to carry tagged as well as untagged frames. Which VLAN connection type is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inter-VLAN link",
      "Access link",
      "Trunk link",
      "Hybrid link"
    ],
    "answer": "Hybrid link",
    "explanation": "A **hybrid link** combines the trunk and access links, so both kinds of device and both kinds of frame are allowed."
  },
  {
    "question": "A file reaches its destination with no packet missing, but packet 3 is delivered before packet 2. Which network layer service would have prevented this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Guaranteed delivery with bounded delay",
      "Guaranteed delivery",
      "In-order packet delivery",
      "Guaranteed maximum jitter"
    ],
    "answer": "In-order packet delivery",
    "explanation": "The **in-order delivery** service guarantees that packets arrive in the same sequence in which they were sent; guaranteed delivery only ensures that they arrive."
  },
  {
    "question": "A character-oriented protocol uses $ as its end delimiter, and the message to be sent itself contains a $. What does the sender do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Adds a length field and leaves the $ unmarked",
      "Inserts an escape character to mark that $ as data",
      "Pads the frame until it reaches a fixed size",
      "Deletes the $ and asks the receiver to restore it"
    ],
    "answer": "Inserts an escape character to mark that $ as data",
    "explanation": "In **character (byte) stuffing**, an extra byte is put into the data so that a data character matching the delimiter is not taken as the end of the frame."
  },
  {
    "question": "A sliding window sender has filled its transmitting window of four frames and stopped. Acknowledgements for two of the frames then arrive. What does it do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Waits for the other two acknowledgements before sending",
      "Advances the window and sends four more frames",
      "Advances the window and sends two more frames",
      "Resends all four frames and waits again"
    ],
    "answer": "Advances the window and sends two more frames",
    "explanation": "The sender **advances the window** and sends further frames according to the number of acknowledgements received."
  },
  {
    "question": "Sixteen stations use the bit-map protocol, and every station always has a frame waiting. What is the contention overhead per data frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "1 bit",
      "4 bits",
      "16 bits",
      "8 bits"
    ],
    "answer": "1 bit",
    "explanation": "At high load the **N-bit contention period** is shared over N frames, giving an overhead of only **1 bit** per frame."
  },
  {
    "question": "The link statistics of a server show a growing count in the carrier field of its transmit statistics. Which cause should be investigated first?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A damaged or loose network cable, or a switch problem",
      "An interrupt coalescing setting that merges packets",
      "A set of packet filtering rules that discards traffic",
      "A shortage of network buffer memory on the host"
    ],
    "answer": "A damaged or loose network cable, or a switch problem",
    "explanation": "**Carrier** errors point to damaged or improperly connected cables and to switch issues; buffer shortage and filtering rules relate to **dropped** packets."
  },
  {
    "question": "Two PCs connected to the same hub each have a large file to send to the other. Which statement describes these transfers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both PCs send and receive at once, as each port is a collision domain",
      "A PC cannot send and receive at once, as transmission is half-duplex",
      "Both PCs send at once, as the hub filters frames to the right port",
      "The hub holds one file entirely and routes the other by IP address"
    ],
    "answer": "A PC cannot send and receive at once, as transmission is half-duplex",
    "explanation": "A **hub** uses **half-duplex** transmission and keeps all its nodes in one collision domain."
  },
  {
    "question": "How are the Internet and the World Wide Web related?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The Internet is the network infrastructure; the Web is software built on it",
      "The Web is a private network that works separately from the Internet",
      "The Web and the Internet are two names for one network infrastructure",
      "The Web is the network infrastructure; the Internet is software built on it"
    ],
    "answer": "The Internet is the network infrastructure; the Web is software built on it",
    "explanation": "The **Internet** is a network infrastructure, and the **Web** is a software architecture stacked on top of it."
  },
  {
    "question": "A furniture factory uses the Internet to order timber and fittings from the companies that supply it. Which form of e-commerce is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "B2C",
      "G2C",
      "C2C",
      "B2B"
    ],
    "answer": "B2B",
    "explanation": "**Business-to-Business (B2B)** is one business ordering from another, such as a manufacturer ordering parts from suppliers."
  },
  {
    "question": "The bandwidth of a link is doubled, while its length and medium stay the same and no other traffic uses it. What happens to the delays of a large message?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Propagation time halves and transmission time is unchanged",
      "Both transmission time and propagation time are halved",
      "Neither transmission time nor propagation time changes",
      "Transmission time halves and propagation time is unchanged"
    ],
    "answer": "Transmission time halves and propagation time is unchanged",
    "explanation": "**Transmission time** is message size divided by bandwidth, while **propagation time** depends on distance and propagation speed."
  },
  {
    "question": "In CSMA/CA, the timer started after sending a frame expires and no acknowledgement has arrived. What does the station do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Drops the frame after this single unsuccessful attempt",
      "Resends the frame at once without sensing the channel",
      "Treats the frame as delivered and sends the next one",
      "Waits for a back-off period and restarts the process"
    ],
    "answer": "Waits for a back-off period and restarts the process",
    "explanation": "Without a timely acknowledgement the station waits a **back-off** period before starting the procedure again."
  },
  {
    "question": "A designer of a very simple device accepts extra retransmissions and chooses Go-Back-N ARQ over Selective Repeat ARQ. What best justifies the choice?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Selective Repeat needs more complex sender and receiver logic",
      "Selective Repeat makes the sender stop and wait after each frame",
      "Selective Repeat cannot be used along with a sliding window",
      "Selective Repeat resends more frames after every single error"
    ],
    "answer": "Selective Repeat needs more complex sender and receiver logic",
    "explanation": "**Selective Repeat** retransmits less but adds complexity at both ends, since each frame must be recognised separately."
  },
  {
    "question": "A checksum receiver adds the incoming segments and the checksum in 1’s complement arithmetic and gets the 4-bit sum 1111. What does it do next?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Complements it to 0000 and discards the data",
      "Complements it to 0000 and accepts the data",
      "Keeps it as 1111 and accepts the data",
      "Keeps it as 1111 and discards the data"
    ],
    "answer": "Complements it to 0000 and accepts the data",
    "explanation": "The receiver **complements** the sum; 1111 becomes 0000, and a **zero** result means the data is accepted."
  },
  {
    "question": "A sliding window ARQ sender is configured with a window size of 1. Which behaviour does it then show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It behaves as Stop-and-Wait ARQ",
      "It buffers several later frames while resending one",
      "It sends frames continuously without any acknowledgement",
      "It behaves as rate-based flow control"
    ],
    "answer": "It behaves as Stop-and-Wait ARQ",
    "explanation": "**Stop-and-Wait ARQ** is the sliding window protocol with window size 1: one frame is sent, then the sender waits."
  },
  {
    "question": "On a certain network all nodes have the same priority, and any node with data sends as soon as the channel is idle, following no set order. Which category of multiple access protocol is in use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Controlled access",
      "Static channel allocation",
      "Channelization",
      "Random access"
    ],
    "answer": "Random access",
    "explanation": "**Random access** gives every node equal priority and imposes no timing or sequence; controlled access first establishes which station has authority to send."
  },
  {
    "question": "How does the adaptive tree walk protocol change the competition for a slot as traffic grows?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It lets fewer stations compete for each slot",
      "It gives every station its own slot in each round",
      "It lets all stations compete but lengthens each slot",
      "It lets more stations compete for each slot"
    ],
    "answer": "It lets fewer stations compete for each slot",
    "explanation": "With little traffic every station may try, as in ALOHA; under **heavy traffic** only a **small number** may compete for each slot."
  },
  {
    "question": "Noise corrupts one bit in each of several IEEE 802.3 frames. In which case is the damaged part outside what the CRC value is computed from?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The bit lies in the source address",
      "The bit lies in the length field",
      "The bit lies in the destination address",
      "The bit lies in the preamble"
    ],
    "answer": "The bit lies in the preamble",
    "explanation": "The **CRC** is formed from the destination address, source address, length and data fields, not the preamble."
  },
  {
    "question": "How do the roles of the preamble and the start of frame delimiter (SFD) differ in an IEEE 802.3 frame?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Preamble lets the receiver synchronise; SFD marks that the address comes next",
      "Preamble carries the destination address; SFD carries the source address",
      "Preamble detects damaged frames; SFD pads frames that are too short",
      "Preamble marks that the address comes next; SFD lets the receiver synchronise"
    ],
    "answer": "Preamble lets the receiver synchronise; SFD marks that the address comes next",
    "explanation": "The **preamble** lets the receiver lock on and synchronise bits, while the **SFD** signals that the destination address follows."
  },
  {
    "question": "In a bus LAN, PC-A transmits a message meant for PC-C. What happens at PC-B, which is attached to the same cable?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must hold a token before the signal can pass it",
      "The signal never reaches it, as the cable delivers only to PC-C",
      "The signal reaches it, but it does not accept the message",
      "It accepts the message and then forwards it to PC-C"
    ],
    "answer": "The signal reaches it, but it does not accept the message",
    "explanation": "On a **bus** the signal is carried to all nodes, and it is accepted only where the receiver’s **MAC or IP address** matches."
  },
  {
    "question": "Why can a data link layer bridge carry many different kinds of network layer packets?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It does not examine the payload of the frame",
      "It translates each payload into a common protocol",
      "It keeps a separate routing table for each protocol",
      "It rebuilds each packet with a new network address"
    ],
    "answer": "It does not examine the payload of the frame",
    "explanation": "A bridge moves frames hop by hop and **does not check the payload**, so the network layer protocol inside does not matter."
  },
  {
    "question": "A switch receives one frame and decides it should be dropped. For another frame, it picks the outgoing interface and moves the frame there. Which switch functions are these, in order?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routing, then forwarding",
      "Forwarding, then filtering",
      "Filtering, then routing",
      "Filtering, then forwarding"
    ],
    "answer": "Filtering, then forwarding",
    "explanation": "**Filtering** decides whether a frame is passed on or dropped; **forwarding** chooses the interface and moves the frame to it."
  }
];
