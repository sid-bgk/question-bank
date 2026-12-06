import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Online text mining is enabled by Internet search and by text analysis. Which statement correctly compares the two?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Internet search is older and grew from efforts to make computers understand natural language",
      "Text analysis works by indexing website content and letting users search these indices",
      "Text analysis is older and grew from efforts to make computers understand natural language",
      "Internet search classifies the semantic content of documents instead of using indices"
    ],
    "answer": "Text analysis is older and grew from efforts to make computers understand natural language",
    "explanation": "**Text analysis** is older than Internet search and has been part of efforts to teach computers natural languages. Indexing a site's content and searching the indices is how **search engines** work."
  },
  {
    "question": "A law firm holds two million case documents, far too many for its staff to read. Why is automatic text analysis still worth using, even though it is less deep than human reading?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It can extract key information, classify documents and produce summaries",
      "It removes the need for any keyword search over the documents",
      "It reaches the same depth of analysis that a human reader brings",
      "It converts all documents into structured relational tables directly"
    ],
    "answer": "It can extract key information, classify documents and produce summaries",
    "explanation": "Automatic processing cannot match **human depth**, but when manual analysis is impossible because of the number of documents, it can **extract information, classify documents and produce summaries**."
  },
  {
    "question": "A text is tokenized on white space and each token is changed to its canonical form. What tokens does the sentence \"They are reading\" produce?",
    "codeBlock": "",
    "language": "",
    "options": [
      "they, be, read",
      "they, be, reading",
      "they, are, reading",
      "they, are, read"
    ],
    "answer": "they, be, read",
    "explanation": "White space splits the sentence into tokens, and each token is reduced to its **canonical form**: \"reading\" becomes \"read\" and \"are\" becomes \"be\"."
  },
  {
    "question": "In the vector space model, the term \"data\" appears 4 times in document d. Before any normalisation or weighting, what is document d's coordinate on the \"data\" axis?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The number of documents containing \"data\"",
      "4",
      "1",
      "0"
    ],
    "answer": "4",
    "explanation": "Each canonical token is an **axis** and each document is a **vector**. If a term t appears n times in d, the t-th coordinate of d is simply **n**, here 4."
  },
  {
    "question": "Why are plain term counts extended with inverse document frequency weighting in the weighted vector space model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Documents must keep the order in which their terms are used",
      "Hyperlinks between documents must be stored as extra axes",
      "Terms like \"algorithm\" reveal more about content than terms like \"the\" or \"is\"",
      "Terms like \"the\" or \"is\" reveal more about content than terms like \"algorithm\""
    ],
    "answer": "Terms like \"algorithm\" reveal more about content than terms like \"the\" or \"is\"",
    "explanation": "Raw counts do not show that some keywords, such as \"algorithm\", matter more for document content than common words such as \"the\" and \"is\". **IDF** weights the axes to reflect a term's **rarity and significance**."
  },
  {
    "question": "Document A contains \"dog bites man\" and document B contains \"man bites dog\". How does a bag-of-words model represent them?",
    "codeBlock": "",
    "language": "",
    "options": [
      "As linked nodes in a directed graph",
      "As different, because term order is recorded",
      "As unrelated, because they share no concepts",
      "As identical, because term order is ignored"
    ],
    "answer": "As identical, because term order is ignored",
    "explanation": "**Bag-of-words** models treat a document as a collection of terms and pay no attention to the order of the terms, so both documents get the same representation."
  },
  {
    "question": "When the results of text categorization are shown as a semantic landscape, where are the documents placed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Documents are placed in the order in which they were added to the collection",
      "Similar documents are grouped together and dissimilar ones placed farther apart",
      "Dissimilar documents are grouped together and similar ones placed farther apart",
      "Documents are placed on a fixed grid according to their length"
    ],
    "answer": "Similar documents are grouped together and dissimilar ones placed farther apart",
    "explanation": "In a **semantic landscape**, similar documents are **grouped together** and dissimilar documents are positioned **farther away** in the semantic space."
  },
  {
    "question": "One report uses only the word \"vehicle\" and another uses only \"auto\". Across the collection, the two words often occur together. What does this allow a text-analysis system to do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Draw a semantic link between the reports through indirect evidence",
      "Mark the reports as duplicates in the document archive",
      "Merge the two words into one canonical token by tokenization",
      "Treat the reports as unrelated because they share no terms"
    ],
    "answer": "Draw a semantic link between the reports through indirect evidence",
    "explanation": "**Indirect evidence** such as the co-occurrence of \"vehicle\" and \"auto\" suggests the terms are connected, so semantic links can be drawn between works that do not use the same terms."
  },
  {
    "question": "Which statement best describes what text mining aims to do beyond what a conventional text-retrieval system does?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Build inverted indices that count how often each word occurs",
      "Return the documents that contain a given set of keywords",
      "Find semantic patterns that yield interesting, nontrivial information",
      "Store free-form documents in a compressed archive"
    ],
    "answer": "Find semantic patterns that yield interesting, nontrivial information",
    "explanation": "Text mining must offer more than retrieving keyword indices: it analyses text to extract **interesting, nontrivial information** and is about looking for **semantic patterns**."
  },
  {
    "question": "A news agency wants to group its articles by similarity and find connections between whole articles. Which kind of intermediate form suits this mining task?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Concept-based IF",
      "Inverted text index",
      "Directed hypertext graph",
      "Document-based IF"
    ],
    "answer": "Document-based IF",
    "explanation": "Mining a **document-based IF** finds patterns and connections between documents; categorization, visualisation and grouping of documents are its typical tasks."
  },
  {
    "question": "A drug company wants to discover associations between medicines and side effects mentioned across thousands of reports. Which kind of intermediate form does this task require?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Concept-based IF",
      "Semantic landscape map",
      "Document-based IF",
      "Bag-of-words vector"
    ],
    "answer": "Concept-based IF",
    "explanation": "Finding connections between **things and concepts** is done by mining a **concept-based IF**, and association discovery belongs to this group."
  },
  {
    "question": "What is the general strategy of text-mining tools based on document visualisation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Translate documents into one language and display them side by side",
      "Store documents as relational tables and display them as pivot reports",
      "Rank documents by keyword counts and display them as a sorted list",
      "Cluster documents by similarity and display the clusters as 2D or 3D graphics"
    ],
    "answer": "Cluster documents by similarity and display the clusters as 2D or 3D graphics",
    "explanation": "**Document visualisation** combines or clusters documents by **similarity** and then shows the groups as **2D or 3D graphics**."
  },
  {
    "question": "A text mining system cannot tell whether \"bank\" in a document means a river bank or a financial bank, so it classifies the document wrongly. Which issue in text mining does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Support for text in multiple languages",
      "Adjustment shifting the original meaning",
      "Effectiveness and efficiency of decisions",
      "Synonym, polysemy and antonym usage in the text"
    ],
    "answer": "Synonym, polysemy and antonym usage in the text",
    "explanation": "A word with several meanings is a case of **polysemy**. Synonym, polysemy and antonym usage causes problems for text mining methods and makes such texts and words hard to classify."
  },
  {
    "question": "Which of the following is a spatial query?",
    "codeBlock": "",
    "language": "",
    "options": [
      "List the names of all bookstores that sell computing textbooks",
      "List the names of all bookstores within five miles of the college building",
      "List the names of all bookstores whose annual sales exceed one million",
      "List the names of all bookstores opened after the year 2010"
    ],
    "answer": "List the names of all bookstores within five miles of the college building",
    "explanation": "A **spatial query** uses **spatial parameters** (here, a distance from a location) as predicates for selection. The other queries select on numeric or character attributes."
  },
  {
    "question": "Why can the query \"List all the customers located within twenty miles of company headquarters\" not be processed with a conventional B+-tree index on customer zip codes?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Zip codes are numeric, and B+-trees index only character data",
      "Relational tables cannot hold latitude and longitude values",
      "Conventional indexes cannot organise multidimensional coordinate data",
      "B+-tree indexes cannot store more than one record per customer"
    ],
    "answer": "Conventional indexes cannot organise multidimensional coordinate data",
    "explanation": "Each customer is tied to a latitude and longitude position, and **conventional indexes** such as a B+-tree on zip codes cannot organise **multidimensional coordinate data**, so special spatial databases are needed."
  },
  {
    "question": "What are Geographical Information Systems (GIS)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Systems that convert free-form text into an intermediate form",
      "Systems that control geographic data and related applications",
      "Systems that index Web site content for keyword search",
      "Systems that store weather readings as numeric time series"
    ],
    "answer": "Systems that control geographic data and related applications",
    "explanation": "**GIS** are the systems that control **geographic data** and related applications, used in environmental applications, transportation systems, emergency response systems and combat management."
  },
  {
    "question": "A courier company needs the shortest route between its depot and a customer, and wants to check which zones of the road network are connected. Which spatial operation fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Measurement",
      "Flow analysis",
      "Spatial analysis",
      "Digital terrain analysis"
    ],
    "answer": "Flow analysis",
    "explanation": "**Flow analysis** finds the **shortest path** between two points and the **connectivity** between nodes or regions in a graph. Measurement deals with area, size, compactness or symmetry of objects."
  },
  {
    "question": "A retailer builds a prediction map showing where customers for a product are most likely to be found, using past sales and demographic data. Which spatial operation is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Measurement",
      "Flow analysis",
      "Spatial analysis",
      "Thematic search"
    ],
    "answer": "Spatial analysis",
    "explanation": "**Spatial analysis** operations, often statistical, find spatial correlations within and among mapped data layers; a prediction map of likely clients is the example given."
  },
  {
    "question": "In a Digital Terrain Model (DTM), what does the z dimension represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The distance from a chosen reference point",
      "The number of objects found at each point",
      "The time at which each point was surveyed",
      "The spot height at each x, y coordinate"
    ],
    "answer": "The spot height at each x, y coordinate",
    "explanation": "In a **DTM**, x and y represent the horizontal plane and z gives the **spot heights** at the corresponding x, y coordinates, which lets the model represent topography in three dimensions."
  },
  {
    "question": "A GIS map shows the counties of a state, and each county feature stores its population, its major town and its area in square miles. What kind of spatial data are these stored values?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Image data",
      "Raster data",
      "Attribute data",
      "Map data"
    ],
    "answer": "Attribute data",
    "explanation": "**Attribute data** is the descriptive information a GIS attaches to map features, such as a county's population or area. Map data describes the shape and location of the features themselves."
  },
  {
    "question": "In map data, which representation best captures the spatial features of a river or a highway?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A single pair of (x, y) coordinates",
      "A polygon with a closed boundary",
      "A series of connected lines",
      "A series of point locations over time"
    ],
    "answer": "A series of connected lines",
    "explanation": "Objects that have length, such as highways or rivers, are approximated by **a series of connected lines**. Polygons are used for objects with a boundary, such as a lake or a state, and a series of changing points depicts moving objects."
  },
  {
    "question": "A climate agency needs to model temperature readings that vary continuously across a region, while a city council needs to model land parcels and buildings. Which pairing of spatial information models fits these two applications?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Object model for both temperature and parcels",
      "Field model for both temperature and parcels",
      "Object model for temperature; field model for parcels",
      "Field model for temperature; object model for parcels"
    ],
    "answer": "Field model for temperature; object model for parcels",
    "explanation": "**Field models** suit continuous spatial data such as temperature or terrain elevation, while **object models** suit things like land parcels and buildings that have both spatial and non-spatial attributes."
  },
  {
    "question": "A spatial predicate must give the same result even after the objects involved are rotated, translated or scaled. To which group of spatial operators does such a predicate belong?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Projective operators",
      "Dynamic spatial operators",
      "Metric operators",
      "Topological operators"
    ],
    "answer": "Topological operators",
    "explanation": "**Topological** features remain unchanged under topological transformations such as rotation, translation or scaling, so predicates like inside (point, loop) keep their result. Metric results such as distance or area can change when an object is scaled."
  },
  {
    "question": "Which group of spatial operators includes the convex hull and is used to express predicates about the concavity or convexity of objects?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dynamic spatial operators",
      "Topological operators",
      "Metric operators",
      "Projective operators"
    ],
    "answer": "Projective operators",
    "explanation": "**Projective operators**, such as the convex hull, express predicates about concavity/convexity, for example whether something lies inside the concavity of a given object."
  },
  {
    "question": "An urban planner wants to measure the area, compactness and symmetry of a land parcel and the distance from it to the nearest school. Which group of spatial operators provides these measurements?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Metric operators",
      "Dynamic spatial operators",
      "Projective operators",
      "Topological operators"
    ],
    "answer": "Metric operators",
    "explanation": "**Metric operators** measure global features of single objects (area, compactness, symmetry) and the relative positions of objects in terms of distance and direction, with examples such as distance (point, point)."
  },
  {
    "question": "Why is computing the length of a curve described as a static spatial operation, while rotating a spatial object is a dynamic one?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Length changes the curve, but rotation leaves the object unchanged",
      "Length leaves the curve unchanged, but rotation changes the object",
      "Length is a topological test, but rotation is a metric measure",
      "Length works only on lines, but rotation works only on polygons"
    ],
    "answer": "Length leaves the curve unchanged, but rotation changes the object",
    "explanation": "Static operators have no impact on their operands: the curve is unaffected by measuring its length. **Dynamic operations** such as create, destroy and update (including rotate) change the objects they act on."
  },
  {
    "question": "A ride-hailing application must find the single available taxi that is closest to a passenger's current location. Which type of spatial query is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Thematic search query",
      "Range query",
      "Spatial join query",
      "Nearest neighbor query"
    ],
    "answer": "Nearest neighbor query",
    "explanation": "A **nearest neighbor query** locates the closest instance of a specific type of object (a taxi) to a specified location. A range query would return all taxis within a region or distance."
  },
  {
    "question": "A planner asks for every pair of factory and river in which the factory lies within three kilometres of the river. Which type of spatial query does this request represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Nearest neighbor query",
      "Spatial join",
      "Range query",
      "Location analysis"
    ],
    "answer": "Spatial join",
    "explanation": "A **spatial join** (overlay) connects objects of two different types, here factories and rivers, on a spatial condition such as proximity. A range query looks for objects of one type around a single specified place or region."
  },
  {
    "question": "For which kind of data is the fixed-grid structure of grid files most helpful, and what is its main weakness?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Evenly dispersed data such as satellite imagery; its directory can be sparse and large",
      "Unevenly clustered data such as customer addresses; it has no way to handle overflows",
      "Moving objects such as vehicles; it has to be rebuilt after every single update",
      "Continuous data such as terrain elevation; its tree is not kept height-balanced"
    ],
    "answer": "Evenly dispersed data such as satellite imagery; its directory can be sparse and large",
    "explanation": "The **fixed grid** divides space into equal-sized buckets, which suits evenly dispersed data like satellite imagery, but the structure is rigid and its directory may be both sparse and extensive. Overflows are handled by storing items in a dynamic structure."
  },
  {
    "question": "An R-tree allows a maximum of M = 10 entries per node. What is the smallest number of entries permitted in a leaf node that is not the root?",
    "codeBlock": "",
    "language": "",
    "options": [
      "1",
      "5",
      "2",
      "10"
    ],
    "answer": "5",
    "explanation": "Every node except the root must be at least half full, so a non-root leaf has m entries with **M/2 <= m <= M**, giving at least 10/2 = 5. The figure of two applies to the pointers in a non-leaf root."
  },
  {
    "question": "A GIS repeatedly runs the request \"list highway-river combinations that intersect\" on tables that are rarely updated, and every run recomputes the costly intersections. Which structure best improves the performance of this request?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A spatial join index of precomputed object identifier pairs",
      "A fixed-grid file that divides space into equal buckets",
      "A quadtree that splits space into equal-sized sections",
      "A conventional B+-tree built on the highway names"
    ],
    "answer": "A spatial join index of precomputed object identifier pairs",
    "explanation": "A **spatial join index** precomputes the join once and stores the pairs of related object identifiers, which speeds up recurrent join queries over tables with slow update rates."
  },
  {
    "question": "A forestry agency wants to predict the sites where a rare plant grows, using attributes of each site such as soil type and rainfall. Which spatial data mining task is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Spatial association",
      "Spatial clustering",
      "Spatial classification",
      "Spatial outlier detection"
    ],
    "answer": "Spatial classification",
    "explanation": "Predicting a location from the values of other attributes is **spatial classification**, also called the location prediction problem, like predicting nest locations in a wetland from vegetation durability and water depth."
  },
  {
    "question": "A rule of the form P1 ∧ P2 ∧ … ∧ Pn ⇒ Q1 ∧ Q2 ∧ … ∧ Qm is mined from a spatial database. What makes it a spatial association rule?",
    "codeBlock": "",
    "language": "",
    "options": [
      "At least one of its predicates is a spatial predicate",
      "Every one of its predicates refers to a location",
      "Its support and confidence are computed per region",
      "It is mined from transactions of purchased items"
    ],
    "answer": "At least one of its predicates is a spatial predicate",
    "explanation": "Spatial association rules use **spatial predicates** instead of items, and a rule qualifies when at least one Pi or Qj is spatial, as in is_a(x, country) ∧ touches(x, Mediterranean) ⇒ is_a(x, wine-exporter)."
  },
  {
    "question": "Why is it difficult to apply support and confidence directly when mining spatial colocation rules?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Spatial item sets are much larger, so counting them becomes far too slow",
      "Spatial elements are continuous and can never be turned into discrete values",
      "Space has no natural transactions, and partitioning it distorts these measures",
      "Spatial predicates are not allowed on the right-hand side of a rule"
    ],
    "answer": "Space has no natural transactions, and partitioning it distorts these measures",
    "explanation": "Spatial data is embedded in continuous space, so the **concept of a transaction is absent**; partitioning space into transactions over- or underestimates support and confidence. Spatial item sets are in fact smaller than non-spatial ones."
  },
  {
    "question": "On a street where nearly every shop has been open for decades, one shop opened last month. Spatial data mining flags it as a spatial outlier on the attribute \"years open\". Which statement explains why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its nonspatial attribute differs sharply from those of its immediate neighbours",
      "Its attribute differs sharply from the average of the whole database",
      "Its location lies far away from every other shop stored in the database",
      "Its coordinates fall outside the bucket region of its spatial index page"
    ],
    "answer": "Its nonspatial attribute differs sharply from those of its immediate neighbours",
    "explanation": "A **spatial outlier** is a spatially referenced object whose nonspatial attribute values deviate considerably from those of other objects in its immediate vicinity, like one brand-new home among older homes. The comparison is local, not with the whole database."
  },
  {
    "question": "An online bookstore analyses its web server log data to find which referring sites bring the most visitors and which pages users tend to view together. Which category of web mining is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Web usage mining",
      "Web content mining",
      "Web structure mining",
      "Multimedia web mining"
    ],
    "answer": "Web usage mining",
    "explanation": "**Web usage mining** obtains information from log data about how users interact with websites, in order to predict user behaviour and improve commercial strategies."
  },
  {
    "question": "Which information does web content mining deliberately disregard?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The semi-structured HTML in which the page is written",
      "How users interact with a page and how other pages link to it",
      "The keywords placed in the text of the page",
      "The phrases and their word order inside the page"
    ],
    "answer": "How users interact with a page and how other pages link to it",
    "explanation": "**Web content mining** works only on a page's content; user interaction belongs to usage mining and links between pages belong to structure mining."
  },
  {
    "question": "A user searches for a common keyword and receives hundreds of thousands of matching pages, far too many to inspect. Which problem of keyword-based web content mining does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The issue of abundance",
      "The issue of near-duplicate pages",
      "The issue of low containment",
      "The issue of scarcity"
    ],
    "answer": "The issue of abundance",
    "explanation": "The **issue of abundance** arises when a query produces an excessive number of results; scarcity is the opposite case, where a query returns few results or none."
  },
  {
    "question": "How does Suffix Tree Clustering (STC) differ from clustering web pages with K-means on vectors of word frequencies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "STC clusters by keyword frequency and ignores word order",
      "STC clusters by phrases and takes word order into account",
      "STC ranks pages in order instead of grouping them",
      "STC groups pages by the hyperlinks between them"
    ],
    "answer": "STC clusters by phrases and takes word order into account",
    "explanation": "**STC** uses phrase clustering rather than keyword-frequency clustering, so it considers the phrase order of the material, whereas K-means uses a vector of words and their frequencies as input."
  },
  {
    "question": "Document X has 6 shingles and document Y has 9 shingles, and 3 shingles are common to both. What is their resemblance R(X, Y)?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0.75",
      "4",
      "0.20",
      "0.25"
    ],
    "answer": "0.25",
    "explanation": "**Resemblance** divides the shared shingles by the union of both shingle sets: the union has 6 + 9 - 3 = 12 shingles, so R = 3 / 12 = 0.25. Dividing by 15 counts the shared shingles twice."
  },
  {
    "question": "When resemblance and containment of web documents are measured, what is a shingle?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A hyperlink that two documents have in common",
      "A node on the root-to-leaf path of a suffix tree",
      "A continuous sequence of L words taken from the text",
      "A single keyword together with its frequency on the page"
    ],
    "answer": "A continuous sequence of L words taken from the text",
    "explanation": "The text is split into sets of **continuous L-word sequences**, called shingles, and resemblance and containment are computed from the shingle sets S(X) and S(Y)."
  },
  {
    "question": "When web log data is converted into market-basket style transactions, with each visited page treated as a purchased item, what difficulty arises?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pages cannot be items because they hold semi-structured HTML",
      "Association mining works only on the hyperlinks between pages",
      "Users often revisit a page, which has no market-basket equivalent",
      "Log data does not record which pages each user has visited"
    ],
    "answer": "Users often revisit a page, which has no market-basket equivalent",
    "explanation": "Association mining on usage logs treats each visited node as an item, but users commonly **return to a node** while traversing the web, and a market basket has no equivalent structure."
  },
  {
    "question": "Page P is linked from many distinct directory pages, while P itself links to very few pages. In the HITS algorithm, how is P best described?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A directory page",
      "A good authority",
      "A landing page",
      "A good hub"
    ],
    "answer": "A good authority",
    "explanation": "A **good authority** is a page linked by many distinct hubs; a good hub is a page that points to many other pages, which P does not."
  },
  {
    "question": "In one iteration of the HITS algorithm, starting with a hub weight vector of all 1s, how is the authority weight vector obtained?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multiply the transpose of the adjacency matrix by the hub vector",
      "Multiply the adjacency matrix itself by the hub vector",
      "Multiply the transpose of the adjacency matrix by the authority vector",
      "Add the row sums of the adjacency matrix to the hub vector"
    ],
    "answer": "Multiply the transpose of the adjacency matrix by the hub vector",
    "explanation": "In step 3 the initial hub weight vector is multiplied by the **transposed adjacency matrix** to give the authority weights; in step 4 the adjacency matrix A is used with the authority vector to update the hub weights."
  },
  {
    "question": "A multimedia DBMS stores, for each audio clip, the sampling rate and the encoding method used. Which category of multimedia database content is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Media keyword data",
      "Media feature data",
      "Media format data",
      "Media data"
    ],
    "answer": "Media format data",
    "explanation": "**Media format data** describes the format of the media after acquisition, processing and encoding, such as sampling rate, resolution and encoding method."
  },
  {
    "question": "What distinguishes media feature data from media keyword data in a multimedia database?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Feature data gives the encoding method used; keyword data lists the shapes that appear in the media",
      "Feature data describes how the data was produced; keyword data depends on content such as colours and textures",
      "Feature data depends on content such as colours and textures; keyword data describes how the data was produced",
      "Feature data is the actual data depicting the object; keyword data gives its sampling rate and resolution"
    ],
    "answer": "Feature data depends on content such as colours and textures; keyword data describes how the data was produced",
    "explanation": "**Media feature data** is content-dependent (colour distribution, textures, shapes), while **media keyword data**, also called content descriptive data, describes how the data was produced, such as the date, time and location of a recording."
  },
  {
    "question": "MultiMediaMiner builds the layout descriptor for a 1600 × 1200 photograph. How many cells does its default grid have, and what does the colour layout vector store for each cell?",
    "codeBlock": "",
    "language": "",
    "options": [
      "16 cells; the full colour histogram of each cell",
      "512 cells; the most prevalent colour in each cell",
      "64 cells; the most prevalent colour in each cell",
      "64 cells; the number of edges for each orientation"
    ],
    "answer": "64 cells; the most prevalent colour in each cell",
    "explanation": "Whatever its original size, every image is given an **8 x 8 grid** (64 cells), and the colour layout vector stores the most prevalent colour of each cell; edge counts per orientation belong to the edge layout vector."
  },
  {
    "question": "Why is the problem of too many dimensions especially severe for a multimedia data cube?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each image is stored as its original file, without feature descriptors",
      "Colour, texture and shape cannot be included as dimensions of the cube",
      "Many traits, such as keywords and colours, are set-oriented rather than single-valued",
      "Concept hierarchies cannot be defined for any of its numerical dimensions"
    ],
    "answer": "Many traits, such as keywords and colours, are set-oriented rather than single-valued",
    "explanation": "An image may carry a list of keywords and many colours, so these traits are **set-oriented**; using each term or fine colour as a dimension creates a tremendous number of dimensions, while not doing so models the image too crudely."
  },
  {
    "question": "A telecom operator's call records show that one subscriber places most of their calls during daytime business hours. How would call-pattern analysis classify this subscriber?",
    "codeBlock": "",
    "language": "",
    "options": [
      "As a suspected subscription fraudster",
      "As a likely churner",
      "As a residential user",
      "As a member of a commercial firm"
    ],
    "answer": "As a member of a commercial firm",
    "explanation": "Call detail data reveals usage patterns: a customer who places more calls in **daytime business hours** can be identified as a **commercial** customer, while many night calls point to residential use."
  },
  {
    "question": "When mining telecom call detail data to discover consumer calling patterns, at which level should the data be separated?",
    "codeBlock": "",
    "language": "",
    "options": [
      "At the isolated phone call level",
      "At the area code level",
      "At the network component level",
      "At the client level"
    ],
    "answer": "At the client level",
    "explanation": "Call details are logged per call, but they should be separated by **client level** rather than by isolated calls, so that each consumer's calling pattern can be discovered."
  },
  {
    "question": "In real-time telecom fraud detection, how is a subscriber's call behaviour identified as possibly fraudulent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is checked for a high number of night calls",
      "It is compared with generic fraud characteristics",
      "It is checked for frequent changes of area code",
      "It is compared with the subscriber's chosen plan"
    ],
    "answer": "It is compared with generic fraud characteristics",
    "explanation": "The report of suspected call behaviour is **compared with generic fraud characteristics**; if the call pattern resembles that of generic frauds, the fraud can be identified."
  },
  {
    "question": "Why must a telecom company weigh the cost of dropping a phoney call against the cost of blocking a suspected user of a legitimate account?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fraud can only be detected at the individual user level",
      "Blocking any account is forbidden by KYC rules",
      "Incorrectly classified frauds can cause the company losses",
      "Dropped calls are removed from the call detail data"
    ],
    "answer": "Incorrectly classified frauds can cause the company losses",
    "explanation": "When frauds are **incorrectly classified**, the company may suffer losses, so it must be aware of the **relative cost** of dropping a phoney call and blocking a person using a legitimate account."
  },
  {
    "question": "A retailer sorts its customers by how long ago each one last made a transaction. Which component of RFM is the retailer measuring?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Monetary value",
      "Frequency",
      "Lead generation",
      "Recency"
    ],
    "answer": "Recency",
    "explanation": "In RFM, **Recency** is the most recent time the consumer made a transaction; Frequency is how often they buy and Monetary value is the sum of their purchases."
  },
  {
    "question": "From the retailer's point of view, what is the purpose of the loyalty card given to customers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It stores the customer's KYC documents for fraud checks",
      "It keeps track of the customer's future discounts",
      "It carries market-based analysis programmes that gather transaction data",
      "It records network error messages from the store"
    ],
    "answer": "It carries market-based analysis programmes that gather transaction data",
    "explanation": "For the customer the card tracks discounts and history, but from the **retailer's perspective** it has **market-based analysis programmes** layered within to gather information about each transaction."
  },
  {
    "question": "In target marketing, what is lead generation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Grouping clients who share characteristics",
      "Turning existing leads into paying clients",
      "Scoring customers by recency and frequency",
      "Obtaining prospective clients' contact information"
    ],
    "answer": "Obtaining prospective clients' contact information",
    "explanation": "**Lead generation** is how a business obtains **prospective clients' contact information**. Turning leads into clients is the later step, where sales and marketing collaborate."
  },
  {
    "question": "A bank holds complete profiles and transaction records of its clients and wants to find which of them might also take a personal loan. How does data mining help?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It finds patterns that forecast which clients could be interested",
      "It replaces client profiles with summary balance sheets",
      "It removes clients' transaction history to protect privacy",
      "It checks the clients' KYC documents for subscription fraud"
    ],
    "answer": "It finds patterns that forecast which clients could be interested",
    "explanation": "Banks examine client profiles and transactions and **look for patterns that forecast** which consumers could be interested in personal loans, insurance or credit cards."
  },
  {
    "question": "What characterises subscription fraud in the telecommunications sector?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An unapproved operation carried out on a digital network",
      "Registering with KYC client details with no intention to pay",
      "A legitimate account later being used illegally by someone else",
      "Switching voice traffic from local to international protocols"
    ],
    "answer": "Registering with KYC client details with no intention to pay",
    "explanation": "**Subscription fraud** gathers client details such as name, address and ID proof via **KYC documentation** to register for the service, with no purpose of paying for it. A lawful account later misused by someone else is superimposed fraud."
  },
  {
    "question": "A subscriber has used a mobile account lawfully for two years. Last month, another person began making calls on the same account without the holder's knowledge. Which type of fraud is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Subscription fraud",
      "Credit card fraud",
      "Superimposed fraud",
      "Bypass fraud"
    ],
    "answer": "Superimposed fraud",
    "explanation": "**Superimposed fraud** begins with a legitimate account and lawful activity, and later someone other than the account holder uses the services illegally."
  },
  {
    "question": "When data mining is applied to intrusion detection, which techniques are used to choose and create discriminating qualities?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Association and correlation analysis, and aggregation",
      "Collaborative filtering and social data mining",
      "Text summarization and text categorization",
      "Temporal abstraction and temporal reasoning"
    ],
    "answer": "Association and correlation analysis, and aggregation",
    "explanation": "Among the uses of data mining in intrusion detection, **association and correlation analysis** and **aggregation** are used to choose and create discriminating qualities."
  },
  {
    "question": "Why are systems capable of temporal abstraction and reasoning important in clinical data mining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They remove the need for any knowledge-acquisition effort",
      "They let patient records be stored in many formats",
      "Analysing time-stamped data shows clinicians the course of a disease",
      "They predict which patients will switch to another hospital"
    ],
    "answer": "Analysing time-stamped data shows clinicians the course of a disease",
    "explanation": "Clinicians evaluate patients regularly, and analysing a large amount of **time-stamped data** shows them the **course of the disease**, so temporal reasoning systems are crucial. Such methods actually need a significant knowledge-acquisition effort."
  },
  {
    "question": "A hospital group finds that new evidence-based clinical best practices take years to reach its wards. Which part of the three-system approach addresses this problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The analytics system",
      "The enterprise data warehouse",
      "The deployment system",
      "The content system"
    ],
    "answer": "The content system",
    "explanation": "The **content system** integrates care delivery with evidence-based best practices, and a robust content system lets organisations swiftly implement the newest medical standards."
  },
  {
    "question": "How is KDD related to data mining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "KDD and data mining are exactly the same process",
      "KDD is a single step inside the data mining process",
      "KDD is a broader process of which data mining is a part",
      "KDD is a data reduction step done after mining"
    ],
    "answer": "KDD is a broader process of which data mining is a part",
    "explanation": "Although KDD is often used **interchangeably** with data mining, it refers to a **broader process** of which mining is only one part."
  },
  {
    "question": "A biology lab's automated microscopes produce millions of data points a day. The scientists want to simplify these observations without losing accuracy. Which data mining application in science fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Opinion mining",
      "Data reduction",
      "Bioinformatics",
      "Remote sensing"
    ],
    "answer": "Data reduction",
    "explanation": "**Data reduction** uses a methodical, automated approach to simplify the terabytes of observations collected by equipment such as satellites and microscopes **without compromising accuracy**."
  },
  {
    "question": "A city council wants to gauge how social media users feel about a new transport policy by analysing their unstructured posts. Which technique fits this task?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pattern recognition",
      "Data reduction",
      "Opinion mining",
      "Remote sensing"
    ],
    "answer": "Opinion mining",
    "explanation": "**Opinion mining**, a subfield of text mining, information retrieval and NLP, takes human thoughts and perceptions out of unstructured texts to **assess the feelings of social media users**."
  },
  {
    "question": "A company has a terabyte database with hundreds of attributes per relation, but much of the data was entered by hand with errors and improper default values. What is the likely result for a data mining exercise on it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The many attributes guarantee statistically significant rules",
      "The data no longer needs ETL before mining",
      "The return on investment becomes easy to calculate",
      "The data mining algorithms may fail on this dataset"
    ],
    "answer": "The data mining algorithms may fail on this dataset",
    "explanation": "Size and many attributes do not help if the data is poor: **DM algorithms may fail** when data was generated manually and erroneously with improper default values."
  },
  {
    "question": "An online bookstore suggests titles to a shopper based on the preferences of other users who share the shopper's interests. Which category of recommender system is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Social data mining",
      "Content-based system",
      "Market basket analysis",
      "Collaborative filtering"
    ],
    "answer": "Collaborative filtering",
    "explanation": "**Collaborative filtering** personalises content by matching people on shared interests and using those users' preferences to generate suggestions."
  },
  {
    "question": "In market basket analysis, why is identifying product affinities described as the true issue in retail?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Less obvious affinities must be tracked and capitalised on",
      "Affinities replace the need to build shopper profiles",
      "Affinities show each customer's credit standing",
      "Obvious pairings are the only ones worth promoting"
    ],
    "answer": "Less obvious affinities must be tracked and capitalised on",
    "explanation": "The real challenge is **tracking less obvious product affinities** and capitalising on them; advanced basket analytics can reveal such oblique connections for better campaigns."
  },
  {
    "question": "An e-commerce firm wants to rapidly pinpoint unusual occurrences such as customer churn and credit card fraud so that it can cut avoidable losses. Which application of data mining in e-commerce fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Determine the abnormal events",
      "Manage customer data",
      "Optimize enterprise resources",
      "Assess business credit"
    ],
    "answer": "Determine the abnormal events",
    "explanation": "**Determining abnormal events** covers unusual occurrences such as customer churn and bank credit card fraud, which data mining's unique point analysis can pinpoint quickly."
  },
  {
    "question": "What does a robo-advisor do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sends a physical robot to advise investors in branches",
      "Predicts bond ratings using decision-tree models",
      "Records every transaction in a public distributed ledger",
      "Tailors a portfolio to each customer's objectives and risk tolerance"
    ],
    "answer": "Tailors a portfolio to each customer's objectives and risk tolerance",
    "explanation": "Despite the name, a **robo-advisor** has nothing to do with robots: it is an algorithm that **tailors a financial portfolio** to each customer's objectives and risk tolerance."
  },
  {
    "question": "Why is it practically hard to counterfeit transactions in a system that uses blockchain?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A single central bank checks and stores every transaction",
      "Old transactions are deleted as soon as they are verified",
      "Most users verify each transaction and entries cannot be deleted",
      "Only the two parties to a transaction keep its record"
    ],
    "answer": "Most users verify each transaction and entries cannot be deleted",
    "explanation": "A blockchain is a **distributed** database in which a **majority of users verify** each transaction, and information **cannot be deleted** once entered, so every transaction has a verifiable record."
  },
  {
    "question": "A news archive assigns each incoming article to one of the categories its editors have defined, such as sport, politics or business. Which text-mining procedure is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Text summarization",
      "Text clustering",
      "Information extraction",
      "Text categorization"
    ],
    "answer": "Text categorization",
    "explanation": "**Text categorization** classifies a text into one of the **user-defined categories**; text clustering forms groups by relevance without such a predefined list."
  },
  {
    "question": "A researcher has 10,000 unlabelled abstracts and no predefined topic list, and wants groups of related abstracts to emerge from the texts themselves. Which method fits?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Text categorization",
      "Information retrieval",
      "Text summarization",
      "Text clustering"
    ],
    "answer": "Text clustering",
    "explanation": "**Clustering** is an **unsupervised** method that divides texts into clusters based on their relevance and shared traits, so it needs no predefined categories."
  },
  {
    "question": "A legal team sifts through thousands of contracts to pull out meaningful terms such as party names and dates. Which technique is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Text clustering",
      "Information extraction",
      "Text categorization",
      "Information retrieval"
    ],
    "answer": "Information extraction",
    "explanation": "**Information extraction** involves sifting through materials to find meaningful terms. Information retrieval instead identifies patterns related to a group of words or documents."
  },
  {
    "question": "An outsider gains access to a company's computer network without approval and uses its servers' resources. What is this event called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Network intrusion",
      "Superimposed fraud",
      "Subscription fraud",
      "Bypass fraud"
    ],
    "answer": "Network intrusion",
    "explanation": "A **network intrusion** is any unapproved operation on a digital network, often involving theft of network resources. The other options are telecom service frauds."
  }
];
