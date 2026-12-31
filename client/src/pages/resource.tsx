import { ReadingNote } from "./ReadingNote";
import { notes } from "./CoreNotes";
import { Link } from "wouter";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@shared/seo-data";
import type { Resource } from "@shared/resources";
import { Seo, breadcrumbSchema, getModifiedDate } from "@/lib/seo";
import { Economics, Retention, Rice } from "@/components/Worksheets";

const content: Record<Resource["id"], { intro: string; heading: string; paragraphs: string[]; links: [string,string][]; files?: [string,string][] }> = {
  ltv: {
    intro: "How much can you afford to spend to acquire one customer? Compare two channels using the gross profit you expect to earn before acquisition costs.",
    heading: "What changes when a cheaper customer orders less often?",
    paragraphs: [
      "Revenue LTV equals average order value × orders per year × years retained. Multiply by gross margin to estimate lifetime gross profit. Divide that profit by acquisition cost for the LTV to CAC ratio.",
      "At ₹800 per order, four orders a year for two years produce ₹6,400 in revenue. A 40% margin leaves ₹2,560 before acquisition. After paying ₹600 to acquire the customer, channel A contributes ₹1,960. Channel B costs ₹200 less to acquire but brings only two orders a year. That leaves ₹880.",
      "The estimate assumes constant frequency, stable margin and evenly spaced profit. It ignores discounting. If most revenue comes at renewal, check payback against the actual cash dates. For a new channel, lower the lifetime assumption and see whether the ranking holds.",
    ],
    links: [["Calculate acquisition cost","/tools/customer-acquisition-cost-calculator"],["See the CAC case study","/case-study/user-acquisition-cac-30"],["Review monetisation and pricing","/consulting/product-monetisation-consultant"]],
  },
  cac: {
    intro: "A low install cost can hide an expensive paying customer. Compare two app channels over the same acquisition window, after both have had time to convert.",
    heading: "How to calculate customer acquisition cost",
    paragraphs: [
      "Add channel spend, sales costs and a share of common acquisition costs. Divide by first-time paying customers attributed to the channel. Allocate each cost once. For example, split a shared ₹10,000 campaign equally only if both channels used half the resources.",
      "Channel A buys 8,000 installs at ₹7.50 each. With sales and shared costs included, 200 new payers cost ₹400 each. Channel B pays ₹15.67 per install but spends just ₹200 per paying customer. At ₹200 of monthly gross profit, B recovers CAC in one month and A in two.",
      "Blended CAC is ₹1,40,000 divided by 500 new customers, or ₹280. Averaging the two channel CACs would incorrectly give both channels equal weight. Check repeat use and refunds before reallocating spend.",
    ],
    links: [["Estimate lifetime value","/tools/customer-lifetime-value-calculator"],["See the segmentation case","/case-study/ml-reduce-cac-segmentation"],["Explore a funnel audit","/consulting/consumer-app-growth-consultant"]],
  },
  retention: {
    intro: "The customer retention rate formula is (end customers − new customers still active at the end) ÷ starting customers × 100. Exclude reactivated accounts outside the original group. Use Customers for active accounts at the end of a period. Choose App cohort when you know how many original installers came back on one particular day.",
    heading: "Why 82% customer retention and 7% Day 30 retention can coexist",
    paragraphs: [
      "Customer retention rate = (customers at end − new customers still active) ÷ customers at start × 100. With 1,000 original customers, 940 at the end and 120 new ones, 820 original customers remain. Churn is 18% under this definition.",
      "Exact-day retention = unique installers returning on day N ÷ original installers eligible to reach day N × 100. If 70 of 1,000 installers open the app on Day 30, retention is 7%. A paying subscriber who opened on Day 29 only still has an account.",
      "Use a single timezone and wait until the last user has had a full return day. Exclude recent installs whose observation window is incomplete. Compare channels using the same event, return window and cohort age.",
    ],
    links: [["Build a cohort matrix","/templates/cohort-analysis"],["Compare Day 30 fintech retention","/benchmarks/d30-retention/fintech"],["Review activation and retention","/consulting/consumer-app-growth-consultant"]],
  },
  rice: {
    intro: "The RICE framework ranks ideas by reach × impact × confidence ÷ effort. Enter three competing product ideas for the same quarter. The ranked list updates as you change the assumptions.",
    heading: "How much confidence would change your priority?",
    paragraphs: [
      "RICE score = reach × impact × confidence as a fraction ÷ effort. Count unique people reached per quarter. Use a consistent impact scale, for example 0.25 for minimal, 0.5 for low, 1 for medium, 2 for high and 3 for massive. Include engineering, design and QA in effort.",
      "Save progress reaches 800 people. With impact 2, confidence 75% and four person-months of work, it scores 300. Explain retry scores 225. Cut confidence in Save progress to 50% and its score drops to 200, moving the cheaper change ahead.",
      "The break-even confidence is 56.25%. If your estimate straddles that threshold, sample failed sessions first. Resolve mandatory requirements and dependencies before scoring the discretionary work.",
    ],
    links: [["Compare RICE and MoSCoW","/blog/prioritization-frameworks-every-pm"],["Write a PRD","/templates/prd"],["Build a roadmap","/templates/product-roadmap"]],
  },
  prd: {
    intro: "Start with a blank product requirements document or adapt the filled example below. It follows one mobile onboarding decision from a failed verification request to a release review.",
    heading: "How to use a PRD template in a product review",
    paragraphs: [
      "Ask design to walk through the timeout state, engineering to simulate two taps and analytics to reconstruct the denominator. A requirement is ready when all three can describe what happens on the second attempt.",
      "The example uses illustrative targets. Replace them with your baseline, sample plan and agreed risk limits. Keep a visible record of the release decision so the next reviewer can see which assumptions held.",
    ],
    files: [["Editable Word template and example","prd.docx"],["Print the PDF","prd.pdf"]],
    links: [["How to write a PRD","/blog/writing-effective-prds-guide"],["Plan the release","/templates/product-roadmap"],["See an insurance funnel case","/case-study/insurance-funnel-1200-growth"]],
  },
  cohort: {
    intro: "Cohort analysis compares groups that started at different times at the same point in their journey. Open the workbook in Excel or import it into Google Sheets. Each row follows an install week. Each column measures the proportion of that same cohort active at a given age.",
    heading: "How a change in channel mix disguises a decline",
    paragraphs: [
      "Enter the Monday of each install week and the number of first-time installers. Count unique users who opened during each subsequent calendar week. Enter zero for an observed week with no returns. Leave missing data blank. The matrix hides weeks that have yet to finish.",
      "In the Mix sheet, organic retention falls from 40% to 38% and paid retention falls from 10% to 8%. Organic share rises from 20% to 80%, so pooled retention jumps from 16% to 32%. With the original mix held constant, the second cohort would have retained just 14%.",
      "That difference changes the decision. Check both channel experiences before crediting a new onboarding flow. To compare Week 3 across cohorts, sum returns for mature cohorts and divide by their combined installs.",
    ],
    files: [["Download the formula workbook","cohort-analysis.xlsx"]],
    links: [["Calculate exact-day retention","/tools/retention-rate-calculator"],["Read the retention walkthrough","/blog/product-analytics-improve-retention"],["Compare D30","/benchmarks/d30-retention/fintech"]],
  },
  roadmap: {
    intro: "Use the slide to agree on direction and the spreadsheet to assign owners. Both versions include a filled example and a blank Now, Next, Later roadmap.",
    heading: "When should an item move to Now?",
    paragraphs: [
      "Write one change in customer behaviour for each horizon. Give the owner a specific decision to make and the evidence needed to make it. A feature name alone leaves the review open to interpretation.",
      "Here the team starts with retry safety. Resume prompts move forward only if people can return safely and still abandon the flow. If the largest loss has shifted to first payment, change the next experiment.",
      "Review the evidence weekly. Add dates to committed dependencies separately. Keeping Later conditional lets a team drop an idea without breaking a delivery promise.",
    ],
    files: [["Download Excel roadmap","roadmap.xlsx"],["Download PowerPoint slides","roadmap.pptx"]],
    links: [["See the onboarding PRD","/templates/prd"],["Read the planning guide","/blog/roadmap-planning-practical-guide"],["Prioritise the backlog","/tools/rice-score-calculator"]],
  },
};

