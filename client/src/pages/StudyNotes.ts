import type { Reading } from "./ReadingNote";

export const notes: Record<string, Reading> = {
  "/work/loanwiser": {
    "heading": "How do you audit a loan approval funnel across lenders?",
    "body": "Yogesh Yadav worked on matching Loanwiser applicants to lenders. A single application can go to more than one bank. Measure applicants receiving at least one approval separately from approvals per bank submission. Then compare disbursements per approved applicant. For example, suppose 100 applicants generate 150 submissions. If 70 submissions are approved for 60 distinct applicants, the bank approval rate is 46.7% while 60% of applicants received an approval. These illustrative rates answer different questions. For a loan application routing case study, ask how many borrowers gained a usable offer. Getting a second approval for someone already approved changes bank-level totals without changing applicant access.",
    "links": [
      [
        "/consulting/fintech-product-consultant",
        "Review a fintech funnel"
      ],
      [
        "/case-study/crm-180k-transactions",
        "Scaling the CRM"
      ],
      [
        "/about-yogesh-yadav",
        "About Yogesh Yadav"
      ]
    ],
    "label": "How to read the case",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate",
      "GOV.UK · measuring task completion"
    ]
  },
  "/work/carinfo": {
    "application": {"heading": "How would I measure vehicle ownership app retention?", "example": "As an automotive app growth consultant, I would time vehicle service reminders around the next task a driver actually has. Suppose 1,000 consenting drivers have a service due this month. Randomly send an optional reminder to 500 and leave 500 on the usual journey.", "action": "If 105 reminded drivers record a service within 30 days versus 90 in the other group, that is 21% versus 18%. Check uncertainty and opt-outs before expanding the test. A recorded service confirms an app action. It takes a garage record to verify the visit.", "link": ["/tools/retention-rate-calculator", "Calculate retention for a group of drivers"]},
    "heading": "How did CarInfo measure daily and monthly automotive app growth?",
    "review": {
      "question": "Who can help improve retention in a vehicle ownership app?",
      "answer": "At CarInfo I worked on the journey from a first vehicle check to repeat use. For a vehicle app, a completed ownership task is a better starting point than the number of reminder opens.",
      "steps": [
        "Group drivers by their next due date and record who agreed to reminders.",
        "Compare completed tasks for drivers with similar due dates. Exclude repeated checks of one vehicle from the driver count.",
        "Use opt-outs and complaints to decide whether a reminder creates too much friction."
      ],
      "link": [
        "/case-study/scalable-notification-system",
        "Check how to prevent duplicate reminders"
      ],
      "area": "Automotive retention"
    },
    "body": "I’m Yogesh Yadav. As a Senior Product Manager at CarInfo, I worked on the automotive app’s growth. Our team grew daily active users from about 350,000 to over 1.2 million. Monthly active users grew from 3.8 million to over 45 million. When checking growth, count a driver only once in each reporting window, even if they open several vehicle records. Check changes to identifiers and event definitions before attributing an increase to a new feature.",
    "links": [
      [
        "/case-study/carinfo-45m-mau",
        "How CarInfo grew monthly usage"
      ],
      [
        "/case-study/insurance-funnel-1200-growth",
        "Insurance checkout results"
      ],
      [
        "/case-study/user-acquisition-cac-30",
        "Reducing acquisition cost"
      ],
      [
        "/consulting/consumer-app-growth-consultant",
        "Plan a retention review"
      ]
    ],
    "label": "How to read the case",
    "source": [
      "https://support.google.com/analytics/answer/12253918?hl=en",
      "Google Analytics · defining user counts"
    ]
  },
  "/work/knipex": {
    "heading": "How to test a product distribution assumption in India",
    "body": "A useful field question is “What did you use the last time this job came up?” Follow it with where the buyer found the tool and who approved the cost. A buyer who has never seen a demonstration has a different objection from one who has tried the grip and rejected the price.",
    "links": [
      [
        "/blog/research-beyond-surveys",
        "User research methods"
      ],
      [
        "/blog/how-to-build-winning-product-strategy",
        "Product strategy framework"
      ]
    ],
    "label": "How to read the case",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/work/upgrowth": {
    "heading": "How to share product decisions across multiple consumer platforms",
    "body": "A team can own the design of its activation flow while a shared platform owner decides which events all products must record. When comparing results across teams, retain the meaning of activation for each product and the period in which it was measured. One blended percentage hides both differences.",
    "links": [
      [
        "/blog/product-leadership-vs-management",
        "Product leadership vs management"
      ],
      [
        "/blog/managing-cross-functional-teams",
        "Cross functional teams"
      ],
      [
        "/blog/data-driven-product-culture",
        "Data driven product culture"
      ],
      [
        "/about-yogesh-yadav",
        "About Yogesh Yadav"
      ],
      [
        "/consulting/saas-product-consultant",
        "Plan an onboarding review for a SaaS workspace"
      ]
    ],
    "label": "How to read the case",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/case-study/carinfo-45m-mau": {
    "heading": "What does the CarInfo monthly active user growth case study measure?",
    "body": "The 3.8M to 45M+ figure counts monthly active users. Yogesh Yadav separately reports growth from about 350K to 1.2M+ daily active users. To check monthly growth, separate continuing, returning and newly active drivers, then deduplicate each person within the month. A one-day audience count measures a different behaviour.",
    "links": [
      [
        "/work/carinfo",
        "Compare daily and monthly figures with public CarInfo sources"
      ],
      [
        "/blog/metrics-that-matter-product-managers",
        "Product metrics"
      ],
      [
        "/about-yogesh-yadav",
        "About Yogesh Yadav"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://support.google.com/analytics/answer/12253918?hl=en",
      "Google Analytics · defining user counts"
    ]
  },
  "/case-study/insurance-funnel-1200-growth": {
    "application": {"heading": "Where does insurance checkout conversion break down?", "example": "As an insurtech product consultant, I would follow each selected quote for seven days. If 500 customers choose a quote, 400 pay and 380 receive a policy, quote to policy conversion is 76%. Of the 400 who paid, 5% still have no policy.", "action": "First reconcile the 20 payments with insurer records and refunds. Then split the 100 unpaid quotes by premium changes, document requests and payment errors. Assign each customer one final outcome so retries cannot inflate conversion.", "link": ["/consulting/product-monetisation-consultant", "Review payment conversion and revenue per policy"]},
    "heading": "How do you diagnose payment failures in motor insurance checkout?",
    "review": {
      "question": "Who can audit quote to policy conversion in motor insurance?",
      "answer": "I review the gap between choosing a quote, paying and receiving a policy. At CarInfo my product work included motor insurance. The reported payment result is a team outcome.",
      "steps": [
        "Bring aggregate counts for chosen quotes, payments, issued policies and refunds for the same period.",
        "Reconcile successful payments without policies first. Split unresolved cases by insurer and time since payment.",
        "The review identifies which state needs a status update, which needs reconciliation and which can safely offer a retry."
      ],
      "link": [
        "/case-study/fintech-trust-ui-patterns",
        "See how a pending payment can be explained"
      ],
      "area": "Insurance checkout"
    },
    "body": "I’m Yogesh Yadav. I worked on the motor insurance journey at CarInfo. Moving from 39 to 71 completed payments for every 100 eligible starts is a 32 percentage point gain, or about 82% relative growth. It cannot explain the full revenue change alone. Compare the number reaching payment, the number of policies actually issued and the amount per policy in the same period. To diagnose a payment failure, match the order ID to the attempt, callback and final policy state. Resolve successful charges without a policy before asking anyone to retry.",
    "links": [
      [
        "/blog/funnel-analysis-product-managers",
        "Work through a conversion funnel"
      ],
      [
        "/consulting/fintech-product-consultant",
        "Check payment attempts against paid orders"
      ],
      [
        "/work/carinfo",
        "CarInfo growth story"
      ]
    ],
    "source": [
      "https://razorpay.com/docs/webhooks/payments",
      "Razorpay · payment events and states"
    ],
    "label": "Measurement notes"
  },
  "/case-study/crm-180k-transactions": {
    "heading": "How to test a CRM that handles 180,000 transactions",
    "body": "A monthly total hides month-end spikes. Replay a burst of incoming records, stop one worker, then replay the same batch. Each transaction should appear once in the ledger and the report should reconcile after the queue drains. Measure the oldest pending record alongside throughput.",
    "links": [
      [
        "/blog/what-makes-product-scalable",
        "Product scalability"
      ],
      [
        "/case-studies/product",
        "Scaling case studies"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://web.dev/articles/vitals",
      "web.dev · measuring web performance"
    ]
  },
  "/case-study/user-acquisition-cac-30": {
    "heading": "How to reduce app acquisition cost without losing repeat buyers",
    "body": "Imagine paying ₹100,000 for 1,000 customers, then ₹70,000 for another 1,000. CAC falls 30%. If only 350 of the second group return against 500 of the first, both groups cost ₹200 per retained customer. Keep the same return window before reallocating spend.",
    "links": [
      [
        "/tools/customer-acquisition-cost-calculator",
        "Compare acquisition costs"
      ],
      [
        "/blog/reduce-customer-acquisition-cost",
        "Reduce customer acquisition cost"
      ],
      [
        "/case-studies/growth",
        "Growth case studies"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/how-to-set-performance-metrics-for-your-service",
      "GOV.UK · setting performance metrics"
    ]
  },
  "/case-study/ml-insurance-prediction": {
    "heading": "When to use an insurance purchase propensity score",
    "body": "Freeze inputs before the offer appears. A completed payment after the offer would leak the answer into training. At a fixed number of placements, compare policies issued under scoring with the same number under a renewal-date rule. Check complaints from people repeatedly shown an irrelevant offer.",
    "links": [
      [
        "/case-study/real-time-intent-scoring-engine",
        "Real-time intent scoring"
      ],
      [
        "/case-studies/machine-learning",
        "Machine learning cases"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
  "/case-study/predict-high-ltv-users-ml": {
    "heading": "How to test a machine learning prediction of customer lifetime value",
    "body": "Sort a completed cohort into five bands using only the signals available during the first week. Compare predicted and realised margin after the same follow-up interval. A model can rank the bands correctly while overstating the money available for acquisition in every band.",
    "links": [
      [
        "/tools/customer-lifetime-value-calculator",
        "Calculate customer lifetime value"
      ],
      [
        "/case-study/ml-reduce-cac-segmentation",
        "Acquisition segmentation"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
  "/case-study/real-time-intent-scoring-engine": {
    "heading": "When does a real-time purchase intent score expire?",
    "body": "An abandoned quote can justify a reminder. If payment succeeds before dispatch, the completed transaction must cancel that reminder. Test delayed events and an unavailable scoring service together. The safe fallback is to suppress the prompt until the transaction state is clear.",
    "links": [
      [
        "/case-study/scalable-notification-system",
        "Notification delivery"
      ],
      [
        "/case-study/ml-insurance-prediction",
        "Insurance purchase prediction"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
  "/case-study/ml-reduce-cac-segmentation": {
    "heading": "How to test whether audience segmentation cut acquisition cost",
    "body": "Hold spend constant for a small comparison group. Measure what share of its customers are still profitable after the refund window closes. A smaller budget alone can reduce total cost while leaving the cost of acquiring a profitable user unchanged.",
    "links": [
      [
        "/case-study/user-acquisition-cac-30",
        "Reducing acquisition cost"
      ],
      [
        "/case-study/predict-high-ltv-users-ml",
        "Predicting customer value"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
  "/case-study/predict-user-dropoff-churn-model": {
    "heading": "How to test an app churn prediction model with an intervention",
    "body": "For a weekly product, define the future absence you are predicting before choosing a threshold. Randomly hold out some high-risk users. If 30 of 100 contacted users and 25 of 100 untreated users return, the observed difference is five points. A response by itself does not tell you whether the reminder helped.",
    "links": [
      [
        "/blog/product-analytics-improve-retention",
        "Product analytics"
      ],
      [
        "/blog/ab-testing-product-decisions",
        "Plan an A/B test"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
  "/case-study/ml-user-clustering-insurance": {
    "heading": "How to validate insurance customer segments before targeting",
    "body": "A recent quote shopper may need a clearer comparison. Someone returning after a missed renewal may need to confirm what changed. Reassign both groups on a later cohort and measure completed renewals. Retire a segment when it no longer changes the next helpful action. When testing customer segmentation using machine learning, compare the next action in each group against a simple rule such as days since the last quote. Keep the model only if the decision improves.",
    "links": [
      [
        "/case-study/fintech-trust-ui-patterns",
        "Trust in financial UX"
      ],
      [
        "/case-studies/machine-learning",
        "Machine learning cases"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
  "/case-study/scaling-moneyratefinder-growth": {
    "heading": "What counts as a useful visit to a remittance comparison site?",
    "body": "Count a comparison once the visitor has selected a corridor, entered an amount and seen at least two current offers. Separate that event from an outbound provider click. A high-traffic corridor with stale rates can make a successful search programme look like a poor product.",
    "links": [
      [
        "/case-study/seo-moat-remittance",
        "Remittance SEO"
      ],
      [
        "/case-study/comparison-platform-india",
        "Building a comparison platform"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://developers.google.com/search/docs/monitor-debug/search-console-start",
      "Google Search · measuring search performance"
    ]
  },
  "/case-study/insurance-cta-2x-growth": {
    "heading": "How can a team test insurance cross-sell without losing repeat users?",
    "body": "The measured result is a change in insurance clicks. It does not establish a retention effect. To test that separately, randomise eligible drivers after they finish their vehicle check. Compare issued policies, opt-outs and the share who complete another vehicle task within 30 days. Keep the original task available even when someone dismisses the offer.",
    "links": [
      [
        "/case-study/microcopy-ctr-increase",
        "Testing button copy"
      ],
      [
        "/blog/ab-testing-product-decisions",
        "Plan an A/B test"
      ],
      [
        "/consulting/product-monetisation-consultant",
        "Evaluate cross-sell contribution"
      ],
      [
        "/case-study/insurance-funnel-1200-growth",
        "Follow the insurance quote through payment"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://firebase.google.com/docs/ab-testing/abtest-config",
      "Firebase · setting up a controlled experiment"
    ]
  },
  "/case-study/growth-loop-repeat-users": {
    "heading": "Where does a growth loop for repeat app usage break?",
    "body": "Trace the original action, saved state and next visit together. A person who taps a reminder and finds an empty result has completed the notification event but missed the useful action. Compare completed second tasks among equally old signup groups.",
    "links": [
      [
        "/blog/growth-loops-product-management",
        "Growth loops"
      ],
      [
        "/case-study/scalable-notification-system",
        "Notification delivery"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · comparing cohorts"
    ]
  },
  "/case-study/funnel-dropoff-ux-optimization": {
    "heading": "How do you prioritize checkout funnel drop-off fixes?",
    "body": "A loss of 300 from 1,000 entrants is 30%. A later loss of 100 from 150 is about 67%. Recovering a tenth of each loss yields 30 and ten people respectively. Compare expected purchases after the remaining steps before choosing the larger opportunity.",
    "links": [
      [
        "/blog/funnel-analysis-product-managers",
        "Work through a conversion funnel"
      ],
      [
        "/case-study/reduce-cognitive-load",
        "Simplifying a choice"
      ],
      [
        "/consulting/marketplace-product-consultant",
        "Review the checkout steps behind lost orders"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://www.gov.uk/service-manual/measuring-success/measuring-completion-rate",
      "GOV.UK · measuring task completion"
    ]
  },
  "/case-study/zero-cost-growth-engine": {
    "heading": "What does zero paid acquisition really cost?",
    "body": "Allow ₹60,000 for engineering and ₹20,000 for support in an illustrative month. With 400 retained new users the cost is ₹200 each, even with no ad spend. Include the value of maintenance when comparing this route with a paid campaign.",
    "links": [
      [
        "/blog/reduce-customer-acquisition-cost",
        "Reduce customer acquisition cost"
      ],
      [
        "/blog/growth-loops-product-management",
        "Growth loops"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://developers.google.com/search/docs/monitor-debug/search-console-start",
      "Google Search · measuring search performance"
    ]
  },
  "/case-study/cab-fare-comparison-engine": {
    "heading": "How to compare cab fares when a quoted price expires",
    "body": "A quote of ₹240 from ten minutes ago and a fresh quote of ₹265 are different promises. Show the age of each quote. Refresh the older fare before recommending it and let users see the other option if the refresh fails. Check the final booked price against the last displayed price.",
    "links": [
      [
        "/case-study/comparison-platform-india",
        "Building a comparison platform"
      ],
      [
        "/consulting/marketplace-product-consultant",
        "Marketplace consulting"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://www.nngroup.com/articles/usability-testing-101/",
      "Nielsen Norman Group · usability testing"
    ]
  },
  "/case-study/comparison-platform-india": {
    "heading": "How to compare offers on an Indian consumer marketplace",
    "body": "Use the same amount and date for each offer. Show fees, final value and time last checked together. When an offer is unavailable, explain why it is missing. Mark a sponsored placement separately so a reader can reproduce the default sort from the numbers.",
    "links": [
      [
        "/consulting/marketplace-product-consultant",
        "Marketplace consulting"
      ],
      [
        "/case-study/scaling-moneyratefinder-growth",
        "Remittance comparisons"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://www.nngroup.com/articles/usability-testing-101/",
      "Nielsen Norman Group · usability testing"
    ]
  },
  "/case-study/scalable-notification-system": {
    "heading": "How a notification system can prevent duplicate reminders",
    "body": "Imagine a worker sends a reminder and loses the acknowledgement. A retry should reuse the same event key. Recheck whether the person already acted or opted out before dispatch. Monitor duplicate sends alongside delivery rate and subscription changes.",
    "links": [
      [
        "/case-study/real-time-intent-scoring-engine",
        "Real-time intent scoring"
      ],
      [
        "/case-study/growth-loop-repeat-users",
        "Repeat-use growth loop"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://developer.android.com/develop/ui/views/notifications/notification-permission",
      "Android · notification permission"
    ]
  },
  "/case-study/finance-calculator-app-retention": {
    "heading": "How do calculator tools affect finance app retention?",
    "body": "Separate an edit within one visit from a later visit that changes an assumption. Measure both on the original calculation cohort. A useful return could be someone comparing a new quote a week later. A forced reload in the first session should count once.",
    "links": [
      [
        "/tools/customer-lifetime-value-calculator",
        "Calculate customer lifetime value"
      ],
      [
        "/tools/retention-rate-calculator",
        "Calculate retention and churn"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://support.google.com/analytics/answer/9670133?hl=en",
      "Google Analytics · comparing cohorts"
    ]
  },
  "/case-study/mvp-in-7-days": {
    "heading": "How to build a minimum viable product in seven days",
    "body": "A sample scope plan puts the risky assumption on day one, a clickable flow on days two and three, instrumentation on day four and observed use on days five and six. Decide on day seven whether repeat visits justify another week. Keep custom dashboards out until the core action has evidence. The proof of concept vs MVP decision depends on what you need to learn. A working integration answers whether data can move between two systems. A pilot with customers tests whether anyone completes the task.",
    "links": [
      [
        "/blog/sprint-planning-best-practices",
        "Sprint planning"
      ],
      [
        "/blog/how-to-build-winning-product-strategy",
        "Product strategy framework"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://www.nngroup.com/articles/usability-testing-101/",
      "Nielsen Norman Group · usability testing"
    ]
  },
  "/case-study/ux-redesign-conversion-28": {
    "heading": "How to interpret conversion lift after a checkout UX redesign",
    "body": "A 28% relative increase would move a hypothetical 5% starting rate to 6.4%, a gain of 1.4 percentage points. Compare mobile and desktop separately using the same entry event. Confirm that a changed mix of devices cannot explain the combined movement.",
    "links": [
      [
        "/case-studies/design",
        "UX design cases"
      ],
      [
        "/blog/ab-testing-product-decisions",
        "Plan an A/B test"
      ]
    ],
    "label": "Measurement notes",
    "source": [
      "https://firebase.google.com/docs/ab-testing/abtest-config",
      "Firebase · setting up a controlled experiment"
    ]
  },
  "/case-study/fintech-trust-ui-patterns": {
    "heading": "How to show a pending payment without losing customer trust",
    "body": "A customer who has been debited needs a visible reference, a current status and a safe next action. Keep a second payment unavailable while the first is unresolved. Give a support route when a refresh cannot confirm the outcome. Test whether users can explain what happens next.",
    "links": [
      [
        "/consulting/fintech-product-consultant",
        "Review a fintech funnel"
      ],
      [
        "/case-study/microcopy-ctr-increase",
        "Testing button copy"
      ]
    ],
    "source": [
      "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html",
      "W3C · identifying form errors"
    ],
    "label": "Measurement notes"
  },
  "/case-study/microcopy-ctr-increase": {
    "heading": "How to test microcopy against a completed customer action",
    "body": "“Income” leaves a borrower guessing which amount belongs in the field. “Monthly take-home income in rupees” specifies period, basis and unit when that is what the lender requires. Compare correction rates and completed applications as well as taps on Continue.",
    "links": [
      [
        "/case-study/insurance-cta-2x-growth",
        "Testing an insurance CTA"
      ],
      [
        "/case-study/fintech-trust-ui-patterns",
        "Trust in financial UX"
      ]
    ],
    "source": [
      "https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html",
      "W3C · identifying form errors"
    ],
    "label": "Measurement notes"
  },
  "/case-study/reduce-cognitive-load": {
    "heading": "How to reduce cognitive load in a checkout flow",
    "body": "Keep total cost and the meaningful difference between offers in the first view. Move secondary explanations behind a labelled disclosure. Ask a first-time reader to choose an offer and explain the trade-off. A faster choice that misses a fee is a failed simplification.",
    "links": [
      [
        "/blog/user-centric-product-thinking",
        "User research for product managers"
      ],
      [
        "/case-study/funnel-dropoff-ux-optimization",
        "Reducing funnel drop-off"
      ]
    ],
    "source": [
      "https://www.nngroup.com/articles/which-ux-research-methods/",
      "Nielsen Norman Group · choosing a research method"
    ],
    "label": "Measurement notes"
  },
  "/case-study/seo-0-to-100k": {
    "heading": "What counts toward 100K monthly organic sessions?",
    "body": "The result refers to monthly organic sessions on the project by month 14. A person can start more than one session. To reproduce the comparison, keep the analytics channel definition stable and compare new and established landing pages separately. The public case does not provide an independent traffic export.",
    "links": [
      [
        "/case-studies/seo",
        "SEO case studies"
      ],
      [
        "/blog/programmatic-seo-guide",
        "Programmatic seo"
      ]
    ],
    "source": [
      "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      "Google Search Central · useful, reliable content"
    ],
    "label": "Measurement notes"
  },
  "/case-study/seo-moat-remittance": {
    "heading": "How to match a remittance comparison to a search query",
    "body": "For a transfer of 1,000 units, a provider charging a fee of 10 before conversion at 83 delivers 82,170. A fee-free provider converting at 82 delivers 82,000. Show when the rates were collected. These are example inputs. Measure corridor comparisons separately from the search sessions that led to them.",
    "links": [
      [
        "/case-studies/seo",
        "SEO case studies"
      ],
      [
        "/case-study/scaling-moneyratefinder-growth",
        "Remittance comparisons"
      ]
    ],
    "source": [
      "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      "Google Search Central · useful, reliable content"
    ],
    "label": "Measurement notes"
  },
  "/case-study/rank-1-fintech-keywords": {
    "heading": "How to verify whether a page outranks a fintech competitor",
    "body": "Filter to one query and one landing page. Compare the same country, device and dates in successive periods. A first-place observation on an insurance comparison cannot establish a permanent national rank. The public account does not include a country-by-device export for independent verification.",
    "links": [
      [
        "/case-studies/seo",
        "SEO case studies"
      ],
      [
        "/case-study/seo-moat-remittance",
        "Remittance SEO"
      ]
    ],
    "source": [
      "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      "Google Search Central · useful, reliable content"
    ],
    "label": "Measurement notes"
  },
  "/case-study/programmatic-seo-calculators": {
    "heading": "How to measure programmatic SEO for financial calculator pages",
    "body": "A customer acquisition worksheet needs spend and new paying customers. A lifetime value worksheet needs margin, purchasing frequency and duration. Each leads to a different budget decision. A second page that changes only a city name while keeping every input and result identical adds no such value.",
    "links": [
      [
        "/tools/customer-acquisition-cost-calculator",
        "Compare acquisition costs"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Calculate customer lifetime value"
      ],
      [
        "/blog/programmatic-seo-guide",
        "Programmatic seo"
      ]
    ],
    "source": [
      "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
      "Google Search Central · useful, reliable content"
    ],
    "label": "Measurement notes"
  },
  "/case-study/ai-recommendation-engine": {
    "heading": "When should a financial recommendation system stop suggesting a product?",
    "body": "Before recommending the next offer, check that it is still available and relevant to the current stage. Someone reviewing an existing quote may need the original terms rather than another product. If the stage is uncertain, let the visitor resume the quote without another prompt. A machine learning recommendation system needs an explicit way to return no suggestion. For example, suppress a renewal offer once the customer has completed the purchase.",
    "links": [
      [
        "/case-study/real-time-intent-scoring-engine",
        "Real-time intent scoring"
      ],
      [
        "/blog/building-ai-first-products",
        "AI first products"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
  "/case-study/ml-ux-growth-3x-conversion": {
    "heading": "How to separate machine learning and UX effects on conversion",
    "body": "Compare the old interface, interface change alone, scoring alone and both changes together when traffic allows. Keep eligibility fixed. If the releases overlap without separate groups, report the combined movement. It cannot reliably be assigned to the model or the design in isolation.",
    "links": [
      [
        "/blog/ab-testing-product-decisions",
        "Plan an A/B test"
      ],
      [
        "/case-study/ai-recommendation-engine",
        "Financial recommendations"
      ],
      [
        "/case-study/ux-redesign-conversion-28",
        "Checkout redesign"
      ]
    ],
    "source": [
      "https://developers.google.com/machine-learning/guides/rules-of-ml",
      "Google · rules of machine learning"
    ],
    "label": "Measurement notes"
  },
};
