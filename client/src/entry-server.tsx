import { prerenderToNodeStream } from "react-dom/static";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { Router } from "wouter";
import type { Readable } from "node:stream";
import App from "./App";
import { BLOG_POSTS } from "./lib/blog-data";
import { caseStudies } from "./data/caseStudies";

/**
 * The slugs that the app can actually render, read from the real content data.
 * The prerenderer cross-checks these against the registry in shared/seo-data.ts
 * and fails the build on any drift, so a new page can never silently ship
 * unprerendered or unlisted in the sitemap.
 */
export function getDataSlugs(): { blog: string[]; caseStudy: string[] } {
  return {
    blog: BLOG_POSTS.map((p) => p.slug),
    caseStudy: caseStudies.map((c) => c.slug),
  };
}

// On the server there is no DOM, so Helmet must collect tags into the provided
// context object instead of trying to write them to document.head.
(HelmetProvider as unknown as { canUseDOM: boolean }).canUseDOM = false;

export interface RenderResult {
  html: string;
  head: string;
  htmlAttributes: string;
  bodyAttributes: string;
}

function streamToString(stream: Readable): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    stream.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
    stream.on("error", reject);
    stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")));
  });
}

/**
 * Render a single route to fully-resolved static HTML plus the head tags that
 * its <Seo> component (via react-helmet-async) produced. Suspense/lazy routes
 * are fully resolved because prerenderToNodeStream waits for `allReady`.
 */
export async function render(url: string): Promise<RenderResult> {
  const helmetContext: { helmet?: HelmetServerState } = {};

  const { prelude } = await prerenderToNodeStream(
    // React 19 hoists metadata into the document head. Rendering a fragment
    // puts the same tags at the start of the app body instead.
    <html lang="en">
      <head />
      <body>
        <HelmetProvider context={helmetContext}>
          <Router ssrPath={url}>
            <App />
          </Router>
        </HelmetProvider>
      </body>
    </html>,
    // Any Suspense boundary over about 12KB is otherwise streamed out of order:
    // <main> ships a loading skeleton and the text sits in <div hidden> until an
    // inline script moves it. Crawlers that do not run JavaScript never see it.
    { progressiveChunkSize: Number.POSITIVE_INFINITY }
  );

  const document = await streamToString(prelude as unknown as Readable);
  const parts = document.match(/<head>([\s\S]*?)<\/head><body>([\s\S]*)<\/body>/);
  if (!parts) throw new Error(`Incomplete prerender for ${url}`);
  const [, nativeHead, html] = parts;
  const h = helmetContext.helmet;

  const head = [
    nativeHead,
    h?.priority?.toString() ?? "",
    h?.title?.toString() ?? "",
    h?.meta?.toString() ?? "",
    h?.link?.toString() ?? "",
    h?.script?.toString() ?? "",
  ]
    .filter(Boolean)
    .join("\n    ");

  for (const [tag, pattern] of [
    ["title", /<title[\s>]/g],
    ["description", /<meta [^>]*name="description"/g],
    ["canonical", /<link [^>]*rel="canonical"/g],
    ["robots", /<meta [^>]*name="robots"/g],
  ] as const) {
    if (head.match(pattern)?.length !== 1 || html.match(pattern)) {
      throw new Error(`Expected one ${tag} in the head for ${url}`);
    }
  }

  return {
    html,
    head,
    htmlAttributes: h?.htmlAttributes?.toString() ?? "",
    bodyAttributes: h?.bodyAttributes?.toString() ?? "",
  };
}
