import { useState } from "react";
import { Link } from "wouter";
import { OFFERS } from "@shared/services";

type Guide = {
  summary: string;
  questions: [string, string][];
  proof: [string, string];
};

const [diagnostic, , , , fractional] = OFFERS;

const offers: Record<string, Guide> = {
  "fractional-product-manager": {
    summary: "I’m Yogesh Yadav. I work as a fractional product manager for founders who have engineers and users but no senior product hire. I take over the roadmap, the priorities and the product requirements, and report to you on one agreed metric.",
    questions: [
      ["How much does a fractional product manager cost?", `My ongoing work is ${fractional.price}. If you are not sure you need the role, start with the ${diagnostic.name}. It costs ${diagnostic.price}, takes ${diagnostic.timeframe} and shows whether product ownership is the gap.`],
      ["Should we hire a fractional or a full-time product manager?", "Hire full time when product decisions fill every week and you can wait for the right person. Choose fractional when decisions are already waiting but would not fill a week, or when you need someone to hold the role while you recruit."],
      ["What is the difference between a fractional CPO and a fractional product manager?", "The titles overlap. A fractional CPO usually sets strategy and leads other product managers. A fractional product manager also writes the requirements and works with engineers every week. If you have no product team yet, you need the second."],
    ],
    proof: ["/work/upgrowth", "How I ran four products with a team of 50+"],
  },
  "fintech-product-consultant": {
    summary: "I’m Yogesh Yadav. I audit KYC drop-off and payment conversion for Indian lending and insurance apps. At Loanwiser, I worked on routing applications to lenders. I trace a lost application from consent through verification and approval to first payment, then identify the team responsible and the first test to run.",
    questions: [
      ["How can I tell whether KYC abandonment is recoverable?", "Group unique applicants by the last verification outcome. Separate document errors and provider timeouts from pending manual reviews and eligibility decisions. Inspect the recovery rate among timed-out applicants before redesigning the entire form."],
      ["What should we check when payment success falls?", "Reconcile one order across payment attempts, provider callbacks and the final order state. If the provider reports success but the app shows pending, check reconciliation before changing the pay button. A security, statutory or compliance audit requires a qualified specialist."],
      ["How would we test a retry?", "Offer a retry to a random subset of eligible applicants with technical failures. Compare verified applicants and first payments per eligible person after seven days. Stop if duplicate charges or erroneous submissions appear. Keep approval policy unchanged."],
    ],
    proof: ["/work/loanwiser", "How Loanwiser routed applications to lenders"],
  },
  "consumer-app-growth-consultant": {
    summary: "I’m Yogesh Yadav. I work with consumer apps in India on retention, activation and insurance cross-sell. I identify the first completed task that predicts repeat use and design an experiment around it. At CarInfo, our team grew daily active users from about 350K to 1.2M+. We separately recorded monthly growth from 3.8M to 45M+. These are self-reported team outcomes.",
    questions: [
      ["Should we hire a retention consultant or a full-time growth lead?", "Choose a diagnostic when your team can ship changes but disagrees on the cause of churn. Hire an owner when the missing work is ongoing experiment delivery, release planning and coordination across teams."],
      ["What makes a return visit valuable?", "Select a completed task, such as retrieving a saved vehicle or renewing a policy. Compare repeat completion by signup week and acquisition source. Exclude repeated opens caused by a failed transaction."],
      ["Can we test insurance cross-sell without sacrificing repeat use?", "Show the offer after the driver finishes the original task. Keep a comparable holdout without the offer. Evaluate issued policies per eligible user alongside return visits, opt-outs and core task completion. Agree on a maximum acceptable loss before launch."],
    ],
    proof: ["/work/carinfo", "CarInfo daily and monthly activity, with measurement notes"],
  },
  "product-monetisation-consultant": {
    summary: "I’m Yogesh Yadav. I help high-traffic free apps in India compare advertising, subscriptions and partner offers using contribution per active user after refunds and lost renewals.",
    questions: [
      ["How should a free app choose a revenue model?", "Ad inventory needs frequent sessions. Subscriptions need repeated value that users can recognise in advance. A partner offer suits an occasional task with clear purchase intent. Test the least disruptive option first."],
      ["When should we stop a paywall experiment?", "Follow the same eligible cohorts through renewal. Count reversals, support costs and retained customers as well as first purchases. Stop if incremental contribution turns negative or an agreed retention floor is breached."],
      ["How do we judge an insurance offer?", "Count policies issued and still active after the cancellation window per eligible driver. Compare contribution with the same traffic without the offer. Track whether more drivers abandon the original task."],
    ],
    proof: ["/case-study/insurance-funnel-1200-growth", "How the insurance checkout changed"],
  },
  "marketplace-product-consultant": {
    summary: "I’m Yogesh Yadav. As an e-commerce growth consultant, I review product discovery, cart abandonment and checkout conversion. For marketplaces, I also check local supply, successful matches and contribution after incentives. The review identifies the market segment where the next experiment should run.",
    questions: [
      ["Why can sales grow while marketplace liquidity falls?", "Look at the same category, location and time window. A few large orders can lift sales while more buyers find no viable option. Compare the share of searches with an available match and the time to fulfilment."],
      ["Which side of the marketplace needs investment?", "If many searches return nothing, test supply in the weakest segment. If buyers see several viable offers but leave before checkout, compare total price, availability and trust signals."],
      ["How do we test a change in fees?", "Compare matched markets on completed orders, repeat sellers and net contribution. Include discounts and cancellations. Inspect displaced orders in neighbouring markets before expanding."],
    ],
    proof: ["/case-study/comparison-platform-india", "How a comparison platform matched buyer intent"],
  },
  "saas-product-consultant": {
    summary: "I’m Yogesh Yadav. As a SaaS product consultant, I help B2B teams connect trial activation to paid conversion and renewal. The review starts with a workspace that completes a customer task and follows it through billing.",
    questions: [
      ["What is an activated workspace?", "Define a shared result, such as a teammate acting on a report created by another user. Count each workspace once. Check whether the result predicts continued use after the trial."],
      ["Why did trial conversion improve while revenue fell?", "Split by plan and company size. More self-serve customers on the smallest plan can raise the paid share while larger contracts disappear. Compare net revenue per eligible workspace over the same window."],
      ["What would a founder receive?", "An activation definition, a cohort breakdown and one onboarding experiment with an owner, a review date and a guardrail for support load or early cancellation."],
    ],
    proof: ["/work/upgrowth", "How I compared activation across a product portfolio"],
  },
};

