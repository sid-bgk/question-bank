import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Dimensional Model for Ticket Revenue at Sahyadri State Bus Corporation",
    "description": "Sahyadri State Bus Corporation (a fictional transport undertaking) runs about 2,400 buses between 350 towns. Its booking system issues around 90,000 tickets a day. Each ticket has a ticket number, booking date, travel date, boarding town, destination town, the booking passenger, a bus type (ordinary, semi-luxury, sleeper) and a service class code (1 = express, 2 = fast, 3 = stopping). Bus type and service class have only a few values each and usually go together: sleeper buses almost always run as express. A ticket can carry several seat lines, one for each traveller, and each line has its own fare, seat number and concession amount. A ticket never has two lines for the same seat.\n\nThe corporation offers a small number of concession schemes, such as student and senior citizen discounts, which apply per seat line. Many seat lines receive no concession at all. Schemes change every few months, and management wants to know which scheme was in force on any date, even on days when no ticket under it was sold. Corporate clients hold travel accounts: one passenger can travel under several corporate accounts, and each account covers many passengers.\n\nTowns roll up to district, division and state; dates roll up to month, quarter and year. Management wants revenue and seat counts by division, bus type, month, concession scheme and corporate account. The data warehouse team has decided to build a star schema using the Kimball four-step method, after holding sessions with depot managers and the finance department to understand their key performance indicators.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which grain should the Sahyadri fact table use so that concessions and fares can be analysed at the most detailed level?",
        "codeBlock": "",
        "language": "",
        "options": [
          "One row for each ticket issued",
          "One row for each seat line on a ticket",
          "One row for each bus trip per day",
          "One row for each town per month"
        ],
        "answer": "One row for each seat line on a ticket",
        "explanation": "Fares and concessions are recorded per seat line, just as the cargo shipper's grain is **one row per invoice line item**. A smaller atomic grain gives more information about each fact and more freedom in analysis."
      },
      {
        "question": "Both the boarding town and the destination town of a ticket refer to the same Town dimension, and the booking date and travel date refer to the same Date dimension. How should these be modelled?",
        "codeBlock": "",
        "language": "",
        "options": [
          "As a Type 4 mini-dimension",
          "As role-playing dimensions",
          "As a bridge table",
          "As a causal dimension"
        ],
        "answer": "As role-playing dimensions",
        "explanation": "One dimension used in several roles is a **role-playing dimension**; in the cargo shipper model City, Date and Customer are presented as views for each role, such as ship-from and ship-to city."
      },
      {
        "question": "Bus type and service class have few values each and are closely related. Which technique suits them?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A bridge table",
          "A Type 4 mini-dimension",
          "A role-playing dimension",
          "A type 2 slowly changing dimension"
        ],
        "answer": "A Type 4 mini-dimension",
        "explanation": "Attributes with **low cardinality** that are connected, like the cargo shipper's shipment mode and shipment class, are handled with a **Type 4 mini-dimension**."
      },
      {
        "question": "One passenger can travel under several corporate accounts, and each account covers many passengers. How should this relationship be represented?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A bridge table keyed on account ID and passenger ID",
          "A mini-dimension holding account and passenger codes",
          "A foreign key to the account in the passenger dimension",
          "A separate fact table for each corporate account"
        ],
        "answer": "A bridge table keyed on account ID and passenger ID",
        "explanation": "A many-to-many link is represented by a **bridge table** with dual keys, whose primary key is a **composite key**, as with the cargo shipper's contract ID and customer ID. A single foreign key in the passenger dimension can hold only one account."
      }
    ],
    "briefs": [
      {
        "question": "Apply the four steps of the Kimball method to design Sahyadri's ticket revenue model. State the business process, the grain, the dimensions and the facts, and justify your choice of grain.",
        "answer": "Before modelling, the team must understand the business needs and the realities of the source data. Sessions with depot managers and finance staff reveal the key performance indicators and analytical needs, and the model should be built together with subject matter experts and data governance officials rather than by the designers alone. The Kimball method then gives four steps.\n\n### Step 1: Select the business process\nThe process to model is **ticket sales (ticket revenue)**, just as shipment invoicing is the business process for a cargo shipper. Every measure management asks for (revenue, seats, concessions) comes from tickets.\n\n### Step 2: Declare the grain\nThe grain is **one row for each seat line on a ticket**. The ticket header holds shared details, but fare, seat and concession vary by line, and a ticket never has two lines for the same seat, so each line is a unique fact. The smaller the atomic grain, the more information we hold about each fact measurement and the more freedom we have to analyse it. A ticket-level grain would lose the per-seat concessions; a daily or monthly grain would lose even more.\n\n### Step 3: Identify the dimensions\n| Dimension | Notes |\n|---|---|\n| Date | Role-playing: booking date and travel date, presented as views |\n| Town | Role-playing: boarding town and destination town; rolls up to district, division and state |\n| Passenger | The traveller on the seat line |\n| Bus service | Type 4 mini-dimension combining bus type and service class, which have low cardinality and are connected |\n| Concession scheme | Causal dimension describing discounts |\n| Corporate account | Linked to passengers through a bridge table with a composite key of account ID and passenger ID |\n\nEach dimension joins the fact table through a primary key to foreign key join; dimensions are not joined to one another, so queries are star queries.\n\n### Step 4: Identify the facts\nThe facts at this grain are **fare, concession amount and seat count**. Revenue by division, bus type, month, scheme or account is obtained by summing these facts along the dimension hierarchies.\n\nFollowing the four steps in order, starting from real business requirements, produces a model that meets Sahyadri's analysis needs and keeps business support.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Recommend how Sahyadri's Concession dimension should be designed so that seat lines without a concession and schemes that change over time are both handled correctly. Explain how a star query would use it to report revenue by scheme.",
        "answer": "Sahyadri's concession schemes play the same part as discount deals in the cargo shipper case. The Concession dimension is a **causal dimension**: it describes why a seat line was sold at a reduced fare. Three design decisions are needed.\n\n### 1. A default record for no concession\nMany seat lines receive no concession. Leaving the concession key empty would create null keys in the fact table, which the cargo shipper case avoids. The dimension should therefore contain a special record with a descriptive string such as **\"No Concession Applicable\"**, and every seat line without a scheme points to it. Every fact row then has a valid key, and reports can show revenue earned without concessions as its own group.\n\n### 2. Concession amounts at the grain\nAs discounts are distributed per invoice line item in the cargo shipper model, the concession amount here is stored per seat line, matching the fact grain.\n\n### 3. Type 2 slowly changing dimension\nBecause the grain is the seat line, the fact table has a row only when a seat is sold. It cannot show which scheme was in force on a day when no ticket under it was sold. The schemes also change every few months, so the dimension is a **slowly changing dimension**. Using a **type 2 SCD** technique, each version of a scheme gets its own row with **Valid-From and Valid-To dates**. Adding attributes for the routes (boarding and destination towns) and bus services where a scheme applies makes it easy to find the scheme in force for any date, as the cargo shipper adds product and source-destination city attributes to its deals.\n\n### Using it in a star query\nA star query joins the fact table to several dimension tables. To report revenue by scheme, the query joins the fact table to the Concession dimension, and to Date and Town if needed, each through a primary key to foreign key join; the dimension tables are not joined to each other. It groups by scheme name and sums the fare. The cost-based optimizer recognises such star queries and produces efficient execution plans for them.\n\nThis design keeps every fact row linked to a scheme and preserves the history of changing schemes.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Data Mart Strategy and OLAP Server for Meghna Home Appliances",
    "description": "Meghna Home Appliances (a fictional retailer) sells refrigerators, washing machines and kitchen appliances through 120 stores in four states. It has three departments that want analysis: sales, inventory and finance. It has no data warehouse yet, and its IT budget is limited. The board has asked the IT team to give the sales department a working analysis system within four months; inventory and finance will follow over the next two years.\n\nThe IT team plans to build a separate data mart for each department, starting with sales, and later combine the three data marts into an enterprise data warehouse. The sales data mart will hold about 60 million line-level sales records covering five years, growing by around a million records a month. Its cube has three dimensions: store location (store, city, state), time (month, quarter, year) and product (model, category).\n\nRegional managers mostly view quarterly sales by state and product category and want these summaries to appear quickly. A few times a month they need detailed figures for a single store and month. Store managers are not familiar with table or column names and want to search for data using business terms. The finance head has already asked whether finance could simply use the sales data mart once it is ready, instead of waiting for its own.\n\nThe IT team must decide how the data marts will be built and integrated, which OLAP server to use for the sales data mart, and how managers will view the data.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Meghna will build the sales, inventory and finance data marts separately and later combine them into a data warehouse. What type of data marts are these, and what does the plan require?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Independent data marts, which require integration of the data marts",
          "Dependent data marts, which require no integration of the data marts",
          "Dependent data marts, which require a normalised 3NF warehouse first",
          "Hybrid data marts, which require an existing enterprise data warehouse"
        ],
        "answer": "Independent data marts, which require integration of the data marts",
        "explanation": "When several data marts are built first and a data warehouse is then designed from them, they are **independent data marts** (a bottom-up strategy), and because each is built independently they **must be integrated**."
      },
      {
        "question": "The sales data mart must hold a large and growing volume of detailed records, while summaries by state and quarter must appear quickly. Which OLAP server fits these needs best?",
        "codeBlock": "",
        "language": "",
        "options": [
          "MOLAP",
          "HOLAP",
          "OLTP",
          "ROLAP"
        ],
        "answer": "HOLAP",
        "explanation": "**HOLAP** keeps detailed data in a relational database, gaining ROLAP's scalability, and uses cube technology for summarised information. MOLAP cannot keep large amounts of data in the cube, and ROLAP alone finds aggregate tables hard to update."
      },
      {
        "question": "A regional manager has a report with states as rows and quarters as columns, and wants quarters as rows and states as columns without changing any values. Which OLAP operation does this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Slice",
          "Roll-up",
          "Dice",
          "Pivot"
        ],
        "answer": "Pivot",
        "explanation": "**Pivot**, also called rotation, rotates the data axes to give a different presentation, which can mean switching the rows and columns. Slice and dice select subsets, and roll-up aggregates."
      },
      {
        "question": "The finance head proposes using the sales data mart for finance once it is ready. Which limitation of data marts makes this difficult?",
        "codeBlock": "",
        "language": "",
        "options": [
          "They cannot hold the lowest grain of data for a department",
          "Their coverage is hard to expand to other departments once in use",
          "They must be loaded from an existing enterprise data warehouse",
          "They cost more to implement than an enterprise data warehouse"
        ],
        "answer": "Their coverage is hard to expand to other departments once in use",
        "explanation": "Because of intrinsic design limits, a data mart in use is **difficult to expand to other departments**. Data marts are cheaper than a warehouse and can hold the lowest grain, so the other options are wrong."
      }
    ],
    "briefs": [
      {
        "question": "Recommend an OLAP server (ROLAP, MOLAP or HOLAP) for Meghna's sales data mart. Justify your choice by comparing the storage, benefits and limitations of the three servers against Meghna's needs.",
        "answer": "Meghna's sales data mart must hold about 60 million detailed records that grow by a million a month, while regional managers expect quarterly summaries by state and category to appear quickly and occasionally need store-month detail. The three OLAP server types store and process data differently.\n\n### ROLAP\nROLAP keeps both base data and dimension tables as relational tables and uses an RDBMS to store and manipulate warehouse data. Its data size limit is set by the underlying RDBMS, so it places no storage cap on the volume kept, which suits Meghna's growing detail. However, SQL has limited functionality and updating aggregate tables is challenging, which works against fast summaries.\n\n### MOLAP\nMOLAP stores data in multidimensional arrays. All calculations are done when the cube is produced, so it is suitable for slicing and dicing, handles sophisticated calculations and outperforms ROLAP when data is dense. But all array elements are defined, so sparse data wastes storage, changing dimensions without re-aggregating is hard, and large amounts of data cannot be kept in the cube itself. Five years of line-level records would be a poor fit.\n\n### HOLAP\nHOLAP combines ROLAP and MOLAP. Detailed data is kept in a relational database, so its cubes are smaller than MOLAP cubes and it gains ROLAP's scalability, while cube technology serves summarised information quickly. It offers rapid access at all aggregation levels.\n\n| Need | ROLAP | MOLAP | HOLAP |\n|---|---|---|---|\n| Large, growing detail | Yes | No | Yes |\n| Fast summaries | Weaker | Yes | Yes |\n| Store-month detail | Yes | Limited | Yes |\n\n### Recommendation\n**HOLAP** fits Meghna best. The 60 million detailed rows stay in relational tables, where storage is limited only by the RDBMS, and the quarterly state and category summaries sit in compact cubes for quick viewing. The occasional store-month query reaches the relational detail.\n\nThe trade-off is complexity: HOLAP architecture is exceedingly complex because it supports both MOLAP and ROLAP servers, and their capabilities may overlap. Meghna's IT team should plan for this when setting up and maintaining the server.\n\nHOLAP therefore balances Meghna's large detailed data with its need for fast summaries.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Describe how Meghna's IT team should implement the sales data mart using the five implementation steps, and explain how the Accessing step can meet the store managers' need to search in business terms.",
        "answer": "A data mart is implemented through five key processes: designing the schema, building the physical storage, populating it with data from source systems, accessing it to make decisions, and managing it over time. Meghna's sales data mart should follow these in order.\n\n### 1. Designing\nThe process starts with the request for the data mart. The team compiles the technical and business needs of the sales department, recognises the data sources (the store billing systems), chooses the right subset of data, and creates the data mart's logical and physical design, here a cube of store location, time and product.\n\n### 2. Constructing\nThe team builds the physical database and logical structures such as table spaces, creates the schema objects from the design such as tables and indexes, and decides how best to set up the access structures so that data can be reached quickly.\n\n### 3. Populating\nData is obtained from the source, cleaned, transformed into the appropriate format and level of detail, and transferred into the data mart. The tasks are mapping source to target data, extracting, cleansing and transforming, loading, and creating and storing metadata. With a million new records a month, this step repeats regularly.\n\n### 4. Accessing\nThe data is put to use through querying, analysis, reports, charts, graphs and publication. Two tasks matter here:\n- **Create a meta layer** (intermediate layer) for the front-end tool. It converts database operations and object names into business terms, so store managers can work with the data mart in business language without knowing table or column names.\n- **Maintain summarised tables** and other structures so that front-end queries, such as regional managers' quarterly summaries, run quickly and effectively.\n\n### 5. Managing\nThis covers the data mart's lifespan: providing safe access to the data, controlling the expansion of the data, optimising performance, and ensuring data remains accessible after system faults. Steady growth makes controlling expansion especially important.\n\n| Step | Meghna's main concern |\n|---|---|\n| Designing | Sales needs and data subset |\n| Constructing | Tables, indexes, access structures |\n| Populating | Monthly loads and metadata |\n| Accessing | Meta layer for business terms |\n| Managing | Growth and performance |\n\nThe meta layer in the Accessing step is what lets store managers search in business terms, while the other steps make sure the data behind it is correct and fast to reach.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
