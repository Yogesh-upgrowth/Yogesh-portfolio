import { Helmet } from "react-helmet-async";
import { SITE_URL, DEFAULT_OG_IMAGE, OG_IMAGE_ALT, ogImageUrl } from "@shared/seo-data";
import gitDates from "@shared/git-dates.json";
import { profileSameAs } from "@shared/profiles";
import { OFFERS } from "@shared/services";

/** Stable @id for the single Person node, referenced as author across the site. */
export const PERSON_ID = `${SITE_URL}/#person`;

/** The author/profile page every article's author URL resolves to. */
export const AUTHOR_PROFILE_PATH = "/about-yogesh-yadav";

/**
 * Single source of truth for off-site identity. Google resolves a person as an
 * entity by corroborating the same profile URLs across a site; three different
 * LinkedIn URLs in three files reads as three weak signals instead of one strong
 * one. Every LinkedIn link in the UI imports LINKEDIN_URL from here.
 */
export const LINKEDIN_URL = "https://www.linkedin.com/in/yogesh-productmanager/";
export const CONTACT_EMAIL = "yogesh.productmanager@gmail.com";

/**
 * sameAs is LinkedIn plus every off-site profile confirmed live and public.
 * Profiles are added by shared/profiles.ts once they exist, never in advance:
 * claiming an identity that does not resolve is worse than omitting it.
 */
export const SAME_AS = [LINKEDIN_URL, ...profileSameAs()];

/** Keep the source commit's time and offset for ProfilePage.dateModified. */
export function getModifiedTimestamp(path: string): string | undefined {
  const iso = (gitDates as Record<string, string>)[path];
  return iso && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(iso)
    && Number.isFinite(Date.parse(iso)) ? iso : undefined;
}

/** The git commit date (YYYY-MM-DD) of a route's source file, if known. */
export function getModifiedDate(path: string): string | undefined {
  return (gitDates as Record<string, string>)[path]?.slice(0, 10);
}

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  publishedAt?: string;
  modifiedAt?: string;
  noindex?: boolean;
  schema?: object | object[];
}

/**
 * Normalize a path to produce a canonical, duplicate-free URL.
 * - strips query strings and UTM parameters
 * - strips hash fragments
 * - lowercases the path (origin already enforces https + no-www via SITE_URL)
 * - removes trailing slash (except root "/")
 * - ensures leading slash
 */
export function normalizeCanonicalPath(input: string): string {
  if (!input) return "/";
  let p = input.split("#")[0].split("?")[0];
  if (!p.startsWith("/")) p = "/" + p;
  p = p.toLowerCase();
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

export function Seo({
  title,
  description,
  path,
  image,
  type = "website",
  publishedAt,
  modifiedAt,
  noindex = false,
  schema,
}: SeoProps) {
  const canonicalPath = normalizeCanonicalPath(path);
  const url = `${SITE_URL}${canonicalPath}`;
  // Each route has its own generated card; an explicit image still wins, and
  // DEFAULT_OG_IMAGE remains the fallback for any path without one.
  const ogImage =
    image && image.startsWith("http")
      ? image
      : noindex
        ? DEFAULT_OG_IMAGE
        : ogImageUrl(canonicalPath);

  const schemaArray = schema
    ? Array.isArray(schema)
      ? [...schema]
      : [schema]
    : [];

  const collection = ["/work", "/blog", "/case-studies"].includes(canonicalPath);
  if (collection) {
    schemaArray.unshift({
      "@context": "https://schema.org", "@type": "CollectionPage",
      "@id": url + "#collection", url, name: title, description,
      isPartOf: { "@id": SITE_URL + "/#website" },
      publisher: { "@id": PERSON_ID },
    });
  }

  return (
    <Helmet prioritizeSeoTags>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta
        name="robots"
        content={
          noindex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1"
        }
      />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Yogesh Yadav" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${title} — ${OG_IMAGE_ALT}`} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={`${title} — ${OG_IMAGE_ALT}`} />

      {publishedAt && (
        <meta property="article:published_time" content={publishedAt} />
      )}
      {modifiedAt && (
        <meta property="article:modified_time" content={modifiedAt} />
      )}

      {schemaArray.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify(
            schemaArray.length === 1 ? schemaArray[0] : schemaArray
          )}
        </script>
      )}
    </Helmet>
  );
}

/* ── Schema builders ─────────────────────────────────────── */

