import type { NextConfig } from "next";
import { SITE } from "./src/lib/site";

/* Permanent (308) redirects, so search engines move the old pages' standing
   to the new ones:
   1. any other domain that points at this deployment → the one canonical
      domain (SITE.url), same path;
   2. the old white-label site's URLs → the closest new page
      (docs/research/current-site-copy.md lists them). */
const OLD_PATHS: [string, string][] = [
  ["/financial-planning", "/"],
  ["/vfo-services", "/"],
  ["/vfo-services/:rest*", "/"],
  ["/planning-process", "/#process"],
  ["/planning-process/:rest*", "/#process"],
  ["/who-we-serve", "/"],
  ["/who-we-serve/:rest*", "/"],
  ["/team", "/about"],
  ["/team/:rest*", "/about"],
  ["/contact", "/#contact"],
  /* the pinpointfinancial.us mirror lived under /site */
  ["/site", "/"],
  ["/site/privacy-policy.html", "/privacy"],
  ["/site/disclaimer.html", "/disclosures"],
  ["/site/terms-and-conditions.html", "/disclosures"],
  ["/site/:rest*", "/"],
];

const nextConfig: NextConfig = {
  devIndicators: false,
  reactCompiler: true,
  async redirects() {
    return [
      ...SITE.otherHosts.map((host) => ({
        source: "/:path*",
        has: [{ type: "host" as const, value: host }],
        destination: `${SITE.url}/:path*`,
        permanent: true,
      })),
      ...OLD_PATHS.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
