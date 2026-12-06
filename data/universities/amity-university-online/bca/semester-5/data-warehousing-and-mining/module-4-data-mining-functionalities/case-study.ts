import { CaseStudy } from '../../../../../../types';

export const case_study: CaseStudy[] = [
  {
    "title": "Recommending Programmes on the StreamNest Video Platform",
    "description": "StreamNest is a fictional regional video-streaming service with about 400,000 subscribers. Each subscriber has a profile that records the programmes they have watched and rated, for example reality shows, quiz shows and music talent contests. Subscribers currently see the same home page, and the product team has found that 60% of new subscribers stop watching within two months because they cannot find programmes they like.\n\nThe analytics team proposes a recommender system. Instead of describing every programme by genre and actors, it wants to use what other viewers with similar tastes have watched and liked. The team plans to treat each subscriber profile as one transaction and the well-rated and poorly-rated programmes in it as items, and to run the Apriori algorithm on the 400,000 profiles. The resulting association rules, with their support and confidence values, will be used to fill a programme similarity matrix. For example, if many viewers who rated the reality show 'Island Dare' highly also rated the talent show 'Voice of Tomorrow' highly, the rule linking them would get a high confidence, even though the two shows belong to different genres.\n\nThe team must decide how to configure Apriori, how to turn its output into recommendations, and how StreamNest's marketing department could use other data mining tasks, such as clustering and classification, on the same viewing data to plan promotions for different subscriber groups.",
    "codeBlock": "",
    "language": "",
    "mcq": [
      {
        "question": "StreamNest recommends programmes to a subscriber based on what other subscribers with similar tastes watched and liked. Which recommender approach is this?",
        "codeBlock": "",
        "language": "",
        "options": [
          "Collaborative filtering",
          "Content-based filtering",
          "Contextual outlier detection",
          "Attribute-oriented induction"
        ],
        "answer": "Collaborative filtering",
        "explanation": "**Collaborative filtering** examines a large amount of data on users' actions and preferences to forecast what a user will like from shared characteristics with other users, and Apriori is one strategy for it."
      },
      {
        "question": "After Apriori runs on the StreamNest profiles, which value from each rule should be entered in the programme similarity matrix?",
        "codeBlock": "",
        "language": "",
        "options": [
          "The genre code shared by the two programmes",
          "The confidence of the rule between two programmes",
          "The number of subscribers who never watched either programme",
          "The average rating of the more popular programme"
        ],
        "answer": "The confidence of the rule between two programmes",
        "explanation": "In the PVT approach the **confidence values** of the rules between programmes are used as similarity scores to fill the programme similarity matrix."
      },
      {
        "question": "How does Apriori build up the frequent sets of programmes from the StreamNest profiles?",
        "codeBlock": "",
        "language": "",
        "options": [
          "It extends frequent subsets one item at a time and tests the candidates against the data",
          "It moves programmes between a fixed number of groups until the groups stop changing",
          "It starts with all programmes in one set and splits it until each set has one item",
          "It divides the programme space into grid cells and counts profiles in each cell"
        ],
        "answer": "It extends frequent subsets one item at a time and tests the candidates against the data",
        "explanation": "Apriori follows a **bottom-up** approach: it extends frequent subsets one item at a time (candidate generation), tests the candidates against the data, and stops when no further successful extensions are found."
      },
      {
        "question": "Rules link 'Island Dare' to 'Voice of Tomorrow' and 'Voice of Tomorrow' to the quiz show 'Brain Ladder', but no direct rule links 'Island Dare' to 'Brain Ladder'. How can the system still recommend 'Brain Ladder' to fans of 'Island Dare'?",
        "codeBlock": "",
        "language": "",
        "options": [
          "By moving 'Brain Ladder' into the same genre as 'Island Dare'",
          "By lowering the confidence of every rule involving 'Island Dare'",
          "By treating 'Brain Ladder' as a global outlier among quiz shows",
          "By chaining the two rules together to produce a new result"
        ],
        "answer": "By chaining the two rules together to produce a new result",
        "explanation": "Rules are created from direct programme similarities, and **chaining these rules together** produces new results beyond simple overlap."
      }
    ],
    "briefs": [
      {
        "question": "Describe step by step how StreamNest should turn its subscriber profiles into programme recommendations using the Apriori algorithm, and explain why this approach can find links between programmes of different genres.",
        "answer": "StreamNest's problem is that subscribers cannot find programmes they like. A recommender system based on association rule mining forecasts viewer behaviour by applying the Apriori algorithm to user profiles, as in the PVT system that recommends TV channels from viewing preferences.\n\n### Step 1: Prepare the transactions\nApriori is designed for databases of transactions, each holding several items. StreamNest should treat each of its 400,000 subscriber profiles as one **transaction** and the programmes rated in it as the **itemsets**. Like the PVT system, it can keep both well-rated and poorly-rated programmes.\n\n### Step 2: Find frequent sets of programmes\nApriori uses a bottom-up method. It extends frequent subsets one item at a time (candidate generation), compares the candidates against the data, and stops when no further successful extensions are found. The result is the set of programme combinations shared by enough profiles.\n\n### Step 3: Generate rules with support and confidence\nFrom the frequent sets, Apriori produces rules and confidence levels between programmes. The relationship between two programmes is determined by locating their support and confidence values.\n\n### Step 4: Build the similarity matrix\nThe confidence values are used as similarity scores to fill a programme similarity matrix. A high confidence for 'Island Dare' leading to 'Voice of Tomorrow' means fans of the first show are likely to enjoy the second.\n\n### Step 5: Recommend and chain rules\nFor each subscriber, the system recommends programmes with high similarity to those the subscriber rated well. Rules from direct programme similarities can be chained together to create new results, so a programme two steps away can also be suggested.\n\n### Why cross-genre links are found\nThis is **collaborative filtering**: it predicts what a user will find appealing from characteristics shared with other users, not from programme descriptions. The relationship is determined beyond simple overlap. A viewer of one reality show might not seem interested in a talent show, yet if a connection between the two is found in the profiles, it becomes a basis for pattern recognition.\n\n| Step | Output |\n|---|---|\n| Profiles as transactions | Input for Apriori |\n| Candidate generation | Frequent programme sets |\n| Rule generation | Support and confidence |\n| Similarity matrix | Recommendations |\n\nThis lets StreamNest personalise each home page from the viewing data it already holds.",
        "codeBlock": "",
        "language": ""
      },
      {
        "question": "Besides association analysis, explain how StreamNest's marketing department could apply clustering, classification and anomaly detection to its viewing and subscription data, giving one concrete use of each.",
        "answer": "Data mining turns raw data into useful information, helping a business understand its customers, run more successful campaigns, increase sales and cut costs. Apart from the association rules used for recommendations, StreamNest can apply three other data mining tasks to its data.\n\n### 1. Clustering: finding subscriber segments\nClustering organises objects into groups so that objects within a group are more similar to one another than to those in other groups. It is used to identify consumer segments from transaction, website and customer call data. StreamNest could cluster subscribers on watching hours, favourite programme types and time of viewing. Because the algorithm, not people, forms the groups, it may reveal segments nobody had defined, such as weekend-only quiz viewers. Marketing can then design a different promotion for each segment.\n\n### 2. Classification: predicting a class for each subscriber\nClassification finds a model that describes the data classes and then forecasts the class of objects whose class label is unknown; the model is built from training data. StreamNest could train a model on past subscribers labelled as 'stayed' or 'left' and use it to classify current subscribers. Those classified as likely to leave could receive a targeted offer. This matches the module's example of adding new clients to a group of established ones.\n\n### 3. Anomaly detection: spotting unusual accounts\nAnomaly detection, also called outlier detection, locates data points or events that deviate from the dataset's norm, with credit card fraud as a standard example. StreamNest could flag accounts whose behaviour is far from normal, such as one subscription streaming from many cities at once, which may point to shared or stolen credentials.\n\n| Task | StreamNest use |\n|---|---|\n| Clustering | Segment subscribers for promotions |\n| Classification | Label subscribers as likely to stay or leave |\n| Anomaly detection | Flag unusual account activity |\n\n### Caution\nAll of these depend on representative data. If only a small portion of data that does not represent the whole subscriber base is used to support a conclusion, the results can be misleading, so analyses should use the full profile database.\n\nTogether with Apriori-based recommendations, these tasks let StreamNest predict subscriber behaviour, which the module calls the most important activity for an enterprise.",
        "codeBlock": "",
        "language": ""
      }
    ]
  }
];