/** Person node — the site's central identity, referenced by author/founder. */
export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Yogesh Yadav",
    alternateName: "PM Yogesh",
    url: `${SITE_URL}${AUTHOR_PROFILE_PATH}`,
    mainEntityOfPage: `${SITE_URL}${AUTHOR_PROFILE_PATH}`,
    image: `${SITE_URL}/yogesh-yadav.webp`,
    jobTitle: "Product Growth & Monetisation Consultant",
    description:
      "Product growth and monetisation consultant in India with 10+ years of professional experience. Yogesh Yadav works on SaaS, automotive, insurtech, consumer apps, e-commerce and fintech.",
    email: `mailto:${CONTACT_EMAIL}`,
    nationality: { "@type": "Country", name: "India" },
    knowsAbout: [
      "Product Management",
      "Fractional product management",
      "Monetisation",
      "Growth",
      "Fintech",
      "SaaS activation and pricing",
      "Automotive app growth",
      "Insurtech and insurance checkout",
      "Consumer app retention",
      "E-commerce conversion",
      "SEO Strategy",
      "Marketplaces",
    ],
    sameAs: SAME_AS,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "Yogesh Yadav",
    publisher: { "@id": PERSON_ID },
    inLanguage: "en-US",
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "Yogesh Yadav Consulting",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/favicon.png`,
    founder: { "@id": PERSON_ID },
  };
}

/** Site-wide graph for the homepage: Person + WebSite + Organization. */
/**
 * ProfilePage marks a page as being *about* a person rather than merely
 * mentioning one, which is what lets a search engine attach the site's
 * authorship and credentials to the same entity. The homepage is the
 * canonical profile surface here, so the Person node is its mainEntity.
 */
export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: `${SITE_URL}/`,
    name: "Yogesh Yadav — Product Growth & Monetisation Consultant",
    dateModified: getModifiedTimestamp("/"),
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": `${SITE_URL}/#website` },
  };
}

export function homeSchema() {
  return [
    personSchema(),
    profilePageSchema(),
    websiteSchema(),
    organizationSchema(),
  ];
}

export function breadcrumbSchema(
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.path}`,
    })),
  };
}

/** Normalize loose date strings like "Mar 2026" / "January 2026" to ISO YYYY-MM-DD. */
export function toIsoDate(input: string | undefined): string {
  if (!input) return new Date().toISOString().split("T")[0];
  if (/^\d{4}-\d{2}-\d{2}/.test(input)) return input.slice(0, 10);
  const d = new Date(input);
  if (!isNaN(d.getTime())) return d.toISOString().split("T")[0];
  return new Date().toISOString().split("T")[0];
}

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  publishedAt: string;
  modifiedAt?: string;
  author?: string;
  section?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": SITE_URL + opts.path + "#article",
    url: SITE_URL + opts.path,
    headline: opts.title,
    description: opts.description,
    image: [...(opts.image ? [SITE_URL + opts.image] : []), ogImageUrl(opts.path)],
    datePublished: toIsoDate(opts.publishedAt),
    dateModified: toIsoDate(opts.modifiedAt || opts.publishedAt),
    articleSection: opts.section,
    author: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: opts.author || "Yogesh Yadav",
      sameAs: SAME_AS,
      // Google recommends an author URL pointing at a dedicated profile page,
      // not the site root, so the author resolves to one entity.
      url: `${SITE_URL}${AUTHOR_PROFILE_PATH}`,
    },
    publisher: { "@id": PERSON_ID, "@type": "Person", name: "Yogesh Yadav", url: SITE_URL + AUTHOR_PROFILE_PATH },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${opts.path}`,
    },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

export function serviceSchema(path: string, heading: string, description: string) {
  const url = SITE_URL + path;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#service",
    name: heading,
    serviceType: heading,
    description, url,
    mainEntityOfPage: url,
    areaServed: "India",
    provider: {
      "@type": "Person", "@id": PERSON_ID,
      name: "Yogesh Yadav", url: SITE_URL + AUTHOR_PROFILE_PATH, sameAs: SAME_AS,
    },
    offers: OFFERS.filter((o) => o.price).map((o) => ({
      "@type": "Offer",
      name: o.name,
      description: o.outcome,
      price: o.price!.match(/\$([\d,]+)/)![1].replace(/,/g, ""),
      priceCurrency: "USD",
      url,
    })),
  };
}

export function contactSchema(title: string, description: string) {
  return {
    "@context": "https://schema.org", "@type": "ContactPage",
    "@id": SITE_URL + "/contact#contact", url: SITE_URL + "/contact",
    name: title, description,
    mainEntity: { "@type": "Person", "@id": PERSON_ID, name: "Yogesh Yadav", url: SITE_URL + AUTHOR_PROFILE_PATH },
    isPartOf: { "@id": SITE_URL + "/#website" },
  };
}
