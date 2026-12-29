import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { available, preference, startMeasurement, measurePage } from "@/lib/measurement";

export default function AnalyticsChoice() {
  const [path] = useLocation();
  const [choice,set] = useState<string | null>(null);
  useEffect(()=>{
    if (!available()) return;
    try { set(localStorage.getItem(preference) || "ask"); }
    catch { set("declined"); }
  },[]);
  useEffect(()=>{
    if (choice !== "allowed") return;
    startMeasurement();
    measurePage(path);
  },[choice,path]);
  if (!choice) return null;
  function choose(value:string) {
    try { localStorage.setItem(preference,value); } catch { /* choice is session only */ }
    set(value);
    if (choice === "allowed" && value !== "allowed") window.location.reload();
  }
  return <aside aria-label="Analytics settings" className="text-sm text-center p-3 bg-background">
    {choice==="ask" ? <div className="fixed z-50 bottom-3 inset-x-3 mx-auto max-w-xl bg-background p-4 rounded-xl border shadow-lg">
      <p>Allow Google Analytics cookies to measure page visits, tool use and download clicks? You can change this choice below the footer.</p>
      <div className="flex gap-6 justify-center mt-3 font-semibold text-primary">
        <button onClick={()=>choose("allowed")}>Allow analytics</button>
        <button onClick={()=>choose("declined")}>Decline</button>
      </div>
    </div> : <button className="underline" onClick={()=>choose(choice === "allowed" ? "declined" : "ask")}>
      {choice === "allowed" ? "Turn off analytics" : "Analytics settings"}
    </button>}
  </aside>;
}
