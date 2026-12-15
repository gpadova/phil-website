import { JsonLd, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";
import { SITE } from "@/lib/site";

/* A plain privacy policy for what the site does today: no analytics, no
   cookies of its own, and a contact form that opens the visitor's own email.
   Update it if analytics or a form service is added. Phil to review. */
export const metadata = pageMeta({
  title: "Privacy policy",
  description: `How ${SITE.name} handles the information you share through this website.`,
  path: "/privacy",
});

const UPDATED = "December 15, 2026";

export default function Privacy() {
  return (
    <>
      <SiteHeader current="legal" />
      <main id="top" className="page">
        <article className="section article" aria-labelledby="privacy-h">
          <div className="wrap prose">
            <p className="crumbs">
              <a href="/">Home</a> / Privacy
            </p>
            <h1 id="privacy-h">Privacy policy</h1>
            <p className="t-small muted">Last updated {UPDATED}</p>

            <h2>What this site collects</h2>
            <p>
              Nothing, unless you contact me. The contact form doesn&rsquo;t
              store anything on this website: it opens a message in your own
              email program, addressed to {SITE.email}, and you decide whether
              to send it. This site sets no cookies of its own and runs no
              advertising trackers.
            </p>
            <p>
              Booking a call takes you to my calendar page, which runs on a
              separate scheduling service. What you enter there goes to me
              through that service, which may set its own cookies.
            </p>
            <p>
              Like every website, the company that hosts it keeps standard
              server logs (such as IP address, browser type and the pages
              requested) for security and to keep the site running.
            </p>

            <h2>What I do with what you send</h2>
            <p>
              I use your name, email, phone number and anything else you tell me
              only to reply to you and, if you want, to prepare for our
              conversation. I don&rsquo;t sell or rent your information, and I
              don&rsquo;t share it with anyone except as needed to work on your
              behalf (for example, with an insurance company when you apply for
              a policy) or when the law requires it.
            </p>

            <h2>If you become a client</h2>
            <p>
              Applying for life insurance involves personal, financial and
              medical information. That information goes to the insurance
              company you apply with and is handled under its privacy notice and
              the privacy laws that apply to insurance, including the
              Gramm-Leach-Bliley Act.
            </p>

            <h2>Your choices</h2>
            <p>
              You can ask me what information I have about you, ask me to
              correct it, or ask me to delete it, at{" "}
              <a className="inline-link" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </p>

            <h2>Children</h2>
            <p>
              This site is meant for adults. I don&rsquo;t knowingly collect
              information from anyone under 18.
            </p>

            <h2>Changes</h2>
            <p>
              If this policy changes, the new version will be posted here with a
              new date.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbs([
          ["Home", "/"],
          ["Privacy", "/privacy"],
        ])}
      />
    </>
  );
}
