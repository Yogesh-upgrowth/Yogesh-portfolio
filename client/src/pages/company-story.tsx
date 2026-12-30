import { ReadingNote } from "./ReadingNote";
import { notes } from "./StudyNotes";
import { useEffect, useState, lazy, Suspense } from "react";
import { Link, useParams } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { caseStudies } from "@/data/caseStudies";
import { ArrowLeft, Clock, User } from "lucide-react";
import NotFound from "@/pages/not-found";
import { Seo, articleSchema, breadcrumbSchema, getModifiedDate } from "@/lib/seo";
import { getPageSeo } from "@shared/seo-meta";
import Breadcrumbs from "@/components/layout/Breadcrumbs";

const LoanwiserStory  = lazy(() => import("@/pages/story-loanwiser"));
const CarInfoStory    = lazy(() => import("@/pages/story-carinfo"));
const KnipexStory     = lazy(() => import("@/pages/story-knipex"));
const UpGrowthStory   = lazy(() => import("@/pages/story-upgrowth"));

const stories: Record<string, {
  title: string; company: string; role: string; category: string;
  metric: string; metricLabel: string; readTime: string;
  image: string; tagline: string;
  component: React.LazyExoticComponent<React.ComponentType<any>>;
  toc: { id: string; label: string }[];
}> = {
  loanwiser: {
    title: "How We Made Banks Stop Drowning in Bad Leads — and Start Making Better Decisions",
    company: "Loanwiser",
    role: "Associate Product Manager",
    category: "Fintech · Credit Intelligence",
    metric: "+90%",
    metricLabel: "Disbursement Rate",
    readTime: "40 min read",
    image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1200&q=80&auto=format",
    tagline: "A story about India's lending crisis, bad data, and the credit intelligence layer that changed everything.",
    component: LoanwiserStory,
    toc: [
      { id: "hook",          label: "The Opening Number" },
      { id: "context",       label: "India's Lending Desert" },
      { id: "origin",        label: "How Loanwiser Was Born" },
      { id: "brief",         label: "What I Was Hired To Do" },
      { id: "week-one",      label: "Week One: The Audit" },
      { id: "85-problem",    label: "The 85% Problem" },
      { id: "why-banks",     label: "Why Banks Said No" },
      { id: "insight",       label: "The Insight That Changed It" },
      { id: "credit-layer",  label: "Building Credit Intelligence" },
      { id: "bank-statements", label: "Bank Statement Science" },
      { id: "behavioral",    label: "The Behavioral Signal Model" },
      { id: "routing",       label: "The Routing Algorithm" },
      { id: "product",       label: "Product Integration" },
      { id: "ux",            label: "The Borrower Experience" },
      { id: "execution",     label: "What We Built" },
      { id: "failures",      label: "What Broke First" },
      { id: "results",       label: "Results: The Full Picture" },
      { id: "human",         label: "What +90% Means in People" },
      { id: "ripple",        label: "The Ripple Effects" },
      { id: "learnings",     label: "What Loanwiser Taught Me" },
    ],
  },
  carinfo: {
    title: "CarInfo growth from 350K to 1.2M+ daily users and from 3.8M to 45M+ monthly users",
    company: "CarInfo / AppFlix",
    role: "Senior Product Manager",
    category: "Consumer · Mobility · Fintech",
    metric: "45M+",
    metricLabel: "Monthly Active Users",
    readTime: "45 min read",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80&auto=format",
    tagline: "How a utility app became a growth machine — and what the data said before anyone was ready to listen.",
    component: CarInfoStory,
    toc: [
      { id: "hook",          label: "The Number That Started It" },
      { id: "context",       label: "India's Vehicle Info Desert" },
      { id: "origin",        label: "What I Inherited" },
      { id: "audit",         label: "The Funnel Audit" },
      { id: "conversion",    label: "The 0.007% Revelation" },
      { id: "leaks",         label: "Mapping the Seven Leaks" },
      { id: "insurance",     label: "The Insurance Opportunity" },
      { id: "seo",           label: "The SEO Architecture" },
      { id: "trust",         label: "The Trust Problem" },
      { id: "funnel-rebuild",label: "Rebuilding the Funnel" },
      { id: "cac",           label: "CAC: The Attribution Discovery" },
      { id: "channel",       label: "Channel Economics" },
      { id: "loops",         label: "Engineering Growth Loops" },
      { id: "execution",     label: "18 Months of Building" },
      { id: "failures",      label: "The Mistakes That Hurt" },
      { id: "results",       label: "Results: The Full Picture" },
      { id: "meaning",       label: "What 45M MAU Means" },
      { id: "learnings",     label: "What CarInfo Taught Me" },
    ],
  },
  knipex: {
    title: "What Selling German Pliers in India Taught Me About Building Software Products",
    company: "KNIPEX Tools",
    role: "Product Marketing",
    category: "B2B · Physical Products · Operations",
    metric: "0",
    metricLabel: "Margin for Error",
    readTime: "35 min read",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80&auto=format",
    tagline: "Physical systems don't iterate. 6-month lead times. Real costs for wrong decisions. Here's what that discipline builds.",
    component: KnipexStory,
    toc: [
      { id: "hook",          label: "The Shipment That Was Late" },
      { id: "context",       label: "Germany Meets India" },
      { id: "knipex",        label: "KNIPEX's India Story" },
      { id: "reality",       label: "The Physical PM's Reality" },
      { id: "inventory",     label: "Inventory as Product Decisions" },
      { id: "lead-times",    label: "What 6-Month Leads Teach You" },
      { id: "distribution",  label: "The Distribution Problem" },
      { id: "demand",        label: "Building Demand Intelligence" },
      { id: "category",      label: "Creating vs Entering a Category" },
      { id: "b2b",           label: "B2B Relationship Architecture" },
      { id: "failures",      label: "What Physical Products Break" },
      { id: "framework",     label: "The Constraint-First Framework" },
      { id: "results",       label: "Results" },
      { id: "transfer",      label: "How This Made Me Better" },
      { id: "learnings",     label: "The Mental Models That Stuck" },
    ],
  },
  upgrowth: {
    title: "Running 50 People Across 4 Products: What Decision Coherence at Scale Actually Looks Like",
    company: "UpGrowth",
    role: "Product Head",
    category: "Leadership · Multi-Product · Scale",
    metric: "50+",
    metricLabel: "Team Members Led",
    readTime: "42 min read",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80&auto=format",
    tagline: "The hardest part of leading a 50-person product organization isn't the decisions you make. It's the ones you stop the team from making.",
    component: UpGrowthStory,
    toc: [
      { id: "hook",          label: "The Week Everything Launched" },
      { id: "context",       label: "Scale is Not Just Numbers" },
      { id: "inherited",     label: "What I Inherited" },
      { id: "coherence",     label: "The Coherence Problem" },
      { id: "priority",      label: "When Everything is P1" },
      { id: "operating",     label: "Building the PM OS" },
      { id: "structure",     label: "How I Structured the Team" },
      { id: "okr",           label: "The OKR Failure and Recovery" },
      { id: "growth",        label: "Growth Platform Architecture" },
      { id: "monetisation",  label: "Monetisation at Scale" },
      { id: "engineering",   label: "The Engineering Relationship" },
      { id: "leadership",    label: "Leadership in Ambiguity" },
      { id: "team",          label: "The Team That Grew Me" },
      { id: "results",       label: "Results: 12 Months of Clarity" },
      { id: "learnings",     label: "What Scale Taught Me" },
    ],
  },
};

