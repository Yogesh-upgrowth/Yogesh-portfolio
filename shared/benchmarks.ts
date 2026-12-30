/**
 * Benchmark dataset behind /benchmarks/[metric]/[industry].
 *
 * Every datapoint must carry a publisher and a URL. A benchmark page whose
 * numbers cannot be traced is worth less than no page: it is the scaled thin
 * content Google's guidance describes, and it is the same failure as the
 * testimonials that quoted a 40% CAC drop nobody could check.
 *
 * Figures checked against the linked publications on 30 December 2026.
 * These are reference populations. Do not combine different denominators.
 */

export interface Source {
  publisher: string;
  url: string;
  /** When the figure was published or last updated, as stated by the source. */
  asOf: string;
}

export interface Datapoint {
  /** Single value, or a low-high range where the source gives one. */
  value: number | [number, number];
  unit: "percent" | "usd" | "inr" | "ratio";
  /** The period the figure covers. Figures on different bases must not be spanned. */
  basis?: "daily" | "monthly" | "annual" | "cohort";
  source: Source;
  /** Qualifier that must travel with the number, e.g. "subscription apps only". */
  qualifier?: string;
  needsPrimaryCheck?: boolean;
  measure?: string;
}

export interface BenchmarkMetric {
  slug: string;
  name: string;
  /** What the metric means, in a sentence a founder would not dispute. */
  definition: string;
  /** How it is commonly measured wrong. */
  measurementTrap: string;
}

export interface BenchmarkIndustry {
  slug: string;
  name: string;
}

export const METRICS: BenchmarkMetric[] = [
  {
    slug: "d1-retention",
    name: "Day 1 retention",
    definition:
      "The share of users who open the app again on the day after they first install it.",
    measurementTrap: "Use the install time zone and decide whether you count the next calendar day or the next 24 hours. Keep that rule fixed.",
  },
  {
    slug: "d7-retention",
    name: "Day 7 retention",
    definition: "The share of users still returning one week after install.",
    measurementTrap: "People who opened at least once during a week can outnumber people who opened on its last day. Name the window in the chart.",
  },
  {
    slug: "d30-retention",
    name: "Day 30 retention",
    definition: "The share of users still returning a month after install.",
    measurementTrap: "Wait for all installers to reach the thirtieth day. Compare the same acquisition channels and distinguish a service visit from another purchase.",
  },
  {
    slug: "install-to-purchase",
    name: "Install-to-purchase conversion",
    definition:
      "The share of installs that go on to make a first purchase.",
    measurementTrap: "A 90-day window allows more time to buy than a seven-day window. Report the cutoff and say whether you count cancelled orders.",
  },
  {
    slug: "app-store-conversion",
    name: "App store conversion rate",
    definition:
      "The share of people who install after encountering your store listing.",
    measurementTrap: "Divide downloads by impressions for the install rate and by listing views for page conversion. Match the store, geography and traffic source.",
  },
  {
    slug: "arpu",
    name: "Average revenue per user",
    definition: "Revenue divided by users over a period.",
    measurementTrap: "Use the same revenue stream, user definition and observation period. Paying users, active users and installs are different populations.",
  },
  {
    slug: "trial-to-paid",
    name: "Trial-to-paid conversion",
    definition:
      "The share of users starting a free trial who convert to a paid subscription.",
    measurementTrap: "A high conversion rate among a small group of trial starters can still yield few paying users. Compare both steps on a mature cohort.",
  },
];

export const INDUSTRIES: BenchmarkIndustry[] = [
  { slug: "fintech", name: "Fintech & banking" },
  { slug: "ecommerce", name: "E-commerce & retail" },
  { slug: "gaming", name: "Gaming" },
  { slug: "health-fitness", name: "Health & fitness" },
  { slug: "social", name: "Social & communication" },
  { slug: "productivity", name: "Productivity" },
  { slug: "travel", name: "Travel" },
  { slug: "entertainment", name: "Entertainment" },
  { slug: "medical", name: "Medical & healthcare" },
  { slug: "subscription-apps", name: "Subscription apps" },
];

