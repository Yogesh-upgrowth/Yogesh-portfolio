import type { ExampleData } from "@/components/Example";

export const guideExamples: Record<string, ExampleData> = {
  "monetization-models-digital-products": {
    "title": "App monetization models at the same traffic level",
    "rows": [
      [
        "Model",
        "Value event",
        "Failure risk"
      ],
      [
        "Subscription",
        "Repeat monthly use",
        "Paywall before first value"
      ],
      [
        "Ads",
        "Useful free sessions",
        "Interrupting payment"
      ],
      [
        "Transaction fee",
        "Successful purchase",
        "Costs on failed attempts"
      ]
    ],
    "note": "An app earns ₹8 on 900 successful payments and spends ₹3 on each of 100 failures. That leaves ₹6,900 before other costs. If an early paywall cuts completed payments, measure the lost fees against new subscription profit.",
    "links": [
      [
        "Compare customer lifetime value",
        "/tools/customer-lifetime-value-calculator"
      ],
      [
        "Review monetisation",
        "/consulting/product-monetisation-consultant"
      ]
    ]
  },
  "reduce-customer-acquisition-cost": {
    "title": "How to reduce customer acquisition cost by channel",
    "rows": [
      [
        "Channel",
        "Spend and new payers",
        "CAC and D30"
      ],
      [
        "Paid",
        "₹60,000 for 200",
        "₹300 · 8%"
      ],
      [
        "Referral",
        "₹20,000 for 200",
        "₹100 · 20%"
      ],
      [
        "Blended",
        "₹80,000 for 400",
        "₹200 · 14%"
      ]
    ],
    "note": "Both channels brought 200 customers. Moving budget to referral makes sense only if the next group converts at a similar rate. Track the additional cost per retained payer and hold acquisition windows constant.",
    "links": [
      [
        "Calculate CAC",
        "/tools/customer-acquisition-cost-calculator"
      ],
      [
        "See ML segmentation",
        "/case-study/ml-reduce-cac-segmentation"
      ],
      [
        "Compare customer lifetime value",
        "/tools/customer-lifetime-value-calculator"
      ]
    ]
  },
  "north-star-metrics-how-to": {
    "title": "North Star metric examples and guardrails",
    "rows": [
      [
        "Product",
        "User value and metric",
        "Guardrail"
      ],
      [
        "Fintech",
        "Cover secured · weekly policies per eligible shopper",
        "30-day cancellations"
      ],
      [
        "SaaS",
        "Work shared · weekly exports per active team",
        "Failed exports"
      ],
      [
        "Marketplace",
        "Need met · fulfilled orders per active buyer",
        "Refunds"
      ]
    ],
    "note": "Break policies issued into eligible shoppers × quote rate × payment rate × issuance rate. A new payment prompt can raise purchases while cancellations climb. Review both together before expanding the change.",
    "links": [
      [
        "See AARRR metrics",
        "/blog/metrics-that-matter-product-managers"
      ],
      [
        "Take the growth diagnostic",
        "/product-growth-score"
      ]
    ]
  },
  "metrics-that-matter-product-managers": {
    "title": "AARRR metrics for a payments app",
    "rows": [
      [
        "Stage",
        "Weekly cohort definition",
        "Guardrail"
      ],
      [
        "Acquisition",
        "First opens ÷ ad clicks",
        "Spend per opener"
      ],
      [
        "Activation",
        "First payments in 24 hours ÷ verified accounts",
        "Failed transfers"
      ],
      [
        "Retention",
        "Week 2 repeat payers ÷ week 1 payers",
        "Reversals"
      ],
      [
        "Referral",
        "Accepted invitations in 7 days ÷ invitations sent",
        "Spam reports"
      ],
      [
        "Revenue",
        "Fee revenue in 7 days ÷ new payers",
        "Refunds"
      ]
    ],
    "note": "If 280 of 400 verified accounts pay within 24 hours, activation is 70%. If it falls while failures rise, inspect provider errors before redesigning signup. Count each account once and wait for every observation window to close.",
    "links": [
      [
        "Define activation",
        "/blog/activation-metrics-product-growth"
      ],
      [
        "Take the growth diagnostic",
        "/product-growth-score"
      ],
      [
        "Compare benchmarks",
        "/benchmarks"
      ]
    ]
  },
  "retention-strategies-consumer-apps": {
    "title": "Customer retention strategies by return window",
    "rows": [
      [
        "Day",
        "Trigger and experiment",
        "When to skip"
      ],
      [
        "D1",
        "Incomplete setup · resume at last saved step",
        "The user already finished elsewhere"
      ],
      [
        "D7",
        "Unfinished recurring task · show saved preferences",
        "The task happens monthly"
      ],
      [
        "D30",
        "Upcoming renewal · test a timely reminder",
        "No renewal is due"
      ]
    ],
    "note": "Compare each experiment with an untreated group. Measure completed tasks after the reminder and opt-outs alongside opens. A lift in opens without a completed task is a reason to change the experiment.",
    "links": [
      [
        "Calculate retention",
        "/tools/retention-rate-calculator"
      ],
      [
        "Download the cohort workbook",
        "/templates/cohort-analysis"
      ],
      [
        "Review app activation",
        "/consulting/consumer-app-growth-consultant"
      ]
    ]
  },
  "funnel-analysis-product-managers": {
    "title": "Conversion funnel analysis for an insurance checkout",
    "rows": [],
    "note": "Count unique people from one cohort over seven days. In this example the biggest numerical loss is before quote start. The steepest percentage loss is before payment attempts. First test a clearer quote entry point, then check whether additional starts survive to purchase.",
    "links": [
      [
        "Plan a checkout test",
        "/blog/ab-testing-product-decisions"
      ],
      [
        "Read the insurance funnel case",
        "/case-study/insurance-funnel-1200-growth"
      ],
      [
        "Review app activation",
        "/consulting/consumer-app-growth-consultant"
      ]
    ]
  },
  "ab-testing-product-decisions": {
    "title": "A checkout A/B test you can review before launch",
    "rows": [
      [
        "Decision",
        "Plan"
      ],
      [
        "Hypothesis",
        "Showing total cost before payment reduces exits"
      ],
      [
        "Primary outcome",
        "Paid orders within 24 hours per assigned shopper"
      ],
      [
        "Minimum useful lift",
        "From 10% to 11% conversion"
      ],
      [
        "Window",
        "At least two complete weeks and the planned sample size"
      ],
      [
        "Guardrail",
        "Refunds per order within seven days"
      ]
    ],
    "note": "Randomise by shopper before rendering either price. Calculate sample size from baseline, target effect, power and significance level before launch. Run both arms over the same holiday dates. Wait for refunds to mature before deciding.",
    "links": [
      [
        "Try the funnel worksheet",
        "/blog/funnel-analysis-product-managers"
      ],
      [
        "Review app activation",
        "/consulting/consumer-app-growth-consultant"
      ]
    ]
  },
  "sprint-planning-best-practices": {
    "title": "A 45-minute sprint planning agenda",
    "rows": [
      [
        "Minutes",
        "Owner",
        "Decision"
      ],
      [
        "0–5",
        "Product lead",
        "Choose one measurable outcome"
      ],
      [
        "5–15",
        "Engineering lead",
        "Check capacity and dependencies"
      ],
      [
        "15–35",
        "Team",
        "Split stories and agree acceptance tests"
      ],
      [
        "35–45",
        "Facilitator",
        "Record exclusions and owners"
      ]
    ],
    "note": "Four engineers × ten days gives 40 person-days. Subtract four days of leave, six of support and four for release work. That leaves 26 person-days. If two stories require 18 and 12, split the second into a smaller test before committing.",
    "links": [
      [
        "Plan a roadmap",
        "/blog/roadmap-planning-practical-guide"
      ],
      [
        "Get the PRD template",
        "/templates/prd"
      ]
    ]
  },
  "writing-effective-prds-guide": {
    "title": "How to write a testable PRD",
    "rows": [
      [
        "Section",
        "What the reviewer needs"
      ],
      [
        "Problem",
        "Which people fail at which step"
      ],
      [
        "Success",
        "Eligible cohort, event and observation window"
      ],
      [
        "Requirement",
        "Starting state, user action and visible result"
      ],
      [
        "Release",
        "Launch condition, stop condition and owner"
      ]
    ],
    "note": "A product requirements document explains which user problem to solve and how to recognise success. Replace “make retries easy” with “given a pending application, when someone taps retry twice, show one status and create no duplicate.” The initial state, trigger and observable result each become a test.",
    "links": [
      [
        "Get the PRD template",
        "/templates/prd"
      ],
      [
        "Read the insurance funnel case",
        "/case-study/insurance-funnel-1200-growth"
      ]
    ]
  },
  "product-manager-interview-questions": {
    "title": "Product manager interview questions and worked answers",
    "rows": [
      [
        "Prompt",
        "What a strong answer includes"
      ],
      [
        "Insurance conversion dropped. Why?",
        "Reconcile paid policies with eligible quotes. Split by device and insurer, then check payment failures before changing copy."
      ],
      [
        "What would you ship first?",
        "Fix duplicate debits before a growth experiment. Set an owner and a stop condition."
      ],
      [
        "How would you measure a new dashboard?",
        "Count teams completing a decision in seven days and track failed exports."
      ],
      [
        "How would you handle stakeholder disagreement?",
        "Agree on an outcome, test the cheapest disputed assumption and set a decision date."
      ],
      [
        "Estimate daily payments in an Indian city.",
        "Assume 2 million adults × 60% users × 1.5 payments per day = 1.8 million. Vary frequency from 1 to 2 for 1.2–2.4 million. Check against merchant throughput."
      ],
      [
        "Estimate airport cab demand.",
        "Assume 40,000 arrivals per day × 30% cab share ÷ two riders = 6,000 trips. At 20–40% share expect 4,000–8,000. Compare with 1,000 drivers doing six trips each."
      ]
    ],
    "note": "Score each answer out of four. Give one point each for defining the problem, stating assumptions, checking evidence and making a decision. Both guesstimate questions use invented inputs for practice.",
    "links": [
      [
        "Practice questions and answers (PDF)",
        "/downloads/pm-practice.pdf"
      ],
      [
        "Build a PM portfolio",
        "/blog/building-pm-portfolio"
      ]
    ]
  },
  "building-pm-portfolio": {
    "title": "Two product manager portfolio layouts",
    "rows": [
      [
        "Page",
        "Lead with",
        "Show next"
      ],
      [
        "Insurance conversion",
        "Funnel and loss by step",
        "Change tested, timeline and remaining uncertainty"
      ],
      [
        "Acquisition cost",
        "Spend by channel",
        "Reallocation, payer mix and impact on volume"
      ]
    ],
    "note": "Try replacing “helped improve onboarding” with a specific contribution. An APM example might read “Reviewed 24 failed sessions and identified the retry step for testing.” A senior example might read “Moved spend between channels and held payer volume flat while CAC fell 12%.” Use your own evidence and link the underlying analysis.",
    "links": [
      [
        "Portfolio and resume worksheet (Word)",
        "/downloads/pm-portfolio.docx"
      ],
      [
        "Read the insurance funnel case",
        "/case-study/insurance-funnel-1200-growth"
      ],
      [
        "Read the CAC case",
        "/case-study/user-acquisition-cac-30"
      ]
    ]
  },
  "become-product-manager-india": {
    "title": "How to become a product manager in India in four weeks",
    "rows": [
      [
        "Week",
        "Assignment",
        "Evidence"
      ],
      [
        "1",
        "Choose a payment friction point",
        "A clearly defined user segment"
      ],
      [
        "2",
        "Interview five people with permission",
        "Anonymised observations"
      ],
      [
        "3",
        "Sketch a change and test it",
        "A prototype plus failure notes"
      ],
      [
        "4",
        "Present a decision",
        "A one-page portfolio case"
      ]
    ],
    "note": "For an internal transfer, use a workflow your team owns. For an associate PM role, show how you test assumptions. For a founder-led team, propose one small experiment that can inform a decision in a week. Keep project estimates separate from measured results.",
    "links": [
      [
        "Build a PM portfolio",
        "/blog/building-pm-portfolio"
      ],
      [
        "Practise interview questions",
        "/blog/product-manager-interview-questions"
      ]
    ]
  },
  "pm-career-path-complete-guide": {
    "title": "Product manager career path by decision scope",
    "rows": [
      [
        "Level",
        "Typical decision",
        "Evidence"
      ],
      [
        "APM",
        "Which step needs investigation?",
        "A reproducible funnel"
      ],
      [
        "PM",
        "Which experiment should ship?",
        "A launch review"
      ],
      [
        "Senior PM",
        "Where should two teams invest?",
        "A trade-off memo"
      ],
      [
        "Product lead",
        "Which outcome deserves funding?",
        "A portfolio review"
      ]
    ],
    "note": "A growth specialist can demonstrate incremental conversion and retention. A fintech specialist can show how they made a failure state recoverable and monitored errors. Scope varies by company, so compare decision rights as well as titles.",
    "links": [
      [
        "Assess PM skills",
        "/blog/core-skills-every-product-manager"
      ],
      [
        "Build a PM portfolio",
        "/blog/building-pm-portfolio"
      ]
    ]
  },
  "core-skills-every-product-manager": {
    "title": "Product manager skills checklist",
    "rows": [
      [
        "Skill",
        "Can you show this?"
      ],
      [
        "Discovery",
        "An interview insight that changed your plan"
      ],
      [
        "Analytics",
        "A cohort with the correct denominator"
      ],
      [
        "Prioritisation",
        "An idea you cut and the evidence behind it"
      ],
      [
        "Delivery",
        "An acceptance test for a failure state"
      ],
      [
        "Communication",
        "A one-page decision memo"
      ]
    ],
    "note": "Give yourself zero for missing evidence, one for a draft and two for an example another person used to make a decision. Pick the lowest score and build one concrete example this week.",
    "links": [
      [
        "Build a PM portfolio",
        "/blog/building-pm-portfolio"
      ],
      [
        "Compare frameworks",
        "/blog/prioritization-frameworks-every-pm"
      ]
    ]
  },
  "what-does-a-pm-actually-do": {
    "title": "What does a product manager do in a typical week?",
    "rows": [
      [
        "Day",
        "Decision",
        "Output"
      ],
      [
        "Monday",
        "Where did users stop?",
        "Funnel with one priority"
      ],
      [
        "Tuesday",
        "Why did they stop?",
        "Interview notes"
      ],
      [
        "Wednesday",
        "Which change should we test?",
        "A short PRD"
      ],
      [
        "Thursday",
        "What could go wrong?",
        "Failure-state review"
      ],
      [
        "Friday",
        "Should we expand the release?",
        "Decision log"
      ]
    ],
    "note": "The PM owns the outcome and trade-offs in this example. Design owns interaction detail and engineering owns the technical approach. Before a rollout, all three agree on the stop condition.",
    "links": [
      [
        "Assess PM skills",
        "/blog/core-skills-every-product-manager"
      ],
      [
        "Explore paths into product",
        "/blog/become-product-manager-india"
      ]
    ]
  },
  "pm-vs-product-owner-vs-project-manager": {
    "title": "Product manager vs project manager vs product owner",
    "rows": [
      [
        "Role",
        "Question on a retry release",
        "Output"
      ],
      [
        "Product manager",
        "Will this recover eligible applicants?",
        "Outcome and target"
      ],
      [
        "Product owner",
        "Which pending states are in scope?",
        "Ordered backlog and criteria"
      ],
      [
        "Project manager",
        "When are dependencies ready?",
        "Schedule, risks and owners"
      ]
    ],
    "note": "If the provider integration slips, the project manager surfaces the dependency, the product owner splits the backlog and the product manager decides whether a smaller release can still answer the original question. One person can cover several of these responsibilities.",
    "links": [
      [
        "See a PM’s week",
        "/blog/what-does-a-pm-actually-do"
      ],
      [
        "Plan a sprint",
        "/blog/sprint-planning-best-practices"
      ]
    ]
  },
  "prioritization-frameworks-every-pm": {
    "title": "MoSCoW prioritization for a fixed launch",
    "rows": [
      [
        "Priority",
        "Scope",
        "Person-days"
      ],
      [
        "Must",
        "Status lookup, duplicate protection, error state, support handoff",
        "3 + 3 + 2 + 2"
      ],
      [
        "Should",
        "Save progress, explain retry",
        "3 + 2"
      ],
      [
        "Could",
        "Progress bar, reminders",
        "2 + 2"
      ],
      [
        "Won’t this release",
        "Custom themes, badges",
        "2 + 1"
      ]
    ],
    "note": "Start with 15 person-days before the release. The ten essential days protect the retry path. The two Should items use the remaining five. Themes and badges do little to improve recovery. For optional work, Save progress scores 300 and Explain retry scores 225 using the quarterly estimates in the RICE calculator. Check what fits the release separately.",
    "links": [
      [
        "Score your ideas with RICE",
        "/tools/rice-score-calculator"
      ],
      [
        "Get the PRD template",
        "/templates/prd"
      ]
    ]
  },
  "roadmap-planning-practical-guide": {
    "title": "Three ways to present a product roadmap",
    "rows": [
      [
        "View",
        "Example",
        "Best for"
      ],
      [
        "Outcome",
        "Raise recovery after timeout from 30% to 40%",
        "Agreeing on success"
      ],
      [
        "Timeline",
        "Week 1 instrument, week 2 pilot, week 3 review",
        "Coordinating a dependency"
      ],
      [
        "Now Next Later",
        "Safe retry, clearer status, first payment",
        "Showing conditional priorities"
      ]
    ],
    "note": "Use the outcome view with leadership, the timeline with delivery partners and the horizon view at discovery reviews. Each view should point to the same owner and decision. If evidence changes, update all three together.",
    "links": [
      [
        "Get the roadmap template",
        "/templates/product-roadmap"
      ],
      [
        "Define a strategy",
        "/blog/how-to-build-winning-product-strategy"
      ]
    ]
  },
  "how-to-build-winning-product-strategy": {
    "title": "A one-page product strategy framework",
    "rows": [
      [
        "Decision",
        "Example"
      ],
      [
        "Market",
        "First-time applicants on mobile"
      ],
      [
        "Problem",
        "Users lose progress after provider timeouts"
      ],
      [
        "Excluded audience",
        "Repeat borrowers renewing an existing loan"
      ],
      [
        "Bet",
        "Resume a single pending application"
      ],
      [
        "Proof",
        "More verified completions in 24 hours with zero duplicates"
      ]
    ],
    "note": "Decide in advance what would weaken the strategy. If interviews and event logs show most losses are final eligibility decisions, shift the investigation to expectation setting before application.",
    "links": [
      [
        "Plan a roadmap",
        "/blog/roadmap-planning-practical-guide"
      ],
      [
        "Explore fintech consulting",
        "/consulting/fintech-product-consultant"
      ]
    ]
  },
  "agile-vs-scrum-vs-kanban": {
    "title": "Agile vs Scrum vs Kanban for one request",
    "rows": [
      [
        "Approach",
        "How the team handles a new retry request"
      ],
      [
        "Agile principles",
        "Test a small improvement with users and adapt"
      ],
      [
        "Scrum",
        "Discuss the change with the product owner and protect the sprint goal"
      ],
      [
        "Kanban",
        "Make urgency visible and pull the request when capacity opens"
      ]
    ],
    "note": "A duplicate debit may need an expedited path. Define who can invoke it, pause lower priority work explicitly and review the interruption afterwards. Teams can apply Agile principles with either workflow.",
    "links": [
      [
        "Plan a sprint",
        "/blog/sprint-planning-best-practices"
      ]
    ]
  },
  "ai-product-discovery-techniques": {
    "title": "How can AI help analyse user interviews?",
    "rows": [
      [
        "Step",
        "Illustrative interview review"
      ],
      [
        "Excerpt",
        "I tapped again because the screen stayed blank."
      ],
      [
        "Prompt",
        "Quote the action and uncertainty. Separate the observation from any hypothesis."
      ],
      [
        "Weak inference",
        "The user distrusts the provider."
      ],
      [
        "Human correction",
        "The evidence shows missing feedback. Trust was never discussed."
      ],
      [
        "Validation",
        "Compare repeat taps with latency and ask what response the person expected."
      ]
    ],
    "note": "Use permissioned, de-identified notes. Ask the tool to attach the original excerpt to each theme. Check the full transcript before assigning a cause or estimating frequency.",
    "links": [
      [
        "Evaluate AI tools",
        "/blog/ai-tools-product-managers"
      ],
      [
        "Write a PRD",
        "/blog/writing-effective-prds-guide"
      ]
    ]
  },
  "ai-tools-product-managers": {
    "title": "Compare AI tools for product managers on one PRD",
    "rows": [
      [
        "Task",
        "Same input",
        "Failure to watch for"
      ],
      [
        "Draft a brief",
        "Timeout interview excerpt",
        "Invented customer segment"
      ],
      [
        "Extract tests",
        "Pending and approved states",
        "Retry offered after approval"
      ],
      [
        "Summarise metrics",
        "90 completions in 300 timeouts",
        "Wrong denominator"
      ]
    ],
    "note": "Use this December 2026 evaluation sheet with each tool you are considering. Score one point per task for correct facts and one for traceability. Record the model version and rerun after upgrades. This is a reproducible exercise, with no vendor scores assumed.",
    "links": [
      [
        "Get the PRD template",
        "/templates/prd"
      ],
      [
        "Analyse interview notes",
        "/blog/ai-product-discovery-techniques"
      ]
    ]
  },
  "ai-changing-product-management": {
    "title": "AI product management with a human review step",
    "rows": [
      [
        "Stage",
        "What the model does",
        "What the PM checks"
      ],
      [
        "Discovery",
        "Groups retry complaints",
        "Quotes and contradictory examples"
      ],
      [
        "Planning",
        "Drafts acceptance tests",
        "Duplicate requests and approval races"
      ],
      [
        "Review",
        "Summarises conversion",
        "Source counts and mature cohorts"
      ]
    ],
    "note": "Suppose the model calls an increase from 30% to 40% a ten percent lift. The change is ten percentage points, about 33% relative. Recompute the result before sharing a recommendation.",
    "links": [
      [
        "Analyse interview notes",
        "/blog/ai-product-discovery-techniques"
      ],
      [
        "Get the PRD template",
        "/templates/prd"
      ]
    ]
  },
  "product-analytics-improve-retention": {
    "title": "A cohort walkthrough for product analytics",
    "rows": [
      [
        "Event",
        "Definition"
      ],
      [
        "install",
        "First observed install for a unique user"
      ],
      [
        "verified",
        "Confirmed verification within one day"
      ],
      [
        "payment_complete",
        "First successful payment within seven days"
      ],
      [
        "return_open",
        "Any open during the following calendar week"
      ]
    ],
    "note": "Compare people who verified quickly with those who did so later, split by channel. If paid and organic retention both decline while the pooled figure rises, inspect the channel mix. Use a product analytics cohort report or reproduce the calculation in the spreadsheet below.",
    "links": [
      [
        "Download the cohort workbook",
        "/templates/cohort-analysis"
      ],
      [
        "Calculate retention",
        "/tools/retention-rate-calculator"
      ]
    ]
  },
  "growth-loops-product-management": {
    "title": "Three product growth loops and where they break",
    "rows": [
      [
        "Input and action",
        "Output and cycle",
        "Failure"
      ],
      [
        "A saved policy prompts renewal",
        "Next policy saved annually",
        "Policy already renewed elsewhere"
      ],
      [
        "A rider shares a fare estimate",
        "A new rider compares and shares on the next trip",
        "Estimate goes stale"
      ],
      [
        "A team publishes a report",
        "A colleague joins and shares next week",
        "Access requires admin approval"
      ]
    ],
    "note": "Follow a cohort through one complete cycle. Ten invitations per person × 20% acceptance × 30% of invitees sharing again produces 0.6 new sharers per original sharer. The loop needs another source of entrants to sustain volume.",
    "links": [
      [
        "Read the repeat-users case",
        "/case-study/growth-loop-repeat-users"
      ],
      [
        "Review app activation",
        "/consulting/consumer-app-growth-consultant"
      ]
    ]
  },
  "activation-metrics-product-growth": {
    "title": "Activation rate formula for a payments app",
    "rows": [
      [
        "Step",
        "Unique users",
        "Window"
      ],
      [
        "Registration",
        "1,000",
        "Day 0"
      ],
      [
        "Verified accounts",
        "800",
        "Within one day"
      ],
      [
        "First completed payment",
        "320",
        "Within 24 hours of verification"
      ]
    ],
    "note": "Activation among verified accounts is 320 ÷ 800 = 40%. Registration to first payment is 32%. Both are useful if the denominator is clear. Test whether first payment predicts repeat use before adopting it as the activation event.",
    "links": [
      [
        "Try the funnel worksheet",
        "/blog/funnel-analysis-product-managers"
      ],
      [
        "Explore fintech consulting",
        "/consulting/fintech-product-consultant"
      ]
    ]
  },
  "pricing-strategy-framework": {
    "title": "Pricing strategy examples for SaaS and apps",
    "rows": [
      [
        "Plan",
        "Monthly bill for 1,000 actions",
        "Gross profit at ₹2 per action"
      ],
      [
        "Flat",
        "₹5,000",
        "₹3,000"
      ],
      [
        "Usage at ₹4 per action",
        "₹4,000",
        "₹2,000"
      ],
      [
        "Hybrid at ₹2,000 plus ₹3 per action",
        "₹5,000",
        "₹3,000"
      ]
    ],
    "note": "At 2,000 actions the flat plan leaves ₹1,000 while the hybrid leaves ₹4,000. Check whether a higher variable bill causes high-use customers to leave. Compare renewal and margin together.",
    "links": [
      [
        "Compare customer lifetime value",
        "/tools/customer-lifetime-value-calculator"
      ],
      [
        "Review monetisation",
        "/consulting/product-monetisation-consultant"
      ],
      [
        "Review SaaS growth",
        "/consulting/saas-product-consultant"
      ]
    ]
  },
  "product-led-growth-guide": {
    "title": "Product-led growth from first value to paid use",
    "rows": [
      [
        "Step",
        "Example",
        "Check"
      ],
      [
        "First value",
        "Team imports a file",
        "Successful import"
      ],
      [
        "Activation",
        "Team sends its first report",
        "Recipient views it"
      ],
      [
        "Referral",
        "Recipient starts a workspace",
        "Workspace publishes its own report"
      ],
      [
        "Revenue",
        "Team pays for scheduled reports",
        "First renewal"
      ]
    ],
    "note": "If 60 of 100 teams publish and only six recipients create a workspace, observe the recipient flow before adding signup prompts. Compare activated referred teams per publisher with paid upgrades per active team.",
    "links": [
      [
        "Model growth loops",
        "/blog/growth-loops-product-management"
      ],
      [
        "Review SaaS growth",
        "/consulting/saas-product-consultant"
      ]
    ]
  },
  "programmatic-seo-guide": {
    "title": "Programmatic SEO examples and publication checks",
    "rows": [
      [
        "Check",
        "Calculator page example"
      ],
      [
        "Distinct intent",
        "Does this answer a different calculation?"
      ],
      [
        "Unique value",
        "Can a visitor change the numbers and get a useful result?"
      ],
      [
        "Indexability",
        "Does the preferred URL return 200 with a matching canonical?"
      ],
      [
        "Discovery",
        "Can users reach it from a relevant guide and the sitemap?"
      ]
    ],
    "note": "A retention calculator and a cohort worksheet answer different questions. A separate page for every spelling of the same formula creates competing destinations. Inspect the rendered output and compare page-level queries before adding more variants.",
    "links": [
      [
        "View SEO case studies",
        "/case-studies/seo"
      ],
      [
        "Calculate retention",
        "/tools/retention-rate-calculator"
      ]
    ]
  },
  "generative-ai-writing-prds": {
    "title": "Check a generated PRD against one failure state",
    "rows": [],
    "note": "Give the model a timeout followed by late approval. Ask for the state transition and a test. Reject a draft that lets an approved application retry, then compare it with the worked example.",
    "links": [
      [
        "Get the PRD template",
        "/templates/prd"
      ]
    ]
  },
  "data-driven-product-culture": {
    "title": "How do I build a data-driven product culture?",
    "rows": [],
    "note": "Start a weekly decision log. Write the customer problem, a baseline, one metric that would change the decision and an owner. At the next review, check the prediction against a mature cohort. Record which assumption changed before choosing the next experiment.",
    "links": [
      [
        "Download the cohort workbook",
        "/templates/cohort-analysis"
      ],
      [
        "See AARRR metrics",
        "/blog/metrics-that-matter-product-managers"
      ]
    ]
  }
};
