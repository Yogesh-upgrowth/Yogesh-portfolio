import aiRobot from "@assets/generated_images/robot_hand_shaking_human_hand_product_decision.webp";
import aiRobotSmall from "@assets/generated_images/robot_hand_shaking_human_hand_product_decision-480.webp";
import aiAbstract from "@assets/generated_images/minimalist_abstract_line_art_representing_ai_and_data_flow.webp";
import aiAbstractSmall from "@assets/generated_images/minimalist_abstract_line_art_representing_ai_and_data_flow-480.webp";
import frameworkDiagram from "@assets/generated_images/product_framework_blueprint_schematic.webp";
import frameworkDiagramSmall from "@assets/generated_images/product_framework_blueprint_schematic-480.webp";
import growthChart from "@assets/generated_images/abstract_growth_chart_and_upward_trends_for_product_knowledge.webp";
import growthChartSmall from "@assets/generated_images/abstract_growth_chart_and_upward_trends_for_product_knowledge-480.webp";
import leadershipAbstract from "@assets/generated_images/abstract_concept_of_leadership_and_connection.webp";
import leadershipAbstractSmall from "@assets/generated_images/abstract_concept_of_leadership_and_connection-480.webp";
import leadershipCompass from "@assets/generated_images/leadership_steering_wheel_compass.webp";
import leadershipCompassSmall from "@assets/generated_images/leadership_steering_wheel_compass-480.webp";
import marketResearch from "@assets/generated_images/market_research_data_analysis_abstract.webp";
import marketResearchSmall from "@assets/generated_images/market_research_data_analysis_abstract-480.webp";
import magnifyingGlass from "@assets/generated_images/stylized_magnifying_glass_and_data_points_for_market_research.webp";
import magnifyingGlassSmall from "@assets/generated_images/stylized_magnifying_glass_and_data_points_for_market_research-480.webp";
import geometricFramework from "@assets/generated_images/abstract_composition_of_geometric_shapes_representing_product_frameworks.webp";
import geometricFrameworkSmall from "@assets/generated_images/abstract_composition_of_geometric_shapes_representing_product_frameworks-480.webp";
import scalableArch from "@assets/generated_images/scalable_product_architecture_abstract.webp";
import scalableArchSmall from "@assets/generated_images/scalable_product_architecture_abstract-480.webp";
import minimalBg from "@assets/generated_images/minimalist_professional_abstract_geometric_background_with_blue_and_gray_tones.webp";
import minimalBgSmall from "@assets/generated_images/minimalist_professional_abstract_geometric_background_with_blue_and_gray_tones-480.webp";
import productFrameworkDiagram from "@assets/image_1768738376698.webp";
import productFrameworkDiagramSmall from "@assets/image_1768738376698-480.webp";

import teamStock from "@assets/stock_images/product_management_t_88b107ee.webp";
import teamStockSmall from "@assets/stock_images/product_management_t_88b107ee-480.webp";
import dataStock from "@assets/stock_images/data_analytics_dashb_3073aad5.webp";
import dataStockSmall from "@assets/stock_images/data_analytics_dashb_3073aad5-480.webp";
import meetingStock from "@assets/stock_images/modern_office_meetin_da6ae2cf.webp";
import meetingStockSmall from "@assets/stock_images/modern_office_meetin_da6ae2cf-480.webp";
import officeStock from "@assets/stock_images/tech_startup_open_of_92404904.webp";
import officeStockSmall from "@assets/stock_images/tech_startup_open_of_92404904-480.webp";
import codingStock from "@assets/stock_images/coding_laptop_coffee_c93af597.webp";
import codingStockSmall from "@assets/stock_images/coding_laptop_coffee_c93af597-480.webp";
import startupStock from "@assets/stock_images/professional_startup_f5ba071b.webp";
import startupStockSmall from "@assets/stock_images/professional_startup_f5ba071b-480.webp";

