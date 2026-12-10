import { JsonLd, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { licenseLine, PHIL, SITE } from "@/lib/site";

/* The full version of the footer disclosure, plus terms of use.
   Phil (and his IMO or carrier compliance) to review before launch. */
export const metadata = pageMeta({
  title: "Disclosures and terms of use",
  description: `Important information about indexed universal life insurance and the terms for using the ${SITE.name} website.`,
  path: "/disclosures",
});

const UPDATED = "December 10, 2026";

export default function Disclosures() {
  return (
    <>
      <SiteHeader current="legal" />
      <main id="top" className="page">
        <article className="section article" aria-labelledby="disc-h">
          <div className="wrap prose">
            <p className="crumbs">
              <a href="/">Home</a> / Disclosures
            </p>
            <h1 id="disc-h">Disclosures and terms of use</h1>
            <p className="t-small muted">Last updated {UPDATED}</p>

            <h2>Who I am</h2>
            <p>
              {PHIL.name}, {PHIL.jobTitle}. {licenseLine()}. Insurance products
              are offered only where I am licensed and are issued by the
              insurance company, not by {SITE.name}.
            </p>
            <p>
              I offer insurance only. I do not hold an active securities
              registration, and I do not sell securities or give investment
              advice. My {PHIL.credential} credential is through{" "}
              {PHIL.credentialIssuer}; it is not a state license.
            </p>

            <h2>Education, not advice</h2>
            <p>
              Everything on this website is general education. It is not a
              recommendation to buy any product, and it is not tax, legal or
              investment advice. Your situation is your own: talk to your tax
              and legal advisors before you act.
            </p>

            <h2>About indexed universal life insurance</h2>
            <ul>
              <li>
                Indexed universal life (IUL) is a life insurance contract, not
                an investment in the stock market or in any index. Index credits
                are based on an index&rsquo;s performance, subject to caps,
                participation rates and other limits set by the insurer, which
                can change.
              </li>
              <li>
                The index credit can&rsquo;t be negative, but policy charges
                (including the cost of insurance) are deducted whatever the
                index does, so cash value can go down.
              </li>
              <li>
                Policies have surrender charges in the early years. Life
                insurance requires medical and financial underwriting, and
                coverage is not guaranteed to be issued.
              </li>
              <li>
                Policy loans and withdrawals reduce the cash value and the death
                benefit. Loans accrue interest. If a policy lapses or is
                surrendered with a loan outstanding, the gain may be taxable.
              </li>
              <li>
                A policy that is funded too quickly can become a modified
                endowment contract (MEC), which changes how loans and
                withdrawals are taxed.
              </li>
              <li>
                Guarantees are backed only by the claims-paying ability of the
                issuing insurance company.
              </li>
              <li>
                Tax treatment depends on current law, which can change, and on
                the policy staying in force and qualifying as life insurance
                under the Internal Revenue Code.
              </li>
            </ul>

            <h2>Examples and illustrations</h2>
            <p>
              Any example on this website is hypothetical, for explanation only,
              and is not a policy illustration or a promise of results. A
              personalized illustration from the insurer, showing guaranteed and
              non-guaranteed values, is available on request and must be
              reviewed before you buy.
            </p>

            <h2>How I am paid</h2>
            <p>
              I am paid a commission by the insurance company when a policy is
              placed. You do not pay me a fee.
            </p>

            <h2>Terms of use</h2>
            <p>
              The content of this website is provided as is, for information
              only, and may change without notice. I try to keep it accurate and
              current but can&rsquo;t guarantee it. Links to other websites are
              for convenience; I don&rsquo;t control their content. The{" "}
              {SITE.name} name, logo and the content of this site may not be
              copied without permission.
            </p>
            <p>
              Questions:{" "}
              <a className="inline-link" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbs([
          ["Home", "/"],
          ["Disclosures", "/disclosures"],
        ])}
      />
    </>
  );
}
