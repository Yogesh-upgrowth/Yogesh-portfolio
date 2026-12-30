import { ReadingNote } from "./ReadingNote";
import { notes } from "./CoreNotes";
import { Link } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { METRICS, INDUSTRIES, DATA, benchmarkRoutes, fmt } from "@shared/benchmarks";
import { SITE_URL } from "@shared/seo-data";
import { getPageSeo } from "@shared/seo-meta";
import { Seo, breadcrumbSchema, getModifiedDate } from "@/lib/seo";

export default function BenchmarksIndex() {
  const meta = getPageSeo("/benchmarks")!;
  const routes = benchmarkRoutes();
  const disputed = Object.values(DATA).filter((p) => p.length > 1).length;
  const datapoints = Object.values(DATA).flat().length;

  return (
    <div className="min-h-screen font-sans text-foreground bg-background flex flex-col">
      <Seo
        title={meta.title}
        description={meta.description!}
        path="/benchmarks"
        modifiedAt={getModifiedDate("/benchmarks")}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: meta.title,
            url: `${SITE_URL}/benchmarks`,
            creator: { "@id": `${SITE_URL}/#person` },
          },
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Benchmarks", path: "/benchmarks" },
          ]),
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-grow pt-28 pb-24">
        <div className="container px-4 mx-auto max-w-3xl">
          <Breadcrumbs items={[{ name: "Benchmarks", href: "/benchmarks" }]} />

          <h1 className="text-4xl md:text-5xl font-serif font-bold mt-6 mb-6">
            Mobile App Retention Benchmarks by Industry
          </h1>
          <div className="space-y-4 mb-12">
            <p className="text-lg text-muted-foreground">
              Published benchmarks for consumer and fintech apps, with every
              figure traced to the publisher that reported it.
            </p>
            <p className="text-muted-foreground">
              Compare D1, D7 and D30 returns for the same install cohort. The table uses UXCam’s 2026 category medians. The publisher does not split these figures by country in this table.
            </p>
            <table className="w-full text-left tabular-nums">
              <caption className="text-sm text-left pb-3">
                <a className="text-primary underline" href="https://uxcam.com/blog/mobile-app-retention-benchmarks/">UXCam category medians</a> · checked December 2026
              </caption>
              <thead><tr><th scope="col">Category</th>{[1,7,30].map(d=><th key={d} scope="col">D{d}</th>)}</tr></thead>
              <tbody>{INDUSTRIES.filter(i=>["fintech","gaming","ecommerce"].includes(i.slug)).map(i=>
                <tr key={i.slug} className="border-t"><th className="py-3" scope="row">{i.name}</th>
                  {[1,7,30].map(d=>{
                    const key = `d${d}-retention/${i.slug}`;
                    const item = DATA[key].find(p=>p.source.publisher === "UXCam");
                    return <td key={key}><Link className="text-primary underline" href={`/benchmarks/${key}`}>{item ? fmt(item) : "—"}</Link></td>;
                  })}</tr>)}</tbody>
            </table>
            <Link className="text-primary underline" href="/tools/retention-rate-calculator">Calculate retention for your app →</Link>
            <p className="text-muted-foreground">{disputed} comparisons below have multiple observations. Check each source’s method before comparing them.</p>
            <p className="text-sm text-muted-foreground">
              Currently {datapoints} datapoints across {routes.length} pages.
              Figures were checked against the linked publications in December 2026. Source populations and observation windows differ.
            </p>
          </div>

          <ReadingNote note={notes["/benchmarks"]} />
          {METRICS.map((metric) => {
            const cells = INDUSTRIES.filter((i) => DATA[`${metric.slug}/${i.slug}`]?.length);
            if (!cells.length) return null;
            return (
              <section key={metric.slug} aria-labelledby={`m-${metric.slug}`} className="mb-12">
                <h2 id={`m-${metric.slug}`} className="text-2xl font-serif font-bold mb-2">
                  {metric.name}
                </h2>
                <p className="text-muted-foreground mb-5">{metric.definition}</p>
                <ul className="space-y-3">
                  {cells.map((industry) => {
                    const points = DATA[`${metric.slug}/${industry.slug}`];
                    return (
                      <li key={industry.slug} className="flex flex-wrap items-baseline gap-x-3">
                        <Link
                          href={`/benchmarks/${metric.slug}/${industry.slug}`}
                          className="text-primary font-medium hover:underline"
                        >
                          {industry.name}
                        </Link>
                        <span className="font-bold tabular-nums">
                          {points.map(p=>[fmt(p), p.measure].filter(Boolean).join(" ")).join(" · ")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}

          <section className="pt-10 border-t border-border">
            <h2 className="text-2xl font-serif font-bold mb-3">
              Comparing your own numbers?
            </h2>
            <p className="text-muted-foreground mb-6">
              A benchmark tells you whether to worry. It does not tell you which
              part of the funnel is causing it. The diagnostic separates
              acquisition, activation, retention, monetisation and measurement,
              so the answer points somewhere specific.
            </p>
            <Link
              href="/product-growth-score"
              className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-full font-semibold hover:bg-primary/90 transition-colors"
            >
              Run the diagnostic →
            </Link>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
