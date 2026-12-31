import type { Reading } from "./ReadingNote";

export const notes: Record<string, Reading> = {
  "/blog/how-i-think-about-product-framework": {
    "heading": "How do you apply product thinking to a feature request?",
    "body": "Product thinking starts by identifying the job someone is trying to finish and the cost of doing it today. A customer asks for an export button. Ask what happens after the download. If every file is sent to a manager for approval, a shared review link with an audit trail might solve the problem sooner. Test it with one reviewer before committing to an export format.",
    "links": [
      [
        "/blog/research-beyond-surveys",
        "User research methods"
      ],
      [
        "/blog/writing-effective-prds-guide",
        "Write a testable PRD"
      ],
      [
        "/blog/how-pms-balance-business-tech-ux",
        "Product management trade offs"
      ]
    ],
    "source": [
      "https://www.nngroup.com/articles/which-ux-research-methods/",
      "Nielsen Norman Group · choosing a research method"
    ]
  },
  "/blog/how-ai-is-changing-product-decisions": {
    "heading": "How should you validate AI recommendations for product decisions?",
    "body": "Reject a proposed fix when the data supports several causes and the model has tested none of them. An assistant sees repeated taps and recommends making the button larger. The session shows the first tap succeeded but the confirmation took four seconds. Try an immediate pending state. Check duplicate submissions and time to confirmation before adjusting the target size.",
    "links": [
      [
        "/blog/ai-product-discovery-techniques",
        "AI interview analysis"
      ],
      [
        "/blog/ai-improve-product-analytics",
        "AI product analytics"
      ]
    ],
    "source": [
      "https://www.nist.gov/itl/ai-risk-management-framework",
      "NIST · AI risk management"
    ]
  },
  "/blog/product-frameworks-at-scale": {
    "heading": "Which product management framework fits the decision?",
    "body": "Use working backwards when it is unclear who benefits. Write the one sentence a customer could repeat after using the product. Once the outcome is clear and the constraint is time, separate the essential work from attractive additions. Score the remaining alternatives only after that cut.",
    "links": [
      [
        "/blog/prioritization-frameworks-every-pm",
        "MoSCoW priority exercise"
      ],
      [
        "/blog/setting-strong-product-vision",
        "Product vision statement"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/research-beyond-surveys": {
    "heading": "Which user research methods explain a failed signup?",
    "body": "Use interviews for expectations, observation for behaviour and funnel data for scale. An interview can uncover what the applicant expected after uploading a document. A prototype test can show whether the next step is discoverable. A session review can reveal repeated uploads in the existing flow. To measure frequency, count affected applicants across the full eligible group.",
    "links": [
      [
        "/blog/ai-product-discovery-techniques",
        "AI interview analysis"
      ],
      [
        "/blog/ai-user-research",
        "AI user research"
      ],
      [
        "/blog/user-centric-product-thinking",
        "User research for product managers"
      ]
    ],
    "source": [
      "https://www.nngroup.com/articles/usability-testing-101/",
      "Nielsen Norman Group · usability testing"
    ]
  },
  "/blog/what-makes-product-scalable": {
    "heading": "What makes a product scalable under peak load?",
    "body": "Compare peak arrivals with the rate at which the slowest step can complete work. Suppose a reviewer clears 20 requests per hour and 30 arrive. After a six-hour peak, 60 requests are waiting. With arrivals back at ten per hour, clearing the queue takes another six hours. Record the age of the oldest request and test a second reviewer before rewriting the application.",
    "links": [
      [
        "/case-study/crm-180k-transactions",
        "Scaling the CRM"
      ],
      [
        "/case-study/scalable-notification-system",
        "Notification delivery"
      ],
      [
        "/case-studies/product",
        "Scaling case studies"
      ]
    ],
    "source": [
      "https://web.dev/articles/vitals",
      "web.dev · measuring web performance"
    ]
  },
  "/blog/leadership-not-feature-ownership": {
    "heading": "How do product leaders delegate a risky release decision?",
    "body": "Set decision rights according to the cost of reversal and the harm a mistake could cause. A team can choose the wording and placement of the retry action. The product lead sets the limit on duplicate applications and agrees who can stop the launch. If one confirmed duplicate crosses that limit, pause rollout and reconcile the records before expanding access.",
    "links": [
      [
        "/blog/product-leadership-vs-management",
        "Product leadership vs management"
      ],
      [
        "/blog/managing-cross-functional-teams",
        "Cross functional teams"
      ]
    ],
    "source": [
      "https://www.atlassian.com/team-playbook/plays/daci",
      "Atlassian · decision roles"
    ]
  },
  "/blog/what-does-a-pm-actually-do": {
    "heading": "What is a product manager responsible for?",
    "body": "A product manager identifies a customer problem, decides which outcome deserves investment and checks whether the team’s work improved it. If applicants quit after verification, the PM may choose to fix status feedback before adding a new lender. Design decides how the status reads. Engineering ensures a retry cannot submit twice. The engineer owns the implementation and the designer owns the interaction. The product manager needs to agree on the customer outcome and decide what evidence would justify more investment. A product manager job description may list discovery, prioritization and measurement. To understand the actual product manager roles and responsibilities, ask who can change the roadmap when the evidence changes.",
    "links": [
      [
        "/blog/pm-vs-product-owner-vs-project-manager",
        "Product manager vs product owner"
      ],
      [
        "/blog/core-skills-every-product-manager",
        "Product manager skills"
      ],
      [
        "/blog/become-product-manager-india",
        "How to become a product manager"
      ],
      [
        "/blog/how-i-think-about-product-framework",
        "Product thinking"
      ],
      [
        "/blog/evolution-of-product-management",
        "Evolution of product management"
      ],
      [
        "/blog/product-management-misconceptions",
        "Product management myths"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
  "/blog/evolution-of-product-management": {
    "heading": "How has the product management feedback cycle changed?",
    "body": "The time between a decision and a reliable signal determines how soon a team can safely adjust course. Compare a product sold through a distributor with a mobile subscription. Returns and conversations with dealers can expose a buying objection in the first. A cancelled trial can surface it in the second. Both need a follow-up question before anyone claims to know the reason.",
    "links": [
      [
        "/work/knipex",
        "KNIPEX in India"
      ],
      [
        "/blog/what-does-a-pm-actually-do",
        "What does a product manager do"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
  "/blog/core-skills-every-product-manager": {
    "heading": "Which skills for product manager roles can you demonstrate in a portfolio?",
    "body": "Demonstrate judgement by showing a rejected option, the evidence behind the choice and what changed afterwards. Show problem selection with one rejected feature request. Demonstrate analysis by defining the denominator behind a conversion rate. Demonstrate delivery by turning an ambiguous requirement into a test another person can run. Collect one example of each before assessing your gaps. Test the skills required for product manager roles by explaining one discarded option. A reviewer should be able to tell what you learned and why that evidence changed the choice.",
    "links": [
      [
        "/blog/pm-skills-gap-analysis",
        "Product manager skills gap"
      ],
      [
        "/blog/writing-effective-prds-guide",
        "Write a testable PRD"
      ],
      [
        "/blog/building-pm-portfolio",
        "Product manager portfolio"
      ],
      [
        "/blog/pm-career-path-complete-guide",
        "Product manager career path"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
  "/blog/pm-vs-product-owner-vs-project-manager": {
    "heading": "Product management vs project management — who owns a delay decides when a release slips?",
    "body": "The product manager decides which outcome to protect. The product owner translates that decision into a workable backlog with the team. A payment incident consumes two days of a planned release. The product manager revisits the customer outcome. The product owner orders the remaining backlog with the team. The project manager coordinates dependencies and communicates the revised timing. One person may hold multiple responsibilities. Agree who can make the final scope decision. Make the handoff explicit. The product owner orders the remaining backlog. The project manager coordinates milestones and dependencies. A product manager weighs the value of changing scope. For a product owner vs product manager comparison, ask who sets the expected outcome and who orders the next increment. One person may hold both responsibilities in a small team.",
    "links": [
      [
        "/blog/sprint-planning-best-practices",
        "Sprint planning"
      ],
      [
        "/blog/how-pms-balance-business-tech-ux",
        "Product management trade offs"
      ]
    ],
    "source": [
      "https://scrumguides.org/scrum-guide.html",
      "The Scrum Guide · events and accountabilities"
    ]
  },
  "/blog/product-lifecycle-explained": {
    "heading": "How do you read a product life cycle diagram?",
    "body": "The product life cycle describes how demand changes after introduction, through growth and maturity, and into decline. A team can still be building new features during any of those stages. For a payments app, look at first transfers during introduction, repeat payments during growth, contribution per transfer at maturity and migration options in decline. One weak festival month is insufficient evidence of decline. Compare the same season and acquisition mix before changing direction. For a subscription product, track a first paid account at introduction, repeatable activation during growth, renewal at maturity and the cost of maintaining a declining plan.",
    "links": [
      [
        "/blog/how-to-build-winning-product-strategy",
        "Product strategy framework"
      ],
      [
        "/blog/pricing-strategy-framework",
        "Compare pricing strategies"
      ],
      [
        "/blog/outcome-driven-roadmaps",
        "Outcome driven roadmap"
      ]
    ],
    "source": [
      "https://www.productplan.com/glossary/product-life-cycle/",
      "ProductPlan · product life cycle"
    ]
  },
  "/blog/user-centric-product-thinking": {
    "heading": "How do you map the customer journey after a failed payment?",
    "body": "A payment journey map should pair the customer’s last visible state with the order status in the system. Start with three moments. The customer confirms, sees a blank screen and returns to the checkout. The screen recording shows the sequence. The belief that money was lost is still a hypothesis. Ask what the customer expected to see, then test a pending state with a reference and a safe recovery action.",
    "links": [
      [
        "/case-study/fintech-trust-ui-patterns",
        "Trust in financial UX"
      ],
      [
        "/case-study/reduce-cognitive-load",
        "Simplifying a choice"
      ],
      [
        "/case-studies/design",
        "UX design cases"
      ]
    ],
    "source": [
      "https://docs.stripe.com/payments/paymentintents/lifecycle",
      "Stripe · payment states and retries"
    ]
  },
  "/blog/how-pms-balance-business-tech-ux": {
    "heading": "How do you balance user needs, business goals and engineering constraints?",
    "body": "Compare each option on customer effort, operational exposure and engineering cost before selecting a release. A slow check can be removed, retried or left pending. Removing it may invalidate the application. Retrying creates duplicate risk. A pending state needs a reliable way to retrieve the original result. Ask engineering to prove that recovery path before committing to a faster screen.",
    "links": [
      [
        "/blog/leadership-not-feature-ownership",
        "Product leadership"
      ],
      [
        "/blog/managing-cross-functional-teams",
        "Cross functional teams"
      ]
    ],
    "source": [
      "https://www.atlassian.com/team-playbook/plays/daci",
      "Atlassian · decision roles"
    ]
  },
  "/blog/product-management-misconceptions": {
    "heading": "Which product manager misconceptions come up in interviews?",
    "body": "Two common mistakes are treating a launch as an outcome and mistaking a written requirement for agreement. A launch date can arrive without any customer using the feature. Ask what changed a week later. A long backlog can also hide a missing decision. Ask which item the team stopped and what evidence justified freeing that time.",
    "links": [
      [
        "/blog/what-does-a-pm-actually-do",
        "What does a product manager do"
      ],
      [
        "/blog/product-manager-interview-questions",
        "Practice interview questions"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
  "/blog/outcome-driven-roadmaps": {
    "heading": "How do you turn a feature roadmap into an outcome roadmap?",
    "body": "Give each roadmap item an observable behaviour, a baseline, a target and a time to reconsider it. “Ship reminders” becomes “increase completed renewals before expiry”. “Rebuild signup” becomes “reduce unresolved applications after 24 hours”. “Add filters” becomes “help buyers find two eligible offers”. For each, put the first review date and a possible reason to stop beside the outcome.",
    "links": [
      [
        "/templates/product-roadmap",
        "Download a product roadmap"
      ],
      [
        "/blog/roadmap-planning-practical-guide",
        "Product roadmap"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/how-to-build-winning-product-strategy": {
    "heading": "What does a product strategy example look like for a small team?",
    "body": "A strategy narrows the customer, names the obstacle and sets out what the team will postpone. Choose first-time borrowers on slow connections. Help them recover a pending application without starting again. Use saved state and a reliable status lookup as the advantage. Defer a larger lender catalogue until the existing handoff works. Check recovered applications per interrupted signup and watch duplicate submissions. A product market fit survey can tell you which users would miss the product. Compare their actual repeat behaviour with the rest of the cohort before expanding to a new audience.",
    "links": [
      [
        "/blog/product-lifecycle-explained",
        "Product life cycle diagram"
      ],
      [
        "/blog/setting-strong-product-vision",
        "Product vision statement"
      ],
      [
        "/blog/roadmap-planning-practical-guide",
        "Product roadmap"
      ],
      [
        "/blog/product-frameworks-at-scale",
        "Product management frameworks"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/prioritization-frameworks-every-pm": {
    "application": {"heading": "MoSCoW prioritization for a vehicle reminder release", "example": "Give the team one release goal. A consenting driver can receive a useful reminder and stop future messages. Consent checks, the correct vehicle and a working opt-out are Must haves. Changing the reminder time is a Should. A custom icon is a Could. A garage marketplace is a Won’t for this release.", "action": "If opt-out testing takes two more days, drop the icon and defer time selection. If the opt-out still fails, hold the release. That decision is the reason to agree on the categories before planning begins.", "link": ["/tools/rice-score-calculator", "Use RICE to compare the remaining optional ideas"]},
    "heading": "How do you use MoSCoW prioritization with a fixed deadline?",
    "review": {
      "question": "MoSCoW vs RICE for sprint planning",
      "answer": "Use MoSCoW to decide what the release can survive without. Use RICE to decide which remaining ideas deserve scarce time.",
      "steps": [
        "Ask what breaks if a feature ships a week later. If the product cannot safely fulfil its promise, treat the item as a Must.",
        "Give every Should a credible workaround. If the workaround requires more staff than the team has, revisit the category.",
        "Score the optional work using a common quarter and effort unit. Record what will be removed if a Must takes longer."
      ],
      "link": [
        "/tools/rice-score-calculator",
        "Rank the remaining features in the RICE calculator"
      ]
    },
    "body": "Classify work by what would prevent a safe release. Then check whether the essential tasks fit the available days. Must items protect the minimum viable release. Should and Could items compete for what remains. Won’t means deliberately deferred for this period. Cut the example below from 15 person-days to 12. The ten essential days still fit. Explaining the retry takes two days and fits on its own. Saving progress needs three. Keep the higher-scoring item for the next release if it cannot safely be split. For MoSCoW prioritization examples with more than one team, check dependencies first. A report export may be optional, but the permission check it shares with the release cannot be deferred.",
    "links": [
      [
        "/blog/sprint-planning-best-practices",
        "Sprint planning"
      ],
      [
        "/blog/decision-making-frameworks-product-leaders",
        "Weighted decision matrix"
      ]
    ],
    "source": [
      "https://www.agilebusiness.org/dsdm-project-framework/moscow-prioritisation.html",
      "Agile Business Consortium · MoSCoW prioritisation"
    ]
  },
  "/blog/setting-strong-product-vision": {
    "heading": "How do you write a product vision statement that guides decisions?",
    "body": "A useful vision helps two people independently turn down the same distracting opportunity. “Build the best finance app” provides little help when two teams want the same month. Try “A first-time borrower can always tell where the application stands and what to do next.” A status recovery feature now has a stronger claim than an unrelated offers carousel. Revisit the metric quarterly while keeping the vision stable. For a lending team, “Applicants should always know their next step” is more useful than “Deliver the best loan journey.” It rules out an unexplained pending screen.",
    "links": [
      [
        "/blog/how-to-build-winning-product-strategy",
        "Product strategy framework"
      ],
      [
        "/blog/outcome-driven-roadmaps",
        "Outcome driven roadmap"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/product-leadership-vs-management": {
    "heading": "How do decision rights change when a product manager becomes a product lead?",
    "body": "A PM working on failed payments owns the checkout recovery experiment. The lead decides whether three teams need one shared status service and which work can pause to fund it. The stronger promotion example explains a decision that improved another team’s work as well as the first team’s result.",
    "links": [
      [
        "/work/upgrowth",
        "Leading product at UpGrowth"
      ],
      [
        "/blog/strategic-thinking-senior-pm",
        "Strategic thinking for PMs"
      ],
      [
        "/blog/pm-career-path-complete-guide",
        "Product manager career path"
      ],
      [
        "/blog/leadership-not-feature-ownership",
        "Product leadership"
      ]
    ],
    "source": [
      "https://www.atlassian.com/team-playbook/plays/daci",
      "Atlassian · decision roles"
    ]
  },
  "/blog/strategic-thinking-senior-pm": {
    "heading": "How can a senior product manager show strategic thinking in a memo?",
    "body": "State a testable explanation, the decision it supports and the observation that would overturn it. Assume applicants leave because status is unclear. Compare a one-week message test with a month of provider integration. A week of delay costs another cohort of failed attempts. If applicants already understand the message and the provider remains unavailable, revisit the integration first.",
    "links": [
      [
        "/blog/decision-making-frameworks-product-leaders",
        "Weighted decision matrix"
      ],
      [
        "/blog/long-term-vs-short-term-product-strategy",
        "Long term vs short term strategy"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/long-term-vs-short-term-product-strategy": {
    "heading": "How do you balance quarterly goals with long-term product strategy?",
    "body": "Take the short-term fix when it protects customers today and can be reversed. Fund the deeper change when the same problem keeps returning. Follow the decision from the quarterly goal to the next review date. If a temporary workaround survives that review, identify who pays its ongoing cost and which investment it continues to displace. For example, a manual payment check can protect today’s orders. If the queue is still growing at the next weekly review, replace that workaround with automatic order reconciliation.",
    "links": [
      [
        "/blog/outcome-driven-roadmaps",
        "Outcome driven roadmap"
      ],
      [
        "/blog/strategic-thinking-senior-pm",
        "Strategic thinking for PMs"
      ],
      [
        "/work",
        "Compare a diagnostic with ongoing product support"
      ],
      [
        "/case-study/mvp-in-7-days",
        "What we left out of a seven-day MVP"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/decision-making-frameworks-product-leaders": {
    "heading": "How do product managers build a weighted decision matrix?",
    "body": "Agree on the criteria and their relative importance before scoring options. Test whether small changes in the weights reverse the winner. Score each option out of five on impact and ease. A retry service scores five and two. Clearer copy scores three and five. At equal weights, copy wins eight to seven. Doubling impact reverses the choice to twelve versus eleven. Agree on weights before seeing the totals, then check whether the decision survives a small change.",
    "links": [
      [
        "/blog/prioritization-frameworks-every-pm",
        "MoSCoW priority exercise"
      ],
      [
        "/tools/rice-score-calculator",
        "Score priorities with RICE"
      ]
    ],
    "source": [
      "https://www.atlassian.com/team-playbook/plays/daci",
      "Atlassian · decision roles"
    ]
  },
  "/blog/data-driven-product-management": {
    "heading": "How can conversion rise overall while falling in every customer segment?",
    "body": "A shift toward an audience that already converts more often can mask a decline within every group. In week one, 10 of 100 new users and 40 of 100 returning users buy. In week two, 4 of 50 new and 57 of 150 returning users buy. Both group rates fell, yet overall conversion rose from 25% to 30.5%. The mix changed. Review each group before crediting the release. A useful data-driven product management review shows the mix of customers beside each rate. Compare segments first, then apply last month’s weights to this month’s results.",
    "links": [
      [
        "/blog/metrics-that-matter-product-managers",
        "Product metrics"
      ],
      [
        "/blog/data-driven-product-culture",
        "Data driven product culture"
      ]
    ],
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · comparing cohorts"
    ]
  },
  "/blog/metrics-that-matter-product-managers": {
    "heading": "Which metrics for product managers deserve a weekly review?",
    "body": "Review the measure closest to the customer outcome, the size of the eligible group and a measure that would reveal harm. Suppose 400 verified accounts make 280 first payments one week and 240 the next. Activation falls from 70% to 60%. Count distinct accounts with provider failures before changing the welcome flow. If repeat payments are stable among people who got through, the immediate investigation belongs in the first payment step. For a payments app, follow acquisition to first successful payment, a second payment, a completed referral and net revenue. A referral link opened by the sender is not a new customer. For a revenue check, the average revenue per user formula is period revenue divided by unique active users in that period. If only paying customers are included, label that figure revenue per paying user.",
    "links": [
      [
        "/blog/north-star-metrics-how-to",
        "North star metric"
      ],
      [
        "/blog/activation-metrics-product-growth",
        "Activation rate"
      ],
      [
        "/blog/funnel-analysis-product-managers",
        "Conversion rate calculator"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/blog/north-star-metrics-how-to": {
    "application": {"heading": "North Star metric examples for SaaS, consumer apps and e-commerce", "example": "For a SaaS reporting tool, count workspaces where a colleague reads a shared report each week. For a vehicle app, count drivers who complete a task when it falls due. For an online store, count customers who keep a delivered order beyond the return window each month.", "action": "Suppose 1,000 shoppers each place one order, 900 receive it and 90 return it in full. The store delivered lasting value to 810 shoppers by this definition. Count each shopper once, compare groups with a closed return window and check margin alongside the total.", "link": ["/consulting/marketplace-product-consultant", "Follow paid orders through delivery and returns"]},
    "heading": "What is a North Star metric and how do you calculate it?",
    "review": {
      "question": "Best practices for tracking North Star metrics",
      "answer": "A North Star metric counts a customer outcome that can recur. Before using it in a weekly review, write down how a second analyst could reproduce the number.",
      "steps": [
        "For a SaaS reporting product, count a workspace once when a second person opens a report. Exclude the author previewing their own work.",
        "For an online store, wait until the return window closes. Mark recent periods provisional so a partial month cannot look like growth.",
        "Track one input, such as reports shared, and one risk, such as access errors. Investigate when the input rises but successful use stalls."
      ],
      "link": [
        "/consulting/saas-product-consultant",
        "Review activation at the workspace level"
      ]
    },
    "body": "Define one repeatable customer success event and count the distinct people or teams that achieve it during the chosen period. Start with 1,000 eligible shoppers. If 500 request a quote, 200 pay and 180 receive a policy, the result is 0.18 policies per eligible shopper. Eighteen cancellations bring retained cover down to 0.162 per shopper. A team optimising issued policies alone might miss that loss. Keep the cancellation period fixed when comparing weeks.",
    "links": [
      [
        "/blog/metrics-that-matter-product-managers",
        "Product metrics"
      ],
      [
        "/case-study/insurance-funnel-1200-growth",
        "Insurance checkout results"
      ],
      [
        "/blog/data-driven-product-culture",
        "Data driven product culture"
      ],
      [
        "/templates/cohort-analysis",
        "Track repeat outcomes by cohort"
      ]
    ],
    "source": [
      "https://amplitude.com/books/north-star",
      "Amplitude · North Star playbook"
    ]
  },
  "/blog/funnel-analysis-product-managers": {
    "heading": "How do you calculate conversion rate at each funnel step?",
    "body": "Conversion rate equals completed purchases divided by eligible visits, multiplied by 100. For the default example, 1,350 purchases from 10,000 visits yield 13.5%. Replace the six counts below with one cohort. A failed payment can produce several attempts, so count each shopper once at each step. To decide how to improve conversion rate, estimate the extra completions available at each step. Recovering 10% of 300 lost shoppers adds 30 chances to convert, before any losses later in checkout.",
    "links": [
      [
        "/blog/ab-testing-product-decisions",
        "Plan an A/B test"
      ],
      [
        "/case-study/funnel-dropoff-ux-optimization",
        "Reducing funnel drop-off"
      ],
      [
        "/tools/customer-acquisition-cost-calculator",
        "Compare acquisition costs"
      ],
      [
        "/benchmarks/install-to-purchase/ecommerce",
        "Install-to-purchase conversion benchmark for e-commerce & retail apps"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate",
      "GOV.UK · measuring task completion"
    ]
  },
  "/blog/ab-testing-product-decisions": {
    "application": {"heading": "What if checkout wins but returns rise?", "example": "In an e-commerce A/B test, each arm has 10,000 shoppers with at most one order each. The original checkout produces 800 orders and 80 full returns. The new checkout produces 850 orders and 145 returns. Paid conversion rises from 8% to 8.5%, yet kept orders fall from 720 to 705.", "action": "Define the return window and primary outcome before launch. If paid conversion was primary, report it alongside the return rate. Wait until both groups have equal follow-up and check uncertainty before deciding whether to roll out.", "link": ["/consulting/marketplace-product-consultant", "Review cart abandonment and margin after returns"]},
    "heading": "How do you decide whether to ship an A/B test winner?",
    "review": {
      "question": "A checkout UX A/B testing framework",
      "answer": "Pick one change, such as showing delivery charges before the payment step. Randomly assign each shopper once and keep their version stable across visits.",
      "steps": [
        "For sample size, use the current paid-order rate and the smallest gain worth shipping. A move from 8% to 8.5% means 0.5 percentage points, or 6.25% relative improvement.",
        "Count a buyer once even when a payment fails and succeeds on retry. Include shoppers who see the price and immediately leave.",
        "Wait for the agreed return window. Compare margin per assigned shopper and investigate any increase in refunds before rolling out."
      ],
      "link": [
        "/consulting/marketplace-product-consultant",
        "Trace losses from cart to kept order"
      ]
    },
    "body": "Roll out only when the primary outcome improves with enough evidence and the agreed refund, retention and support limits hold. For a checkout experiment, randomise eligible shoppers once and keep their assignment across visits. Suppose each arm has 15,000 shoppers. Control records 1,500 orders and 30 full refunds. The variant records 1,650 orders and 210 full refunds. The headline rises from 10% to 11%, but retained orders fall from 1,470 to 1,440. Pause expansion and investigate refunds after both windows close. Write the A/B testing hypothesis before opening the calculator. For example, exposing delivery fees earlier should reduce payment exits without lowering kept orders per shopper.",
    "links": [
      [
        "/blog/funnel-analysis-product-managers",
        "Conversion rate calculator"
      ],
      [
        "/case-study/funnel-dropoff-ux-optimization",
        "Reducing funnel drop-off"
      ],
      [
        "/blog/data-driven-product-management",
        "Data driven decision making"
      ],
      [
        "/case-study/insurance-funnel-1200-growth",
        "See where an insurance checkout lost buyers"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Compare gross profit per shopper"
      ]
    ],
    "source": [
      "https://firebase.google.com/docs/ab-testing/abtest-config",
      "Firebase · setting up a controlled experiment"
    ],
    "label": "Illustrative example"
  },
  "/blog/product-analytics-improve-retention": {
    "heading": "Why can cohort retention fall after a surge in new app users?",
    "body": "An influx of low-retention traffic can pull the average down even when each channel performs as before. A paid channel retains 10% and referrals retain 30%. With 500 users in each, 200 return. Move to 800 paid and 200 referrals and the total falls to 140 even though neither channel deteriorated. Compare each channel at the same cohort age before commissioning a redesign.",
    "links": [
      [
        "/templates/cohort-analysis",
        "Open the cohort workbook"
      ],
      [
        "/tools/retention-rate-calculator",
        "Calculate retention and churn"
      ],
      [
        "/case-study/predict-user-dropoff-churn-model",
        "Predicting churn"
      ],
      [
        "/benchmarks/d7-retention/fintech",
        "Day 7 fintech retention"
      ],
      [
        "/blog/ai-improve-product-analytics",
        "AI product analytics"
      ],
      [
        "/blog/activation-metrics-product-growth",
        "Activation rate"
      ]
    ],
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · comparing cohorts"
    ]
  },
  "/blog/data-driven-product-culture": {
    "heading": "How do you build a data-driven product culture in a weekly review?",
    "body": "A useful review ends with a named decision maker, a measurable trigger and a date to revisit the action. Put one owner beside first payment failures. If failures exceed the agreed threshold, review provider availability before changing the flow. Record the chosen action, the expected movement and the day you will revisit it. Close the review with a decision to keep, adjust or reverse the change.",
    "links": [
      [
        "/blog/data-driven-product-management",
        "Data driven decision making"
      ],
      [
        "/blog/ai-improve-product-analytics",
        "AI product analytics"
      ],
      [
        "/work/upgrowth",
        "How four product teams reviewed outcomes"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/blog/ai-changing-product-management": {
    "heading": "How do you use AI in product management without losing oversight?",
    "body": "Start with reversible work whose output can be checked against a small set of known examples. Begin with a short set of consented, de-identified notes. Ask for a list of claims with the line that supports each one. Have a person reject unsupported claims before the meeting. Use the surviving examples to choose one question for the next interview and record what evidence would change the decision. A good first use of AI for product managers is organizing evidence. Give the model anonymised notes and check that every proposed theme points to a real observation.",
    "links": [
      [
        "/blog/ai-tools-product-managers",
        "Ai tools for product managers"
      ],
      [
        "/blog/ai-product-discovery-techniques",
        "AI interview analysis"
      ],
      [
        "/blog/future-role-pms-ai-world",
        "AI product manager careers"
      ],
      [
        "/blog/building-ai-first-products",
        "AI first products"
      ]
    ],
    "source": [
      "https://www.nist.gov/itl/ai-risk-management-framework",
      "NIST · AI risk management"
    ]
  },
  "/blog/ai-tools-product-managers": {
    "heading": "How do you choose the best AI tools for product managers writing PRDs?",
    "body": "Run the same tasks through each tool and count unsupported claims, missed constraints and the time needed to correct the output. Give each tool the same fictional timeout transcript and ask for three requirements. Award one point for preserving the quote, one for a testable acceptance rule and one for flagging missing context. Record model version, date and minutes spent correcting the draft. Reject an output that invents customer data, even when it reads well. For a PRD comparison, give each tool the same redacted interview notes. Have a reviewer trace every acceptance criterion to a stated need and count invented requirements separately. When testing AI tools for product management, give a second reviewer the same output without the tool name. Compare time to correct a draft as well as time to create it.",
    "links": [
      [
        "/blog/generative-ai-writing-prds",
        "AI PRD generator workflow"
      ],
      [
        "/blog/ai-copilots-for-pms",
        "AI copilots for product managers"
      ],
      [
        "/blog/building-ai-first-products",
        "AI first products"
      ]
    ],
    "source": [
      "https://www.nist.gov/itl/ai-risk-management-framework",
      "NIST · AI risk management"
    ]
  },
  "/blog/ai-product-discovery-techniques": {
    "heading": "How do tech companies use AI interviews for product discovery?",
    "body": "Use an assistant to compare evidence across interviews. Keep the quotes that contradict the most frequent explanation. Consider two fictional interviews. One person taps twice because the screen remains blank. Another sees an immediate response but cannot tell whether payment succeeded. A summary might label both as slow checkout. Keep the second quote as conflicting evidence. Check time to first response for the first case and test clearer status text for the second. Review a sample of transcripts against the recordings where participants have agreed to that use. Treat a generated quote with no matching passage as an error.",
    "links": [
      [
        "/blog/ai-user-research",
        "AI user research"
      ],
      [
        "/blog/research-beyond-surveys",
        "User research methods"
      ],
      [
        "/blog/ai-tools-product-managers",
        "Ai tools for product managers"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/user-research/using-in-depth-interviews",
      "GOV.UK · conducting interviews"
    ],
    "label": "Illustrative example"
  },
  "/blog/ai-roadmap-planning": {
    "heading": "How can AI help prioritize roadmap feedback without losing minority needs?",
    "body": "Separate frequency from severity. A rare accessibility or safety failure can block an otherwise popular change. Suppose 40 comments ask for quicker uploads and two mention losing a completed application. Rank by frequency alone and the loss disappears. Tag severity separately, attach the original excerpts and ask an owner to review each irreversible failure before the roadmap is approved. Keep a separate queue for requests with low volume but a severe consequence. A small client losing access should be visible even if hundreds of users have requested a new colour.",
    "links": [
      [
        "/blog/roadmap-planning-practical-guide",
        "Product roadmap"
      ],
      [
        "/blog/prioritization-frameworks-every-pm",
        "MoSCoW priority exercise"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/ai-improve-product-analytics": {
    "heading": "How do you check an AI explanation for a drop in app conversion?",
    "body": "Require the baseline, comparison window, population and arithmetic before accepting a claimed improvement. An assistant reports a 20% increase from 100 to 120 orders. Ask for eligible visitors. If visits doubled from 1,000 to 2,000, conversion fell from 10% to 6%. Require the input table, units and observation window beside any suggested explanation.",
    "links": [
      [
        "/blog/data-driven-product-management",
        "Data driven decision making"
      ],
      [
        "/blog/product-analytics-improve-retention",
        "Product analytics"
      ],
      [
        "/case-studies/machine-learning",
        "Machine learning cases"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ]
  },
  "/blog/generative-ai-writing-prds": {
    "heading": "How do you write a PRD with generative AI prompts?",
    "body": "Ask the model to separate supplied facts from assumptions and convert each requirement into a check the team can run. Try “Use only the supplied notes. List each observed failure with its quote. Draft one acceptance test. Label unknown limits as questions.” If the draft promises a two-second response that nobody specified, ask engineering for the measured latency and a safe timeout before promising a number.",
    "links": [
      [
        "/blog/writing-effective-prds-guide",
        "Write a testable PRD"
      ],
      [
        "/templates/prd",
        "Get the editable PRD template"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/requirements",
      "Atlassian · product requirements"
    ]
  },
  "/blog/ai-user-research": {
    "heading": "How do you code interview transcripts with AI?",
    "body": "Define each label in advance and compare a sample independently coded by two reviewers. One reviewer codes “I tapped twice” as impatience. Another codes it as a repeated action. Keep the observable action and mark the cause as unknown unless the speaker states it. Save the excerpt with the code. Ask a second reader to check a sample before using counts to prioritise work.",
    "links": [
      [
        "/blog/ai-product-discovery-techniques",
        "AI interview analysis"
      ],
      [
        "/blog/research-beyond-surveys",
        "User research methods"
      ],
      [
        "/case-study/ml-user-clustering-insurance",
        "When customer groups need different treatment"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/user-research/using-in-depth-interviews",
      "GOV.UK · conducting interviews"
    ]
  },
  "/blog/ai-copilots-for-pms": {
    "heading": "How should a product team review an AI copilot action before release?",
    "body": "Drafting a release note is reversible. Changing an entitlement affects customers immediately. Show the proposed change, affected group and supporting evidence to a human reviewer. Keep permission to execute separate from permission to propose, with a way to undo an approved change.",
    "links": [
      [
        "/blog/building-ai-first-products",
        "AI first products"
      ],
      [
        "/blog/how-ai-is-changing-product-decisions",
        "AI in product decisions"
      ],
      [
        "/blog/ai-changing-product-management",
        "Where AI fits in a PM workflow"
      ]
    ],
    "source": [
      "https://www.nist.gov/itl/ai-risk-management-framework",
      "NIST · AI risk management"
    ]
  },
  "/blog/building-ai-first-products": {
    "heading": "How do you evaluate an AI-first product before launch?",
    "body": "Use a fixed set of ordinary, ambiguous and high-cost cases. Check whether the product answers, asks for more information or safely declines. Give a support assistant a confirmed payment, a pending one and a record with contradictory states. Expect a receipt for the first, a status check for the second and a human review for the third. A false confirmation should block rollout even if the average score improves.",
    "links": [
      [
        "/case-study/ai-recommendation-engine",
        "Financial recommendations"
      ],
      [
        "/blog/ai-copilots-for-pms",
        "AI copilots for product managers"
      ]
    ],
    "source": [
      "https://www.nist.gov/itl/ai-risk-management-framework",
      "NIST · AI risk management"
    ]
  },
  "/blog/future-role-pms-ai-world": {
    "heading": "What should an AI product manager show in a portfolio?",
    "body": "Describe a decision that changed after testing. For example, a support assistant might propose a refund on an ineligible order. Show the redacted request, the rule the assistant missed and the point where a person must approve the action. Retest the same cases after the fix, then try fresh cases. Report both error counts and the size of each set so a hiring manager can judge what improved.",
    "links": [
      [
        "/blog/building-pm-portfolio",
        "Product manager portfolio"
      ],
      [
        "/blog/pm-career-path-complete-guide",
        "Product manager career path"
      ]
    ],
    "source": [
      "https://www.nist.gov/itl/ai-risk-management-framework",
      "NIST · AI risk management"
    ]
  },
  "/blog/growth-loops-product-management": {
    "heading": "When does a mobile app growth loop stop compounding?",
    "body": "A referral loop shrinks when each generation produces fewer activated participants than the one before it. If 100 active users send two invitations each, 40% are accepted and half of those people activate, the loop produces 40 new active users. That is 0.4 per starting user for this cycle. Compare the cost of improving acceptance with the value of a second cycle from retained users.",
    "links": [
      [
        "/case-study/growth-loop-repeat-users",
        "Repeat-use growth loop"
      ],
      [
        "/benchmarks/d30-retention/social",
        "Day 30 retention benchmark for social & communication apps"
      ],
      [
        "/case-studies/growth",
        "Growth case studies"
      ]
    ],
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · cohort exploration"
    ]
  },
  "/blog/activation-metrics-product-growth": {
    "heading": "How do you calculate user activation rate for a new cohort?",
    "body": "Divide users who complete a first meaningful action within the window by all eligible new users in the cohort. If 800 people register and 320 make a first successful payment within 24 hours, activation is 320 divided by 800, or 40%. Wait until the last signup has had a full day. Check whether activated users return in week two before adopting this as the team’s primary onboarding measure.",
    "links": [
      [
        "/benchmarks/d1-retention/fintech",
        "Day 1 fintech retention"
      ],
      [
        "/blog/metrics-that-matter-product-managers",
        "Product metrics"
      ],
      [
        "/tools/retention-rate-calculator",
        "Calculate retention and churn"
      ],
      [
        "/benchmarks/d1-retention/ecommerce",
        "Day 1 retention benchmark for e-commerce & retail apps"
      ],
      [
        "/benchmarks/d1-retention/gaming",
        "Day 1 retention benchmark for gaming apps"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate",
      "GOV.UK · measuring task completion"
    ]
  },
  "/blog/retention-strategies-consumer-apps": {
    "heading": "How do you improve app retention after onboarding on days 1, 7 and 30?",
    "body": "Choose the intervention according to when the customer next needs the product. A monthly repayment task should not be judged on daily opens. On day one, restore interrupted onboarding and check for duplicate attempts. By day seven, bring users back to a saved task and count completions. By day 30, test a reminder tied to the next real need and watch opt-outs. Compare each change with a group that receives the usual experience.",
    "links": [
      [
        "/benchmarks",
        "Compare industry benchmarks"
      ],
      [
        "/tools/retention-rate-calculator",
        "Calculate retention and churn"
      ],
      [
        "/consulting/consumer-app-growth-consultant",
        "Review app growth"
      ],
      [
        "/benchmarks/d1-retention/health-fitness",
        "Day 1 retention benchmark for health & fitness apps"
      ],
      [
        "/case-study/finance-calculator-app-retention",
        "Finance app retention"
      ],
      [
        "/blog/product-analytics-improve-retention",
        "Product analytics"
      ],
      [
        "/benchmarks/d1-retention/fintech",
        "Compare fintech retention on days 1, 7 and 30"
      ]
    ],
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · comparing cohorts"
    ]
  },
  "/blog/monetization-models-digital-products": {
    "heading": "How do free apps make money with the same number of users?",
    "body": "With 10,000 monthly users, ads yielding ₹0.60 each contribute ₹6,000. A subscription earning ₹100 per payer after variable costs contributes ₹7,000 at 70 payers. The fee example below contributes ₹6,900. Sixty-nine paying subscribers tie the fee model. Check how many users a paywall displaces before switching. Compare mobile app monetization strategies per thousand active users. Include refunds on purchases and lost repeat sessions after advertising so a short-lived spike cannot hide a weaker business.",
    "links": [
      [
        "/blog/pricing-strategy-framework",
        "Compare pricing strategies"
      ],
      [
        "/consulting/product-monetisation-consultant",
        "Review product monetisation"
      ],
      [
        "/benchmarks/arpu/subscription-apps",
        "Subscription app revenue"
      ],
      [
        "/benchmarks/arpu/gaming",
        "Average revenue per user benchmark for gaming apps"
      ],
      [
        "/blog/balancing-growth-monetization",
        "Growth vs monetization"
      ]
    ],
    "source": [
      "https://www.revenuecat.com/state-of-subscription-apps-2026/",
      "RevenueCat · subscription data"
    ]
  },
  "/blog/pricing-strategy-framework": {
    "application": {"heading": "Should a SaaS team switch from seat pricing to workspace pricing?", "example": "At ₹600 per seat, a six-seat customer pays ₹3,600 per month. A ₹3,000 workspace plan costs that customer less. With ₹600 in monthly service costs per workspace, monthly contribution falls from ₹3,000 to ₹2,400.", "action": "You would need 125 paying workspaces on the new plan to equal the contribution from 100 on the old plan. Check how often teams add seats and how support costs change before assuming that a 25% increase in buyers will cover the gap.", "link": ["/consulting/saas-product-consultant", "Trace the effect on SaaS trials and renewals"]},
    "heading": "How do you choose between per-seat and flat-rate SaaS pricing?",
    "review": {
      "question": "How to price a SaaS product per seat or per workspace",
      "answer": "Divide the monthly workspace fee by the fee per seat. At ₹3,000 per workspace and ₹600 per seat, five seats cost the same. On the seat plan, a two-person team pays ₹1,200 in total and ten people cost ₹6,000.",
      "steps": [
        "Compare actual seat counts at renewal. Averages hide the difference between very small and very large teams.",
        "Deduct support and usage costs at each size before changing the price. A larger team can cost more to serve even at a flat fee.",
        "Check whether customers stop inviting colleagues to avoid a seat charge. Track shared reports per paying workspace alongside revenue."
      ],
      "link": [
        "/tools/customer-lifetime-value-calculator",
        "Compare lifetime gross profit across pricing plans"
      ]
    },
    "body": "A flat subscription gives a predictable bill. Usage pricing ties spend to activity. A hybrid price combines a base fee with a charge per action. The flat and hybrid bills below meet at 1,000 actions. Move the slider to test how a larger account changes your margin and what the customer pays. Compare types of pricing strategies by asking what raises the bill. Another teammate raises a seat-based bill. Another transaction raises a usage-based bill. A flat workspace fee changes only at the plan boundary.",
    "links": [
      [
        "/consulting/product-monetisation-consultant",
        "Review product monetisation"
      ],
      [
        "/blog/monetization-models-digital-products",
        "App monetization"
      ]
    ],
    "source": [
      "https://www.shopify.com/blog/pricing-strategies",
      "Shopify · pricing strategies"
    ]
  },
  "/blog/product-led-growth-guide": {
    "heading": "How do you measure product-led growth for a SaaS workspace?",
    "body": "Follow workspaces from their first shared result to repeat use, expansion and payment. Account-level counts avoid inflating progress when one team invites colleagues. Of 200 new teams, 80 share a first report and 24 upgrade. That is 12% across signups and 30% among teams reaching that first value event if all upgrades came from that group. Test sales help for teams blocked by a permission review and compare paid workspaces after a full billing period.",
    "links": [
      [
        "/consulting/saas-product-consultant",
        "SaaS product consulting"
      ],
      [
        "/benchmarks/d30-retention/productivity",
        "Day 30 retention benchmark for productivity apps"
      ],
      [
        "/benchmarks/trial-to-paid/subscription-apps",
        "Trial conversion by region"
      ],
      [
        "/blog/pricing-strategy-framework",
        "Compare pricing per seat and per workspace"
      ]
    ],
    "source": [
      "https://amplitude.com/books/north-star",
      "Amplitude · North Star playbook"
    ]
  },
  "/blog/balancing-growth-monetization": {
    "heading": "How do you test a paywall without hurting retention?",
    "body": "A change adds ₹12,000 in first-month contribution. Each lost renewal costs ₹400 in later contribution. Thirty lost renewals erase the gain. Compare mature cohorts at the same age and decide before launch whether reaching that loss should trigger a rollback.",
    "links": [
      [
        "/blog/monetization-models-digital-products",
        "App monetization"
      ],
      [
        "/blog/pricing-strategy-framework",
        "Compare pricing strategies"
      ]
    ],
    "source": [
      "https://docs.stripe.com/billing/subscriptions/overview",
      "Stripe · the subscription lifecycle"
    ]
  },
  "/blog/reduce-customer-acquisition-cost": {
    "heading": "How do you reduce app customer acquisition cost without losing buyers?",
    "body": "Compare spend with customers who remain after cancellations. Cutting traffic can improve reported acquisition cost while reducing total contribution. At ₹60,000 in spend and 100 buyers, CAC is ₹600. A 10% spend cut with the same buyers brings it to ₹540. Keeping spend fixed and recovering 20 more buyers through onboarding brings it to ₹500. Compare the buyers still paying after the refund period before choosing a lever.",
    "links": [
      [
        "/tools/customer-acquisition-cost-calculator",
        "Compare acquisition costs"
      ],
      [
        "/case-study/user-acquisition-cac-30",
        "Reducing acquisition cost"
      ],
      [
        "/case-study/ml-reduce-cac-segmentation",
        "Acquisition segmentation"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Compare lifetime gross profit with CAC"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/blog/programmatic-seo-guide": {
    "heading": "When do calculator pages deserve separate URLs in programmatic SEO?",
    "body": "A loan repayment comparison changes when the input rate, tenure and repayment schedule change. A copy of the same calculation with a new location label and identical terms gives the reader the same answer. Keep the useful calculation, document its inputs and direct visitors to the original when the answer would repeat.",
    "links": [
      [
        "/case-study/programmatic-seo-calculators",
        "Calculator SEO case"
      ],
      [
        "/case-studies/seo",
        "SEO case studies"
      ],
      [
        "/case-study/seo-0-to-100k",
        "Organic traffic case"
      ],
      [
        "/case-study/rank-1-fintech-keywords",
        "How a lending keyword moved up in search"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Try the lifetime value calculator"
      ]
    ],
    "source": [
      "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      "Google Search Central · useful, reliable content"
    ]
  },
  "/blog/writing-effective-prds-guide": {
    "application": {"heading": "What belongs in a SaaS requirement?", "example": "“Make sharing easier” leaves the team guessing. Try this requirement instead. A workspace owner can invite a reader to one report and inspect exactly what that reader will see. Other reports stay private.", "action": "Test an expired invite and a forwarded link. Neither should disclose report content. Record the first authorised read once per workspace and track access errors alongside successful sharing. Leave bulk invitations for a later release.", "link": ["/templates/prd", "Copy the invite acceptance criteria into a PRD template"]},
    "heading": "What is a product requirements document?",
    "review": {
      "question": "How to write a PRD with acceptance criteria",
      "answer": "Start with one user, a blocked task and the outcome the team needs to change. A useful test begins with an observable event and ends in a state someone can verify.",
      "steps": [
        "Name the trigger, the expected result and the side effect that must never occur.",
        "Cover success, failure and retry. For example, after a network timeout a retry must reuse the original application ID.",
        "Give the release owner one measurable stop condition, such as creating a duplicate application."
      ],
      "link": [
        "/templates/prd",
        "Download a PRD template and a filled example"
      ]
    },
    "body": "A product requirements document (PRD) sets out who needs a change, what the product should do and how the team will judge success. Take an application that times out after verification. The user needs to resume safely. The team needs one application ID after any number of retries. Count successful recoveries within 24 hours and stop expansion if a duplicate appears. The product manager defines the intended outcome, design specifies the states a user sees, and engineering and QA agree on how to test them.",
    "links": [
      [
        "/blog/generative-ai-writing-prds",
        "AI PRD generator workflow"
      ],
      [
        "/blog/sprint-planning-best-practices",
        "Sprint planning"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/requirements",
      "Atlassian · product requirements"
    ]
  },
  "/blog/agile-vs-scrum-vs-kanban": {
    "heading": "How do product teams choose between Scrum and Kanban?",
    "body": "Agile describes principles for learning and adapting. Scrum gives a team a Sprint Goal and regular review points. Kanban makes flow and capacity visible. A team can use a work-in-progress limit inside a sprint. Choose the constraint that addresses the actual delay. For urgent incidents, agree who can interrupt work and what will pause.",
    "links": [
      [
        "/blog/sprint-planning-best-practices",
        "Sprint planning"
      ],
      [
        "/blog/prioritization-frameworks-every-pm",
        "MoSCoW priority exercise"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/kanban/kanban-vs-scrum",
      "Atlassian · Kanban and Scrum"
    ]
  },
  "/blog/sprint-planning-best-practices": {
    "heading": "What is sprint planning and how do you calculate team capacity?",
    "body": "Start with the team’s available working days and deduct leave, support shifts and other fixed commitments before selecting work. Four people working five days have 20 person-days. Subtract two days of leave and three for incidents. A ten-day retry fix and five days of recovery work fill the remaining 15. A two-day visual enhancement must wait unless another item leaves. Check specialist availability before committing the whole team. For sprint planning in Agile teams with support duties, subtract the on-call rotation before sizing the sprint. Compare planned and actual capacity at the next review.",
    "links": [
      [
        "/blog/prioritization-frameworks-every-pm",
        "MoSCoW priority exercise"
      ],
      [
        "/tools/rice-score-calculator",
        "Score priorities with RICE"
      ],
      [
        "/blog/agile-vs-scrum-vs-kanban",
        "Scrum vs Kanban"
      ],
      [
        "/case-study/mvp-in-7-days",
        "A seven-day MVP"
      ]
    ],
    "source": [
      "https://scrumguides.org/scrum-guide.html",
      "The Scrum Guide · events and accountabilities"
    ]
  },
  "/blog/managing-cross-functional-teams": {
    "heading": "How do you resolve cross-functional conflicts over a product release?",
    "body": "Agree on the user outcome, identify an unacceptable failure and assign a single person to make the release decision. Design wants a clearer status screen and engineering wants more time to prevent duplicate submissions. Record a decision to release the text only after the retry test passes. Name the engineering owner for the check and the PM responsible for the launch decision. Reopen the decision if the failure recurs.",
    "links": [
      [
        "/blog/how-pms-balance-business-tech-ux",
        "Product management trade offs"
      ],
      [
        "/blog/leadership-not-feature-ownership",
        "Product leadership"
      ]
    ],
    "source": [
      "https://www.atlassian.com/team-playbook/plays/daci",
      "Atlassian · decision roles"
    ]
  },
  "/blog/roadmap-planning-practical-guide": {
    "heading": "How do you create a product roadmap from a single outcome?",
    "body": "Walk backwards from the outcome to the customer behaviour that needs to change, then choose the smallest test of that behaviour. Start with fewer abandoned applications. Give executives a recovery target and a review date. Give engineering the status lookup dependency and duplicate test. Tell customers that saved applications will resume safely once the feature ships. Keep the three views aligned when a dependency moves.",
    "links": [
      [
        "/templates/product-roadmap",
        "Download a product roadmap"
      ],
      [
        "/blog/outcome-driven-roadmaps",
        "Outcome driven roadmap"
      ],
      [
        "/blog/ai-roadmap-planning",
        "AI roadmap planning"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-strategy",
      "Atlassian · product strategy"
    ]
  },
  "/blog/become-product-manager-india": {
    "heading": "How do you become a product manager in India without a PM title?",
    "body": "Demonstrate one product decision in your current job, including the alternatives, evidence and measurable outcome. Use the four weeks below to build evidence. Choose a familiar payment or delivery flow, talk to users with permission, define a measurable problem and present a trade-off. A working sample gives interviewers something concrete to assess. Hiring timelines vary by role and company. If you are exploring how to get into product management from support, start with a recurring customer complaint. Document how often it occurs, what it costs and the smallest change that would test your explanation.",
    "links": [
      [
        "/blog/core-skills-every-product-manager",
        "Product manager skills"
      ],
      [
        "/blog/product-manager-interview-questions",
        "Practice interview questions"
      ],
      [
        "/blog/building-pm-portfolio",
        "Product manager portfolio"
      ],
      [
        "/blog/product-management-misconceptions",
        "Product management myths"
      ],
      [
        "/blog",
        "Browse the full product guide library"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
  "/blog/product-manager-interview-questions": {
    "application": {"heading": "Why did trial conversion fall while paid signups grew?", "example": "“I’d check that every trial had time to convert. If the first cohort had 100 buyers from 1,000 trials and the second had 128 from 1,600, paid signups grew 28% while conversion fell from 10% to 8%.”", "action": "“Next I’d compare channels. If the original channel still converted 100 of 1,000 and a new one converted 28 of 600, the change in mix explains the drop. I’d compare renewal and acquisition costs before changing onboarding.”", "link": ["/templates/cohort-analysis", "Practice comparing two cohorts at the same age"]},
    "heading": "How do you answer a product manager interview guesstimate?",
    "review": {
      "question": "Product manager interview questions and answers for a metrics round",
      "answer": "A good answer makes the next decision clear. Try this follow-up after a conversion question. “Would you cut the new channel today?”",
      "steps": [
        "Start with a conditional answer. “I would keep spend flat while I check the cost of a retained customer.”",
        "Show the calculation. “If ₹28,000 brings 28 buyers, CAC is ₹1,000. If only 14 renew, the cost per renewed account is ₹2,000.”",
        "Explain what would change your mind. “I would reduce spend if the expected contribution from a renewed account could not cover that cost.”"
      ],
      "link": [
        "/tools/customer-acquisition-cost-calculator",
        "Check the acquisition cost for both channels"
      ]
    },
    "body": "State the unit, split the estimate into independent drivers and check the result against a second method. How many app-booked rides might an Indian city generate per day? Assume one million adults, 30% ride-app adoption, 10% daily use among adopters and 1.2 trips per rider. That gives 36,000 trips a day. Halving daily use cuts the estimate to 18,000. Award one point each for scope, assumptions, units and sensitivity. These figures are hypothetical. For product sense interview questions, name the user and the task before suggesting a feature. For product design interview questions, sketch an error state as well as the happy path. In both cases, specify the behaviour you expect to change.",
    "links": [
      [
        "/blog/building-pm-portfolio",
        "Product manager portfolio"
      ],
      [
        "/blog/pm-skills-gap-analysis",
        "Product manager skills gap"
      ],
      [
        "/blog/decision-making-frameworks-product-leaders",
        "Weighted decision matrix"
      ]
    ],
    "source": [
      "https://www.theproductfolks.com/product-management-blog/100-product-manager-interview-questions-with-answers",
      "The Product Folks · interview practice"
    ],
    "label": "Illustrative example"
  },
  "/blog/pm-skills-gap-analysis": {
    "heading": "How do you assess product management skills before a career switch?",
    "body": "Use one case to test analysis, prioritisation and communication separately. Practise whichever step first prevents a decision. Take one retention chart. At the first level, explain who enters the cohort. At the next, isolate a change in acquisition mix. At senior level, defend a decision to delay or launch despite uncertainty. Practise the first level you cannot substantiate and ask a colleague to challenge your reasoning.",
    "links": [
      [
        "/blog/core-skills-every-product-manager",
        "Product manager skills"
      ],
      [
        "/blog/product-analytics-improve-retention",
        "Product analytics"
      ],
      [
        "/contact",
        "Discuss a product decision"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
  "/blog/building-pm-portfolio": {
    "heading": "How should a product manager link a résumé to a portfolio example?",
    "body": "The résumé should name the result and your contribution. Link to a case that shows the trade-off behind it. A sample résumé bullet might say “Redesigned the retry flow and measured completed applications within 24 hours.” In the portfolio, add the original screen, alternatives rejected, a comparison group and the result. If the work is a practice exercise, label the data as illustrative and leave out any claim of a shipped outcome. On a product manager portfolio website, take the reader directly to the decision behind each résumé bullet. A short explanation of your contribution is more useful than a gallery with no context.",
    "links": [
      [
        "/blog/product-manager-interview-questions",
        "Practice interview questions"
      ],
      [
        "/case-studies",
        "Browse product cases"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
  "/blog/pm-career-path-complete-guide": {
    "heading": "How does ownership change from associate product manager to senior PM?",
    "body": "As scope expands, the decision shifts from improving one task to choosing which problems multiple teams should solve. An associate PM might investigate a single drop in activation. A PM owns the intervention and the outcome. A senior PM coordinates changes across teams. A product lead decides which opportunity deserves those teams in the first place. For each move, prepare a case that shows the wider decision and its consequences.",
    "links": [
      [
        "/blog/become-product-manager-india",
        "How to become a product manager"
      ],
      [
        "/blog/product-leadership-vs-management",
        "Product leadership vs management"
      ],
      [
        "/blog/future-role-pms-ai-world",
        "AI product manager careers"
      ]
    ],
    "source": [
      "https://www.atlassian.com/agile/product-management/product-manager",
      "Atlassian · product manager responsibilities"
    ]
  },
};
