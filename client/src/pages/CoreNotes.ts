import type { Reading } from "./ReadingNote";

export const notes: Record<string, Reading> = {
  "/": {
    "heading": "Which product decision comes first?",
    "body": "A lender losing people before verification needs a different review from a subscription team losing renewals. Start with the last successful event, the next expected event and the number of people who made it through. A useful first call ends with a test you can run and a result that would change your mind.",
    "links": [
      [
        "/consulting/fintech-product-consultant",
        "Review a fintech funnel"
      ],
      [
        "/consulting/product-monetisation-consultant",
        "Review product monetisation"
      ],
      [
        "/case-studies/seo",
        "SEO case studies"
      ]
    ]
  },
  "/work": {
    "heading": "What to bring to a conversion funnel audit",
    "body": "Bring weekly counts for one journey, the current screens and a short list of recent releases. A focused review can identify the biggest measurable loss and the owner of the next test. Choose hands-on support when the work also needs instrumentation, a rollout and a decision on what to do with the result.",
    "links": [
      [
        "/product-growth-score",
        "Take the product audit"
      ],
      [
        "/work/loanwiser",
        "Loanwiser lending decisions"
      ],
      [
        "/work/upgrowth",
        "Leading product at UpGrowth"
      ],
      [
        "/",
        "Product growth consulting"
      ],
      [
        "/case-studies",
        "Browse product cases"
      ]
    ]
  },
  "/case-studies": {
    "heading": "Find a product case study by decision",
    "body": "For expensive growth, start with cost per paying customer. If payment starts look healthy but policies never issue, inspect the last handoff. If a launch is blocked by load or scope, compare a CRM migration with a seven-day release. Treat traffic, conversion and repeat use as separate outcomes.",
    "links": [
      [
        "/case-studies/growth",
        "Growth case studies"
      ],
      [
        "/case-studies/product",
        "Scaling case studies"
      ],
      [
        "/case-studies/design",
        "UX design cases"
      ],
      [
        "/case-studies/machine-learning",
        "Machine learning cases"
      ]
    ]
  },
  "/blog": {
    "heading": "A practical path through product management",
    "body": "Write a requirement the team can test. Put it against the other work competing for the same week. Decide how you will tell whether the release helped someone. Each step has a worked example you can adapt to your product.",
    "links": [
      [
        "/blog/writing-effective-prds-guide",
        "Write a testable PRD"
      ],
      [
        "/blog/prioritization-frameworks-every-pm",
        "MoSCoW priority exercise"
      ],
      [
        "/blog/metrics-that-matter-product-managers",
        "Product metrics"
      ],
      [
        "/templates/product-roadmap",
        "Download a product roadmap"
      ]
    ]
  },
  "/contact": {
    "heading": "A useful first message",
    "body": "“We have 800 people starting verification each week and 480 completing it. We changed the retry screen last month. What would you check first?” Counts and a date are enough. Leave out customer names, account details and identification documents.",
    "links": [
      [
        "/consulting/fintech-product-consultant",
        "Review a fintech funnel"
      ],
      [
        "/consulting/consumer-app-growth-consultant",
        "Review app growth"
      ],
      [
        "/work",
        "Consulting services and fees"
      ],
      [
        "/",
        "Product growth consulting"
      ]
    ]
  },
  "/product-growth-score": {
    "heading": "Use the score to pick one investigation",
    "body": "Suppose the team knows how many users registered but cannot identify their first successful payment. Start by reconciling completed payments with provider confirmations. Separate pending attempts from failures. Revisit the score once you can follow one signup cohort all the way to a confirmed payment.",
    "links": [
      [
        "/blog/activation-metrics-product-growth",
        "Activation rate"
      ],
      [
        "/blog/funnel-analysis-product-managers",
        "Conversion rate calculator"
      ],
      [
        "/consulting/fintech-product-consultant",
        "Review a fintech funnel"
      ]
    ]
  },
  "/about-yogesh-yadav": {
    "heading": "Trace a result back to the work",
    "body": "Read the lending story for how applications were routed and the CarInfo story for the difference between app usage and insurance purchases. The cases describe team outcomes. The decision, constraints and trade-offs explain my role in them.",
    "links": [
      [
        "/work/loanwiser",
        "Loanwiser lending decisions"
      ],
      [
        "/work/carinfo",
        "CarInfo growth story"
      ],
      [
        "/work/knipex",
        "KNIPEX in India"
      ],
      [
        "/work/upgrowth",
        "Leading product at UpGrowth"
      ],
      [
        "/",
        "Product growth consulting"
      ]
    ]
  },
  "/tools/customer-lifetime-value-calculator": {
    "application": {"heading": "What is a repeat shopper worth after returns?", "example": "A shopper places four ₹1,000 orders a year and returns one in full. At 40% gross margin, three kept orders yield ₹1,200. If handling the return costs another ₹100, the store keeps ₹1,100 before acquisition and other costs.", "action": "At the same pace over two years, gross profit is ₹2,400. Deduct ₹200 in return handling and ₹800 for acquisition to get ₹1,400 before overhead. If your margin already includes handling, skip that second deduction.", "link": ["/consulting/marketplace-product-consultant", "Review the checkout and return journey"]},
    "heading": "When more revenue buys less growth",
    "body": "A buyer spending ₹8,000 over two years at a 20% margin contributes ₹1,600 before acquisition. Another spending ₹5,000 at 45% contributes ₹2,250. With ₹1,000 acquisition cost each, the second leaves ₹650 more. Cut the second buyer’s expected lifetime in half and the ranking reverses. Try both assumptions before setting a bid.",
    "links": [
      [
        "/tools/customer-acquisition-cost-calculator",
        "Compare acquisition costs"
      ],
      [
        "/case-study/predict-high-ltv-users-ml",
        "Predicting customer value"
      ],
      [
        "/blog/pricing-strategy-framework",
        "Compare pricing strategies"
      ]
    ],
    "label": "Illustrative example",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/tools/retention-rate-calculator": {
    "application": {"heading": "When does the retention rate formula overstate repeat use?", "example": "Start with 400 active subscribers. Finish with 390, including 70 brand-new customers and 20 returning from an earlier lapse. Subtracting just the 70 new ones gives 80%. Only 300 of the original 400 stayed active, so the original group retained 75%.", "action": "Match account IDs across both dates when you have reactivations. For the calculator, exclude those 20 from the end count when measuring the original group. Report reactivations separately so the team can see which work brought customers back.", "link": ["/consulting/consumer-app-growth-consultant", "See how repeat use differs by first action"]},
    "heading": "Customer retention rate and churn rate formula",
    "body": "Start with 100 active accounts. At month end, 95 are active, including 12 new accounts and three returning from an older inactive group. Remove the three reactivations before entering 92 as the adjusted end count. Subtracting 12 leaves 80 retained customers and 20% churn. For a specific install day, use the app cohort mode instead.",
    "links": [
      [
        "/benchmarks",
        "Compare industry benchmarks"
      ],
      [
        "/templates/cohort-analysis",
        "Open the cohort workbook"
      ],
      [
        "/blog/retention-strategies-consumer-apps",
        "Customer retention strategies"
      ]
    ],
    "label": "Illustrative example",
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · comparing cohorts"
    ]
  },
  "/templates/prd": {
    "application": {"heading": "SaaS PRD template example for a report invitation", "example": "Goal. Help a new team share its first report safely. Given an owner has invited a specific reader, when that reader signs in within 48 hours, they can open only that report. When another account uses the link, it sees no report data.", "action": "Acceptance test. Revoke the invitation, then retry it from the correct account. Access must fail. Count the first successful reader view once per workspace within seven days. Block release if any revoked invitation exposes data. Bulk invites are out of scope.", "link": ["/consulting/saas-product-consultant", "Connect a first shared report to a paid workspace"]},
    "heading": "Acceptance criteria for a verification retry",
    "body": "Given a pending application, when a customer retries twice, then show the current status, keep one application ID and log one completed request. A reviewer should also try closing the app before the response arrives. Can the customer see the same outcome after reopening it?",
    "links": [
      [
        "/blog/writing-effective-prds-guide",
        "Write a testable PRD"
      ],
      [
        "/blog/generative-ai-writing-prds",
        "AI PRD generator workflow"
      ],
      [
        "/templates/product-roadmap",
        "Download a product roadmap"
      ]
    ],
    "source": [
      "https://www.atlassian.com/software/confluence/templates/product-requirements/",
      "Atlassian · requirements template"
    ]
  },
  "/tools/customer-acquisition-cost-calculator": {
    "heading": "Why the acquisition window matters",
    "body": "A campaign costs ₹60,000 including creative work. At day seven, 100 new customers have paid. That gives a CAC of ₹600. Another 20 from the same campaign pay by day 30, bringing it to ₹500. Compare equally mature cohorts and include the same cost categories on both sides.",
    "links": [
      [
        "/blog/reduce-customer-acquisition-cost",
        "Reduce customer acquisition cost"
      ],
      [
        "/case-study/user-acquisition-cac-30",
        "Reducing acquisition cost"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Calculate customer lifetime value"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/templates/cohort-analysis": {
    "application": {"heading": "How do you compare repeat purchases in a cohort analysis?", "example": "In April, 40 of 200 first-time customers buy again within 30 days. In May, 54 of 300 do so. May has more repeat buyers, but its repeat rate is 18% versus April’s 20%.", "action": "Use first purchase as the row date and a second kept order as the return event. Leave incomplete windows blank. Compare the same acquisition channels before changing the offer, then check whether higher order values offset lower frequency.", "link": ["/tools/customer-lifetime-value-calculator", "Estimate customer lifetime value from repeat purchasing"]},
    "heading": "How to read a cohort analysis in Excel",
    "body": "Read across a row to follow one install group through time. Read down a column to compare groups of the same age. In the last row, 25% of 800 means 200 returning users. Leave the following cells blank until those weeks finish. Entering zero would make recent cohorts look worse simply because they are younger.",
    "links": [
      [
        "/blog/product-analytics-improve-retention",
        "Product analytics"
      ],
      [
        "/tools/retention-rate-calculator",
        "Calculate retention and churn"
      ],
      [
        "/benchmarks/d7-retention/fintech",
        "Day 7 fintech retention"
      ]
    ],
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · cohort exploration"
    ],
    "label": "Illustrative example"
  },
  "/tools/rice-score-calculator": {
    "application": {"heading": "How much uncertainty changes a RICE framework decision?", "example": "A search fix reaches 600 people per quarter with impact 2, confidence 50% and effort 3 person-months. Its score is 200. A checkout fix reaches 400 with impact 2, confidence 80% and effort 4. Its score is 160.", "action": "The search fix ties at 40% confidence. Below that, checkout leads. Check the failed searches before funding the larger idea. Use the same time period and effort units in both rows, and handle mandatory safety work separately.", "link": ["/blog/prioritization-frameworks-every-pm", "Separate release requirements from optional improvements"]},
    "heading": "What changes a RICE prioritization decision?",
    "body": "Suppose saving progress scores 300 and explaining a retry scores 225. Halving confidence in the first estimate halves its score to 150. Check a sample of failed sessions to see how often people actually lose progress. That evidence matters more than adding a decimal place to the score.",
    "links": [
      [
        "/blog/prioritization-frameworks-every-pm",
        "MoSCoW priority exercise"
      ],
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
      "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
      "Intercom · RICE scoring"
    ],
    "label": "Illustrative example"
  },
  "/templates/product-roadmap": {
    "heading": "One roadmap for two conversations",
    "body": "On the executive slide, name the customer problem and when you will review evidence of improvement. In the spreadsheet, record who will measure recovered applications and who can stop the rollout. Move an item from Next to Now only when a specific dependency clears.",
    "links": [
      [
        "/blog/roadmap-planning-practical-guide",
        "Product roadmap"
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
  "/benchmarks": {
    "heading": "How to choose a mobile app retention benchmark",
    "body": "Start with the return event. Opening a game and repaying a loan describe different needs. Compare the same category, a fully observed install group and the same point in time. If a source does not break out India, use it for context and set the operating target from your own local cohorts.",
    "links": [
      [
        "/tools/retention-rate-calculator",
        "Calculate retention and churn"
      ],
      [
        "/blog/retention-strategies-consumer-apps",
        "Customer retention strategies"
      ],
      [
        "/blog/product-analytics-improve-retention",
        "Product analytics"
      ]
    ]
  },
  "/case-studies/growth": {
    "heading": "Which growth number should move?",
    "body": "Compare acquisition cost and repeat activity over the same number of days after signup. A campaign with cheaper installs can still be expensive per retained buyer. In a referral loop, check whether invited users return without another incentive.",
    "links": [
      [
        "/case-study/user-acquisition-cac-30",
        "Reducing acquisition cost"
      ],
      [
        "/case-study/growth-loop-repeat-users",
        "Repeat-use growth loop"
      ],
      [
        "/case-study/zero-cost-growth-engine",
        "Growing without paid media"
      ]
    ]
  },
  "/case-studies/machine-learning": {
    "heading": "Where a prediction changes the product",
    "body": "Intent scoring affects what appears now. Churn prediction can change the next follow-up. Value prediction can change the acquisition budget. For each, decide how long to wait for a reliable outcome and what to show when evidence is missing.",
    "links": [
      [
        "/case-study/real-time-intent-scoring-engine",
        "Real-time intent scoring"
      ],
      [
        "/case-study/predict-user-dropoff-churn-model",
        "Predicting churn"
      ],
      [
        "/case-study/predict-high-ltv-users-ml",
        "Predicting customer value"
      ]
    ]
  },
  "/case-studies/product": {
    "heading": "Product scaling case studies",
    "body": "A CRM at its processing limit needs a load test and a safe way to recover failed work. A new comparison tool needs evidence that people will use it before its scope expands. Use the first story to plan for volume and the second to decide what can wait until after launch.",
    "links": [
      [
        "/case-study/crm-180k-transactions",
        "Scaling the CRM"
      ],
      [
        "/case-study/mvp-in-7-days",
        "A seven-day MVP"
      ],
      [
        "/case-study/scalable-notification-system",
        "Notification delivery"
      ]
    ]
  },
  "/case-studies/seo": {
    "heading": "What counts as an SEO result?",
    "body": "For the remittance product, a visitor opening a comparison is closer to a useful action than a page view. For the calculator project, count the visitors who actually finish a calculation. Keep those events separate from search positions and monthly visits when comparing the work.",
    "links": [
      [
        "/blog/programmatic-seo-guide",
        "Programmatic seo"
      ],
      [
        "/case-study/seo-moat-remittance",
        "Remittance SEO"
      ],
      [
        "/case-study/programmatic-seo-calculators",
        "Calculator SEO case"
      ]
    ],
    "source": [
      "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      "Google Search Central · useful, reliable content"
    ]
  },
  "/case-studies/design": {
    "heading": "Reading a UX redesign case study",
    "body": "Follow one person from the original decision to the revised action. More clicks can mean the label is clearer or that a button promises the wrong thing. Check what happens at the next screen before crediting the design.",
    "links": [
      [
        "/case-study/ux-redesign-conversion-28",
        "Checkout redesign"
      ],
      [
        "/case-study/microcopy-ctr-increase",
        "Testing button copy"
      ],
      [
        "/case-study/reduce-cognitive-load",
        "Simplifying a choice"
      ],
      [
        "/case-study/ml-ux-growth-3x-conversion",
        "Machine learning conversion optimization"
      ]
    ]
  },
  "/consulting/fintech-product-consultant": {
    "application": {"heading": "How should a lending funnel audit handle retries?", "example": "For KYC drop-off analysis, suppose 120 applicants make 160 verification attempts. Ninety people pass on the first attempt and 15 more pass on retry. The completion rate is 105 ÷ 120, or 87.5%. Counting attempts instead would give 65.6%.", "action": "Separate the 15 unresolved applicants by pending review, missing evidence and technical failure. Resolve pending decisions before reporting final abandonment. Give applicants a way to resume without uploading the same proof twice.", "link": ["/templates/prd", "Use the verification retry acceptance criteria"]},
    "heading": "Sample fintech onboarding audit",
    "body": "If the same applicant makes three KYC attempts, the funnel still contains one person. Compare first-time successes, recovered retries and unresolved failures by provider. Give operations the unresolved group and give engineering the timeout trace. Test whether clearer status messages reduce duplicate attempts without lowering completion.",
    "links": [
      [
        "/benchmarks/d1-retention/fintech",
        "Day 1 fintech retention"
      ],
      [
        "/benchmarks/d30-retention/fintech",
        "Day 30 fintech retention"
      ],
      [
        "/work/loanwiser",
        "Loanwiser lending decisions"
      ],
      [
        "/case-study/insurance-funnel-1200-growth",
        "Diagnose payment conversion loss"
      ]
    ],
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate",
      "GOV.UK · measuring task completion"
    ]
  },
  "/consulting/consumer-app-growth-consultant": {
    "application": {"heading": "Does better consumer app activation lead to repeat use?", "example": "As a mobile app retention consultant I would check whether the first useful task predicts a second one. Of 800 new users, 200 save a list. If 80 savers and 60 other users return on day seven, retention is 40% and 10% respectively. Overall it is 140 ÷ 800, or 17.5%.", "action": "Test an easier way to save a list with a randomly chosen group. Compare repeat use for everyone assigned to each version. People with a reason to come back may also be the most likely to save.", "link": ["/templates/cohort-analysis", "Compare return rates in the cohort workbook"]},
    "heading": "What I would check in an app growth review",
    "body": "Compare first value within 24 hours, day seven return and channel mix for the same install weeks. A drop in overall return with stable channel-level rates may come from a change in spend. Keep the onboarding flow stable while testing that explanation.",
    "links": [
      [
        "/blog/retention-strategies-consumer-apps",
        "Customer retention strategies"
      ],
      [
        "/benchmarks/d7-retention/fintech",
        "Day 7 fintech retention"
      ],
      [
        "/benchmarks/d30-retention/social",
        "Day 30 retention benchmark for social & communication apps"
      ],
      [
        "/benchmarks/app-store-conversion/entertainment",
        "App store conversion rate benchmark for entertainment apps"
      ],
      [
        "/benchmarks/app-store-conversion/medical",
        "App store conversion rate benchmark for medical & healthcare apps"
      ],
      [
        "/benchmarks/app-store-conversion/subscription-apps",
        "App Store conversion"
      ],
      [
        "/case-study/insurance-cta-2x-growth",
        "Testing cross-sell without losing drivers"
      ]
    ],
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · comparing cohorts"
    ]
  },
  "/consulting/product-monetisation-consultant": {
    "heading": "A paywall review in numbers",
    "body": "Moving a paywall earns 20 extra purchases at ₹300 contribution each. Five extra full reversals at ₹300 each reduce that gain to ₹4,500. If the change also loses 50 renewals worth ₹100 each, the apparent gain becomes a ₹500 loss. Compare matched billing periods before expanding the test.",
    "links": [
      [
        "/blog/pricing-strategy-framework",
        "Compare pricing strategies"
      ],
      [
        "/blog/monetization-models-digital-products",
        "App monetization"
      ],
      [
        "/benchmarks/trial-to-paid/subscription-apps",
        "Trial conversion by region"
      ],
      [
        "/case-study/insurance-cta-2x-growth",
        "Measure the effect of an insurance offer"
      ]
    ],
    "label": "Illustrative example",
    "source": [
      "https://docs.stripe.com/billing/subscriptions/overview",
      "Stripe · the subscription lifecycle"
    ]
  },
  "/consulting/marketplace-product-consultant": {
    "application": {"heading": "E-commerce checkout optimization for an apparel store", "example": "Start a cart abandonment analysis with 1,000 carts. If 700 reach checkout and 560 pay, 44% of carts are abandoned. Checkout abandonment alone is 140 ÷ 700, or 20%. If 84 orders come back in full, only 476 purchases remain.", "action": "I would split unavailable sizes from delivery fees revealed late. Show delivery cost before checkout to one group and compare margin per cart after the return window. If lost sizes explain most exits, fix stock visibility first.", "link": ["/benchmarks/install-to-purchase/ecommerce", "Measure the path from app install to first purchase"]},
    "heading": "Marketplace take rate after incentives",
    "body": "Of 100 orders at ₹500, ten cancel. A 12% fee on ₹45,000 of completed value earns ₹5,400. Paying ₹30 per completed order leaves ₹2,700 before other costs, an effective 6%. If buyers still see too few offers, inspect seller coverage by time and locality before increasing fees.",
    "links": [
      [
        "/case-study/comparison-platform-india",
        "Building a comparison platform"
      ],
      [
        "/case-study/cab-fare-comparison-engine",
        "Comparing cab fares"
      ],
      [
        "/blog/balancing-growth-monetization",
        "Growth vs monetization"
      ]
    ],
    "label": "Illustrative example",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/consulting/saas-product-consultant": {
    "application": {"heading": "What would a SaaS onboarding audit uncover?", "example": "Suppose all 12 paying workspaces in the trial above shared a report. Trial to paid conversion is 30% among the 40 that shared one. Of the other 60, imagine 45 created a report but never shared it.", "action": "I would watch how an admin previews permissions before inviting a colleague. Test a read-only preview with randomly selected workspaces. Compare paid workspaces per trial after 30 days, even if a team never sends an invite. Teams that already intended to buy might share more.", "link": ["/blog/pricing-strategy-framework", "Compare a workspace price with a seat price"]},
    "heading": "A SaaS trial review by workspace",
    "body": "Twenty employees in one organisation can produce 20 logins and one buying decision. Of 100 trial workspaces, 40 share a first report and 12 upgrade. That is 12% of all trials. Check whether those paid teams are still sharing reports next month before rewarding the change.",
    "links": [
      [
        "/benchmarks/trial-to-paid/subscription-apps",
        "Trial conversion by region"
      ],
      [
        "/blog/product-led-growth-guide",
        "Product led growth"
      ],
      [
        "/benchmarks/d30-retention/productivity",
        "Day 30 retention benchmark for productivity apps"
      ]
    ],
    "source": [
      "https://docs.stripe.com/billing/subscriptions/overview",
      "Stripe · the subscription lifecycle"
    ],
    "label": "Illustrative example"
  },
};
