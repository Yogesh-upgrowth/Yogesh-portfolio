import { useState } from "react";
import { Link } from "wouter";

type Guide = {
  summary: string;
  questions: [string, string][];
  proof: [string, string];
};

const offers: Record<string, Guide> = {
  "fintech-product-consultant": {
    summary: "I’m Yogesh Yadav. I help Indian lending and insurance teams find where applicants get stuck between consent, verification, approval and first payment. A product review gives you a prioritised drop-off analysis, an event map and a recovery test.",
    questions: [
      ["How can I tell whether KYC abandonment is recoverable?", "Group unique applicants by the last verification outcome. Separate document errors and provider timeouts from pending manual reviews and eligibility decisions. Inspect the recovery rate among timed-out applicants before redesigning the entire form."],
      ["What should we check when payment success falls?", "Reconcile one order across payment attempts, provider callbacks and the final order state. If the provider reports success but the app shows pending, check reconciliation before changing the pay button. A security, statutory or compliance audit requires a qualified specialist."],
      ["How would we test a retry?", "Offer a retry to a random subset of eligible applicants with technical failures. Compare verified applicants and first payments per eligible person after seven days. Stop if duplicate charges or erroneous submissions appear. Keep approval policy unchanged."],
    ],
    proof: ["/work/loanwiser", "How Loanwiser routed applications to lenders"],
  },
  "consumer-app-growth-consultant": {
    summary: "I’m Yogesh Yadav. I help consumer app teams identify the first action that predicts repeat use and design an experiment around it. At CarInfo, our team grew daily active users from about 350K to 1.2M+. We separately recorded monthly growth from 3.8M to 45M+. These are self-reported team outcomes.",
    questions: [
      ["Should we hire a retention consultant or a full-time growth lead?", "Choose a diagnostic when your team can ship changes but disagrees on the cause of churn. Hire an owner when the missing work is ongoing experiment delivery, release planning and coordination across teams."],
      ["What makes a return visit valuable?", "Select a completed task, such as retrieving a saved vehicle or renewing a policy. Compare repeat completion by signup week and acquisition source. Exclude repeated opens caused by a failed transaction."],
      ["Can we test insurance cross-sell without sacrificing repeat use?", "Show the offer after the driver finishes the original task. Keep a comparable holdout without the offer. Evaluate issued policies per eligible user alongside return visits, opt-outs and core task completion. Agree on a maximum acceptable loss before launch."],
    ],
    proof: ["/work/carinfo", "CarInfo daily and monthly activity, with measurement notes"],
  },
  "product-monetisation-consultant": {
    summary: "I’m Yogesh Yadav. I help teams earning too little from a popular app compare advertising, subscriptions and partner offers using contribution per active user after refunds and lost renewals.",
    questions: [
      ["How should a free app choose a revenue model?", "Ad inventory needs frequent sessions. Subscriptions need repeated value that users can recognise in advance. A partner offer suits an occasional task with clear purchase intent. Test the least disruptive option first."],
      ["When should we stop a paywall experiment?", "Follow the same eligible cohorts through renewal. Count reversals, support costs and retained customers as well as first purchases. Stop if incremental contribution turns negative or an agreed retention floor is breached."],
      ["How do we judge an insurance offer?", "Count policies issued and still active after the cancellation window per eligible driver. Compare contribution with the same traffic without the offer. Track whether more drivers abandon the original task."],
    ],
    proof: ["/case-study/insurance-funnel-1200-growth", "How the insurance checkout changed"],
  },
  "marketplace-product-consultant": {
    summary: "I’m Yogesh Yadav. I review marketplace growth by local supply, buyer intent, successful matches and contribution after incentives. The review identifies the market segment where the next experiment should run.",
    questions: [
      ["Why can sales grow while marketplace liquidity falls?", "Look at the same category, location and time window. A few large orders can lift sales while more buyers find no viable option. Compare the share of searches with an available match and the time to fulfilment."],
      ["Which side of the marketplace needs investment?", "If many searches return nothing, test supply in the weakest segment. If buyers see several viable offers but leave before checkout, compare total price, availability and trust signals."],
      ["How do we test a change in fees?", "Compare matched markets on completed orders, repeat sellers and net contribution. Include discounts and cancellations. Inspect displaced orders in neighbouring markets before expanding."],
    ],
    proof: ["/case-study/comparison-platform-india", "How a comparison platform matched buyer intent"],
  },
  "saas-product-consultant": {
    summary: "I’m Yogesh Yadav. I help B2B SaaS teams connect trial activation to paid conversion and renewal. The review starts with a workspace that completes a customer task and follows it through billing.",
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

export function LendingFunnel() {
  const [counts, setCounts] = useState(initial);
  const values = counts.map(Number);
  const valid = values[0] > 0 && values.every((v, i) =>
    /^\d+$/.test(counts[i]) && Number.isSafeInteger(v) && (!i || v <= values[i - 1]));
  const losses = values.slice(1).map((v, i) => values[i] - v);
  const max = Math.max(...losses);
  return <section className="my-8 rounded-2xl border border-border bg-muted/30 p-5 sm:p-7" data-funnel="">
    <h2 className="font-serif font-bold text-2xl mb-3">Where do lending applicants drop out?</h2>
    <p id="funnel-help">Replace the example with counts of unique applicants from one week. Use the same seven-day follow-up window for everyone. Each step must be a subset of the previous step. The calculation runs in your browser.</p>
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
    <button type="button" className="mt-4 text-primary font-medium underline" onClick={()=>setCounts(initial)}>Reset example</button>
  </section>;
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
  </section>;
}
