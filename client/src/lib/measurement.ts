import { SITE_URL, getAllRoutePaths } from "@shared/seo-data";
import { OFFERS } from "@shared/services";

const id = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;
export const preference = "pmyogesh.analytics";
const routes = new Set(getAllRoutePaths());
const sectors = new Map([
  ["/consulting/saas-product-consultant", "saas"],
  ["/work/carinfo", "automotive"],
  ["/case-study/insurance-funnel-1200-growth", "insurtech"],
  ["/consulting/consumer-app-growth-consultant", "consumer"],
  ["/consulting/marketplace-product-consultant", "ecommerce"],
  ["/consulting/fintech-product-consultant", "fintech"],
  ["/consulting/fractional-product-manager", "fractional"],
]);
let active = false;
let current = "";
let calculated = false;

type TaggedWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function available() {
  return typeof window !== "undefined" && location.origin === SITE_URL && /^G-[A-Z0-9]+$/.test(id ?? "");
}

export function startMeasurement() {
  if (!available() || active) return;
  active = true;
  const w = window as TaggedWindow;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function() { w.dataLayer!.push(arguments); };
  const script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.appendChild(script);
  w.gtag("js", new Date());
  w.gtag("config", id, { send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false });
  document.addEventListener("click", e => {
    const link = e.target instanceof Element ? e.target.closest("a") : null;
    if (!link || link.origin !== SITE_URL) return;
    if (sectors.has(link.pathname) && link.pathname !== location.pathname) {
      event("sector_visit_click", {resource:link.pathname});
    }
    if (link.closest("[data-reading-note]") && routes.has(link.pathname)) {
      event("related_page_click", {resource:link.pathname});
    }
    if (link.pathname.startsWith("/downloads/")) event("template_download", { resource:link.pathname });
    if (link.pathname === "/contact") {
      const key = new URL(link.href).searchParams.get("offer");
      const offer = key && /^\d+$/.test(key) ? OFFERS[Number(key)] : null;
      event("contact_click", { offer:offer?.name ?? "general" });
    }
  }, { capture: true });
}

type Action = "sector_visit_click" | "related_page_click" | "page_view" | "template_download" | "calculator_complete" | "contact_click" | "diagnostic_start" | "diagnostic_complete" | "email_draft_request";
export function event(name: Action, detail: { offer?:string; resource?:string } = {}) {
  if (!active || !routes.has(location.pathname)) return;
  const path = location.pathname;
  const group = /^\/blog\/(become-product|product-manager-interview|building-pm-portfolio|pm-career|pm-skills-gap)/.test(path) ?
    "careers" : path.split("/")[1] || "home";
  (window as TaggedWindow).gtag?.("event", name, {
    page_location: SITE_URL + path, content_group:group,
    sector:sectors.get(detail.resource ?? "") ?? sectors.get(path) ?? "general",
    ...detail,
  });
}

export function measurePage(path:string) {
  if (!active || current === path) return;
  current = path;
  calculated = false;
  event("page_view");
}

export function calculatedOnce() {
  if (active && !calculated) {
    calculated = true;
    event("calculator_complete");
  }
}
