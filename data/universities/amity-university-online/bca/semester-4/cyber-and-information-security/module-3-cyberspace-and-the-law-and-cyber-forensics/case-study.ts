import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Assessing Patient Record Risks at a Neighbourhood Diagnostic Clinic",
    "description": "Sunrise Diagnostics is a small clinic with 14 employees that works from the ground floor of a building in a street that floods during heavy rain. It stores about 9,000 patient records on a single computer at the reception desk. The same computer holds the only backup copy.\n\nAll reception staff share one password. It has not been changed since two employees left six months ago. The clinic also scans and keeps a copy of every patient's identity document, although these scans are never used for testing or billing. A booking page on the clinic's website has gone down several times, and patients have complained that they could not reserve slots. A display screen in the waiting room sometimes freezes, which annoys visitors but affects no data.\n\nThe clinic has never recorded security incidents in any systematic way. Next month it plans to start using an outside supplier's software to send laboratory reports to patients. The manager, Ms. Farida, has a limited budget. She has asked a consultant to assess the risks, say what should be done about each one and set out how the clinic should keep watch afterwards. A technician visits twice a week, and the other employees believe that security is entirely his job.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "In an assessment of the clinic, how should the shared reception password, left unchanged after two staff departed, be classed?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A risk treatment",
          "A threat source",
          "A vulnerability",
          "A consequence"
        ],
        "answer": "A vulnerability",
        "explanation": "The unchanged shared password is a **deficiency** that a threat can exploit to harm the records."
      },
      {
        "question": "The consultant suggests that the clinic buy a cyber insurance policy to cover losses from a leak of patient records. Which treatment category is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Risk retention",
          "Risk reduction",
          "Risk avoidance",
          "Risk sharing"
        ],
        "answer": "Risk sharing",
        "explanation": "Moving a risk, or part of it, to another party through insurance is **risk sharing**."
      },
      {
        "question": "The consultant finds it hard to put a money value on trouble with the clinic's booking page. Which consequence scale suits the page's availability?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Number of patient records stored at reception",
          "Likelihood that the page will fail again this year",
          "Number of weaknesses found in the page's software",
          "Length of time for which the page is out of service"
        ],
        "answer": "Length of time for which the page is out of service",
        "explanation": "Consequences are best described for the asset in question, and a service's availability can be expressed as **downtime**."
      },
      {
        "question": "Ms. Farida decides that the clinic will no longer scan or keep patients' identity documents. Which treatment category is she applying to that risk?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Risk retention",
          "Risk reduction",
          "Risk avoidance",
          "Risk sharing"
        ],
        "answer": "Risk avoidance",
        "explanation": "Stopping the activity that creates the risk is **risk avoidance**."
      }
    ],
    "briefs": [
      {
        "question": "Recommend how the clinic should treat the main risks described in the case, and justify each choice.",
        "answer": "Treatment should follow a cost-benefit analysis of the risks found at the clinic, using the four categories of reduction, retention, avoidance and sharing.\n\n### 1. Shared, unchanged reception password\n**Reduce.** Give each employee a separate account, remove access when a person leaves and add multi-factor authentication. This weakens the vulnerability and so lowers the likelihood of unauthorised access to the most sensitive asset, at little cost.\n\n### 2. Only backup on the same computer\n**Reduce.** Keep a backup copy of patient records away from the reception computer and refresh it regularly. A flood or a malware infection affecting that machine would then be far less severe.\n\n### 3. Flooding of the ground floor\n**Reduce and share.** Raise or move the equipment to lower the severity of damage, and insure it so that part of the financial loss passes to the insurer. Insurance does not by itself keep records available, so it should not be the only measure.\n\n### 4. Copies of identity documents\n**Avoid.** The scans are never used for testing or billing. Ceasing to collect and keep them removes the behaviour that creates the risk.\n\n### 5. Freezing waiting-room display\n**Retain.** The fault annoys visitors but affects no data. If preventing it costs more than it is worth, it may be accepted after an informed decision.\n\n### 6. Booking page that keeps going down\n**Reduce.** Find and remove the weaknesses behind the outages, so that failures become less frequent and shorter. If outside help is needed, subcontracting the page can share part of the risk.\n\n### 7. New laboratory report software\n**Reduce before adoption.** Examine and document the supplier's security and compliance policies, because the supplier's flaws could become the clinic's problems.\n\n### Checks before implementation\n- Compare the cost of each treatment with its benefit, since the budget is limited.\n- Look for new hazards that a treatment may introduce, such as an outside backup service that is itself poorly secured.\n- Do not assume that the effects of two controls simply add up.\n- If a very high risk cannot be treated affordably, record that accepting it may be the only option.\n\nThese choices direct money first to the risks that threaten patient records.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Prepare an ongoing monitoring and responsibility plan for the clinic once the treatments are in place.",
        "answer": "Treating risks once is not enough, because change is unavoidable. The clinic needs regular checks that its internal controls stay in line with its IT risk.\n\n### 1. Regulatory change\nA named person, such as the manager, should keep track of legislation affecting patient information and its amendments. Controls are then adjusted to match external expectations.\n\n### 2. Vendor risk\nBefore the outside report software is taken into use, the supplier's security and compliance policies should be examined and documented. The same check applies to every new supplier, since a supplier's flaws can become the clinic's problems. Written records of this work also help in a regulatory investigation and reassure customers.\n\n### 3. Internal IT usage\nThe clinic should know which devices and applications its staff use and how they use them, for example any personal phone used to send reports. This exposes gaps early.\n\n### 4. Review of controls\nAt a fixed interval, check how well each control works: whether departed employees' access has been removed, whether the backup can be restored and whether software is up to date. Add or change controls where they fall short.\n\n### 5. Roles and duties\nStaff are wrong to treat security as the technician's job alone, because it affects everyone. Each function needs a defined role.\n\n| Role | Duty |\n|---|---|\n| Manager | Policy, legal changes and supplier approval |\n| Technician | Updates, backups and user accounts |\n| Reception staff | Use of own login and reporting of problems |\n| Laboratory staff | Care in sending patient reports |\n\nTraining programmes, new policies and internal controls support these duties.\n\n### 6. Records and improvement\nSecurity incidents and their consequences should now be recorded. This gives the baseline that the clinic lacks, and without such records a security programme cannot be properly managed. Experience and review findings should also be used to improve the risk management framework.\n\nA short, assigned and repeated routine keeps the assessment current as the clinic changes.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Online Orders and Original Work at a Handloom Cooperative",
    "description": "Nilgiri Weaves, a fictional handloom cooperative with its place of business in Mysuru, has started selling to retailers online. It is registered as a private company. Its manager, Farah, handles bulk orders by electronic record.\n\nOn Monday, while attending a fair in Hyderabad, Farah e-mails a price offer for 400 shawls to Kiran Stores, whose place of business is in Kochi. The e-mail states that the offer shall be binding only upon receipt of an acknowledgement. The owner of Kiran Stores reads it but sends nothing back and does nothing further for a week.\n\nThe company's website has a system, set up on Farah's instructions, that automatically sends an order confirmation to any retailer who places an order. One such confirmation went out at midnight, and a junior clerk now claims that nobody at the company is responsible for it because no person pressed \"send\".\n\nThe website stores retailers' login passwords and card numbers. A consultant has found that they are kept without reasonable security methods.\n\nFinally, the company is worried about copying. It values three things: a decorative border pattern of coloured lines woven on its shawls; a dyeing recipe known to only two senior members, which a rival has been trying to obtain by offering money to one of them; and a booklet of original photographs and stories about its weavers. The rival has also begun printing its own booklet that presents, in entirely new words and with its own pictures, the general idea that handloom work supports village families.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "How should the unanswered offer that Farah sent to Kiran Stores be treated?",
        "codeBlock": "",
        "language": "",
        "options": [
          "As accepted, since a week passed without any objection",
          "As never sent, since no acknowledgement was received",
          "As binding, since it reached the owner of Kiran Stores",
          "As accepted, since the owner of Kiran Stores read it"
        ],
        "answer": "As never sent, since no acknowledgement was received",
        "explanation": "The offer was made conditional on acknowledgement, so without one it is **deemed never to have been sent**."
      },
      {
        "question": "What is the place of dispatch of the offer that Farah e-mailed from the fair?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Wherever the mail server is",
          "Hyderabad",
          "Kochi",
          "Mysuru"
        ],
        "answer": "Mysuru",
        "explanation": "The place of dispatch is the **sender's place of business**, not where the sender happens to be."
      },
      {
        "question": "What is the correct response to the clerk's claim about the midnight confirmation?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It is attributed to the clerk, who was the first person to raise the matter",
          "It is attributed to the originator, whose system was programmed to send it",
          "It is attributed to nobody, as no person sent it at that particular moment",
          "It is attributed to the retailer, whose order caused the system to send it"
        ],
        "answer": "It is attributed to the originator, whose system was programmed to send it",
        "explanation": "Under Section 11, a record sent automatically by a system **programmed by or for the originator** is ascribed to the originator."
      },
      {
        "question": "Which form of protection fits the dyeing recipe that the rival is trying to obtain from a senior member?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Trade secret",
          "Geographical indication",
          "Copyright",
          "Industrial design"
        ],
        "answer": "Trade secret",
        "explanation": "The recipe is **confidential knowledge**, which is protected as a trade secret."
      },
      {
        "question": "On these facts, can the company claim that the rival's new booklet infringes its copyright?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Yes, because the company was the first to express that idea",
          "Yes, because any booklet on the same theme counts as a copy",
          "No, because booklets and photographs cannot be copyrighted",
          "No, because copyright does not protect the abstract idea itself"
        ],
        "answer": "No, because copyright does not protect the abstract idea itself",
        "explanation": "Rights apply to tangible **expressions** and their derivatives, not to abstract ideas, and the rival used new words and pictures."
      }
    ],
    "briefs": [
      {
        "question": "Advise Nilgiri Weaves on the legal position of its offer and its automatic confirmation, and on what it should do about the retailers' passwords and card numbers.",
        "answer": "The company's dealings raise three points under the Information Technology Act: acknowledgement, attribution and protection of sensitive data.\n\n### 1. The offer to Kiran Stores\nFarah stipulated that the offer would be binding only upon receipt of an acknowledgement. Where the originator makes such a stipulation, the record is deemed never to have been sent unless the acknowledgement is received. The owner neither replied nor acted, so nothing indicated receipt to the company. On these facts the offer does not bind anyone. If the deal is still wanted, Farah should obtain an acknowledgement.\n\nWhere no mode of acknowledgement is specified, any communication by the addressee, automated or otherwise, or any conduct sufficient to indicate receipt will serve.\n\nThe moment of dispatch is when a record enters a computer outside the sender's control. Although Farah was in Hyderabad, the place of dispatch is the company's place of business, Mysuru, and the place of receipt is Kochi.\n\n### 2. The automatic confirmation\nSection 11 ascribes a record to the originator if the originator sent it, if a person authorised to act for the originator sent it, or if an information system programmed by or for the originator sent it automatically. The website system was set up on Farah's instructions to send confirmations, so the midnight record is attributed to the originator. The clerk's claim is wrong. The company should therefore check carefully what its system is programmed to send.\n\n### 3. Passwords and card numbers\nSection 43A applies to private organisations and provides for compensation if a corporation fails to use reasonable security methods to secure sensitive data such as passwords and card numbers. The company is exposed to such a claim and should:\n\n1. introduce reasonable security methods for this data without delay;\n2. involve a cybersecurity lawyer in a risk assessment, to direct it and reduce potential liabilities;\n3. have that lawyer examine and sign off on any message to retailers about the weakness before it is sent.\n\nIn short, the conditional offer has no effect without acknowledgement, the automatic confirmation counts as the company's own, and the retailers' data needs protection now.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Recommend the form of intellectual property protection suited to each of the company's three valued assets, justify each choice, and state what these protections would not cover.",
        "answer": "Intellectual property is non-physical property that results from original thought. The company's three assets differ in nature, so each calls for a different form of protection.\n\n| Asset | Form of protection | Reason |\n|---|---|---|\n| Border pattern of coloured lines | Industrial design | Decorative aspect of a product |\n| Dyeing recipe | Trade secret | Confidential knowledge |\n| Booklet of photographs and stories | Copyright | Original literary and photographic work |\n\n### Border pattern\nAn industrial design is the decorative or aesthetic aspect of a product. It may consist of three-dimensional elements, such as shape or surface, or two-dimensional ones, such as patterns, lines or colour. The woven border is a two-dimensional design of this kind.\n\n### Dyeing recipe\nTrade secrets are rights over confidential knowledge that can be sold or licensed. Unauthorised acquisition, use or disclosure contrary to honest commercial practices is an unfair practice and violates this protection. A rival who obtains the recipe by paying a senior member acts in this way. The company should keep the recipe confidential, and may license it if it wishes. A patent, by contrast, involves making technical information about an invention publicly available in a published document.\n\n### Booklet\nCopyright protects original works fixed in a physical medium, including literary and photographic works. The stories and photographs must be the author's own creation and not copied. Anyone who wants to use them must first obtain the owner's permission, and exploitation without authorisation can lead to legal action.\n\n### What is not covered\nCopyright covers tangible expressions and their derivatives, not abstract ideas. The idea that handloom work supports village families cannot be owned through the booklet. A rival who presents it in entirely new words and its own pictures does not infringe on these facts, although borrowing another's ideas may still amount to plagiarism.\n\nThe company should therefore protect appearance, secrecy and expression separately, without expecting any of them to give it ownership of a general idea.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
