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
          <h2 className="text-3xl font-serif font-bold mb-6">Where is growth slowing down?</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ["Fintech onboarding","Payment completion rose from 39% to 71% in the insurance funnel.","fintech-product-consultant"],
              ["Consumer app growth","At CarInfo our team grew daily active users from about 350K to 1.2M+. Monthly active users grew separately from 3.8M to 45M+.","consumer-app-growth-consultant"],
              ["Product monetisation","Blended acquisition cost fell from ₹340 to ₹238 in the CAC case.","product-monetisation-consultant"],
            ].map(([name,proof,slug])=><div key={slug} className="border-t py-4">
              <Link className="text-lg text-primary font-semibold hover:underline" href={"/consulting/"+slug}>{name} →</Link>
              <p className="text-muted-foreground mt-2">{proof}</p></div>)}
          </div>
          <Link className="text-primary underline" href="/work">Compare consulting packages and fees</Link>
          <p className="mt-4 text-sm text-muted-foreground">These are self-reported team outcomes. Read the{" "}
            <Link className="text-primary underline" href="/work/carinfo">CarInfo growth story</Link> or{" "}
            <Link className="text-primary underline" href="/about-yogesh-yadav">check my role and measurement notes</Link>.
          </p>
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
