import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A sales transaction records the quantity of products ordered, the date of the order, the name of the salesperson who received it and the ship-to address. In dimensional modelling, which of these is stored as a fact?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Name of the salesperson",
      "Date of the order",
      "Quantity of products ordered",
      "Ship-to address"
    ],
    "answer": "Quantity of products ordered",
    "explanation": "**Facts** are the numerical transaction data, such as the quantity ordered; the date, salesperson and address are **dimensions**, the reference data that places the facts in context."
  },
  {
    "question": "How does the purpose of a dimensional model differ from that of a relational model?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A dimensional model stores only descriptive reference data; a relational model stores only numerical business measurements",
      "A dimensional model removes data redundancy through normalisation; a relational model keeps redundant data to speed up reporting",
      "A dimensional model handles inserts, updates and deletes in a live transaction system; a relational model reads and analyses numerical data",
      "A dimensional model reads and analyses numerical data; a relational model handles inserts, updates and deletes in a live transaction system"
    ],
    "answer": "A dimensional model reads and analyses numerical data; a relational model handles inserts, updates and deletes in a live transaction system",
    "explanation": "A **dimensional model** is used in data warehouses to read, summarise and analyse numerical data, while **relational models** are designed for insertion, updating and deletion in a live online transaction system. Removing redundancy through normalisation is a feature of the relational side, not the dimensional one."
  },
  {
    "question": "A report adds together the average order values of several stores to produce a total. Why is this total meaningless?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Averages are dimension attributes rather than numerical facts",
      "Averages are non-additive facts that cannot be added at all",
      "Averages are semi-additive facts that add up only over time",
      "Averages can be added only after being placed in summary tables"
    ],
    "answer": "Averages are non-additive facts that cannot be added at all",
    "explanation": "Averages are the module's example of **non-additive facts**, which cannot be added at all. Semi-additive facts, such as inventory levels, can be aggregated along some dimensions only."
  },
  {
    "question": "Inventory levels can be aggregated along some dimensions of a fact table but not along others. How are such facts classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Semi-additive facts",
      "Non-additive facts",
      "Aggregate-level facts",
      "Additive facts"
    ],
    "answer": "Semi-additive facts",
    "explanation": "**Semi-additive facts** can be aggregated along some dimensions but not others, and inventory levels are the example given. Additive facts such as sales can be summed along all dimensions; non-additive facts cannot be added at all."
  },
  {
    "question": "From a modelling perspective, what does the primary key of a fact table usually consist of?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A text column describing each business event",
      "A combination of all its numeric measure columns",
      "A single key copied from the largest dimension table",
      "A composite key made up of all its foreign keys"
    ],
    "answer": "A composite key made up of all its foreign keys",
    "explanation": "The fact table's primary key is typically a **composite key** formed from all of its foreign keys to the dimension tables. Fact tables normally do not store text."
  },
  {
    "question": "A data warehouse covers three business functions: sales, inventory and finance. How should its fact tables and dimensions be organised?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each function gets its own fact table, sharing conforming dimensions and adding a few of its own",
      "All three functions share a single fact table and a single set of dimension tables",
      "Each function gets its own fact table with its own differently defined version of every shared dimension",
      "Sales and inventory share one fact table, while finance is stored only in dimension tables"
    ],
    "answer": "Each function gets its own fact table, sharing conforming dimensions and adding a few of its own",
    "explanation": "Each business function needs its **own fact table**, usually in its own schema with a number of **conforming dimension tables** and a few dimensions special to that function. Dimensions shared by all business processes must express the dimension information uniformly, so differently defined versions are wrong."
  },
  {
    "question": "Dimensional modelling improves the query efficiency of summary reports. What price is paid for this performance?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Slower performance than an E/R model on very big queries",
      "More storage space than an equivalent relational database",
      "Reduced integrity of the data held in summary reports",
      "Database designs that end users find harder to understand"
    ],
    "answer": "More storage space than an equivalent relational database",
    "explanation": "The performance gain needs **extra storage capacity**: a dimensional database needs a lot more room than its relational cousin, although falling storage costs make this less significant. Data integrity is not compromised."
  },
  {
    "question": "Two departmental data marts each use a different version of the product dimension table. What problem does this cause?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Summarised data and reports from the two marts will not match",
      "The product hierarchy can no longer roll up from product to category",
      "The fact tables of both marts can no longer store numeric measures",
      "The fact tables of both marts lose their composite primary keys"
    ],
    "answer": "Summarised data and reports from the two marts will not match",
    "explanation": "If separate schemas use different versions of a dimension table, the **summarised data and reports won't match**. This is why the same dimension, such as product, should be identical across all schemas (a **conforming dimension**)."
  },
  {
    "question": "Several sales of the same product are recorded in a fact table. How do the records of the product dimension table relate to the rows of the fact table?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each fact row refers to a dimension record of its own",
      "Dimension records have no direct link to fact rows",
      "Many fact rows can refer to the same dimension record",
      "Many dimension records are merged into each fact row"
    ],
    "answer": "Many fact rows can refer to the same dimension record",
    "explanation": "A dimension table's records form **many-to-one relationships** with the fact table: several sales of the same product, or several sales to the same customer, all point to one dimension record."
  },
  {
    "question": "In the OLTP database, the product category is stored only as a simple integer code. What should the product dimension table hold for this attribute?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only a count of products in each category, stored as a numeric fact",
      "The text of the category, with the code kept as well if maintenance needs it",
      "Only the integer code, so that the dimension table stays fully normalised",
      "Nothing, since category codes belong in the fact table's composite key"
    ],
    "answer": "The text of the category, with the code kept as well if maintenance needs it",
    "explanation": "Coded OLTP attributes must be translated into **descriptions**, so the dimension table should hold the category text; the code may also be stored for maintenance. This **denormalization** simplifies and speeds up queries."
  },
  {
    "question": "One attribute of a dimension changes regularly. Which design choice may make the maintenance of this dimension simpler?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Moving the attribute into the fact table as a numeric measure",
      "Combining the attribute with other flags in a garbage dimension",
      "Moving the attribute to its own table as a snowflake dimension",
      "Partitioning the dimension table along the time dimension"
    ],
    "answer": "Moving the attribute to its own table as a snowflake dimension",
    "explanation": "Dimensions are normally denormalized, but if an attribute changes regularly, assigning it to its **own table** to form a **snowflake dimension** may make maintenance simpler."
  },
  {
    "question": "In a time dimension, the database knows the dimensional dependency between quarter and year. What does this hierarchy allow the database to do?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Aggregate quarterly sales revenue into a yearly total",
      "Replace the time dimension with a fiscal-year fact table",
      "Treat sales revenue as a non-additive fact by quarter",
      "Split yearly sales revenue evenly across four quarters"
    ],
    "answer": "Aggregate quarterly sales revenue into a yearly total",
    "explanation": "Level relationships define the **parent-child** order of a hierarchy. When the dependency between quarter and year is understood, the database can **roll up** quarterly sales revenue to a yearly aggregation."
  },
  {
    "question": "Why might a designer combine many small, unconnected dimensions into a single garbage dimension?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To make every dimension conform across all departmental data marts",
      "To split a large dimension into normalised snowflake tables",
      "To order the levels of a hierarchy from the root to the leaf",
      "To reduce the foreign keys in each fact record and so shrink the fact table"
    ],
    "answer": "To reduce the foreign keys in each fact record and so shrink the fact table",
    "explanation": "A **garbage dimension** aggregates many minor, unconnected dimensions into one physical dimension. Fewer **foreign keys** in each fact table record can significantly reduce the size of the fact table."
  },
  {
    "question": "A team adds several new columns to an existing customer dimension table. What happens to the business intelligence applications that already use this table?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They must switch to a normalised customer table",
      "They stop until the fact table is rebuilt",
      "They keep running without being affected",
      "They must be rewritten to read the new columns"
    ],
    "answer": "They keep running without being affected",
    "explanation": "Dimensional models **adapt easily to change**: more columns can be added to dimension tables without affecting the business intelligence applications currently using them."
  },
  {
    "question": "Why is de-normalization especially suited to the historical data held in a data warehouse?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Retrieval is crucial and insert, update and delete operations are few",
      "Historical data is split into small tables to avoid anomalies",
      "Insert, update and delete operations are frequent and must be fast",
      "Historical data must be kept completely free of redundancy"
    ],
    "answer": "Retrieval is crucial and insert, update and delete operations are few",
    "explanation": "**De-normalization** is used when retrieval is crucial and insert, update and delete operations are few, as with historical data in a data warehouse. The resulting tables contain redundant data, which is acceptable in that setting."
  },
  {
    "question": "Employees are stored in EMP (eno, ename, job, sal, deptno) and departments in DEPT (deptno, dname). A designer replaces them with one table, EMP DEPT, holding eno, ename, job, sal, deptno and dname. Which statement describes the new table?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is normalised and has had all data redundancy eliminated",
      "It is a fact table in which dname is the numeric measure",
      "It was split up to remove update and deletion anomalies",
      "It is de-normalized, needs fewer joins and holds redundant data"
    ],
    "answer": "It is de-normalized, needs fewer joins and holds redundant data",
    "explanation": "Combining smaller tables into a larger one to minimise joins is **de-normalization**, and EMP DEPT is the module's de-normalized example. Such tables contain **redundant** data; removing anomalies by splitting tables is normalisation."
  },
  {
    "question": "A sales fact table has the columns time_key, item_code, branch_code, location_id, rupees_sold and units_sold. Which of these columns is a measure?",
    "codeBlock": "",
    "language": "",
    "options": [
      "units_sold",
      "item_code",
      "location_id",
      "time_key"
    ],
    "answer": "units_sold",
    "explanation": "A **measure** is a value that depends on dimensions; in this sales fact table, rupees_sold and units_sold are the measures, while time_key, item_code, branch_code and location_id are **foreign keys** to dimension tables."
  },
  {
    "question": "Which statement correctly compares fact tables with dimension tables?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fact tables hold descriptive text attributes, and are usually smaller",
      "Dimension tables hold foreign keys to fact tables, and are usually larger",
      "Dimension tables hold numeric measures, and are usually larger",
      "Fact tables hold foreign keys and numeric measures, and are usually larger"
    ],
    "answer": "Fact tables hold foreign keys and numeric measures, and are usually larger",
    "explanation": "Fact tables have two common sorts of columns, **foreign keys** linked to dimension tables and **measures** made of numerical facts. Dimension tables are often smaller than fact tables."
  },
  {
    "question": "Why can an OLAP system answer aggregation, joining and grouping queries quickly when the same queries are slow over tabular databases?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The queries are run only against the staging area instead of the warehouse",
      "The queries are sent directly to the operational source systems at run time",
      "The queries are converted into slice operations on a single dimension",
      "The queries are pre-calculated while the OLAP cube is built or processed"
    ],
    "answer": "The queries are pre-calculated while the OLAP cube is built or processed",
    "explanation": "OLAP **pre-calculates** most aggregation, joining and grouping queries as part of the cube's building or processing operation, so users get answers without running these costly queries on tabular data."
  },
  {
    "question": "Business users of a company find the tabular reports produced from its database hard to follow. Which primary use of OLAP cubes addresses this problem?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Offering a dimensional model that is easier to understand than a tabular model",
      "Offering a staging area where source data is cleaned before reporting",
      "Offering quick query responses that tabular models find difficult to give",
      "Offering a normalised model that removes all redundant data from tables"
    ],
    "answer": "Offering a dimensional model that is easier to understand than a tabular model",
    "explanation": "The first use of OLAP cubes is to give business users a **dimensional model** that is more understandable than a tabular model. Quick query response is the second use, but it addresses speed rather than understandability."
  },
  {
    "question": "A retailer adds three new dimensions to its OLAP database, and the database doubles in size. Users expect no appreciable slowdown in their reports. Which of Codd's OLAP guidelines states this requirement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dynamic Sparse Matrix Handling",
      "Consistent Reporting Performance",
      "Generic Dimensionality",
      "Unlimited Dimensions and Aggregation Levels"
    ],
    "answer": "Consistent Reporting Performance",
    "explanation": "**Consistent Reporting Performance** requires that users notice no appreciable drop in reporting performance as the number of dimensions or the database size grows. Unlimited Dimensions concerns how many dimensions are allowed, not performance."
  },
  {
    "question": "An OLAP product lets users apply a new calculation feature to the Time dimension, but the same feature cannot be applied to the Product or Region dimensions. Which of Codd's guidelines does this product break?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Flexible Reporting",
      "Generic Dimensionality",
      "Unrestricted cross-dimensional Operations",
      "Multidimensional Conceptual View"
    ],
    "answer": "Generic Dimensionality",
    "explanation": "**Generic Dimensionality** requires every dimension to be treated equally in operational capability; new capabilities may be given to selected dimensions, but all dimensions must be able to receive them."
  },
  {
    "question": "What does Codd's Dynamic Sparse Matrix Handling guideline require of an OLAP system?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Adapting its storage and access to the data distribution so performance stays constant",
      "Mapping its own logical schema to the various physical data stores of the sources",
      "Supporting an almost unlimited number of user-defined aggregation levels per dimension",
      "Allowing concurrent data access while keeping data integrity and access security"
    ],
    "answer": "Adapting its storage and access to the data distribution so performance stays constant",
    "explanation": "Under **Dynamic Sparse Matrix Handling**, the system adjusts its physical schema, storage and access to the distribution of the data in a sparse matrix so that performance stays constant. Concurrent access with integrity and security is the Multiuser Support guideline."
  },
  {
    "question": "An OLAP tool lets analysts drill down and roll up by pointing, clicking and dragging directly on the cells of the model, without opening menus. Which of Codd's guidelines does this tool satisfy?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Intuitive Data Manipulation",
      "Flexible Reporting",
      "Unrestricted cross-dimensional Operations",
      "Client/Server Architecture"
    ],
    "answer": "Intuitive Data Manipulation",
    "explanation": "**Intuitive Data Manipulation** means drill-down, roll-up and other manipulations are done with point-and-click and drag-and-drop on the model's cells, without using a menu. Unrestricted cross-dimensional Operations concerns roll-up and drill-down across dimensions, not how the user performs them."
  },
  {
    "question": "Several users of an OLAP system write budget figures back into it at the same time. Which FASMI characteristic requires the system to manage these updates in a timely and secure manner?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Multidimensional",
      "Analysis",
      "Share",
      "Information"
    ],
    "answer": "Share",
    "explanation": "The **Share** characteristic covers write-back: the system must manage multiple updates in a timely, secure manner. Information concerns storing all the data the applications need."
  },
  {
    "question": "In which two ways can a drill-down operation be carried out on a data cube?",
    "codeBlock": "",
    "language": "",
    "options": [
      "By writing data back or refreshing the whole data cube",
      "By removing a dimension or climbing up a concept hierarchy",
      "By showing new dimensions or going down a concept hierarchy",
      "By selecting on one dimension or on two or more dimensions"
    ],
    "answer": "By showing new dimensions or going down a concept hierarchy",
    "explanation": "**Drill-down** moves from less specific to more specific information, either by showing new dimensions or by going down a concept hierarchy. Removing a dimension or climbing a hierarchy describes roll-up."
  },
  {
    "question": "A sales data cube has only two dimensions, location and time. An analyst removes the time dimension so that the cube shows total sales for each location. Which OLAP operation has been performed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dice",
      "Drill-down",
      "Slice",
      "Roll-up"
    ],
    "answer": "Roll-up",
    "explanation": "**Roll-up** can be carried out by dimension reduction: eliminating the time dimension aggregates total sales by location alone. Slice and dice select a subcube rather than aggregating."
  },
  {
    "question": "A firm uses OLAP to check whether a highly paid salesperson brings in enough income to justify the cost of hiring them. Which business use of OLAP does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Visualising trends and patterns in sales data",
      "Analysing defects in production planning",
      "Understanding and improving sales",
      "Understanding and decreasing costs of doing business"
    ],
    "answer": "Understanding and decreasing costs of doing business",
    "explanation": "**Understanding and decreasing costs** means assessing expenses and reducing them without hurting sales, including finding expenses with a good return on investment, such as a good salesperson. Improving sales focuses on best products, channels and customers."
  },
  {
    "question": "When a new operational system is built, data is usually converted directly into its database. Why does a data warehouse instead need a distinct staging area to prepare its data?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its data comes from one operational system and must be copied without any change",
      "Its data is kept only in flat files, which cannot be converted in place",
      "Its data is loaded only once, so no later changes need to be prepared",
      "Its data comes from numerous operational systems and is not tied to one application"
    ],
    "answer": "Its data comes from numerous operational systems and is not tied to one application",
    "explanation": "The key difference is that a data warehouse gathers information from **numerous operating systems** and is application- and subject-agnostic, so preparing its data requires a **distinct staging space**."
  },
  {
    "question": "A data warehouse team compares buying external data extraction tools with writing internal extraction programmes. Which statement correctly contrasts the costs?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bought tools bring continuing development and upkeep costs; internal programmes cost a lot only initially",
      "Bought tools can cost a lot initially; internal programmes bring continuing development and upkeep costs",
      "Bought tools have no initial cost; internal programmes have no continuing upkeep cost",
      "Bought tools and internal programmes both cost the same once the warehouse goes online"
    ],
    "answer": "Bought tools can cost a lot initially; internal programmes bring continuing development and upkeep costs",
    "explanation": "Buying extraction tools from other sources can be **expensive initially**, while internal programmes incur **continuing costs** for development and upkeep."
  },
  {
    "question": "Which two functions are the main data cleansing functions found in ETL technologies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Summarization and aggregation",
      "Slicing and dicing",
      "Rectification and homogenization",
      "Refresh and update"
    ],
    "answer": "Rectification and homogenization",
    "explanation": "**Rectification and homogenization** are the main cleansing functions; they use specialised dictionaries to correct spelling errors and identify synonyms. Refresh and update are ways of loading data."
  },
  {
    "question": "In one source system the field 'balance' means a customer's outstanding loan, while in another source system 'balance' means the amount held in a savings account. Which transformation task deals with this situation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assigning a surrogate key",
      "Resolving a homonym",
      "Resolving a synonym",
      "Summarizing the data"
    ],
    "answer": "Resolving a homonym",
    "explanation": "A **homonym** is a single term with several meanings across separate source systems. A synonym is the reverse case: two or more terms from different sources with the same meaning."
  },
  {
    "question": "An operational system's product key is a character string that encodes the product category, the warehouse and the production batch. How should data transformation handle this key for the data warehouse?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assign a substitute key derived from it, carrying no predefined meaning",
      "Copy the key unchanged and use it as the warehouse primary key",
      "Drop the key and identify each row by its product name",
      "Split the key into three separate warehouse primary keys"
    ],
    "answer": "Assign a substitute key derived from it, carrying no predefined meaning",
    "explanation": "Data warehouse primary keys must not have predefined meanings, so transformation assigns **substitute (surrogate) keys** derived from the source system keys."
  },
  {
    "question": "A supermarket's point-of-sale system records unit sales and revenue for every checkout transaction, but analysts need only the daily totals by product for each store. Which transformation task should be applied?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Removing duplicates",
      "Summarization",
      "Semantic standardisation",
      "Homogenization"
    ],
    "answer": "Summarization",
    "explanation": "When the warehouse does not need transaction-level granularity, **summarization** combines the totals, here by product at each store for each day."
  },
  {
    "question": "Every night a data warehouse receives only the day's changes from the source systems, and all previously stored rows are kept as they are. Which way of carrying out the load is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Refresh",
      "Update",
      "Initial loading",
      "Static extraction"
    ],
    "answer": "Update",
    "explanation": "In an **update**, the warehouse receives only the changes made to the source data, without erasing stored data, usually with incremental extraction. A refresh rewrites the warehouse data entirely."
  },
  {
    "question": "Once all mappings and transformations have been set in a suitable ETL tool, what should the tool do with the extract, transformation and load procedures?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Leave them for developers to hand-code, one source at a time",
      "Generate them automatically, to be run normally in batch mode",
      "Run them interactively, one record at a time, on user request",
      "Replace them with a full refresh of the warehouse on every run"
    ],
    "answer": "Generate them automatically, to be run normally in batch mode",
    "explanation": "A suitable ETL tool lets rules be specified by point-and-click and then **automatically generates** the extract, transformation and load procedures, which are normally executed in **batch mode**."
  },
  {
    "question": "Why does a star schema usually give good query performance?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its normalised dimensions remove all redundant data from the tables",
      "Its dimension tables hold more records than the fact table",
      "Its several fact tables share the work of answering each query",
      "Its de-normalized dimensions mean fewer join operations are needed"
    ],
    "answer": "Its de-normalized dimensions mean fewer join operations are needed",
    "explanation": "Because the dimension data is **de-normalized**, a star-schema query needs **less join operations**, so it runs quickly. Normalised dimensions belong to the snowflake schema, which is slower because of extra joins."
  },
  {
    "question": "In a sales star schema, the location dimension table has the attributes {location_id, street_name, city, state_id, country_code}. The cities Patiala and Amritsar are both in Punjab, India. What is the consequence of this table design?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each city needs its own foreign key column in the sales fact table",
      "Queries on location need extra joins to a state dimension table",
      "The location table must be split into a separate city fact table",
      "State and country values are duplicated in the records of both cities"
    ],
    "answer": "State and country values are duplicated in the records of both cities",
    "explanation": "The location dimension is **de-normalized**, so every city record repeats its state and country, causing **data duplication**. Extra joins to a state table would arise only if the dimension were normalised (snowflaked)."
  },
  {
    "question": "A team converts a star schema into a snowflake schema by splitting the item dimension into item and supplier dimension tables. What trade-off should they expect?",
    "codeBlock": "",
    "language": "",
    "options": [
      "More fact tables, but fewer dimension tables shared between them",
      "Simpler queries, but the loss of foreign keys in the fact table",
      "Lower storage needs, but slower and more complex queries because of extra joins",
      "Faster queries, but more redundant data stored in the dimension tables"
    ],
    "answer": "Lower storage needs, but slower and more complex queries because of extra joins",
    "explanation": "Normalisation in the **snowflake schema** reduces redundancy and storage requirements, but the extra **joins** needed for the normalised data make queries slower and more complex."
  },
  {
    "question": "What distinguishes a fact constellation schema from both the star and snowflake schemas?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It normalises every dimension table into additional tables",
      "It contains several fact tables that share dimension tables",
      "It stores measures inside the dimension tables instead of facts",
      "It keeps a single fact table with fully de-normalized dimensions"
    ],
    "answer": "It contains several fact tables that share dimension tables",
    "explanation": "Star and snowflake schemas always have one fact table, while a **fact constellation** (galaxy) schema has several fact tables that **share dimension tables**, viewed as a group of stars. Normalising dimensions describes the snowflake schema."
  },
  {
    "question": "In the fact constellation schema for analysis of sales, the sales and shipping fact tables both use some of the same dimensions. Which dimension tables do they share?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Branch, item and shipper",
      "Location, branch and shipper",
      "Time, shipper and supplier",
      "Location, item and time"
    ],
    "answer": "Location, item and time",
    "explanation": "The sales and shipping fact tables share the **location, item and time** dimension tables. Branch belongs only to sales and shipper only to shipping."
  },
  {
    "question": "Why can inserts and changes in a star schema cause data anomalies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its fact table has no foreign keys to the dimensions",
      "Its de-normalized dimensions contain redundant data",
      "Its dimensions are split into many normalised tables",
      "Its several fact tables are updated at different times"
    ],
    "answer": "Its de-normalized dimensions contain redundant data",
    "explanation": "The star schema's database is **de-normalized and has redundant data**, the very thing normalised schemas are meant to prevent, so inserts and changes may cause **data anomalies** and data integrity cannot be enforced."
  },
  {
    "question": "An analytics team is choosing a fact constellation schema because it offers greater end-user assistance. Which drawback should they be prepared for?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data anomalies caused by redundant data in a single fact table",
      "Poor query speed caused by joins on fully normalised dimension tables",
      "A fixed analysis of data that does not support multiple fact tables",
      "An intricate design caused by taking several aggregation versions into account"
    ],
    "answer": "An intricate design caused by taking several aggregation versions into account",
    "explanation": "The main drawback of the **fact constellation schema** is its **intricate design**, needed because several aggregation versions must be considered. Poor query speed from normalised joins is the snowflake schema's disadvantage."
  },
  {
    "question": "Builders told to make a school's classrooms spacious enlarged the classrooms but removed the offices entirely. When this analogy is applied to data warehouses, what lesson does it teach?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Success depends mainly on making the central data store as large as possible",
      "Architecture concerns only the appearance of the user-facing reporting tools",
      "Architecture can be fixed later, once users report which elements are missing",
      "Success depends on including all required elements and placing them correctly"
    ],
    "answer": "Success depends on including all required elements and placing them correctly",
    "explanation": "The design was flawed because **not all required elements were available** and the remaining ones were probably positioned wrongly; likewise, a data warehouse's success depends on the **right architecture** binding all its parts together."
  },
  {
    "question": "A company runs a payroll system that records every salary payment, and a tool that produces sales trend analysis and forecasts for managers. How are these two applications classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Payroll is OLAP; trend analysis and forecasting are OLTP",
      "Both are OLTP because they read from production databases",
      "Both are OLAP because they serve the user's ad-hoc needs",
      "Payroll is OLTP; trend analysis and forecasting are OLAP"
    ],
    "answer": "Payroll is OLTP; trend analysis and forecasting are OLAP",
    "explanation": "Production applications such as **payroll** and inventory control use **OLTP** to record daily operations, while data warehouse applications such as **trend analysis and forecasting** serve ad-hoc analysis and are **OLAP**."
  },
  {
    "question": "In a data warehouse, one component extracts data from operational systems, validates and cleanses it, standardises its format, consolidates it from multiple sources and loads it into the warehouse. Which component is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Warehouse manager",
      "Middleware layer",
      "Query manager",
      "Load manager"
    ],
    "answer": "Load manager",
    "explanation": "The **load manager** gathers data from operating systems and holds the software needed for extraction, preparation (validation, cleansing, formatting, standardisation, consolidation) and loading into the warehouse. The warehouse manager organises the data already stored."
  },
  {
    "question": "Which levels of information does the warehouse manager retain, in addition to metadata?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only raw source data copied from operational systems",
      "Staged, cleansed and rejected records from each source",
      "Detailed, lightly summarised and highly summarised data",
      "Only highly summarised data prepared for end-user tools"
    ],
    "answer": "Detailed, lightly summarised and highly summarised data",
    "explanation": "The **warehouse manager**, the main component of the warehouse, keeps **detailed, lightly summarised and highly summarised** information levels and also tracks metadata (data about data)."
  },
  {
    "question": "What is the main weakness of the single-tier data warehouse architecture?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data marts partially reproduce the contents of the warehouse",
      "The extra reconciled layer needs additional file storage space",
      "Analysis queries run on operational data and affect transactional workloads",
      "Several fact tables make the design intricate and hard to maintain"
    ],
    "answer": "Analysis queries run on operational data and affect transactional workloads",
    "explanation": "In the **single-tier** architecture the warehouse is virtual, so it does **not separate analytical and transactional processing**; analysis queries reach operational data and impact transactional workloads. Extra storage for a reconciled layer is a drawback of the three-tier design."
  },
  {
    "question": "The two-tier data warehouse architecture actually consists of four consecutive stages of data flow. Which sequence is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Source layer, reconciliation layer, data staging, analysis",
      "Source layer, data staging, data warehouse layer, analysis",
      "Source layer, data warehouse layer, data staging, analysis",
      "Data staging, source layer, analysis, data warehouse layer"
    ],
    "answer": "Source layer, data staging, data warehouse layer, analysis",
    "explanation": "Data comes from the **source layer**, is cleaned and integrated by ETL tools in **data staging**, is stored in the logically centralised **data warehouse layer**, and is then accessed in the **analysis** layer for reports and scenarios."
  },
  {
    "question": "While building a data warehouse, the project team asks the finance department for its data. Finance responds slowly and reluctantly, worried about losing control of its data, and the project is delayed. Which data warehousing problem does this illustrate?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Complexity of integration",
      "Erroneous source systems",
      "Required data not captured",
      "Data ownership"
    ],
    "answer": "Data ownership",
    "explanation": "Under **data ownership**, a department asked for data often responds slowly or reluctantly because it fears losing control or ownership of the data, which delays the warehousing process. Erroneous source systems concern hidden errors in the data itself."
  },
  {
    "question": "Why is the top-down (Inmon) approach to data warehouse design described as data-driven?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each department chooses the source systems that feed its own data mart",
      "Data marts are built first for each business process and joined later",
      "Conformed dimensions are agreed before any source data is extracted",
      "Data mart requirements are developed after the data is obtained and integrated"
    ],
    "answer": "Data mart requirements are developed after the data is obtained and integrated",
    "explanation": "In the **top-down** approach the whole organisation's data is first gathered and integrated, and only then are the business requirements for each data mart worked out, which is why it is called **data-driven**. Building data marts first is the business-driven bottom-up method."
  },
  {
    "question": "How does the way the data warehouse database is designed differ between the top-down and the bottom-up approach?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Top-down keeps only aggregated data; bottom-up keeps only the lowest grain of data",
      "Top-down uses a normalised (3NF) database; bottom-up uses a denormalised dimensional one",
      "Both approaches use a normalised (3NF) database with separate summary tables",
      "Top-down uses a denormalised dimensional database; bottom-up uses a normalised (3NF) one"
    ],
    "answer": "Top-down uses a normalised (3NF) database; bottom-up uses a denormalised dimensional one",
    "explanation": "In the **top-down** approach data is saved in a **normalised (up to 3NF)** database, while the **bottom-up** approach uses a **denormalised dimensional** database instead. Bottom-up data marts hold the lowest grain and, if needed, aggregated data, so the last option is wrong."
  },
  {
    "question": "In the bottom-up approach, an organisation wants its collection of separately built data marts to act as the enterprise data warehouse. What must the data marts be built with?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Snowflaked dimension tables",
      "A normalised 3NF schema",
      "A single shared fact table",
      "Conformed dimensions"
    ],
    "answer": "Conformed dimensions",
    "explanation": "**Conformed dimensions** make common items appear consistently in every data mart, so the data marts can be joined through them into a virtual data warehouse."
  },
  {
    "question": "A mid-sized retailer has a small budget and wants a working sales analysis system within a few months, with a low chance of project failure. It plans to add other departments later. Which design approach suits it best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Bottom-up design, starting with a sales data mart",
      "View materialisation over the existing OLTP databases",
      "Top-down design, starting with an enterprise 3NF warehouse",
      "Top-down design, starting with dependent data marts"
    ],
    "answer": "Bottom-up design, starting with a sales data mart",
    "explanation": "The **bottom-up** method gives a quick return on investment because one subject's data mart takes far less time and effort than an enterprise-wide warehouse, and its chance of failure is lower. New business units can be added later as new data marts, while top-down is expensive to carry out."
  },
  {
    "question": "An organisation with an existing data warehouse launches a new product group whose data is not yet in the warehouse. Analysts need a data mart that quickly combines warehouse data with data from the new group's own system. Which type of data mart fits this need?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dependent data mart",
      "Independent data mart",
      "Hybrid data mart",
      "Virtual data mart"
    ],
    "answer": "Hybrid data mart",
    "explanation": "A **hybrid data mart** can merge data from sources besides the data warehouse, which is especially useful for ad hoc integration when a new group or product is introduced. A dependent data mart draws only on the warehouse."
  },
  {
    "question": "During a data mart project, the team sets up table spaces, creates the tables and indexes described in the design, and decides how to set up the access structures. Which implementation step is the team carrying out?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Managing",
      "Designing",
      "Populating",
      "Constructing"
    ],
    "answer": "Constructing",
    "explanation": "**Constructing** builds the physical database and the logical structures of the data mart, such as table spaces, tables and indexes. Designing only produces the logical and physical design; populating loads the data."
  },
  {
    "question": "Which task belongs to the Managing step of data mart implementation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Creating a meta layer for the front-end tool",
      "Recognising the data sources",
      "Controlling the expansion of the data",
      "Mapping data sources to target data sources"
    ],
    "answer": "Controlling the expansion of the data",
    "explanation": "The **Managing** step covers the data mart's lifespan: safe access, **controlling data growth**, performance optimisation and availability after faults. Mapping sources belongs to Populating, the meta layer to Accessing, and recognising sources to Designing."
  },
  {
    "question": "A sales manager finds data in the warehouse by searching for familiar business terms such as \"regional revenue\" instead of table and column names. Which type of metadata makes this possible?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Extraction and transformation metadata",
      "Partition metadata",
      "Operational metadata",
      "End-user metadata"
    ],
    "answer": "End-user metadata",
    "explanation": "**End-user metadata** is the navigational map of the data warehouse and lets end users search using terms familiar to them from the business world. Operational metadata describes the source systems instead."
  },
  {
    "question": "A warehouse team records how often each source system is extracted, which extraction method is used, and the business rules applied in the staging area. Which type of metadata is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Extraction and transformation metadata",
      "End-user metadata",
      "Operational metadata",
      "Source and destination field metadata"
    ],
    "answer": "Extraction and transformation metadata",
    "explanation": "**Extraction and transformation metadata** holds extraction frequencies, methods and business rules, and describes the transformations in the data staging area. Operational metadata describes the operational data sources themselves."
  },
  {
    "question": "A report shows sales for each quarter. An analyst now needs the figures for each month within those quarters. Which option correctly names and describes the operation required?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Pivot, rotating the time axis so months become columns",
      "Slice, selecting a single value of the time dimension",
      "Drill-down, descending the time hierarchy from quarter to month",
      "Roll-up, ascending the time hierarchy from quarter to month"
    ],
    "answer": "Drill-down, descending the time hierarchy from quarter to month",
    "explanation": "**Drill-down** gives more detailed data by descending a concept hierarchy, as when the time dimension moves down from quarter to month. Roll-up moves up a hierarchy, towards less detail."
  },
  {
    "question": "A university cube counts students by degree, state and semester. The dean selects only degree = BE. What does the result of this operation look like?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A two-dimensional table of state against semester",
      "A cube aggregated to a higher level of the degree hierarchy",
      "The same cube with its rows and columns swapped",
      "A three-dimensional sub-cube with fewer degree values"
    ],
    "answer": "A two-dimensional table of state against semester",
    "explanation": "Fixing one value of one dimension is a **slice**, which reduces the size of the cube: choosing one dimension of a three-dimensional cube gives a **two-dimensional** result, more like a rectangle than a cube."
  },
  {
    "question": "An analyst applies the criteria location = 'Amritsar' or 'Patiala', time = 'Q1' or 'Q2', and item = 'Mobile' or 'Modem' to a sales cube. Which operation is this, and what does it produce?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dice; a smaller sub-cube that still has three dimensions",
      "Roll-up; a cube summarised at state and year level",
      "Slice; a two-dimensional table for the chosen values",
      "Drill-down; a cube showing the months within each quarter"
    ],
    "answer": "Dice; a smaller sub-cube that still has three dimensions",
    "explanation": "Selecting on **two or more dimensions** is a **dice**, which creates a new sub-cube **without reducing the number of dimensions**. A slice fixes one dimension and reduces the dimensions."
  },
  {
    "question": "Why does a ROLAP server not place a storage cap on the volume of data that can be kept?",
    "codeBlock": "",
    "language": "",
    "options": [
      "All its calculations are done when the cube is built",
      "It keeps only summarised data in small cubes",
      "It defines every array element in a multidimensional store",
      "Its data size limit is set by the underlying RDBMS"
    ],
    "answer": "Its data size limit is set by the underlying RDBMS",
    "explanation": "**ROLAP** stores base data and dimension tables as relational tables, so the **underlying RDBMS** decides the data size limit and ROLAP itself adds no storage cap. Building all calculations into the cube is MOLAP's approach."
  },
  {
    "question": "Why does storage utilisation in a MOLAP server tend to be low when the data set is sparse?",
    "codeBlock": "",
    "language": "",
    "options": [
      "MOLAP saves only records with non-zero facts in relational tables",
      "MOLAP keeps the detailed data in a relational database outside the cube",
      "MOLAP rebuilds its aggregate tables every time the data changes",
      "MOLAP defines every array element, so empty cells take up space"
    ],
    "answer": "MOLAP defines every array element, so empty cells take up space",
    "explanation": "**MOLAP** stores data in multidimensional arrays where **all array elements are defined**, so sparse data leaves many empty components. ROLAP, by contrast, saves only records with non-zero facts."
  },
  {
    "question": "A retailer wants to load several years of detailed transaction data into a single MOLAP cube. Which MOLAP limitation makes this difficult?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Its data size limit is set by the underlying RDBMS",
      "Updating its aggregate tables is challenging",
      "All calculations must be done when the cube is constructed",
      "SQL offers only limited functionality for analysis"
    ],
    "answer": "All calculations must be done when the cube is constructed",
    "explanation": "Large amounts of data cannot be kept in a **MOLAP** cube because **all calculations must be done when the cube is constructed**. Limited SQL functionality and hard-to-update aggregate tables are ROLAP limitations."
  },
  {
    "question": "What is the main limitation of a HOLAP server?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot store large amounts of detailed data in its relational part",
      "It gives slow access to data at the highly aggregated levels",
      "Its storage is wasted on the empty cells of sparse multidimensional arrays",
      "Its architecture is complex because it supports both MOLAP and ROLAP"
    ],
    "answer": "Its architecture is complex because it supports both MOLAP and ROLAP",
    "explanation": "**HOLAP** combines MOLAP and ROLAP, so its **architecture is exceedingly complex** and their capabilities may overlap. It can store a lot of detailed data and offers rapid access at all aggregation levels, so the other options are wrong."
  },
  {
    "question": "In the cargo shipper's dimensional model, why is a record described as \"No Deal Applicable\" placed in the Deal dimension?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To mark deals whose Valid-To date has already passed",
      "To group the low-cardinality shipment mode and class",
      "To link one customer to several contracts at once",
      "To avoid null keys for shipments that have no discount deal"
    ],
    "answer": "To avoid null keys for shipments that have no discount deal",
    "explanation": "Some shipments do not qualify for a discount, so a special **\"No Deal Applicable\"** record is used to **prevent null keys** in the fact table. Linking customers to contracts is the job of the bridge table."
  },
  {
    "question": "The cargo shipper's fact table has one row per invoice line item. What limitation of this grain makes extra attributes and a type 2 SCD necessary for the Deal dimension?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It cannot hold a separate discount amount for each line on an invoice",
      "It cannot link a single customer to more than one shipping contract",
      "It cannot show the deal in effect on a day when no products were sold",
      "It cannot hold both the pick-up date and the delivery date of a shipment"
    ],
    "answer": "It cannot show the deal in effect on a day when no products were sold",
    "explanation": "With the **invoice line item** as the grain, a row exists only when something is shipped, so the fact table cannot show which deal was in effect on a day with no sales. Adding deal attributes with **Valid-From and Valid-To** dates in a **type 2 SCD** solves this."
  },
  {
    "question": "What is a schema in a data warehouse?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A query that joins one fact table to several dimension tables",
      "A logical definition of a database that connects fact and dimension tables",
      "A table that holds the descriptive attributes of one entity",
      "A physical file that stores the measures of a single fact table"
    ],
    "answer": "A logical definition of a database that connects fact and dimension tables",
    "explanation": "A **schema** is the logical definition of a database that connects fact and dimension tables; star, snowflake and fact constellation are its types. A join of a fact table with dimension tables is a star query, not a schema."
  },
  {
    "question": "Which term describes the whole process of taking data from source systems and bringing it into the data warehouse?",
    "codeBlock": "",
    "language": "",
    "options": [
      "FASMI",
      "OLTP",
      "OLAP",
      "ETL"
    ],
    "answer": "ETL",
    "explanation": "**ETL** (Extraction, Transformation and Loading) is the process of taking data from source systems into the data warehouse. OLAP analyses the data afterwards, and OLTP runs the operational source systems."
  },
  {
    "question": "A designer splits the product dimension of a star schema into separate product, brand and category tables. What is this procedure called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Rolling up",
      "Snowflaking",
      "Clustering",
      "Denormalisation"
    ],
    "answer": "Snowflaking",
    "explanation": "Normalising the dimension tables of a star schema, which separates their data into additional tables, is called **snowflaking**. Denormalisation is the opposite: the star schema always has de-normalised dimensions."
  },
  {
    "question": "The finance department wants a small, localised warehouse holding only the data it needs for its own decisions. What is such a repository called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fact constellation",
      "Metadata repository",
      "Enterprise data warehouse",
      "Data mart"
    ],
    "answer": "Data mart",
    "explanation": "A **data mart** is a small, localised data warehouse created for a single function or department. An enterprise data warehouse unifies the data of all departments."
  },
  {
    "question": "Which data mart implementation step obtains data from the source, cleans it, converts it to the appropriate format and level of detail, and transfers it into the data mart?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Accessing",
      "Populating",
      "Designing",
      "Constructing"
    ],
    "answer": "Populating",
    "explanation": "**Populating** covers mapping sources, extracting, cleansing and transforming the data, loading it into the data mart and storing metadata. Constructing only builds the empty physical and logical structures."
  },
  {
    "question": "Once a data mart is loaded, analysts query it, build reports, and publish charts and graphs from it. Which implementation step does this activity belong to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Managing",
      "Accessing",
      "Populating",
      "Constructing"
    ],
    "answer": "Accessing",
    "explanation": "In the **Accessing** step the data is put to use through querying, analysis, reports, charts, graphs and publication. Managing deals with the data mart's lifespan, such as security and performance."
  },
  {
    "question": "A warehouse catalogue records what each table holds, where it is stored, how it relates to other tables and which source it came from. What is this kind of information called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Dimension data",
      "Metadata",
      "Fact data",
      "Reconciled data"
    ],
    "answer": "Metadata",
    "explanation": "**Metadata** is \"data about data\": it describes the types of information in the warehouse, where they are kept, how they relate to one another and where they originate."
  },
  {
    "question": "A supermarket chain keeps daily totals of units sold and revenue by product for each store in its data warehouse, instead of every checkout transaction. Which ETL function does this summarisation belong to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Data transformation",
      "Data cleansing",
      "Data extraction",
      "Data loading"
    ],
    "answer": "Data transformation",
    "explanation": "Changing data from the detailed level to a summary level is part of **data transformation**, which leaves integrated, cleaned, standardised and summarised data ready for loading."
  },
  {
    "question": "A retailer changes how its billing department records orders, and the source system that feeds the data warehouse is reorganised. According to the problems of data warehousing, what is the most likely consequence for the warehouse?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Nothing changes, because a data warehouse is independent of its source systems",
      "The warehouse is automatically converted into an independent data mart",
      "The warehouse stops needing ETL, because the new source is already clean",
      "Maintenance costs rise, because such changes affect the warehouse and need upkeep"
    ],
    "answer": "Maintenance costs rise, because such changes affect the warehouse and need upkeep",
    "explanation": "A data warehouse needs **high upkeep**: changes to business processes or to the organisation of source systems affect it, and these factors add to **extraordinarily high maintenance costs**."
  }
];