/** What each picture shows, its width, and its 480px copy. */
const PICTURES: Record<string, { small: string; width: number; alt: string }> = {
  [aiRobot]: { small: aiRobotSmall, width: 1024, alt: "Robot hand shaking a human hand" },
  [aiAbstract]: { small: aiAbstractSmall, width: 1024, alt: "Line drawing of a brain labelled AI with circuit lines flowing out of it" },
  [frameworkDiagram]: { small: frameworkDiagramSmall, width: 1024, alt: "Technical drawing of a blue frame with its dimensions marked" },
  [growthChart]: { small: growthChartSmall, width: 1024, alt: "Blue bars and arrows rising from left to right" },
  [leadershipAbstract]: { small: leadershipAbstractSmall, width: 1024, alt: "Glowing blue node connected to a ring of smaller nodes" },
  [leadershipCompass]: { small: leadershipCompassSmall, width: 1024, alt: "Ship's wheel with a compass at its centre" },
  [marketResearch]: { small: marketResearchSmall, width: 1024, alt: "Magnifying glass over a field of small glowing symbols" },
  [magnifyingGlass]: { small: magnifyingGlassSmall, width: 1024, alt: "Magnifying glass over scattered data points" },
  [geometricFramework]: { small: geometricFrameworkSmall, width: 1024, alt: "Cluster of blue cubes drawn in perspective" },
  [scalableArch]: { small: scalableArchSmall, width: 1024, alt: "Blue and grey blocks rising in steps" },
  [minimalBg]: { small: minimalBgSmall, width: 1024, alt: "Overlapping grey and navy triangles" },
  [productFrameworkDiagram]: { small: productFrameworkDiagramSmall, width: 1200, alt: "Nested circles: the product sits inside the entire product experience, which sits inside the customer experience" },
  [teamStock]: { small: teamStockSmall, width: 1200, alt: "Four people bumping fists over a desk covered in printed reports" },
  [dataStock]: { small: dataStockSmall, width: 1200, alt: "Laptop showing a line chart and a pie chart" },
  [meetingStock]: { small: meetingStockSmall, width: 1200, alt: "Colleagues talking around desks in a bright office" },
  [officeStock]: { small: officeStockSmall, width: 1200, alt: "Desk with a laptop, newspaper, calculator and coffee" },
  [codingStock]: { small: codingStockSmall, width: 1200, alt: "Laptop with code on its screen beside a coffee mug" },
  [startupStock]: { small: startupStockSmall, width: 1200, alt: "People working over printed plans at a shared table" },
};

/** Props for a post's <img>. `sizes` is how wide the layout shows it. */
export function pictureProps(post: BlogPost, sizes: string) {
  const { small, width, alt } = PICTURES[post.image];
  return { src: post.image, srcSet: `${small} 480w, ${post.image} ${width}w`, sizes, alt };
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  author?: string;
  isFeatured?: boolean;
  isMostPopular?: boolean;
}

export interface BlogPostContent {
  id: string;
  content: string;
}

export const BLOG_CATEGORIES = [
  "AI & Product",
  "PM Career",
  "Experiments",
  "Growth & SEO",
  "Comparisons",
  "Founder Notes"
];

