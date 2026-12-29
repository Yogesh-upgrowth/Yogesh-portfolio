import { calculatedOnce } from "@/lib/measurement";
import { useState } from "react";

const button = "rounded-lg border border-primary/40 px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10 aria-pressed:bg-primary aria-pressed:text-white";
const panel = "my-6 rounded-2xl border border-border p-4 sm:p-6 bg-muted/30";
const number = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 2 });
const pct = (a: number, b: number) => number(100 * a / b) + "%";

function Choices({ options, value, change }: { options: string[]; value: string; change: (x: string) => void }) {
  return <div className="flex flex-wrap gap-2 mb-5">
    {options.map(x => <button type="button" key={x} aria-pressed={x === value} className={button} onClick={() => change(x)}>{x}</button>)}
  </div>;
}

function finish(e: React.FocusEvent<HTMLInputElement>) {
  const container = e.currentTarget.closest("[data-calculator]");
  if (container?.querySelector("dl") && !container.querySelector('[role="status"]') &&
      e.currentTarget.value !== e.currentTarget.dataset.initialValue) calculatedOnce();
}

function Fields({ names, values, update, whole = [], percents = [] }: {
  names: string[]; values: string[]; update: (next: string[]) => void; whole?: number[]; percents?: number[];
}) {
  return <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
    {names.map((name, i) => <label className="flex flex-col justify-between text-sm gap-1.5 font-medium min-w-0" key={name}>
      {name}
      <input type="number" inputMode={whole.includes(i) ? "numeric" : "decimal"}
        onFocus={e=>{ e.currentTarget.dataset.initialValue = e.currentTarget.value; }} onBlur={finish}
        required min={0} step={whole.includes(i) ? 1 : "any"} max={percents.includes(i) ? 100 : 1e12}
        value={values[i]} onChange={e => update(values.map((x,j) => i === j ? e.target.value : x))}
        className="rounded-lg border border-input px-3 py-2 w-full text-base bg-background tabular-nums" />
    </label>)}
  </div>;
}

function valid(values: string[], whole: number[] = [], percents: number[] = []) {
  return values.every((v,i) => v.trim() !== "" && +v >= 0 && +v <= 1e12
    && (!whole.includes(i) || Number.isInteger(+v)) && (!percents.includes(i) || +v <= 100));
}

function Results({ rows }: { rows: [string,string][] }) {
  return <dl aria-live="polite" className="mt-4 border-t border-primary/25 divide-y divide-border">
    {rows.map(([label,value]) => <div key={label} className="flex flex-wrap items-baseline justify-between gap-2 pt-3 pb-2">
      <dt className="text-sm">{label}</dt><dd className="font-semibold tabular-nums text-primary break-all">{value}</dd>
    </div>)}
  </dl>;
}

function Warning({ children }: { children: string }) {
  return <p role="status" className="font-medium mt-3">{children}</p>;
}

export function Retention() {
  const [mode, setMode] = useState("Customers");
  const [customers, setCustomers] = useState(["1000","940","120"]);
  const [apps, setApps] = useState(["1000","70","30"]);
  const customer = mode === "Customers";
  const values = customer ? customers : apps;
  const [base,end,added] = values.map(Number);
  const retained = customer ? end - added : end;
  return <section data-calculator className={panel}>
    <Choices options={["Customers","App cohort"]} value={mode} change={setMode} />
    <Fields names={customer ? ["Customers at start","Customers at end","New still active at end"] : ["Original installs","Returned on that day","Day after install"]}
      values={values} update={customer ? setCustomers : setApps} whole={[0,1,2]} />
    {(!valid(values,[0,1,2]) || !base || retained < 0 || retained > base || (!customer && !added))
      ? <Warning>Use whole counts and a positive starting cohort. Retained users must be between zero and the original cohort size. App days start at one.</Warning>
      : <Results rows={customer ? [["Original customers retained",number(retained)],["Customer retention",pct(retained,base)],["Customer churn",pct(base-retained,base)]]
        : [[`Day ${added} retention`,pct(retained,base)],["Returned on that day",number(retained)],["Absent on that day",number(base-retained)]]} />}
    <p className="text-sm mt-3 text-muted-foreground">{customer
      ? "Subtract new customers remaining at the end, then divide by the starting base. Exclude reactivations from older cohorts."
      : "Count each returning user once in the selected day. Changing the day label requires a fresh count of returns for that day."}</p>
  </section>;
}