const steps = ["Consent", "KYC started", "Verified", "Approved", "First payment"];
const initial = ["1000", "800", "600", "480", "240"];
const inspect = [
  "Compare starts by device and consent screen. Check whether users know which documents are required.",
  "Split technical timeouts, document corrections, unresolved reviews and final declines before offering retries.",
  "Separate eligibility decisions from pending lender responses. Keep the lender’s approval rules fixed.",
  "Check the payment window and reconcile successful provider events against the order state. Separate pending payments from abandoned ones.",
];

// Export only locally validated aggregate counts and fixed labels.
function auditCsv(values: number[]) {
  const rows = [["From", "To", "Started", "Reached", "Lost", "Step conversion (%)", "First check"]];
  for (let i = 1; i < steps.length; i++) {
    const from = values[i - 1], to = values[i];
    rows.push([steps[i - 1], steps[i], String(from), String(to), String(from - to),
      from ? (100 * to / from).toFixed(2) : "", inspect[i - 1]]);
  }
  const text = rows.map(row => row.map(cell => '"' + cell.replace(/"/g, '""') + '"').join(",")).join("\r\n");
  return "data:text/csv;charset=utf-8," + encodeURIComponent("\uFEFF" + text);
}

export function LendingFunnel() {
  const [counts, setCounts] = useState(initial);
  const values = counts.map(Number);
  const valid = values[0] > 0 && values.every((v, i) =>
    /^\d+$/.test(counts[i]) && Number.isSafeInteger(v) && (!i || v <= values[i - 1]));
  const losses = values.slice(1).map((v, i) => values[i] - v);
  const max = Math.max(...losses);
  return <section className="my-8 rounded-2xl border border-border bg-muted/30 p-5 sm:p-7" data-funnel="">
    <h2 className="font-serif font-bold text-2xl mb-3">Indian fintech funnel audit example</h2>
    <p id="funnel-help">Where do lending applicants drop out? Replace the example with counts of unique applicants from one week. Use the same seven-day follow-up window for everyone. Each step must be a subset of the previous step. The calculation runs in your browser.</p>
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3 my-5">
      {steps.map((s, i) => <label key={s} className="flex flex-col justify-end gap-2 text-sm font-semibold">
        {s}
        <input className="rounded-lg bg-background w-full border border-input p-3 tabular-nums text-base" inputMode="numeric"
          aria-describedby="funnel-help" value={counts[i]} onChange={e => {
            const next = counts.slice();
            next[i] = e.currentTarget.value;
            setCounts(next);
          }} />
      </label>)}
    </div>
    <div role="status" aria-live="polite">
      {!valid ? <p>Enter whole counts starting above zero. Each later count must be between zero and the previous count.</p> : <>
        <p className="font-bold">First payment rate · {(100 * values[4] / values[0]).toFixed(1)}%</p>
        {max === 0 ? <p>Everyone in this cohort reached first payment.</p> : losses.map((loss, i) => loss === max &&
          <div className="mt-3" key={steps[i]}><p className="font-semibold">Largest drop by count · {steps[i]} → {steps[i+1]}</p>
            <p>{loss.toLocaleString("en-IN")} people did not reach the next step ({(100 * loss / values[i]).toFixed(1)}% of {steps[i].toLowerCase()}). {inspect[i]}</p>
          </div>)}
      </>}
    </div>
    <div className="mt-4 flex flex-wrap gap-4 items-center">
      <button type="button" className="text-primary underline" onClick={()=>setCounts(initial)}>Reset example</button>
      {valid && <a href={auditCsv(values)} download="lending-funnel-audit.csv" className="text-primary underline font-semibold">
        Download the four checks and counts (CSV)
      </a>}
    </div>
  </section>;
}

function ReviewExample({ slug }: { slug: string }) {
  if (slug === "fintech-product-consultant") return (
    <section className="mt-7" data-audit-example="">
      <h2 className="font-serif text-2xl font-bold mb-3">How many failed payments actually cost an order?</h2>
      <p>Consider an illustrative insurance checkout with 100 orders. Each has one initial payment attempt. Eighty succeed immediately and 20 fail. Of those 20, twelve customers try once more and ten succeed.</p>
      <dl className="grid gap-3 sm:grid-cols-3 my-4">
        <div className="rounded-xl border p-4"><dt>Failed attempts</dt><dd className="text-xl font-bold">22 of 112</dd><dd>20 initial + 2 retries</dd></div>
        <div className="rounded-xl border p-4"><dt>Paid orders</dt><dd className="text-xl font-bold">90 of 100</dd><dd>80 initial + 10 recovered</dd></div>
        <div className="rounded-xl border p-4"><dt>Unpaid orders</dt><dd className="text-xl font-bold">10 of 100</dd><dd>8 left + 2 failed twice</dd></div>
      </dl>
      <p>First reconcile the order ID, every payment attempt and the policy record. Ask operations to investigate a captured payment without an issued policy. Count each recovered order once. A payment conversion review covers this customer journey. A formal compliance or security opinion requires a qualified auditor.</p>
      <p className="mt-3 text-sm"><a className="underline text-primary" href="https://razorpay.com/docs/webhooks/payments">Razorpay’s payment event definitions</a>{" · "}
        <Link className="underline text-primary" href="/case-study/insurance-funnel-1200-growth">Insurance checkout case study</Link></p>
    </section>
  );
  if (slug === "consumer-app-growth-consultant") return (
    <section className="mt-7" data-audit-example="">
      <h2 className="font-serif text-2xl font-bold mb-3">Would you keep an insurance offer if fewer drivers returned?</h2>
      <p>Imagine two randomly assigned groups of 1,000 drivers who completed a vehicle check. With the current offer, 20 bought a policy and 300 completed another vehicle task within 30 days. With a more prominent offer, 30 bought and 270 returned.</p>
      <p className="mt-3">That’s 10 extra policies alongside 30 fewer returning drivers. If the team agreed to tolerate at most a one percentage point drop in repeat use, the observed three-point decline warrants a pause. Check uncertainty, cancellations and opt-outs before expanding. This example illustrates the decision rule. The <Link href="/case-study/insurance-cta-2x-growth" className="text-primary underline">CarInfo button test</Link> measured clicks and cannot establish a retention effect.</p>
    </section>
  );
  if (slug === "product-monetisation-consultant") return (
    <section className="mt-7" data-audit-example="">
      <h2 className="font-serif text-2xl font-bold mb-3">Should a free app add more ads or sell a subscription?</h2>
      <p>Suppose 100,000 monthly users see one million paid ad impressions at ₹60 net per thousand. The ads contribute ₹60,000 a month. A subscription contributing ₹100 per paying user after fees and refunds needs 600 paying users, or 0.6% of the audience, to match that amount if it replaces all ads.</p>
      <p className="mt-3">For an optional ad-free tier, subtract only the ads those subscribers would have seen. Compare contribution per eligible user over the same 30 days and check renewal and repeat use before rollout. These are illustrative costs and rates.</p>
    </section>
  );
  return null;
}

/** The questions shown on a consulting page, for its FAQ schema. */
export function consultingQuestions(slug: string) {
  return offers[slug].questions.map(([question, answer]) => ({ question, answer }));
}

export function ConsultingReview({slug}: {slug:string}) {
  const item = offers[slug];
  if (!item) return null;
  return <section data-consulting-review="" className="mb-9">
    <p className="text-lg leading-relaxed mb-4">{item.summary}</p>
    <Link href={item.proof[0]} className="underline text-primary">{item.proof[1]}</Link>
    <div className="mt-5 divide-y border-y border-border">{item.questions.map(([q,a]) =>
      <details key={q} className="py-4">
        <summary className="cursor-pointer font-semibold">{q}</summary>
        <p className="mt-3 leading-relaxed">{a}</p>
      </details>)}</div>
    <ReviewExample slug={slug} />
  </section>;
}
