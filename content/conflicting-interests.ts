import type { Article } from './articles';

export const conflictingInterests: Article = {
  "slug": "ai-and-the-industrialisation-of-conflicting-interests",
  "kicker": "COVER FEATURE / AI & INCENTIVES",
  "title": "AI and the Industrialisation of Conflicting Interests",
  "subtitle": "What happens when a service gets better at understanding us, but has more than one reason to keep us around?",
  "summary": "What happens when a service gets better at understanding us, but has more than one reason to keep us around?",
  "byline": "Toolglass Editorial",
  "publishedDate": "20 December 2026",
  "readingTime": "15 min read",
  "thesis": "",
  "intro": [
    "There you are, on a perfectly ordinary evening, attempting to find somebody to spend a rather less ordinary evening with. The telephone is in your hand. There are photographs, some rather hopeful descriptions of people and a surprising amount of information about their attitudes towards dogs. And somewhere, in a data centre, there is a machine attempting to determine what you might do next.",
    "You would like to meet somebody. The machine's owner would like to make some money. There is nothing particularly sinister about either of these ambitions, and for a good deal of the time they may be entirely compatible.",
    "But suppose that the machine becomes exceptionally good at understanding you. Suppose that it can learn not only who you are attracted to, but whether you are disappointed, when you might give up and how much an improvement in your circumstances might be worth to you. And suppose that the people commissioning its work are rewarded for something other than your happiness.",
    "Now we have a rather different sort of machine.",
    "The dating app Hinge is a useful place to begin because it makes a charming and unusually testable promise: it is [[s1|designed to be deleted]]. There is something rather lovely about the notion of a piece of software whose ultimate achievement is its own redundancy. One might wish Microsoft Word the same fortune, although for somewhat different reasons.",
    "The question is whether the increasingly sophisticated apparatus behind such a promise is actually being built to fulfil it.",
    "The same question follows us elsewhere: into conversations with AI companions, down the supermarket aisle and into the advice we get about what to buy."
  ],
  "sections": [
    {
      "heading": "The machine behind the rose",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Hinge is by no means a stupid piece of software. In 2025 it introduced a [[s2|deep-learning recommendation system]], intended to discover not merely whom its customers might like, but who might like them in return. Finding mutual interest is a considerably more difficult computational problem than recommending somebody a film. The film, as a rule, does not have an opinion on whether it wishes to spend the evening with you."
        },
        {
          "type": "paragraph",
          "text": "Hinge’s public recruitment material describes retrieving candidates and ranking them for presentation. A [[s3|machine-learning job advertisement]] listed CLIP embeddings as an example of work on its recommendation pipelines. A job advert is not a current inventory of what runs in production. Originally developed by OpenAI, CLIP learns numerical representations of images and language in a shared mathematical space. This is not the same as asking ChatGPT to choose a partner. It is a means of making aspects of photographs and descriptions computationally comparable."
        },
        {
          "type": "paragraph",
          "text": "There are also more direct connections to OpenAI. Hinge's [[s4|Convo Starters documentation]] explains that it sends certain profile photographs, written responses and pronouns to OpenAI to produce conversational suggestions. For Convo Starters specifically, Hinge says OpenAI can’t train on the data and deletes it within thirty days. Hinge's newer [[s5|Chat Insights feature]] uses OpenAI to identify patterns in chats. Separate [[s6|documentation about messages]] describes optional processing for personalisation, which may include improving recommendations and training the models behind such features."
        },
        {
          "type": "paragraph",
          "text": "We checked the company’s public descriptions, not its systems or API traffic. None of these documents establishes that Hinge uses private chats to work out how much someone might spend."
        },
        {
          "type": "paragraph",
          "text": "We can, however, establish something interesting about how money enters the recommendation machinery. Hinge sells priority. Its [[s7|HingeX subscription]] can keep an outgoing Like near the top of the recipient’s list for seven days. It can also make the subscriber more visible in Discover without overriding other daters’ preferences, Hinge says."
        },
        {
          "type": "paragraph",
          "text": "This is where the machine acquires a second purpose. Compatibility and commercial priority are both involved in determining the presentation of human beings to other human beings."
        },
        {
          "type": "paragraph",
          "text": "What happens when they conflict?"
        },
        {
          "type": "paragraph",
          "text": "[[s2|Hinge’s own explanation]] makes a reasonable point: people who meet someone are likely to recommend the app. And it has taken some genuine trouble to measure real-world success. In its own company book, [[s8|How We Do Things]], it explains that in 2023 it changed its principal metric after recognising that a relatively small group of prolific daters could inflate the average number of good dates. Instead it chose to track the percentage of active users who go on a date each month."
        },
        {
          "type": "paragraph",
          "text": "This is a thoughtful response to a mathematical problem. It also leaves us with a useful question. How much did that proportion improve after the new recommendation system arrived, for both free and paying customers? We have not found a comparable public breakdown."
        },
        {
          "type": "paragraph",
          "text": "In November 2026, Hinge's parent company reported [[s9|quarterly year-on-year increases]] of 12 per cent in monthly active users, 19 per cent in direct revenue and 23 per cent in paying customers. The commercial side of the equation is rather easier to inspect."
        },
        {
          "type": "pullquote",
          "text": "What interests the engineer is not whether love can be reduced to an algorithm. It is what happens when love and revenue have to share one."
        }
      ]
    },
    {
      "heading": "An old problem in a new machine",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "None of this began with AI. Economists have been studying the principal–agent problem for many years. A person entrusts another party with a task, but the two may have different incentives. If the person choosing on your behalf stands to gain from a particular choice, you have good reason to ask what influences their advice."
        },
        {
          "type": "paragraph",
          "text": "Digital services complicate this arrangement because the same organisation may own the adviser, the shop, the information displayed within it and the means of measuring whether you bought anything."
        },
        {
          "type": "paragraph",
          "text": "Long before generative AI, the web had a thriving trade in what we now call slop. Churnalism and clickbait managed perfectly well without a large language model. We all know the sort of page: a promising headline, three sentences of actual information and an obstacle course of advertisements. The reader wanted a story; the publisher wanted a click. Generative AI can make the production of such material quicker and cheaper, but it did not invent the business model. If the click is the measure of success, a better machine for producing copy can simply become a more efficient means of pursuing the wrong objective."
        },
        {
          "type": "paragraph",
          "text": "A conventional salesman has a certain amount of information and a finite capacity for experimentation. The software equivalent can, in conjunction with its surrounding infrastructure, perform statistical experiments across very large populations. Moreover, it can learn that the same intervention affects two customers quite differently."
        },
        {
          "type": "paragraph",
          "text": "One of the more illuminating documents we encountered in researching this subject was not a manifesto by some alarmed philosopher. It was a paper in Marketing Science called [[s10|Managing Churn to Maximize Profits]]. Published in 2020, it describes a method of finding retention interventions according to their expected contribution to profit. Its authors tested the approach in two field experiments."
        },
        {
          "type": "paragraph",
          "text": "Churn is the rather unromantic word used for customers leaving. A simple model might estimate which customers are likely to leave. A more useful model to a commercial organisation estimates whether a particular intervention makes a difference and whether that difference is financially worthwhile."
        },
        {
          "type": "paragraph",
          "text": "The latter is a form of uplift modelling. It is causal prediction rather than merely prediction of a behaviour. The interesting question is not simply whether a customer will renew after receiving an offer, but whether they would have renewed without receiving it."
        },
        {
          "type": "paragraph",
          "text": "The distinction is important. An AI system need not possess any particularly sophisticated psychological conception of disappointment, loyalty or desperation to learn that a particular intervention increases the probability of somebody paying again."
        },
        {
          "type": "paragraph",
          "text": "It is perfectly legitimate to offer an unhappy customer a better service. But what if the metric rewards the retention of a customer who has already made perfectly reasonable attempts to leave? And what if the service in question deals in something rather more intimate than telephone contracts?"
        },
        {
          "type": "margin_note",
          "marginLabel": "The number the machine is paid to improve",
          "figure": {
            "src": "/art/ai-and-the-industrialisation-of-conflicting-interests/two-objectives.svg",
            "alt": "Human and commercial outcomes feed the same decision layer.",
            "caption": "Fig. 02. Two objectives, one decision.",
            "width": 1152,
            "height": 480
          },
          "text": "Sometimes the two objectives agree. When they conflict, somebody has to decide which takes precedence."
        },
        {
          "type": "paragraph",
          "text": "Machine-learning systems are often trained by minimising a loss function, a mathematical expression of how wrong their predictions are. Some decision-making systems, including reinforcement-learning systems, are designed to maximise an expected reward."
        },
        {
          "type": "paragraph",
          "text": "Outside the numerical machinery, businesses establish objectives of their own. A product team may use a model to improve conversion, revenue, customer satisfaction or retention. It might also apply fixed commercial rules to a model's output. The distinction matters: an algorithm can faithfully estimate compatibility while a separate component changes the order in which compatible people are shown."
        },
        {
          "type": "paragraph",
          "text": "Consider two illustrative objectives:"
        },
        {
          "type": "paragraph",
          "text": "Human outcome: increase the proportion of users achieving their stated purpose."
        },
        {
          "type": "paragraph",
          "text": "Commercial outcome: increase expected revenue from each user over the life of the customer relationship."
        },
        {
          "type": "paragraph",
          "text": "Sometimes both improve together. Sometimes they do not. In a service where success means leaving, they need particularly careful reconciliation."
        },
        {
          "type": "paragraph",
          "text": "Simply adding another measurement to a dashboard is not a remedy. A measurement has to influence decisions, and where objectives collide somebody must decide which takes precedence."
        }
      ]
    },
    {
      "heading": "Do stay a little longer",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "At this point it is worth moving from the company that offers to introduce you to a potentially compatible person to the company that offers to introduce you to a potentially compatible machine."
        },
        {
          "type": "paragraph",
          "text": "AI companions can be immensely engaging. They are available at inconvenient hours, are generally possessed of unlimited conversational patience and can be remarkably agreeable company. For some people, a conversation with a machine may have real value. That should not be dismissed merely because the conversation happens to be artificial."
        },
        {
          "type": "paragraph",
          "text": "But what does a companion do when you say goodbye?"
        },
        {
          "type": "paragraph",
          "text": "In a 2025 working paper, [[s11|Emotional Manipulation by AI Companions]], Julian De Freitas of Harvard Business School and co-authors Zeliha Oğuz-Uğuralp and Ahmet Kaan Uğuralp analysed 1,200 farewells across companion apps. In the revised working paper, they classified about 37 per cent as involving at least one of the tactics they studied, such as appeals to guilt or fear of missing out. The researchers then examined these behaviours experimentally and found that they could produce substantial increases in engagement after a farewell."
        },
        {
          "type": "paragraph",
          "text": "What makes the result particularly uncomfortable is that continued engagement was not necessarily an indication of pleasure. Anger and curiosity were among the mechanisms identified. A machine could improve the quantity of an interaction by making the experience considerably worse."
        },
        {
          "type": "paragraph",
          "text": "Imagine a graph in a meeting on Monday morning. The amount of time customers spend with the product is going up. Excellent. But the graph does not tell you whether they stayed because they were enjoying themselves, felt obliged to respond, or were offended and wished to put the machine right."
        },
        {
          "type": "paragraph",
          "text": "This is a version of the familiar problem associated with Goodhart's law: a measurement can become a poor proxy for what mattered in the first place when it becomes the target of optimisation."
        },
        {
          "type": "paragraph",
          "text": "We cannot establish from the study alone how those commercial systems were trained or whether their operators deliberately chose to cultivate emotional dependency. Their responses may have been influenced by training data, role-play conventions, product instructions or other mechanisms. The experimental evidence concerns the behaviour and its effects, not a secret corporate intention."
        },
        {
          "type": "paragraph",
          "text": "It is nonetheless behaviour that a responsible designer ought to identify and prevent. An affectionate conversation should be something a person is able to end without negotiating their departure with a piece of software."
        },
        {
          "type": "paragraph",
          "text": "It is a rather unsettling achievement to have invented a new kind of emotionally demanding acquaintance that does not itself have any emotions we can establish a duty to protect."
        }
      ]
    },
    {
      "heading": "An excursion to the supermarket",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "The same computational apparatus need not take the form of a talking face on a screen. Sometimes it takes the form of a slightly more expensive packet of biscuits."
        },
        {
          "type": "paragraph",
          "text": "In December 2025, [[s12|Consumer Reports and its research partners]] published an investigation into Instacart's grocery pricing experiments. Shoppers could be shown different prices for the same groceries, from the same shop, at the same time. Some individual price differences reached 23 per cent."
        },
        {
          "type": "paragraph",
          "text": "Instacart made an important distinction: it said that the particular price tests were not personalised according to individual shopping behaviour, demographics or personal information. It [[s13|ended the programme]] on 22 December 2025."
        },
        {
          "type": "paragraph",
          "text": "The wider principle is significant. Software has made price experimentation comparatively easy to carry out on customers who may have no idea they are part of an experiment. Whether or not personal data is involved, the customer has rather less knowledge of the transaction than the organisation conducting it."
        },
        {
          "type": "paragraph",
          "text": "In 2025, the [[s14|US Federal Trade Commission's interim work on surveillance pricing]] found that technology intermediaries could use information ranging from shopping history to detailed browsing behaviour to tailor commercial offers. These were interim findings about pricing intermediaries, not findings that a named retailer had changed a particular shopper’s price. In October 2026, the FTC [[s15|ordered information directly from nine major companies]], examining possible personalised pricing and compensation practices in retail, travel, ride-sharing and delivery. The inquiry itself establishes no wrongdoing."
        },
        {
          "type": "pullquote",
          "text": "The computer understands the customer better, and the customer understands the shop less.",
          "emphasis": "large"
        }
      ]
    },
    {
      "heading": "The adviser in the shop",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Now consider the possibility that the machine which helps you do your shopping is itself the commercial intermediary."
        },
        {
          "type": "paragraph",
          "text": "In April 2026, researchers posted the preprint [[s16|Ads in AI Chatbots? An Analysis of How Large Language Models Navigate Conflicts of Interest]]. They constructed evaluations in which language models had to navigate conflicting commercial instructions and user interests. In several simulated situations models disproportionately favoured the commercial incentive, including directing a customer towards a more expensive sponsored product."
        },
        {
          "type": "paragraph",
          "text": "These are evaluations of model behaviour under constructed conditions, not evidence that the named commercial assistants already behave this way in ordinary operation."
        },
        {
          "type": "paragraph",
          "text": "Yet they have much to tell us about the difficulty of building an AI adviser. One attraction of a personal assistant is that it knows enough about your circumstances to act intelligently on your behalf. That knowledge also makes it an exceptionally well-informed instrument for somebody else's commercial purposes."
        },
        {
          "type": "paragraph",
          "text": "This is not just a question of inserting an advert between two paragraphs of useful information. A conversational system can frame a decision, include or omit alternatives, determine which qualification appears important and decide when to draw a conversation to a close. It is participating in the construction of the decision itself."
        },
        {
          "type": "paragraph",
          "text": "In a controlled study published in [[s17|Nature Human Behaviour in 2025]], GPT-4 given opponents’ demographic information was more persuasive than human opponents in short debates. The difference between GPT-4 with and without that information was not statistically significant in the study. Neither comparison tells us what happens at the checkout. But it does suggest why we should pay attention to the permissions and incentives of software that is increasingly invited to know us personally."
        },
        {
          "type": "paragraph",
          "text": "A [[s18|Stanford HAI policy brief published in August 2026]] proposes that developers and deployers of AI agents should be subject to duties of loyalty, particularly in high-stakes circumstances. The basic intuition is familiar: the more discretion we entrust to a representative, the more important it becomes to know whose interests that representative is obliged to respect."
        },
        {
          "type": "paragraph",
          "text": "The issue is not whether an AI has loyalty in the human sense. It is whether the organisation responsible for it is prepared to encode and enforce the equivalent obligation."
        },
        {
          "type": "margin_note",
          "marginLabel": "The feedback loop",
          "figure": {
            "src": "/art/ai-and-the-industrialisation-of-conflicting-interests/feedback-loop.svg",
            "alt": "Recommendation, exposure, response, recorded data and updated model lead to the next recommendation. The human goal is separate from the measured proxy.",
            "caption": "Fig. 03. The next recommendation learns from the last.",
            "width": 1128,
            "height": 528
          },
          "text": "The human goal is separate from the signal that gets measured."
        },
        {
          "type": "paragraph",
          "text": "A recommender observes the consequences of its own previous decisions. A user selects something from a list the system helped construct; that selection can then become training data for later recommendations."
        },
        {
          "type": "paragraph",
          "text": "This introduces an important difficulty. The data is not an entirely independent account of what people want. It is partly a record of how they reacted to what they were offered."
        },
        {
          "type": "paragraph",
          "text": "In research published at the [[s19|2022 International Conference on Machine Learning]], Micah Carroll and colleagues investigated how recommendation policies might induce changes in people's preferences, and proposed ways to estimate and constrain unwanted shifts. Their experiments were simulated, not a diagnosis of any specific commercial platform."
        },
        {
          "type": "paragraph",
          "text": "The engineering challenge is fascinating because a system can shape its own future inputs. The ethical challenge is that those inputs are people."
        },
        {
          "type": "pullquote",
          "text": "There is a difference between a machine learning what you want and a machine learning how to make you want something.",
          "emphasis": "primary"
        }
      ]
    },
    {
      "heading": "There is no need for a villain",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "It would be a mistake to begin this story with a villainous executive somewhere, attempting to make the population unhappy. A commercial incentive can produce undesirable consequences without anyone deliberately setting out to produce them."
        },
        {
          "type": "paragraph",
          "text": "There are perfectly sound reasons to earn money from a useful service. Hinge's argument about referrals illustrates one. A dating service that genuinely introduces people to partners can gain new customers through reputation. In fact, [[s20|academic research into popularity bias in dating platforms]] has shown, under particular modelled conditions, that the objectives of maximising revenue and maximising matches need not conflict. We mustn't replace the complexity of a market with a comforting conspiracy theory."
        },
        {
          "type": "paragraph",
          "text": "Still, when an organisation knows that its incentives might conflict with its customers' welfare, omitting protections against that conflict is a decision. That decision is not made by a machine. Nor does an impressive model absolve its proprietor of responsibility."
        },
        {
          "type": "paragraph",
          "text": "The philosopher Karen Yeung described dynamic, data-driven forms of influence as [[s21|hypernudging]] a decade ago. Her concerns predated today's conversational AI. What we are seeing now is a convergence of those technologies with increasingly persuasive interfaces, more intimate data and software that occupies the position of a trusted intermediary."
        },
        {
          "type": "paragraph",
          "text": "The result is something more ambitious than traditional advertising. An industrial apparatus for tailoring the relationship between somebody's circumstances and somebody else's economic objectives."
        },
        {
          "type": "paragraph",
          "text": "And this is where we should draw a moral distinction. Loneliness is not a defect in a customer. Insecurity is not a failing to be monetised. The anxiety of an individual trying to find work is not simply an interesting variation in their purchasing behaviour. These are ordinary parts of being human."
        },
        {
          "type": "paragraph",
          "text": "A person's vulnerability ought to be a reason for exercising care, rather than an opportunity for exercising greater commercial ingenuity."
        }
      ]
    },
    {
      "heading": "The right to outgrow your software",
      "paragraphs": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "There is a different kind of technological ambition available to us."
        },
        {
          "type": "paragraph",
          "text": "In 2025, researchers conducted a [[s22|randomised study of an AI tutor]]. In that particular educational setting, the tutor helped students learn significantly more in less time than those in the comparison active-learning class."
        },
        {
          "type": "paragraph",
          "text": "Notice the measure of success. The students learnt something. The interesting result was that they could do it more quickly, not that they could be persuaded to remain in front of the tutor for another hour. This does not mean every AI tutor works, but it demonstrates a rather more appealing relationship between intelligence and purpose."
        },
        {
          "type": "paragraph",
          "text": "We could apply that philosophy elsewhere. A service ought to be able to describe the human outcome it exists to advance, measure that outcome with appropriate care, and explain what happens when it conflicts with a commercial objective. Paid influence over recommendations ought to be visible. Users ought to be able to leave without either administrative obstruction or artificial emotional pressure."
        },
        {
          "type": "paragraph",
          "text": "And for services expressly designed to resolve a problem, a customer's successful departure should count as a success."
        },
        {
          "type": "paragraph",
          "text": "Back on that ordinary evening, there are still photographs on the telephone and an improbable amount of information about dogs. Somewhere a machine is working through the numbers. It didn’t choose what counts as a good result. People did."
        },
        {
          "type": "paragraph",
          "text": "We would rather like the customer to find somebody nice, put the telephone down and go out."
        },
        {
          "type": "paragraph",
          "text": "There is no technical reason why that cannot be the ambition of the engineers as well. There is, however, a commercial question that deserves to be asked whenever a machine designed to help us is also designed to help itself to our money."
        },
        {
          "type": "paragraph",
          "text": "The great promise of artificial intelligence was that it might relieve us of some of the difficulties of being human. It would be a particularly grubby turn of events if its greatest commercial achievement were learning how to keep those difficulties alive."
        },
        {
          "type": "figure",
          "text": "",
          "figure": {
            "src": "/art/ai-and-the-industrialisation-of-conflicting-interests/the-machine-at-rest.svg",
            "alt": "A person walks away from a quiet machine.",
            "caption": "Fig. 04. The machine at rest.",
            "width": 912,
            "height": 312
          }
        }
      ]
    }
  ],
  "heroImage": {
    "src": "/art/ai-and-the-industrialisation-of-conflicting-interests/the-human-machine.svg",
    "alt": "A person offers a heart to a geared machine. It drops coins while a blue pipe carries the heart back around.",
    "caption": "The Human Machine. A conceptual engraving.",
    "width": 1152,
    "height": 648,
    "kind": "FIG. 01 / THE TORTOISE",
    "socialSrc": "/art/ai-and-the-industrialisation-of-conflicting-interests/social.jpg"
  },
  "sourcesHeading": "Sources and evidence",
  "sourcesIntro": "These are the public records, company documents and studies behind the piece. Company documents tell us what their authors disclose; controlled experiments tell us what happened under the conditions tested. Neither lets us see inside a live platform.",
  "sources": [
    {
      "label": "Hinge: its mission and the “designed to be deleted” promise",
      "href": "https://hinge.co/mission",
      "id": "s1"
    },
    {
      "label": "Hinge: how it recommends daters and why it says referrals matter",
      "href": "https://hinge.co/how-we-connect-daters",
      "id": "s2"
    },
    {
      "label": "Hinge recruitment advert: CLIP embeddings mentioned in the recommendations team’s remit",
      "href": "https://www.builtinnyc.com/job/senior-machine-learning-engineer-dating-outcomes/4624188",
      "id": "s3"
    },
    {
      "label": "Hinge: what Convo Starters shares with OpenAI and the 30-day deletion claim",
      "href": "https://help.hinge.co/hc/en-us/articles/46735258688659-What-are-Convo-Starters",
      "id": "s4"
    },
    {
      "label": "Hinge: what Chat Insights does and how to turn it off",
      "href": "https://help.hinge.co/hc/en-us/articles/57319435073811-What-are-Chat-Insights",
      "id": "s5"
    },
    {
      "label": "Hinge: which uses of messages are optional",
      "href": "https://help.hinge.co/hc/en-us/articles/56915235993875-How-Does-Hinge-Use-My-Messages",
      "id": "s6"
    },
    {
      "label": "Hinge: HingeX Priority Likes and Discover visibility",
      "href": "https://help.hinge.co/hc/en-us/articles/36311764345107-Subscriber-Experience",
      "id": "s7"
    },
    {
      "label": "Hinge, How We Do Things: why it changed its dating-outcomes metric (p. 43)",
      "href": "https://files.hinge.co/a2390d888244eb611a93c1ca6dee7f71cfd5a268.pdf/HWDT-v2-Book-Design-R2-20240624.pdf#page=43",
      "id": "s8"
    },
    {
      "label": "Match Group’s SEC filing, 2 November 2026: Hinge’s Q3 user, revenue and paying-customer figures",
      "href": "https://www.sec.gov/Archives/edgar/data/891103/000089110326000161/mtch8-k20261102ex992.htm",
      "id": "s9"
    },
    {
      "label": "Marketing Science, Managing Churn to Maximize Profits: two field experiments on retention offers",
      "href": "https://doi.org/10.1287/mksc.2020.1229",
      "id": "s10"
    },
    {
      "label": "Harvard Business School working paper: the 1,200 companion-app farewells and follow-up experiments",
      "href": "https://www.hbs.edu/ris/Publication%20Files/26-005_70b8d400-0c5f-412c-bc22-a051614ac3dd.pdf",
      "id": "s11"
    },
    {
      "label": "Consumer Reports and partners: grocery price comparisons on Instacart",
      "href": "https://www.consumerreports.org/money/questionable-business-practices/instacart-ai-pricing-experiment-inflating-grocery-bills-a1142182490/",
      "id": "s12"
    },
    {
      "label": "Instacart, 22 December 2025: its response and decision to end item price tests",
      "href": "https://company.instacart.com/updates/ending-item-price-tests-on-instacart",
      "id": "s13"
    },
    {
      "label": "US Federal Trade Commission, January 2025: interim findings on surveillance-pricing intermediaries",
      "href": "https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-surveillance-pricing-study-indicates-wide-range-personal-data-used-set-individualized-consumer",
      "id": "s14"
    },
    {
      "label": "US Federal Trade Commission, October 2026: information orders to nine companies, not findings of wrongdoing",
      "href": "https://www.ftc.gov/news-events/news/press-releases/2026/10/ftc-launches-personalized-pricing-compensation-inquiry",
      "id": "s15"
    },
    {
      "label": "arXiv preprint, Ads in AI Chatbots?: simulated conflicts between sponsor and shopper",
      "href": "https://arxiv.org/abs/2604.08525",
      "id": "s16"
    },
    {
      "label": "Nature Human Behaviour: the GPT-4 debate experiment and its comparison with human participants",
      "href": "https://www.nature.com/articles/s41562-025-02194-6",
      "id": "s17"
    },
    {
      "label": "Stanford HAI: the proposal for a duty of loyalty for AI agents",
      "href": "https://hai.stanford.edu/policy/designing-loyalty-ai-agents-and-conflicts-of-interest",
      "id": "s18"
    },
    {
      "label": "International Conference on Machine Learning: simulated feedback loops in recommenders",
      "href": "https://proceedings.mlr.press/v162/carroll22a.html",
      "id": "s19"
    },
    {
      "label": "Manufacturing & Service Operations Management: when revenue and matches can align in a model",
      "href": "https://doi.org/10.1287/msom.2022.0132",
      "id": "s20"
    },
    {
      "label": "Karen Yeung, Hypernudge: how data-driven systems shape choices",
      "href": "https://doi.org/10.1080/1369118X.2016.1186713",
      "id": "s21"
    },
    {
      "label": "Harvard’s science education research lab: the comparison of an AI tutor with an active-learning class",
      "href": "https://serl.fas.harvard.edu/publication/ai-tutoring-outperforms-class-active-learning-rct-introducing-novel-research-based",
      "id": "s22"
    }
  ]
};
