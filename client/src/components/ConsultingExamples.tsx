import { OFFERS } from "@shared/services";
import { Example, type ExampleData } from "./Example";
import { Link } from "wouter";

const cases: Record<string, ExampleData & { offer: number; label?: string }> = {
  "fintech-product-consultant": {
    title:"Digital onboarding in banking · where did applicants stop?",
    rows:[["Event","Unique applicants","From previous step"],["consent_given","1,000","Base"],["kyc_started","800","80%"],["kyc_verified","600","75%"],["approved","480","80%"],["first_payment","240","50%"]],
    note:"Take one week of applicants and allow seven days for payment. Of 200 unresolved verification starts, suppose 120 timed out. If 60 of these retry and 45 verify, the verification rate rises to 80.6%. Test recovery only on technical failures. Track eligibility declines separately and investigate the 240 approved users who never paid.",
    links:[["Insurance funnel case","/case-study/insurance-funnel-1200-growth"],["Day 1 banking benchmarks","/benchmarks/d1-retention/fintech"]], offer:1,
  },
  "consumer-app-growth-consultant":{
    title:"What would a better activation flow change?",
    rows:[["First 24 hours","Baseline","Pilot"],["New accounts","1,000","1,000"],["Completed setup","600","650"],["First successful payment","300","390"]],
    note:"Count the first successful payment once per new account. Activation rose from 30% to 39% in this example. The first audit deliverable is a step-by-step loss report by channel and device. Check payment failures and Day 7 returns before expanding the pilot.",
    links:[["Calculate app retention","/tools/retention-rate-calculator"],["Study repeat use","/case-study/growth-loop-repeat-users"]],offer:1,
  },
  "product-monetisation-consultant":{
    title:"Would a later paywall earn more per visitor?",
    rows:[["1,000 visitors","Early paywall","After first use"],["New payers","40","60"],["Gross profit per payer","₹500","₹400"],["Gross profit","₹20,000","₹24,000"]],
    note:"With ₹18,000 acquisition spend, CAC falls from ₹450 to ₹300. That leaves ₹6,000 after acquisition in the second scenario. Check refunds and renewal behaviour before choosing. The published insurance case shows how changing payment completion affected revenue.",
    links:[["Insurance revenue case","/case-study/insurance-funnel-1200-growth"],["Model margin and CAC","/tools/customer-lifetime-value-calculator"]],offer:2,
  },
  "marketplace-product-consultant":{
    title:"Does your take rate leave both sides active?",
    rows:[["Signal","Example","Meaning"],["Take rate","₹80,000 ÷ ₹10 lakh","8% of completed order value"],["Buyer liquidity","400 matches ÷ 500 requests","80% served"],["Seller liquidity","50 booked ÷ 100 available","50% received a booking"]],
    note:"Match buyers and sellers in the same area and week. If most bookings concentrate on a few suppliers, test fairer distribution and monitor time to match before raising fees.",
    links:[["Compare marketplace offers","/case-study/cab-fare-comparison-engine"],["Explore pricing models","/blog/monetization-models-digital-products"]],offer:0,
  },
  "saas-product-consultant":{
    title:"Which trial accounts reach a paid decision?",
    rows:[["Trial cohort","Teams","Step conversion"],["Start","500","Base"],["Report shared and opened by a colleague","200","40%"],["Paid within 30 days","40","20%"]],
    note:"Define activation as a colleague opening the team’s first shared report within seven days. At ₹2,000 CAC and ₹500 monthly gross profit, payback takes four months. Check early cancellations before increasing trial spend. My published B2B example covers platform operations.",
    links:[["B2B CRM case","/case-study/crm-180k-transactions"],["Estimate payback","/tools/customer-acquisition-cost-calculator"]],offer:0,
  },
  "fractional-product-manager":{
    label:"Illustrative plan",
    title:"What happens in the first month?",
    rows:[["Week","Work","What you have at the end"],["1","Interview the team and check the analytics","A list of decisions nobody owns"],["2","Rank the roadmap against one metric","A shorter roadmap with a reason for each cut"],["3","Write the first requirement and its measure","Work engineers can estimate"],["4","Review what shipped or was learned","A decision to widen, change or stop"]],
    note:"Before week one, agree the metric and which decisions I can make without you. If week two shows that the team already agrees on priorities, you need delivery help rather than a product manager, and I would say so.",
    links:[["How the UpGrowth roadmap meeting worked","/work/upgrowth"],["Plan with the roadmap template","/templates/product-roadmap"]],offer:4,
  },
};

export function ServiceExample({ slug }: { slug: string }) {
  const item = cases[slug];
  if (!item) return null;
  const offer = OFFERS[item.offer];
  return <Example label={item.label ?? "Illustrative audit"} data={item}>
    <p className="mt-4 text-sm font-semibold">{offer.name} · {offer.timeframe} · {offer.price}</p>
    <Link className="block text-primary underline mt-2" href={`/contact?offer=${item.offer}`}>Ask about the {offer.name}</Link>
  </Example>;
}

export function Offers() {
  const needs = ["Find the largest constraint","Recover lost users","Review pricing or paywalls","Ship a set of fixes","Own the product roadmap"];
  return <section className="container mx-auto px-5 py-12 max-w-5xl">
    <h2 className="text-3xl font-serif font-bold mb-3">Choose the work you need</h2>
    <p className="mb-6">Start with an audit for a defined problem. Choose fractional support when the team needs ongoing ownership of priorities and delivery.</p>
    {OFFERS.map((offer,i)=><div key={offer.name} className="border-t py-5 grid gap-3 md:grid-cols-[2fr_3fr]">
      <div><h3 className="font-semibold">{needs[i]}</h3>
      <Link className="text-primary underline" href={`/contact?offer=${i}`}>{offer.name} →</Link>
      <p className="mt-1 text-sm">{offer.timeframe} · {offer.price}</p></div>
      <p className="text-muted-foreground">{offer.outcome}</p>
    </div>)}
  </section>;
}
