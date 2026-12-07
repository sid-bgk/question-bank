import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "An organisation replaces its single subnet with several subnets of a different type and topology. According to the design goals of the network layer, what should the transport layer on a host experience?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It takes over the routing of packets between the different new subnets",
      "It must learn the addressing scheme used inside every one of the subnets",
      "It is shielded from the change in the number, type and topology of subnets",
      "It must be redesigned to match the topology of each of the new subnets"
    ],
    "answer": "It is shielded from the change in the number, type and topology of subnets",
    "explanation": "A design goal is that the **transport layer** is protected against the number, type and topologies of the subnets used."
  },
  {
    "question": "What is the main purpose of multiplexing transport connections onto a network connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To raise a poor network quality of service",
      "To add resilience against connection failures",
      "To give accelerated data a higher priority",
      "To make optimal use of the network link"
    ],
    "answer": "To make optimal use of the network link",
    "explanation": "**Multiplexing** puts several end-to-end transport connections on a network connection for optimal link utilisation; resilience is the aim of splitting."
  },
  {
    "question": "When TSDUs from several transport connections are multiplexed, how does the receiving transport entity tell them apart?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By the credit value that the receiver has given to the sender",
      "By the connection endpoint identifier attached to each TSDU",
      "By the order in which the TSDUs happen to reach the receiver",
      "By the network access point address of the last router passed"
    ],
    "answer": "By the connection endpoint identifier attached to each TSDU",
    "explanation": "The transmitting entity attaches a **transport connection endpoint identifier (TCEPI)** to each TSDU, and the receiver uses it to identify the multiplexed TSDUs."
  },
  {
    "question": "A transport connection needs a better quality of service and more resilience to failures than a single network connection offers. Which function should the transport entity use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Splitting",
      "Multiplexing",
      "Concatenation",
      "Segmentation"
    ],
    "answer": "Splitting",
    "explanation": "**Splitting** sends the TPDUs of one transport connection over several network connections; multiplexing instead shares a network connection among transport connections."
  },
  {
    "question": "Why does splitting a transport connection make re-sequencing necessary?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Splitting strips away the header that was added to each of the TPDUs",
      "Splitting limits the user data of each transfer to only 16 octets",
      "Sending over several network connections can reorder the TSDUs",
      "Several transport connections end up sharing a single identifier"
    ],
    "answer": "Sending over several network connections can reorder the TSDUs",
    "explanation": "Splitting uses several network connections, which causes **TSDUs to be reordered**."
  },
  {
    "question": "Which statement correctly describes accelerated data transfer in the transport layer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It carries any integral number of octets and is chosen only by the user",
      "It carries any integral number of octets, but only in a single direction",
      "It has its own control flow and carries at most 16 octets of user data",
      "It shares the control flow of normal data and waits behind its queues"
    ],
    "answer": "It has its own control flow and carries at most 16 octets of user data",
    "explanation": "**Accelerated data transfer** has its own control flow, may take the highest priority and is limited to 16 octets of user data."
  },
  {
    "question": "Why does a transport entity map several TPDUs onto a single NSDU through concatenation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To spread one connection over many links",
      "To make an oversized TPDU fit the network",
      "To recover TPDUs lost in a connection reset",
      "To use the network service more efficiently"
    ],
    "answer": "To use the network service more efficiently",
    "explanation": "**Concatenation** is used to increase the efficiency of network service consumption."
  },
  {
    "question": "A receiving transport entity detects that an arriving TPDU has a content error. How is this TPDU handled?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It causes the transport connection to be released",
      "It is re-sequenced and passed on to the user",
      "It causes the network connection to be reassigned",
      "It is discarded and treated as a lost TPDU"
    ],
    "answer": "It is discarded and treated as a lost TPDU",
    "explanation": "**Content-error TPDUs** are discarded and considered lost; releasing the connection is the response to protocol failures."
  },
  {
    "question": "How does the transport layer's response to a protocol failure differ from its response to a signal failure of the network connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Protocol failure: duplicate TPDUs are deleted; signal failure: error detection bytes are inserted",
      "Protocol failure: the connection is released; signal failure: it is reassigned and resynchronised",
      "Protocol failure: the connection is reassigned and resynchronised; signal failure: it is released",
      "Protocol failure: error detection bytes are inserted; signal failure: duplicate TPDUs are deleted"
    ],
    "answer": "Protocol failure: the connection is released; signal failure: it is reassigned and resynchronised",
    "explanation": "On **protocol failures** the connection is relinquished, whereas on signal failures the network connection is reassigned and resynchronised."
  },
  {
    "question": "Why are the packets of a connectionless service called datagrams?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each packet is injected into the network and routed separately",
      "Each packet travels on a dedicated physical circuit to its receiver",
      "Each packet follows a route that was set up before transmission",
      "Each packet is sure to arrive in the order in which it was sent"
    ],
    "answer": "Each packet is injected into the network and routed separately",
    "explanation": "In connectionless service, **individual packets** are injected and routed separately, so they are called datagrams, like telegrams."
  },
  {
    "question": "In a datagram network, router A sends the first three packets of a message towards F through C, but sends the fourth through B because traffic has built up on the first path. What made this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A's routing table was changed, and packets are forwarded individually using it",
      "The transport layer on the source host rewrote the route of the fourth packet",
      "A released the existing virtual circuit and then set up a new one through B",
      "The fourth packet carried a reservation for resources on the links through B"
    ],
    "answer": "A's routing table was changed, and packets are forwarded individually using it",
    "explanation": "Datagrams are forwarded individually, so a **changed routing table** (here due to a bottleneck) can send a later packet another way."
  },
  {
    "question": "How does a virtual circuit-switched connection differ from a circuit-switched connection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It sends the data without building any route from sender to receiver",
      "It runs over a packet-switched network on a route others may also use",
      "It forms a dedicated physical channel that no other connection can use",
      "It avoids packet switching and reserves a physical circuit for each user"
    ],
    "answer": "It runs over a packet-switched network on a route others may also use",
    "explanation": "A **virtual circuit** only gives the impression of a dedicated channel over a packet-switched network; circuit switching forms a dedicated physical channel."
  },
  {
    "question": "Why are network resources often underutilised with connection-oriented services?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Duplicate data packets repeatedly occupy the links in use",
      "Resources have to be allocated before communication begins",
      "Every packet has to be routed separately across the network",
      "Packets arrive out of order and have to be sent once again"
    ],
    "answer": "Resources have to be allocated before communication begins",
    "explanation": "**Prior resource allocation** is required, so network resources are frequently underutilised."
  },
  {
    "question": "How are resources such as buffers, processors and bandwidth handled in virtual circuit and datagram networks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both reserve them in advance and release them only after the transmission is complete",
      "Virtual circuits reserve them in advance; datagram networks assign them as packets arrive",
      "Both assign them to each packet separately on a first-come, first-served basis on arrival",
      "Virtual circuits assign them as packets arrive; datagram networks reserve them in advance"
    ],
    "answer": "Virtual circuits reserve them in advance; datagram networks assign them as packets arrive",
    "explanation": "A virtual circuit **reserves** resources before transmission, while a datagram router assigns them first-come, first-served when a packet arrives."
  },
  {
    "question": "After a virtual circuit has been set up, how does the addressing information in its data packets compare with that in datagrams?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A VC packet carries the full addresses; a datagram carries just a VC number",
      "A VC packet carries no identifier; a datagram carries just a sequence number",
      "A VC packet carries just the VC number; a datagram carries the full addresses",
      "A VC packet carries just the destination; a datagram carries just the source"
    ],
    "answer": "A VC packet carries just the VC number; a datagram carries the full addresses",
    "explanation": "Addressing and route are decided during setup, so each packet needs only the **VC number**; every datagram holds the entire source and destination addresses."
  },
  {
    "question": "An organisation's main concern is keeping the cost of installing and maintaining a packet-switched network low. Which choice and reason fit?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Virtual circuit network, as it reserves nothing before transmission",
      "Datagram network, as it is much cheaper to install and maintain",
      "Datagram network, as it uses one fixed path with fixed resources",
      "Virtual circuit network, as it is much cheaper to install and maintain"
    ],
    "answer": "Datagram network, as it is much cheaper to install and maintain",
    "explanation": "**Datagram networks** are much cheaper to install and maintain; virtual circuits are more expensive."
  },
  {
    "question": "Why are datagram networks considered less reliable than virtual circuit networks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Their packets carry only a virtual circuit number as an address",
      "Their resources are released before the transfer has completed",
      "Their fixed paths cannot be changed when the traffic increases",
      "Their dynamic resource allocation techniques are error-prone"
    ],
    "answer": "Their dynamic resource allocation techniques are error-prone",
    "explanation": "Datagram networks are less reliable due to **error-prone dynamic resource allocation**, while virtual circuits rely on fixed paths and fixed resources."
  },
  {
    "question": "A router takes a packet from an input port, verifies its header and checksum, looks up the proper output port and passes the packet to it. Which router function is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Address mapping",
      "Routing",
      "Concatenation",
      "Forwarding"
    ],
    "answer": "Forwarding",
    "explanation": "**Forwarding** moves a packet from an input port to the proper output port; routing is the process of determining the optimal path."
  },
  {
    "question": "Which task is performed by the input port of a router?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Linking all of the other ports as a network within the network",
      "Sending packets from its queuing buffers on to an outgoing link",
      "Executing the routing protocols that are used to build its tables",
      "Terminating the physical link and decapsulating at the link layer"
    ],
    "answer": "Terminating the physical link and decapsulating at the link layer",
    "explanation": "The **input port** terminates the physical link, interoperates with the link layer (decapsulation) and determines the output port."
  },
  {
    "question": "In switching through memory, how is a packet moved from an input port to an output port?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It crosses one of the 2N buses that link the input and output ports",
      "The input port sends it straight out on to the outgoing network link",
      "It goes on a shared bus and is claimed by the port named in its token",
      "A CPU copies it, treating the ports as input and output devices"
    ],
    "answer": "A CPU copies it, treating the ports as input and output devices",
    "explanation": "**Switching through memory** uses a CPU to copy packets, with the ports serving as input and output devices."
  },
  {
    "question": "In a router that switches over a bus, a packet placed on the bus is visible to all output ports. How does it end up at only the intended port?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A separate bus is reserved between that input port and that output port",
      "A CPU copies the packet from the bus into the memory of the intended port",
      "A token added by the input port identifies the output port that takes it",
      "Each output port matches the packet's checksum against its port number"
    ],
    "answer": "A token added by the input port identifies the output port that takes it",
    "explanation": "The input port places a **token** on the packet; the matching output port accepts it, removes the token and forwards the packet."
  },
  {
    "question": "Several packets arriving on different input ports of a router must all leave through the same output port at once. How are they handled at that port?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are moved to other output ports that happen to be idle",
      "They are concatenated into one packet before they are transmitted",
      "They are held in queuing buffers until they can be transmitted",
      "They are returned to the input ports to be routed a second time"
    ],
    "answer": "They are held in queuing buffers until they can be transmitted",
    "explanation": "**Queuing buffers** are formed when several packets must be sent over the same output port, and the output port takes packets from them for transmission."
  },
  {
    "question": "Which component of a router executes routing protocols such as the link-state and distance-vector algorithms?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Input port",
      "Switching fabric",
      "Output port",
      "Routing processor"
    ],
    "answer": "Routing processor",
    "explanation": "The **routing processor** executes routing protocols and uses them to create the table that identifies the route and output port."
  },
  {
    "question": "The best route from router A to router K in a network is A-C-F-H-K. By the optimality principle, what is the best route from router F to router K?",
    "codeBlock": "",
    "language": "",
    "options": [
      "F-C-A-K",
      "F-H-K",
      "F-C-H-K",
      "F-H-C-K"
    ],
    "answer": "F-H-K",
    "explanation": "By the **optimality principle**, if a router lies on the best path to a destination, the best way from that router onward follows the same path, here **F-H-K**."
  },
  {
    "question": "The optimal routes from all sources to one particular destination form a tree rooted at that destination. What is this tree called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dendrogram",
      "Sink tree",
      "Forwarding table",
      "Spanning matrix"
    ],
    "answer": "Sink tree",
    "explanation": "The collection of optimal routes from every source to one destination forms a **sink tree** rooted at that destination."
  },
  {
    "question": "Why does a packet that is routed along a sink tree reach its destination within a finite and bounded number of hops?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A sink tree contains no loops",
      "A sink tree never changes when links go down",
      "A sink tree sends a copy on every outgoing line",
      "A sink tree gives every router the same hop count"
    ],
    "answer": "A sink tree contains no loops",
    "explanation": "Because there are **no loops** in a sink tree, a packet cannot circulate and therefore arrives in a bounded number of hops."
  },
  {
    "question": "Edge weights give transmission delay: A-B = 2, B-D = 7, A-C = 4, C-D = 3 and A-D = 10. Which path from A to D would a shortest path algorithm select?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A-B-D",
      "A-C-D",
      "A-B-A-C-D",
      "A-D"
    ],
    "answer": "A-C-D",
    "explanation": "The goal is the path with the least total weight: **A-C-D** costs 7, compared with 9 for A-B-D and 10 for the direct link."
  },
  {
    "question": "How are the distance values initialised in the Bellman-Ford algorithm for a source node s?",
    "codeBlock": "",
    "language": "",
    "options": [
      "s is set to 0 and all other nodes to infinity",
      "s is set to infinity and all other nodes to 0",
      "s and all of the other nodes are set to 0",
      "s is set to 0 and all other nodes to 1"
    ],
    "answer": "s is set to 0 and all other nodes to infinity",
    "explanation": "The distance from the source to **itself is 0**, while the distances to all other nodes start at **infinity**."
  },
  {
    "question": "While running Bellman-Ford, dist[u] = 6, dist[v] = 14 and the edge from u to v has weight 5. What happens to dist[v] when this edge is processed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is updated to 5",
      "It stays at 14",
      "It is updated to 19",
      "It is updated to 11"
    ],
    "answer": "It is updated to 11",
    "explanation": "Since dist[v] (14) is greater than dist[u] + weight (6 + 5 = 11), **dist[v] is updated to 11**."
  },
  {
    "question": "Dijkstra's algorithm keeps an array Q that starts with all the nodes of the graph and a set S that starts empty. What is their state when the algorithm finishes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both Q and S contain all of the nodes",
      "Q is empty and S contains all the nodes",
      "S is empty and Q contains all the nodes",
      "Q holds the source and S holds the rest"
    ],
    "answer": "Q is empty and S contains all the nodes",
    "explanation": "Nodes are processed until **Q is empty**, and each one is added to the visited set **S**, which finally includes every node."
  },
  {
    "question": "Router R is connected to routers P, Q, S and T. A packet arrives at R from Q, and R uses flooding. To which routers does R send it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "P, S and T",
      "The one router nearest the destination",
      "P, Q, S and T",
      "Q only"
    ],
    "answer": "P, S and T",
    "explanation": "In **flooding**, an arriving packet is sent on all outgoing lines except the one on which it arrived, so Q is left out."
  },
  {
    "question": "In a network deployed in a disaster area, many routers may fail at any time, and messages must still get through. Why might flooding be chosen?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each router sends just one copy, which keeps the load low",
      "Packets go to the destination alone, so no node is disturbed",
      "Routers first compute a sink tree, so no copy is wasted",
      "Packets can still find a way through when many routers fail"
    ],
    "answer": "Packets can still find a way through when many routers fail",
    "explanation": "Flooding is **highly durable**: even if a large number of routers fail, packets still find a way to the destination."
  },
  {
    "question": "In which situation is flooding most clearly inefficient?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A message must be broadcast to every node",
      "A packet is meant for only one destination",
      "Routers know nothing beyond their neighbours",
      "Many of the routers are likely to fail"
    ],
    "answer": "A packet is meant for only one destination",
    "explanation": "Flooding sends the packet to **all nodes** regardless of the destination, so it wastes capacity when only one node needs it."
  },
  {
    "question": "A network uses flooding and takes no measures to damp packet creation. What is the most likely outcome?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routers must exchange distance vectors more often",
      "Some connected nodes are never visited by the packet",
      "Duplicate packets multiply and can jam the network",
      "Packets are returned only on their arrival lines"
    ],
    "answer": "Duplicate packets multiply and can jam the network",
    "explanation": "Without damping, flooding tends to produce an **unlimited number of duplicate packets**, which can jam the network and hamper other traffic."
  },
  {
    "question": "A router forwards each incoming packet only on those lines that lead roughly in the direction of the destination. Which type of flooding is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reverse path forwarding",
      "Uncontrolled flooding",
      "Sequence number controlled flooding",
      "Selective flooding"
    ],
    "answer": "Selective flooding",
    "explanation": "In **selective flooding**, packets are sent only along paths that are roughly in the appropriate direction instead of all available paths."
  },
  {
    "question": "Node x has a link of cost 4 to its neighbour v, and v reports that its least cost to destination y is 7. What is the cost of the path from x to y that goes through v?",
    "codeBlock": "",
    "language": "",
    "options": [
      "11",
      "4",
      "7",
      "3"
    ],
    "answer": "11",
    "explanation": "The cost of going through v is **c(x,v) + dv(y)**, that is 4 + 7 = 11."
  },
  {
    "question": "In a distance vector network every link is assigned a cost of one unit. Route P to a destination crosses 3 links and route Q crosses 5 links. How do the two compare?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are equal, as every link costs one unit",
      "They cannot be compared without link bandwidth",
      "Q is better, with more links to share the load",
      "P is better, with a cost of 3 hops against 5"
    ],
    "answer": "P is better, with a cost of 3 hops against 5",
    "explanation": "With unit link costs, the cost is the **number of hops**, so the route with fewer links is more efficient."
  },
  {
    "question": "How does divisive hierarchical clustering differ from agglomerative hierarchical clustering?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Divisive starts with each point alone and merges from the bottom up",
      "Divisive groups labelled data points, whereas agglomerative does not",
      "Divisive fixes the number of clusters once and never changes it again",
      "Divisive starts with one big cluster and splits it from the top down"
    ],
    "answer": "Divisive starts with one big cluster and splits it from the top down",
    "explanation": "**Divisive** clustering treats all data points as one cluster and splits it (top-down); **agglomerative** clustering starts with separate points and merges them (bottom-up)."
  },
  {
    "question": "Agglomerative hierarchical clustering is applied to 12 data points. How many clusters exist just after the first merging step, in which the two closest points are joined?",
    "codeBlock": "",
    "language": "",
    "options": [
      "11",
      "12",
      "2",
      "6"
    ],
    "answer": "11",
    "explanation": "Each point starts as its own cluster (K = 12), and joining the two closest leaves **K - 1 = 11** clusters."
  },
  {
    "question": "In agglomerative hierarchical clustering, what is the dendrogram used for once a single large cluster has been formed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To remove the data points that do not share any features",
      "To compute the shortest path between its two closest points",
      "To divide it into several clusters as the problem requires",
      "To merge it with the data points that are still unlabelled"
    ],
    "answer": "To divide it into several clusters as the problem requires",
    "explanation": "After one large cluster is built, the **dendrogram** is used to break it into multiple clusters of similar data points, depending on the problem."
  },
  {
    "question": "What should an administrator expect on a router that still has only its default settings?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Interfaces are up, with IP addresses assigned but no routes",
      "Interfaces are up, with routes learned from its neighbours",
      "Interfaces are down, but IP addresses and routes are preset",
      "Interfaces are down, with no IP addresses or routes assigned"
    ],
    "answer": "Interfaces are down, with no IP addresses or routes assigned",
    "explanation": "In the default setup, **all interfaces are down** and no IP addresses or routes are assigned to any port or interface."
  },
  {
    "question": "Traffic records over a long period show that demand on a company's backbone keeps growing, so over several months the company adds routers and links. What is this approach called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Traffic-aware routing",
      "Admission control",
      "Provisioning",
      "Load shedding"
    ],
    "answer": "Provisioning",
    "explanation": "Adding resources such as routers and links, over months and guided by long-term trends, is **provisioning**."
  },
  {
    "question": "East and west halves of a network are joined only by links CF and EL. CF carries most of the traffic and has a large delay. If queueing delay is now included in the path weights, what is the expected effect on the new routing tables?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The weights are unaffected, so all routes remain as they were before",
      "Link EL becomes more attractive and east-west traffic shifts to it",
      "Both links are removed from every routing table until CF recovers",
      "Link CF becomes more attractive and EL stops carrying any traffic"
    ],
    "answer": "Link EL becomes more attractive and east-west traffic shifts to it",
    "explanation": "Including queueing in the weight penalises the congested link, so **EL** looks more appealing and the new routing tables send most east-west traffic through it."
  },
  {
    "question": "Routes in a network swing back and forth after load is included in the path weights. Under which weighting would this swinging not occur?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Weights based on the packet loss of the last minute",
      "Weights based on load changing over a wide range",
      "Weights based only on bandwidth and propagation delay",
      "Weights based only on the current queueing delay"
    ],
    "answer": "Weights based only on bandwidth and propagation delay",
    "explanation": "The oscillation does not happen if **load is disregarded** and only bandwidth and propagation delay are used."
  },
  {
    "question": "An engineer sets policies so that congestion does not arise in the first place, instead of reacting after queues have built up. Which category of congestion control is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Closed loop",
      "Load shedding",
      "Open loop",
      "Backpressure"
    ],
    "answer": "Open loop",
    "explanation": "**Open loop** policies prevent congestion before it occurs; closed loop techniques act after it has occurred."
  },
  {
    "question": "Why must retransmission timers be designed carefully under an open loop retransmission policy?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Resent packets cannot be accepted by the receiving side",
      "A timer is the only way to open a virtual circuit",
      "A lost packet must never be sent a second time",
      "Resent packets add traffic and can worsen congestion"
    ],
    "answer": "Resent packets add traffic and can worsen congestion",
    "explanation": "Retransmission can make the network more congested, so timers are designed to **avoid congestion while keeping efficiency high**."
  },
  {
    "question": "A sender transmits packets 1 to 6, and only packet 3 is lost. To keep retransmissions from adding to congestion, which window policy is preferable and why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Selective Repeat, as it resends the whole of the window",
      "Selective Repeat, as it resends just the missing packet",
      "Go-Back-N, as it resends just the missing packet",
      "Go-Back-N, as it resends packets already received"
    ],
    "answer": "Selective Repeat, as it resends just the missing packet",
    "explanation": "**Selective Repeat** retransmits only the packet that was missed, whereas Go-Back-N also resends packets that may have arrived, creating duplication."
  },
  {
    "question": "A request arrives to set up a new virtual circuit through a router that is likely to become congested if it accepts. What should the router do under an admission policy?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Accept it and drop old packets at once",
      "Pass the request on without any check",
      "Accept it and send a choke packet later",
      "Refuse to establish the connection"
    ],
    "answer": "Refuse to establish the connection",
    "explanation": "Under the **admission policy**, a router should not set up a virtual connection if the network is congested or likely to become so."
  },
  {
    "question": "A congested node applies backpressure and stops accepting packets from its upstream neighbour. What may happen to that neighbour?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It may become overburdened and refuse data from nodes above it",
      "It may send the same data to the congested node at a higher rate",
      "It may remove the virtual circuit and switch to flooding packets",
      "It may remain unaffected, as only the source is ever slowed down"
    ],
    "answer": "It may become overburdened and refuse data from nodes above it",
    "explanation": "The upstream node can itself become **overloaded** and then refuse data from the nodes above it."
  },
  {
    "question": "A sender transmits several packets and receives no acknowledgement for a long time. With no message from any node, it assumes the network is congested. Which technique is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Implicit signalling",
      "Backpressure",
      "Explicit signalling",
      "Choke packet"
    ],
    "answer": "Implicit signalling",
    "explanation": "In **implicit signalling** there is no communication from the congested nodes; the source infers congestion, for example from missing acknowledgements."
  },
  {
    "question": "How does explicit signalling differ from the choke packet technique?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The warning is passed hop by hop by refusing upstream data",
      "The warning is guessed by the source, not sent by any node",
      "The warning is a separate packet used on virtual circuits alone",
      "The warning is carried in data packets, not in a separate packet"
    ],
    "answer": "The warning is carried in data packets, not in a separate packet",
    "explanation": "**Explicit signalling** places the signal in the data packets, whereas the choke packet technique creates a separate packet."
  },
  {
    "question": "At what point is load shedding brought into use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When a network is being designed, before it carries any of its traffic",
      "When measures such as admission control fail to relieve congestion",
      "When long-term trends show that new links must be installed gradually",
      "When a receiver wants to acknowledge many packets with one message"
    ],
    "answer": "When measures such as admission control fail to relieve congestion",
    "explanation": "**Load shedding**, throwing away packets, is applied when efforts such as admission control, choke packets and fair queuing do not remove the congestion."
  },
  {
    "question": "In which situation can a computer be cabled directly to the modem instead of going through the router?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The computer has no Ethernet port and relies on a USB adapter",
      "The wireless network has no password set on the router or modem",
      "The modem has only one port and the router has several free ports",
      "No wireless devices or other network users need Internet access"
    ],
    "answer": "No wireless devices or other network users need Internet access",
    "explanation": "The router can be bypassed if the Internet does **not need to be available to wireless objects or other users** on the network."
  },
  {
    "question": "Two branch offices both run Ethernet, but the only link between them is a WAN of a different network type. Which technique links the two Ethernets so that the hosts need not deal with the WAN?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Flooding",
      "Tunnelling",
      "Fragmentation",
      "Load shedding"
    ],
    "answer": "Tunnelling",
    "explanation": "**Tunnelling** is used when source and destination networks of the same kind must be linked through a network of a different type."
  },
  {
    "question": "Host A on Ethernet-1 sends an IP packet to host B on Ethernet-2 across a WAN, through multiprotocol routers M1 and M2. To which device is the Ethernet frame that leaves host A directed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Host B",
      "A router inside the WAN",
      "Router M2",
      "Router M1"
    ],
    "answer": "Router M1",
    "explanation": "Host A puts the IP packet, which carries B's IP address, into an Ethernet frame **directed to the multiprotocol router M1**."
  },
  {
    "question": "In a tunnel between multiprotocol routers M1 and M2, why can hosts A and B on the two Ethernets ignore the WAN in between?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The hosts convert their IP packets into WAN packets before sending them",
      "The WAN adopts the Ethernet frame format while the tunnel is in use",
      "M1 and M2 understand both IP and WAN packets and handle the crossing",
      "The WAN delivers Ethernet frames unchanged from one host to the other"
    ],
    "answer": "M1 and M2 understand both IP and WAN packets and handle the crossing",
    "explanation": "The **multiprotocol routers** understand both IP and WAN packets, so the WAN acts like a large tunnel between them."
  },
  {
    "question": "Why is reassembly of fragments normally left to the destination host?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The destination host is the only device that is able to fragment a datagram",
      "Fragments share a single header that only the destination host is able to read",
      "Each fragment has become a separate datagram and the split is hard to reverse",
      "Gateways are able to split packets but are never able to add headers to the pieces"
    ],
    "answer": "Each fragment has become a separate datagram and the split is hard to reverse",
    "explanation": "Once split, **each fragment is an individual datagram** and the process is hard to reverse, so reassembly is normally done at the destination host."
  },
  {
    "question": "Gateway G1 splits a large packet as it enters network 1, and gateway G2 at the exit of network 1 recombines all the pieces before forwarding the packet to network 2. What type of fragmentation is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Tunnelled fragmentation",
      "Non-transparent fragmentation",
      "Destination fragmentation",
      "Transparent fragmentation"
    ],
    "answer": "Transparent fragmentation",
    "explanation": "Because G2 reassembles the pieces before the next network sees them, the fragmentation is **transparent** to subsequent networks."
  },
  {
    "question": "Which of these is a drawback of the transparent fragmentation strategy?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Subsequent networks must carry all the unassembled fragments",
      "The exit gateway must know when all fragments have arrived",
      "Every host must have the ability to reconstruct fragments",
      "Reassembly is postponed until the pieces reach the destination"
    ],
    "answer": "The exit gateway must know when all fragments have arrived",
    "explanation": "An exit gateway that recombines fragments has to **know when it has received all of them**."
  },
  {
    "question": "Why does the total overhead rise when a packet is divided into more fragments?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each fragment is sent twice for error control",
      "Each fragment must carry its own header",
      "Each fragment must set up its own circuit",
      "Each fragment is padded to the original size"
    ],
    "answer": "Each fragment must carry its own header",
    "explanation": "Every fragment needs **its own header**, so more fragments mean more header data in total."
  },
  {
    "question": "Two hosts are connected to the same IPv4 network without any subnetting. How should the two parts of their addresses compare?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Different network parts and host parts",
      "Same network part, different host parts",
      "Different network parts, same host part",
      "Same network part and same host part"
    ],
    "answer": "Same network part, different host parts",
    "explanation": "Every host on a network shares the **network component**, while the host part must differ to identify each computer uniquely."
  },
  {
    "question": "Why are two addresses subtracted when counting the usable host addresses of an IPv4 network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The first is the network number and the last is the broadcast address",
      "The first is kept for research and the last is kept for multicasting",
      "The first is the loopback address and the last is a multicast address",
      "The first is the subnet mask and the last is the address of the router"
    ],
    "answer": "The first is the network number and the last is the broadcast address",
    "explanation": "The first address is the **network number** and the last is reserved as the **broadcast IP**, so neither can be given to a host."
  },
  {
    "question": "An organisation needs one classful network that can hold about 500,000 hosts. Which class must it use?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Class B",
      "Class C",
      "Class A",
      "Class D"
    ],
    "answer": "Class A",
    "explanation": "Class B offers 65534 hosts per network and Class C only 254, whereas **Class A** supports 16777214."
  },
  {
    "question": "How does Class C compare with Class B in the numbers of networks and hosts it provides?",
    "codeBlock": "",
    "language": "",
    "options": [
      "More networks, but fewer hosts in each network",
      "Fewer networks, but more hosts in each network",
      "More networks, and more hosts in each network",
      "Fewer networks, and fewer hosts in each network"
    ],
    "answer": "More networks, but fewer hosts in each network",
    "explanation": "Class C has 2097152 networks with 254 hosts each, while Class B has 16384 networks with 65534 hosts each."
  },
  {
    "question": "In the default format of a Class B address, how are the four octets shared between the network and the host?",
    "codeBlock": "",
    "language": "",
    "options": [
      "One for the network, three for the host",
      "Two for the network, two for the host",
      "Four for the network, none for the host",
      "Three for the network, one for the host"
    ],
    "answer": "Two for the network, two for the host",
    "explanation": "The **Class B** format is 10NNNNNN.NNNNNNNN.HHHHHHHH.HHHHHHHH: two octets for the network and two for the host."
  },
  {
    "question": "Why does a Class D address have no subnet mask?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its data is not meant for a specific host, so no host part is needed",
      "Its addresses are used only for loopback testing inside one machine",
      "Its network part changes each time that a packet crosses a router",
      "Its host part is so large that no mask is able to cover all of its bits"
    ],
    "answer": "Its data is not meant for a specific host, so no host part is needed",
    "explanation": "Class D is for **multicasting**, where data is not intended for one particular host, so no host address has to be separated out."
  },
  {
    "question": "A researcher finds the address 245.10.1.1 in an experimental setup. To which class and use does it belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Class C, used for small host networks",
      "Class B, used for medium-sized networks",
      "Class D, kept for multicast groups",
      "Class E, kept for research and study"
    ],
    "answer": "Class E, kept for research and study",
    "explanation": "The range from 240.0.0.0 to 255.255.255.254 is **Class E**, kept for research and development or study."
  },
  {
    "question": "An IPv6 address is written in full in colon-hexadecimal form. How many groups does it contain, and how many bits does each group represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "16 groups of 8 bits each",
      "8 groups of 8 bits each",
      "8 groups of 16 bits each",
      "4 groups of 32 bits each"
    ],
    "answer": "8 groups of 16 bits each",
    "explanation": "There are **eight groups**, each representing two bytes, for 128 bits in total."
  },
  {
    "question": "Which is a correct shortened form of the IPv6 address 2001:0db8:0000:0000:0000:ff00:0042:8329?",
    "codeBlock": "",
    "language": "",
    "options": [
      "2001:db8::ff00:42:8329",
      "2001:db8::ff:42:8329",
      "21:db8::ff00:42:8329",
      "2001:db8::ff00::42:8329"
    ],
    "answer": "2001:db8::ff00:42:8329",
    "explanation": "**Leading zeros** in a block may be dropped and one run of zero blocks becomes `::`; trailing zeros, as in ff00, must stay."
  },
  {
    "question": "Why may the double colon (::) appear only once in a compressed IPv6 address?",
    "codeBlock": "",
    "language": "",
    "options": [
      "With two of them, the full address could not be recovered",
      "With two of them, the address would grow to more than 128 bits",
      "Only one block in any IPv6 address is able to hold all zeros",
      "The second one would be read as the start of a subnet mask"
    ],
    "answer": "With two of them, the full address could not be recovered",
    "explanation": "If `::` were used twice, there would be **no way to tell how many zero blocks each one stands for**, so the regular form could not be restored."
  },
  {
    "question": "An IPv6 address with long runs of zeros is written in a compressed form with only three visible blocks. How much memory does a computer use to hold the address?",
    "codeBlock": "",
    "language": "",
    "options": [
      "32 bits, as for an IPv4 address",
      "64 bits, as the zero half is not stored",
      "128 bits, as for the uncompressed form",
      "48 bits, 16 for each visible block"
    ],
    "answer": "128 bits, as for the uncompressed form",
    "explanation": "Compression only affects readability; the address **always occupies 128 bits** in memory."
  },
  {
    "question": "A server is fitted with two network interface cards. What follows for its IP addressing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must share one address between cards, since addresses belong to hosts",
      "It needs a subnet mask on one card and a slash prefix on the other card",
      "It can use only one card at a time, since a host has one interface ID",
      "It can have several addresses, since addresses belong to interfaces"
    ],
    "answer": "It can have several addresses, since addresses belong to interfaces",
    "explanation": "An IP address is related to the **network interface (NIC)**, so a host with several NICs can have several addresses."
  },
  {
    "question": "What is the benefit of giving out IPv6 network prefixes according to geographic location?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routers can keep routes by region and so save resources",
      "Providers can reuse one prefix on several continents at once",
      "Hosts can drop the interface ID and so shorten each address",
      "Packets can skip all header checks at routers inside a region"
    ],
    "answer": "Routers can keep routes by region and so save resources",
    "explanation": "A router only needs to know how to reach **Asian prefixes, American prefixes and so on**, saving memory and processing instead of holding a route for each prefix."
  },
  {
    "question": "A router receives a packet that uses a link-local IPv6 address and is meant for a host beyond that link. What does the router do with it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sends a copy of it out of every other interface",
      "Converts the address to a public one and sends it",
      "Forwards it using the default network prefix",
      "Drops it, as such packets are not routed"
    ],
    "answer": "Drops it, as such packets are not routed",
    "explanation": "A link-local address is used only on a single link, so **routers drop** such packets."
  },
  {
    "question": "A service is offered from many locations under one IPv6 address, and a client's packet should reach only one of them, preferably the nearest. Which address type fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Link-local",
      "Anycast",
      "Multicast",
      "Site-local"
    ],
    "answer": "Anycast",
    "explanation": "An **anycast** address is assigned to a collection of interfaces, and a packet sent to it is received by only one member, usually the nearest."
  },
  {
    "question": "IPv6 has no broadcast addresses. How is information then conveyed to all nodes on a segment?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By using multicast addresses that nodes listen on",
      "By sending a unicast copy to each node in turn",
      "By using the directed broadcast address kept from IPv4",
      "By using anycast to reach the nearest node"
    ],
    "answer": "By using multicast addresses that nodes listen on",
    "explanation": "Broadcasts are replaced by the **multicast** idea: several nodes subscribe to an address and listen to it."
  },
  {
    "question": "How is the interface ID of a link-local address generally formed with the EUI-64 technique?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The MAC address is halved and FFFE goes between",
      "The MAC address is repeated twice to fill 64 bits",
      "The registry ID is joined to the provider ID",
      "The IPv4 address is copied and FE80 is appended"
    ],
    "answer": "The MAC address is halved and FFFE goes between",
    "explanation": "**EUI-64** splits the NIC's MAC address into the OUI and the NIC-specific part and places FFFE between them."
  },
  {
    "question": "Why is ICMP needed alongside IP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IP has no built-in way to send error and control messages",
      "IP has no way to place source addresses in its headers",
      "IP cannot carry data between two different networks",
      "IP has no method of dividing large packets into fragments"
    ],
    "answer": "IP has no built-in way to send error and control messages",
    "explanation": "**ICMP** supplies error reporting and management inquiries because IP lacks its own mechanism for them."
  },
  {
    "question": "A host sends data through router R1, which passes it to router R2, although the host has a direct path to R2. What does R1 do through ICMP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sends an unreachable message telling the host to stop",
      "Sends a time exceeded message telling the host to resend",
      "Sends a source quench telling the host to slow down",
      "Sends a redirect telling the host to use R2 directly"
    ],
    "answer": "Sends a redirect telling the host to use R2 directly",
    "explanation": "R1 issues a **redirect** so that the host changes its routing information and sends later packets to R2."
  },
  {
    "question": "Why is IP multicasting more efficient than ordinary Internet transmission when a large volume of data goes to many recipients?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each recipient compresses the packets before they are forwarded",
      "Every recipient acknowledges a packet before the next is sent",
      "A separate connection is set up for each pair of endpoints",
      "Only one set of data packets is sent for all destinations"
    ],
    "answer": "Only one set of data packets is sent for all destinations",
    "explanation": "Recipients **share the same source**, so a single set of packets serves all destinations instead of one connection each."
  },
  {
    "question": "What makes it difficult to build a reliable multicast version of TCP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multicast packets are unable to carry any destination address",
      "TCP-like acknowledgements from receivers would cause implosion",
      "A multicast group can contain no more than two receiving hosts",
      "Routers are never able to forward packets sent to a group"
    ],
    "answer": "TCP-like acknowledgements from receivers would cause implosion",
    "explanation": "The problem is handling all the acknowledgements: TCP-like ACKs would cause **ACK implosion**."
  },
  {
    "question": "A multicast designer wants receivers to rebuild lost data from the data they did receive. Which idea fits this goal?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Negative acknowledgement",
      "Forward error correction",
      "Acknowledgement aggregation",
      "Source quench messaging"
    ],
    "answer": "Forward error correction",
    "explanation": "**Forward error correction (FEC)** sends redundant information so that lost data can be recomputed from what was received."
  },
  {
    "question": "An organisation proposes to place all of its more than 16,000,000 hosts in one IP network so that no addresses are left over. What is the main problem with this plan?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Broadcast and collision would stop the network from running",
      "The network portion of each address would exceed 32 bits",
      "The hosts could no longer be given any subnet mask at all",
      "Most of the addresses in the block would be left unused"
    ],
    "answer": "Broadcast and collision would stop the network from running",
    "explanation": "Such a network would never run because of **broadcast and collision**; leaving addresses unused is the problem of the opposite choice, putting too few hosts in it."
  },
  {
    "question": "How does creating subnets help traffic in a large network that is suffering from bottlenecks?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Traffic crosses fewer routers by taking shorter mini-routes",
      "Every packet is made longer so that fewer packets are sent",
      "Traffic is all moved onto one common path across the system",
      "Hosts stop needing any addresses for local communication"
    ],
    "answer": "Traffic crosses fewer routers by taking shorter mini-routes",
    "explanation": "Subnetting creates **smaller mini-routes** within a larger network, which limits the number of routers traffic must pass through and lets it travel the shortest distance feasible."
  },
  {
    "question": "A technician records only the value 172.168.10.1 for a new interface. Why is this record incomplete?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Without a fifth octet, the address is shorter than the required 32 bits",
      "Without binary notation, the interface cannot be identified at all",
      "Without a subnet mask, the network and host portions are unclear",
      "Without a broadcast address, the four octets cannot be put in order"
    ],
    "answer": "Without a subnet mask, the network and host portions are unclear",
    "explanation": "An IP address and a **subnet mask** work together; the mask is what separates the network portion from the host portion."
  },
  {
    "question": "Why is classful IP addressing considered inflexible when an organisation wants more networks with fewer hosts in each?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each class has a default mask that fixes both counts",
      "Each class gives every network the very same number of hosts",
      "Each class needs a separate router for every single one of its hosts",
      "Each class allows bits to be borrowed only from the network part"
    ],
    "answer": "Each class has a default mask that fixes both counts",
    "explanation": "Every class has its own **default subnet mask**, and classful addressing does not allow the number of hosts to be reduced or the number of networks to be increased."
  },
  {
    "question": "Two bits are borrowed from the host portion of a class A network, which by default has 24 host bits. What is the result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "4 subnets with 4,194,304 hosts each",
      "4 subnets with 4,194,302 hosts each",
      "2 subnets with 4,194,302 hosts each",
      "4 subnets with 8,388,606 hosts each"
    ],
    "answer": "4 subnets with 4,194,302 hosts each",
    "explanation": "Two borrowed bits give 2^2 = **4 subnets** and leave 22 host bits, so each has 2^22 - 2 = 4,194,302 hosts; 8,388,606 is the figure for one borrowed bit."
  },
  {
    "question": "Why can subnetting not use more than 30 bits of an IPv4 address as network bits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routers cannot apply the AND operation past 30 bits",
      "A subnet mask can hold no more than 30 one bits",
      "The last two bits are reserved for the address class",
      "Fewer than two usable hosts would remain"
    ],
    "answer": "Fewer than two usable hosts would remain",
    "explanation": "The first and last addresses of each subnet are the **subnet number** and **broadcast address**, so using more than 30 network bits leaves fewer than two hosts per subnet."
  },
  {
    "question": "What is the subnet address for the host 192.168.10.77/28?",
    "codeBlock": "",
    "language": "",
    "options": [
      "192.168.10.0",
      "192.168.10.64",
      "192.168.10.79",
      "192.168.10.72"
    ],
    "answer": "192.168.10.64",
    "explanation": "The **subnet address** is the IP address ANDed with the mask. The /28 mask ends in 240, and 77 AND 240 = 64."
  },
  {
    "question": "How many hosts can each subnet hold when the subnet mask is 255.255.252.0?",
    "codeBlock": "",
    "language": "",
    "options": [
      "1024",
      "510",
      "1022",
      "254"
    ],
    "answer": "1022",
    "explanation": "The mask has 22 one bits, so the number of hosts is 2^(32 - 22) - 2 = **1022**; 1024 forgets to subtract the two reserved addresses."
  },
  {
    "question": "The mask of the address 175.16.56.40 is changed from /24 to /16. Which part of the address now identifies the host?",
    "codeBlock": "",
    "language": "",
    "options": [
      "175.16",
      "56.40",
      "40",
      "16.56.40"
    ],
    "answer": "56.40",
    "explanation": "With **/16**, the first two octets form the network portion and the final two octets, 56.40, form the host portion."
  },
  {
    "question": "A designer must carry IPv4 and IPv6 to thousands of clients and wants the design to scale easily. Why is one dual-stack layer 3 interface per link preferred over two separate interfaces?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It removes the need for any IPv4 addresses on the link",
      "It keeps the two kinds of traffic on separate VLANs",
      "It gives separate traffic statistics on every device",
      "It needs only half as many layer 3 interfaces"
    ],
    "answer": "It needs only half as many layer 3 interfaces",
    "explanation": "A single interface with both addresses needs **half as many layer 3 interfaces** as two separate ones, which allows easier scaling and may save physical ports."
  },
  {
    "question": "An operator's equipment cannot report IPv4 and IPv6 traffic statistics separately when both share one interface, and the operator needs these figures. Which design is the practical choice for now?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Links that are configured with link-local addresses only",
      "One BGP session that conveys both IPv4 and IPv6 routes",
      "A single layer 3 interface carrying both address families",
      "Separate physical or logical links for IPv4 and IPv6"
    ],
    "answer": "Separate physical or logical links for IPv4 and IPv6",
    "explanation": "Using **separate links** for the two protocols is mainly a way to work around equipment constraints, such as the lack of separate IPv4 and IPv6 statistics."
  },
  {
    "question": "An administrator several hops away needs to ping an inter-router interface that has only a link-local address. What must the administrator do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Run a traceroute, which will report that interface's address",
      "Log on to a directly connected device and ping from there",
      "Look up a DNS name for the interface and ping it remotely",
      "Ping the link-local address directly from the remote desk"
    ],
    "answer": "Log on to a directly connected device and ping from there",
    "explanation": "A link-local-only interface cannot be pinged from a device that is not on the link, so debugging is done from a **directly connected device**."
  },
  {
    "question": "In which situation must an IPv6 static route use a global or unique-local next-hop address instead of a link-local one?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The link also carries IPv4 traffic",
      "The next hop is an adjacent router",
      "The router must send Redirects for it",
      "The static route is multi-hop"
    ],
    "answer": "The static route is multi-hop",
    "explanation": "A link-local next hop is ineffective when the static route is **indirect (multi-hop)** or is redistributed into another routing protocol, so a GUA or ULA must be used."
  },
  {
    "question": "A dual-stack peering carries IPv6 routes over a BGP session that runs on IPv4. IPv6 connectivity fails locally while IPv4 stays up. What happens?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The IPv4 session is torn down along with IPv6 links",
      "IPv6 routes are withdrawn, and traffic is rerouted",
      "IPv6 routes are converted into working IPv4 routes",
      "IPv6 routes are still exchanged, causing a blackhole"
    ],
    "answer": "IPv6 routes are still exchanged, causing a blackhole",
    "explanation": "Route information travels over a different transport plane than the data, so IPv6 routes keep being exchanged although IPv6 connectivity has failed, which produces a **blackhole**."
  },
  {
    "question": "What is the advantage of running two separate routing protocols for IPv4 and IPv6 inside a network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Routers have only one set of mechanisms to maintain",
      "Edge devices use fewer resources than with one protocol",
      "Staff need to understand only one of the two protocols",
      "A fault in one is unlikely to affect the other"
    ],
    "answer": "A fault in one is unlikely to affect the other",
    "explanation": "Two protocols give a **clear distinction** between IPv4 and IPv6 routing; the costs are two sets of mechanisms and staff who must know both."
  },
  {
    "question": "An engineer wants to split an IPv6 /48 block into smaller subnets whose boundaries are easy for people to tell apart. Which new prefix length best meets this aim?",
    "codeBlock": "",
    "language": "",
    "options": [
      "/49",
      "/51",
      "/52",
      "/50"
    ],
    "answer": "/52",
    "explanation": "Prefix lengths that are **multiples of four** make IPv6 subnets easier to differentiate, and 52 is such a multiple."
  },
  {
    "question": "An IPv6 address is written with a prefix length of 56. What does this number state?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The address is only 56 bits long",
      "The last 56 bits define the network",
      "The first 56 bits define the network",
      "The subnet can hold only 56 hosts"
    ],
    "answer": "The first 56 bits define the network",
    "explanation": "**Prefix length** works like CIDR masking: it specifies how many bits of the address define the network."
  },
  {
    "question": "A site receives an IPv6 assignment bigger than a /64 and needs a LAN, a DMZ and a guest network. How is such an assignment normally used?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Whole block for the LAN, with link-local for the others",
      "First /64 for the LAN, the rest divided among the others",
      "First /64 for the guests, with the rest left unused",
      "One shared /64 for all three of the networks together"
    ],
    "answer": "First /64 for the LAN, the rest divided among the others",
    "explanation": "In assignments bigger than /64, the **first /64** normally serves the LAN and the remainder is subdivided for uses such as a DMZ, guest network or VPN tunnel."
  },
  {
    "question": "How does the way an IPv6 host finds its neighbours on a local segment differ from the IPv4 method?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It uses NDP with ICMPv6 multicasts instead of ARP broadcasts",
      "It uses ARP broadcasts that now carry the longer IPv6 addresses",
      "It uses DHCP6 prefix delegation instead of any ARP broadcasts",
      "It uses an eBGP session with every neighbour on the segment"
    ],
    "answer": "It uses NDP with ICMPv6 multicasts instead of ARP broadcasts",
    "explanation": "IPv4 hosts use ARP broadcasts, while IPv6 hosts use the **Neighbor Discovery Protocol**, which sends ICMPv6 packets to reserved multicast addresses."
  },
  {
    "question": "Which messages are used to locate IPv6 routers on a network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "IPv4 ICMP redirect messages",
      "ARP broadcast messages",
      "Router Advertisement messages",
      "BGP session messages"
    ],
    "answer": "Router Advertisement messages",
    "explanation": "**Router Advertisement (RA)** messages are used to locate IPv6 routers, with IPv6-enabled routers declaring themselves on the network."
  },
  {
    "question": "What does DHCP6 prefix delegation provide to a client such as an inner router?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A list of neighbouring hosts",
      "A routed IPv6 subnet",
      "A hardware (MAC) address",
      "A single link-local address"
    ],
    "answer": "A routed IPv6 subnet",
    "explanation": "Through **prefix delegation**, a routed IPv6 subnet is sent to a DHCP6 client, and an edge router can provide it to routers inside the network."
  },
  {
    "question": "A router on the route of a connection-oriented service fails during communication. Which drawback of such services does this expose?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Duplicate packets appear at the receiver",
      "Packets may reach the receiver out of order",
      "No other option is left for communicating",
      "Resources are assigned only as packets arrive"
    ],
    "answer": "No other option is left for communicating",
    "explanation": "A drawback of **connection-oriented services** is that there is no alternative way to communicate when a router fails or the network is congested."
  },
  {
    "question": "Which routing protocol is a common application of the distance vector algorithm?",
    "codeBlock": "",
    "language": "",
    "options": [
      "OSPF",
      "RIP",
      "ICMP",
      "IS-IS"
    ],
    "answer": "RIP",
    "explanation": "**RIP**, along with ARPANET, is one of the most common applications of distance vector routing."
  },
  {
    "question": "A program sends a packet to an address in the 127.x.x.x range. For what purpose is this range assigned?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multicasting",
      "Research",
      "Loopback",
      "Broadcasting"
    ],
    "answer": "Loopback",
    "explanation": "The **127.x.x.x** range is set aside for loopback IP addresses."
  },
  {
    "question": "In a distance vector network, one router sends and processes its updates at moments quite different from those of the others, and the algorithm still operates. Which property of the algorithm allows this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is iterative",
      "It is asynchronous",
      "It is non-adaptive",
      "It is hierarchical"
    ],
    "answer": "It is asynchronous",
    "explanation": "The algorithm is **asynchronous**: its nodes do not have to function in lockstep. Iterative refers to repeating until no more information can be exchanged."
  },
  {
    "question": "How do flooding and the distance vector algorithm differ in their classification as routing methods?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Flooding is non-adaptive, while distance vector is dynamic",
      "Flooding is dynamic, while distance vector is non-adaptive",
      "Flooding is distributed, while distance vector is centralised",
      "Flooding is iterative, while distance vector is non-iterative"
    ],
    "answer": "Flooding is non-adaptive, while distance vector is dynamic",
    "explanation": "Flooding is a **non-adaptive** strategy, whereas the distance vector algorithm is a **dynamic** one."
  },
  {
    "question": "What does a router do when it applies load shedding?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It stops accepting data from its upstream node",
      "It throws away packets that it cannot handle",
      "It sends a message asking the source to slow down",
      "It refuses to set up any new virtual circuit"
    ],
    "answer": "It throws away packets that it cannot handle",
    "explanation": "**Load shedding** means a router swamped with packets simply discards some. The other actions are the choke packet, admission and backpressure techniques."
  },
  {
    "question": "Which of the following is a loopback address?",
    "codeBlock": "",
    "language": "",
    "options": [
      "127.45.3.9",
      "126.0.0.1",
      "128.0.0.1",
      "192.0.2.126"
    ],
    "answer": "127.45.3.9",
    "explanation": "The whole **127.x.x.x** range is assigned to loopback."
  },
  {
    "question": "A host has the IPv4 address 191.200.14.7. To which address class does it belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Class C",
      "Class B",
      "Class D",
      "Class A"
    ],
    "answer": "Class B",
    "explanation": "The first octet 191 lies in the **Class B** range of 128 to 191; Class C begins at 192."
  },
  {
    "question": "An administrator wants IPv6 packets to be marked with their priority so that routers can favour essential traffic. Which part of the header carries this marking?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Last two bits of the Traffic Class field",
      "All the bits of the Next Header field",
      "All the bits of the Flow Label field",
      "First six bits of the Traffic Class field"
    ],
    "answer": "First six bits of the Traffic Class field",
    "explanation": "The **differentiated services** portion, the first six bits of Traffic Class, indicates priority; the last two bits are for congestion notification."
  },
  {
    "question": "A device has two NICs on two separate broadcast domains, and both NICs show the same link-local IPv6 address. How should this be judged?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Acceptable, as the address is valid only within its own broadcast domain",
      "A fault, as one device is allowed to hold only one IPv6 address",
      "Acceptable, as routers translate it to a new address on each domain",
      "A fault, as every link-local address must be unique across the whole Internet"
    ],
    "answer": "Acceptable, as the address is valid only within its own broadcast domain",
    "explanation": "A **link-local** address is valid only inside its broadcast domain, so it may repeat on another domain; routers do not route it."
  },
  {
    "question": "In which of these situations is an ICMP parameter problem message sent to the source?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A router finds a header checksum mismatch and discards the packet",
      "A router finds that the host has a better first hop available",
      "A receiving site finds that packets are arriving too fast for it",
      "A router discards a datagram whose time to live reached zero"
    ],
    "answer": "A router finds a header checksum mismatch and discards the packet",
    "explanation": "A **parameter problem** message follows a header checksum mismatch. The other situations call for source quench, time exceeded and redirect."
  },
  {
    "question": "The first 16 bits of an IP address form its network portion and the rest form its host portion. What is its subnet mask in binary notation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "00000000.00000000.11111111.11111111",
      "11111111.00000000.00000000.00000000",
      "11111111.11111111.00000000.00000000",
      "11111111.11111111.11111111.00000000"
    ],
    "answer": "11111111.11111111.00000000.00000000",
    "explanation": "Mask bits are **turned on (1)** for network bits and off (0) for host bits, giving sixteen 1s followed by sixteen 0s."
  }
];
