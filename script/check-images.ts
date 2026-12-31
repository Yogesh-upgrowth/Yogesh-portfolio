/**
 * Fails the build when a page has no share image, or when a case study chart
 * and its page disagree: a number on the chart that the page does not publish,
 * a study without a chart, or a chart whose image was never drawn.
 */
import { existsSync, readFileSync } from "fs";
import path from "path";
import { CASE_STUDY_SLUGS, getAllRoutePaths, ogImagePath } from "../shared/seo-data";
import { CASE_STUDY_FIGURES, FIGURE_WIDTHS, figureNumbers, figureSrc } from "../client/src/data/case-study-figures";

/** What a reader sees on the page, without the chart's own caption. */
function pageText(slug: string): string {
  return readFileSync(path.resolve("dist/public/case-study", slug, "index.html"), "utf8")
    .replace(/<head>[\s\S]*?<\/head>/, " ")
    .replace(/<figure data-chart[\s\S]*?<\/figure>/g, " ")
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ")
    .replace(/<!-- -->/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

export function checkImages() {
  const errors: string[] = [];
  const routes = getAllRoutePaths();
  for (const route of routes) {
    if (!existsSync(path.resolve("client/public" + ogImagePath(route)))) {
      errors.push(`${route} has no share image. Run: npx tsx script/gen-og-images.ts`);
    }
  }
  for (const slug of CASE_STUDY_SLUGS) {
    const figure = CASE_STUDY_FIGURES[slug];
    if (!figure) {
      errors.push(`"${slug}" has no chart`);
      continue;
    }
    for (const width of FIGURE_WIDTHS) {
      if (!existsSync(path.resolve("client/public" + figureSrc(slug, width)))) {
        errors.push(`"${slug}" is missing ${figureSrc(slug, width)}`);
      }
    }
    const text = pageText(slug);
    for (const n of new Set(figureNumbers(figure))) {
      const literal = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      if (!new RegExp(`(?<![\\d.,])${literal}(?!\\d)`).test(text)) {
        errors.push(`"${slug}" shows ${n} on its chart, but the page does not publish it`);
      }
    }
  }
  for (const slug of Object.keys(CASE_STUDY_FIGURES)) {
    if (!CASE_STUDY_SLUGS.includes(slug)) errors.push(`there is a chart for "${slug}", which is not a case study`);
  }
  if (errors.length) throw new Error("[images] images and pages do not match:\n  - " + errors.join("\n  - "));
  console.log(`[images] ${routes.length} share images exist; ${CASE_STUDY_SLUGS.length} charts match their pages.`);
}
