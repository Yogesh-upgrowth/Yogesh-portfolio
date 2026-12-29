import { useState } from "react";
import { guideExamples } from "@/lib/guide-examples";
import { Example } from "./Example";
import { Funnel } from "./Worksheets";

function Capacity() {
  const [days,set] = useState(15);
  const decisions = [[10,"four requirements"],[15,"both Should items"],[17,"progress bar"],[19,"reminders"]] as const;
  return <div className="mt-5">
    <label className="font-semibold">Available person-days · {days}
      <input className="w-full block my-3 accent-primary" type="range" min="8" max="20" value={days} onChange={e=>set(+e.target.value)}/>
    </label>
    <p aria-live="polite">{days<10 ? "The minimum safe scope needs ten days. Revisit the deadline." : "Fits in priority order — "+decisions.filter(([n])=>n<=days).map(([,x])=>x).join(", ")+". Reserve the balance for testing."}</p>
  </div>;
}

export default function GuideExample({ slug }: {slug: string}) {
  const item = guideExamples[slug];
  if (!item) return null;
  return <Example data={item} label="Practice exercise · illustrative">
    {slug === "funnel-analysis-product-managers" && <Funnel/>}
    {slug === "prioritization-frameworks-every-pm" && <Capacity/>}
  </Example>;
}
