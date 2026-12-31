import type { Reading } from "./ReadingNote";

export const notes: Record<string, Reading> = {
  "/": {
    "heading": "Which product growth problem should a consultant investigate first?",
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
      ],
      [
        "/blog/pricing-strategy-framework",
        "Compare SaaS pricing models"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Calculate lifetime value after returns"
      ],
      [
        "/tools/retention-rate-calculator",
        "Check day 7 app retention"
      ]
    ]
  },
  "/work": {
    "heading": "What should a founder bring to a conversion funnel audit?",
    "body": "Bring weekly counts for one journey, the current screens and a short list of recent releases. A focused review can identify the biggest measurable loss and the owner of the next test. Choose hands-on support when the work also needs instrumentation, a rollout and a decision on what to do with the result. For a product strategy review, also bring the decision deadline, the team available to implement a change and one approach you have already ruled out.",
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
      ],
      [
        "/templates/prd",
        "Prepare a product requirements document"
      ],
      [
        "/tools/rice-score-calculator",
        "Prioritize a shortlist with RICE"
      ],
      [
        "/templates/cohort-analysis",
        "Bring a cohort comparison"
      ]
    ]
  },
  "/case-studies": {
    "heading": "How to evaluate a product manager case study with measurable results",
    "body": "For expensive growth, start with cost per paying customer. If payment starts look healthy but policies never issue, inspect the last handoff. If a launch is blocked by load or scope, compare a CRM migration with a seven-day release. Treat traffic, conversion and repeat use as separate outcomes. A product case study is easiest to evaluate when it names the decision, the starting point and the trade-off. Check what the team actually changed before comparing the numbers.",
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
    "heading": "Which product management guides and templates should you use first?",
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
      ],
      [
        "/tools/rice-score-calculator",
        "Compare feature scores in the RICE calculator"
      ],
      [
        "/templates/cohort-analysis",
        "Download the cohort workbook"
      ]
    ]
  },
  "/contact": {
    "heading": "How to brief a fintech growth consultant on an onboarding problem",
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
    "heading": "How to use a product growth audit checklist for mobile apps",
    "body": "Suppose the team knows how many users registered but cannot identify their first successful payment. Start by reconciling completed payments with provider confirmations. Separate pending attempts from failures. Revisit the score once you can follow one signup cohort all the way to a confirmed payment. For mobile apps, try the same task on a fresh install and on a returning account. Logging in automatically can hide the first barrier a new customer faces.",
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
    "heading": "Where to check Yogesh Yadav’s product management experience",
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
    "heading": "How to calculate lifetime value with gross margin",
    "review": {
      "question": "How to calculate customer lifetime value after ecommerce returns",
      "answer": "Choose one basis for refunds. You can use kept orders per year or the net revenue per original order. Counting returns in both places understates customer value.",
      "steps": [
        "For four ₹1,000 orders and one full return, enter either three kept orders at ₹1,000 or four original orders at ₹750.",
        "Multiply ₹3,000 by 40% margin for ₹1,200 in annual gross profit. At two years and ₹800 CAC the gross profit to CAC ratio is 3 to 1.",
        "Check whether reverse shipping is already in your margin before subtracting it. Compare cohorts with completed return windows."
      ],
      "link": [
        "/consulting/marketplace-product-consultant",
        "Review the effect of returns on checkout economics"
      ]
    },
    "body": "A buyer spending ₹8,000 over two years at a 20% margin contributes ₹1,600 before acquisition. Another spending ₹5,000 at 45% contributes ₹2,250. With ₹1,000 acquisition cost each, the second leaves ₹650 more. Cut the second buyer’s expected lifetime in half and the ranking reverses. Try both assumptions before setting a bid. The customer lifetime value formula used here is order value × orders per year × years retained × gross margin. To estimate the lifetime value of a customer on a monthly plan, use twelve payments per year and the average number of years paid.",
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
    "heading": "How do you calculate customer retention rate and churn?",
    "review": {
      "question": "How to calculate app retention rate on day 7",
      "answer": "Divide the original installers active on day seven by everyone in that install cohort. Use the same timezone and the same definition of active for both groups.",
      "steps": [
        "If 120 of 800 people return on day seven, D7 retention is 15%. Someone who only came back on day three does not count.",
        "Choose App cohort and enter 800 original installs, 120 returning users and day 7. Check that the result is 15%.",
        "For monthly customer retention, match customer IDs across both dates. Reopened accounts can distort a calculation based on totals alone."
      ],
      "link": [
        "/templates/cohort-analysis",
        "Compare several cohorts at the same age"
      ]
    },
    "body": "Start with 100 active accounts. At month end, 95 are active, including 12 new accounts and three returning from an older inactive group. Remove the three reactivations before entering 92 as the adjusted end count. Subtracting 12 leaves 80 retained customers and 20% churn. For a specific install day, use the app cohort mode instead. The churn rate formula is customers lost from the original group divided by the starting count, multiplied by 100. Losing 12 of 100 means 12% customer churn, even if 20 new customers sign up.",
    "links": [
      [
        "/benchmarks",
        "Compare industry benchmarks"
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
    "heading": "Product requirements document example for a verification retry",
    "review": {
      "question": "How to adapt a product requirements document template for SaaS onboarding",
      "answer": "Use the editable Word document for drafting and the PDF for review. The file contains a blank outline and a fintech example. The report invitation example on this page shows how to adapt it for SaaS.",
      "steps": [
        "Replace “applicant” with the workspace role that owns the task. Name the invited reader separately.",
        "Replace verification status with invitation status. Define pending, accepted, expired and revoked before describing the screens.",
        "Ask a tester to reproduce an expired link and a revoked link. Add both to the release checklist."
      ],
      "link": [
        "/blog/writing-effective-prds-guide",
        "Write a testable requirement from a product goal"
      ]
    },
    "body": "Given a pending application, when a customer retries twice, then show the current status, keep one application ID and log one completed request. A reviewer should also try closing the app before the response arrives. Can the customer see the same outcome after reopening it? Use the filled product requirements document sample to check the level of detail before you edit the blank version. Preserve a copy of the original scope so reviewers can see what changed.",
    "links": [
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
    "heading": "How to calculate customer acquisition cost for a fixed time window",
    "body": "A campaign costs ₹60,000 including creative work. At day seven, 100 new customers have paid. That gives a CAC of ₹600. Another 20 from the same campaign pay by day 30, bringing it to ₹500. Compare equally mature cohorts and include the same cost categories on both sides. The customer acquisition cost formula is acquisition spend divided by first-time paying customers attributed to that spend. If a returning buyer uses a welcome coupon, leave that order out of the new customer count.",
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
    "heading": "A cohort analysis example in Excel and Google Sheets",
    "review": {
      "question": "How to do cohort analysis in Google Sheets",
      "answer": "Import the Excel workbook and keep a copy of the original example. Use one row per start date and one column per age. Keep the original cohort size fixed across each row.",
      "steps": [
        "For a simple check, put 200 original buyers in B2 and 40 repeat buyers in C2. In D2 enter =IF(OR(B2=0,C2=\"\"),\"\",C2/B2) and format the result as a percentage.",
        "Check that D2 shows 20%. A completed period with zero repeat buyers should show 0%. A period still in progress should stay blank.",
        "For a 30-day repeat purchase analysis, compare only rows with a full 30 days of observation. Keep the event definition consistent when copying the formula."
      ],
      "link": [
        "/tools/retention-rate-calculator",
        "Check a single retention calculation"
      ]
    },
    "body": "Read across a row to follow one install group through time. Read down a column to compare groups of the same age. In the last row, 25% of 800 means 200 returning users. Leave the following cells blank until those weeks finish. Entering zero would make recent cohorts look worse simply because they are younger.",
    "links": [
      [
        "/blog/product-analytics-improve-retention",
        "Product analytics"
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
    "heading": "How does confidence change a RICE prioritization decision?",
    "review": {
      "question": "How to calculate a RICE score for product features",
      "answer": "Score one idea using people reached per quarter, impact per person, confidence and person-months. For 500 people, impact 2, confidence 60% and effort 3, the score is 200.",
      "steps": [
        "Enter 60 in a percentage field. In a spreadsheet use 0.60 in the multiplication.",
        "Halve the reach if only half the audience is eligible. The score falls to 100 even if impact stays the same.",
        "When two features overlap, score the second one again using only the people who still benefit after the first ships."
      ],
      "link": [
        "/blog/prioritization-frameworks-every-pm",
        "Decide what must ship before ranking features"
      ]
    },
    "body": "Suppose saving progress scores 300 and explaining a retry scores 225. Halving confidence in the first estimate halves its score to 150. Check a sample of failed sessions to see how often people actually lose progress. That evidence matters more than adding a decimal place to the score. Use the RICE prioritization calculator for a shortlist of comparable features. If effort for one idea includes onboarding and support, include those costs for the others too.",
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
      "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers/",
      "Intercom · RICE scoring"
    ],
    "label": "Illustrative example"
  },
  "/templates/product-roadmap": {
    "heading": "How to use a product roadmap template in PowerPoint and Excel",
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
    "heading": "How to compare mobile app retention rates by industry",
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
    "heading": "How to compare acquisition costs in mobile app growth case studies",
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
    "heading": "Machine learning examples for fintech product managers",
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
    "heading": "Product scaling examples from early demand to high volume",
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
    "heading": "How to evaluate an SEO case study for a comparison site",
    "body": "For the remittance product, a visitor opening a comparison is closer to a useful action than a page view. For the calculator project, count the visitors who actually finish a calculation. Keep those events separate from search positions and monthly visits when comparing the work. For an Indian comparison service, separate India traffic from overseas senders looking up the same corridor. Measure completed comparisons per search visit in each market.",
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
    "heading": "How to read a fintech UX redesign case study",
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
    "heading": "Which fintech onboarding steps belong in a lending funnel audit?",
    "review": {
      "question": "What should I ask a fintech product consultant about loan approvals?",
      "answer": "In my work at Loanwiser, matching an applicant to the right lender mattered alongside the design of the form. I would first ask which decision a customer is waiting for.",
      "steps": [
        "Use aggregate counts for application starts, verification, routing, decisions and disbursals. Leave customer documents out of the brief.",
        "Compare unique applicants with submissions per bank. Keep pending reviews separate from final rejections.",
        "Choose one change the team controls, such as a resumable upload, and check whether completed applications improve."
      ],
      "link": [
        "/work/loanwiser",
        "See how I approached lender routing at Loanwiser"
      ],
      "area": "Lending and KYC"
    },
    "body": "If the same applicant makes three KYC attempts, the funnel still contains one person. Compare first-time successes, recovered retries and unresolved failures by provider. Give operations the unresolved group and give engineering the timeout trace. Test whether clearer status messages reduce duplicate attempts without lowering completion. For digital onboarding in banking, separate identity verification from account activation. A verified applicant who cannot make a first transfer has a different problem from someone waiting for a document check.",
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
    "heading": "What does a mobile app growth consultant check for retention?",
    "review": {
      "question": "What would a mobile app retention consultant investigate first?",
      "answer": "I start with the action that gives someone a reason to return. For a vehicle app it may be the next service date. For a shopping app it could be a saved item coming back in stock.",
      "steps": [
        "Bring installs, first completed tasks and day seven returns by channel.",
        "Compare groups of the same age. Check whether a new channel shifted the mix before blaming onboarding.",
        "Choose a single first-session change and judge it by repeat use, with opt-outs as a warning sign."
      ],
      "link": [
        "/tools/retention-rate-calculator",
        "Calculate exact-day app retention"
      ],
      "area": "Consumer app growth"
    },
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
    "heading": "How to evaluate a paywall change for a subscription app",
    "body": "Moving a paywall earns 20 extra purchases at ₹300 contribution each. Five extra full reversals at ₹300 each reduce that gain to ₹4,500. If the change also loses 50 renewals worth ₹100 each, the apparent gain becomes a ₹500 loss. Compare matched billing periods before expanding the test. A SaaS pricing consultant for subscription apps should also check renewal outcomes. A trial that converts after a deep discount may never renew at the regular price.",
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
    "heading": "How do incentives change the effective marketplace take rate?",
    "review": {
      "question": "When should you hire an ecommerce growth consultant for D2C checkout?",
      "answer": "I would start with checkout when shoppers select an available item but leave after delivery fees, a payment step or a promise about delivery time. If paid orders come back, the diagnosis changes.",
      "steps": [
        "Compare carts, checkout starts, paid orders and purchases kept after the return window.",
        "Split by size availability, postcode and payment method. Identify where the difference first appears.",
        "Estimate the margin recovered per cart before prioritizing a design change. Use a store’s own return costs for this decision."
      ],
      "link": [
        "/tools/customer-lifetime-value-calculator",
        "Estimate customer value after returns"
      ],
      "area": "Ecommerce conversion"
    },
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
      ],
      [
        "/benchmarks/d30-retention/ecommerce",
        "Review repeat purchases at day 30"
      ]
    ],
    "label": "Illustrative example",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/consulting/fractional-product-manager": {
    "application": {"heading": "What does a roadmap without an owner look like?", "example": "Suppose 14 decisions waited more than a week. Nine were disputes over priority between sales and engineering, three were about pricing and two about design.", "action": "Priority is the gap, so the role needs authority over the roadmap before anything else. Settle the nine first and record the reason for each. Count how many come back the following month.", "link": ["/blog/prioritization-frameworks-every-pm", "Choose a way to rank competing requests"]},
    "heading": "Do you need a fractional product manager yet?",
    "body": "List the product decisions that waited more than a week last month. Include scope, pricing, priority and anything two people each thought the other would settle. A founder can still handle two or three. When the list fills a page, the team is waiting for an owner. Then check who could have made each decision. One that needed a lawyer or a security specialist does not count, because a product manager would not have settled it either.",
    "links": [
      ["/tools/rice-score-calculator", "Score the waiting requests"],
      ["https://www.gov.uk/service-manual/the-team/what-each-role-does-in-service-team", "Compare with GOV.UK’s description of the role"]
    ]
  },
  "/consulting/saas-product-consultant": {
    "application": {"heading": "What would a SaaS onboarding audit uncover?", "example": "Suppose all 12 paying workspaces in the trial above shared a report. Trial to paid conversion is 30% among the 40 that shared one. Of the other 60, imagine 45 created a report but never shared it.", "action": "I would watch how an admin previews permissions before inviting a colleague. Test a read-only preview with randomly selected workspaces. Compare paid workspaces per trial after 30 days, even if a team never sends an invite. Teams that already intended to buy might share more.", "link": ["/blog/pricing-strategy-framework", "Compare a workspace price with a seat price"]},
    "heading": "Where do B2B SaaS trials stall before the first payment?",
    "review": {
      "question": "When should I hire a SaaS product consultant for onboarding?",
      "answer": "If trials grow while paid workspaces stall, I can help separate setup problems from weak purchase intent. My B2B portfolio provides context. The trial figures here are teaching examples.",
      "steps": [
        "Bring trial starts, first shared results, upgrades and renewals for two completed cohorts.",
        "I compare conversion at each step by company size and plan. This shows whether to test invitations, permissions or pricing first.",
        "The review defines an activation event, one experiment and a renewal check."
      ],
      "link": [
        "/work/upgrowth",
        "See how I worked across four products"
      ],
      "area": "SaaS onboarding"
    },
    "body": "Twenty employees in one organisation can produce 20 logins and one buying decision. Of 100 trial workspaces, 40 share a first report and 12 upgrade. That is 12% of all trials. Check whether those paid teams are still sharing reports next month before rewarding the change. A SaaS growth consultant for activation and churn should check whether the first shared result happens again after billing starts. Compare paid teams of the same age before drawing a conclusion.",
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
