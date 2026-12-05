import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Digitally Signed Contracts and E-Billing at Narmada Power Distribution",
    "description": "Narmada Power Distribution Ltd. supplies electricity to about 380,000 households and 2,400 commercial clients across one large state. Every customer receives a monthly bill, so the company produces a high volume of recurring bills.\n\n**Contracts.** Supply contracts for commercial clients are printed, couriered to clients in distant districts, signed and couriered back. A contract often takes three weeks to complete, and last year a client claimed that the copy held by Narmada had been edited after signing. Narmada plans to adopt a digital signature platform that works with a certificate authority. Clients will receive contracts by email and sign them online; signed files will be shared with auditors and opened on tablets in district offices.\n\n**Billing.** Most households still receive paper bills by post and many pay by check. Payments arrive late, the call centre is busy with billing questions, and the finance head wants faster cash flow. A survey shows that around 70% of customers already use online banking and are willing to use electronic services. The marketing team wants to use bills to promote new tariff plans and energy-saving products. The board has three EBPP options:\n\n- **Option A**: build Narmada's own billing website where customers view and pay bills.\n- **Option B**: work with three partner banks that show a summary of the bill in their online banking pages, with a link back to Narmada's website for the details.\n- **Option C**: distribute bills to many sites at once: partner banks, existing consolidators and consumer portals.\n\nThe board has asked for advice on both projects.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "A commercial client of Narmada receives a supply contract by email that needs to be signed. What must the client do before signing it online?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Enrol with a customer service provider (CSP) for e-billing",
          "Print it, sign it by hand and upload a scanned copy",
          "Authenticate according to the certificate authority's rules",
          "Obtain a PGP certificate signed by other trusted users"
        ],
        "answer": "Authenticate according to the certificate authority's rules",
        "explanation": "When a document needing signature arrives by email, the signer must first **authenticate according to the Certificate Authority's rules** and then sign the document online using a form."
      },
      {
        "question": "Narmada's signed contracts are forwarded to auditors and opened on tablets in district offices. Why does the digital signature remain usable on all these devices?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A bill consolidator stores the signature on its website",
          "The certificate authority sends the signature to each device",
          "The signature is included in the file and travels with it",
          "Each device re-signs the file with its own private key"
        ],
        "answer": "The signature is included in the file and travels with it",
        "explanation": "Because the digital signature is **included in the file**, it can be used on any device and wherever the information is transferred."
      },
      {
        "question": "Under Option B, customers see a summary of Narmada's bill in their online banking page and follow a link to Narmada's website for the details. Which EBPP model does Option B follow?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Thick consolidator model",
          "Biller-direct model",
          "Thin consolidator model",
          "Syndication model"
        ],
        "answer": "Thin consolidator model",
        "explanation": "The **thin** consolidation model serves only summary data and links back to the biller's website for specifics. The thick model would show comprehensive bill data on the consolidator's site."
      },
      {
        "question": "Narmada's finance head expects EBPP to improve cash flow. Which fact supports this expectation?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Paper checks clear faster when the bill itself is sent by email",
          "Partner banks advance the bill amount before customers have paid",
          "Customers pay a monthly subscription for each bill presented online",
          "Online payments arrive 3 to 12 days sooner than with mailed paper bills"
        ],
        "answer": "Online payments arrive 3 to 12 days sooner than with mailed paper bills",
        "explanation": "With online billing, payments are received **3 to 12 days faster** than with paper bills sent by ordinary mail, which enhances cash flow, on top of lower postage and processing costs."
      },
      {
        "question": "Why is Option A, the biller-direct model, practical for Narmada although it would not be for a small local business?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Narmada need not integrate billing software with payment services",
          "Narmada's bills will be shown on many portals at the same time",
          "Narmada has many recurring bills and customers ready for e-services",
          "Narmada can hand all customer contact over to BSPs and CSPs"
        ],
        "answer": "Narmada has many recurring bills and customers ready for e-services",
        "explanation": "The **direct model** is only practical for big businesses with a **sufficient volume of recurring bills** and a clientele prepared to use electronic services, which together justify the investment in internal bill presentment systems."
      }
    ],
    "briefs": [
      {
        "question": "Recommend which EBPP option (A, B, C or a combination) Narmada should adopt. Compare the three options using the features of the direct, consolidator and syndication models, and justify your recommendation with the facts of the case.",
        "answer": "Narmada must choose how to present and collect its monthly bills electronically. Its three options match the three main EBPP models: **direct**, **consolidator** and **syndication**.\n\n### Option A: biller-direct model\nCustomers present and pay bills online straight from the biller, which hosts its own website and converts its billing data. Vendors' billing software must be integrated with third-party payment services, though service bureaus can be used to outsource this work.\n- **For Narmada**: direct billing keeps it in touch with customers and offers cross-selling and advertising without a middleman, which suits the marketing team's tariff and energy-saving promotions. It also avoids third-party fees.\n- **Feasibility**: the direct model is practical only for big businesses with enough recurring bills and customers ready for e-services. Narmada has 380,000 monthly household bills and about 70% of customers use online banking, so it qualifies.\n\n### Option B: thin consolidator model\nA consolidator offers one site for bills from many billers, meeting the B2C need for a single point of access. In the thin version only summary data is shown, with a link back to the biller's site.\n- **For Narmada**: customers can pay inside the bank pages they already use, while details and promotions still appear on Narmada's site. Banks are keen partners because they see EBPP as a sticky application.\n- **Risk avoided**: a thick model would cede control to BSPs and CSPs and lose much customer interaction.\n\n### Option C: syndication model\nBills go to many distribution sites: consolidators, CSPs, consumer portals and online banking websites. This gives the best chance of reaching the largest group of payers.\n- **For Narmada**: wide reach, but more channels to manage.\n\n| Option | Reach | Customer contact | Effort |\n|---|---|---|---|\n| A Direct | Own customers who visit | Highest | Own infrastructure |\n| B Thin consolidator | Bank users | Kept via link-back | Moderate |\n| C Syndication | Largest | Spread across sites | Highest coordination |\n\n### Recommendation\nAdopt **Option A combined with Option B**. A company's offerings may include elements of both the direct and consolidator models. The direct site keeps marketing and customer contact, while thin consolidation through partner banks serves the many online-banking customers. Option C can be added later if reach becomes the priority.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Explain to Narmada's commercial clients how their supply contracts will be digitally signed, transmitted and checked. Show how this process would settle a claim like last year's, that a contract was edited after signing.",
        "answer": "Narmada's commercial clients currently sign paper contracts that are couriered back and forth, and one client claimed a stored copy had been edited. A **digital signature** uses mathematics to show that a document is legitimate: it verifies that the data came from the signer and was not altered while being sent.\n\n### Creating the signature\nNarmada's platform works with a **certificate authority (CA)** to provide reliable digital certificates. The information a client must supply depends on that CA. When a contract arrives by email, the client first **authenticates according to the CA's rules** and then signs online using a form. Signers may receive PINs, passwords and other credentials to verify their identity.\n\n### Transmitting and checking the signature\n1. The sender selects the contract in the document platform.\n2. The sender's computer calculates the unique **hash value** of the file content.\n3. The hash is encrypted with the **sender's private key** to produce the digital signature.\n4. The original file and its digital signature are sent to the recipient.\n5. The recipient's document programme detects the digitally signed file.\n6. The recipient's computer uses the **sender's public key** to decipher the signature.\n7. It then calculates the hash of the received file and compares it with the sender's hash.\n\nIf the two hashes match, the contract has not been altered and the sender is verified.\n\n### Settling a claim of editing\n- A hash is specific to the document, so **any change produces an entirely new hash**. An edited contract would fail the comparison, and an unchanged one would pass.\n- **Time stamping** records the date and time of the signature, creating a record of the document and reducing the risk of tampering or fraud.\n- Signed documents show their status and give an **audit trail**, and time stamping and archiving make audit and compliance simpler.\n\n### Benefits for clients\nContracts can be signed from any location instead of waiting three weeks for couriers, and the signature, embedded in the file, stays valid wherever it is sent.\n\nDigital signing therefore makes Narmada's contracts faster to complete and gives both parties a verifiable record that the content has not changed.",
        "codeBlock": "",
        "language": ""
      }
    ]
  },
  {
    "title": "Learning from Alipay and WeChat Pay Before Launching a Mobile Wallet",
    "description": "Lumina Wallet is a small start-up that plans to launch a mobile payment app in several Asian cities and later abroad. Before writing its business plan, the founders ask a team of BCA interns to study how Alipay and WeChat Pay came to dominate mobile payments in China.\n\nThe interns collect the following facts. In 2021 China was expected to account for more than 58% of the world's proximity mobile payment users, over 680 million people, while China has only 0.31 credit cards per person against 2.5 in the United States. Alibaba set up Alipay in 2004 because buyers and sellers on its platforms did not trust each other; Alipay works as an escrow system. By March 2020 Alipay had 1.3 billion users and had added a money market fund, three lending products and an AI-powered risk engine. WeChat Pay grew out of Tencent's WeChat messaging app, which offers social networking, bill payment, travel booking, online banking and a popular \"red packet\" feature for sending money to friends. WeChat Pay has exclusive partnerships with Chinese services and, with Travelex, a cross-border payment scheme for Chinese tourists in the US.\n\nThe interns also note the limits. Customers in Europe and the US trust their credit cards and are reluctant to give them up. In Hong Kong more than 99% of people use the Octopus stored value card. In China, the People's Bank of China asked for an antitrust inquiry into both services in July 2020 and has created its own digital currency, DCEP.\n\nLumina's founders want to know which of these lessons apply to a newcomer with limited funds.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "Alipay was created because buyers and sellers on Alibaba's platforms did not trust each other. How does its escrow design address this problem?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It sends the money in virtual packets to a group chat",
          "It scores each seller's credit before allowing any listing",
          "It holds the money until both parties consent to the transaction",
          "It replaces each buyer's credit card with a stored value card"
        ],
        "answer": "It holds the money until both parties consent to the transaction",
        "explanation": "As an **escrow-based system**, Alipay holds the money being transferred until the transaction has the **full consent of both parties**, which helped Alibaba win customers' trust."
      },
      {
        "question": "Lumina wants to count only proximity mobile payments in its market research. Which transaction qualifies?",
        "codeBlock": "",
        "language": "",
        "options": [
          "A shopper orders a book on a website using a saved credit card",
          "A shopper pays an electricity bill on the biller's website",
          "A shopper sends rent money to a landlord from a mobile app",
          "A shopper pays for coffee by scanning a QR code at the counter"
        ],
        "answer": "A shopper pays for coffee by scanning a QR code at the counter",
        "explanation": "**Proximity mobile payments** happen at the **point of sale**, where the customer pays with a phone using NFC, QR codes, Bluetooth or similar technology. Remote app transfers and website purchases are not at the point of sale."
      },
      {
        "question": "Lumina is deciding whether to add fingerprint or face login for payments. Why has biometric authentication driven mobile payment growth in many nations?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It lowers identity theft and speeds up point-of-sale payments",
          "It lets payments work without any phone or network connection",
          "It removes the need for merchants to accept QR codes",
          "It allows users to divide money into packets for friends"
        ],
        "answer": "It lowers identity theft and speeds up point-of-sale payments",
        "explanation": "**Biometric authentication** significantly lowers the likelihood of **identity theft** and **speeds up transaction times** at the point of sale, which made it a major driver of mobile payment growth."
      },
      {
        "question": "Lumina wants a feature that encourages users to send money to one another. Which WeChat feature was a key factor in the growth of mobile person-to-person (P2P) transactions in China?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The Yu'e Bao money market fund",
          "The Huabei interest-free credit loan",
          "The red packet (hongbao) feature",
          "The Travelex cross-border scheme"
        ],
        "answer": "The red packet (hongbao) feature",
        "explanation": "WeChat's **red packet** feature lets users split a sum of money into virtual packets (hongbao) and send them to a group chat; it has been a key factor in the growth of **mobile P2P transactions**. Huabei and Yu'e Bao are Alipay financial products."
      },
      {
        "question": "A Chinese tourist shops at a large US store that takes part in the WeChat and Travelex scheme. How is the purchase paid for?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The tourist withdraws US dollars in cash from a WeChat Pay account",
          "The tourist's Chinese credit card is charged in US dollars",
          "The store converts WeChat Pay funds into its own loyalty points",
          "WeChat Pay funds create a US dollar digital gift card that is spent at once"
        ],
        "answer": "WeChat Pay funds create a US dollar digital gift card that is spent at once",
        "explanation": "Under **Travelex Pay**, funds in the tourist's WeChat Pay account create a **digital gift card in US dollars** that is promptly spent on the purchase, saving the tourist from carrying cash and from the high overseas fees of Chinese credit cards."
      }
    ],
    "briefs": [
      {
        "question": "Explain how Alipay and WeChat Pay use mobile payment as the entry point to a wider ecosystem of services. What does this suggest for Lumina's own revenue model?",
        "answer": "Neither Alipay nor WeChat Pay earns its strength from payments alone. In both cases the payment function is a doorway into a much larger set of services, and those services both earn money and keep users coming back to pay.\n\n### Alipay: from payments to financial products\n- Alipay's primary focus used to be payments, but mobile payment is now the **entry point** to a vast range of financial products, many more lucrative than the core payments business.\n- Users can invest in the **Yu'e Bao** money market fund, the world's largest of its kind, from the same app they use in restaurants and supermarkets.\n- Alipay provides loans through algorithmic evaluation. Its three lending options are the **Ant Micro Loan** for small enterprises, **JieBei** loans for high-credit consumers and **Huabei** for interest-free credit purchases.\n- Transaction data is used to judge a company's performance, market competition and the credit standing of its business partners, and the AI-powered risk engine has significantly cut fraud losses.\n\n### WeChat Pay: payments inside a daily-use app\n- WeChat Pay grew out of the WeChat messaging app, and payments are only a small part of its ecosystem.\n- WeChat offers social networking and can be used to pay parking fines, call an ambulance, pay bills, book train and air travel, reserve hotels, donate to charity and bank with WeBank.\n- This abundance of features makes WeChat indispensable, which makes users more likely to pay through it. The **red packet** feature drove P2P transfers.\n- Exclusive partnerships, such as with Didi Chuxing, and partners such as MeituanWaimai that stopped accepting Alipay, lock in payment volume.\n\n### Lessons for Lumina\n| Lesson | Evidence from the case |\n|---|---|\n| Payments alone are not enough | Google Pay is unlikely to succeed in China without a comparable ecosystem |\n| Add services users need daily | WeChat's many features raise payment use |\n| Use transaction data carefully | Both firms hold rich data on purchases, friends and credit scores |\n| Seek partnerships | Exclusive deals gave WeChat Pay ground against Alipay |\n\nFor Lumina, the case suggests building payment into services that people use every day, rather than offering a stand-alone payment tool.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Analyse the obstacles Alipay and WeChat Pay face, both from the Chinese government and in markets outside China. Recommend how Lumina should approach a market where credit cards or a stored value card are already entrenched.",
        "answer": "Even the two largest mobile payment platforms face limits. Their obstacles come from their own regulator at home and from established payment habits abroad, and both kinds matter for a newcomer such as Lumina.\n\n### Obstacles from the Chinese government\n1. **Antitrust inquiry** - in July 2020 the People's Bank of China (PBOC) asked the anti-monopoly commission to investigate both services, claiming they used their dominant positions to stifle competition.\n2. **New legislation** - in January 2021 the PBOC announced a strict antitrust law that would allow it to dissolve a non-bank entity such as Ant Financial or Tencent if it seriously impedes healthy growth of the payment sector.\n3. **State digital currency** - the PBOC created **Digital Currency Electronic Payment (DCEP)**, which it says is needed to compete with Alipay and WeChat Pay; conflict between them is likely to continue.\n\n### Obstacles outside China\n| Market | Obstacle |\n|---|---|\n| Europe and the US | Credit cards are widely accepted and trusted; customers will not give them up without a strong argument |\n| Hong Kong | Reliance on cash and credit cards, and the Octopus card used by more than 99% of people with 14 million daily transactions |\n\nTo cope, both firms first target Chinese tourists abroad, for example through WeChat's partnership with Japan's Line and the Travelex scheme in the US. Where they cannot expand directly, they may pursue strategic acquisitions, as Alipay and Ant Financial have begun to do.\n\n### Recommendations for Lumina\n- **Offer a clear reason to switch.** Western customers keep their credit cards unless given a strong argument, so Lumina must solve a real problem, such as the high overseas fees and cash carrying that Travelex Pay avoids.\n- **Match the incumbent first.** In Hong Kong a provider must be at least as competitive as Octopus, so Lumina should benchmark against it before entering.\n- **Start with a niche.** Serving travellers or partner merchants, as the Chinese firms did, is cheaper than a head-on launch.\n- **Plan for regulators.** The PBOC case shows that dominance attracts antitrust action, so growth plans should consider competition rules.\n\nLumina should therefore enter entrenched markets through a focused, clearly better offer rather than by trying to replace existing cards outright.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