export const BLOG_POSTS: BlogPost[] = [
  // ── FEATURED POST ────────────────────────────────────────────────────────────
  {
    id: "featured-1",
    slug: "how-i-think-about-product-framework",
    title: "How I Think About Product: A Product Thinking Framework for Real Decisions",
    description: "A senior product leader shares a practical product thinking framework for making decisions across growth, monetisation, and operations.",
    category: "Founder Notes",
    date: "2025-01-15",
    readTime: "5 min read",
    image: productFrameworkDiagram,
    author: "Yogesh Yadav",
    isFeatured: true,
    isMostPopular: true
  },

  // ── EXISTING POSTS WITH CONTENT ───────────────────────────────────────────────
  { id: "ai-1", slug: "how-ai-is-changing-product-decisions", title: "How AI Is Actually Changing Product Decision-Making", description: "It's not about replacing PMs. It's about shifting from intuition-based bets to data-validated hypotheses at scale.", category: "AI & Product", date: "2025-03-15", readTime: "2 min read", image: aiRobot, author: "Yogesh Yadav", isMostPopular: true },
  { id: "pm-1", slug: "product-frameworks-at-scale", title: "Product Frameworks I Actually Use at Scale", description: "Forget the textbook theory. These are the frameworks that survive the chaos of hypergrowth.", category: "PM Career", date: "2025-03-14", readTime: "2 min read", image: frameworkDiagram, author: "Yogesh Yadav", isMostPopular: true },
  { id: "exp-1", slug: "research-beyond-surveys", title: "Market Research Beyond Surveys", description: "Surveys are biased. Here are 5 better ways to understand your market.", category: "Experiments", date: "2025-03-12", readTime: "2 min read", image: magnifyingGlass, author: "Yogesh Yadav" },
  { id: "growth-1", slug: "what-makes-product-scalable", title: "What Makes a Product Scalable", description: "Scalability isn't just about backend code. It's about operational and design leverage.", category: "Growth & SEO", date: "2025-03-13", readTime: "2 min read", image: scalableArch, author: "Yogesh Yadav", isMostPopular: true },
  { id: "fn-1", slug: "leadership-not-feature-ownership", title: "Product Leadership Is Not Feature Ownership", description: "Moving from managing tickets to managing outcomes and teams.", category: "Founder Notes", date: "2025-03-11", readTime: "2 min read", image: leadershipCompass, author: "Yogesh Yadav" },

  // ── PM FUNDAMENTALS (8 blogs) ─────────────────────────────────────────────
  { id: "pmf-1", slug: "what-does-a-pm-actually-do", title: "What Does a Product Manager Do? Roles and Examples", description: "Follow a product manager through a typical week, from identifying a signup problem to reviewing a release with design and engineering.", category: "PM Career", date: "2025-04-10", readTime: "15 min read", image: teamStock, author: "Yogesh Yadav", isMostPopular: true },
  { id: "pmf-2", slug: "evolution-of-product-management", title: "The Evolution of Product Management: From Feature Owner to Business Owner", description: "How the PM role has been quietly redefined over the past decade — and what it means for your career.", category: "PM Career", date: "2025-04-09", readTime: "8 min read", image: scalableArch, author: "Yogesh Yadav" },
  { id: "pmf-3", slug: "core-skills-every-product-manager", title: "Product Manager Skills with Practical Examples", description: "See how to demonstrate product judgment, analysis and delivery using a rejected request, a conversion calculation and a testable requirement.", category: "PM Career", date: "2025-04-08", readTime: "9 min read", image: startupStock, author: "Yogesh Yadav", isMostPopular: true },
  { id: "pmf-4", slug: "pm-vs-product-owner-vs-project-manager", title: "Product Manager vs Product Owner vs Project Manager", description: "Compare responsibilities, decision rights and examples of who sets priorities, manages the backlog and coordinates a delayed release.", category: "Comparisons", date: "2025-04-07", readTime: "7 min read", image: geometricFramework, author: "Yogesh Yadav" },
  { id: "pmf-5", slug: "product-lifecycle-explained", title: "Product Life Cycle Stages, Diagram and Examples", description: "Explore the four stages of the product life cycle with a diagram, a payments app example and practical decisions for growth, maturity and decline.", category: "PM Career", date: "2025-04-06", readTime: "7 min read", image: growthChart, author: "Yogesh Yadav" },
  { id: "pmf-6", slug: "user-centric-product-thinking", title: "Understanding User-Centric Product Thinking", description: "What it actually means to build for users — not what users ask for, but what they actually need.", category: "PM Career", date: "2025-04-05", readTime: "5 min read", image: magnifyingGlass, author: "Yogesh Yadav" },
  { id: "pmf-7", slug: "how-pms-balance-business-tech-ux", title: "How Product Managers Balance Business, Tech, and UX", description: "The impossible triangle of product management. How experienced PMs actually navigate competing pressures.", category: "PM Career", date: "2025-04-04", readTime: "5 min read", image: meetingStock, author: "Yogesh Yadav" },
  { id: "pmf-8", slug: "product-management-misconceptions", title: "Common Misconceptions About Product Management", description: "What people outside the role get wrong. And honestly, what people inside the role get wrong too.", category: "PM Career", date: "2025-04-03", readTime: "6 min read", image: officeStock, author: "Yogesh Yadav" },

  // ── PM STRATEGY & LEADERSHIP (8 blogs) ────────────────────────────────────
  { id: "pms-1", slug: "outcome-driven-roadmaps", title: "Outcome-Driven Roadmaps: Why Features Don't Matter", description: "A feature roadmap is a commitment to build things. An outcome roadmap is a commitment to change things. One of them works.", category: "Founder Notes", date: "2025-04-10", readTime: "6 min read", image: leadershipCompass, author: "Yogesh Yadav", isMostPopular: true },
  { id: "pms-2", slug: "how-to-build-winning-product-strategy", title: "How to Build a Winning Product Strategy", description: "Strategy is not a vision statement. It's a set of choices that exclude other choices. Here's how to make the right ones.", category: "Founder Notes", date: "2025-04-09", readTime: "5 min read", image: frameworkDiagram, author: "Yogesh Yadav" },
  { id: "pms-3", slug: "prioritization-frameworks-every-pm", title: "MoSCoW Method and RICE Prioritization with Examples", description: "Try MoSCoW prioritization on a fixed deadline. Adjust team capacity, compare Must, Should and Could items, then use RICE for optional work.", category: "PM Career", date: "2025-04-08", readTime: "4 min read", image: geometricFramework, author: "Yogesh Yadav" },
  { id: "pms-4", slug: "setting-strong-product-vision", title: "Setting a Strong Product Vision That Teams Follow", description: "Most product visions are forgotten within 3 months. Here's what makes one actually stick.", category: "Founder Notes", date: "2025-04-07", readTime: "4 min read", image: leadershipAbstract, author: "Yogesh Yadav" },
  { id: "pms-5", slug: "product-leadership-vs-management", title: "Product Leadership vs Product Management: What Changes at the Top", description: "When you stop managing features and start managing direction. The shift is more disorienting than people tell you.", category: "Comparisons", date: "2025-04-06", readTime: "3 min read", image: leadershipCompass, author: "Yogesh Yadav" },
  { id: "pms-6", slug: "strategic-thinking-senior-pm", title: "Strategic Thinking for Senior Product Managers", description: "What strategic thinking actually looks like in practice — not in MBA frameworks, but in daily product decisions.", category: "Founder Notes", date: "2025-04-05", readTime: "3 min read", image: scalableArch, author: "Yogesh Yadav" },
  { id: "pms-7", slug: "long-term-vs-short-term-product-strategy", title: "Building Long-Term vs Short-Term Product Strategy", description: "The tension between quarterly goals and three-year vision. How to hold both without losing either.", category: "Founder Notes", date: "2025-04-04", readTime: "3 min read", image: leadershipCompass, author: "Yogesh Yadav" },
  { id: "pms-8", slug: "decision-making-frameworks-product-leaders", title: "Decision Matrix and Frameworks for Product Managers", description: "Compare two product choices with a weighted decision matrix. Change the importance of impact and ease to see when the decision reverses.", category: "Founder Notes", date: "2025-04-03", readTime: "3 min read", image: minimalBg, author: "Yogesh Yadav" },

  // ── DATA-DRIVEN PM (7 blogs) ─────────────────────────────────────────────
  { id: "dd-1", slug: "data-driven-product-management", title: "Why Data-Driven Product Management Matters (And Where It Breaks Down)", description: "Data is not a substitute for judgment. But judgment without data is guessing. Here's how to use both.", category: "Experiments", date: "2025-04-10", readTime: "4 min read", image: dataStock, author: "Yogesh Yadav" },
  { id: "dd-2", slug: "metrics-that-matter-product-managers", title: "Product Metrics and AARRR Examples for Product Managers", description: "Calculate activation, retention and revenue for a payments app. Learn which product metrics to investigate when first payments drop.", category: "Experiments", date: "2025-04-09", readTime: "4 min read", image: marketResearch, author: "Yogesh Yadav", isMostPopular: true },
  { id: "dd-3", slug: "north-star-metrics-how-to", title: "North Star Metric Examples and Calculation Guide", description: "Choose a North Star metric for fintech, SaaS or a marketplace. Follow a worked input tree from eligible shoppers to policies retained after cancellation.", category: "Experiments", date: "2025-04-08", readTime: "3 min read", image: growthChart, author: "Yogesh Yadav" },
  { id: "dd-4", slug: "funnel-analysis-product-managers", title: "Funnel Analysis with a Conversion Rate Calculator", description: "Enter six steps from your checkout to calculate conversion rate and see where the most users leave. Compare total losses and percentage drop-offs.", category: "Experiments", date: "2025-04-07", readTime: "3 min read", image: dataStock, author: "Yogesh Yadav" },
  { id: "dd-5", slug: "ab-testing-product-decisions", title: "A/B Testing for Products with a Sample Size Calculator", description: "Plan an A/B test from a baseline and target conversion rate. Calculate sample size and see why a checkout lift can disappear after refunds.", category: "Experiments", date: "2025-04-06", readTime: "2 min read", image: magnifyingGlass, author: "Yogesh Yadav" },
  { id: "dd-6", slug: "product-analytics-improve-retention", title: "Using Product Analytics to Improve Retention", description: "Acquisition gets the headlines. Retention is where the business lives or dies. Here's how to use data to protect it.", category: "Experiments", date: "2025-04-05", readTime: "3 min read", image: marketResearch, author: "Yogesh Yadav" },
  { id: "dd-7", slug: "data-driven-product-culture", title: "How to Build a Data-Driven Product Culture", description: "Culture, not tools, is what makes an organization actually data-driven. Here's how to build it from inside.", category: "Experiments", date: "2025-04-04", readTime: "3 min read", image: officeStock, author: "Yogesh Yadav" },

  // ── AI IN PM (10 blogs) ──────────────────────────────────────────────────
  { id: "ai-new-1", slug: "ai-changing-product-management", title: "How AI is Changing Product Management", description: "AI is reshaping what PMs do, how they research, how they write, and how they make decisions. A ground-level assessment.", category: "AI & Product", date: "2025-04-10", readTime: "5 min read", image: aiRobot, author: "Yogesh Yadav", isMostPopular: true },
  { id: "ai-new-2", slug: "ai-tools-product-managers", title: "AI Tools Every Product Manager Should Use", description: "Not a list of hype. A practical breakdown of AI tools that actually change how PMs work — and which ones to skip.", category: "AI & Product", date: "2025-04-09", readTime: "4 min read", image: aiAbstract, author: "Yogesh Yadav" },
  { id: "ai-new-3", slug: "ai-product-discovery-techniques", title: "AI Product Discovery with User Interview Examples", description: "Use AI to review interviews while keeping claims tied to customer quotes. Compare conflicting evidence, test a hypothesis and choose the next question.", category: "AI & Product", date: "2025-04-08", readTime: "3 min read", image: magnifyingGlass, author: "Yogesh Yadav" },
  { id: "ai-new-4", slug: "ai-roadmap-planning", title: "AI for Roadmap Planning: Reality vs Hype", description: "Can AI help you build better roadmaps? Sort of. The truth is more nuanced than the demos suggest.", category: "AI & Product", date: "2025-04-07", readTime: "3 min read", image: aiAbstract, author: "Yogesh Yadav" },
  { id: "ai-new-5", slug: "ai-improve-product-analytics", title: "How AI Can Improve Product Analytics", description: "Traditional analytics tells you what happened. AI analytics starts to tell you why — and what to do about it.", category: "AI & Product", date: "2025-04-06", readTime: "3 min read", image: dataStock, author: "Yogesh Yadav" },
  { id: "ai-new-6", slug: "generative-ai-writing-prds", title: "Generative AI for Writing PRDs", description: "I've been using AI to draft PRDs for six months. Here's what it's good at, where it falls flat, and what I've kept.", category: "AI & Product", date: "2025-04-05", readTime: "3 min read", image: codingStock, author: "Yogesh Yadav" },
  { id: "ai-new-7", slug: "ai-user-research", title: "AI in User Research: Opportunities and Risks", description: "AI can speed up research dramatically. It can also introduce bias at scale. Here's how to get the upside without the downside.", category: "AI & Product", date: "2025-04-04", readTime: "3 min read", image: aiRobot, author: "Yogesh Yadav" },
  { id: "ai-new-8", slug: "ai-copilots-for-pms", title: "AI Copilots for Product Managers", description: "The framing of AI as a 'copilot' is either the most useful metaphor in tech or the most dangerous. Here's my honest take.", category: "AI & Product", date: "2025-04-03", readTime: "3 min read", image: aiAbstract, author: "Yogesh Yadav" },
  { id: "ai-new-9", slug: "building-ai-first-products", title: "Building AI-First Products: A PM's Perspective", description: "What's actually different about building a product where AI is the core capability, not a feature bolted on.", category: "AI & Product", date: "2025-04-02", readTime: "3 min read", image: aiRobot, author: "Yogesh Yadav" },
  { id: "ai-new-10", slug: "future-role-pms-ai-world", title: "The Future Role of Product Managers in an AI World", description: "In 5 years, some of what PMs do today will be automated. What remains — and what expands — is worth planning for now.", category: "AI & Product", date: "2025-04-01", readTime: "3 min read", image: aiAbstract, author: "Yogesh Yadav" },

  // ── GROWTH & MONETIZATION (7 blogs) ──────────────────────────────────────
  { id: "gr-1", slug: "growth-loops-product-management", title: "Growth Loops Every Product Manager Should Know", description: "Funnels leak. Loops compound. Here's a practical guide to the growth mechanics that actually scale.", category: "Growth & SEO", date: "2025-04-10", readTime: "4 min read", image: growthChart, author: "Yogesh Yadav", isMostPopular: true },
  { id: "gr-2", slug: "activation-metrics-product-growth", title: "Activation Metrics That Drive Product Growth", description: "Users who don't activate don't stay. The window between signup and activation is where most products lose the game.", category: "Growth & SEO", date: "2025-04-09", readTime: "3 min read", image: marketResearch, author: "Yogesh Yadav" },
  { id: "gr-3", slug: "retention-strategies-consumer-apps", title: "Customer Retention Strategies for Mobile Apps", description: "Compare customer retention strategies for day 1, day 7 and day 30. Choose a return event, measure repeat use and test reminders against a baseline.", category: "Growth & SEO", date: "2025-04-08", readTime: "3 min read", image: teamStock, author: "Yogesh Yadav" },
  { id: "gr-4", slug: "monetization-models-digital-products", title: "App Monetization Models and How Free Apps Make Money", description: "Compare ads, subscriptions and transaction fees using the same audience. Find the number of paying subscribers needed to match a fee model.", category: "Growth & SEO", date: "2025-04-07", readTime: "4 min read", image: growthChart, author: "Yogesh Yadav" },
  { id: "gr-5", slug: "pricing-strategy-framework", title: "Pricing Strategy Examples for SaaS and Mobile Apps", description: "Test flat, usage-based and hybrid pricing in a calculator. See where prices cross and how volume changes the customer bill and gross profit.", category: "Growth & SEO", date: "2025-04-06", readTime: "3 min read", image: dataStock, author: "Yogesh Yadav" },
  { id: "gr-6", slug: "product-led-growth-guide", title: "Product-Led Growth: A PM's Guide", description: "PLG is not a sales strategy. It's an entire way of thinking about how your product acquires, activates, and retains users.", category: "Growth & SEO", date: "2025-04-05", readTime: "3 min read", image: scalableArch, author: "Yogesh Yadav" },
  { id: "gr-7", slug: "balancing-growth-monetization", title: "Balancing Growth and Monetization", description: "Grow too fast and you burn cash. Monetize too early and you kill growth. How to find the right moment for each.", category: "Growth & SEO", date: "2025-04-04", readTime: "3 min read", image: marketResearch, author: "Yogesh Yadav" },
  { id: "gr-8", slug: "reduce-customer-acquisition-cost", title: "How to Reduce Customer Acquisition Cost Without Losing Volume", description: "Cutting spend doesn't move CAC. Changing who you acquire does. The four levers that took blended CAC down 30%+ on real products.", category: "Growth & SEO", date: "2025-04-12", readTime: "4 min read", image: growthChart, author: "Yogesh Yadav" },
  { id: "gr-9", slug: "programmatic-seo-guide", title: "Programmatic SEO: Scaling Organic Traffic Without Thin Pages", description: "Generate ten thousand pages and get deindexed, or build pages that earn their place. The architecture behind 0 to 100K monthly sessions.", category: "Growth & SEO", date: "2025-04-11", readTime: "4 min read", image: magnifyingGlass, author: "Yogesh Yadav" },

  // ── EXECUTION & DELIVERY (5 blogs) ────────────────────────────────────────
  { id: "ex-1", slug: "writing-effective-prds-guide", title: "Product Requirements Document (PRD) with a Worked Example", description: "Learn how to write a PRD with a problem statement, success metric and acceptance criteria. Review a fintech example and get the editable template.", category: "PM Career", date: "2025-04-10", readTime: "4 min read", image: codingStock, author: "Yogesh Yadav" },
  { id: "ex-2", slug: "agile-vs-scrum-vs-kanban", title: "Scrum vs Kanban and How Agile Fits Both", description: "Compare Scrum and Kanban by planning cadence, work limits and urgent requests. See how a product team could handle a payment incident.", category: "Comparisons", date: "2025-04-09", readTime: "4 min read", image: geometricFramework, author: "Yogesh Yadav" },
  { id: "ex-3", slug: "sprint-planning-best-practices", title: "Sprint Planning Meeting Agenda and Capacity Example", description: "Run a 45-minute sprint planning meeting. Work out available person-days after leave and support work, then decide what fits the sprint goal.", category: "PM Career", date: "2025-04-08", readTime: "3 min read", image: meetingStock, author: "Yogesh Yadav" },
  { id: "ex-4", slug: "managing-cross-functional-teams", title: "Managing Cross-Functional Product Teams", description: "You have accountability but no authority. Here's how to make cross-functional teams work despite that impossible dynamic.", category: "PM Career", date: "2025-04-07", readTime: "3 min read", image: meetingStock, author: "Yogesh Yadav" },
  { id: "ex-5", slug: "roadmap-planning-practical-guide", title: "How to Create a Product Roadmap with Examples", description: "Turn one outcome into a product roadmap for executives, engineers and customers. See three examples and download the Excel and PowerPoint templates.", category: "PM Career", date: "2025-04-06", readTime: "3 min read", image: frameworkDiagram, author: "Yogesh Yadav" },

  // ── PM CAREER & INTERVIEWS (5 blogs) ──────────────────────────────────────
  { id: "cr-1", slug: "become-product-manager-india", title: "How to Become a Product Manager in India", description: "From CS grad to startup PM to FAANG — the realistic paths into product management in the Indian ecosystem.", category: "PM Career", date: "2025-04-10", readTime: "6 min read", image: startupStock, author: "Yogesh Yadav", isMostPopular: true },
  { id: "cr-2", slug: "product-manager-interview-questions", title: "Product Manager Interview Questions and Worked Answers", description: "Practise product sense, metrics and estimation questions. Score a sample ride-booking guesstimate and see how changing an assumption changes the answer.", category: "PM Career", date: "2025-04-09", readTime: "5 min read", image: meetingStock, author: "Yogesh Yadav", isMostPopular: true },
  { id: "cr-3", slug: "pm-skills-gap-analysis", title: "The PM Skills Gap: What to Learn Before Your Next Role", description: "Run an honest inventory against the skills PM roles actually test for — then close the two or three gaps that are holding you back.", category: "PM Career", date: "2025-04-08", readTime: "3 min read", image: codingStock, author: "Yogesh Yadav" },
  { id: "cr-4", slug: "building-pm-portfolio", title: "How to Build a Product Manager Portfolio", description: "A PM portfolio is not a folder of screenshots. It is curated evidence that you can think, execute and move outcomes like a PM.", category: "PM Career", date: "2025-04-07", readTime: "3 min read", image: officeStock, author: "Yogesh Yadav" },
  { id: "cr-5", slug: "pm-career-path-complete-guide", title: "Career Path for Product Managers: A Complete Guide", description: "APM to CPO — what each level actually expects, how long each stage takes, and what accelerates the climb.", category: "PM Career", date: "2025-04-06", readTime: "3 min read", image: leadershipAbstract, author: "Yogesh Yadav" },
];

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find(post => post.slug === slug);
}

export function getFeaturedPost() {
  return BLOG_POSTS.find(post => post.isFeatured);
}

export function getMostPopularPosts(limit = 6) {
  return BLOG_POSTS.filter(post => post.isMostPopular).slice(0, limit);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}
