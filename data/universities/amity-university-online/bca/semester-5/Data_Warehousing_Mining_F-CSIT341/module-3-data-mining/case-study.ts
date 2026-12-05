import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Mining Sensor Data to Check the Heating Controls of a College Library",
    "description": "Greenfield College has opened a new library building fitted with a weather station, HVAC sensors and electricity meters. The weather station records outside temperature, relative humidity, solar radiation and wind speed every five minutes, while the HVAC sensors and electricity meters record temperatures, flows, valve status and kilowatt-hours every thirty minutes. After fourteen months the facilities team has about 350 attributes, almost all of them numeric, stored in separate text files.\n\nThe data has problems. The sensors stopped recording during a long holiday weekend and on a few other occasions, so about 8% of the values are missing in long continuous gaps. Some readings are clearly out of range, for example sudden spikes in hot-water temperature.\n\nThe facilities engineers do not want forecasts. They want to check whether the heating controller follows its designed control rules and to understand how weather conditions affect energy use. They also want results in a form they can read and keep working with after the project ends, because the college has no full-time data analyst.\n\nThe college appoints Meera, a data analyst, for three months. She decides to follow the CRISP-DM model and to use rough sets analysis, a classification-based rule induction technique that produces conjunctive if-then rules. She must now plan the data preparation, choose how to evaluate the rules, and decide how to hand the work over to the engineers.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Meera must combine the five-minute weather readings with the thirty-minute HVAC readings. The weather values change smoothly over time. Which approach should she take?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Delete all weather readings that do not fall exactly on a thirty-minute time stamp",
          "Keep the weather data and the HVAC data in separate models because their intervals cannot be joined",
          "Predict extra HVAC readings for every five-minute interval so that both sources have the same granularity",
          "Average the weather readings over thirty-minute intervals and confirm with statistical tests that they did not change materially"
        ],
        "answer": "Average the weather readings over thirty-minute intervals and confirm with statistical tests that they did not change materially",
        "explanation": "In **data integration**, continuous environmental data can be **averaged over thirty-minute intervals** without materially deviating from the original; statistical tests confirm this, and time stamps then join the sources."
      },
      {
        "question": "Almost all of the library's attributes are numeric, but Meera will use rough sets analysis. What must she do during data construction?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Remove the numeric attributes and keep only nominal ones such as valve status",
          "Convert every numeric reading into the number of elapsed days",
          "Discretize the numeric attributes into ranges that make sense to the engineers",
          "Leave the numeric values unchanged because rough sets prefers numbers"
        ],
        "answer": "Discretize the numeric attributes into ranges that make sense to the engineers",
        "explanation": "Rough sets works better with **nominal** than numerical attributes, so numeric data must be **discretized** into ranges. With no theory for the ideal ranges, domain knowledge is used to choose ranges that make sense to the users."
      },
      {
        "question": "The hot-water temperature data contain sudden out-of-range spikes. Given the engineers' goals, what should Meera do with these values?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Keep them, because they may reveal ineffective control or unusual energy use",
          "Replace them with values predicted from the neighbouring readings",
          "Delete them, because noise always lowers the accuracy of the rules",
          "Move them into a separate data set used only for formatting tests"
        ],
        "answer": "Keep them, because they may reveal ineffective control or unusual energy use",
        "explanation": "When the aim is to **characterise** the data rather than predict, **out-of-range values are important**: they can show which variables relate to ineffective control tactics or anomalous energy use."
      },
      {
        "question": "One of Meera's rules predicts the energy-use class very reliably, but it accounts for only a small share of the variation in energy use. How should this rule be described?",
        "codeBlock": "",
        "language": "",
        "options": [
          "High coverage and low accuracy",
          "High lift and low support",
          "High support and low confidence",
          "High accuracy and low coverage"
        ],
        "answer": "High accuracy and low coverage",
        "explanation": "For rough sets rules, **accuracy** shows how reliable the predictors are, while **coverage** measures how much variation in the output the rule accounts for. There is usually a trade-off between the two."
      }
    ],
    "briefs": [
      {
        "question": "Plan the data preparation phase for the library project. Describe each sub-step and justify the decisions Meera should take on missing values, noise, discretization and integration.",
        "answer": "In CRISP-DM, data preparation follows data understanding and is made up of five smaller steps: data selection, data cleaning, data construction, data integration and data formatting. Each step needs a decision suited to the library's sensor data and to the engineers' goal of checking control rules rather than forecasting.\n\n### 1. Data selection\nMeera must decide how much data each model needs and which attributes to keep. Annual models capture the variation across seasons; a year of thirty-minute records is roughly 17,000 records, a medium-sized data set that most algorithms handle easily. Because the aim is to validate existing knowledge of the controller rather than uncover new patterns, she should ask the engineers which attributes each model needs, accepting that removing features may hide unexpected patterns.\n\n### 2. Data cleaning\n- **Missing values:** the gaps are long. Most prediction techniques struggle when predicting from already-predicted values or several intervals ahead, so Meera should ignore the missing values; the remaining data is still enough to describe the processes.\n- **Noise:** she should not delete out-of-range readings. Since the aim is to characterise rather than predict, unusual values may reveal ineffective control tactics or anomalous energy use.\n\n### 3. Data construction\nRough sets analysis works better with nominal than with numerical attributes. Almost all library attributes are numeric, so Meera must discretize them into ranges. No theory gives the ideal method, so she should use domain knowledge to choose ranges that make sense to the engineers.\n\n### 4. Data integration\nWeather data arrive every five minutes and other data every thirty. Because weather data are continuous, averaging them over thirty minutes should not change them materially, which statistical tests can confirm. The recorded time stamps then join the sources.\n\n### 5. Data formatting\nData are formatted for the modelling tool. This step is very iterative and recurs with each new algorithm or tool, so converting all sensor files to comma-separated values at the start simplifies later work.\n\n| Sub-step | Decision |\n|---|---|\n| Selection | Annual models, attributes chosen with engineers |\n| Cleaning | Ignore long gaps, keep out-of-range values |\n| Construction | Discretize using domain knowledge |\n| Integration | Average weather data to thirty minutes |\n| Formatting | Comma-separated value files |\n\nThese steps give the rough sets algorithm aligned, nominal data that still reflects the building's real behaviour.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Justify the choice of rough-sets rule induction over conceptual clustering for the library project, and explain how the resulting rules should be evaluated and deployed.",
        "answer": "The library project is a \"concept description\" task: it aims at a comprehensible description of ideas or classes, such as the conditions under which the heating controller follows its rules. Such problems are usually modelled with rule induction or conceptual clustering.\n\n### Choosing the technique\n\n| Criterion | Conceptual clustering | Rule induction (rough sets) |\n|---|---|---|\n| Technical fit | Meets the technical criteria | Meets the technical criteria |\n| Output | Often hard for inexperienced analysts to interpret | If-then rules that are simple to understand |\n| Rule strength and sparse data | Not discussed | Can assess the strength of its rules and works well with sparse data |\n\nBecause the engineers want to keep analysing the data after Meera leaves, rule induction gives the best model in terms of both technical correctness and usability.\n\n### How rough sets analysis works\nEach record is treated as an object. The method tries to tell objects apart using the values of their attributes, excludes attributes that cannot differentiate objects, and builds decision rules from the remaining ones. The analyst receives these as conjunctive if-then rules.\n\n### Evaluating the rules\n- **Accuracy** shows how reliable the predictor attributes are when predicting the output attribute.\n- **Coverage** shows how much variation in the output attribute a rule accounts for.\n- Both should be high, but there is usually a trade-off between them.\n- These two measures judge technical quality; the engineers themselves should judge each rule's actual usefulness.\n\nIf the rules are weak, the modelling phase is repeated, either with a different technique or with changed parameters in the same technique.\n\n### Evaluation and deployment\nIn the final two stages of the KDD process the outputs are assessed for utility, innovation and understandability, and then put to use. Deployment should include teaching the engineers to use the data preparation and modelling tools. They can then continue to understand the patterns in their data, improve their control techniques, track how well those techniques work and monitor how well the sensors are working.\n\nRough-sets rule induction therefore gives the library team readable, measurable rules that they can maintain after the project.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Refining Rough Sets Models of a Hospital Boiler Plant",
    "description": "Riverside District Hospital heats its wards with a boiler plant whose hot-water supply temperature is supposed to follow a fixed schedule based on outside air temperature. The engineering department has collected a year of sensor data at thirty-minute intervals: outside air temperature, solar radiation, wind speed, hot-water supply temperature, gas energy used and the time of each reading. There are about 300 candidate attributes in the full data set, and the readings are known to be noisy.\n\nArjun, an analyst, has already prepared the data following CRISP-DM and is now in the modelling phase, using rough sets rule induction. He has two models.\n\n**Model 1** uses outside air temperature to describe the hot-water supply temperature. Its rules show that the boiler sometimes runs outside its schedule, but outside temperature alone gives no pattern for when this happens. A night-shift technician remarks that problems seem to start in the early morning.\n\n**Model 2** uses outside air temperature, solar radiation and wind speed to describe gas energy used. Its rules separate different values of solar radiation and wind speed, but they do not separate different levels of energy use.\n\nThe chief engineer wants to report that \"wind speed causes higher gas use\" because one rule links them, and he also asks whether Arjun should have kept all 300 attributes in case something unexpected appears. Arjun must decide how to iterate his models, how to interpret the rules and how to complete the project.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Model 1 shows that the boiler sometimes breaks its schedule, but outside air temperature alone reveals no pattern for when. What is the most suitable next step for Arjun?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Delete the readings that break the schedule as noise",
          "Add time of day as an attribute and build a new model",
          "Stop modelling, since no pattern exists in the data",
          "Replace rule induction with a neural network to explain the deviations"
        ],
        "answer": "Add time of day as an attribute and build a new model",
        "explanation": "The modelling phase may be **repeated with changes**. In the Intelligent Workplace study, further investigation linked the heat exchanger's activity to **time of day**, and a new model using outside temperature and time showed when deviations occurred. A neural network could not explain its conclusions."
      },
      {
        "question": "Model 2's rules separate values of solar radiation and wind speed but not levels of energy use. Why did rough sets analysis not remove these attributes, and what should Arjun do?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Rough sets never removes attributes, so he should switch to conceptual clustering",
          "The attributes were discretized, so he should restore their original numeric values",
          "The data set was too small, so he should collect several more years of data",
          "Noise prevented their removal, so he should review the rules and rebuild the model with fewer attributes"
        ],
        "answer": "Noise prevented their removal, so he should review the rules and rebuild the model with fewer attributes",
        "explanation": "Rough sets should drop attributes that do not help, but **heavy noise** can stop it, so the analyst must **review the rules** carefully. The IW team rebuilt the model with only outside air temperature and got clearer rules."
      },
      {
        "question": "The chief engineer wants to report that wind speed causes higher gas use because a rough sets rule has wind speed on its left-hand side and gas use on its right-hand side. What is the correct response?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A rule's two sides do not normally show cause and effect without supporting domain expertise",
          "The rule shows the reverse: gas use causes the change in wind speed",
          "The rule proves causation because rough sets keeps only attributes that cause the output",
          "The rule proves causation if its accuracy is above 55%"
        ],
        "answer": "A rule's two sides do not normally show cause and effect without supporting domain expertise",
        "explanation": "Just as correlation does not imply causation, it is **typically incorrect to infer a causal relationship** between the left and right sides of a rough sets rule. The IW team assumed causation only on the basis of the researchers' **topic expertise**."
      },
      {
        "question": "The project aims to confirm what the engineers already know about the boiler, not to discover new patterns. How should Arjun select attributes from the 300 candidates?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Ask the engineers which attributes each model needs",
          "Choose the attributes with the fewest missing values",
          "Choose attributes at random to avoid analyst bias",
          "Keep all 300 attributes so no pattern can be missed"
        ],
        "answer": "Ask the engineers which attributes each model needs",
        "explanation": "Removing features can hide unexpected patterns, but when the main goal is to **validate current domain knowledge**, it makes sense to **consult the domain experts** about which attributes each model needs. Many algorithms also deteriorate as features are added."
      }
    ],
    "briefs": [
      {
        "question": "Explain how Arjun should iterate the modelling phase for both models, and how he should interpret and assess the resulting rules.",
        "answer": "The modelling phase of CRISP-DM begins by choosing a modelling technique, applying it to the prepared data and assessing the technical soundness of the model. It often has to be repeated, either with a completely different technique or with changed parameters in the same technique. Arjun's two models show why.\n\n### Model 1: outside air temperature and supply temperature\n- The rules show that the boiler sometimes breaks its schedule, but outside temperature alone gives no pattern for when.\n- In the Intelligent Workplace study, further investigation found a strong link between heat exchanger activity and the time of day. A new model using outside air temperature and time then showed that deviations were most likely from early morning to mid-afternoon.\n- Arjun should likewise investigate other attributes (the technician's remark points to time of day), add them to the model and rebuild it.\n\n### Model 2: weather and energy used\n- The rules separate values of solar radiation and wind speed but do not separate energy levels, which is the output attribute.\n- Rough sets should discover this and drop the irrelevant attributes, but heavy noise can prevent it. The analyst must therefore review the rules carefully to see whether they make sense.\n- The remedy is to rebuild the model with only outside air temperature, as the IW team did. Their new model gave eight rules, five with accuracy above 77% and all above 55%, and was much clearer.\n\n### Interpreting the rules\n\n| Point | Guidance |\n|---|---|\n| Technical quality | Judge each rule by accuracy and coverage |\n| Usefulness | Let the engineers judge each rule's actual value |\n| Causation | Do not infer that the left-hand side causes the right-hand side without domain expertise |\n\nAccuracy shows how reliable the predictor attributes are, while coverage shows how much variation in the output a rule accounts for; both should be high, though they usually trade off. Just as numerical correlation does not prove causation, a rule linking wind speed to gas use does not show that wind causes the use. Arjun may assume a causal link only where the engineers' knowledge supports it.\n\nRepeating the modelling with better attributes and reviewing every rule critically turns noisy sensor data into statements the engineers can trust.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Map the six phases of CRISP-DM to the hospital boiler project, describing the main activity in each phase and how the project should end.",
        "answer": "CRISP-DM (CRoss-Industry Standard Process Model for Data Mining) gives a hierarchical representation of the KDD process, the non-trivial process of finding true, original, possibly helpful and ultimately intelligible patterns in data. The KDD method aims to make results accurate and reproducible. Its six high-level phases map onto the hospital project as follows.\n\n### 1. Domain knowledge\nUnderstand the goals: checking whether the boiler follows its control schedule and how weather affects gas use. The engineers' knowledge of the plant sets these objectives and later supports the interpretation of the rules.\n\n### 2. Data understanding\nAlmost all attributes are numeric sensor readings. Summary statistical tests on each sensor attribute reveal its broad characteristics.\n\n### 3. Data preparation\nSelection, cleaning, construction, integration and formatting. Attributes are chosen with the engineers, numeric values are discretized for rough sets, and readings are joined using their time stamps.\n\n### 4. Modelling\nChoose a technique, apply it to the prepared data and check its technical soundness. The problem is \"concept description\", usually modelled with rule induction or conceptual clustering; rough sets rule induction gives readable if-then rules. The phase is repeated with new attributes or parameters when results are unclear.\n\n### 5. Results evaluation\nTechnical merit is assessed first, using accuracy and coverage for each rule. The outputs are then assessed for utility, innovation and understandability.\n\n### 6. Results deployment\nThe outputs are put to use. In the Intelligent Workplace study, deployment meant teaching the researchers to use the data preparation and modelling tools, so that they could understand patterns in their data, improve their control techniques, track how well those techniques work and monitor their sensors. The hospital engineers should be trained in the same way.\n\n| Phase | Hospital activity |\n|---|---|\n| Domain knowledge | Define control and energy goals |\n| Data understanding | Summary statistics on sensor attributes |\n| Data preparation | Expert attribute choice, discretization |\n| Modelling | Rough sets rules, repeated as needed |\n| Results evaluation | Accuracy, coverage, usefulness |\n| Results deployment | Train engineers on the tools |\n\nFollowing the six phases keeps the hospital analysis accurate, reproducible and usable by the engineers after the analyst leaves.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