const prd = [
  ["Decision and owner","What needs a decision? Who owns it?","The onboarding PM will decide whether to expand a retry flow for timed-out verification requests."],
  ["User and problem","Who is blocked, and where?","Applicants lose progress after a timeout. In a sample week, 90 of 300 affected applicants complete verification within 24 hours."],
  ["Outcome","Which event, cohort and target?","Raise 24-hour completion from 30% to 40% among unique applicants with a first timeout. Compare against a concurrent control."],
  ["Scope","Which paths are excluded?","Resume an existing pending application after identity confirmation. Keep approved, declined and expired applications out of the retry path."],
  ["Acceptance test","Given which state, when does what happen?","Given a pending request, when the applicant taps twice, show one status screen and create no duplicate application."],
  ["Failure states","How does recovery work?","On a second timeout show the pending state and a support route. If approval arrived in the meantime, show the approval and suppress retry."],
  ["Measurement","How will the team verify it?","Count verification_timeout, resume_opened and verification_complete once per eligible applicant at each step. Check duplicate applications daily."],
  ["Release","When will you stop or expand?","Stop on any duplicate. Expand only after the planned sample matures, completion reaches 40%, the lift over control is credible and no duplicates occur. Otherwise investigate."],
];
const roadmap = [
  ["Now","Onboarding PM","Recover timed-out users","24-hour completion","Verify zero duplicate applications before expansion."],
  ["Next","Design lead","Make pending status clear","Return within one day","Test reminders only if users still abandon a safe retry."],
  ["Later","Payments PM","Complete the first payment","First payment in seven days","Start when payment becomes the largest remaining loss."],
];

