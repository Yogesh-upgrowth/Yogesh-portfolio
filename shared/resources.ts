export const resources = [
  {
    path: "/tools/customer-lifetime-value-calculator", id: "ltv",
    title: "Customer Lifetime Value Calculator | LTV, Margin & CAC",
    keyword: "customer lifetime value calculator",
    description: "Compare revenue, gross profit, LTV to CAC and payback for two acquisition channels. Edit purchase frequency and margin, then export a CSV in INR or USD.",
  },
  {
    path: "/tools/retention-rate-calculator", id: "retention",
    title: "Retention Rate Calculator for Customers and Apps",
    keyword: "retention rate calculator",
    description: "Calculate customer retention and churn or measure exact-day app retention for D1, D7 and D30. See both formulas and compare worked examples.",
  },
  {
    path: "/templates/prd", id: "prd",
    title: "Free PRD Template with a Filled Fintech Example",
    keyword: "PRD template",
    description: "Download a product requirements document and a filled mobile onboarding PRD. See failure states, acceptance criteria and a release rule in Word or PDF.",
  },
  {
    path: "/tools/customer-acquisition-cost-calculator", id: "cac",
    title: "Customer Acquisition Cost Calculator | CAC & Payback",
    keyword: "customer acquisition cost calculator",
    description: "Split acquisition costs by channel, compare cost per install with cost per paying customer and calculate gross profit payback in months.",
  },
  {
    path: "/templates/cohort-analysis", id: "cohort",
    title: "Cohort Analysis Template for Google Sheets and Excel",
    keyword: "cohort analysis template",
    description: "Download an editable app retention matrix with weekly cohorts, formulas and a channel mix example. Learn how to exclude incomplete observation periods.",
  },
  {
    path: "/tools/rice-score-calculator", id: "rice",
    title: "RICE Score Calculator and Prioritization Framework",
    keyword: "RICE score calculator",
    description: "Rank three product ideas by reach, impact, confidence and effort. Change the inputs to test how much uncertainty would reverse your decision.",
  },
  {
    path: "/templates/product-roadmap", id: "roadmap",
    title: "Product Roadmap Template | Now, Next, Later",
    keyword: "product roadmap template",
    description: "Download an editable product roadmap for slides and spreadsheets. Adapt the filled onboarding example with owners, outcome metrics and decision gates.",
  },
] as const;

export type Resource = (typeof resources)[number];
