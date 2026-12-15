import { COMPARE, STRATEGIES } from "@/content/library";
import { abs, licenseLine, PHIL, SITE } from "@/lib/site";

/* /llms.txt: a plain-text map of the site for AI tools (llmstxt.org).
   Few tools read it today; it costs nothing. */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.description}`,
    "",
    `${PHIL.name} (${PHIL.shortName}), ${PHIL.jobTitle}, ${PHIL.credential} (${PHIL.credentialIssuer}). ${licenseLine()}. Insurance only: no securities or investment advice. Based in ${SITE.city}, ${SITE.regionName}. Book a free 20-minute call: ${SITE.booking} Email: ${SITE.email}`,
    "",
    "Everything on this site is education, not tax or legal advice. No policy illustration figures are published; illustrations are built per person on request.",
    "",
    "## Pages",
    "",
    `- [Home](${abs("/")}): what a properly structured, max-funded IUL does, how working with Phil works, and common questions`,
    `- [How it works](${abs("/process")}): the eight steps, from the first 20-minute call to the yearly review`,
    `- [About Phil Isan](${abs("/about")}): licensing, how he is paid`,
    "",
    "## Strategies",
    "",
    ...STRATEGIES.map(
      (t) => `- [${t.short}](${abs(`/strategies/${t.slug}`)}): ${t.card}`,
    ),
    "",
    "## Compare your plan",
    "",
    ...COMPARE.map(
      (t) => `- [${t.short}](${abs(`/compare/${t.slug}`)}): ${t.card}`,
    ),
    "",
    "## Legal",
    "",
    `- [Disclosures](${abs("/disclosures")}): important information about indexed universal life`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
