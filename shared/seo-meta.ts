import { resources } from "./resources";
// Central per-page SEO registry: the target keyword, the keyword-first <title>
// (kept under 60 chars), and an optional description override (<155 chars).
// Blog posts and case studies fall back to their own content description when
// no override is given here, so editorial copy stays the source of truth.
//
// Keyed by canonical path (no trailing slash, except "/").

export interface PageSeo {
  /** Primary target keyword for the page (also used in the H1 / on-page SEO). */
  keyword: string;
  /** Keyword-first <title>, under 60 characters. */
  title: string;
  /** Optional meta-description override (under 155 chars). */
  description?: string;
}

import { METRICS, INDUSTRIES, DATA } from "./benchmarks";

export const PAGE_SEO: Record<string, PageSeo> = {
  ...Object.fromEntries(resources.map(r => [r.path, r])),
  /* ── Static pages ─────────────────────────────────────────── */
  "/": {
    keyword: "product growth consultant",
    title: "Product Growth & Monetisation Consultant | Yogesh Yadav",
    description: "Yogesh Yadav helps SaaS, automotive, insurtech, consumer app, e-commerce and fintech teams improve activation, retention and revenue. See examples and fees.",
  },
  "/work": {
    keyword: "product management consultant",
    title: "Product Management Consultant for Founders | Yogesh Yadav",
    description: "Compare a growth diagnostic, funnel audit, monetisation review and fractional product support. See sample deliverables, timelines and fees in INR and USD.",
  },
  "/case-studies": {
    keyword: "product management case studies",
    title: "Product Management Case Studies in Fintech and Growth",
    description: "Explore 30 product cases by challenge. See the baseline, decisions and results behind insurance conversion, acquisition costs and organic growth.",
  },
  "/blog": {
    keyword: "product management blog",
    title: "Product Management Blog, Calculators and Templates",
    description: "Use free LTV, CAC, retention and RICE calculators. Download a PRD, cohort analysis workbook and roadmap alongside practical product management guides.",
  },
  "/contact": {
    keyword: "hire a product growth consultant",
    title: "Hire a Product Growth Consultant | Yogesh Yadav",
    description:
      "Contact Yogesh Yadav in India for product growth, conversion, retention and monetisation reviews. Share the decision and the customer journey you want to fix.",
  },

  "/about-yogesh-yadav": {
    keyword: "Yogesh Yadav product consultant",
    title: "About Yogesh Yadav \u2014 Product Growth Consultant",
    description:
      "Yogesh Yadav has 10+ years of experience. Read about his work on automotive apps, insurance, lending and B2B products at CarInfo, Loanwiser and UpGrowth.",
  },
  "/benchmarks": {
    keyword: "mobile app retention benchmarks",
    title: "Mobile App Retention Benchmarks by Industry",
    description: "Compare Day 1, 7 and 30 retention for fintech, ecommerce and gaming apps. Check the source behind each figure and calculate your own cohort rate.",
  },
  "/product-growth-score": {
    keyword: "product audit checklist",
    title: "Product Growth Score and Digital Product Audit Checklist",
    description: "Answer 13 questions about acquisition, activation, retention, monetisation and measurement. Get an instant score with a practical next step.",
  },

  /* ── Service pages ────────────────────────────────────────── */
  "/consulting/fintech-product-consultant": {
    keyword: "fintech product consultant",
    title: "Fintech Product Consultant for Lending and App Growth",
    description: "Check KYC and payment drop-off with a free lending funnel calculator. Review a fintech onboarding audit, insurance checkout results and fees.",
  },
  "/consulting/consumer-app-growth-consultant": {
    keyword: "app growth consultant",
    title: "Consumer App Growth Consultant for Activation and Retention",
    description: "Find where consumer app users leave. See a worked activation funnel, retention tools, published growth cases and a three-week audit with fees.",
  },
  "/consulting/product-monetisation-consultant": {
    keyword: "monetization consultant",
    title: "Product Monetization Consultant for Apps and Subscriptions",
    description: "Compare paywall timing, acquisition cost and gross profit in a worked example. Explore the insurance case and what a monetisation audit covers.",
  },

  "/consulting/marketplace-product-consultant": {
    keyword: "marketplace product consulting",
    title: "E-commerce Growth & Marketplace Product Consulting",
    description: "Check cart abandonment, checkout conversion and the cost of returns for a D2C store. For marketplaces, compare buyer demand, available supply and take rate.",
  },
  "/consulting/fractional-product-manager": {
    keyword: "fractional product manager",
    title: "Fractional Product Manager for Startups in India",
    description: "Hire a fractional product manager to own your roadmap, priorities and requirements. See the first month, the fee and when to hire full time instead.",
  },
  "/consulting/saas-product-consultant": {
    keyword: "saas product consultant",
    title: "SaaS Product Consultant for Activation and Pricing",
    description: "Review SaaS onboarding with Yogesh Yadav. Find where workspaces stall between a trial, the first shared result, payment and renewal. See a worked example.",
  },

  /* ── Case-study topic hubs ────────────────────────────────── */
  "/case-studies/growth": {
    keyword: "product growth case studies",
    title: "Product Growth Case Studies | Yogesh Yadav",
    description:
      "Eight growth case studies with the numbers attached — 45M MAU, 1200% revenue growth, CAC cut 30%. How each result was actually produced.",
  },
  "/case-studies/machine-learning": {
    keyword: "machine learning product case studies",
    title: "Machine Learning in Product: Case Studies | Yogesh Yadav",
    description:
      "ML applied to real product problems: purchase prediction, LTV modelling, churn, intent scoring and segmentation — with the outcomes they moved.",
  },
  "/case-studies/product": {
    keyword: "product scaling case studies",
    title: "Product Scaling Case Studies from CRM to MVP",
    description: "Compare product decisions at different scales, from a seven-day MVP to a CRM handling 180,000 monthly transactions. See the constraints and trade-offs.",
  },
  "/case-studies/seo": {
    keyword: "seo case studies",
    title: "SEO Case Studies in Fintech and Product Growth",
    description: "Compare four SEO case studies covering organic traffic, fintech rankings, remittance comparisons and financial calculators. Review baselines and limits.",
  },
  "/case-studies/design": {
    keyword: "UX design case studies",
    title: "UX & Design Case Studies | Yogesh Yadav",
    description:
      "UX case studies measured in conversion, not aesthetics: redesigns worth 28% lift, microcopy worth 35% CTR, trust patterns and cognitive load.",
  },

  /* ── Work stories ─────────────────────────────────────────── */
  "/work/loanwiser": {
    keyword: "better lending decisions",
    title: "Loanwiser: Better Lending Decisions | Yogesh Yadav",
    description:
      "How we helped banks stop drowning in bad leads and make better lending decisions — the Loanwiser product growth story.",
  },
  "/work/carinfo": {
    keyword: "carinfo product growth story",
    title: "CarInfo Automotive App Growth to 1.2M+ DAU and 45M+ MAU",
    description: "Yogesh Yadav reports how the CarInfo team grew daily active users from about 350K to 1.2M+ and monthly active users from 3.8M to 45M+, and his role.",
  },
  "/work/knipex": {
    keyword: "product lessons selling in india",
    title: "KNIPEX: Product Lessons from India | Yogesh Yadav",
    description:
      "What selling German pliers in India taught me about building software products — the KNIPEX Tools story.",
  },
  "/work/upgrowth": {
    keyword: "product leadership at scale",
    title: "UpGrowth: Leading 50 Across 4 Products | Yogesh Yadav",
    description:
      "Running 50 people across 4 products: what decision coherence at scale actually looks like — the UpGrowth story.",
  },

  /* ── Case studies ─────────────────────────────────────────── */
  "/case-study/carinfo-45m-mau": {
    keyword: "monthly active user growth",
    title: "Scaling a Consumer App to 45M+ MAU | Case Study",
  },
  "/case-study/insurance-funnel-1200-growth": {
    keyword: "insurance funnel conversion optimisation",
    title: "Insurtech Case Study | Motor Insurance Checkout Growth",
    description: "How a motor insurance team improved payment completion from 39% to 71%. Follow quote selection, checkout and policy issuance with Yogesh Yadav.",
  },
  "/case-study/crm-180k-transactions": {
    keyword: "building a high transaction CRM",
    title: "Scalable CRM for 180K+ Transactions | Case Study",
  },
  "/case-study/user-acquisition-cac-30": {
    keyword: "reduce user acquisition cost",
    title: "Cutting User Acquisition Cost by 30% | Case Study",
  },
  "/case-study/ml-insurance-prediction": {
    keyword: "ML insurance purchase prediction",
    title: "ML to Predict Insurance Buyers | Case Study",
    description: "ML insurance purchase prediction built on 50,000+ user sessions: how messaging likely buyers raised insurance conversions 32% within 90 days.",
  },
  "/case-study/predict-high-ltv-users-ml": {
    keyword: "predict high-LTV users with ML",
    title: "Predicting High-LTV Users with ML | Case Study",
    description: "How to predict high-LTV users with ML and bid for them: their share of new users rose from 2.3% to 6.1% as blended CAC fell from ₹340 to ₹225.",
  },
  "/case-study/real-time-intent-scoring-engine": {
    keyword: "real-time intent scoring engine",
    title: "Real-Time Intent Scoring Engine | Case Study",
    description: "Designing a real-time intent scoring engine: why a message within 15 minutes converted 31% of users against 8% for a next-day batch.",
  },
  "/case-study/ml-reduce-cac-segmentation": {
    keyword: "reduce CAC with ML segmentation",
    title: "Cutting CAC 31% with ML Segmentation | Case Study",
    description: "How to reduce CAC with ML segmentation: spend down 31% at the same volume, LTV:CAC from 1.8× to 3.8×, and payback cut from 68 to 41 days.",
  },
  "/case-study/predict-user-dropoff-churn-model": {
    keyword: "churn prediction model for apps",
    title: "Churn Prediction Model for Apps | Case Study",
    description: "A churn prediction model for apps that scores active users daily and matches help to risk, cutting monthly churn from 8.4% to 5.1%.",
  },
  "/case-study/ml-user-clustering-insurance": {
    keyword: "ML user clustering for insurance",
    title: "ML User Clustering for Insurance | Case Study",
    description: "ML user clustering for insurance: a separate journey for each buyer archetype raised lapsed-renewer conversion from 44.8% to 68.2%.",
  },
  "/case-study/scaling-moneyratefinder-growth": {
    keyword: "scaling a fintech product with SEO",
    title: "Scaling MoneyRateFinder to 100K Users | Case Study",
    description: "Scaling a fintech product with SEO: 92× traffic growth in nine months from 4,700 indexed pages, with provider conversion up from 1.9% to 6.2%.",
  },
  "/case-study/insurance-cta-2x-growth": {
    keyword: "increase insurance CTA clicks",
    title: "Doubling Insurance CTA Clicks | Case Study",
    description: "How to increase insurance CTA clicks: the reframing that took click-through from 6.8% to 14.9%, the 14 experiments behind it, and what failed.",
  },
  "/case-study/growth-loop-repeat-users": {
    keyword: "growth loop for repeat users",
    title: "A Growth Loop for Repeat Users: 4.5× Retention | Case Study",
    description: "A growth loop for repeat users that raised Day 30 retention from 4% to 18% and organic return from 18% to 43%, with what each loop does.",
  },
  "/case-study/funnel-dropoff-ux-optimization": {
    keyword: "funnel drop-off UX optimisation",
    title: "Fixing Funnel Drop-Off with UX | Case Study",
    description: "Fixing funnel drop-off with UX optimisation: redesigning step 3 raised its completion from 42% to 74% and the full funnel from 26% to 47%.",
  },
  "/case-study/zero-cost-growth-engine": {
    keyword: "zero-cost growth engine",
    title: "Building a Zero-Cost Growth Engine | Case Study",
    description: "A zero-cost growth engine from referrals, community and SEO: organic sessions grew from 12,400 to 28,800 a month and CAC dropped 53%.",
  },
  "/case-study/cab-fare-comparison-engine": {
    keyword: "cab fare comparison engine",
    title: "Real-Time Cab Fare Comparison Engine | Case Study",
    description: "Building a cab fare comparison engine: live fares across ride-hailing apps, saved routes, and surge prediction that went from 61% to 78% accurate.",
  },
  "/case-study/comparison-platform-india": {
    keyword: "comparison platform for India",
    title: "Building a Comparison Platform for India | Case Study",
    description: "Building a comparison platform for India in five languages: 180K monthly users in 18 months and 3.8× the application completion of incumbents.",
  },
  "/case-study/scalable-notification-system": {
    keyword: "scalable notification system",
    title: "Scalable Notification System for 1M+ | Case Study",
    description: "A scalable notification system that sends less: average monthly sends fell from 11 to 4.2 as click-through rose 28% and revenue per user 34%.",
  },
  "/case-study/finance-calculator-app-retention": {
    keyword: "finance calculator app retention",
    title: "Finance Calculator App Retention | Case Study",
    description: "How decision calculators improved finance calculator app retention, growing from 8,400 users in the first month to 134,000 a month within six.",
  },
  "/case-study/mvp-in-7-days": {
    keyword: "build an MVP in 7 days",
    title: "From Idea to MVP in 7 Days | Case Study",
    description: "How to build an MVP in 7 days: four hypotheses, pass marks set in advance, and the results from 2,400 visitors with no paid traffic.",
  },
  "/case-study/ux-redesign-conversion-28": {
    keyword: "UX redesign for conversion",
    title: "UX Redesign That Lifted Conversion 28% | Case Study",
    description: "A UX redesign for conversion driven by heatmaps and user testing: rage clicks fell from 28% to 9% of sessions and conversion rose 28%.",
  },
  "/case-study/fintech-trust-ui-patterns": {
    keyword: "fintech trust UI patterns",
    title: "Fintech Trust UI Patterns | Case Study",
    description: "Fintech trust UI patterns from a real crisis: what broke, how it was contained in 72 hrs, and the redesign that lifted conversion 34%.",
  },
  "/case-study/microcopy-ctr-increase": {
    keyword: "microcopy click through rate",
    title: "Microcopy That Lifted CTR by 22% | Case Study",
    description: "Microcopy that lifts click-through rate: 342 strings rewritten, with the wording before and after, and application completion up 23%.",
  },
  "/case-study/reduce-cognitive-load": {
    keyword: "reduce cognitive load in UX",
    title: "Reducing Cognitive Load to Lift Conversion | Case Study",
    description: "How to reduce cognitive load in UX without hiding what people need: a first attempt that cost 18% of conversion, then one that added 31%.",
  },
  "/case-study/seo-0-to-100k": {
    keyword: "programmatic SEO to 100K traffic",
    title: "Programmatic SEO: 0 to 100K Traffic | Case Study",
    description: "Programmatic SEO to 100K traffic on a new domain: 64,000 sessions by month 6, 100,000+ by month 14, and why month 3 looked like failure.",
  },
  "/case-study/seo-moat-remittance": {
    keyword: "reverse engineer competitor SEO",
    title: "Building an SEO Moat in Remittance | Case Study",
    description: "How to reverse engineer competitor SEO: the remittance playbook that took monthly traffic from about 1,000 to 10,000 visits in 90 days.",
  },
  "/case-study/rank-1-fintech-keywords": {
    keyword: "fintech seo case study",
    title: "Fintech SEO Case Study from Position 4 to 1",
    description: "See how an insurance comparison page reached first place over eight months. Review content, technical changes and what the ranking data can establish.",
  },
  "/case-study/programmatic-seo-calculators": {
    keyword: "programmatic SEO for calculators",
    title: "Programmatic SEO for Calculators | Case Study",
    description: "Programmatic SEO for calculators: 1,400 pages, the quality gate that held back 18% of them, and 40K+ monthly sessions by month five.",
  },
  "/case-study/ai-recommendation-engine": {
    keyword: "AI recommendation engine for finance",
    title: "AI Recommendation Engine for Fintech | Case Study",
    description: "How an AI recommendation engine for finance matched advice to each stage of a decision, raising conversion 19% and post-quote clicks to 14.2%.",
  },
  "/case-study/ml-ux-growth-3x-conversion": {
    keyword: "ML, UX and growth for 3x conversion",
    title: "ML + UX + Growth for 28% More Conversion | Case Study",
    description: "ML, UX and growth in one project: an interface that adapts to intent raised high-intent conversion 31% and cut at-risk exits 34%.",
  },

  /* ── Blog posts ───────────────────────────────────────────── */
  "/blog/how-i-think-about-product-framework": {
    keyword: "product thinking framework",
    title: "A Product Thinking Framework for Real Decisions",
    description:
      "A practical product thinking framework for making decisions across growth, monetisation and operations.",
  },
  "/blog/how-ai-is-changing-product-decisions": {
    keyword: "AI in product decisions",
    title: "How AI Is Changing Product Decision-Making",
  },
  "/blog/product-frameworks-at-scale": {
    keyword: "product frameworks at scale",
    title: "Product Frameworks I Actually Use at Scale",
    description: "Three product frameworks that hold up at scale: working backwards, simplified RICE scoring and the pre-mortem, with advice on when to use each.",
  },
  "/blog/research-beyond-surveys": {
    keyword: "market research beyond surveys",
    title: "Market Research Beyond Surveys",
    description: "Five ways to do market research beyond surveys: fake door tests, search volume, competitor reviews, sales calls and support tickets.",
  },
  "/blog/what-makes-product-scalable": {
    keyword: "what makes a product scalable",
    title: "What Makes a Product Scalable? 3 Kinds of Leverage",
    description: "What makes a product scalable beyond its code: operational, design and data leverage, plus a worked example of clearing a peak-load queue.",
  },
  "/blog/leadership-not-feature-ownership": {
    keyword: "product leadership",
    title: "Product Leadership Is Not Feature Ownership",
    description: "Product leadership means owning outcomes and teams, not tickets. How to define the why, delegate the how and set limits on a risky release.",
  },
  "/blog/what-does-a-pm-actually-do": {
    keyword: "what does a product manager do",
    title: "What Does a Product Manager Do? Roles and Examples",
    description: "Follow a product manager through a typical week, from identifying a signup problem to reviewing a release with design and engineering.",
  },
  "/blog/evolution-of-product-management": {
    keyword: "evolution of product management",
    title: "The Evolution of Product Management",
  },
  "/blog/core-skills-every-product-manager": {
    keyword: "product manager skills",
    title: "Product Manager Skills with Practical Examples",
    description: "See how to demonstrate product judgment, analysis and delivery using a rejected request, a conversion calculation and a testable requirement.",
  },
  "/blog/pm-vs-product-owner-vs-project-manager": {
    keyword: "product manager vs product owner",
    title: "Product Manager vs Product Owner vs Project Manager",
    description: "Compare responsibilities, decision rights and examples of who sets priorities, manages the backlog and coordinates a delayed release.",
  },
  "/blog/product-lifecycle-explained": {
    keyword: "product life cycle",
    title: "Product Life Cycle Stages, Diagram and Examples",
    description: "Explore the four stages of the product life cycle with a diagram, a payments app example and practical decisions for growth, maturity and decline.",
  },
  "/blog/user-centric-product-thinking": {
    keyword: "user-centric product thinking",
    title: "Understanding User-Centric Product Thinking",
    description: "User-centric product thinking in practice: what users say against what they need, the jobs-to-be-done lens, and mapping a failed payment.",
  },
  "/blog/how-pms-balance-business-tech-ux": {
    keyword: "balancing business, tech and UX",
    title: "How PMs Balance Business, Tech and UX",
  },
  "/blog/product-management-misconceptions": {
    keyword: "product management misconceptions",
    title: "Common Product Management Misconceptions",
    description: "Six product management misconceptions, from the PM as CEO of the product to more features making a better product, and what is true instead.",
  },
  "/blog/outcome-driven-roadmaps": {
    keyword: "outcome-driven roadmaps",
    title: "Outcome-Driven Roadmaps: Why Features Don't Matter",
  },
  "/blog/how-to-build-winning-product-strategy": {
    keyword: "product strategy framework",
    title: "Product Strategy Framework with a One-Page Example",
    description: "Define a market, an excluded audience, a product bet and evidence that could change the strategy. Follow a worked onboarding example.",
  },
  "/blog/prioritization-frameworks-every-pm": {
    keyword: "moscow method",
    title: "MoSCoW Prioritization Examples and RICE for Sprint Planning",
    description: "Try MoSCoW prioritization on a fixed deadline. Adjust team capacity, compare Must, Should and Could items, then use RICE for optional work.",
  },
  "/blog/setting-strong-product-vision": {
    keyword: "setting a product vision",
    title: "Setting a Strong Product Vision Teams Follow",
    description: "How to write a product vision statement that guides decisions, why most visions fail in practice, and a worked example from a lending team.",
  },
  "/blog/product-leadership-vs-management": {
    keyword: "product leadership vs management",
    title: "Product Leadership vs Product Management",
  },
  "/blog/strategic-thinking-senior-pm": {
    keyword: "strategic thinking for PMs",
    title: "Strategic Thinking for Senior Product Managers",
  },
  "/blog/long-term-vs-short-term-product-strategy": {
    keyword: "long-term vs short-term strategy",
    title: "Long-Term vs Short-Term Product Strategy",
    description: "How to balance long-term vs short-term strategy: when a quick fix is right, when to fund the deeper change, and what to check at each review.",
  },
  "/blog/decision-making-frameworks-product-leaders": {
    keyword: "decision matrix",
    title: "Decision Matrix and Frameworks for Product Managers",
    description: "Compare two product choices with a weighted decision matrix. Change the importance of impact and ease to see when the decision reverses.",
  },
  "/blog/data-driven-product-management": {
    keyword: "data-driven product management",
    title: "Why Data-Driven Product Management Matters",
  },
  "/blog/metrics-that-matter-product-managers": {
    keyword: "product metrics",
    title: "Product Metrics and AARRR Examples for Product Managers",
    description: "Calculate activation, retention and revenue for a payments app. Learn which product metrics to investigate when first payments drop.",
  },
  "/blog/north-star-metrics-how-to": {
    keyword: "north star metric",
    title: "North Star Metric Examples for SaaS, Apps and E-commerce",
    description: "Compare North Star metric examples for SaaS, ecommerce and consumer apps. Count shared reports, completed driver tasks and kept orders step by step.",
  },
  "/blog/funnel-analysis-product-managers": {
    keyword: "funnel analysis",
    title: "Funnel Analysis with a Conversion Rate Calculator",
    description: "Enter six steps from your checkout to calculate conversion rate and see where the most users leave. Compare total losses and percentage drop-offs.",
  },
  "/blog/ab-testing-product-decisions": {
    keyword: "ab testing",
    title: "A/B Testing for Products with a Sample Size Calculator",
    description: "Use a checkout UX A/B testing framework to set a hypothesis, calculate sample size and check whether an apparent conversion lift survives returns.",
  },
  "/blog/product-analytics-improve-retention": {
    keyword: "product analytics",
    title: "Product Analytics for Retention and Cohort Analysis",
    description: "Define four app events, separate acquisition mix from behavioural change and check your retention analysis with an editable cohort workbook.",
  },
  "/blog/data-driven-product-culture": {
    keyword: "data-driven product culture",
    title: "How to Build a Data-Driven Product Culture",
  },
  "/blog/ai-changing-product-management": {
    keyword: "ai product management",
    title: "AI Product Management with Human Review",
    description: "Use a supervised workflow for discovery, PRDs and experiment reviews. See where to verify source quotes and check claims about conversion lifts.",
  },
  "/blog/ai-tools-product-managers": {
    keyword: "ai tools for product managers",
    title: "AI Tools for Product Managers | A PRD Evaluation Guide",
    description: "Compare tools on the same product brief, acceptance criteria and metric checks. Use a repeatable scoring exercise to identify unsupported claims.",
  },
  "/blog/ai-product-discovery-techniques": {
    keyword: "ai product discovery",
    title: "AI Product Discovery with User Interview Examples",
    description: "Use AI to review interviews while keeping claims tied to customer quotes. Compare conflicting evidence, test a hypothesis and choose the next question.",
  },
  "/blog/ai-roadmap-planning": {
    keyword: "AI for roadmap planning",
    title: "AI for Roadmap Planning: Reality vs Hype",
    description: "Where AI for roadmap planning helps, where it falls short, and how to stop a rare but severe problem being outvoted by popular requests.",
  },
  "/blog/ai-improve-product-analytics": {
    keyword: "AI for product analytics",
    title: "How AI Can Improve Product Analytics",
  },
  "/blog/generative-ai-writing-prds": {
    keyword: "generative AI for PRDs",
    title: "Generative AI for Writing PRDs",
  },
  "/blog/ai-user-research": {
    keyword: "AI in user research",
    title: "AI in User Research: Opportunities and Risks",
  },
  "/blog/ai-copilots-for-pms": {
    keyword: "AI copilots for product managers",
    title: "AI Copilots for Product Managers",
  },
  "/blog/building-ai-first-products": {
    keyword: "building AI-first products",
    title: "Building AI-First Products: A PM's Perspective",
  },
  "/blog/future-role-pms-ai-world": {
    keyword: "future of product management with AI",
    title: "The Future Role of PMs in an AI World",
  },
  "/blog/growth-loops-product-management": {
    keyword: "growth loops",
    title: "Growth Loops Explained with Three Product Examples",
    description: "Trace three growth loops from input to repeat behaviour. Estimate new sharers per user and identify why a referral loop may stall.",
  },
  "/blog/activation-metrics-product-growth": {
    keyword: "activation rate",
    title: "Activation Rate Formula and First-Value Events",
    description: "Calculate first-payment activation from registered and verified accounts. Compare denominators, time windows and repeat-use checks.",
  },
  "/blog/retention-strategies-consumer-apps": {
    keyword: "customer retention strategies",
    title: "Customer Retention Strategies for Mobile Apps",
    description: "Compare customer retention strategies for day 1, day 7 and day 30. Choose a return event, measure repeat use and test reminders against a baseline.",
  },
  "/blog/monetization-models-digital-products": {
    keyword: "app monetization",
    title: "App Monetization Models and How Free Apps Make Money",
    description: "Compare ads, subscriptions and transaction fees using the same audience. Find the number of paying subscribers needed to match a fee model.",
  },
  "/blog/pricing-strategy-framework": {
    keyword: "pricing strategy",
    title: "Pricing Strategy Examples for SaaS and Mobile Apps",
    description: "Test flat, usage-based and hybrid pricing in a calculator. See where prices cross and how volume changes the customer bill and gross profit.",
  },
  "/blog/product-led-growth-guide": {
    keyword: "product led growth",
    title: "Product-Led Growth Strategy from First Value to Revenue",
    description: "Follow a reporting product from first use through activation, collaboration, referrals and paid conversion. Identify where the loop breaks.",
  },
  "/blog/balancing-growth-monetization": {
    keyword: "balancing growth and monetization",
    title: "Balancing Growth and Monetization",
  },
  "/blog/reduce-customer-acquisition-cost": {
    keyword: "how to reduce customer acquisition cost",
    title: "How to Reduce Customer Acquisition Cost by Channel",
    description: "Compare paid, referral and blended CAC alongside Day 30 retention. See a channel budget example, a segmentation case study and a free calculator.",
  },
  "/blog/programmatic-seo-guide": {
    keyword: "programmatic seo",
    title: "Programmatic SEO Examples and Indexing Checks",
    description: "Review a calculator example, test for unique search intent and check the canonical URL, internal links, sitemap and rendered output before publishing.",
  },
  "/blog/writing-effective-prds-guide": {
    keyword: "product requirements document",
    title: "Product Requirements Document (PRD) with a Worked Example",
    description: "Learn how to write a PRD with a problem statement, success metric and acceptance criteria. Review a fintech example and get the editable template.",
  },
  "/blog/agile-vs-scrum-vs-kanban": {
    keyword: "scrum vs kanban",
    title: "Scrum vs Kanban and How Agile Fits Both",
    description: "Compare Scrum and Kanban by planning cadence, work limits and urgent requests. See how a product team could handle a payment incident.",
  },
  "/blog/sprint-planning-best-practices": {
    keyword: "sprint planning",
    title: "Sprint Planning Meeting Agenda and Capacity Example",
    description: "Run a 45-minute sprint planning meeting. Work out available person-days after leave and support work, then decide what fits the sprint goal.",
  },
  "/blog/managing-cross-functional-teams": {
    keyword: "managing cross-functional teams",
    title: "Managing Cross-Functional Product Teams",
  },
  "/blog/roadmap-planning-practical-guide": {
    keyword: "product roadmap",
    title: "How to Create a Product Roadmap with Examples",
    description: "Turn one outcome into a product roadmap for executives, engineers and customers. See three examples and download the Excel and PowerPoint templates.",
  },
  "/blog/become-product-manager-india": {
    keyword: "how to become a product manager",
    title: "How to Become a Product Manager in India",
    description: "Build a portfolio in four weeks, compare three entry routes into product management and practise interview questions before your first PM role.",
  },
  "/blog/product-manager-interview-questions": {
    keyword: "product manager interview questions",
    title: "Product Manager Interview Questions and Worked Answers",
    description: "Practise product sense, metrics and estimation questions. Score a sample ride-booking guesstimate and see how changing an assumption changes the answer.",
  },
  "/blog/pm-skills-gap-analysis": {
    keyword: "product manager skills gap",
    title: "The PM Skills Gap: What to Learn Next",
  },
  "/blog/building-pm-portfolio": {
    keyword: "product manager portfolio",
    title: "Product Manager Portfolio Examples and Word Template",
    description: "Compare two product case study layouts, review APM and senior resume bullets and download a one-page portfolio worksheet with a resume outline.",
  },
  "/blog/pm-career-path-complete-guide": {
    keyword: "product manager career path",
    title: "Product Manager Career Path from APM to Product Lead",
    description: "Compare roles by decision scope, evidence and ownership. See what growth and fintech specialists can bring to a product leadership review.",
  },
  "/benchmarks/d1-retention/fintech": {
    keyword: "banking app benchmarking",
    title: "Day 1 Fintech Retention and Banking App Benchmarks",
    description: "Compare a 28% fintech category median with your app. See how verified and pending accounts can produce very different day 1 retention rates.",
  },
  "/benchmarks/d30-retention/fintech": {
    keyword: "fintech app retention rate",
    title: "Day 30 Fintech App Retention Rate and Benchmark",
    description: "Compare day 30 fintech retention with a 7% category median. Work through an example that separates app returns from on-time repayments.",
  },
  "/benchmarks/install-to-purchase/ecommerce": {
    keyword: "install to purchase rate",
    title: "Ecommerce App Install to Purchase Conversion Benchmark",
    description: "Calculate retail app conversion from install to first purchase. Compare a published figure with orders after cancellations over a defined period.",
  },
  "/benchmarks/app-store-conversion/entertainment": {
    keyword: "entertainment app conversion",
    title: "Entertainment App Store Conversion and First Plays",
    description: "Compare store impressions, downloads and first plays. See how an entertainment app can use a US store reference when category figures are missing.",
  },
  "/benchmarks/app-store-conversion/medical": {
    keyword: "medical app conversion",
    title: "Medical App Store Conversion Rate Benchmark",
    description: "Compare medical app downloads from search with a US store reference. Separate referrals from discovery before setting your conversion target.",
  },
  "/benchmarks/app-store-conversion/subscription-apps": {
    keyword: "app store conversion rate",
    title: "App Store Conversion Rates for Subscription Apps",
    description: "Compare installs per impression with installs per page view. See a subscription funnel example and the limits of all-category US App Store figures.",
  },
  "/benchmarks/arpu/gaming": {
    keyword: "gaming ARPU",
    title: "Gaming ARPU Benchmarks by Genre and Revenue Source",
    description: "Compare 90-day purchase revenue per user for casual and casino games. Calculate monthly gaming ARPU with purchases and advertising shown separately.",
  },
  "/benchmarks/arpu/subscription-apps": {
    keyword: "subscription ARPU",
    title: "Subscription App ARPU, Revenue per Install and per Payer",
    description: "Calculate monthly revenue per active user and per paying member. Compare subscription app revenue per install at 14 and 60 days separately.",
  },
  "/benchmarks/trial-to-paid/subscription-apps": {
    keyword: "trial to paid conversion",
    title: "Trial to Paid Conversion Benchmarks by Region",
    description: "Compare published subscription trial medians for India and Southeast Asia, North America and Western Europe. Adjust a worked example for refunds.",
  },
};

