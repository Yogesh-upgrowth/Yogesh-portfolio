/**
 * Canonical proof database — one source of truth for every headline number the
 * site claims about Yogesh's work.
 *
 * Why this exists: the site had independently drifting copies of the same
 * claims. The homepage said "250+ Team Size Led" while /work said "50+ Team
 * Members Led"; two pages said "26 Case Studies" while the registry held 30; a
 * case study was titled "Reduce CAC by 38%" when its own metrics recorded -31%.
 * A founder doing diligence finds these, and each one costs more trust than the
 * number was ever worth.
 *
 * Every headline stat rendered anywhere must come from here, and every entry
 * must declare where the number comes from. script/check-proof.ts enforces it
 * at build time: two claims that mean the same thing may not disagree, and a
 * claim sourced to a case study must match that case study's own metrics.
 */

export type ProofSource =
  /** Verifiable against CASE_STUDY_METRICS for this slug. */
  | { kind: "case-study"; slug: string }
  /** Stated in the narrative of a work story; quote the line. */
  | { kind: "work-story"; slug: string; quote: string }
  /** Biographical facts that need no engagement evidence (years, industries). */
  | { kind: "biographical" }
  /** No evidence on the site. Surfaced by the checker until sourced or removed. */
  | { kind: "unsourced"; reason: string };

export interface ProofClaim {
  id: string;
  value: string;
  label: string;
  source: ProofSource;
  /**
   * A caveat that must travel with the number wherever it is shown. Visitors
   * read it on the About page, so write it for them: what the number covers and
   * what it does not.
   *
   * Anything meant for whoever edits this file belongs in a code comment. A
   * separate field would not hide it, because this module ships in the site's
   * public JavaScript. script/check-proof.ts fails the build on the kind of
   * wording that has leaked before.
   */
  note?: string;
}

export const PROOF: ProofClaim[] = [
  {
    // Confirmed by Yogesh Yadav in December 2026.
    id: "years-experience",
    value: "10+",
    label: "Years Experience",
    source: { kind: "biographical" },
    note: "Total professional experience.",
  },
  {
    id: "industries",
    value: "6",
    label: "Product areas",
    source: { kind: "biographical" },
    note: "SaaS, automotive and mobility, insurtech, consumer apps, e-commerce and marketplaces, fintech.",
  },
  {
    // Do not relabel this as overall growth. The CarInfo story says explicitly
    // that it is one revenue line.
    id: "insurance-growth",
    value: "680×",
    label: "Growth in one insurance revenue line",
    source: {
      kind: "work-story",
      slug: "carinfo",
      quote:
        "the 680× figure that appears in summary decks refers to a specific insurance revenue line, not the blended total",
    },
    note: "A single insurance revenue line at CarInfo, not blended revenue.",
  },
  {
    // Was unsourced. Yogesh's resume (seo/sources/resume-2026-09-30.txt,
    // Loanwiser, Apr 19 - Jan 21) states: "Achieved 90%+ bank/NBFC approval
    // rates by introducing ML-driven risk-based lead routing". That is the
    // approval rate, not a disbursement rate, so the label is corrected too.
    id: "approval-rate",
    value: "90%+",
    label: "Bank Approval Rate",
    source: {
      kind: "work-story",
      slug: "loanwiser",
      quote:
        "Achieved 90%+ bank/NBFC approval rates by introducing ML-driven risk-based lead routing",
    },
    note: "Lender approval rate on routed applications at Loanwiser, 2019 to 2021. Not a disbursement rate.",
  },
  {
    // Confirmed separately by Yogesh on 30 Dec 2026. The two windows
    // cannot be paired to infer a DAU/MAU ratio.
    id: "dau-scaled",
    value: "1.2M+",
    label: "Daily Active Users",
    source: { kind: "work-story", slug: "carinfo", quote: "At CarInfo, the team grew daily active users from about 350,000 to over 1.2 million." },
    note: "CarInfo grew from about 350,000 daily users. Self-reported team result.",
  },
  {
    id: "mau-scaled",
    value: "45M+",
    label: "Monthly Active Users",
    source: { kind: "case-study", slug: "carinfo-45m-mau" },
    note: "CarInfo grew from 3.8 million monthly users. Self-reported separately from daily usage.",
  },
  {
    id: "monthly-transactions",
    value: "180K+",
    label: "Monthly Transactions",
    source: { kind: "case-study", slug: "crm-180k-transactions" },
  },
  {
    id: "team-led",
    // The homepage claimed 250+ and /work claimed 50+ for the same thing. 50+ is
    // the only figure the site corroborates ("a team of 50+ people" in the
    // UpGrowth story), so it is used everywhere until Yogesh confirms which is
    // right. If 250+ is the correct career total, update this entry and add the
    // engagement it refers to.
    value: "50+",
    label: "Team Members Led",
    source: {
      kind: "work-story",
      slug: "upgrowth",
      quote: "The results at UpGrowth were produced by a team of 50+ people",
    },
  },
];

const BY_ID = new Map(PROOF.map((c) => [c.id, c]));

/** Look up a claim, failing loudly rather than rendering a silent blank. */
export function proof(id: string): ProofClaim {
  const c = BY_ID.get(id);
  if (!c) throw new Error(`[proof] no claim registered with id "${id}"`);
  return c;
}

/** Convenience for stat rows: [{ value, label }] in the given order. */
export function proofStats(ids: string[]): { value: string; label: string }[] {
  return ids.map((id) => {
    const c = proof(id);
    return { value: c.value, label: c.label };
  });
}
