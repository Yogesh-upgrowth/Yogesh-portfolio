import { ReadingNote } from "./ReadingNote";
import { notes } from "./CoreNotes";
import { Link } from "wouter";
import { lazy, Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import { Seo, homeSchema } from "@/lib/seo";
import { getPageSeo } from "@shared/seo-meta";

const meta = getPageSeo("/")!;

// Lazy load below-the-fold sections
const Trust = lazy(() => import("@/components/sections/Trust"));
const TrustStack = lazy(() => import("@/components/sections/TrustStack"));
const Impact = lazy(() => import("@/components/sections/Impact"));
const Clients = lazy(() => import("@/components/sections/Clients"));
const Testimonials = lazy(() => import("@/components/sections/Testimonials"));
const Contact = lazy(() => import("@/components/sections/Contact"));

// Minimal section loading placeholder
function SectionLoader() {
  return <div className="py-16" />;
}

export default function Home() {
  return (
    <div className="min-h-screen font-sans text-foreground bg-background">
      <Seo
        title={meta.title}
        description={meta.description!}
        path="/"
        type="website"
        schema={homeSchema()}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Suspense fallback={<SectionLoader />}>
          <Trust />
        </Suspense>
        <section className="container mx-auto max-w-6xl px-5 py-10">
          <h2 className="text-3xl font-serif font-bold mb-6">What should your product team fix first?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-5" data-sectors="">
            {[
              ["SaaS activation", "See where teams stall between starting a trial, sharing their first result and paying for a workspace.", "/consulting/saas-product-consultant"],
              ["Automotive apps", "At CarInfo our team grew daily users from about 350K to 1.2M+. Monthly users grew separately from 3.8M to 45M+.", "/work/carinfo"],
              ["Insurtech checkout", "Trace a motor insurance quote through payment and policy issuance. Payment completion rose from 39% to 71% in this case.", "/case-study/insurance-funnel-1200-growth"],
              ["Consumer app retention", "Find the first useful task people repeat. Check whether an offer brings them back or gets in the way.", "/consulting/consumer-app-growth-consultant"],
              ["E-commerce and marketplaces", "Compare carts, paid orders and purchases kept after returns. Find out where demand turns into lost margin.", "/consulting/marketplace-product-consultant"],
              ["Fintech onboarding", "Separate KYC retries, lender decisions and first payments with a lending funnel calculator and a downloadable audit.", "/consulting/fintech-product-consultant"],
            ].map(([name,proof,path])=><div key={path} className="border-t py-4">
              <Link className="text-lg text-primary font-semibold hover:underline" href={path}>{name} →</Link>
              <p className="text-muted-foreground mt-2">{proof}</p></div>)}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-primary underline">
            <Link href="/work">Compare consulting packages and fees</Link>
            <Link href="/consulting/product-monetisation-consultant">Review product monetisation</Link>
            <Link href="/consulting/fractional-product-manager">Hire a fractional product manager</Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">These are self-reported team outcomes. Read the{" "}
            <Link className="text-primary underline" href="/work/carinfo">CarInfo growth story</Link> or{" "}
            <Link className="text-primary underline" href="/about-yogesh-yadav">check my role and measurement notes</Link>.
          </p>
          <div className="mt-8 rounded-xl bg-muted/60 p-5 sm:p-6">
            <h3 className="font-serif text-xl font-bold">Bring a product decision to your next review</h3>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              {[
                ["/templates/cohort-analysis", "Compare customer cohorts", "Check whether people return at the same point in their journey."],
                ["/tools/rice-score-calculator", "Rank ideas with RICE", "See which feature moves up when your assumptions change."],
                ["/templates/prd", "Download a PRD template", "Turn the chosen idea into a requirement someone can test."],
              ].map(([url,label,detail]) => <div key={url}>
                <Link href={url} className="font-semibold text-primary underline underline-offset-4">{label}</Link>
                <p className="text-sm text-muted-foreground mt-1">{detail}</p>
              </div>)}
            </div>
          </div>
        </section>
        <Suspense fallback={<SectionLoader />}>
          <TrustStack />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Impact />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Clients />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <Contact />
        </Suspense>
      <div className="container mx-auto max-w-3xl px-5"><ReadingNote note={notes["/"]} /></div>
          </main>
      <Footer />
    </div>
  );
}
