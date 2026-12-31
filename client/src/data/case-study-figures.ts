/**
 * One chart per case study, drawn by script/gen-case-study-figures.ts.
 *
 * Every number is copied from the page it illustrates. script/check-images.ts
 * fails the build if a page stops publishing a number its chart shows.
 *
 * After editing this file: npx tsx script/gen-case-study-figures.ts
 */
export type CaseStudyFigure =
  /** Two readings of the same measure. */
  | { kind: "pairs"; title: string; from: string; to: string; rows: { label: string; from: string; to: string }[] }
  /** One measure across groups or months, or percentage changes from zero. */
  | { kind: "bars"; title: string; rows: { label: string; value: string }[] }
  /** Unrelated totals that share no scale, so there is nothing to plot. */
  | { kind: "stats"; title: string; rows: { label: string; value: string }[] };

const BEFORE_AFTER = { from: "Before", to: "After" } as const;

export const CASE_STUDY_FIGURES: Record<string, CaseStudyFigure> = {
  "carinfo-45m-mau": {
    kind: "pairs", title: "Push clicks and Day 30 retention", ...BEFORE_AFTER,
    rows: [
      { label: "Push notification CTR", from: "2.1%", to: "8.4%" },
      { label: "Day 30 retention", from: "11%", to: "19%" },
    ],
  },
  "insurance-funnel-1200-growth": {
    kind: "pairs", title: "Completion at each funnel step", ...BEFORE_AFTER,
    rows: [
      { label: "CTA click rate", from: "4%", to: "17%" },
      { label: "Quote form completion", from: "27%", to: "61%" },
      { label: "Payment completion", from: "39%", to: "71%" },
    ],
  },
  "user-acquisition-cac-30": {
    kind: "pairs", title: "Acquisition cost and onboarding loss", ...BEFORE_AFTER,
    rows: [
      { label: "Blended CAC", from: "₹340", to: "₹238" },
      { label: "Brand search onboarding drop-off", from: "34%", to: "18%" },
    ],
  },
  "ml-insurance-prediction": {
    kind: "stats", title: "Purchase prediction results",
    rows: [
      { label: "click-through rate against baseline", value: "2–3×" },
      { label: "insurance conversions within 90 days", value: "+32%" },
      { label: "user sessions analysed", value: "50,000+" },
    ],
  },
  "crm-180k-transactions": {
    kind: "pairs", title: "CRM capacity and uptime", from: "Before rebuild", to: "After rebuild",
    rows: [
      { label: "Max stable monthly transactions", from: "22,000", to: "200,000+" },
      { label: "System uptime", from: "~94%", to: "99.6%" },
    ],
  },
  "fintech-trust-ui-patterns": {
    kind: "stats", title: "Recovery after a trust crisis",
    rows: [
      { label: "conversion rate against the pre-crisis baseline", value: "+34%" },
      { label: "of pre-crisis daily active users", value: "118%" },
      { label: "from detection to containment", value: "72 hrs" },
    ],
  },
  "rank-1-fintech-keywords": {
    kind: "pairs", title: "What changed on the page", ...BEFORE_AFTER,
    rows: [
      { label: "Page length in words", from: "1,840", to: "4,200" },
      { label: "Time on page, minutes", from: "2.1", to: "4.4" },
      { label: "Largest Contentful Paint, seconds", from: "3.8", to: "1.9" },
    ],
  },
  "ai-recommendation-engine": {
    kind: "bars", title: "Click-through rate by mode",
    rows: [
      { label: "Price optimization, after the quote", value: "14.2%" },
      { label: "Filter inference, while comparing", value: "11.4%" },
      { label: "Social proof, while deciding", value: "9.8%" },
      { label: "Context matching, while orienting", value: "8.2%" },
    ],
  },
  "cab-fare-comparison-engine": {
    kind: "pairs", title: "Surge prediction accuracy", from: "First model", to: "Rebuilt model",
    rows: [
      { label: "Route-level prediction", from: "61%", to: "78%" },
      { label: "Weekend prediction", from: "54%", to: "74%" },
    ],
  },
  "comparison-platform-india": {
    kind: "stats", title: "Loan comparison after 18 months",
    rows: [
      { label: "monthly active users", value: "180K" },
      { label: "application completion against incumbents", value: "3.8×" },
      { label: "CAC against the incumbent benchmark", value: "−40%" },
    ],
  },
  "finance-calculator-app-retention": {
    kind: "bars", title: "Monthly calculator users",
    rows: [
      { label: "First month", value: "8,400" },
      { label: "Months 2–3", value: "42,000" },
      { label: "Months 4–6", value: "134,000" },
    ],
  },
  "funnel-dropoff-ux-optimization": {
    kind: "pairs", title: "Funnel completion", ...BEFORE_AFTER,
    rows: [
      { label: "Step 3 completion", from: "42%", to: "74%" },
      { label: "Full funnel completion", from: "26%", to: "47%" },
    ],
  },
  "growth-loop-repeat-users": {
    kind: "pairs", title: "Retention after the growth loops", ...BEFORE_AFTER,
    rows: [
      { label: "Day 14 retention", from: "8%", to: "19%" },
      { label: "Day 30 retention", from: "4%", to: "18%" },
      { label: "Organic return rate", from: "18%", to: "43%" },
    ],
  },
  "insurance-cta-2x-growth": {
    kind: "pairs", title: "Insurance CTA results", ...BEFORE_AFTER,
    rows: [
      { label: "CTA click-through rate", from: "6.8%", to: "14.9%" },
      { label: "Page-to-quote conversion", from: "6.8%", to: "14.3%" },
      { label: "Mobile CTA engagement", from: "4.1%", to: "12.8%" },
    ],
  },
  "microcopy-ctr-increase": {
    kind: "bars", title: "Change after rewriting microcopy",
    rows: [
      { label: "PAN field first-attempt success", value: "+44%" },
      { label: "Income field completion", value: "+31%" },
      { label: "Application completion", value: "+23%" },
      { label: "Form confusion tickets", value: "−44%" },
    ],
  },
  "ml-reduce-cac-segmentation": {
    kind: "pairs", title: "Better users for less spend", from: "Before", to: "After 90 days",
    rows: [
      { label: "Users above 2.5× LTV:CAC", from: "33%", to: "71%" },
      { label: "Budget on profitable channels", from: "55%", to: "89%" },
    ],
  },
  "ml-user-clustering-insurance": {
    kind: "pairs", title: "Conversion by user archetype", ...BEFORE_AFTER,
    rows: [
      { label: "Lapsed renewers", from: "44.8%", to: "68.2%" },
      { label: "Life-event buyers", from: "31.2%", to: "47.6%" },
    ],
  },
  "ml-ux-growth-3x-conversion": {
    kind: "bars", title: "Adaptive interface against standard",
    rows: [
      { label: "High-intent conversion", value: "+31%" },
      { label: "Blended conversion", value: "+28%" },
      { label: "Research mode conversion", value: "+22%" },
      { label: "At-risk exit rate", value: "−34%" },
    ],
  },
  "mvp-in-7-days": {
    kind: "pairs", title: "Day 7 results against the pass mark", from: "Pass mark", to: "Result",
    rows: [
      { label: "Day 3 return rate", from: "20%", to: "29%" },
      { label: "Email capture rate", from: "8%", to: "11.4%" },
      { label: "Pricing page CTR", from: "3%", to: "6.2%" },
    ],
  },
  "predict-high-ltv-users-ml": {
    kind: "pairs", title: "Bidding on predicted lifetime value", from: "Before", to: "After 90 days",
    rows: [
      { label: "High-LTV share of new users", from: "2.3%", to: "6.1%" },
      { label: "Blended CAC", from: "₹340", to: "₹225" },
      { label: "Paid channel ROAS", from: "1.8×", to: "3.4×" },
    ],
  },
  "predict-user-dropoff-churn-model": {
    kind: "pairs", title: "Monthly churn rate", from: "Before", to: "After full rollout",
    rows: [{ label: "Users lost each month", from: "8.4%", to: "5.1%" }],
  },
  "programmatic-seo-calculators": {
    kind: "stats", title: "Programmatic pages at month 6",
    rows: [
      { label: "monthly sessions from these pages", value: "40K+" },
      { label: "pages across four content types", value: "1,400" },
      { label: "new keyword rankings", value: "890" },
    ],
  },
  "real-time-intent-scoring-engine": {
    kind: "bars", title: "Conversion by follow-up speed",
    rows: [
      { label: "Message within 15 minutes", value: "31%" },
      { label: "Next-day batch message", value: "8%" },
    ],
  },
  "reduce-cognitive-load": {
    kind: "pairs", title: "Guessing what a new visitor needs", ...BEFORE_AFTER,
    rows: [{ label: "First-session accuracy", from: "51%", to: "78%" }],
  },
  "scalable-notification-system": {
    kind: "bars", title: "Fewer, better notifications",
    rows: [
      { label: "Revenue per user", value: "+34%" },
      { label: "Notification CTR", value: "+28%" },
      { label: "Unsubscribe rate", value: "−61%" },
    ],
  },
  "scaling-moneyratefinder-growth": {
    kind: "pairs", title: "Clicks and provider conversion", ...BEFORE_AFTER,
    rows: [
      { label: "Click-through rate", from: "1.9%", to: "4.8%" },
      { label: "Provider conversion", from: "1.9%", to: "6.2%" },
    ],
  },
  "seo-0-to-100k": {
    kind: "bars", title: "Organic sessions a month",
    rows: [
      { label: "Month 1", value: "0" },
      { label: "Month 6", value: "64,000" },
      { label: "Month 14", value: "100,000+" },
    ],
  },
  "seo-moat-remittance": {
    kind: "pairs", title: "Traffic and rankings in 90 days", ...BEFORE_AFTER,
    rows: [
      { label: "Monthly traffic", from: "~1,000", to: "~10,000" },
      { label: "Top-10 keyword rankings", from: "~5", to: "100+" },
    ],
  },
  "ux-redesign-conversion-28": {
    kind: "pairs", title: "More clicks, less frustration", ...BEFORE_AFTER,
    rows: [
      { label: "CTA click-through rate", from: "6.8%", to: "14.1%" },
      { label: "Sessions with rage clicks", from: "28%", to: "9%" },
    ],
  },
  "zero-cost-growth-engine": {
    kind: "pairs", title: "Growth without paid spend", ...BEFORE_AFTER,
    rows: [
      { label: "Organic sessions a month", from: "12,400", to: "28,800" },
      { label: "Community members", from: "1,200", to: "4,800" },
      { label: "Weekly active members", from: "~80", to: "1,240" },
    ],
  },
};

