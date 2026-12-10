/* One identity, everywhere (docs/research/seo-ai-seo.md, step 1).
   Every page, the footer, the structured data, robots, the sitemap and
   llms.txt read from here, so the name, phone, email and domain can never
   drift apart. Change a fact here and it changes across the site.

   Waiting on Phil (see the questions in docs/research/seo-ai-seo.md):
   - which domain he keeps (planwithpinpoint.com or pinpointfinancial.us)
   - his Florida license number and NPN, and any other licensed states
   - the exact legal name and casing of the business */

export const SITE = {
  /* The one canonical domain. The other domains redirect here (next.config.ts). */
  url: "https://planwithpinpoint.com",
  /* Domains that should 301 to `url` once they point at this deployment */
  otherHosts: [
    "www.planwithpinpoint.com",
    "pinpointfinancial.us",
    "www.pinpointfinancial.us",
  ],
  name: "Pinpoint Financial",
  tagline: "Clarity, certainty and control",
  description:
    "Phil Isan designs and manages properly structured, max-funded Indexed Universal Life (IUL) policies for people with serious money, from Boca Raton, Florida. No fee to you, ever.",
  email: "phillip@planwithpinpoint.com",
  phone: "321-652-5057",
  city: "Boca Raton",
  region: "FL",
  regionName: "Florida",
  logo: "/brand/pinpoint-financial-logo.png",
} as const;

export const TEL = `tel:+1${SITE.phone.replace(/-/g, "")}`;

export const PHIL = {
  name: "Phillip Isan",
  shortName: "Phil Isan",
  jobTitle: "President, Pinpoint Financial",
  credential: "Certified IUL Specialist",
  portrait: "/brand/phil-portrait.jpg",
  /* Florida DFS license number and NPN: fill in once Phil sends them.
     When set, the footer, the About page and the structured data show the
     number and link to the state's public lookup. */
  license: {
    state: "Florida",
    type: "Life insurance agent",
    number: null as string | null,
    npn: null as string | null,
    lookupUrl: "https://licenseesearch.fldfs.com/",
  },
  /* His public profiles, for the structured data only (no social links on
     the page until the old posts come down). */
  sameAs: ["https://www.linkedin.com/in/phillip-isan-56443ab8"],
} as const;

export const ORG_SAME_AS = [
  "https://www.linkedin.com/company/pinpointfinancial/",
  "https://www.instagram.com/pinpointfinancial/",
  "https://www.facebook.com/pinpointfinancialus",
];

export const CTA = "I’d like to learn more";

export const abs = (path = "/") => new URL(path, SITE.url).toString();

/* The licence line used in the footer and on the About page */
export function licenseLine(): string {
  const l = PHIL.license;
  if (l.number) return `${l.type}, ${l.state} license #${l.number}`;
  return `Licensed ${l.type.toLowerCase()}, ${l.state}`;
}
