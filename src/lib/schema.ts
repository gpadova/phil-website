/* Structured data (JSON-LD) for search engines and AI tools.
   The business and Phil are each described once, with a stable @id, and
   every page refers to them by that id. */

import { abs, ORG_SAME_AS, PHIL, SITE } from "@/lib/site";

export const ORG_ID = abs("/#organization");
export const PHIL_ID = abs("/#phil");
export const SITE_ID = abs("/#website");

type Json = Record<string, unknown>;

function license(): Json {
  const l = PHIL.license;
  return {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "license",
    name: `${l.state} ${l.type} license`,
    identifier: l.number,
    recognizedBy: {
      "@type": "GovernmentOrganization",
      name: "Florida Department of Financial Services",
      url: "https://www.myfloridacfo.com/",
    },
  };
}

/* On every page: who the business is, who Phil is, and the site itself */
export function siteGraph(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["InsuranceAgency", "FinancialService"],
        "@id": ORG_ID,
        name: SITE.name,
        url: abs("/"),
        logo: abs(SITE.logo),
        image: abs(PHIL.portrait),
        description: SITE.description,
        slogan: SITE.tagline,
        telephone: `+1-${SITE.phone}`,
        email: SITE.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE.city,
          addressRegion: SITE.region,
          addressCountry: "US",
        },
        areaServed: [
          { "@type": "City", name: `${SITE.city}, ${SITE.regionName}` },
          { "@type": "State", name: SITE.regionName },
        ],
        founder: { "@id": PHIL_ID },
        employee: { "@id": PHIL_ID },
        knowsAbout: [
          "Indexed universal life insurance",
          "Max-funded life insurance",
          "Cash value life insurance",
          "Policy loans",
          "Tax-advantaged retirement income",
        ],
        sameAs: ORG_SAME_AS,
      },
      {
        "@type": "Person",
        "@id": PHIL_ID,
        name: PHIL.name,
        alternateName: PHIL.shortName,
        jobTitle: PHIL.jobTitle,
        image: abs(PHIL.portrait),
        url: abs("/about"),
        telephone: `+1-${SITE.phone}`,
        email: SITE.email,
        worksFor: { "@id": ORG_ID },
        identifier: {
          "@type": "PropertyValue",
          propertyID: "NPN",
          name: "National Producer Number",
          value: PHIL.license.npn,
        },
        hasCredential: [
          license(),
          {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "certification",
            name: PHIL.credential,
            recognizedBy: {
              "@type": "Organization",
              name: PHIL.credentialIssuer,
            },
          },
        ],
        knowsAbout: [
          "Indexed universal life insurance",
          "Life insurance policy design",
          "Policy loans",
          "Business succession planning",
        ],
        sameAs: PHIL.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        url: abs("/"),
        name: SITE.name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
    ],
  };
}

export function faqSchema(faq: readonly (readonly [string, string])[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

export function breadcrumbs(items: [string, string][]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

export function profileSchema(): Json {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: abs("/about"),
    mainEntity: { "@id": PHIL_ID },
    isPartOf: { "@id": SITE_ID },
  };
}
