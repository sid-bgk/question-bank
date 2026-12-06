import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "Query and analysis tools in a data warehouse let users dig for information, yet decision support still progressed to data mining. What limitation of the earlier, user-driven approach made this step necessary?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The volume of data is too large for users to find valuable trends by querying",
      "Query and report tools cannot read data held in data warehouses, so mining tools must extract it first",
      "Database systems stopped supplying data for decision support once data warehouses were introduced",
      "OLAP tools can only summarise data, so users cannot drill down into the data warehouse at all"
    ],
    "answer": "The volume of data is too large for users to find valuable trends by querying",
    "explanation": "Up to OLAP, information gathering was **user-driven**, but the volume of data makes it impossible to find trends through queries alone. A **data-driven** strategy is needed, and data mining steps in and replaces the users."
  },
  {
    "question": "Google's Flu Trends combines flu-related search queries from many users and predicts flu activity earlier than conventional methods. What does this example show about data mining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Search engines must store their queries in a data warehouse before any analysis",
      "Each individual search query is enough to diagnose a user with flu symptoms",
      "Patterns in aggregated data can reveal knowledge that individual data items cannot",
      "Data mining works only on structured numeric data such as sales records"
    ],
    "answer": "Patterns in aggregated data can reveal knowledge that individual data items cannot",
    "explanation": "Flu Trends finds a pattern only when **all flu-related searches are combined**; such query patterns reveal information that cannot be learned from examining individual data items alone."
  },
  {
    "question": "Which activities are named as the components of data warehousing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data collection, data modelling and data presentation",
      "Data replication, data encryption and data archiving",
      "Data mapping, data mining and data visualisation",
      "Data consolidation, data integration and data cleaning"
    ],
    "answer": "Data consolidation, data integration and data cleaning",
    "explanation": "Data warehousing combines data from several heterogeneous sources; its components are **data consolidation, data integration and data cleaning**."
  },
  {
    "question": "A telecom operator produces hundreds of millions of call-detail transactions a year and wants to market the right goods and services to its customers. At what level of detail should its data warehouse keep this data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "At the most basic level, keeping individual transactions",
      "As samples of transactions, deleting the remaining records",
      "As monthly summaries only, to keep the warehouse small and fast",
      "As yearly totals per region, for high-level analysis"
    ],
    "answer": "At the most basic level, keeping individual transactions",
    "explanation": "To market the right goods and services, the operator must **examine the specific transactions**, so its warehouse must keep data at the **most basic degree of detail**. Earlier warehouses that kept only summary data could not support this."
  },
  {
    "question": "A marketing analyst uses the data warehouse to find the most popular product categories, settles on one product type and then wants to view pictures of the products in it. What does this need show about the data warehouse?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It must hold only structured numerical marketing data",
      "It must store product pictures as summary data for high-level analysis",
      "It must move picture data into a separate knowledge management system",
      "It must integrate both structured and unstructured data"
    ],
    "answer": "It must integrate both structured and unstructured data",
    "explanation": "Marketing data is mostly structured numbers but also includes **unstructured data in the form of pictures**. To support such decisions, companies are learning that warehouses need to **integrate both structured and unstructured data**."
  },
  {
    "question": "Some suppliers store text and images in the data warehouse as binary large objects (BLOBs). Why is this approach not enough for a video clip?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A video can be stored only as a user-defined function, not as a data type",
      "A video cannot be described with free-form text, so it cannot be searched at all",
      "A video is structured numerical data, so it must be stored in fact tables instead",
      "Its video streams must be sent at a set rate and synchronised with audio"
    ],
    "answer": "Its video streams must be sent at a set rate and synchronised with audio",
    "explanation": "BLOBs cannot always be treated as just another relational data type. A **video clip** needs a server that can send **several streams of video at a set rate** and **synchronise them with the audio**, so specialised servers are provided."
  },
  {
    "question": "An image search product in a data warehouse supports querying by image content. How does it prepare the photographs so that they can be searched?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It replaces them with words that have equivalent meanings",
      "It splits them into several streams synchronised with audio",
      "It preindexes them based on forms, colours and textures",
      "It converts them into free-form text descriptions only"
    ],
    "answer": "It preindexes them based on forms, colours and textures",
    "explanation": "Querying by image content **preindexes photographs based on forms, colours and textures**; matching images are then shown one after the other. Free-form text description is the usual approach for audio and video, not images."
  },
  {
    "question": "A Marketing Director reviewing store sales asks what the typical income of people living near the store is and how far customers drove to reach it. What must the data warehouse include to answer these questions?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Preindexed textual documents for Boolean searches",
      "Summary data of sales for each quarter",
      "Binary large objects holding product images",
      "Spatial data such as addresses and zones"
    ],
    "answer": "Spatial data such as addresses and zones",
    "explanation": "Questions about the store's neighbourhood and driving distance can only be addressed if **spatial data** (an address, a street block, a city quarter, a zone and so on) is included in the warehouse."
  },
  {
    "question": "Second-generation data mining systems, or suites, appeared from 1995. What did these suites take into account that the earlier single-task tools did not?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data mining should be split across many computers connected by a grid",
      "DM needs several kinds of analysis, mostly cleaning and preprocessing work",
      "The DM process needs only one algorithm, applied directly to raw data",
      "Data mining should be sold only as vertical solutions for single industries"
    ],
    "answer": "DM needs several kinds of analysis, mostly cleaning and preprocessing work",
    "explanation": "Suites recognised that the DM process **necessitates several kinds of data analysis**, with the **bulk of the work in data cleaning and preprocessing**; they let users run classification, clustering and visualisation in one programme."
  },
  {
    "question": "How does Distributed DM differ from Parallel DM?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It analyses data locally and recombines local results with little data transfer",
      "It runs single-processor algorithms unchanged, so no scaling of algorithms is required",
      "It suits only transaction data, telecom data and scientific simulation",
      "It sends the whole data set to one high performance multi-computer machine for analysis"
    ],
    "answer": "It analyses data locally and recombines local results with little data transfer",
    "explanation": "In **Parallel DM**, data sets are distributed to high performance multi-computer machines. **Distributed DM** must offer local data analysis plus global methods to **recombine local results** without transferring a significant amount of data to a central server."
  },
  {
    "question": "Under the Hebbian learning theory, what happens when two neurons in the brain are engaged at the same time?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Their connection grows stronger and the synapse changes",
      "Their connection weakens so that new memories can be stored",
      "Both neurons stop learning until new training data arrives",
      "One neuron is switched off to avoid storing duplicate information"
    ],
    "answer": "Their connection grows stronger and the synapse changes",
    "explanation": "Hebbian theory holds that information is stored by associations: when two neurons are engaged **simultaneously**, their **connection becomes stronger** and the physical properties of their synapse are altered. The associative memory branch of neural networks models this."
  },
  {
    "question": "A retail chain wants to study cyclical and seasonal patterns in its customers' purchase habits over several years. Which data mining trend fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ubiquitous data mining",
      "Multimedia data mining",
      "Spatial and geographic data mining",
      "Time series and sequence data mining"
    ],
    "answer": "Time series and sequence data mining",
    "explanation": "**Time series and sequence data mining** is mainly used to analyse **cyclical and seasonal trends**, and retail businesses mostly use it to study consumer behaviour and purchase habits."
  },
  {
    "question": "Researchers mine data collected from people's mobile devices to study human-computer interaction, even though they face complexity, privacy and cost problems. Which data mining trend is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Distributed data mining",
      "Multimedia data mining",
      "Ubiquitous data mining",
      "Spatial and geographic data mining"
    ],
    "answer": "Ubiquitous data mining",
    "explanation": "**Ubiquitous data mining** mines data from **mobile devices** to obtain personal information; despite drawbacks such as complexity, privacy and expense, it is expected to grow, especially for researching human-computer interactions."
  },
  {
    "question": "In multimedia data mining, data is extracted from audio, text, hypertext, video and pictures. What is done with the extracted data so that categories, clusters and similarity tests can be produced?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is stored as summary data for each source",
      "It is recombined at a central server for each site",
      "It is described with free-form text and searched",
      "It is transformed into a numerical representation"
    ],
    "answer": "It is transformed into a numerical representation",
    "explanation": "After extraction from multimedia sources, the data is **transformed into a numerical representation** in various formats, which allows categories and clusters to be created, similarity tests run and relationships found."
  },
  {
    "question": "Why is a data warehouse considered the ideal source of data for knowledge discovery?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its data is stored in unstructured form, so no preprocessing is required",
      "Its data is kept only as high-level summaries, so mining algorithms run faster",
      "Its data comes from a single operational system, so no integration is required",
      "It holds cleaned, integrated and historical data for training and testing"
    ],
    "answer": "It holds cleaned, integrated and historical data for training and testing",
    "explanation": "Knowledge discovery needs reliable data. A warehouse holds **vetted, cleaned and integrated** enterprise data with the necessary **historical data**, so one set can train a process and another set can evaluate it."
  },
  {
    "question": "During data collection for a KDD project, data migration issues cause incorrect records to enter the database. Where should these errors be eliminated?",
    "codeBlock": "",
    "language": "",
    "options": [
      "During model validation",
      "At the point of entry",
      "During knowledge presentation",
      "At the execution step"
    ],
    "answer": "At the point of entry",
    "explanation": "Data migration issues and file format problems can create errors during **data collection**; to avoid incorrect or erroneous data entry, the errors should be eliminated **at the point of entry**."
  },
  {
    "question": "Some of the data for a KDD project arrives as scanned PDF documents in several formats. In which step is it digitised through OCR conversion and coded into one common format?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Knowledge presentation",
      "Data integration",
      "Data cleansing",
      "Data transformation"
    ],
    "answer": "Data transformation",
    "explanation": "In **data transformation**, data is converted into the same format and structure for further mining; PDFs or multi-format data are digitised using **OCR conversion**, data mapping and coding."
  },
  {
    "question": "A data scientist builds a few predictive models and finds each model's interestingness score to check whether they deliver the desired outcomes. Which KDD step is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Modeling or mining",
      "Data analysis",
      "Validating models",
      "Execution"
    ],
    "answer": "Validating models",
    "explanation": "**Validating models**, also called evaluation, validates the found patterns: predictive models are built to see if they deliver the desired outcomes, and each model's **interestingness score** is found."
  },
  {
    "question": "What is the key difference between the clustering task and the classification task in data mining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "In clustering, the classes are not predefined",
      "In clustering, each record gets a numerical score",
      "In clustering, a training set is always required",
      "In clustering, future behaviour is being forecast"
    ],
    "answer": "In clustering, the classes are not predefined",
    "explanation": "In **clustering** the groups are not known in advance; their meaning is decided after clustering is complete. Classification, by contrast, places records into preset groups using a training set."
  },
  {
    "question": "After a clustering run, a business analyst finds that some of the variables used to measure similarity carry no meaning for the business. What is the recommended next step?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assign a continuous score to every cluster",
      "Convert the clusters into a classification model",
      "Store the clusters as metadata and stop the analysis",
      "Remove those variables and repeat the clustering"
    ],
    "answer": "Remove those variables and repeat the clustering",
    "explanation": "Results of clustering are interpreted by someone who knows the business context; variables without meaning can be **culled** and the clustering **repeated** without them."
  },
  {
    "question": "A bank does not want a simple yes/no answer on loan applicants. Instead, it assigns each applicant a score showing how likely the person is to default. Which data mining activity is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Description",
      "Affinity grouping",
      "Classification",
      "Estimation"
    ],
    "answer": "Estimation",
    "explanation": "**Estimation** gives an object a continuously varying numerical value; credit risk scoring is the module's example of it. Classification would instead place the applicant into a preset group."
  },
  {
    "question": "Why can the results of estimation be used to rank customers, for example by their probability of buying a time-share vacation package?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Because the classes are fixed before the model is built",
      "Because related products are grouped into packages",
      "Because each customer gets a value on a continuous variable",
      "Because the findings are stored in the metadata"
    ],
    "answer": "Because each customer gets a value on a continuous variable",
    "explanation": "Since **estimation** assigns a value to a continuous variable, the resulting assignments can be sorted by score, giving a ranking of the most likely customers."
  },
  {
    "question": "A retailer wants to find out whether customers who buy its printers are likely to be open to buying its ink subscription, so that it can plan a cross-selling campaign. Which data mining activity fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Description",
      "Affinity grouping",
      "Clustering",
      "Estimation"
    ],
    "answer": "Affinity grouping",
    "explanation": "**Affinity grouping** analyses associations between items, such as whether customers of one product are open to another, which is useful for cross-sell and up-sell campaigns."
  },
  {
    "question": "What is the classification program given so that it can build a model for categorising new records?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A description of the knowledge stored in the metadata",
      "An unlabelled data set from which it chooses its own groups",
      "A list of products that customers usually buy together",
      "Class definitions and a training set of previously classified objects"
    ],
    "answer": "Class definitions and a training set of previously classified objects",
    "explanation": "In **classification** the program receives the class definitions and a training set of already classified objects, then builds a model to categorise new records correctly."
  },
  {
    "question": "Coal mining produces coal, yet the term \"data mining\" is described as a little perplexing. Why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It extracts raw data from the warehouse only",
      "It works only on data stored in the cloud",
      "Its outcome is patterns and insights, not data",
      "It produces new data records for the database"
    ],
    "answer": "Its outcome is patterns and insights, not data",
    "explanation": "Unlike coal mining, the result of the extraction process in data mining is not data; the **patterns and insights** obtained are the data mining outcomes."
  },
  {
    "question": "After cleaning and transforming its data, a team selects a technique and trains its algorithms on sample data sets before applying them to the entire data set. Which of the four primary stages of the data mining process is the team in?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data preparation",
      "Data gathering",
      "Mining the data",
      "Data analysis and interpretation"
    ],
    "answer": "Mining the data",
    "explanation": "In **mining the data**, the data scientist selects the best technique and runs one or more algorithms, which in machine learning applications are often trained on sample data sets first."
  },
  {
    "question": "A supermarket studies its sales data to see which products are most frequently bought together, such as bread and butter, so it can plan offers. Which data mining technique is it using?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Association rules",
      "Decision trees",
      "Neural networks",
      "K-Nearest Neighbor"
    ],
    "answer": "Association rules",
    "explanation": "**Market basket analysis and association rules** look for connections between variables, for example which products are most frequently bought together."
  },
  {
    "question": "An insurance analyst builds a model that asks a cascading series of questions about each applicant and uses the answers to categorise the applicant. Which data mining technique is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Association rules",
      "Decision tree",
      "Predictive analysis",
      "Clustering"
    ],
    "answer": "Decision tree",
    "explanation": "A **decision tree** categorises or forecasts a result from a predetermined set of standards by asking a cascading series of questions, and is sometimes drawn as a tree."
  },
  {
    "question": "On which idea is the K-Nearest Neighbor (KNN) method based?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data points near one another are more similar than other data",
      "Nodes with inputs and weights map data like the human brain",
      "Historical data can be used to build mathematical forecast models",
      "Products bought together reveal links between variables"
    ],
    "answer": "Data points near one another are more similar than other data",
    "explanation": "**KNN** classifies data by how closely it is related to other data, assuming nearby points are more similar; it is a supervised, non-parametric method. The other options describe association rules, neural networks and predictive analysis."
  },
  {
    "question": "While examining its cash flow, a business notices a recurring transaction to an unidentified account that nobody expected. How does data mining help in such a case?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It estimates the lifetime value of the unknown account",
      "It groups products that are bought together",
      "It assigns the account to a predefined customer segment",
      "It finds anomalies or relationships that should not exist"
    ],
    "answer": "It finds anomalies or relationships that should not exist",
    "explanation": "For **fraud detection**, data mining's ability to find patterns and correlations lets a business spot anomalies or relationships that should not exist, such as an unexpected recurring payment."
  },
  {
    "question": "Why are business domain experts still needed when an organisation uses data mining models?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They verify the relevance of model results before deployment",
      "They spot every trend that the models would overlook",
      "They remove the need to collect and warehouse data",
      "They replace the models when the data set is very large"
    ],
    "answer": "They verify the relevance of model results before deployment",
    "explanation": "Data mining models cannot replace domain experts; **business specialists** should verify model results for relevance before deployment, and their inputs can improve predictive capability. The models, in turn, can spot trends that even seasoned businesspeople overlook."
  },
  {
    "question": "How has the use of data and data analytics changed the approach to quality improvement in manufacturing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "From sensor data toward manual product checks only",
      "From machine learning toward retrospective analysis only",
      "From post-manufacturing inspection toward early prediction of problems",
      "From early prediction of problems toward post-manufacturing inspection"
    ],
    "answer": "From post-manufacturing inspection toward early prediction of problems",
    "explanation": "Field specialists report a shift away from relying only on **retrospective analysis and post-manufacturing inspection** toward prediction and early identification of problem areas and maintenance needs."
  },
  {
    "question": "What determines how data mining affects a business?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The size of the data warehouse",
      "The choice of data mining method",
      "The speed of the mining algorithm",
      "The underlying business process"
    ],
    "answer": "The underlying business process",
    "explanation": "Data mining is only one phase of a longer process between a business and its clients, so it must be pertinent to the **business process**, which, not the mining method, determines its impact."
  },
  {
    "question": "A company deciding whether to contact a customer by direct mail, email or telemarketing picks the medium that best suits that interaction. Which of the four \"rights\" that companies must automate does this decision address?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The Right Offer",
      "The Right Time",
      "The Right Person",
      "The Right Channel"
    ],
    "answer": "The Right Channel",
    "explanation": "Using the **right channel** allows a range of consumer interactions (direct mail, email, telemarketing) and means picking the media that best facilitates a given interaction."
  },
  {
    "question": "A mobile network operator wants to identify which kinds of subscribers are likely to stop using its service and move to a rival. Which marketing application of data mining is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fraud detection",
      "Market basket analysis",
      "Customer churn analysis",
      "Market segmentation"
    ],
    "answer": "Customer churn analysis",
    "explanation": "**Customer churn** analysis determines the kinds of customers likely to stop using a product or service and go to a rival; market segmentation instead identifies typical client behaviours."
  },
  {
    "question": "Having identified its profitable customer segments, a company distributes coupons and direct mail to those segments to encourage purchases. Which element of implementing data mining in marketing is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Customer attraction",
      "Customer identification",
      "Customer development",
      "Customer retention"
    ],
    "answer": "Customer attraction",
    "explanation": "**Customer attraction** focuses effort on luring the identified target segments, and direct marketing such as coupons or direct mail is a classic strategy for it."
  },
  {
    "question": "Customer lifetime value analysis, up- and cross-selling, and market basket analysis are all components of which part of data mining in marketing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Customer development",
      "Customer retention",
      "Customer attraction",
      "Customer identification"
    ],
    "answer": "Customer development",
    "explanation": "**Customer development** includes customer lifetime value analysis, up- and cross-selling and market basket analysis. Retention instead covers complaint management, loyalty programmes and one-to-one marketing."
  },
  {
    "question": "Client clustering reveals a customer group that is low-profit, high-value and low-risk. What is the preferred marketing strategy for this group?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Retaining them as they are, since they bring most of the profit",
      "Cross-selling new products and up-selling more of what they buy",
      "Removing them from the customer base to reduce costs",
      "Selecting them as a test market for new advertising"
    ],
    "answer": "Cross-selling new products and up-selling more of what they buy",
    "explanation": "For the **low-profit, high-value, low-risk** cluster the natural aim is to raise profitability, so cross-selling and up-selling are preferred. Retention is the aim for the high-profit, high-value, low-risk cluster."
  },
  {
    "question": "A marketer has almost no information about a new customer but can see what the customer is buying now. How can pattern association tools still predict which advertisement will interest this customer?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By verifying the prediction with a business domain expert",
      "By placing the customer in a predefined loyalty segment",
      "By estimating the customer's annual pay from demographics",
      "By comparing current purchases with those of similar customers"
    ],
    "answer": "By comparing current purchases with those of similar customers",
    "explanation": "**Pattern association** predicts preferences from the customer's current purchasing behaviour compared with that of similar customers who bought similar products, even when nothing else is known about the customer."
  },
  {
    "question": "A telecom company installs software that automates customer contacts, manages its call centre and keeps every customer's contact history so that each touch point sees the same picture of the customer. What kind of CRM system is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Operational CRM system",
      "Next best activity system",
      "Data mining CRM framework",
      "Analytical CRM system"
    ],
    "answer": "Operational CRM system",
    "explanation": "Systems that automate contacts and interactions and support **front-line** sales, marketing and customer care are **operational CRM** systems. Analytical CRM instead evaluates customer data to understand and predict behaviour."
  },
  {
    "question": "A bank's analytical CRM team has used data mining to identify which customers are likely to leave. How should these results be used so that every client contact becomes more personalised?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Import them into the operational CRM front-line systems",
      "Use them to replace the operational CRM front-line systems",
      "Send them to every customer as a direct marketing message",
      "Store them only in the data warehouse for later reporting"
    ],
    "answer": "Import them into the operational CRM front-line systems",
    "explanation": "The outcomes of **analytical CRM** should be imported into the **operational CRM front-line systems**, so that all client contacts are managed on an informed, personalised basis. Operational tools are complemented, not replaced."
  },
  {
    "question": "Which of the following is one of the two main objectives of CRM?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Customer development through customer satisfaction",
      "Customer acquisition through random selection",
      "Customer retention through customer satisfaction",
      "Customer retention through customer insight"
    ],
    "answer": "Customer retention through customer satisfaction",
    "explanation": "CRM aims at **customer retention through customer satisfaction** and **customer development through customer insight**. The distractors pair the goals with the wrong means."
  },
  {
    "question": "A retailer defines its behavioural customer segments using business rules written by a marketing expert. What is a drawback of this approach compared with data-driven segmentation by clustering?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It can only group customers by their demographic attributes",
      "It depends on subjective opinion and handles only a few segmentation fields",
      "It needs a training set of customers whose segment is already known",
      "It produces too many segments for the marketers to manage"
    ],
    "answer": "It depends on subjective opinion and handles only a few segmentation fields",
    "explanation": "Rule-based behavioural segmentation relies on the **subjective opinions of a business expert** and can handle only a **limited number of segmentation fields**. Clustering instead finds natural groupings from the observed data."
  },
  {
    "question": "A randomly chosen list of customers contains 10% actual churners. A list of the same size produced by a data mining churn model contains about 60% actual churners. What is the lift of the model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "0.6",
      "6",
      "70",
      "50"
    ],
    "answer": "6",
    "explanation": "**Lift** compares the model with random selection: 60% / 10% = **6**, so the model is six times better than chance. 50 is only the difference in percentage points, not the ratio."
  },
  {
    "question": "An insurance company buys an external contact list and wants to find people on it who resemble its most valuable present policyholders. Which classification model should it build?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Voluntary churn model",
      "Sequence model",
      "Cross-/deep-/up-selling model",
      "Acquisition model"
    ],
    "answer": "Acquisition model",
    "explanation": "**Acquisition models** identify profitable prospects by locating \"clones\" of valuable present clients in **external contact lists**. Cross-selling and churn models work on existing customers."
  },
  {
    "question": "Under a next best activity (NBA) strategy, which activity suits a client with a problematic payment history and a poor credit risk score?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Placing usage limits and restrictions on the client",
      "Making an offer to stop the client's attrition",
      "Sending a targeted cross-selling or up-selling offer",
      "Creating a new product suited to the client's niche"
    ],
    "answer": "Placing usage limits and restrictions on the client",
    "explanation": "The NBA strategy chooses an individual activity per client; for clients with **problematic payment histories and credit risk scores** it places **use limits and limitations**. Attrition offers are meant mainly for high-value, vulnerable clients."
  },
  {
    "question": "Market basket analysis shows that two items are frequently bought together. Why might a store deliberately place them far apart on its shelves?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To stop customers from buying the two items in the same visit",
      "To reduce the support of the association rule linking the two items",
      "To measure the lift of the pairing against a random selection",
      "To make customers browse the store and possibly buy more on impulse"
    ],
    "answer": "To make customers browse the store and possibly buy more on impulse",
    "explanation": "In **physical shelf arrangement**, separating items that are bought together makes customers browse while looking for them, which may raise **additional impulse purchases**."
  },
  {
    "question": "In memory-based reasoning (MBR), what does the combination function do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It merges the two closest clusters into a single cluster",
      "It joins the training set and new instances into one data set",
      "It calculates how similar any two items are to one another",
      "It combines the outcomes of the nearest neighbours to make a decision"
    ],
    "answer": "It combines the outcomes of the nearest neighbours to make a decision",
    "explanation": "MBR has two parts: the **similarity (distance) function**, which measures how alike two items are, and the **combination function**, which combines the outcomes of the neighbours' set to make a choice."
  },
  {
    "question": "Agglomerative clustering keeps merging clusters until all items form a single cluster. How can an analyst still obtain a useful grouping from it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The analyst fixes the number of clusters before the merging starts",
      "The merging stops when the cluster boundaries no longer change",
      "The final single cluster is split again using a decision tree",
      "The history of each iteration is recorded, so a suitable level can be chosen"
    ],
    "answer": "The history of each iteration is recorded, so a suitable level can be chosen",
    "explanation": "In **agglomerative clustering** each iteration's **history is documented**, so the analyst can pick the clustering level that fits the business need. Fixing the number of clusters in advance is the K-Means assumption."
  },
  {
    "question": "A phone company wants to study the connections made from one phone number to another, giving each connection a weight based on the volume, length and timing of the calls. Which data mining technique fits this task?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cluster detection",
      "Market basket analysis",
      "Link analysis",
      "Memory-based reasoning"
    ],
    "answer": "Link analysis",
    "explanation": "**Link analysis** finds and forms relationships between items and quantifies the **weight of each link**; telephone connections described by call volume, length and time are the module's example."
  },
  {
    "question": "A loan officer must be able to explain to each applicant why the model reached its decision. Why is a decision tree more suitable here than a neural network?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A decision tree needs no training data, while a neural network needs labelled examples",
      "A decision tree's reasoning is transparent, while a neural network cannot explain its conclusion",
      "A decision tree predicts more accurately, while a neural network needs no training data",
      "A decision tree handles continuous values, while a neural network accepts only yes/no inputs"
    ],
    "answer": "A decision tree's reasoning is transparent, while a neural network cannot explain its conclusion",
    "explanation": "The \"thinking process\" of a **decision tree** is **transparent**, so the analyst sees how it reached a conclusion. A **neural network** is a \"black box\": excellent at prediction but unable to explain how it arrived at a conclusion."
  },
  {
    "question": "What happens to the set of records that match the answers as a decision tree is traversed from its root towards its leaves?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is merged with the records of sibling nodes",
      "It stays the same size at every node",
      "It becomes smaller at each stage",
      "It becomes larger at each stage"
    ],
    "answer": "It becomes smaller at each stage",
    "explanation": "Each node holds only the records consistent with the answers on the way to it, so the matching record set **gets smaller at each stage** from root to leaves."
  },
  {
    "question": "In a computer store's sales records, 85% of the customers who buy a network hub also buy a network interface card (NIC), and 6% of all records contain both a network hub and a NIC. For the rule \"Buys network hub\" → \"Buys NIC\", what are the support and confidence?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Support 6%, confidence 6%",
      "Support 85%, confidence 6%",
      "Support 85%, confidence 85%",
      "Support 6%, confidence 85%"
    ],
    "answer": "Support 6%, confidence 85%",
    "explanation": "**Confidence** is the probability that the rule applies (85% of hub buyers also buy a NIC). **Support** is the percentage of all records in which both sides have the prescribed values (6%)."
  },
  {
    "question": "A neural network must give a yes/no answer on whether a customer will renew a subscription. One input field stores the date of the customer's last purchase. How should this field be represented?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Round the date to either 0 or 1",
      "Leave the date unchanged as a text value",
      "Remove the field because neural networks ignore dates",
      "Convert the date into the number of elapsed days"
    ],
    "answer": "Convert the date into the number of elapsed days",
    "explanation": "Data representation may need changing for a neural network: historical **dates may be converted into elapsed days**, while continuous values (not dates) may be rounded to 0 or 1 when a yes/no response is wanted."
  },
  {
    "question": "A data analyst wants a graphical data mining tool built on the R language that also records code for every action performed through its interface. Which tool fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Orange",
      "DataMelt",
      "Rapid Miner",
      "Rattle"
    ],
    "answer": "Rattle",
    "explanation": "**Rattle** is a GUI data mining tool created with **R**, and its log code tab generates duplicate code for all GUI operations. Orange is Python-based, while DataMelt and Rapid Miner are Java-based."
  },
  {
    "question": "In the Intelligent Workplace knowledge discovery study, why was a rule induction method preferred over conceptual clustering for modelling the data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It needed no data preparation, so the sensor files could be modelled directly",
      "Its if-then rules are easy to understand, so the researchers could continue the analysis themselves",
      "It was the only technique that met the technical criteria of the concept description problem",
      "It predicted future energy use more accurately than any clustering technique"
    ],
    "answer": "Its if-then rules are easy to understand, so the researchers could continue the analysis themselves",
    "explanation": "Both techniques met the technical criteria, but conceptual clustering output is hard for inexperienced analysts to read, whereas **rule induction produces simple if-then rules**. Since the IW researchers wanted to **continue analysing their data on their own**, rule induction was chosen."
  },
  {
    "question": "The Intelligent Workplace sensor data had long gaps, for example when sensors stopped recording over a weekend. Why were these missing values ignored instead of being predicted?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The CRISP-DM model forbids predicting values during the data preparation phase",
      "Missing values were treated as noise that had to be removed in data formatting",
      "Prediction works poorly over long gaps, and the remaining data still described the processes",
      "Rough sets analysis cannot read any record that contains a predicted value"
    ],
    "answer": "Prediction works poorly over long gaps, and the remaining data still described the processes",
    "explanation": "Most prediction techniques struggle when predicting from already-predicted data or several intervals ahead, which long gaps require. With only about 10% missing, **enough data remained** to describe the underlying processes, so the gaps were ignored."
  },
  {
    "question": "An analyst builds a model that learns, from past data, a function to predict the exact monthly electricity bill amount (a real number) of each household. Which data mining task is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Summarization",
      "Regression",
      "Clustering",
      "Association"
    ],
    "answer": "Regression",
    "explanation": "**Regression** learns a function that maps a data item to a **real-valued prediction variable**, such as a bill amount. Clustering divides data into subsets without predicting a value."
  },
  {
    "question": "A news portal learns a function from labelled examples that places every new article into one of the fixed categories Sports, Politics or Business. Which data mining task is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Classification",
      "Association",
      "Summarization",
      "Regression"
    ],
    "answer": "Classification",
    "explanation": "**Classification** learns a function that maps a data item into one of several **predefined classes**, here the fixed news categories. Regression would predict a real-valued variable instead."
  },
  {
    "question": "In the Orange data mining software, what are the components called, and why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Nodes, because Orange builds models as neural networks",
      "Modules, because Orange is written as Python libraries",
      "Plug-ins, because Orange runs inside the R environment",
      "Widgets, because Orange is component-based software"
    ],
    "answer": "Widgets, because Orange is component-based software",
    "explanation": "Orange is **component-based** software, so its components are called **widgets**. Widgets cover preprocessing, data visualisation, algorithm evaluation and predictive modelling."
  },
  {
    "question": "A company wants a data mining tool that non-technical staff can use through a graphical interface, and that scales to vast data volumes for text mining and optimisation. Which tool described in the module fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rattle",
      "Orange",
      "DataMelt",
      "SAS"
    ],
    "answer": "SAS",
    "explanation": "SAS provides a **GUI for non-technical users** and has a very scalable **distributed memory processing architecture**. It can be used for text mining, data mining and optimisation."
  },
  {
    "question": "How does Rapid Miner reduce the errors that are commonly expected when code is written manually?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It runs only on-premises so that data is never transferred",
      "It uses template-based frameworks to deliver data quickly",
      "It stores all of its data in a distributed memory architecture",
      "It generates a log code tab that duplicates every GUI action"
    ],
    "answer": "It uses template-based frameworks to deliver data quickly",
    "explanation": "Rapid Miner uses **template-based frameworks** to deliver data quickly and with few errors, which are common in manual code writing. Its server can be on-premises or in a public or private cloud, on a client/server architecture."
  },
  {
    "question": "After a data mining run, an analyst writes down the newly found business rule and stores it with the data set’s metadata. Which of the six basic data mining activities is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Prediction",
      "Description",
      "Estimation",
      "Affinity grouping"
    ],
    "answer": "Description",
    "explanation": "**Description** tries to characterise what has been found or explain the outcomes of data mining. The description of newly acquired knowledge can be included in the **metadata** linked to that data collection."
  },
  {
    "question": "How do sequence models differ from association models used for market basket analysis?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Sequence models need no purchase data, only demographic details",
      "Sequence models group customers into clusters before any analysis",
      "Sequence models account for the order of activities and purchases",
      "Sequence models find only products that are bought at the same time"
    ],
    "answer": "Sequence models account for the order of activities and purchases",
    "explanation": "Association models find products **frequently bought together**. **Sequence models** recognise sequences of occurrences by accounting for the **order** of activities and purchases."
  }
];
