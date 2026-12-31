import { useState } from "react";
import { calculatedOnce } from "@/lib/measurement";

function LifeCycle() {
  return <figure className="mt-5">
    <svg viewBox="0 0 480 204" className="w-full" role="img" aria-label="Illustrative sales curve showing introduction, growth, maturity and decline over time">
      <path d="M24 10V163H462" stroke="currentColor" opacity=".5" fill="none"/>
      <path d="M130 8V163M240 8V163M350 8V163" stroke="currentColor" opacity=".35" strokeDasharray="4 5"/>
      <path d="M25 156C90 154 112 141 130 129S190 44 240 32S331 24 350 33S408 85 460 108" fill="none" stroke="currentColor" strokeWidth="5" className="text-primary"/>
      <g fontSize="14" fill="currentColor"><text x="33" y="25">Sales</text>
        {["Introduction","Growth","Maturity","Decline"].map((x,i)=><text key={x} x={77+i*110} y="185" textAnchor="middle">{x}</text>)}
      </g>
    </svg>
    <figcaption className="text-xs text-muted-foreground">Illustrative sales over time. Stages can vary in length and products can recover.</figcaption>
  </figure>;
}
function Pricing() {
  const [count,set]=useState(1000);
  const rupee=(x:number)=>"₹"+x.toLocaleString("en-IN");
  const plans:[string,number][]=[["Flat",5000],["Usage",count*4],["Hybrid",2000+3*count]];
  return <div className="mt-6">
    <label className="font-semibold">Monthly actions · {count.toLocaleString("en-IN")}
      <input type="range" min={100} max={4000} step={50} value={count} onChange={e=>set(+e.target.value)} onBlur={()=>{if(count!==1000) calculatedOnce()}} className="w-full mt-3 accent-primary"/>
    </label>
    <p className="text-sm mb-3">₹2 cost per action. Compare a flat ₹5,000 with ₹4 per action or a ₹2,000 base plus ₹3 per action.</p>
    <table className="text-sm w-full text-right tabular-nums"><thead><tr><th className="text-left">Plan</th><th>Customer bill</th><th>Gross profit</th></tr></thead>
    <tbody>{plans.map(([k,v])=><tr className="border-t" key={k}><th className="text-left py-2" scope="row">{k}</th><td>{rupee(v)}</td><td>{rupee(v-count*2)}</td></tr>)}</tbody></table>
    <p className="mt-2" aria-live="polite">{count===1000?"The flat and hybrid bills are equal.": "The hybrid bill is "+rupee(Math.abs(3*count-3000))+(count>1000?" higher":" lower")+" than the flat fee."} Check renewals after a price change.</p>
  </div>;
}
function Sample() {
  const [a,setA]=useState("10"),[b,setB]=useState("11");
  const p=Number(a)/100,q=Number(b)/100,m=(p+q)/2;
  const valid=p>=0.0001 && p<=0.9999 && q>=0.0001 && q<=0.9999 && Math.abs(q-p)+Number.EPSILON>=0.0001;
  const n=Math.ceil(((1.959964*Math.sqrt(2*m*(1-m))+0.841621*Math.sqrt(p*(1-p)+q*(1-q)))/(q-p))**2);
  return <div className="mt-5 rounded-xl p-4 bg-muted/40">
    <h3 className="text-lg font-semibold">A/B testing sample size calculator</h3>
    <p className="text-sm mt-2">Two independent groups of equal size, two-sided 5% significance and 80% power. This normal approximation needs enough successes and failures per group.</p>
    <div className="grid gap-3 sm:grid-cols-2 my-3">{[a,b].map((v,i)=><label className="text-sm font-medium" key={i}>{i?"Target conversion (%)":"Baseline conversion (%)"}
      <input type="number" min="0.01" max="99.99" step="0.01" value={v} className="w-full bg-background p-2 border rounded block" onChange={e=>(i?setB:setA)(e.target.value)} onBlur={()=>{if(valid&&n*Math.min(p,q,1-p,1-q)>=10&&(a!=="10"||b!=="11")) calculatedOnce()}}/>
    </label>)}</div>
    <p aria-live="polite" className="font-semibold">{!valid?"Choose two rates between 0 and 100, at least 0.01 percentage points apart.":n*Math.min(p,q,1-p,1-q)<10?"Too few expected outcomes for this approximation. Use an exact calculation.":n.toLocaleString("en-IN")+" shoppers per group · "+(2*n).toLocaleString("en-IN")+" in total"}</p>
    <p className="mt-2 text-sm">Plan the sample before starting. Allow the full outcome window for the last shopper and analyse once at the agreed endpoint.</p>
  </div>;
}
function Matrix(){
  const [impact,set]=useState(2);
  const retry=5*impact+2,copy=3*impact+5;
  return <div className="mt-4"><label>Impact weight · {impact}× &nbsp; / &nbsp; Ease · 1×
    <input className="block w-full accent-primary mt-2" type="range" min={0.5} max={4} step={0.5} value={impact} onChange={e=>set(+e.target.value)}/></label>
    <p aria-live="polite">Retry service {retry} · Clearer copy {copy} · {retry===copy?"Equal priority":retry>copy?"Prioritise the service":"Prioritise clearer copy"}</p></div>;
}
export default function GuideTools({slug}:{slug:string}){
  switch(slug){
    case "product-lifecycle-explained":return <LifeCycle/>;
    case "pricing-strategy-framework":return <Pricing/>;
    case "ab-testing-product-decisions":return <Sample/>;
    case "decision-making-frameworks-product-leaders":return <Matrix/>;
    case "north-star-metrics-how-to":return <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4 text-sm">
      {["1,000 eligible","500 quotes · 50%","200 paid · 40%","180 insured · 90%"].map(x=><li className="rounded-lg bg-muted p-3 font-semibold" key={x}>{x}</li>)}
    </ol>;
    case "agile-vs-scrum-vs-kanban":return <div className="mt-5 overflow-auto"><table className="text-sm text-left w-full">
      <thead><tr><th>Decision</th><th>Scrum</th><th>Kanban</th></tr></thead><tbody>{[
        ["When to plan","Agree a Sprint Goal during planning","Replenish work as capacity opens"],
        ["How much to start","Forecast against available capacity","Limit work in progress by stage"],
        ["An urgent incident","Revisit scope with the Product Owner and protect the goal","Use an explicit expedite policy and identify what pauses"]
      ].map(([a,b,c])=><tr className="border-t align-top" key={a}><th className="p-2" scope="row">{a}</th><td className="p-2">{b}</td><td className="p-2">{c}</td></tr>)}</tbody>
    </table></div>;
    default:return null;
  }
}