export function Economics({ ltv }: { ltv: boolean }) {
  const [currency, setCurrency] = useState("INR");
  const [values, set] = useState(ltv ? [["800","4","2","40","600"],["800","2","2","40","400"]]
    : [["60000","15000","5000","8000","200","200"],["47000","8000","5000","3000","300","200"]]);
  const labels = ltv ? ["Order value","Orders per year","Years retained","Gross margin %","Acquisition cost"]
    : ["Channel spend","Sales costs","Shared costs","Installs","New payers","Monthly gross profit per payer"];
  const whole = ltv ? [] : [3,4], percents = ltv ? [3] : [];
  const money = (v: number) => (currency === "INR" ? "₹" : "$") + number(v);
  const rows = values.map((v): [string,string][] | null => {
    const [a,b,c,d,e,f] = v.map(Number);
    if (!valid(v,whole,percents) || (!ltv && (!e || !d || e > d)) || (ltv && (!a || !b || !c))) return null;
    const revenue = a*b*c, profit = revenue*d/100;
    const cac = ltv ? e : (a+b+c)/e;
    const monthly = ltv ? profit/(c*12) : f;
    const payback = !cac ? "Immediate" : !monthly || (ltv && profit < cac) ? "Unrecovered" : number(cac/monthly) + " months";
    return ltv ? [["Revenue LTV",money(revenue)],["Gross profit LTV",money(profit)],["LTV / CAC",cac ? number(profit/cac)+"×" : "Undefined"],["After CAC",money(profit-cac)],["Payback",payback]]
      : [["Channel cost per install",money(a/d)],["Total acquisition costs",money(a+b+c)],["CAC",money(cac)],["Payback",payback]];
  });
  function download() {
    const csv = [ [currency,"Channel A","Channel B"], ...labels.map((s,i) => [s, ...values.map(v=>String(Number(v[i])))]),
      ...(rows[0] ?? []).map(([s],i)=>[s,...rows.map(r => r![i][1].replaceAll(",","").replace(/[₹$×]/g,""))]) ];
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv.map(row=>row.join(",")).join("\r\n")], { type:"text/csv" }));
    a.download = (ltv ? "ltv" : "cac") + "-comparison.csv";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  return <section data-calculator className="my-6">
    <Choices options={["INR","USD"]} value={currency} change={setCurrency} />
    <p className="text-sm text-muted-foreground">All amounts use the same currency. Switching the label keeps your inputs unchanged.</p>
    {values.map((v,i) => <fieldset className={panel} key={i}>
      <legend className="font-bold px-1">Channel {i ? "B" : "A"}</legend>
      <Fields names={labels} values={v} whole={whole} percents={percents} update={next => set(values.map((x,j)=>i===j?next:x))} />
      {rows[i] ? <Results rows={rows[i]} /> : <Warning>{ltv
        ? "Enter a positive order value, frequency and lifetime. Use a margin from 0 to 100 and a nonnegative CAC."
        : "Use nonnegative amounts and positive whole counts. Payers cannot exceed installs in this cohort."}</Warning>}
    </fieldset>)}
    <button type="button" className={button+" disabled:opacity-50"} disabled={!rows.every(Boolean)} onClick={download}>Export comparison as CSV</button>
  </section>;
}

export function Rice() {
  const [ideas,set] = useState([["Save progress","800","2","75","4"],["Explain retry","500","1","90","2"],["Show status","600","1","60","3"]]);
  const ranked = ideas.map(([name,...v],i) => ({ name, i, score: +v[0]*+v[1]*+v[2]/100/+v[3] })).sort((a,b)=>b.score-a.score);
  return <section data-calculator>
    {ideas.map(([name,...v], i) => {
      const update = (next: string[]) => set(ideas.map((original,j)=>i===j?next:original));
      return <fieldset className={panel} key={i}>
        <legend className="font-semibold px-1">Idea {i+1}</legend>
        <input aria-label={`Idea ${i+1} name`} value={name} onChange={e=>update([e.target.value,...v])}
          className="bg-background rounded-lg p-2 w-full border mb-3 font-semibold" maxLength={60} />
        <Fields names={["Reach per quarter","Impact (0–3)","Confidence %","Person-months"]} values={v} whole={[0]} percents={[2]} update={next=>update([name,...next])} />
      </fieldset>;
    })}
    {ideas.every(([name,...v])=>name.trim() && valid(v,[0],[2]) && +v[3]>0 && +v[1]<=3 && isFinite(+v[0]*+v[1]*+v[2]/100/+v[3]))
      ? <Results rows={ranked.map(({ name,score },i)=>[`${i+1}. ${name}`,number(score)])}/>
      : <Warning>Give each idea a name, whole reach, an impact between 0 and 3, confidence from 0 to 100 and positive effort.</Warning>}
  </section>;
}

export function Funnel() {
  const labels = ["Visits","Quote starts","Quotes","Approvals","Payment attempts","Purchases"];
  const [v,set] = useState(["10000","6000","4500","3600","1800","1350"]);
  const n = v.map(Number);
  const loss = n.slice(1).map((x,i)=>n[i]-x);
  const worst = loss.indexOf(Math.max(...loss));
  const gain = n[worst+1] ? Math.min(n[worst]*0.01,loss[worst])*n[5]/n[worst+1] : null;
  return <div data-calculator className="mt-5">
    <Fields names={labels} values={v} update={set} whole={[0,1,2,3,4,5]}/>
    {valid(v,[0,1,2,3,4,5]) && n[0] && loss.every(x=>x>=0) ? <>
      <Results rows={[["Overall conversion",pct(n[5],n[0])], ...loss.map((x,i): [string,string] => [labels[i]+" → "+labels[i+1], n[i] ? pct(n[i+1],n[i])+" · "+number(x)+" lost" : "No entrants"])]}/>
      <p className="mt-3">{!loss[worst] ? "Everyone converted." : `Largest loss by count occurs before ${labels[worst+1].toLowerCase()}. ${gain===null ? "No observed later rate to project from." : "Adding up to one percentage point here projects "+number(gain)+" extra purchases if later rates hold."}`}</p>
    </> : <Warning>Enter a positive visit count. Use whole counts from one cohort, decreasing or equal at each step.</Warning>}
  </div>;
}