/** Keyed `${metric}/${industry}`. Multiple datapoints per cell is the point. */
export const DATA: Record<string, Datapoint[]> = {
  "d1-retention/fintech": [
    {"value": 28, "unit": "percent", "measure": "Category median", "qualifier": "Category median for fintech apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d1-retention/ecommerce": [
    {"value": 18, "unit": "percent", "measure": "Category median", "qualifier": "Category median for ecommerce apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d1-retention/gaming": [
    {"value": 32, "unit": "percent", "measure": "Category median", "qualifier": "Category median for gaming apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d1-retention/health-fitness": [
    {"value": 25, "unit": "percent", "measure": "Category median", "qualifier": "Category median for health and fitness apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d7-retention/fintech": [
    {"value": 12, "unit": "percent", "measure": "Category median", "qualifier": "Category median for fintech apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d7-retention/ecommerce": [
    {"value": 5, "unit": "percent", "measure": "Category median", "qualifier": "Category median for ecommerce apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d7-retention/gaming": [
    {"value": 8, "unit": "percent", "measure": "Category median", "qualifier": "Category median for gaming apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d7-retention/health-fitness": [
    {"value": 10, "unit": "percent", "measure": "Category median", "qualifier": "Category median for health and fitness apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d30-retention/fintech": [
    {"value": 7, "unit": "percent", "measure": "Category median", "qualifier": "Category median for fintech apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d30-retention/ecommerce": [
    {"value": 2, "unit": "percent", "measure": "Category median", "qualifier": "Category median for ecommerce apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d30-retention/gaming": [
    {"value": 3, "unit": "percent", "measure": "Category median", "qualifier": "Category median for gaming apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d30-retention/health-fitness": [
    {"value": 5, "unit": "percent", "measure": "Category median", "qualifier": "Category median for health and fitness apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d30-retention/social": [
    {"value": 12, "unit": "percent", "measure": "Category median", "qualifier": "Category median for social apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "d30-retention/productivity": [
    {"value": 8, "unit": "percent", "measure": "Category median", "qualifier": "Category median for productivity apps in the publisher’s compilation. No India-only estimate or category sample size is provided in this table.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-retention-benchmarks/", "asOf": "2026"}},
  ],
  "install-to-purchase/ecommerce": [
    {"value": 1.38, "unit": "percent", "measure": "Install to purchase", "qualifier": "Retail apps. The publisher does not specify a purchase cutoff or local cohort in this comparison.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-conversion-rate/", "asOf": "2026"}},
  ],
  "install-to-purchase/travel": [
    {"value": 2.41, "unit": "percent", "measure": "Install to purchase", "qualifier": "Travel apps. The publisher does not specify a purchase cutoff or local cohort in this comparison.", "source": {"publisher": "UXCam", "url": "https://uxcam.com/blog/mobile-app-conversion-rate/", "asOf": "2026"}},
  ],
  "app-store-conversion/entertainment": [
    {"value": 3.8, "unit": "percent", "measure": "Installs per impression", "qualifier": "US App Store search and browse, 2025. All categories combined.", "source": {"publisher": "AppTweak", "url": "https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category", "asOf": "2026"}},
  ],
  "app-store-conversion/medical": [
    {"value": 3.8, "unit": "percent", "measure": "Installs per impression", "qualifier": "US App Store search and browse, 2025. All categories combined.", "source": {"publisher": "AppTweak", "url": "https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category", "asOf": "2026"}},
    {"value": 7.8, "unit": "percent", "measure": "Medical installs per impression", "qualifier": "Medical category in the same US App Store study, 2025.", "source": {"publisher": "AppTweak", "url": "https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category", "asOf": "2026"}},
  ],
  "app-store-conversion/subscription-apps": [
    {"value": 3.8, "unit": "percent", "measure": "Installs per impression", "qualifier": "US App Store search and browse, 2025. All categories combined.", "source": {"publisher": "AppTweak", "url": "https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category", "asOf": "2026"}},
    {"value": 8.56, "unit": "percent", "measure": "Downloads per page view", "qualifier": "US App Store, all categories, 2025. This measures a later step in the funnel.", "source": {"publisher": "AppTweak", "url": "https://www.apptweak.com/en/aso-blog/average-app-conversion-rate-per-category", "asOf": "2026"}},
  ],
  "arpu/gaming": [
    {"value": 1.34, "unit": "usd", "measure": "Casual games", "qualifier": "Global in-app purchase revenue per user over 90 days from install. Advertising excluded.", "source": {"publisher": "AppsFlyer", "url": "https://www.appsflyer.com/resources/reports/app-marketing-monetization-report/", "asOf": "2026"}},
    {"value": 2.43, "unit": "usd", "measure": "Casino games", "qualifier": "Global in-app purchase revenue per user over 90 days from install. Advertising excluded.", "source": {"publisher": "AppsFlyer", "url": "https://www.appsflyer.com/resources/reports/app-marketing-monetization-report/", "asOf": "2026"}},
  ],
  "arpu/subscription-apps": [
    {"value": 0.23, "unit": "usd", "measure": "Revenue per install at day 14", "qualifier": "Median across categories in the subscription report. Use an install cohort for this comparison. Monthly active-user ARPU requires a separate calculation.", "source": {"publisher": "RevenueCat", "url": "https://www.revenuecat.com/state-of-subscription-apps-2026/", "asOf": "2026"}},
    {"value": 0.34, "unit": "usd", "measure": "Revenue per install at day 60", "qualifier": "Median across categories in the subscription report. Use an install cohort for this comparison. Monthly active-user ARPU requires a separate calculation.", "source": {"publisher": "RevenueCat", "url": "https://www.revenuecat.com/state-of-subscription-apps-2026/", "asOf": "2026"}},
  ],
  "trial-to-paid/subscription-apps": [
    {"value": 15.2, "unit": "percent", "measure": "India and Southeast Asia", "qualifier": "Median trial-to-paid conversion in the regional sample. Match trial length and billing rules before comparing.", "source": {"publisher": "RevenueCat", "url": "https://www.revenuecat.com/state-of-subscription-apps-2026/", "asOf": "2026"}},
    {"value": 34.2, "unit": "percent", "measure": "North America", "qualifier": "Median trial-to-paid conversion in the regional sample. Match trial length and billing rules before comparing.", "source": {"publisher": "RevenueCat", "url": "https://www.revenuecat.com/state-of-subscription-apps-2026/", "asOf": "2026"}},
    {"value": 29.7, "unit": "percent", "measure": "Western Europe", "qualifier": "Median trial-to-paid conversion in the regional sample. Match trial length and billing rules before comparing.", "source": {"publisher": "RevenueCat", "url": "https://www.revenuecat.com/state-of-subscription-apps-2026/", "asOf": "2026"}},
  ],
};

// Context is now attached to each metric and population.
export const RETENTION_CONTEXT: { finding: string; detail: string; source: Source }[] = [];


export function benchmarkRoutes(): { metric: BenchmarkMetric; industry: BenchmarkIndustry; key: string }[] {
  const out: { metric: BenchmarkMetric; industry: BenchmarkIndustry; key: string }[] = [];
  for (const metric of METRICS) {
    for (const industry of INDUSTRIES) {
      const key = `${metric.slug}/${industry.slug}`;
      if (DATA[key]?.length) out.push({ metric, industry, key });
    }
  }
  return out;
}

export const BENCHMARK_PATHS = benchmarkRoutes().map((r) => `/benchmarks/${r.key}`);

export function unitize(n: number, unit: Datapoint["unit"]): string {
  if (unit === "percent") return `${n}%`;
  if (unit === "usd") return `$${n}`;
  if (unit === "inr") return `₹${n}`;
  return `${n}×`;
}

export function fmt(d: Datapoint): string {
  return Array.isArray(d.value)
    ? `${unitize(d.value[0], d.unit)}–${unitize(d.value[1], d.unit)}`
    : unitize(d.value, d.unit);
}
