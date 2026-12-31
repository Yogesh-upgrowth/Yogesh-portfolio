import type { Reading } from "./ReadingNote";

export const notes: Record<string, Reading> = {
  "/benchmarks/d1-retention/fintech": {
    "heading": "Day 1 retention for fintech apps after bank verification",
    "body": "Consider 1,000 installs. Of 600 verified users, 210 return the next day. Of 400 still waiting, 70 return. The blended rate of 28% hides a gap between 35% and 17.5%. Group people by status at the end of install day so a later verification cannot change the groups. Compare provider response times and the number who made a first successful transaction. A return just to check a pending status can signal friction.",
    "links": [
      [
        "/consulting/fintech-product-consultant",
        "Review a fintech funnel"
      ],
      [
        "/blog/activation-metrics-product-growth",
        "Activation rate"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d1-retention/ecommerce": {
    "heading": "Day 1 retail app retention after a shopper adds to cart",
    "body": "Of 500 retail installers, 90 return tomorrow. Suppose 60 only check delivery, 20 reopen a saved basket and ten browse again. The open rate is 18%, while only 4% of installers return to a saved basket. Separate customers with a pending order before testing a cart reminder. Compare a sale cohort with the next sale, using the same weekday and delivery promise.",
    "links": [
      [
        "/benchmarks/d7-retention/ecommerce",
        "Day 7 retention benchmark for e-commerce & retail apps"
      ],
      [
        "/blog/funnel-analysis-product-managers",
        "Conversion rate calculator"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d1-retention/gaming": {
    "heading": "Day 1 mobile game retention after the tutorial",
    "body": "In a cohort of 1,000 players, 800 finish the tutorial and 300 of them play tomorrow. Another 20 skip the tutorial and return. That gives 32% overall but 37.5% among finishers. People who finish may already be more motivated. Test a shorter tutorial within each acquisition channel and compare a completed round on day one, excluding automatic reward screens.",
    "links": [
      [
        "/benchmarks/d7-retention/gaming",
        "Day 7 retention benchmark for gaming apps"
      ],
      [
        "/blog/ab-testing-product-decisions",
        "Plan an A/B test"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d1-retention/health-fitness": {
    "heading": "Day 1 fitness app retention when a rest day is planned",
    "body": "A daily walking plan and a strength plan with rest days need different checks. If 100 of 400 installers return tomorrow the open rate is 25%. Suppose 150 were due to exercise and 90 completed the session. Adherence among those due is 60%. Show the next planned session at signup and look for missed sessions before triggering a reminder.",
    "links": [
      [
        "/benchmarks/d7-retention/health-fitness",
        "Day 7 retention benchmark for health & fitness apps"
      ],
      [
        "/blog/activation-metrics-product-growth",
        "Activation rate"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d7-retention/fintech": {
    "heading": "How does day 7 fintech app retention differ from weekly activity?",
    "body": "Of 1,000 installers, 320 open the app at least once during days one through seven. Only 120 open it on the seventh day. The 32% weekly figure and 12% exact-day figure answer different questions. For a bill reminder, compare successful payments before the due date with repeat opens after a failure. Keep a single time zone for the whole cohort.",
    "links": [
      [
        "/benchmarks/d30-retention/fintech",
        "Day 30 fintech retention"
      ],
      [
        "/templates/cohort-analysis",
        "Open the cohort workbook"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d7-retention/ecommerce": {
    "heading": "Why delivery tracking can lift day 7 ecommerce retention",
    "body": "In a week with 2,000 installs, 100 shoppers come back on day seven. If 80 only check delivery status, a 5% return rate includes just 1% of installers doing anything else. Compare the week after delivery across couriers. If service visits fall because orders arrive sooner, a lower open rate may accompany a better customer experience.",
    "links": [
      [
        "/benchmarks/d30-retention/ecommerce",
        "Day 30 retention benchmark for e-commerce & retail apps"
      ],
      [
        "/benchmarks/d1-retention/ecommerce",
        "Day 1 retention benchmark for e-commerce & retail apps"
      ],
      [
        "/templates/cohort-analysis",
        "Compare shopping cohorts in a spreadsheet"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d7-retention/gaming": {
    "heading": "Day 7 retention for mobile games with a daily reward",
    "body": "Eighty of 1,000 players return on day seven. Fifty collect a reward and leave. Only 30 finish a round, which gives 3% meaningful play for the original cohort. Compare a later ordinary week with a group on the same game version. If visits cluster around the reward deadline, test whether a new challenge produces another session after the incentive expires.",
    "links": [
      [
        "/benchmarks/d30-retention/gaming",
        "Day 30 retention benchmark for gaming apps"
      ],
      [
        "/benchmarks/d1-retention/gaming",
        "Day 1 retention benchmark for gaming apps"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d7-retention/health-fitness": {
    "heading": "Day 7 fitness app retention by workout frequency",
    "body": "A three-day routine creates 300 scheduled sessions across 100 members in a week. If members finish 210, adherence is 70%. Ten members may open the app on day seven, giving 10% exact-day retention. Inspect which scheduled session was skipped and whether the plan allowed a make-up day before sending a generic inactivity message.",
    "links": [
      [
        "/benchmarks/d30-retention/health-fitness",
        "Day 30 retention benchmark for health & fitness apps"
      ],
      [
        "/benchmarks/d1-retention/health-fitness",
        "Day 1 retention benchmark for health & fitness apps"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d30-retention/fintech": {
    "heading": "Day 30 retention for banking apps with monthly repayments",
    "body": "Of 1,000 people who install a lending app, 70 open it on day 30. Separately, 160 of 200 borrowers whose payment is due repay on time. The first rate is 7% and the second is 80%. Automatic payment may need no app visit. Split failed payments, manual repayments and autopay before changing reminders. For a wallet, compare the next successful transaction instead.",
    "links": [
      [
        "/consulting/fintech-product-consultant",
        "Review a fintech funnel"
      ],
      [
        "/tools/retention-rate-calculator",
        "Calculate retention and churn"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d30-retention/ecommerce": {
    "heading": "How does day 30 ecommerce retention differ from repeat purchase rate?",
    "body": "Twenty of 1,000 installers return on day 30, but 85 may have ordered twice during the month. The 2% exact-day rate misses earlier purchases. For consumables, start a second clock at delivery and compare repeat orders by expected replenishment week. For appliances, track service or accessory needs separately. A daily discount can pull an order forward without creating another purchase.",
    "links": [
      [
        "/benchmarks/d7-retention/ecommerce",
        "Day 7 retention benchmark for e-commerce & retail apps"
      ],
      [
        "/blog/monetization-models-digital-products",
        "App monetization"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Estimate retained revenue after refunds"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d30-retention/gaming": {
    "heading": "Day 30 mobile game retention after a season ends",
    "body": "In a launch cohort of 2,000 players, 60 play on day 30 and 15 of those buy an item. Day 30 play is 3% and same-day purchase is 0.75% of original installs. Compare players who entered early and late in the content season only after both groups reach day 30. Match platform and acquisition source before attributing a change to the season pass.",
    "links": [
      [
        "/benchmarks/arpu/gaming",
        "Average revenue per user benchmark for gaming apps"
      ],
      [
        "/benchmarks/d7-retention/gaming",
        "Day 7 retention benchmark for gaming apps"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d30-retention/health-fitness": {
    "heading": "Day 30 health and fitness app retention after a four-week plan",
    "body": "A four-week plan ends before the day 30 check. Of 400 installers, 140 may finish it while 20 open the app on day 30. The 35% completion rate and 5% return rate represent two different outcomes. Offer finishers a choice of maintenance or a new goal. Measure the next planned session and compare January starters with the same season last year.",
    "links": [
      [
        "/benchmarks/d7-retention/health-fitness",
        "Day 7 retention benchmark for health & fitness apps"
      ],
      [
        "/blog/retention-strategies-consumer-apps",
        "Customer retention strategies"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d30-retention/social": {
    "heading": "Day 30 social app retention for readers and contributors",
    "body": "Of 1,000 social app installs, 120 people return on day 30. Forty send a message and 80 only read. The 12% return rate includes 4% active contributors. Compare users who received a genuine reply in their first day with people who only received system messages. Check invitation source and existing group size before treating a fast reply as the cause.",
    "links": [
      [
        "/blog/growth-loops-product-management",
        "Growth loops"
      ],
      [
        "/case-study/growth-loop-repeat-users",
        "Repeat-use growth loop"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/d30-retention/productivity": {
    "heading": "How to interpret a day 30 productivity app retention benchmark",
    "body": "A report built every Monday may have no reason to be opened on Wednesday. In a cohort of 500 installs, 40 day 30 opens give 8% retention. In a different unit, 28 of 50 workspaces sharing a report in week five give 56% active teams. Measure the task on its natural schedule and preserve the original workspace roster when people join later.",
    "links": [
      [
        "/consulting/saas-product-consultant",
        "SaaS product consulting"
      ],
      [
        "/blog/product-led-growth-guide",
        "Product led growth"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/install-to-purchase/ecommerce": {
    "heading": "How to measure ecommerce install to purchase conversion",
    "body": "Count the first completed purchase for each installer once. Among 10,000 installers, 138 buyers yield 1.38%. If 18 fully cancel, 120 retained orders imply 1.20% of installers. Show both figures with your chosen window. The published figure does not establish a seven-day target. Split new shoppers from existing web customers who installed for a discount.",
    "links": [
      [
        "/blog/funnel-analysis-product-managers",
        "Conversion rate calculator"
      ],
      [
        "/benchmarks/d30-retention/ecommerce",
        "Day 30 retention benchmark for e-commerce & retail apps"
      ],
      [
        "/benchmarks/install-to-purchase/travel",
        "Install-to-purchase conversion benchmark for travel apps"
      ],
      [
        "/consulting/marketplace-product-consultant",
        "Audit cart losses before a first purchase"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/install-to-purchase/travel": {
    "heading": "Travel app install to booking conversion before cancellations",
    "body": "Suppose 10,000 people install a travel app and 241 book within 30 days. If 41 cancel, the share with a booking left is 2%. A future departure can still change the final outcome. Freeze the booking window, then measure completed trips after departure. Compare short domestic journeys separately from holidays booked months ahead.",
    "links": [
      [
        "/benchmarks/install-to-purchase/ecommerce",
        "Install-to-purchase conversion benchmark for e-commerce & retail apps"
      ],
      [
        "/case-study/cab-fare-comparison-engine",
        "Comparing cab fares"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/app-store-conversion/entertainment": {
    "heading": "Entertainment app store conversion from impression to first play",
    "body": "A trailer can generate curiosity without a completed stream. Of 40,000 search impressions, 800 installs give a 2% install rate. If 240 reach their first uninterrupted minute, that is 30% of installers. Keep brand searches separate from discovery traffic. The store reference covers many categories and provides no entertainment-specific target. Test whether a new preview improves first plays per impression.",
    "links": [
      [
        "/consulting/consumer-app-growth-consultant",
        "Review app growth"
      ],
      [
        "/blog/ab-testing-product-decisions",
        "Plan an A/B test"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/app-store-conversion/medical": {
    "heading": "How referrals affect medical app store conversion",
    "body": "Patients arriving from a clinic link already know which app to download. A general store search has a different starting point. Track search impressions and downloads from that surface together. In 10,000 search impressions, 780 installs give 7.8%. Report direct referrals separately and measure successful setup without collecting medical details in analytics.",
    "links": [
      [
        "/consulting/consumer-app-growth-consultant",
        "Review app growth"
      ],
      [
        "/case-study/fintech-trust-ui-patterns",
        "Trust in financial UX"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/app-store-conversion/subscription-apps": {
    "heading": "Subscription app conversion from impressions and listing visits",
    "body": "For a single illustrative funnel, 100,000 impressions lead to 20,000 listing views and 2,000 installs. That is 2% per impression and 10% per view. If 120 start a trial, trial starts are 6% of installs. The US store averages below cover all categories. They cannot tell you what a subscription-only audience will do. Keep search placements separate from direct listing visits.",
    "links": [
      [
        "/benchmarks/trial-to-paid/subscription-apps",
        "Trial conversion by region"
      ],
      [
        "/consulting/saas-product-consultant",
        "SaaS product consulting"
      ],
      [
        "/benchmarks/app-store-conversion/entertainment",
        "App store conversion rate benchmark for entertainment apps"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/arpu/gaming": {
    "heading": "How do daily and monthly revenue per user differ in games?",
    "body": "A game with ₹60,000 in purchases, ₹15,000 in ads and 5,000 distinct monthly players earns ₹15 per active player. A daily user may appear on many different days. Multiplying a daily average by 30 would change the denominator. Compare the 90-day purchase figures below with purchase revenue for an equally mature install group, excluding advertising.",
    "links": [
      [
        "/benchmarks/d30-retention/gaming",
        "Day 30 retention benchmark for gaming apps"
      ],
      [
        "/blog/monetization-models-digital-products",
        "App monetization"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/arpu/subscription-apps": {
    "heading": "Monthly subscription app revenue per active user",
    "body": "In one month, 200 paying members generate ₹80,000 across 2,000 active accounts. That is ₹400 per payer and ₹40 per active account. If a free tier earns ₹6,000 from ads, report ₹3 in advertising per active account separately. The study below follows revenue per install. It offers context for acquisition planning and cannot establish a monthly active-user benchmark.",
    "links": [
      [
        "/consulting/saas-product-consultant",
        "SaaS product consulting"
      ],
      [
        "/tools/customer-lifetime-value-calculator",
        "Calculate customer lifetime value"
      ]
    ],
    "label": "Illustrative example"
  },
  "/benchmarks/trial-to-paid/subscription-apps": {
    "heading": "How to calculate a subscription app’s free trial conversion rate",
    "body": "Of 5,000 installs, 500 start a trial and 150 become paying members. Trial conversion is 30%, while paid conversion from all installs is 3%. If ten payments reverse, the retained conversion from trial is 28%. Wait for the full trial, billing grace period and refund window to end. Compare seven-day trials separately from longer offers and align the regional mix.",
    "links": [
      [
        "/consulting/product-monetisation-consultant",
        "Review product monetisation"
      ],
      [
        "/benchmarks/arpu/subscription-apps",
        "Subscription app revenue"
      ],
      [
        "/consulting/saas-product-consultant",
        "Diagnose SaaS trials that stall before payment"
      ]
    ],
    "label": "Illustrative example"
  },
};