export default function ResourcePage({ resource: r }: { resource: Resource }) {
  const data = content[r.id];
  const template = Boolean(data.files);
  return <div className="min-h-screen bg-background text-foreground">
    <Seo title={r.title} description={r.description} path={r.path} image={DEFAULT_OG_IMAGE} modifiedAt={getModifiedDate(r.path)}
      schema={[{ "@context":"https://schema.org", "@type": template ? "WebPage" : "WebApplication",
        name:r.title, description:r.description, url:SITE_URL+r.path, creator:{"@id":SITE_URL+"/#person"},
        ...(template ? {} : { applicationCategory:"BusinessApplication", operatingSystem:"Any", offers:{"@type":"Offer", price:0, priceCurrency:"INR"} }) },
        breadcrumbSchema([{name:"Home",path:"/"},{name:"Blog",path:"/blog"},{name:r.keyword,path:r.path}])]} />
    <Navbar />
    <main id="main-content" className="container px-5 mx-auto max-w-3xl pt-28 pb-24">
      <Breadcrumbs items={[{name:"Blog",href:"/blog"},{name:r.keyword,href:r.path}]} />
      <h1 className="font-serif font-bold text-4xl md:text-5xl mt-7 mb-5">{r.title.split(" | ")[0]}</h1>
      <p className="text-lg text-muted-foreground mb-6">{data.intro}</p>
      {data.files && <div className="flex flex-wrap gap-3 my-6">{data.files.map(([label,file]) =>
        <a key={file} download className="rounded-lg px-4 py-3 bg-primary text-white font-semibold" href={"/downloads/"+file}>{label} ↓</a>)}</div>}
      {r.id==="ltv" || r.id==="cac" ? <Economics key={r.id} ltv={r.id==="ltv"}/> : r.id==="rice" ? <Rice/> : r.id==="retention" ? <Retention/> : null}
      {r.id==="prd" && <section><details className="mb-5 border rounded-xl p-4">
        <summary className="cursor-pointer font-semibold">Copy a blank PRD outline</summary>
        <textarea aria-label="Blank product requirements document" className="w-full mt-3 text-sm border p-3 rounded" rows={10} readOnly onFocus={e=>e.target.select()} value={prd.map(([name,question])=>name+"\n"+question+"\n").join("\n")} />
      </details><h2 className="font-serif text-2xl font-bold">Blank PRD and worked example</h2>
        {prd.map(([name,question,answer])=><div className="py-4 border-b" key={name}>
          <h3 className="font-semibold">{name}</h3><p className="text-sm text-muted-foreground mb-2">{question}</p><p>{answer}</p>
        </div>)}</section>}
      {r.id==="roadmap" && roadmap.map(([when,owner,outcome,metric,gate])=><section className="py-4 border-b" key={when}>
        <p className="text-sm text-primary font-semibold">{when} · {owner}</p>
        <h2 className="font-serif text-xl font-bold my-1">{outcome}</h2><p>{metric} — {gate}</p></section>)}
      {r.id==="cohort" && <div className="overflow-auto"><table className="w-full tabular-nums text-sm text-left">
        <caption className="text-left font-semibold mb-4">Illustrative weekly app retention through 29 March 2026</caption>
        <thead><tr>{["Installs","Users","W1","W2","W3"].map(x=><th scope="col" className="py-3" key={x}>{x}</th>)}</tr></thead>
        <tbody>{[["2 Mar",1000,"16%","12%","9%"],["9 Mar",1000,"32%","20%","—"],["16 Mar",800,"25%","—","—"]].map(row=>
          <tr key={row[0]} className="border-t">{row.map((s,i)=><td className="py-2" key={i}>{s}</td>)}</tr>)}</tbody>
      </table><p className="text-sm text-muted-foreground mt-2">A dash means the week is incomplete.</p></div>}
      <h2 className="font-serif font-bold text-2xl mt-10 mb-4">{data.heading}</h2>
      {data.paragraphs.map(s=><p className="leading-7 mb-4" key={s}>{s}</p>)}
      <ReadingNote note={notes[r.path]} />
          <nav className="border-t mt-8 pt-6 grid gap-3" aria-label="Related resources">
        {data.links.map(([name,href])=><Link key={href} href={href} className="text-primary font-semibold hover:underline">{name} →</Link>)}
      </nav>
    </main>
    <Footer/>
  </div>;
}
