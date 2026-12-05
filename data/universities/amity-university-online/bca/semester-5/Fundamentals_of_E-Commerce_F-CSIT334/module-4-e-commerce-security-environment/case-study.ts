import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Staff Credentials Phished at the TradeNest Online Marketplace",
    "description": "TradeNest is a consumer-to-consumer marketplace where about 40 million registered users buy and sell second-hand goods. In early March, the security team notices an unauthorised database session on the main servers that is scanning the password files. An investigation later confirms that an unknown share of users' passwords and personal details (names, email addresses, postal addresses and dates of birth) has been copied.\n\nThe attackers got in with the login of a database administrator. Two weeks earlier she had received an email that looked like an internal IT notice, with the company logo, asking her to sign in to a \"security update\" page within the hour or lose access. The page looked like the staff portal, but its address differed from the real one by a single character. She entered her username and password. Staff accounts at TradeNest need only a password to log in, and the company has never run phishing-awareness sessions for employees.\n\nThe security team fears two follow-up threats. Many users use the same password on other websites. The attackers could also email users while posing as TradeNest, quote their real account details to look genuine, and ask them to \"confirm\" their credit card numbers.\n\nTradeNest's share price has fallen sharply since the breach became public, a rival marketplace is advertising itself as the safer choice, and the IT department is spending most of its time on damage control.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Which attack gave the criminals the administrator's login details at TradeNest?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Skimming",
          "Phishing",
          "Site cloning of a merchant checkout",
          "Cryptojacking"
        ],
        "answer": "Phishing",
        "explanation": "The administrator disclosed her password to a fake page posing as the company's own site, which is **phishing**: the attacker gets the password from someone who already knows it by pretending to be the original site."
      },
      {
        "question": "Which security measure would have stopped the attackers from logging in to TradeNest's database even after they had the administrator's password?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A longer password that is changed every three months",
          "Choosing the custom installation for all staff software",
          "A cardholder protection policy for TradeNest's customers",
          "Two-factor authentication requiring a physical item such as a USB key"
        ],
        "answer": "Two-factor authentication requiring a physical item such as a USB key",
        "explanation": "With **two-factor authentication** (\"what you know and what you have\"), staff cannot log in unless they have both the password and a physical item, so a stolen password alone is not enough."
      },
      {
        "question": "The phishing email gave the administrator one hour to sign in or lose access, and its link pointed to an address one character different from the real portal. Which two phishing warning signs did she miss?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A lottery prize and a request to reply with her password",
          "An urgent threat of consequences and a misspelt web address",
          "An offer that was too good to be true and an unknown sender",
          "An immediate pop-up and an attachment from an unknown sender"
        ],
        "answer": "An urgent threat of consequences and a misspelt web address",
        "explanation": "Scammers pressure victims to act **immediately** or face consequences such as losing access, and phishing sites use URLs with a **simple typo** to resemble the legitimate site."
      },
      {
        "question": "Why would follow-up emails sent by the attackers while posing as TradeNest be more convincing to users than ordinary phishing emails?",
        "codeBlock": "",
        "language": "",
        "options": [
          "They can quote valid account details that only TradeNest should know",
          "They contain offers that are too good to be true",
          "They are sent from inside TradeNest's own mail servers",
          "They use the same logo as every other phishing email"
        ],
        "answer": "They can quote valid account details that only TradeNest should know",
        "explanation": "Stolen user data lets the attackers present themselves as the site and **prove it with valid secret information** before asking for credit card numbers."
      },
      {
        "question": "Besides misuse of their TradeNest accounts, what further risk do users face now that their names, addresses and dates of birth have been stolen in the breach?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Cryptojacking, such as their computers mining cryptocurrency",
          "Identity fraud, such as loans or services obtained in their name",
          "Skimming, such as their cards being copied at shop terminals",
          "Cybervandalism, such as their own websites being defaced"
        ],
        "answer": "Identity fraud, such as loans or services obtained in their name",
        "explanation": "**Data breaches frequently result in identity fraud**: criminals use stolen personal information to get loans, buy goods or obtain services in the victim's name."
      }
    ],
    "briefs": [
      {
        "question": "Recommend the security measures TradeNest should introduce for its staff to prevent another breach of this kind. Justify each measure using the weaknesses shown in the case.",
        "answer": "The TradeNest breach began when one administrator gave her password to a phishing page, and that password alone was enough to open the database. Two essential security principles were missing: two-factor authentication for staff and ongoing staff awareness of phishing. The measures below address these gaps.\n\n### 1. Two-factor authentication for staff\nTwo-factor authentication combines \"what you know and what you have\". Staff cannot log in unless they have both the password and a physical item, such as a USB key or an asymmetric public key generator.\n- **Justification:** the attackers had only the password. With a second, physical factor, the phished password would not have opened the database session that scanned the password files.\n\n### 2. Regular phishing-awareness training\nStaff who understand the deception involved in phishing would not use default passwords and would recognise the difference between a legitimate company page and a phishing attempt. Training should teach the standard warning signs:\n\n| Warning sign | What staff should do |\n|---|---|\n| Urgent threats (account frozen, access lost) | Treat pressure to act immediately as suspicious |\n| Unusual sender | Hover over the sender's address to check it; call the department if unsure |\n| Hyperlinks and attachments | Type the address into the browser instead of clicking |\n| Misspelt web address | Check the URL for typos such as \"1\" changed to \"l\" |\n| Immediate pop-ups asking for passwords | Do not enter credentials |\n\n- **Justification:** the administrator ignored an urgent deadline and a URL one character different from the real portal, both of which are listed warning signs.\n\n### 3. Supporting technical measures\nStaff machines should use a phishing-detection browser and keep their security up to date, and staff should never reply to emails with personal details.\n- **Justification:** these controls give a second chance to catch a phishing page that an employee fails to spot.\n\n### Why act now\nPhishing works by getting someone who already knows a password to hand it over, often by pretending to be the original site. The defences must therefore be on the staff side: a second factor and trained employees.\n\nTwo-factor login removes the value of a stolen password, and training reduces the chance of the password being stolen in the first place.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain the consequences of the breach for TradeNest and for its users. Advise users on how to protect themselves from the follow-up attacks the security team fears.",
        "answer": "The breach copied an unknown share of 40 million users' passwords and personal details. Its effects reach beyond TradeNest's own servers, because the stolen data can be reused against users elsewhere.\n\n### Consequences for TradeNest\n1. **Damage control:** the IT department must spend time containing the breach and restoring trust instead of normal work.\n2. **Reputation:** the breach is a serious blow to TradeNest's reputation at a time of growing competition from comparable websites, which a rival is already exploiting.\n3. **Share price:** even if the stolen data has not yet been misused, the share price has fallen sharply.\n4. **Possible disruption:** hijacked user accounts could be used to disrupt the marketplace itself.\n\n### Consequences for users\n1. **Password reuse:** most people use the same password across many sites, so stolen TradeNest passwords may open users' accounts elsewhere.\n2. **Targeted phishing:** attackers can pose as TradeNest, prove it with valid secret information from the stolen data, and then ask for credit card numbers.\n3. **Identity fraud:** data breaches frequently result in identity fraud. Names, addresses and dates of birth can be used to obtain loans, buy goods or get mobile phone and utility services in the victim's name.\n\n### How users can protect themselves\n- **Change reused passwords** on every site where the TradeNest password was used.\n- **Never reply to emails with personal details**, even if the message quotes correct account data. If unsure, call the business.\n- **Do not click links or open attachments** in emails claiming to be from TradeNest; type the address into the browser.\n- **Check the sender and the web address**: hover over the sender's address and look for typos in URLs.\n- **Distrust urgency and pop-ups**: requests to act immediately or pop-ups asking for account and password are warning signs.\n- **Use two-factor authentication** and keep systems' security up to date.\n\n| Who | Main consequence | Key response |\n|---|---|---|\n| TradeNest | Reputation and share price loss | Damage control, staff controls |\n| Users | Reused passwords, phishing, identity fraud | Change passwords, verify every request |\n\nThe stolen data is most dangerous as material for convincing phishing, so users' best defence is to verify every request before acting on it.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Layer 7 Flood Takes a Payment Gateway Offline for a Day",
    "description": "TradeSwift is a multinational provider of e-commerce payment services used by several thousand online shops. On the first day of a festival sale, its checkout application suddenly slowed and then stopped responding, and for nearly a full day no merchant could complete a sale through it.\n\nThe network team first looked at bandwidth graphs and found them almost normal. Further analysis showed a layer 7 (application layer) attack: requests arrived over a small number of sessions, but each one asked the checkout application to generate large reports, run heavy database queries and process a lot of data. The servers were exhausted although the network was not saturated.\n\nWhile the security staff spent the day unblocking access and restoring the service, a separate log showed thousands of password guesses against the administrator accounts, which nobody noticed until the next morning. Two days later a message arrived demanding payment to prevent a \"much longer\" attack during the next sale.\n\nMerchants reported that shoppers who saw failed checkouts moved to competitors, and some said they would switch payment providers. The managing director compares the event to a crowd of time-wasters filling a shop so that genuine customers cannot see the goods and walk past to a less busy store. She has asked the security team to explain what kind of attack this was, why it happened, and what defences TradeSwift should put in place before the next sale.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "TradeSwift's attack overloaded the checkout application at layer 7. In which category of DDoS attack does it fall, and which is a typical example of that category?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Protocol attack, such as a SYN Flood",
          "Application layer attack, such as an HTTP Flood",
          "Protocol attack, such as a Ping of Death",
          "Volumetric attack, such as a UDP Flood"
        ],
        "answer": "Application layer attack, such as an HTTP Flood",
        "explanation": "Attacks on **layer 7**, where webpages are produced in response to user requests, are **application layer attacks**; HTTP Flood and attacks on DNS services are the examples given. SYN Flood and Ping of Death are protocol attacks."
      },
      {
        "question": "Why were TradeSwift's bandwidth graphs almost normal even though the checkout servers were exhausted?",
        "codeBlock": "",
        "language": "",
        "options": [
          "An application level DDoS needs few sessions, each asking the application to process a lot of data",
          "A network level DDoS hides its requests inside normal traffic, so bandwidth graphs cannot show it",
          "A protocol DDoS sends its traffic to a black hole, so the bandwidth graphs never record it",
          "A volumetric DDoS saturates the bandwidth only after the servers have already been exhausted"
        ],
        "answer": "An application level DDoS needs few sessions, each asking the application to process a lot of data",
        "explanation": "An **application level DDoS** can use a single session that asks the application to process a lot of data, so it consumes very little network resources, unlike a network level DDoS that hogs network access with many requests."
      },
      {
        "question": "The password guesses against TradeSwift's administrator accounts went unnoticed while staff restored the service. Which aim of a DDoS attack does this most clearly show?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Ideological",
          "Distraction",
          "Rate limiting",
          "Extortion"
        ],
        "answer": "Distraction",
        "explanation": "In a **distraction** attack, a more time-consuming attack such as brute-force cracking goes undetected while the security staff is busy unblocking access. This matches the DDoS smokescreening trend, in which DDoS diverts attention while data is stolen."
      },
      {
        "question": "No TradeSwift data was deleted during the attack. Why did merchants still threaten to switch providers?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The attackers altered orders during the outage, so goods were shipped to the wrong buyers",
          "Customers could not buy while the service was down, and the outage damaged its reputation",
          "The attack exposed TradeSwift's secret keys, so all stored payment data became readable",
          "Customer card numbers were copied by sniffers while the service was down and later sold"
        ],
        "answer": "Customers could not buy while the service was down, and the outage damaged its reputation",
        "explanation": "DoS and DDoS attacks do not delete data, but they **prevent customers from making purchases** while the site is offline, and the site's **reputation** suffers more the longer it stays down."
      }
    ],
    "briefs": [
      {
        "question": "Recommend DDoS mitigation measures that TradeSwift should adopt before its next sale. Explain blackhole routing, rate limiting, and blacklisting or whitelisting, and state the limits of each in this case.",
        "answer": "TradeSwift suffered an application layer (layer 7) DDoS attack. DDoS attacks come from various sources, which makes it difficult to distinguish malicious from benign traffic, so they are harder to prevent than a DoS from a single site. TradeSwift should therefore combine several mitigation strategies and adopt a DDoS defence layer in advance, since prevention is preferable to cure.\n\n### 1. Blackhole routing\nNetwork traffic is routed to a \"black hole\", where both malicious and non-malicious traffic is lost. It is helpful when a DDoS attack is under way and all traffic must be diverted.\n- **Limit for TradeSwift:** genuine merchants' checkout traffic is dropped too, so the service stays unavailable to real customers. It is an emergency measure, not a solution.\n\n### 2. Rate limiting\nRate limiting controls the rate of traffic sent or received by a network interface. It is effective at slowing web scrapers and brute-force login attempts.\n- **Use for TradeSwift:** it can slow the thousands of password guesses against the administrator accounts.\n- **Limit:** rate limiting alone is not likely to stop compound DDoS attacks, and a layer 7 attack may need only a few sessions that each ask for heavy processing.\n\n### 3. Blacklisting and whitelisting\n| Method | How it works | Fit for TradeSwift |\n|---|---|---|\n| Blacklisting | Blocks traffic from listed IP addresses, URLs or domain names and allows all others | Useful for known bad sources, but a botnet keeps sending from new machines |\n| Whitelisting | Allows only listed IP addresses, URLs or domain names to reach resources | Suits admin and partner interfaces with known addresses; not the public checkout, which serves unknown shoppers |\n\n### 4. A dedicated DDoS defence layer\nModern DDoS defence software can identify bad connections or requests and let only legitimate customers pass through. It does not need a fully devoted engineer and can connect to an e-commerce website with little effort, which suits TradeSwift before the next sale and the threatened \"much longer\" attack.\n\n### Recommendation\nTradeSwift should deploy a DDoS defence layer that filters bad requests, rate-limit login pages, whitelist administrative access, and keep blackhole routing only as a last resort.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Analyse the aims behind the attack on TradeSwift and the damage it caused. Use the shop analogy to explain the business impact, and explain why a DDoS attack should also trigger a check for data breaches.",
        "answer": "The attack on TradeSwift was a **DDoS attack**: many sources flooded its application until genuine merchants and shoppers could not use it. Such attacks threaten a system's functionality because they can shut it down, and the events at TradeSwift show three different aims.\n\n### Aims of the attack\n1. **Ideological:** to halt a website's operation. The day-long outage during a festival sale achieved this.\n2. **Distraction:** a more time-consuming attack, such as brute-force password cracking, can go undetected while security staff are busy unblocking access. The unnoticed password guesses on the administrator accounts fit this aim.\n3. **Extortion:** the attacker strikes a site for a short time and then sends a \"ransom note\" demanding payment to stop a much longer attack. The later message to TradeSwift is exactly this; DoS attackers often seek tens or hundreds of thousands of dollars.\n\n### The shop analogy\nIn brick-and-mortar terms, a DDoS is like a swarm of slackers occupying all the staff and packing the store to capacity, so real customers cannot see the goods. Worse, passers-by see how busy the shop is and decide to shop elsewhere. For TradeSwift this means:\n- **Lost sales:** customers cannot make purchases while the service is offline.\n- **Reputation damage:** the longer the site stays offline, the more harm its reputation suffers, which explains merchants threatening to switch providers.\n- **Damage without data loss:** the attack deleted no data and entered no protected server regions, yet it could still ruin the company's online presence.\n\n### Why check for breaches\nDDoS **smokescreening** is a growing trend: attackers use a DDoS to divert attention while they introduce malware or viruses or steal data. Neustar found that 90% of businesses facing a DDoS attack also disclosed some kind of breach or related activity. TradeSwift should therefore review its logs, reset the targeted administrator passwords and check for malware, not just restore the service.\n\n| Aim | Evidence at TradeSwift |\n|---|---|\n| Ideological | Checkout halted for a day |\n| Distraction | Password guesses unnoticed |\n| Extortion | Payment demand before next sale |\n\nA DDoS attack must be treated as a possible cover for a deeper intrusion, not only as an outage.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