function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const pct = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
      setProgress(Math.min(100, pct));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 h-1 bg-border z-[60]">
      <div className="h-full bg-primary transition-none" style={{ width: `${progress}%` }} />
    </div>
  );
}

function TableOfContents({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: "-20% 0px -70% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach(o => o.disconnect());
  }, []);

  return (
    <nav className="hidden xl:block sticky top-28 self-start w-52 shrink-0">
      <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase mb-4">On this page</p>
      <ul className="space-y-0.5 max-h-[70vh] overflow-y-auto pr-2">
        {items.map(({ id, label }) => (
          <li key={id}>
            <button
              onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })}
              className={`text-left w-full text-xs py-1.5 px-3 rounded-lg transition-all ${
                active === id
                  ? "bg-primary/10 text-primary font-semibold border-l-2 border-primary pl-2"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
              }`}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function CompanyStoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const story = stories[slug ?? ""];
  if (!story) return <NotFound />;

  const { component: StoryContent, toc } = story;
  const meta = getPageSeo(`/work/${slug}`);
  const modifiedAt = getModifiedDate(`/work/${slug}`);

  return (
    <>
      <Seo
        title={meta?.title ?? `${story.title} | ${story.company} | Yogesh Yadav`}
        description={meta?.description ?? story.tagline}
        path={`/work/${slug}`}
        type="article"
        publishedAt="2025-01-01"
        modifiedAt={modifiedAt}
        schema={[
          articleSchema({
            title: story.title,
            description: story.tagline,
            path: `/work/${slug}`,
            publishedAt: "2025-01-01",
            modifiedAt,
            author: "Yogesh Yadav",
            section: story.category,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Work With Me", path: "/work" },
            { name: story.company, path: `/work/${slug}` },
          ]),
        ]}
      />
      <ReadingProgress />
      <div className="min-h-screen bg-background font-sans text-foreground">
        <Navbar />

        {/* Hero */}
        <div className="relative w-full h-72 md:h-[460px] overflow-hidden mt-16 bg-foreground">
          <img
            src={story.image}
            alt={`${story.company} — ${story.title}`}
            width={1600}
            height={500}
            className="w-full h-full object-cover opacity-30"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/95 via-foreground/60 to-foreground/20" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-14">
            <div className="container mx-auto max-w-5xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-primary/40 bg-primary/15 text-primary">
                  {story.category}
                </span>
                <span className="text-white/60 text-xs flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" /> {story.readTime}
                </span>
                <span className="text-white/60 text-xs flex items-center gap-1.5">
                  <User className="h-3.5 w-3.5" /> Yogesh Yadav
                </span>
              </div>
              <h1 className="text-2xl md:text-[2.4rem] font-serif font-bold text-white leading-tight max-w-3xl mb-3">
                {story.title}
              </h1>
              <p className="text-white/50 text-sm md:text-base max-w-2xl leading-relaxed italic">
                {story.tagline}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="container px-4 md:px-6 mx-auto max-w-5xl py-12">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Work With Me", href: "/work" },
              { name: story.company, href: `/work/${slug}` },
            ]}
          />

          <Link href="/work">
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-10 group">
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              Back to Work With Me
            </button>
          </Link>

          <div className="flex gap-12 items-start">
            <TableOfContents items={toc} />
            <main id="main-content" className="flex-1 min-w-0" style={{ fontSize: "17px", lineHeight: "1.9" }}>
              {slug === "carinfo" && (
                <section className="mb-8 p-5 border border-border rounded-2xl" aria-labelledby="active-window">
                  <h2 id="active-window" className="font-serif text-2xl font-bold mb-3">How many daily and monthly users did CarInfo reach?</h2>
                  <p>As Senior Product Manager at CarInfo, I worked on how drivers found the app, completed their first vehicle check and returned. These are the team results I report for that work.</p>
                  <table className="w-full text-left text-sm sm:text-base my-5">
                    <caption className="sr-only">CarInfo user counts by measurement window</caption>
                    <thead><tr><th scope="col">Active users</th><th scope="col">Start</th><th scope="col">End</th></tr></thead>
                    <tbody>
                      <tr className="border-t"><th scope="row" className="py-3">Daily (DAU)</th><td>~350K</td><td>1.2M+</td></tr>
                      <tr className="border-t"><th scope="row" className="py-3">Monthly (MAU)</th><td>3.8M</td><td>45M+</td></tr>
                    </tbody>
                  </table>
                  <h3 className="text-lg font-bold mb-2">Which figures can a reader verify?</h3>
                  <p className="mb-3">
                    <a className="text-primary underline" href="https://www.carinfo.app/insurance/">CarInfo’s insurance page</a>{" "}
                    reports 10 lakh or more daily active users. In his{" "}
                    <a className="text-primary underline" href="https://sahilkapoor.com/carinfo/">account of building CarInfo</a>,
                    co-founder Sahil Kapoor describes one million daily users and around ten million monthly users.
                    Those accounts support the million-daily-user milestone. Neither gives matching dates for the figures in my table or attributes growth to me personally.
                  </p>
                  <p className="text-sm text-muted-foreground">I report the daily figure on <a href="https://topmate.io/pmyogesh" rel="me" className="underline">Topmate</a>. The <Link href="/case-study/carinfo-45m-mau" className="underline">monthly case study</Link> covers a separate measure. I have not published matched dates or underlying logs. These self-reported totals cannot establish a daily-to-monthly ratio or isolate the effect of a single release.</p>
                </section>
              )}
              <Suspense fallback={
                <div className="animate-pulse space-y-4">
                  {[...Array(10)].map((_, i) => (
                    <div key={i} className="h-5 bg-muted rounded" style={{ width: `${70 + (i % 4) * 8}%` }} />
                  ))}
                </div>
              }>
                <StoryContent />
              </Suspense>

              <ReadingNote note={notes["/work/"+slug]} />
          {/* Bottom CTA */}
              <div className="mt-20 pt-10 border-t border-border">
                <div className="rounded-3xl bg-foreground p-8 md:p-12 text-center relative overflow-hidden">
                  <div className="absolute inset-0 pointer-events-none"
                    style={{ background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(37,99,235,0.12) 0%, transparent 65%)" }} />
                  <p className="relative text-xs font-bold tracking-widest uppercase text-primary mb-4">Ready to Talk?</p>
                  <h2 className="relative text-2xl md:text-3xl font-serif font-bold text-white mb-4 leading-tight">
                    Your product has a version of this story too.<br /> Let's find and fix it together.
                  </h2>
                  <p className="relative text-white/60 text-sm mb-8 max-w-md mx-auto">Every company I've worked with had the same thing: a gap between what the data showed and what the team believed. Let's close that gap.</p>
                  <Button size="lg" className="rounded-full px-10" asChild>
                    <Link href="/contact">Start a Conversation →</Link>
                  </Button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mt-6">
                  <Link href="/work">
                    <div className="p-5 rounded-xl border border-border hover:border-primary/30 cursor-pointer group transition-all text-center">
                      <p className="font-bold text-sm text-foreground group-hover:text-primary transition-colors">All Company Stories</p>
                      <p className="text-xs text-muted-foreground mt-1">Read the full work history</p>
                    </div>
                  </Link>
                  <Link href="/case-studies">
                    <div className="p-5 rounded-xl border border-primary/20 bg-primary/5 cursor-pointer text-center">
                      <p className="font-bold text-sm text-primary">{caseStudies.length} Case Studies</p>
                      <p className="text-xs text-muted-foreground mt-1">Deep technical breakdowns</p>
                    </div>
                  </Link>
                </div>
              </div>
            </main>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}
