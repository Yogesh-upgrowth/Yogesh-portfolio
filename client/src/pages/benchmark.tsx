import { ReadingNote } from "./ReadingNote";
import { notes } from "./BenchmarkNotes";
import { Link, useRoute } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import NotFound from "@/pages/not-found";
import {
  METRICS,
  INDUSTRIES,
  DATA,


} from "@shared/benchmarks";
import { SITE_URL } from "@shared/seo-data";

import { Seo, breadcrumbSchema, getModifiedDate } from "@/lib/seo";

import { getPageSeo } from "@shared/seo-meta";
import { fmt } from "@shared/benchmarks";

export default function BenchmarkPage() {
  const [match, params] = useRoute("/benchmarks/:metric/:industry");
  const metric = METRICS.find((m) => m.slug === params?.metric);
  const industry = INDUSTRIES.find((i) => i.slug === params?.industry);
  const key = `${params?.metric}/${params?.industry}`;
  const points = DATA[key];
  if (!match || !metric || !industry || !points?.length) return NotFound();

  const path = `/benchmarks/${key}`;
  const disputed = points.length > 1;
  const primary = points.find(p => p.measure === "Category median");
  const { title, description } = getPageSeo(path)!;
  const day = metric.slug.split("-")[0].slice(1);
  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: title,
    description,
    url: `${SITE_URL}${path}`,
    "@id": SITE_URL + path + "#dataset",
    creator: { "@type": "Person", "@id": SITE_URL + "/#person", name: "Yogesh Yadav", url: SITE_URL + "/about-yogesh-yadav" },
    citation: Array.from(new Set(points.map((p) => p.source.url))),
  };

  return (
    <div className="min-h-screen font-sans text-foreground bg-background flex flex-col">
      <Seo
        title={title}
        description={description!}
        path={path}
        modifiedAt={getModifiedDate(path)}
        schema={[
          dataset,
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Benchmarks", path: "/benchmarks" },
            { name: title, path },
          ]),
        ]}
      />
      <Navbar />
      <main id="main-content" className="flex-grow pt-28 pb-24">
        <div className="container px-4 mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { name: "Benchmarks", href: "/benchmarks" },
              { name: title, href: path },
            ]}
          />

          <h1 className="text-4xl md:text-5xl font-serif font-bold mt-6 mb-6">
            {title}
          </h1>

          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-8 mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
              {primary ? "UXCam category median" : "Published reference"}
            </p>
            {points.map(p=><p key={p.measure} className="text-lg font-medium my-3">
              <strong className="text-3xl font-serif mr-3">{fmt(p)}</strong>
              {primary ? industry.name : p.measure}
            </p>)}
            <p className="text-muted-foreground">
              {disputed ? "Each observation has its own population or measurement. Compare only rows that match your definition." : points[0].qualifier}
            </p>
          </div>
          {metric.slug.endsWith("-retention") && (
            <section className="mb-10">
              <h2 className="text-2xl font-serif font-bold mb-3">How to calculate Day {day} retention</h2>
              <p>Divide unique users returning on calendar day {day} by the original install cohort. Keep the install day as day zero and wait for a full observation window.</p>
              <div className="flex gap-4 flex-wrap mt-5 text-primary underline">
                <Link href="/tools/retention-rate-calculator">Calculate app retention</Link>
                {["1","7","30"].filter(d => d !== day && DATA[`d${d}-retention/${industry.slug}`]).map(d =>
                  <Link key={d} href={`/benchmarks/d${d}-retention/${industry.slug}`}>Day {d} benchmark</Link>)}
                {industry.slug === "fintech" && <Link href="/consulting/fintech-product-consultant">Review a banking onboarding funnel</Link>}
              </div>
            </section>
          )}

          {industry.slug === "fintech" && metric.slug.endsWith("-retention") &&
            <section className="mb-10" data-retention-comparison="">
              <h2 className="text-2xl font-serif font-bold mb-3">How do fintech app returns compare on days 1, 7 and 30?</h2>
              <p>Read each day as a share of the original install cohort. These category medians come from a published compilation. Its table does not give an India-only sample or identify a single cohort followed for all three dates.</p>
              <dl className="grid sm:grid-cols-3 gap-3 my-5">
                {[1,7,30].map(n=>{
                  const route = "d"+n+"-retention/fintech";
                  const row = DATA[route]?.find(r=>r.measure==="Category median");
                  if (!row) return null;
                  return <div key={n} className="p-4 border rounded-xl">
                    <dt>{String(n) === day ? "Day "+n : <Link className="underline text-primary" href={"/benchmarks/"+route}>Day {n}</Link>}</dt>
                    <dd className="text-2xl font-bold">{fmt(row)}</dd>
                    <dd><a className="text-sm underline text-primary" href={row.source.url}>{row.source.publisher} · {row.source.asOf}</a></dd>
                  </div>;
                })}
              </dl>
              {day === "1" && (
                <div className="mb-4">
                  <h3 className="font-bold mb-1">Why a bank app can beat Day 1 and trail Day 30</h3>
                  <p>For an illustrative cohort of 10,000 installs, 3,100 users returning on Day 1 gives 31%. If 550 return on Day 30, retention is 5.5%. Against the figures above, the gaps are +3 and −1.5 percentage points. Split early returns into verification retries and completed tasks. A retry can increase opens while the customer is still blocked.</p>
                </div>
              )}
              <p>A weekly return can include any day in that week. Exact-day retention counts only the specified day. For a lending product, measure repayment when due separately from opening the app.</p>
            </section>}
          <ReadingNote note={notes[path]} />
          <section aria-labelledby="figures-heading" className="mb-12">
            <h2 id="figures-heading" className="text-2xl font-serif font-bold mb-6">
              Source and measurement notes
            </h2>
            <ul className="space-y-6">
              {points.map((p, i) => (
                <li key={i} className="border-l-2 border-border pl-5">
                  <p className="text-2xl font-serif font-bold text-primary mb-1">
                    {fmt(p)} <span className="text-base font-medium">{p.measure}</span>
                  </p>
                  {p.qualifier && (
                    <p className="text-muted-foreground mb-2">{p.qualifier}</p>
                  )}
                  <p className="text-sm text-muted-foreground">
                    <a
                      href={p.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary underline underline-offset-2"
                    >
                      {p.source.publisher}
                    </a>
                    , {p.source.asOf}

                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="measure-heading" className="mb-12 pt-10 border-t border-border">
            <h2 id="measure-heading" className="text-2xl font-serif font-bold mb-4">
              What {metric.name.toLowerCase()} actually measures
            </h2>
            <p className="text-muted-foreground mb-4">{metric.definition}</p>
            <h3 className="font-bold mb-2">Where the measurement goes wrong</h3>
            <p className="text-muted-foreground">{metric.measurementTrap}</p>
          </section>

          <div className="text-sm text-muted-foreground">
            <p>Checked against the linked publication in December 2026. The worked calculation is illustrative. For a local target, compare your own traffic mix and the same observation window.</p>
            <div className="flex flex-wrap mt-3 gap-4 text-primary underline">
              <Link href="/benchmarks">All app benchmarks</Link>
              <Link href="/product-growth-score">Review your product metrics</Link>
            </div>
          </div>
          <nav aria-label="Related benchmarks" className="mt-12 pt-8 border-t border-border">
            <h2 className="text-xl font-serif font-bold mb-4">Related benchmarks</h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {METRICS.filter((m) => m.slug !== metric.slug)
                .filter((m) => DATA[`${m.slug}/${industry.slug}`]?.length)
                .map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={`/benchmarks/${m.slug}/${industry.slug}`}
                      className="text-primary font-medium hover:underline"
                    >
                      {m.name}, {industry.name}
                    </Link>
                  </li>
                ))}
              {INDUSTRIES.filter((i) => i.slug !== industry.slug)
                .filter((i) => DATA[`${metric.slug}/${i.slug}`]?.length)
                .map((i) => (
                  <li key={i.slug}>
                    <Link
                      href={`/benchmarks/${metric.slug}/${i.slug}`}
                      className="text-primary font-medium hover:underline"
                    >
                      {metric.name}, {i.name}
                    </Link>
                  </li>
                ))}
              <li>
                <Link href="/benchmarks" className="text-primary font-medium hover:underline">
                  All benchmarks
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </div>
  );
}
