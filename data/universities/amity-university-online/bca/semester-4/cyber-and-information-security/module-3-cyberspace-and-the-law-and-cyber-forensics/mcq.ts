import { MCQ } from '../../../../../../types';

export const mcq: MCQ[] = [
  {
    "question": "A company's server has crashed through an unexplained fault, and there is no suspicion of any crime. The firm wants to collect the data from it. Which statement is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Forensic methods apply only to devices seized by order of a court",
      "Forensic methods can be used, since a crime need not be involved",
      "Forensic methods apply to reformatted drives but never to servers",
      "Forensic methods cannot be used until some crime has been reported"
    ],
    "answer": "Forensic methods can be used, since a crime need not be involved",
    "explanation": "Computer forensics is **not always connected with a crime**; it also collects data from crashed servers, failed drives and similar situations."
  },
  {
    "question": "An investigator is handed a laptop that may have been tampered with. In digital forensics, what should be done first?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Collect the information from it in a secure manner",
      "Examine the system to see whether it was altered at all",
      "Check in what way the data on the system was altered",
      "Examine the system to find out who made the changes"
    ],
    "answer": "Collect the information from it in a secure manner",
    "explanation": "**Secure collection** of information is the first step; examining whether, how and by whom the data was altered comes next."
  },
  {
    "question": "What mainly sets computer forensics apart from simply getting lost files back?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The recovery is complete only when the system works normally again",
      "The recovery meets legal criteria so the material is admissible",
      "The recovery is carried out on servers and never on personal devices",
      "The recovery is limited to files that an attacker has encrypted"
    ],
    "answer": "The recovery meets legal criteria so the material is admissible",
    "explanation": "Computer forensics is data recovery with **legal compliance criteria** that make the material admissible in judicial processes."
  },
  {
    "question": "A team is skilled in business process analysis, software engineering, evaluation and testing. Why are these system engineering skills still not enough for security engineering?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They apply to new systems but never to existing ones",
      "They deal with malice but not with error or mischance",
      "They cover hardware faults but not faults in software",
      "They deal with error and mischance but not with malice"
    ],
    "answer": "They deal with error and mischance but not with malice",
    "explanation": "System engineering skills are crucial but insufficient, because they address only **error and mischance rather than malice**."
  },
  {
    "question": "In a security design, a bank selects cyphers, access control lists and tamper-resistant card hardware to put its stated rules into effect. Which of the four factors of security engineering do these items represent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Motivation",
      "Policy",
      "Mechanism",
      "Assurance"
    ],
    "answer": "Mechanism",
    "explanation": "The **mechanism** is the set of cyphers, access controls, tamper-resistance and other gear that puts the policy into effect."
  },
  {
    "question": "Before relying on a new encryption module, a team asks how far this particular component can be trusted. Which factor of security engineering is the team examining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assurance",
      "Policy",
      "Mechanism",
      "Motivation"
    ],
    "answer": "Assurance",
    "explanation": "**Assurance** is the level of trust that can be put in any individual mechanism."
  },
  {
    "question": "In the four-factor view of good security engineering, whose incentives does the factor called motivation cover?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Those of both the defenders and the attackers",
      "Those of the customers who pay for the system alone",
      "Those of the attackers who try to evade policy alone",
      "Those of the defenders who maintain the system alone"
    ],
    "answer": "Those of both the defenders and the attackers",
    "explanation": "**Motivation** covers why defenders do their jobs well and why attackers try to circumvent the policies."
  },
  {
    "question": "Going by the popular (though simplified) distinction between software engineering and security, which requirement is typical of security?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A report must be produced when the manager asks for it",
      "An outside agency must not be able to read the file",
      "A saved record must appear in the later search results",
      "A registered user must be able to read the stored file"
    ],
    "answer": "An outside agency must not be able to read the file",
    "explanation": "In the popular view, software engineering ensures that things happen, whereas **security ensures that they do not**."
  },
  {
    "question": "A control system for a pump is deliberately built with no network connection at all, so that no outsider can attack it over a network. Which approach to security risk management is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Vulnerability avoidance",
      "Fault tolerance",
      "Attack detection and removal",
      "Exposure limitation"
    ],
    "answer": "Vulnerability avoidance",
    "explanation": "In **vulnerability avoidance** the system is built so that the vulnerability cannot exist; without a network, an external attack is not possible."
  },
  {
    "question": "An organisation accepts that some attack may eventually succeed, so it takes nightly backups from which corrupted data can be restored. Which approach is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Attack removal",
      "Attack detection",
      "Exposure limitation",
      "Vulnerability avoidance"
    ],
    "answer": "Exposure limitation",
    "explanation": "**Exposure limitation** keeps the harm of a successful attack to a minimum; a backup policy is its example."
  },
  {
    "question": "Two programs offer the same features, but improving the efficiency of a function takes two days of work in one and three weeks in the other. In which quality do they differ?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Reusability",
      "Modifiability",
      "Verifiability",
      "Testability"
    ],
    "answer": "Modifiability",
    "explanation": "**Modifiability** is the amount of work needed to change the software's functions in order to improve their efficiency."
  },
  {
    "question": "Under the DevSecOps development paradigm, how should a company organise security for a new application?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Build it into every SDLC phase, with all departments sharing responsibility",
      "Settle it during design, with no one required to revisit it in later phases",
      "Check it during testing, with the testers alone answering for what they find",
      "Add it after release, with one security team holding the whole responsibility"
    ],
    "answer": "Build it into every SDLC phase, with all departments sharing responsibility",
    "explanation": "Under **DevSecOps**, security is integrated into all phases of the SDLC and every department and stakeholder is responsible for it."
  },
  {
    "question": "Which set of five functions forms the essential structure of the NIST Cybersecurity Framework?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assess, Prevent, Detect, Respond, Review",
      "Identify, Analyse, Evaluate, Treat, Monitor",
      "Identify, Protect, Detect, Respond, Recover",
      "Plan, Protect, Detect, Report, Recover"
    ],
    "answer": "Identify, Protect, Detect, Respond, Recover",
    "explanation": "The framework's five key functions are **identify, protect, detect, respond and recover**."
  },
  {
    "question": "A company catalogues its most valuable assets, studies its business environment and reviews risks arising from its supply chain. Which NIST function is it carrying out?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Recover",
      "Detect",
      "Identify",
      "Protect"
    ],
    "answer": "Identify",
    "explanation": "**Identify** covers asset management, business environment, governance, risk assessment, risk strategy and supply chain risk management."
  },
  {
    "question": "A firm introduces access control for its staff, runs security awareness training and puts safeguards on its data. Under which NIST function do these activities fall?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Identify",
      "Respond",
      "Detect",
      "Protect"
    ],
    "answer": "Protect",
    "explanation": "**Protect** includes identity management and access control, awareness and training, and data security."
  },
  {
    "question": "After a serious breach, a firm puts its plans for cyber resilience into action so that the business can keep operating. Which NIST function is at work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Recover",
      "Detect",
      "Protect",
      "Identify"
    ],
    "answer": "Recover",
    "explanation": "**Recover** implements strategies for cyber resilience and maintains business continuity after an incident."
  },
  {
    "question": "In many early cases, what led attackers to deface websites or take down servers?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Private gain from selling the data they had taken",
      "Rivalry between firms seeking confidential bids",
      "Payments demanded for bringing the services back",
      "Amusement or the challenge of proving they could do it"
    ],
    "answer": "Amusement or the challenge of proving they could do it",
    "explanation": "Early attackers acted to **irritate or to prove their skill**, not for financial gain."
  },
  {
    "question": "A firm moves sensitive records to the cloud and assumes that the cloud service provider will protect them from theft and erasure. What is wrong with this assumption?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The firm protects the provider's platform; the provider protects the records",
      "The provider protects its platform; the firm must protect what it puts there",
      "Cloud data needs no protection once it has left the legacy data centre",
      "Neither party is able to apply security measures to data held in a cloud"
    ],
    "answer": "The provider protects its platform; the firm must protect what it puts there",
    "explanation": "Only the **provider's platform** is protected by the provider; securing the firm's own infrastructure in the cloud is the firm's responsibility."
  },
  {
    "question": "An analyst lists a warehouse's assets, describes the threats to them and records how weaknesses could let those threats cause incidents. Which risk assessment activity is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Risk analysis",
      "Risk identification",
      "Risk treatment",
      "Risk evaluation"
    ],
    "answer": "Risk identification",
    "explanation": "**Risk identification** identifies, describes and documents hazards and potential causes of risk; analysis comes later and estimates their magnitude."
  },
  {
    "question": "What is the process of discovering, assessing, evaluating and addressing an organisation's cybersecurity hazards called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Cybersecurity risk treatment",
      "Cybersecurity risk analysis",
      "Cybersecurity risk evaluation",
      "Cybersecurity risk management"
    ],
    "answer": "Cybersecurity risk management",
    "explanation": "The whole process is **cybersecurity risk management**; analysis, evaluation and treatment are narrower activities."
  },
  {
    "question": "A reviewer finds that two programmers read the same statement of a software function and understand it in different ways. Which factor is deficient?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Connectivity",
      "Accuracy",
      "Fairness",
      "Reusability"
    ],
    "answer": "Accuracy",
    "explanation": "**Accuracy** is the degree to which software functions are stated without ambiguity or misinterpretation."
  },
  {
    "question": "A bakery prints a distinctive symbol on its packets so that buyers can tell its bread from that of other companies. Which form of intellectual property is the symbol?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Copyright",
      "Patent",
      "Trademark",
      "Trade secret"
    ],
    "answer": "Trademark",
    "explanation": "A **trademark** is a symbol that distinguishes one company's goods or services from those of others."
  },
  {
    "question": "Which description best matches a security risk assessment?",
    "codeBlock": "",
    "language": "",
    "options": [
      "An ongoing watch over internal controls so that they stay in line with changing regulations",
      "A recovery of data from a computing device in a form that can later be presented in court",
      "A transfer of the organisation's security risks to an outside insurer or to a subcontractor",
      "An examination of the current state of the security programme that leads to recommendations"
    ],
    "answer": "An examination of the current state of the security programme that leads to recommendations",
    "explanation": "A **security risk assessment** examines documents, policies, technology, staffing and more to find the current state of the protection programme and recommend improvements."
  },
  {
    "question": "A reviewer finds that a small office is paying for far more surveillance equipment than its risks justify. How does this finding relate to a security assessment?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is outside scope, since an assessment reports only weaknesses that attackers can exploit",
      "It is outside scope, since spending questions arise only during later ongoing monitoring",
      "It is within scope only if the surveillance equipment has itself caused a recorded incident",
      "It is within scope, since an assessment looks for excesses as well as deficiencies"
    ],
    "answer": "It is within scope, since an assessment looks for excesses as well as deficiencies",
    "explanation": "Security assessments aim to identify flaws, dangers, deficiencies and **even excesses**, and then recommend a remedy."
  },
  {
    "question": "A reviewer is asked to assess a company that has never recorded any security incidents. What difficulty will the reviewer mainly face?",
    "codeBlock": "",
    "language": "",
    "options": [
      "There is no external context to document, so the objectives of the assessment cannot be set",
      "There are no assets to identify, so a consequence scale cannot be defined for the firm",
      "There is no past data for setting a baseline, so the work must start from the beginning",
      "There is no need to treat risks, so the assessment ends once the context is established"
    ],
    "answer": "There is no past data for setting a baseline, so the work must start from the beginning",
    "explanation": "Past incident reports and statistics are used to set a **baseline**; without them the reviewer is at a disadvantage and must start afresh."
  },
  {
    "question": "While preparing an assessment, a team notes the data protection regulations that apply to the firm and its relationships with outside stakeholders. What is the team documenting?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The evaluation criteria, as part of risk evaluation",
      "The threat sources, as part of risk identification",
      "The external context, as part of context establishment",
      "The internal context, as part of context establishment"
    ],
    "answer": "The external context, as part of context establishment",
    "explanation": "The **external context** covers relationships with external stakeholders and the sociological, legal, regulatory and financial environment."
  },
  {
    "question": "Why must the risk assessment party be decided before the assets are identified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The number of parties fixes how many likelihood scales the assessment may use",
      "What counts as an asset, and how much protection it needs, depends on the party",
      "The party must first approve the treatments that will later protect each asset",
      "The party alone decides which threat sources are human and which are non-human"
    ],
    "answer": "What counts as an asset, and how much protection it needs, depends on the party",
    "explanation": "Only by considering the **party** can one decide which assets are held, how valuable they are and how much security they require."
  },
  {
    "question": "An assessment covers both an online booking service and a set of customer records. Why may it need more than one consequence scale?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Different types of assets may suffer repercussions that are measured differently",
      "Each asset must have its own assessment party with a separate set of objectives",
      "Consequence scales are also used to record how often each incident has occurred",
      "Monetary loss cannot even in theory be used as a consequence value for any asset"
    ],
    "answer": "Different types of assets may suffer repercussions that are measured differently",
    "explanation": "Repercussions are best described for the asset in question, for example **downtime** for a service's availability, so each asset type may need its own scale."
  },
  {
    "question": "Which three elements must all exist for there to be a risk?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Asset, likelihood and treatment",
      "Threat, consequence and control",
      "Asset, vulnerability and threat",
      "Vulnerability, incident and policy"
    ],
    "answer": "Asset, vulnerability and threat",
    "explanation": "Risk needs an **asset** to be harmed, a **vulnerability** in it and a **threat** that can exploit the weakness."
  },
  {
    "question": "A risk register lists a careless employee, flooding and malware as threat sources. Which classification of the three is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Employee is human, flooding is intangible and malware is also human",
      "Employee is non-human, flooding is human and malware is intangible",
      "Employee is human, flooding is non-human and malware is intangible",
      "Employee is intangible, flooding is human and malware is non-human"
    ],
    "answer": "Employee is human, flooding is non-human and malware is intangible",
    "explanation": "Careless employees are **human** threat sources, natural disasters such as flooding are **non-human**, and malware is an **intangible** threat source."
  },
  {
    "question": "In risk analysis, which two quantities are combined to calculate the risk level?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Evaluation criteria and objectives",
      "Threat source and vulnerability",
      "Likelihood and consequence",
      "Asset value and treatment cost"
    ],
    "answer": "Likelihood and consequence",
    "explanation": "The **risk level** is obtained by combining the likelihood of an incident with its consequence."
  },
  {
    "question": "A hospital letter containing patient details is posted to the wrong address. Why might the hospital and the patient rate the severity of this incident differently?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Severity is fixed by the number of letters sent and not by who is affected",
      "Impact can be judged only with respect to the particular party being considered",
      "The patient is the threat source, whereas the hospital is the asset under threat",
      "Likelihood scales differ for people who are inside and outside an organisation"
    ],
    "answer": "Impact can be judged only with respect to the particular party being considered",
    "explanation": "The impact or severity of an occurrence is judged by evaluating the **party in question**, so two parties may weigh the same event differently."
  },
  {
    "question": "A team wants to estimate how likely password-guessing incidents are on its portal. Which activity would serve this purpose directly?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Inspecting logs and historical data and interviewing experts",
      "Listing the legal and financial environment of the organisation",
      "Buying insurance to cover the losses that a break-in may cause",
      "Deciding which party the assessment is being carried out for"
    ],
    "answer": "Inspecting logs and historical data and interviewing experts",
    "explanation": "**Likelihood estimation** relies on empirical methods such as expert interviews, brainstorming, log inspection and historical data."
  },
  {
    "question": "How does risk evaluation differ from risk analysis?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Evaluation compares analysis results with criteria to decide which risks to treat",
      "Evaluation lists assets and threats, while analysis documents the external context",
      "Evaluation estimates the magnitude of risks, while analysis decides which to treat",
      "Evaluation selects mitigation options, while analysis puts those options into use"
    ],
    "answer": "Evaluation compares analysis results with criteria to decide which risks to treat",
    "explanation": "**Risk analysis** estimates the magnitude of risks; **risk evaluation** compares those results with the evaluation criteria to find the risks to be treated."
  },
  {
    "question": "While consolidating a risk assessment, why are risks with similar threat sources, vulnerabilities or assets grouped together?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They must be assigned to different parties so that blame is divided",
      "They can then share one likelihood value without any further estimation",
      "They may be dropped from the register as duplicates of one another",
      "They may be managed alike, which helps prepare cost-effective treatment"
    ],
    "answer": "They may be managed alike, which helps prepare cost-effective treatment",
    "explanation": "Similar risks may be **managed similarly**, so grouping them prepares for risk treatment and supports cost-effectiveness."
  },
  {
    "question": "A risk is already within the acceptable level, but a fix for it costs almost nothing. What is the sound view of this situation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It may still be treated, because treatment is ultimately a cost-benefit decision",
      "It must not be treated, because only unacceptable risks may ever receive treatment",
      "It must be shared with another party before any low-cost fix can be applied to it",
      "It should be analysed again until its level rises above the acceptance limit"
    ],
    "answer": "It may still be treated, because treatment is ultimately a cost-benefit decision",
    "explanation": "Treatment is ultimately a **cost-benefit analysis**: a low, acceptable risk may be removed if doing so is very cheap."
  },
  {
    "question": "A firm adds improved intrusion detection and also tighter access control to cut illegal access. What should it expect about the effect of using both?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The two measures will always cancel and leave the risk as it was before",
      "The combined effect need not equal the sum of the two individual effects",
      "The combined effect will equal the sum, provided both costs are equal",
      "The combined effect will be exactly twice that of the stronger measure"
    ],
    "answer": "The combined effect need not equal the sum of the two individual effects",
    "explanation": "Some groupings of treatments **diminish each other's isolated effects**, so their benefits cannot simply be added."
  },
  {
    "question": "After studying the options, managers knowingly decide to live with a minor risk because treating it would cost too much. Which treatment category have they chosen?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Risk avoidance",
      "Risk reduction",
      "Risk retention",
      "Risk sharing"
    ],
    "answer": "Risk retention",
    "explanation": "Accepting a risk after an informed decision is **risk retention**."
  },
  {
    "question": "Why is risk treatment also referred to as risk modification?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Treatments rename each risk so that it can be recorded under a new asset type",
      "Treatments can make risks rise as well as fall, as when pursuing an opportunity",
      "Treatments change the evaluation criteria but leave every risk level where it was",
      "Treatments only move risks from one department of a firm to another department"
    ],
    "answer": "Treatments can make risks rise as well as fall, as when pursuing an opportunity",
    "explanation": "The term **risk modification** stresses that therapies may decrease or increase risk, as when risk is taken to pursue a business opportunity."
  },
  {
    "question": "How are the risk management principles, framework and process related?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The framework follows the principles and helps make the process effective",
      "The framework replaces the process in firms that follow the principles",
      "The principles govern the process but have no bearing on the framework",
      "The process fixes the principles, after which the framework is dropped"
    ],
    "answer": "The framework follows the principles and helps make the process effective",
    "explanation": "A **framework** is used to make the risk management process adequate, efficient and effective, and the framework in turn follows the fundamental **principles**."
  },
  {
    "question": "A company already uses a firewall to limit a risk. Every quarter it checks how well the firewall is working and changes it if needed. Which stage of cybersecurity risk management is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assess risk",
      "Review controls",
      "Identify risk",
      "Control risk"
    ],
    "answer": "Review controls",
    "explanation": "**Review controls** means regularly analysing how successful the controls are and adding or changing them as needed."
  },
  {
    "question": "Which statement correctly separates the assess risk stage from the control risk stage?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Assessing transfers a risk to other parties; controlling records the vendors of the firm",
      "Assessing finds how probable and harmful a risk is; controlling finds ways to reduce it",
      "Assessing watches existing safeguards; controlling studies the business environment",
      "Assessing finds ways to reduce a risk; controlling finds how probable and harmful it is"
    ],
    "answer": "Assessing finds how probable and harmful a risk is; controlling finds ways to reduce it",
    "explanation": "**Assess risk** analyses probability and impact, while **control risk** identifies strategies and technologies that reduce the risk."
  },
  {
    "question": "A misconfigured access rule lets an attacker read payroll files, and the firm then bears the cost of the exposed data. Which of these is the consequence?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The attacker who is able to make use of the weak rule",
      "The audit that is later carried out on the access rules",
      "The misconfigured access rule that exists on the system",
      "The loss that results from the payroll data being exposed"
    ],
    "answer": "The loss that results from the payroll data being exposed",
    "explanation": "**Consequences** are the negative outcomes of threats exploiting vulnerabilities; the weak rule is the vulnerability."
  },
  {
    "question": "When beginning to find out the level of risk in a company, which task should come first?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Estimating the chance that each threat event will occur",
      "Quantifying the financial impact of each threat event",
      "Naming all the assets and ranking them by significance",
      "Using the findings to guide risk response strategies"
    ],
    "answer": "Naming all the assets and ranking them by significance",
    "explanation": "The assessment begins by **naming all assets and ranking** them in order of significance."
  },
  {
    "question": "A firm is choosing mitigation measures. Which set consists only of technological risk mitigation strategies?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Encryption, firewalls and threat hunting software",
      "Firewalls, insurance cover and compliance reviews",
      "Training programmes, vendor audits and encryption",
      "Encryption, staff training and updated policies"
    ],
    "answer": "Encryption, firewalls and threat hunting software",
    "explanation": "**Encryption, firewalls, threat hunting software** and automation are examples of technological mitigation."
  },
  {
    "question": "Why is ongoing monitoring needed after risks have been recognised, assessed and addressed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Change is unavoidable, so internal controls can fall out of line with IT risk",
      "Controls cannot reduce a risk until they have been observed for some period",
      "Treated risks must be identified again before they can be formally accepted",
      "Monitoring removes the need for any further assessment of the organisation"
    ],
    "answer": "Change is unavoidable, so internal controls can fall out of line with IT risk",
    "explanation": "Because **change is unavoidable**, the team must watch that internal controls stay in line with IT risk."
  },
  {
    "question": "A dispute concerns data tampering on an ATM machine. A student claims cyber space covers only websites and e-mail. What is the correct response?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The claim is right, since only services reached through a browser are included",
      "The claim is right, since storage devices and gadgets fall outside its scope",
      "The claim is wrong, since electronic gadgets such as ATMs are also included",
      "The claim is wrong only if the ATM happens to display the website of the bank"
    ],
    "answer": "The claim is wrong, since electronic gadgets such as ATMs are also included",
    "explanation": "Cyber space includes computers, networks, storage devices, the Internet and even **electronic gadgets** such as cell phones and ATM machines."
  },
  {
    "question": "A portal publishes and stores old research reports so that society can preserve and access them. Which of the Internet metaphors identified by Stefik fits it best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Electronic market",
      "Electronic mail",
      "Digital worlds",
      "Digital library"
    ],
    "answer": "Digital library",
    "explanation": "The **digital library** metaphor stresses publishing and storing accumulated knowledge for preservation and access."
  },
  {
    "question": "How is identity described in the context of cyberspace?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A single password that is chosen and changed only by its owner",
      "A set of qualities that are inherent or given by someone else",
      "A legal document that is issued only by a government authority",
      "A network address that stays fixed to one computer for its life"
    ],
    "answer": "A set of qualities that are inherent or given by someone else",
    "explanation": "**Identity** is a set of qualities that are either inherent or assigned by another."
  },
  {
    "question": "What is the defining feature of the no-link point on the identity spectrum?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The architecture has no mechanism that ties data to a real-world person",
      "The architecture forbids any method of identification to be added on top",
      "The architecture reveals real identities to any person who asks for them",
      "The architecture requires the real-world identity of senders to be verified"
    ],
    "answer": "The architecture has no mechanism that ties data to a real-world person",
    "explanation": "At **no-link** there is no traceability: nothing in the identity architecture relates data to the real sender or recipient."
  },
  {
    "question": "A forum is built on a no-link architecture, but it offers members an optional, non-mandatory way to prove who they are. Is this consistent with no-link?",
    "codeBlock": "",
    "language": "",
    "options": [
      "No, as any optional proof of identity turns the system into one-to-one identity",
      "No, as no-link rules out every form of identification at every layer of it",
      "Yes, as no-link only means there is no obligatory link to the actual world",
      "Yes, but only if the optional proof is open to law enforcement agencies alone"
    ],
    "answer": "Yes, as no-link only means there is no obligatory link to the actual world",
    "explanation": "No-link means there is **no obligatory link**; a secondary, non-mandated identification method may still be placed on top."
  },
  {
    "question": "In a link architecture where only a regulated law enforcement agency can read the link information, how does the system appear to an ordinary user?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It loses all value of identification, as the agency alone holds the records",
      "It is equivalent to one-to-one identity, as every real name is openly shown",
      "It forces transient anonymity, as no user can keep a lasting cyber identity",
      "It is equivalent to no-link, as the user cannot learn real identities from it"
    ],
    "answer": "It is equivalent to no-link, as the user cannot learn real identities from it",
    "explanation": "For those **without access** to the link information, a link architecture is equivalent to a no-link one."
  },
  {
    "question": "A person hands out unsigned leaflets, leaving no lasting connection between the giver and those who receive them. Which arrangement does this resemble?",
    "codeBlock": "",
    "language": "",
    "options": [
      "One-to-one identity",
      "Transient (ephemeral) anonymity",
      "Persistent (permanent) anonymity",
      "Link architecture"
    ],
    "answer": "Transient (ephemeral) anonymity",
    "explanation": "With **ephemeral anonymity** there is no persistent link between giver and recipient, much like anonymous leafleting."
  },
  {
    "question": "What does Electronic Data Interchange (EDI) refer to?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Authentication of an electronic record using a subscriber's own key pair",
      "Electronic exchange of commercial documents between business partners",
      "Electronic filing of documents by individuals with government departments",
      "Conduct of government business with citizens entirely by electronic means"
    ],
    "answer": "Electronic exchange of commercial documents between business partners",
    "explanation": "**EDI** is the electronic communication of commercial documents between company partners; the IT Act gives it legal status."
  },
  {
    "question": "A state department builds a portal through which registered companies transact with the government electronically. Which type of e-governance is this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "G2C",
      "G2G",
      "G2B",
      "G2E"
    ],
    "answer": "G2B",
    "explanation": "The four types are G2C, G2B, G2G and G2E, named after the group the government transacts with; dealings with companies are **government-to-business (G2B)**."
  },
  {
    "question": "A government official releases a person's records without that person's agreement, and no law permits the release. What penalty does Section 72 prescribe?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Fine of Rs 1 lakh, up to two years in prison, or both",
      "Damages of one crore rupees paid to the person affected",
      "Imprisonment of up to two years only, with no fine",
      "Fine of Rs 1 lakh only, with no term of imprisonment"
    ],
    "answer": "Fine of Rs 1 lakh, up to two years in prison, or both",
    "explanation": "**Section 72** makes such disclosure illegal, punishable with a fine of Rs 1 lakh or imprisonment for up to two years, or both."
  },
  {
    "question": "A corporation has drafted a message to its customers about a cybersecurity matter. What should happen before the message is sent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A network engineer signs it with a private key",
      "A cybersecurity lawyer examines it and signs off",
      "A court gives a ruling that approves its wording",
      "A government agency such as CISA publishes it first"
    ],
    "answer": "A cybersecurity lawyer examines it and signs off",
    "explanation": "Cybersecurity-related communication must be **examined and signed off by a cybersecurity lawyer** before it is sent."
  },
  {
    "question": "What is a state's authority to make laws that apply to specific people and situations called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Prescriptive jurisdiction",
      "Personal jurisdiction",
      "Adjudicative jurisdiction",
      "Enforcement jurisdiction"
    ],
    "answer": "Prescriptive jurisdiction",
    "explanation": "**Prescriptive jurisdiction** is the authority to make laws; adjudication concerns bringing persons before courts and tribunals."
  },
  {
    "question": "A state brings a person before an administrative tribunal in proceedings to which the state itself is not a party. Which form of jurisdiction is it exercising?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Jurisdiction to prescribe",
      "Jurisdiction to adjudicate",
      "Interdependent sovereignty",
      "Jurisdiction to enforce"
    ],
    "answer": "Jurisdiction to adjudicate",
    "explanation": "**Jurisdiction to adjudicate** is the ability to bring a person or item before courts or tribunals, whether or not the state is a party."
  },
  {
    "question": "Police officers of State X want to arrest a suspect on the territory of State Y for breaking State X's law. What do they need in order to carry out the arrest?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only a law of State X that covers the suspect",
      "A licence from the Controller of State X",
      "Consent of the relevant officials of State Y",
      "Only a judgment given by a court of State X"
    ],
    "answer": "Consent of the relevant officials of State Y",
    "explanation": "Enforcement needs the **authorisation of the relevant state officials**; without consent an arrest cannot be carried out."
  },
  {
    "question": "A court is deciding whether it has personal jurisdiction over a defendant. What is it essentially determining?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Whether the state may pass a new law about that kind of activity",
      "Whether that person's electronic records carry digital signatures",
      "Whether it would be just to give judgment against that person",
      "Whether officers abroad may arrest that person without consent"
    ],
    "answer": "Whether it would be just to give judgment against that person",
    "explanation": "Personal jurisdiction is a court's authority over the parties, and deciding it means asking **whether it would be just** to make a judgment against the individual."
  },
  {
    "question": "Which of the following falls within the amended IT Act's definition of an \"intermediary\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A company running an online auction site",
      "A court hearing a civil contract dispute",
      "A publisher selling printed newspapers",
      "A sculptor selling statues from a studio"
    ],
    "answer": "A company running an online auction site",
    "explanation": "The definition of **intermediary** includes telecom, network, internet and web hosting providers, search engines, payment and auction sites, online marketplaces and cyber cafes."
  },
  {
    "question": "Meera digitally signs an electronic record before sending it to Ravi. Which key is used to encrypt the hash result?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Meera's private key",
      "Meera's public key",
      "Ravi's public key",
      "Ravi's private key"
    ],
    "answer": "Meera's private key",
    "explanation": "The **sender's private key** encrypts the hash result, and the encrypted result is the digital signature."
  },
  {
    "question": "Which sequence correctly describes how a digitally signed message is prepared and sent?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Hash the private key, attach it, encrypt, then send",
      "Send the message, encrypt it, hash it, attach the key",
      "Encrypt the message, hash the key, send, attach it",
      "Hash the message, encrypt the hash, attach it, send"
    ],
    "answer": "Hash the message, encrypt the hash, attach it, send",
    "explanation": "The message is processed by a **hash function**, the hash result is encrypted with the private key, and the signature is added to the message and sent."
  },
  {
    "question": "A recipient decrypts a signature with the sender's public key, but the value obtained does not match the hash computed from the received message. What should the recipient conclude?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The message must be re-encrypted with the sender's private key",
      "The message's authenticity and integrity are not assured",
      "The signature is valid since decryption could be carried out",
      "The message is authentic but was sent by an automated system"
    ],
    "answer": "The message's authenticity and integrity are not assured",
    "explanation": "Confidence in **authenticity and integrity** requires successful decryption and agreement between the computed hash and the signature's output."
  },
  {
    "question": "Which kind of cryptography does the IT Act of 2000 acknowledge for protecting electronic documents?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Quantum key cryptography",
      "Public key cryptography",
      "Substitution cryptography",
      "Secret key cryptography"
    ],
    "answer": "Public key cryptography",
    "explanation": "The IT Act acknowledges **public key cryptography**, with each subscriber holding a unique private and public key pair."
  },
  {
    "question": "At what moment is an electronic record considered to be dispatched?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the sender finishes typing it and saves a copy of it",
      "When the originator gets an acknowledgement of receiving it",
      "When it enters a computer outside the sender's control",
      "When the addressee opens it and reads its full contents"
    ],
    "answer": "When it enters a computer outside the sender's control",
    "explanation": "Dispatch occurs when the record **enters a computer outside the sender's control**."
  },
  {
    "question": "The rights of a phonogram maker in its recordings and of a broadcaster in its television shows are included under which form of protection?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Copyright",
      "Patent",
      "Industrial design",
      "Geographical indication"
    ],
    "answer": "Copyright",
    "explanation": "**Copyright** includes performers' rights in performances, phonogram makers' rights in recordings and broadcasters' rights in their programmes."
  },
  {
    "question": "Why is a purely functional product, one that is useful for doing work, outside the scope of copyright?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Copyright needs non-utilitarian expression; useful products fall under patents",
      "Copyright covers only secrets; useful products must be kept confidential",
      "Copyright applies only to signs; useful products fall under trademarks",
      "Copyright needs a place of origin; useful products have no such link"
    ],
    "answer": "Copyright needs non-utilitarian expression; useful products fall under patents",
    "explanation": "Copyrightable expression must be **non-utilitarian or non-functional**; utilitarian products come under patent law."
  },
  {
    "question": "Which feature of a patent contrasts with the nature of a trade secret?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Technical information about the invention is published",
      "The protection covers only the appearance of a product",
      "The protection covers signs linked to a place of origin",
      "The protected knowledge has to be kept confidential"
    ],
    "answer": "Technical information about the invention is published",
    "explanation": "A patent involves making **technical information publicly available** in the patent document, whereas trade secrets are rights over confidential knowledge."
  },
  {
    "question": "A variety of tea has a reputation that is essentially due to the hill region where it is grown, and a sign naming the region is applied to its packets. Which form of IP is this sign?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Patent",
      "Industrial design",
      "Geographical indication",
      "Trade secret"
    ],
    "answer": "Geographical indication",
    "explanation": "A **geographical indication** is a sign on goods whose qualities or reputation are fundamentally due to their place of origin."
  },
  {
    "question": "Which reply challenges the argument that information cannot be owned because it cannot be physically possessed?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Abstract objects are able to act causally upon material ones",
      "Information can in fact be held physically like any other object",
      "The core of ownership may be power to exclude, not possession",
      "Ownership applies only to things that are used up by being used"
    ],
    "answer": "The core of ownership may be power to exclude, not possession",
    "explanation": "One objection is that ownership may consist in **the ability to prohibit others** from certain actions rather than in physical control."
  },
  {
    "question": "Which set names moral justifications that have been proposed for intellectual property?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Contractual, religious and customary",
      "Prescriptive, adjudicative and enforcement",
      "Personality-based, utilitarian and Lockean",
      "Legal, market-based and architectural"
    ],
    "answer": "Personality-based, utilitarian and Lockean",
    "explanation": "The moral justifications proposed include **personality-based, utilitarian and Lockean** ones."
  },
  {
    "question": "Which statement correctly contrasts copyright with most other intellectual property rights in terms of geographical reach?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Copyright applies only in WTO members, while the others apply only in Berne Convention countries",
      "Copyright and the other rights are both valid only in the country where a form was first filed",
      "Copyright is limited to the country of creation, while the others apply at once in all countries",
      "Copyright is available at once in Berne Convention countries, while the others are generally territorial"
    ],
    "answer": "Copyright is available at once in Berne Convention countries, while the others are generally territorial",
    "explanation": "Most IPR are **territorial** rights that may differ between countries; copyright is the exception, being immediately available in Berne Convention countries."
  },
  {
    "question": "A firm holds a patent, a registered trade mark, a copyright in its manual and a trade secret formula. Which pair does NOT have to be renewed on a regular basis?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The registered trade mark and the copyright",
      "The copyright and the trade secret",
      "The patent and the trade secret",
      "The patent and the registered trade mark"
    ],
    "answer": "The copyright and the trade secret",
    "explanation": "All intellectual property rights **except copyrights and trade secrets** must be renewed regularly."
  },
  {
    "question": "Under the TRIPS Agreement, a government wishes to force a company to license its registered trade mark to a rival manufacturer. What is the position?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Compulsory licensing of trade marks is not permissible",
      "It is permitted if the rival pays a royalty fixed by the government",
      "It is permitted once the first registration period has ended",
      "It is permitted only when the mark has never been renewed"
    ],
    "answer": "Compulsory licensing of trade marks is not permissible",
    "explanation": "The Agreement states that trade marks **cannot be licensed on a compulsory basis**."
  },
  {
    "question": "How does the TRIPS Agreement treat the duration of trade mark registration?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each term is at least seven years, and renewal can continue indefinitely",
      "One term of twenty years applies, after which the mark becomes public",
      "Each term is at most seven years, and only one renewal is allowed",
      "The registration lasts for the owner's lifetime and needs no renewal"
    ],
    "answer": "Each term is at least seven years, and renewal can continue indefinitely",
    "explanation": "Original registration and every renewal run for **not less than seven years**, and the registration is renewable forever."
  },
  {
    "question": "An engineer builds a new machine that is unlike anything disclosed before, but it has no practical application. Can it be patented?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Yes, because novelty alone is always enough for an invention to be patented",
      "No, because machines are protected only as industrial designs",
      "Yes, because every new machine is automatically protected once built",
      "No, because patents are granted only to inventions with a practical application"
    ],
    "answer": "No, because patents are granted only to inventions with a practical application",
    "explanation": "Patents are granted only to inventions that have a **practical application**; novelty alone is not enough."
  },
  {
    "question": "A furniture maker creates a chair with a distinctive shape and wants to stop others from selling chairs that copy its appearance. Which right fits best?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Patent",
      "Geographical indication",
      "Industrial design right",
      "Trade secret"
    ],
    "answer": "Industrial design right",
    "explanation": "**Industrial design rights** safeguard the appearance of items, including products that stand out through a unique shape or pattern."
  },
  {
    "question": "How do strong intellectual property rights encourage further innovation?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Firms stop investing in research and compete mainly by cutting costs",
      "Competitors obtain new ideas cheaply and sell them at lower prices",
      "Innovators keep more of the returns and can reinvest them in later work",
      "Governments take over research so firms no longer carry any risk"
    ],
    "answer": "Innovators keep more of the returns and can reinvest them in later work",
    "explanation": "Strong IPR raise the **appropriability** of innovation returns, leaving innovators more resources for the next generation of creative work."
  },
  {
    "question": "A country requires foreign firms to hand over their technology rights as a condition for selling there, while demanding strong protection for its own firms abroad. What is this behaviour an example of?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Collective management of rights",
      "Fair use of intellectual property",
      "A national innovation system based on open trade",
      "Innovation mercantilism"
    ],
    "answer": "Innovation mercantilism",
    "explanation": "Forcing technology transfer and weakening foreign IP while expecting protection abroad is **innovation mercantilism**."
  },
  {
    "question": "Meena buys a printed copy of a novel from a bookshop. What does this purchase show about ownership?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The copyright ends for every copy that has been sold to a reader",
      "Owning the physical book differs from owning the copyright embodied in it",
      "The author keeps ownership of the paper copy as well as the copyright",
      "Buying the book transfers the copyright in the novel to her"
    ],
    "answer": "Owning the physical book differs from owning the copyright embodied in it",
    "explanation": "Ownership of a **physical object** is different from ownership of the copyright embodied in it."
  },
  {
    "question": "An employee of a software company writes a new scheduling module during her period of employment, and her agreement contains no special exception. Who, as a basic rule, owns the IP?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The employee who wrote the module",
      "The first customer who uses the module",
      "No one until the module is published",
      "The company that employs her"
    ],
    "answer": "The company that employs her",
    "explanation": "The basic norm is that IP developed by **employees** while employed belongs to the corporation."
  },
  {
    "question": "How do IP laws differ from the contracts commonly used to do business?",
    "codeBlock": "",
    "language": "",
    "options": [
      "They are not consensual and can bind people with no link to the owner",
      "They are private promises that courts have no power to enforce",
      "They apply only after both parties agree to the terms in writing",
      "They bind only the people who have signed an agreement with the owner"
    ],
    "answer": "They are not consensual and can bind people with no link to the owner",
    "explanation": "IP laws are **not consensual**: they can bind even people who have no relationship with the IP owner."
  },
  {
    "question": "Who is expected to take the first step in enforcing an intellectual property right, and why?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The police, because every infringement is a crime against the state",
      "The customs authority, because IPRs are public rights",
      "The harmed right owner, because IPRs are private rights",
      "The WTO, because TRIPS places all enforcement in its own hands"
    ],
    "answer": "The harmed right owner, because IPRs are private rights",
    "explanation": "Because **IPRs are private rights**, the owner who is harmed must monitor for violations and seek redress."
  },
  {
    "question": "A right owner suspects that a small trader is unknowingly infringing his mark. What is usually the preferable first step, and what risk must he watch?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A polite approach, bearing in mind that a wrongful warning may make him liable for damages",
      "Immediate arbitration, which bars him from ever going to court afterwards",
      "A criminal complaint, bearing in mind that the trader may later ask for discovery",
      "A polite approach, which carries no risk even if no infringement can be proved"
    ],
    "answer": "A polite approach, bearing in mind that a wrongful warning may make him liable for damages",
    "explanation": "An amicable approach is often preferable, but if infringement is not established the plaintiff may be **liable for the wrongful warning**."
  },
  {
    "question": "How does the standard of proof differ between civil and criminal proceedings for IP infringement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Both kinds of case use preponderance of evidence, but only criminal cases allow discovery",
      "Civil cases use preponderance of evidence; criminal cases need proof beyond reasonable doubt",
      "Both kinds of case need proof beyond reasonable doubt, but only civil cases allow prison",
      "Civil cases need proof beyond reasonable doubt; criminal cases use preponderance of evidence"
    ],
    "answer": "Civil cases use preponderance of evidence; criminal cases need proof beyond reasonable doubt",
    "explanation": "A civil case may be decided on a **preponderance of the evidence**, while criminal guilt must be proven **beyond a reasonable doubt**."
  },
  {
    "question": "In which circumstances are criminal legal processes frequently used against infringement?",
    "codeBlock": "",
    "language": "",
    "options": [
      "When the owner wants an interim order before the trial begins",
      "When the violation is accidental and affects only one copy",
      "When the owner needs discovery to extract information from the defendant",
      "When the violation is serious, intentional and large in scale"
    ],
    "answer": "When the violation is serious, intentional and large in scale",
    "explanation": "Criminal processes are frequently used for **serious, intentional, large-scale** violation; interim orders and discovery belong to civil trials."
  },
  {
    "question": "A workshop makes lower-quality copies of a well-known brand's chargers and sells them to profit from the genuine product's market value. What is this called?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Laches",
      "Collateral use",
      "Fair use",
      "Counterfeiting"
    ],
    "answer": "Counterfeiting",
    "explanation": "**Counterfeiting** is replicating or emulating genuine items, usually at lower quality, to profit from their market worth."
  },
  {
    "question": "A trader sued for copying a poster for sale says he did not know it was protected and copied it by mistake. How is this defence likely to fare?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It turns the claim into one of trademark estoppel",
      "It succeeds if he continues selling the poster at a lower price",
      "It succeeds fully, since unintentional copying is never infringement",
      "It is usually not viable where the copyrighted work was used commercially"
    ],
    "answer": "It is usually not viable where the copyrighted work was used commercially",
    "explanation": "The **accident** (innocent infringement) defence is in most cases not viable for commercial use of a copyrighted work."
  },
  {
    "question": "A teacher reproduces a short part of a copyrighted work to teach and criticise it in class, and is sued. Which defence is most relevant?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Statute of limitations",
      "Doctrine of laches",
      "Fair use doctrine",
      "Repair defence"
    ],
    "answer": "Fair use doctrine",
    "explanation": "**Fair use** covers review or criticism and academic use such as teaching and research."
  },
  {
    "question": "What must be true for the doctrine of laches to bar a trademark claim?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Passage of time and other circumstances have caused prejudice to the defendant",
      "The defendant has used the mark only in a parody of the plaintiff",
      "The defendant has named the trademarked item as a component of a larger product",
      "The plaintiff's own conduct was so wrongful that the public interest requires punishment"
    ],
    "answer": "Passage of time and other circumstances have caused prejudice to the defendant",
    "explanation": "**Laches** combines the passage of time and other circumstances that prejudice the defendant, barring the claim in a court of equity."
  },
  {
    "question": "A computer assembler states truthfully that its machine contains a processor, naming the processor by its registered mark, without suggesting that the mark owner markets the machine. Which defence supports this?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Collateral use",
      "Doctrine of laches",
      "Unclean hands",
      "Repair defence"
    ],
    "answer": "Collateral use",
    "explanation": "**Collateral use** allows identifying a registered item as a component of a more complex product, provided the public is not misled."
  },
  {
    "question": "Copyright is often compared to a bundle of sticks. What does this comparison show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Each right can be kept or transferred separately or together with others",
      "The rights weaken one by one as more people view the work",
      "Each copy of a work carries a separate copyright of its own",
      "All rights must be transferred together to a single person or not at all"
    ],
    "answer": "Each right can be kept or transferred separately or together with others",
    "explanation": "Each **stick** is one right that the owner may keep, transfer individually, or transfer collectively."
  },
  {
    "question": "What is the basic goal of copyright?",
    "codeBlock": "",
    "language": "",
    "options": [
      "To keep the commercially valuable information of a firm undisclosed",
      "To oblige every creator to release each work to the public without payment",
      "To protect the novel products and processes that have industrial uses",
      "To encourage and reward authors to create works that the public can enjoy"
    ],
    "answer": "To encourage and reward authors to create works that the public can enjoy",
    "explanation": "Copyright aims to **encourage and compensate authors** by giving property rights and making works available to the public."
  },
  {
    "question": "A poet writes a collection of poems and decides never to publish or share it. A reader claims that copyright law obliges her to make it available. Which response is correct?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A creator has no duty to make a copyrighted work available",
      "A creator must publish the work once it has been completed",
      "A creator loses the copyright unless the work is distributed",
      "A creator must license the work to anyone who asks for it"
    ],
    "answer": "A creator has no duty to make a copyrighted work available",
    "explanation": "Although copyright is meant to benefit the public, **creators are under no duty** to make their works available."
  },
  {
    "question": "What does the originality requirement for copyright demand of a work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Registration before any other similar work has been published",
      "A practical application that is useful in some industry",
      "Independent creation showing a minimal level of ingenuity",
      "Novelty and uniqueness to the standard required by patent law"
    ],
    "answer": "Independent creation showing a minimal level of ingenuity",
    "explanation": "Originality means the work was **independently created** with minimal ingenuity; it need not be novel as under patent law."
  },
  {
    "question": "A musician improvises a tune on stage; it is never written down or recorded. Which requirement for copyright protection is not met?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Novelty to the standard required for a patent",
      "Written assignment signed by the author",
      "Fixation in a physical medium of expression",
      "Registration of the work as an industrial design"
    ],
    "answer": "Fixation in a physical medium of expression",
    "explanation": "A work must be **fixed** in a physical medium, stable enough to be observed or reproduced for more than a brief period."
  },
  {
    "question": "An author grants a firm only the right to publish and sell her book. How is this arrangement classified?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A full copyright transfer to the firm",
      "A revocation of the author's copyright",
      "A transfer of copyright by operation of law",
      "A publishing right, not a copyright transfer"
    ],
    "answer": "A publishing right, not a copyright transfer",
    "explanation": "A simple grant of the right to **sell and publish** is a publishing right, not a transfer of copyright."
  },
  {
    "question": "After an owner assigns only some of the rights in a work, who is treated as the copyright owner of the rights that were not assigned?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The copyright society",
      "The Appellate Board",
      "The assignee",
      "The assignor"
    ],
    "answer": "The assignor",
    "explanation": "The assignee owns the assigned rights, while for **unassigned rights** the assignor is still recognised as owner."
  },
  {
    "question": "A songwriter tells a producer over the phone that the copyright in a song is now the producer's. No document is signed. What is the status of the assignment under Section 19?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It is invalid, as songs pass only by operation of law",
      "It is invalid, as it must be in writing and signed",
      "It is valid, if the producer has already paid a royalty",
      "It is valid, as the author's spoken consent suffices"
    ],
    "answer": "It is invalid, as it must be in writing and signed",
    "explanation": "Section 19 makes an assignment legitimate only if it is **written and signed** by the assignor or a duly authorised agent."
  },
  {
    "question": "If a copyright assignment does not specify its territorial scope, where does it apply?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Throughout all WTO member nations",
      "In all Berne Convention countries",
      "Only in the author's home state",
      "Across India"
    ],
    "answer": "Across India",
    "explanation": "When the regional scope is not specified, the transfer is applied **across India**."
  },
  {
    "question": "An assignee fails to make adequate use of the rights assigned to him, through no act or error of the assignor. What may happen after the assignor complains?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The rights pass to a copyright society for public use",
      "The transfer ends automatically without any complaint or inquiry",
      "The Board may revoke the transfer after holding an inquiry",
      "The assignee gains the remaining unassigned rights as well"
    ],
    "answer": "The Board may revoke the transfer after holding an inquiry",
    "explanation": "Under Section 19(a), the **Board may revoke** the assignment after a complaint and such inquiry as it deems necessary."
  },
  {
    "question": "What happens to a copyright if its owner dies without leaving a will?",
    "codeBlock": "",
    "language": "",
    "options": [
      "It passes to the personal representative with the estate",
      "It passes to the copyright society to which the owner belonged",
      "It enters the public domain on the day of the owner's death",
      "It passes to the publisher who last sold copies of the work"
    ],
    "answer": "It passes to the personal representative with the estate",
    "explanation": "By **operation of law** (Section 20), the copyright goes to the personal representative as part of the estate."
  },
  {
    "question": "What can a licensor do with intellectual property that an owner of a single physical item such as a car cannot do through a lease?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Charge a fee to the person who is allowed to use it",
      "Limit the period for which another person may use it",
      "License it to many users in many places at once",
      "Set terms and conditions on how it may be used"
    ],
    "answer": "License it to many users in many places at once",
    "explanation": "Unlike tangible property, IP can be licensed to **multiple users in various locations simultaneously**."
  },
  {
    "question": "Why is a trade secret audit particularly needed when patents and know-how are licensed together as a package?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Know-how is registered publicly, but patents are kept hidden within the firm",
      "Know-how expires after twenty years, while patents never expire",
      "Patents are easy to track, but some know-how is not and must be inventoried",
      "Patents cannot be licensed until every trade secret has been published"
    ],
    "answer": "Patents are easy to track, but some know-how is not and must be inventoried",
    "explanation": "Patents are usually easy to find, whereas certain **know-how** is not, so the audit inventories the trade secrets involved."
  },
  {
    "question": "Before talks on licensing its process, a firm lets a possible partner see some sensitive details. Which precaution is most typical?",
    "codeBlock": "",
    "language": "",
    "options": [
      "A stand-alone non-disclosure agreement signed ahead of the licence discussions",
      "A copyright assignment that hands the partner ownership of the details",
      "A patent application that publishes the details before talks begin",
      "A confidentiality promise added only after the final licence has been signed"
    ],
    "answer": "A stand-alone non-disclosure agreement signed ahead of the licence discussions",
    "explanation": "An **NDA** is the typical precaution; as a separate document before negotiations, it keeps protecting the information even if talks fail."
  },
  {
    "question": "What is the \"black box dilemma\" in trade secret licensing?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The licensor cannot find which patents it holds, and the licensee cannot pay the fee",
      "The court cannot read the agreement, and the parties cannot amend it",
      "The licensee wants exclusive rights, and the licensor wants to sell the secret outright",
      "The owner is wary of revealing the secret, and the licensee is wary of buying it unseen"
    ],
    "answer": "The owner is wary of revealing the secret, and the licensee is wary of buying it unseen",
    "explanation": "The owner cannot **let the cat out of the bag**, while the licensee does not want to buy a **pig in a poke**."
  },
  {
    "question": "For what term is an industrial design right granted?",
    "codeBlock": "",
    "language": "",
    "options": [
      "The owner's life and fifty years more",
      "Ten to twenty-five years",
      "Seven years, renewable without limit",
      "Twenty years from the date of filing"
    ],
    "answer": "Ten to twenty-five years",
    "explanation": "An industrial design right is granted for a term of **ten to twenty-five years**."
  },
  {
    "question": "Why can royalty plans for trade secrets be far more flexible than those for other categories of intellectual property?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Patent law sets the payment criteria once the secret is filed",
      "A government office fixes one common rate for every secret",
      "Trade secret licences are never allowed to involve payment",
      "Contract law lets the parties build their own payment criteria"
    ],
    "answer": "Contract law lets the parties build their own payment criteria",
    "explanation": "Contract law governs these royalties, and **freedom of contract** lets the parties build the criteria for payment."
  },
  {
    "question": "What is the core claim of the critique that \"information is not property\"?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Only governments may own intangible works",
      "Information is too cheap to deserve protection",
      "Abstract objects cannot be possessed or owned",
      "Information is used up once a person reads it"
    ],
    "answer": "Abstract objects cannot be possessed or owned",
    "explanation": "Critics argue that **abstract items** cannot causally interact with material objects and hence cannot be owned or possessed."
  },
  {
    "question": "The IT Act was substantially revised in 2008. Which of the following was NOT new work of that revision, because the original Act of 2000 had already set out to do it?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Taking up concerns of data protection and privacy",
      "Bringing electronic signatures into the statute",
      "Dealing with the use of digital media for terrorism",
      "Giving legal recognition to electronic commerce"
    ],
    "answer": "Giving legal recognition to electronic commerce",
    "explanation": "Legal recognition of **electronic commerce** was the purpose of the original 2000 Act; the others were addressed by the 2008 revision."
  },
  {
    "question": "A hostile attack gets past the outer defences of an application, yet the application goes on working correctly while the attack is still in progress. Which capability of securely engineered software does this show?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Ability to prevent attacks",
      "Ability to detect attacks",
      "Ability to recover from attacks",
      "Ability to withstand attacks"
    ],
    "answer": "Ability to withstand attacks",
    "explanation": "Continuing to work while under attack is **withstanding** it; recovery comes after harm or disruption."
  },
  {
    "question": "A cybersecurity lawyer helps to direct a company's risk assessment so that the company's possible liabilities are reduced. Which part of the lawyer's portfolio is mainly at work?",
    "codeBlock": "",
    "language": "",
    "options": [
      "Thorough knowledge of the litigation landscape",
      "Understanding of how government bodies work",
      "Understanding of the client's internal practices",
      "Knowledge of international laws and treaties"
    ],
    "answer": "Understanding of the client's internal practices",
    "explanation": "Helping with the **risk assessment** falls under the client's **internal practices**."
  }
];
