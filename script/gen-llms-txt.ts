/**
 * Build-time generator for dist/public/llms.txt — the llmstxt.org convention:
 * a curated, machine-readable map of the site for LLM crawlers and assistants.
 *
 * This is a discovery aid, not an access control. robots.txt already allows
 * every crawler; llms.txt just gives an assistant a structured index with
 * descriptions instead of making it infer structure from HTML.
 *
 * Generated from the same registries as the sitemap, so it cannot go stale.
 */
import { writeFileSync } from "fs";
import path from "path";
import { pathToFileURL } from "url";
import {
  SITE_URL,
  SITE_NAME,
  getAllRoutePaths,
  SITE_TAGLINE,
  CASE_STUDY_TOPICS,
  STATIC_ROUTES,
  WORK_STORY_SLUGS,
} from "../shared/seo-data";
import { PAGE_SEO, getPageSeo } from "../shared/seo-meta";
import { caseStudies } from "../client/src/data/caseStudies";
import { CASE_STUDY_METRICS } from "../client/src/data/case-study-metrics";
import { readBlogIndex } from "./lib/blog-index";

function line(title: string, url: string, desc: string): string {
  const clean = desc.replace(/\s+/g, " ").trim();
  return `- [${title}](${SITE_URL}${url})${clean ? `: ${clean}` : ""}`;
}

export function genLlmsTxt() {
  const posts = readBlogIndex();
  const out: string[] = [];

  out.push(`# ${SITE_NAME} — ${SITE_TAGLINE}`);
  out.push("");
  out.push(
    `> Personal site of ${SITE_NAME}, a product growth and monetisation consultant based in India with 10+ years of professional experience. He reviews SaaS onboarding, automotive apps, insurance checkout, consumer retention, ecommerce and fintech. Case study outcomes are self-reported team results. Illustrative calculations explain the method and should not be attributed to clients.`
  );
  out.push("");
  out.push(
    "CarInfo team results, reported separately by Yogesh Yadav: about 350K to 1.2M+ daily active users and 3.8M to 45M+ monthly active users. Matching observation periods are unavailable."
  );
  out.push("");
  out.push("## Find a review by product decision", "");
  out.push(line("SaaS onboarding", "/consulting/saas-product-consultant", "Trial workspaces, activation and renewal. Includes an illustrative pricing review."));
  out.push(line("Automotive app retention", "/work/carinfo", "CarInfo responsibilities and separate daily and monthly usage figures."));
  out.push(line("Insurtech checkout", "/case-study/insurance-funnel-1200-growth", "Motor insurance payment completion rose from 39% to 71% in this team case study. Issuance is measured separately."));
  out.push(line("Consumer app growth", "/consulting/consumer-app-growth-consultant", "First useful action and cohort retention."));
  out.push(line("Ecommerce and marketplaces", "/consulting/marketplace-product-consultant", "Cart losses, fulfilled orders and margin after returns."));
  out.push(line("Fintech consulting", "/consulting/fintech-product-consultant", "Application routing, verification retries and lending decisions."));
  out.push(line("Fractional product management", "/consulting/fractional-product-manager", "Roadmap, priorities and requirements for teams without a senior product hire. Monthly fee and first-month plan."), "");
  out.push("## Start here");
  out.push("");
  for (const r of STATIC_ROUTES) {
    const meta = PAGE_SEO[r.path];
    if (!meta) continue;
    out.push(line(meta.title.replace(/\s*\|\s*Yogesh Yadav\s*$/, ""), r.path, meta.description ?? ""));
  }
  out.push("");

  out.push("## Case studies by topic");
  out.push("");
  for (const t of CASE_STUDY_TOPICS) {
    const meta = PAGE_SEO[`/case-studies/${t.slug}`];
    out.push(
      line(
        `${t.category} case studies`,
        `/case-studies/${t.slug}`,
        meta?.description ?? ""
      )
    );
  }
  out.push("");

  out.push("## Case studies");
  out.push("");
  for (const c of caseStudies) {
    if (c.slug === "insurance-funnel-1200-growth") continue; // Listed by sector above.
    const metrics = (CASE_STUDY_METRICS[c.slug] ?? [])
      .slice(0, 3)
      .map((m) => `${m.value} ${m.label}`)
      .join("; ");
    const desc = metrics ? `${c.description} Key figures: ${metrics}.` : c.description;
    out.push(line(c.title, `/case-study/${c.slug}`, desc));
  }
  out.push("");

  out.push("## Company stories");
  out.push("");
  for (const slug of WORK_STORY_SLUGS) {
    if (slug === "carinfo") continue; // Listed by sector above.
    const meta = PAGE_SEO[`/work/${slug}`];
    if (!meta) continue;
    out.push(
      line(
        meta.title.replace(/\s*\|\s*Yogesh Yadav\s*$/, ""),
        `/work/${slug}`,
        meta.description ?? ""
      )
    );
  }
  out.push("");

  const byCategory = new Map<string, typeof posts>();
  for (const p of posts) {
    if (!byCategory.has(p.category)) byCategory.set(p.category, []);
    byCategory.get(p.category)!.push(p);
  }
  out.push("## Articles");
  out.push("");
  for (const [category, items] of byCategory) {
    out.push(`### ${category}`);
    out.push("");
    for (const p of items) out.push(line(p.title, `/blog/${p.slug}`, p.description));
    out.push("");
  }

  const remaining = getAllRoutePaths().filter(route =>
    !out.some(row => row.includes("(" + SITE_URL + route + ")")));
  if (remaining.length) {
    out.push("## Services, benchmarks and resources", "");
    for (const route of remaining) {
      const meta = getPageSeo(route);
      if (!meta) throw new Error("No discovery metadata for " + route);
      out.push(line(meta.title, route, meta.description ?? ""));
    }
    out.push("");
  }
  out.push("## Machine-readable indexes");
  out.push("");
  out.push(line("Sitemap", "/sitemap.xml", "Every indexable URL with last-modified dates."));
  out.push(line("RSS feed", "/feed.xml", "Blog posts and case studies, newest first."));
  out.push("");

  const file = path.resolve("dist/public/llms.txt");
  const text = out.join("\n");
  writeFileSync(file, text, "utf8");
  const links = text.split("\n").filter((l) => l.startsWith("- [")).length;
  console.log(`[llms.txt] wrote ${links} links to dist/public/llms.txt`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  genLlmsTxt();
}
