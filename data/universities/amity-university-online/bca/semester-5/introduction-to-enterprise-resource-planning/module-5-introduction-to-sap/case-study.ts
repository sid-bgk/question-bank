import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Seven Separate Systems at the Corvale Vaccine Plant Before an SAP Decision",
    "description": "Halvern Biologics produces vaccines and pharmaceuticals and ships them to markets worldwide. Growth and a series of acquisitions have left its Corvale plant with seven separate information systems: two demand forecasting programs (one built on a replenishment model, one custom made to order), a reporting program, a cross-reference application, an MRP program, an invoice management system for finished goods and a billing system for raw materials. Thirty markets use the make-to-order software, and the other ninety rely on the replenishment model. Each market may run its own sales forecasting program that feeds the demand forecasting software.\n\nBecause of the acquisitions, every product carries three SKU identifiers: each market keeps its own numbering and the plant keeps another. A cross-reference data warehouse number links the two sides. Sales projections based on market orders enter demand forecasting once a month, and the MRP system at the plant runs every night. A market can still make an ad hoc prediction at any point in the month, and the plant is not required to approve it. The reporting program, tied to demand forecasting, shows market inventories, sales and forecast accuracy, but it is updated only once a month. When replenishment is discussed by e-mail, staff keep Excel files with cross references outside the system. There is also no software integration between the plant and its vendors' systems.\n\nPlant managers list their major challenges as data quality, data management, communication between plant and market, system connection issues and the lag of real-time data. They are now weighing a single ERP system that would cover finances, production, materials management, distribution, warehousing and human resources.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Each product at Corvale carries three SKU identifiers because markets and the plant keep their own numbering. Which benefit of a single SAP system directly addresses the resulting confusion?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Standardised SKU numbers",
          "Cross-reference data warehouse numbers",
          "Ad hoc market predictions",
          "Monthly reporting software"
        ],
        "answer": "Standardised SKU numbers",
        "explanation": "SAP provided real-time data, better visibility, software alignment and **standardised SKU numbers**, whereas the cross-reference warehouse numbers were the workaround of the old landscape."
      },
      {
        "question": "Corvale's reporting program is updated only once a month. Which of the plant's listed major challenges does this illustrate?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Data quality",
          "Lag of real-time data",
          "System connection issues",
          "Communication issues between plant and market"
        ],
        "answer": "Lag of real-time data",
        "explanation": "Because the reporting software is updated once a month, it does not use **live data** when processing, which is the lag of real-time data."
      },
      {
        "question": "Markets at Corvale may make an ad hoc prediction at any point in the month without plant approval. What was the result for the plant?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Its SKU numbers became standardised",
          "Its projected tracking became highly erratic",
          "Its MRP system stopped running every night",
          "Its reporting software began to use live data"
        ],
        "answer": "Its projected tracking became highly erratic",
        "explanation": "Ad hoc predictions that the plant did not have to approve made the plant's **projected tracking highly erratic**."
      },
      {
        "question": "A Corvale product line sits out of stock for several months. Which combination described for the old landscape can cause this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A master data error or a failed forecast update, plus long lead times",
          "A reporting program that is refreshed every night",
          "A cross-reference file kept inside the system and updated nightly",
          "An ad hoc market prediction approved by the plant and passed straight to MRP"
        ],
        "answer": "A master data error or a failed forecast update, plus long lead times",
        "explanation": "A master data error in demand forecasting that disrupts the **MRP connection**, or a sales forecasting system that does not update correctly, can leave a product line out of stock for months because of lengthy lead times."
      }
    ],
    "briefs": [
      {
        "question": "Describe how forecast data moved through Corvale's seven-system landscape and explain why this arrangement made planning unreliable.",
        "answer": "Corvale's plant used seven information systems: two demand forecasting programs (a replenishment model and a custom made-to-order version), a reporting program, a cross-reference application, an MRP program, an invoice management system for finished goods and a billing system for raw materials. Forecasts passed through several of them before they reached production planning, and each step introduced a weakness.\n\n### How the data flowed\n- Thirty markets used the make-to-order software, and the other ninety relied on a replenishment model for their predictions.\n- Each market might have its own sales forecasting program, which fed the demand forecasting software.\n- Sales projections derived from market orders were entered into demand forecasting once a month.\n- Demand forecasting passed the forecasts on to the plant MRP, which ran every night at plant level.\n- Reporting software, tied directly to demand forecasting, produced information on market inventories, sales and forecast accuracy.\n\n### Where the arrangement broke down\n1. **Three SKU identifiers per product.** Because of acquisitions, each market kept its own SKU numbering and the plant kept its own. A cross-reference data warehouse number had to be implemented so that the two systems could be linked. Through that data warehouse, the sales forecasting systems could pass forecasts to demand forecasting and on to the plant MRP.\n2. **Ad hoc predictions.** Any market could make an ad hoc prediction at any point in the month, and the plant did not need to approve it. The plant's projected tracking became highly erratic.\n3. **Stale reporting.** The reporting software was updated just once a month, so it did not use live data.\n4. **Confusion over references.** Because products had many SKU references across the network, plant and market staff became confused. Excel files with cross references were kept outside the system when replenishment was discussed by e-mail.\n5. **Hidden faults.** \"Noise\" in the systems meant that breakdowns were often not identified quickly, and many interconnected processes made a specific daily issue hard to find. A master data error in demand forecasting that disrupted the MRP connection, or a sales forecasting system that failed to update, could leave a product line out of stock for several months because of long lead times.\n\nThe plant also had no software integration with its vendors' systems.\n\nIn summary, monthly inputs, unapproved ad hoc forecasts, several SKU numbers and manual cross references left planning data inconsistent and slow to correct.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Make the case for replacing Corvale's separate systems with a single SAP system. State the challenges it would address and the benefits the plant could expect.",
        "answer": "Corvale's plant identified five major challenges with its seven separate systems, and the case concluded that there was a very compelling argument for a single ERP system. A SAP system was chosen, covering not just finances but also production, the administration of materials, distribution, warehousing and human resources.\n\n### The challenges to address\n1. **Data quality.** Administration and quality of the data took a significant amount of time and effort.\n2. **Data management.** The plant constantly produced new SKUs because of updated label claims, modifications to trade dress and market harmonisation. This generated extra data management and increased pressure to preserve data quality.\n3. **Communication between plant and market.** Different SKU references across the network caused misunderstanding, and cross-reference Excel files were kept outside the system.\n4. **System connection issues.** Forecasting, MRP and reporting were linked through cross references. An error in the master data of the demand forecasting system that disrupts the MRP connection, or a sales forecasting system that fails to update, could leave a product line out of stock for several months. The plant also worked with suppliers, yet there was no software integration between the plant and its vendors’ systems.\n5. **Lag of real-time data.** The reporting software was updated just once a month and so did not use live data.\n\n### Benefits SAP provided\n- Real-time data\n- Better visibility\n- Software alignment\n- Standardised SKU numbers\n\nFrom a macro perspective, these enabled more efficient communication, the globalisation of standard operating procedures and the localisation of data quality control.\n\n### A limit of the decision\nProject managers at the plant level were not involved in the decision-making process about the ERP choice, as is the case with many major firms. The case later shows that decisions taken outside the plant created difficulties during implementation.\n\nIn summary, a single SAP system replaced fragmented forecasting data with real-time, standardised data across the network.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Preparing the Tavrin Plant for SAP Go-Live",
    "description": "Tavrin Pharma is moving one of its plants to SAP. About 200 people at the plant make transactions or actively use the information systems. Each department nominated \"super users\", about three per division. They are experienced staff and subject matter experts who give up their other duties for the six months before go-live. Their tasks include writing job aides for their department's functions before go-live and answering questions as subject matter experts. Their vacated roles are covered by existing colleagues from the same department, with no new hires.\n\nInitial training for the project lead and super users is delivered by teleconference. Participants report that it gives only a high-level summary, that questions drift into side topics and that background noise and disconnections make concentration difficult. A consultant is at the site every week, but the consultants rotate by module and have their own deadlines. The sandbox gives super users access to SAP, but they cannot simulate billing, process orders, resource allocation or material transfers.\n\nDuring data loading, SAP could not load any of the plant's recipes, so three super users entered them manually. The legacy ERP had treated the factory and warehouse as a single location. In SAP they were configured as separate sites, and master data links were not set up before go-live. The factory was split into five major locations with BIN sites inside them, and the plant discovered after go-live that a cycle count locks down a whole major location. The factory operates around the clock.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Tavrin nominates experienced subject matter experts in each division to dedicate themselves to the SAP project for the last six months. What duties do these super users carry out before go-live?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Replacing the consultants during the weekly site rotations",
          "Approving the plant's ad hoc forecasts",
          "Configuring the warehouse as a separate site on their own authority",
          "Writing job aides and acting as subject matter experts"
        ],
        "answer": "Writing job aides and acting as subject matter experts",
        "explanation": "Super users were tasked with **writing job aides** for their department's functions before go-live and serving as subject matter experts for questions leading up to implementation."
      },
      {
        "question": "Tavrin's teleconference training gave only a high-level summary, and participants struggled to concentrate. What did the organisation conclude would give better results?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Larger teleconferences with more participants",
          "More face-to-face training in intimate settings",
          "Training delivered only after go-live",
          "One consultant visiting once during the project"
        ],
        "answer": "More face-to-face training in intimate settings",
        "explanation": "Despite the time, location and resource benefits of teleconferences, the organisation found that **face-to-face training in more intimate settings** leads to better results."
      },
      {
        "question": "SAP could not load Tavrin's recipes, and three super users entered them by hand. What was the effect on the super users during that period?",
        "codeBlock": "",
        "language": "",
        "options": [
          "They were released from all other duties",
          "They were able to correct all compatibility problems in one week",
          "They could not help other employees or their replacements",
          "They gained extra time to cross-train between departments"
        ],
        "answer": "They could not help other employees or their replacements",
        "explanation": "Entering every recipe manually took around **70 percent of their efforts for two months**, so super users could not help other employees or assist their replacements in their regular tasks."
      },
      {
        "question": "The legacy ERP treated Tavrin's factory and warehouse as one location, but SAP was configured with two sites and the master data links were not set up before go-live. What did this prevent?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Planners from using the sandbox for practice transactions",
          "Cycle counts from locking the whole major location",
          "Super users from entering the recipes into the system by hand",
          "Requirements and stock transfer orders from reaching the factory"
        ],
        "answer": "Requirements and stock transfer orders from reaching the factory",
        "explanation": "Without the master data links, the correct requirements and **stock transfer orders** could not move through the system from the warehouse to the factory."
      },
      {
        "question": "Tavrin's factory is split into five major locations containing BIN sites, and a cycle count locks down the whole major location. Why could the plant not use cycle counting?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The sandbox did not hold any data for cycle counting",
          "A site cannot be locked down in a factory that never stops",
          "Cycle counts cannot be combined with a physical inventory count",
          "The recipes did not include non-costed hold times"
        ],
        "answer": "A site cannot be locked down in a factory that never stops",
        "explanation": "A cycle count would lock down the whole location, and **it is not possible to lock down an entire site** at a factory that runs around the clock with hundreds of BINs."
      }
    ],
    "briefs": [
      {
        "question": "Discuss the people and training side of the SAP implementation at the Tavrin plant: the role of super users, the training approach and the problems that arose before go-live.",
        "answer": "The plant case treats the human element of a major ERP implementation as central. About 200 people at the plant made transactions or actively used the information systems, and the organisation relied heavily on local staff to prepare for go-live.\n\n### The role of super users\nEach department selected \"Super Users\" who devoted themselves to the implementation for the final six months. The case found three in each division. They had been with the organisation for a long time, were subject matter experts in their fields and were often the colleagues with the most advanced technical knowledge. Before go-live they wrote job aides for their department's functions and acted as the experts for any questions. Even one year after deployment, designated super users still received calls weekly or even daily about functionality.\n\n### The training approach\n- Training of the project lead and super users began right at the start and consisted almost entirely of teleconferences and web sessions.\n- It gave a high-level summary of SAP but lacked detail. Large teleconferences let questions drift into side topics, and background noise, disconnections and lag made concentration difficult.\n- A consultant was always present at the location, usually in a weekly rotation by module. Consultants had their own tasks, but this time gave real-time question and answer sessions and deeper knowledge.\n- The case concluded that face-to-face training in more intimate settings gives better results.\n- The sandbox gave only access to SAP, so users could not simulate billing, process orders, resource allocation or material transfer. Most staff received \"How to\" lectures without practising a transaction.\n\n### Problems before go-live\n1. Members of the implementation team were pulled back to their other work, and the project lead often returned to his earlier function.\n2. Replacing the department lead, project lead and super users was a challenge for senior management.\n3. Staff covering absences worked longer hours, and replacements received too little training; the stress of holding two jobs led to negative opinions of SAP.\n4. Super users each handled a single module, so they did not understand how their actions affected other departments. Planned cross-training was never carried out.\n5. A department head and a super user left in the third phase, taking knowledge and 40-60 weekly hours of project work with them.\n\nIn summary, the case shows that a lean human-resources approach puts an ERP deployment at risk.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Describe the data loading and system configuration problems met during the SAP implementation at the Tavrin plant, and state what each problem caused.",
        "answer": "The case describes three data loads before go-live and several configuration problems that appeared afterwards.\n\n### The three data loads\n1. **Data Load One.** A super user for each module examined the legacy data field by field, with consultants' help, to decide which fields could become SAP fields. The first upload brought a great deal of compatibility issues.\n2. **Data Load Two.** SAP was unable to load any of the recipes. Three super users devoted around 70 percent of their efforts for two months to entering every recipe manually, and fields unsuitable for upload also needed manual entry. During this period the super users could not use their training to help others or help their replacements, and the workload and the chance of errors grew. Cross-training between departments, planned for after this phase, was never completed. Fewer mistakes remained afterwards, but significant compatibility problems did.\n3. **Data Load Three.** Worry about deadlines grew. Super users often worked late into the night correcting data errors manually. Unforeseen mistakes took more time than planned, leading to fewer thorough data checks. Consultants in different regions had given super users different guidance on the data to submit.\n\n### Configuration problems after go-live\n- **Factory and warehouse.** The legacy ERP grouped them as one location, but SAP configured them as separate sites. The master data links were not set up before go-live, so correct requirements and stock transfer orders could not flow from the warehouse to the factory. For the first two months staff made links by hand, prepared paper STOs and invoices for manual upload, and a further comprehensive physical inventory was carried out.\n- **Cycle counting.** The plant was split into five major locations containing BIN sites. A cycle count locks down the whole location, which is not possible at a factory operating around the clock with hundreds of BINs. A project with around thirty workers and about two months was needed to map and build new sites.\n- **Recipe and in-house production time.** SAP's backwards planning used the in-house production time to back up the start date and the recipe run time to calculate the finish date forward. If the recipe does not match that master data field, the start and end dates of every planned order are wrong. Altering all recipes needed about one month and twelve workers.\n\nIn summary, each problem was found late, and each created manual work and delay.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