/** Every number the figure shows, exactly as printed. */
export function figureNumbers(figure: CaseStudyFigure): string[] {
  return figure.kind === "pairs"
    ? figure.rows.flatMap((r) => [r.from, r.to])
    : figure.rows.map((r) => r.value);
}

/** Alt text that says what the chart says, for readers who cannot see it. */
export function figureAlt(figure: CaseStudyFigure): string {
  if (figure.kind === "pairs") {
    const rows = figure.rows.map((r) => `${r.label}, ${r.from} to ${r.to}`).join("; ");
    return `Bar chart: ${figure.title}. ${figure.from} and ${figure.to.toLowerCase()}: ${rows}.`;
  }
  if (figure.kind === "bars") {
    return `Bar chart: ${figure.title}. ${figure.rows.map((r) => `${r.label}, ${r.value}`).join("; ")}.`;
  }
  return `${figure.title}: ${figure.rows.map((r) => `${r.value} ${r.label}`).join("; ")}.`;
}

export const FIGURE_WIDTHS = { small: 480, large: 1200 } as const;

export function figureSrc(slug: string, size: keyof typeof FIGURE_WIDTHS = "large"): string {
  return `/figures/${slug}-${FIGURE_WIDTHS[size]}.webp`;
}

/** Props for the chart's <img>, shared by the listing card and the page. */
export function figureImage(slug: string, sizes: string) {
  return {
    src: figureSrc(slug),
    srcSet: `${figureSrc(slug, "small")} ${FIGURE_WIDTHS.small}w, ${figureSrc(slug)} ${FIGURE_WIDTHS.large}w`,
    sizes,
    alt: figureAlt(CASE_STUDY_FIGURES[slug]),
    width: 1200,
    height: 675,
  };
}
