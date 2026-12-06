import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Knowing, Keeping and Winning Customers at a Regional Supermarket Chain",
    "description": "Greenleaf Stores runs 14 supermarkets and a small online store in one region. Every store issues loyalty cards, and the chain now holds 18 months of card transactions for about 95,000 customers. The marketing manager faces three problems.\n\nFirst, sales have stalled. A first look at the card data shows three rough groups: about 30,000 customers who shop weekly and spend heavily; about 40,000 who used to shop often but spent small amounts each time and have not visited in the last two months; and about 25,000 occasional shoppers who place few orders.\n\nSecond, the chain's newest branch, in a small town, has no analyst. Its manager can export till transactions, each with a transaction ID, but has no data mining software and no technical training. He wants to know which items customers buy together, so that staff can suggest add-on items at the counter.\n\nThird, last year the chain spent heavily on untargeted newspaper and social media advertisements before the festival season and saw little rise in sales. This year it plans campaigns on two social platforms and wants to avoid the same waste. It also wants to attract new customers to its online store, and has started collecting the contact details of people who enter an in-store prize draw.\n\nThe manager asks how data mining can help Greenleaf know its customers, keep the ones it has and win new ones.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Greenleaf's group of 40,000 customers used to shop often, spent little each time, and has not visited for two months. Which use of RFM fits this group?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Sending them the same requests as already engaged customers",
          "Bringing back trailing clients who make frequent small purchases",
          "Classifying them as members of a commercial firm",
          "Stopping all marketing because their monetary value is low"
        ],
        "answer": "Bringing back trailing clients who make frequent small purchases",
        "explanation": "RFM can help **bring back trailing clients** who frequently make smaller purchases, which describes this lapsed, frequent, low-spending group."
      },
      {
        "question": "The manager also wants to split Greenleaf's customers into high-paid, medium-paid and low-paid order groups based on how much they spend per order. What does this grouping help the chain do?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Detect customers who misuse other people's loyalty cards",
          "Identify the source through which buyers learn about the store",
          "Measure how recently each customer made a transaction",
          "Introduce personalised packages or target more clients by price"
        ],
        "answer": "Introduce personalised packages or target more clients by price",
        "explanation": "Dividing customers by the **money spent per order** into high-, medium- and low-paid groups helps, according to pricing, to **introduce personalised packages** or increase the number of targeted clients."
      },
      {
        "question": "The new branch's manager has no data mining software or technical training. How can he still carry out market-based analysis on his till data?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Wait until the chain builds an enterprise data warehouse",
          "Cluster his customers' call detail data by area code",
          "Compute only the monetary value of each customer",
          "Arrange the transactions in Excel spreadsheets by their IDs"
        ],
        "answer": "Arrange the transactions in Excel spreadsheets by their IDs",
        "explanation": "Market-based analysis is possible **without technological know-how**: **Microsoft Excel** can be used, with spreadsheets arranged by the IDs assigned to transactions, to find commonly grouped items for cross-selling."
      },
      {
        "question": "Greenleaf must choose how to share its campaign budget between the two social platforms. Which data should it study?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Sales and related data on each platform over a specific period",
          "The number of loyalty cards issued at each store",
          "The error and status messages from its online store servers",
          "The contact details collected through the prize draw"
        ],
        "answer": "Sales and related data on each platform over a specific period",
        "explanation": "Choosing a campaign platform needs **routine study of the sales and related data** on a specific platform over a specific period; the traffic on social platforms shows how popular the promoted product is."
      }
    ],
    "briefs": [
      {
        "question": "Recommend how Greenleaf should use customer analysis and RFM values to know its customers, retain its best ones and win back those who have stopped visiting. Justify your recommendation.",
        "answer": "Greenleaf already collects loyalty card data on what customers buy, when and how much they spend. Data mining should first be used to **know the customers** and then to apply **RFM values** to each customer group.\n\n### 1. Know the customers\n- Identify the source through which each buyer learns about the chain or its online store, so advertising can be improved and an entirely different demographic drawn in.\n- Identify the days on which customers usually shop; this supports special promotions or boosts on festival days.\n- Use the time customers spend on each order and the money spent per order to divide them into high-paid, medium-paid and low-paid order groups. According to pricing, this helps introduce personalised packages or increase the number of targeted clients.\n- Learn customers' language and preferred payment methods, so the chain can offer the services they need. Positive interactions build trust and loyalty, which helps the chain survive competition from similarly sized businesses.\n\n### 2. Apply RFM values\nRFM stands for Recency, Frequency and Monetary value:\n\n| Component | Meaning | Greenleaf data |\n|---|---|---|\n| Recency | Most recent time the customer made a transaction | Date of last card visit |\n| Frequency | How often the customer purchases | Visits in 18 months |\n| Monetary value | Sum of the customer's purchases | Total spend |\n\n### 3. Actions for each group\n1. **Weekly heavy spenders (30,000)**: these customers are already engaged. RFM helps avoid sending them requests they do not need, while the chain retains them by providing outcomes they are pleased with.\n2. **Frequent small spenders who stopped visiting (40,000)**: their recency has dropped. RFM can help bring back such trailing clients who frequently make smaller purchases.\n3. **Occasional shoppers (25,000)**: these are low-ordering clients, and RFM helps apply new marketing strategies to them.\n\n### Justification\nRFM can increase revenue by retaining current and new clients, it brings back trailing clients, and it directs new strategies to low-ordering clients instead of sending one message to everyone. It also aids the discovery of original solutions. Knowing the customers first makes each offer personal and timed to the days they shop.\n\nCustomer analysis followed by RFM lets Greenleaf keep its best customers, recover lapsed ones and grow its low spenders.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain how Greenleaf can combine market-based analysis, a well-planned sales campaign and target marketing to raise sales in its stores and attract new customers to its online store.",
        "answer": "Greenleaf's second and third problems concern what customers buy together, how it advertises and how it finds new customers. Three applications of data mining in retail and target marketing address them.\n\n### 1. Market-based analysis at the new branch\nMarket-based analysis examines a customer's shopping behaviour, including purchasing patterns, commonly purchased things and combinations of items, to boost income and sales. It does not need technological know-how: the branch manager can use Microsoft Excel and arrange spreadsheets by the IDs assigned to transactions. The results let staff recommend goods that go well with the present purchase, which gives cross-selling and higher earnings. Monitoring the rate of purchases each month or year shows when the shop should make offers to draw the right clients. The loyalty cards already issued support this, since from the retailer's side they gather information about each transaction.\n\n### 2. A planned sales campaign\nLast year's spending is the risk the module warns of: campaigns launched without proper planning, with excessive spending on untargeted advertisements, can lead to a company's demise. The campaign should be based on the customer's preference, time and location. For the two social platforms, Greenleaf should routinely study the sales and related data on each platform for a specific period; platform traffic shows how popular the promoted product is. Using past statistics, it can alter the campaign to boost sales profit and discourage excess, and decide whether to keep spending from the volume of sales each campaign brings. A multi-channel campaign also improves sales analysis and increases revenue, profit and customer count.\n\n### 3. Target marketing for the online store\n| Step | Action at Greenleaf |\n|---|---|\n| Customer analysis | Analyse current card holders before designing fresh campaigns |\n| Segmentation | Cluster clients who share characteristics, select the best segments and plan for them |\n| Lead generation | Obtain prospective clients' contact information, as the prize draw does |\n| Conversion | Sales and marketing collaborate to turn leads into clients |\n\nSegmentation is needed because clients have different wants and preferences; the chosen group should be served better than the competition does. Finding high-profit, low-risk clients, keeping current ones and bringing in new ones are essential for success.\n\nTogether, basket analysis, data-driven campaigns and segmentation turn a trial-and-error marketing process into a planned one.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Planning a Data Mining Programme for an Online Electronics Marketplace",
    "description": "VoltCart is an online marketplace that sells phones, laptops and accessories from about 800 independent sellers. The site receives around 2 million visits and 70,000 orders a month. Visitor clickstreams, orders, payments and inventory records are spread across a new web platform and three older legacy systems used for billing, warehouse stock and seller accounts. About a fifth of the product records in the warehouse system were typed in by hand years ago, and many still carry default values such as a weight of zero.\n\nThe management team has listed four concerns:\n\n1. Most visitors leave without buying, and the team cannot tell keen shoppers from casual browsers.\n2. Slow-moving accessories fill the warehouses and tie up capital.\n3. Several sellers have taken payment for goods they never shipped, and online payment fraud is rising.\n4. Customers rarely add a second item to an order, although many laptop buyers later buy bags and mice from other sites.\n\nThe board is willing to fund a data mining project, but wants evidence that it will pay off and will not disrupt the legacy systems. The chief technology officer has asked you to plan which data mining applications VoltCart should use and what must be in place for the exercise to succeed.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "For concern 1, VoltCart wants to use visitors' surfing information to tell whether a person is shopping on purpose or just browsing. Which application of data mining in e-commerce is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Customer profiling",
          "Basket analysis",
          "Assess business credit",
          "Personalization of service"
        ],
        "answer": "Customer profiling",
        "explanation": "**Customer profiling** uses user surfing information to determine whether a person is shopping on purpose, just browsing, or buying something familiar or new, which helps businesses plan and improve their infrastructure."
      },
      {
        "question": "For concern 2, which application of data mining in e-commerce should VoltCart use, and on what data?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Manage customer data, using seller account passwords",
          "Optimize enterprise resources, using financial, inventory and transaction history",
          "Personalization of service, using visitors' explicit ratings only",
          "Determine abnormal events, using clickstreams of casual visitors"
        ],
        "answer": "Optimize enterprise resources, using financial, inventory and transaction history",
        "explanation": "**Optimizing enterprise resources** analyses historical financial, inventory and transaction data so the business can allocate resources better, for example by **reducing inventory** and increasing inventory turnover."
      },
      {
        "question": "For concern 3, VoltCart wants to establish a credibility level for each seller and prevent credit risk. What approach does the assess-business-credit application recommend?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Recommend sellers to buyers through collaborative filtering",
          "Mine transaction history with a data mining credit evaluation model",
          "Group sellers by the products they sell most often",
          "Ask each seller to declare its own credit level"
        ],
        "answer": "Mine transaction history with a data mining credit evaluation model",
        "explanation": "To **assess business credit**, transaction history data is mined with a **credit evaluation model** to identify transaction characteristics, establish a credibility level and prevent and resolve credit risk."
      },
      {
        "question": "VoltCart's IT head warns that the data mining work, which will follow ETL and data filtering, must not add overheads to integrating the older billing, warehouse-stock and seller-account platforms. Which factor for the success of a DM exercise does this concern address?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Ease of calculating the return on investment",
          "Availability of large amounts of data",
          "Availability of rich data descriptions",
          "Ease of interface with legacy systems"
        ],
        "answer": "Ease of interface with legacy systems",
        "explanation": "**Ease of interface with legacy systems** requires that a DM activity, usually preceded by ETL and data filtering, should not burden system integration with extra overheads."
      }
    ],
    "briefs": [
      {
        "question": "Recommend how VoltCart should use personalisation of service and basket analysis to deal with concern 4. Justify the recommender approach you choose.",
        "answer": "Concern 4 shows that VoltCart is losing cross-sales: laptop buyers later buy bags and mice elsewhere. Two applications of data mining in e-commerce address this: **personalisation of service** and **basket analysis**.\n\n### 1. Personalisation of service\nPersonalisation means providing content and services tailored to individuals based on knowledge of their needs and behaviour. Data mining research on personalisation has focused mostly on recommender systems and related topics such as collaborative filtering. These systems fall into three categories: collaborative filtering, social data mining and content-based systems. They are usually represented as a user profile that is built and learnt from the explicit or implicit feedback of users; with 2 million visits a month, VoltCart has plenty of implicit feedback in its clickstreams.\n\n| Category | How it works | Use at VoltCart |\n|---|---|---|\n| Collaborative filtering | Matches people with shared interests and uses their preferences to generate suggestions | Show a laptop buyer the accessories that similar buyers chose |\n| Social data mining | Evaluates the data a group of people produce in their regular activities | Learn from the activity of the whole visitor base |\n\n**Recommendation:** use collaborative filtering as the main approach. The pattern in concern 4, where buyers of one item go on to buy related items, is a shared-interest pattern across many users, which is exactly what collaborative filtering matches on.\n\n### 2. Basket analysis\nMarket Basket Analysis helps retailers get to know their customers better, since every shopper's basket has a tale to tell. VoltCart should use it to:\n1. **Identify product affinities**, including less obvious ones that advanced basket analytics can reveal, for more successful marketing campaigns.\n2. **Cross-sell and up-sell** by highlighting related items: just as printer buyers can be persuaded to buy premium paper or cartridges, laptop buyers can be shown bags and mice.\n3. **Build product combos** of items that sell well together, which also improves inventory control and helps with the slow-moving accessories of concern 2.\n4. **Create shopper profiles** by analysing baskets over time to learn customers' ages, income levels, purchasing patterns, likes and dislikes and purchase preferences.\n\n### Justification\nRecommender systems tailor what each visitor sees, while basket analysis finds which products belong together. Combined, they place the right accessory in front of a laptop buyer before checkout.\n\nPersonalisation and basket analysis together target the missing second item directly.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Evaluate VoltCart's readiness for the data mining exercise against the factors that contribute to the success of a DM exercise, and recommend what must be done before the project starts.",
        "answer": "Before funding, the board wants to know whether the DM exercise will pay off. Five factors contribute significantly to a DM exercise's success, and VoltCart can be checked against each.\n\n### 1. Rich data descriptions\nHidden patterns and links between attributes cannot be extracted unless the relations stored in the database are of a high degree. VoltCart holds clickstreams, orders, payments, inventory and seller data, but they sit in separate systems. **Action:** link visitor, order, seller and inventory records so relations between attributes can be mined.\n\n### 2. Large amounts of data\nRules need a large volume of data to stay statistically significant; without, say, at least 100,000 transactions, the usefulness of rules from a transactional database will decrease. With 70,000 orders a month, VoltCart passes this level within two months. **Status:** satisfied.\n\n### 3. Data quality\nEven a terabyte database with hundreds of attributes per relation can make DM algorithms fail if the data was generated manually and erroneously with improper default values. The hand-typed warehouse records with zero weights are exactly this risk. **Action:** correct or filter these records before mining.\n\n### 4. Ease of calculating return on investment\nEven if the first three factors are favourable, investment is not feasible unless a solid business case can be built easily; the application domain must be quantified to show the utility of the exercise. **Action:** quantify targets such as reduced inventory from optimising enterprise resources and credit risk prevented through credit assessment.\n\n### 5. Ease of interface with legacy systems\nLarge businesses use legacy systems that produce enormous amounts of data. A DM activity is typically preceded by ETL and data filtering, and it should not add overheads to system integration. **Action:** plan extraction from the billing, stock and seller systems so they keep running normally.\n\n| Factor | VoltCart status |\n|---|---|\n| Rich data descriptions | Needs linking |\n| Large amounts of data | Met |\n| Data quality | Needs cleaning |\n| Ease of ROI | Needs a business case |\n| Legacy interface | Needs ETL plan |\n\n**Recommendation:** clean the manual records, write a measurable business case and plan ETL from the three legacy systems before the project starts.\n\nMeeting all five factors gives the board the evidence it asked for.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