export function getPageSeo(path: string): PageSeo | undefined {
  return PAGE_SEO[path] ?? generatedPageSeo(path);
}

/**
 * Metadata for programmatic routes. Hand-writing an entry per benchmark cell
 * does not scale past a few dozen, and a stale hand-written title is worse
 * than a generated accurate one.
 */
function generatedPageSeo(path: string): PageSeo | undefined {
  const m = path.match(/^\/benchmarks\/([a-z0-9-]+)\/([a-z0-9-]+)$/);
  if (!m) return undefined;
  const metric = METRICS.find((x) => x.slug === m[1]);
  const industry = INDUSTRIES.find((x) => x.slug === m[2]);
  const points = DATA[`${m[1]}/${m[2]}`];
  if (!metric || !industry || !points?.length) return undefined;

  const segment = industry.name.toLowerCase().replace(/ apps$/, "");
  const fintech: Record<string,string> = {
    "d1-retention": "Banking App Benchmarking | Day 1 Fintech Retention",
    "d7-retention": "Fintech App Retention | Day 7 Benchmark",
    "d30-retention": "Fintech App Retention Rate | Day 30 Benchmarks",
  };
  const title = (m[2] === "fintech" && fintech[m[1]]) || `${metric.name} benchmark for ${segment} apps`;
  const median = points.find(p => p.qualifier?.startsWith("Category median"));
  const description = median
    ? `UXCam reports a ${median.value}% median for ${segment} apps. Check how to measure ${metric.name.toLowerCase()}, review the source and calculate your own cohort rate.`
    : `Compare published figures for ${metric.name.toLowerCase()} in ${segment} apps. Review the source, sample and measurement window before setting a target.`;
  return { keyword: `${segment} app ${metric.name.toLowerCase()} benchmark`, title, description };
}
