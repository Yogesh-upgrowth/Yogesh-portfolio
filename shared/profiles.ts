/**
 * Off-site profile registry — the site half of the backlink loop.
 *
 * A profile that links here is only worth something once Google has crawled it
 * and tied it to this entity. Linking back, and listing every public profile in
 * the Person node's sameAs, is what closes that loop. This file is the single
 * source for both.
 *
 * Rules enforced by script/check-profiles.ts:
 *  - only `status: "live"` profiles are published; nothing speculative ships
 *  - only `visibility: "public"` profiles enter sameAs, because a private
 *    lead-gen profile is not a citation
 *  - every entry needs a real URL on the platform's own domain
 *
 * Nothing here is filled in from assumption. A platform appears only once its
 * profile actually exists and the URL has been checked.
 */

export type ProfileStatus = "todo" | "submitted" | "kyc" | "approved" | "live" | "rejected";
export type ProfileVisibility = "public" | "private";

export interface OffsiteProfile {
  platform: string;
  /** The live profile URL. Required before status can be "live". */
  url?: string;
  status: ProfileStatus;
  /** public = indexable profile page; private = leads only, never in sameAs. */
  visibility: ProfileVisibility;
  /** Category from the brief: MKT, VET, CON, EXP, 1:1, DIR, JOB, ENT. */
  category: string;
  tier: 1 | 2 | 3;
  /** Which deep link this profile's second slot points at, where allowed. */
  deepLink?: string;
  /**
   * Written by tools/verify.py (and W3, which shares its logic). A row only
   * reaches sameAs once a real fetch observed the page — `reported` policy
   * research is never enough on its own.
   */
  linkVerified?: {
    present: boolean;
    rel: string;
    /** "verified" only where a page was actually fetched and parsed. */
    status: "verified" | "reported" | "unknown";
    /** From meta robots / canonical; an app shell leaves this unknown. */
    indexable: "yes" | "no" | "unknown";
    checkedAt: string;
  };
}

/** First-party identity checks, 30 Dec 2026. The reciprocal link is
 * recorded separately from ownership and from search engine inclusion. */
export const OFFSITE_PROFILES: OffsiteProfile[] = [
  {
    platform: "Peerlist", url: "https://peerlist.io/productmanager/resume",
    status: "live", visibility: "public", category: "JOB", tier: 1,
    linkVerified: { present: false, rel: "", status: "verified", indexable: "yes", checkedAt: "2026-12-30" },
  },
  {
    platform: "Topmate", url: "https://topmate.io/pmyogesh",
    status: "live", visibility: "public", category: "1:1", tier: 1,
    linkVerified: { present: true, rel: "ugc nofollow noopener noreferrer", status: "verified", indexable: "yes", checkedAt: "2026-12-30" },
  },
];

/**
 * sameAs is built only from rows that reached `verified` with indexable = yes.
 * Everything else waits: a profile we have not observed, or one Google will not
 * index, is not a citation and claiming it as one helps nothing.
 */
export const LIVE_PUBLIC_PROFILES = OFFSITE_PROFILES.filter(
  (p) =>
    p.status === "live" &&
    p.visibility === "public" &&
    Boolean(p.url) &&
    p.linkVerified?.status === "verified" &&
    p.linkVerified.indexable === "yes"
);

/** Live and public, but not yet observed — surfaced by the build, not published. */
export const AWAITING_VERIFICATION = OFFSITE_PROFILES.filter(
  (p) =>
    p.status === "live" &&
    p.visibility === "public" &&
    p.linkVerified?.status !== "verified"
);

/** sameAs entries for the Person node. */
export function profileSameAs(): string[] {
  return LIVE_PUBLIC_PROFILES.map((p) => p.url!).filter(Boolean);
}
