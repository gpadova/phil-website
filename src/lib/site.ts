/* One identity, everywhere (docs/research/seo-ai-seo.md, step 1).
   Every page, the footer, the structured data, robots, the sitemap and
   llms.txt read from here, so the name, email, booking link and domain can never
   drift apart. Change a fact here and it changes across the site.

   Waiting on Phil (see the questions in docs/research/seo-ai-seo.md):
   - which domain he keeps (planwithpinpoint.com or pinpointfinancial.us)
   - any licensed states besides Florida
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
  /* Phil (2026-12-15): no phone number anywhere on the site. People book a
     free 20-minute call here instead. His calendar event is still set to 30
     minutes, so he needs to change it (or send a 20-minute link). */
  booking: "https://book.planwithpinpoint.com/",
  city: "Boca Raton",
  region: "FL",
  regionName: "Florida",
  logo: "/brand/pinpoint-financial-logo.png",
} as const;

/* The main action everywhere: the calendar (Phil, 2026-12-15) */
export const BOOK = "Book a free 20-minute call";

export const PHIL = {
  name: "Phillip Isan",
  shortName: "Phil Isan",
  jobTitle: "President, Pinpoint Financial",
  credential: "Certified IUL Specialist",
  credentialIssuer: "IUL Insiders",
  portrait: "/brand/phil-portrait.jpg",
  /* From Phil, 2026-12-10. He is insurance-only: his Series 7 and 66 are no
     longer active, so nothing on the site may offer securities or
     investment advice. */
  license: {
    state: "Florida",
    type: "Life insurance agent",
    number: "P230377",
    npn: "15712401",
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

/* The second way in: the short form on the home page */
export const MESSAGE = "Send me a message";

export const abs = (path = "/") => new URL(path, SITE.url).toString();

/* The license line used in the footer, About, disclosures and llms.txt */
export function licenseLine(): string {
  const l = PHIL.license;
  return `${l.type}, ${l.state} license #${l.number}, NPN ${l.npn}`;
}
