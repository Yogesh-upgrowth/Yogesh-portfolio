import { lazy } from "react";

function body(load: () => Promise<Record<string,string>>) {
  return lazy(async () => {
    const articles = await load();
    return { default: ({ slug }: { slug: string }) => {
      if (!articles[slug]) throw new Error("Missing guide body " + slug);
      return <div dangerouslySetInnerHTML={{ __html: articles[slug] }} />;
    }};
  });
}

const Group0 = body(() => import("@/lib/blog-content-core").then(m=>m.BLOG_CONTENT));
const Group1 = body(() => import("@/lib/blog-content-ai-pm").then(m=>m.AI_PM_CONTENT));
const Group2 = body(() => import("@/lib/blog-content-career").then(m=>m.CAREER_CONTENT));
const Group3 = body(() => import("@/lib/blog-content-data-driven").then(m=>m.DATA_DRIVEN_CONTENT));
const Group4 = body(() => import("@/lib/blog-content-execution").then(m=>m.EXECUTION_CONTENT));
const Group5 = body(() => import("@/lib/blog-content-growth").then(m=>m.GROWTH_CONTENT));
const Group6 = body(() => import("@/lib/blog-content-pm-fundamentals").then(m=>m.PM_FUNDAMENTALS_CONTENT));
const Group7 = body(() => import("@/lib/blog-content-pm-strategy").then(m=>m.PM_STRATEGY_CONTENT));

export const guideBodies: Record<string,typeof Group0> = {
  "how-i-think-about-product-framework": Group0,
  "how-ai-is-changing-product-decisions": Group0,
  "product-frameworks-at-scale": Group0,
  "research-beyond-surveys": Group0,
  "what-makes-product-scalable": Group0,
  "leadership-not-feature-ownership": Group0,
  "ai-changing-product-management": Group1,
  "ai-tools-product-managers": Group1,
  "ai-product-discovery-techniques": Group1,
  "ai-roadmap-planning": Group1,
  "ai-improve-product-analytics": Group1,
  "generative-ai-writing-prds": Group1,
  "ai-user-research": Group1,
  "ai-copilots-for-pms": Group1,
  "building-ai-first-products": Group1,
  "future-role-pms-ai-world": Group1,
  "become-product-manager-india": Group2,
  "product-manager-interview-questions": Group2,
  "pm-career-path-complete-guide": Group2,
  "pm-skills-gap-analysis": Group2,
  "building-pm-portfolio": Group2,
  "data-driven-product-management": Group3,
  "metrics-that-matter-product-managers": Group3,
  "north-star-metrics-how-to": Group3,
  "funnel-analysis-product-managers": Group3,
  "ab-testing-product-decisions": Group3,
  "product-analytics-improve-retention": Group3,
  "data-driven-product-culture": Group3,
  "writing-effective-prds-guide": Group4,
  "agile-vs-scrum-vs-kanban": Group4,
  "sprint-planning-best-practices": Group4,
  "managing-cross-functional-teams": Group4,
  "roadmap-planning-practical-guide": Group4,
  "reduce-customer-acquisition-cost": Group5,
  "programmatic-seo-guide": Group5,
  "growth-loops-product-management": Group5,
  "activation-metrics-product-growth": Group5,
  "retention-strategies-consumer-apps": Group5,
  "monetization-models-digital-products": Group5,
  "pricing-strategy-framework": Group5,
  "product-led-growth-guide": Group5,
  "balancing-growth-monetization": Group5,
  "what-does-a-pm-actually-do": Group6,
  "evolution-of-product-management": Group6,
  "core-skills-every-product-manager": Group6,
  "pm-vs-product-owner-vs-project-manager": Group6,
  "product-lifecycle-explained": Group6,
  "user-centric-product-thinking": Group6,
  "how-pms-balance-business-tech-ux": Group6,
  "product-management-misconceptions": Group6,
  "outcome-driven-roadmaps": Group7,
  "how-to-build-winning-product-strategy": Group7,
  "prioritization-frameworks-every-pm": Group7,
  "setting-strong-product-vision": Group7,
  "product-leadership-vs-management": Group7,
  "strategic-thinking-senior-pm": Group7,
  "long-term-vs-short-term-product-strategy": Group7,
  "decision-making-frameworks-product-leaders": Group7,
};
