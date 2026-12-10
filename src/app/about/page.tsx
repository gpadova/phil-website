import {
  JsonLd,
  SiteFooter,
  SiteHeader,
  TalkToPhil,
} from "@/components/SiteChrome";
import { Icon } from "@/components/Visuals";
import { CAREER, QUOTE } from "@/content/phil";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs, profileSchema } from "@/lib/schema";
import { licenseLine, PHIL, SITE, TEL } from "@/lib/site";

export const metadata = pageMeta({
  title: `About ${PHIL.shortName}, IUL specialist in ${SITE.city}`,
  description: `${PHIL.shortName} has advised clients since 2009 and designs max-funded Indexed Universal Life policies from ${SITE.city}, ${SITE.regionName}. His career, his licensing, and how he gets paid.`,
  path: "/about",
  type: "profile",
});

export default function About() {
  const l = PHIL.license;
  return (
    <>
      <SiteHeader current="about" />
      <main id="top" className="page">
        <section className="section" aria-labelledby="about-h">
          <div className="wrap split split--photo">
            <div className="portrait">
              {/* biome-ignore lint/performance/noImgElement: the kit's plain markup */}
              <img
                src={PHIL.portrait}
                alt={`${PHIL.shortName}, ${PHIL.credential}, President of ${SITE.name}`}
                width={1000}
                height={1600}
                fetchPriority="high"
                decoding="async"
                data-source="client"
                data-subject="Phil Isan"
              />
              <div className="portrait__card">
                <p>
                  <b>{PHIL.shortName}</b>
                  <span>{PHIL.jobTitle}</span>
                </p>
                <span className="chip">
                  <Icon name="shieldCheck" />
                  {PHIL.credential}
                </span>
              </div>
            </div>
            <div className="about__text">
              <p className="crumbs">
                <a href="/">Home</a> / About
              </p>
              <h1 id="about-h">
                {PHIL.shortName}, IUL specialist in {SITE.city}
              </h1>
              <blockquote className="about__quote">
                <p>&ldquo;{QUOTE}&rdquo;</p>
              </blockquote>
              <p className="about__story">
                I ran businesses for twelve years before I started advising, so
                I look at money like an owner. Since 2009 I&rsquo;ve helped
                people put serious money to work. Today I design properly
                structured, max-funded Indexed Universal Life policies, and I
                look after each one with the client, every year.
              </p>
              <ol className="timeline" aria-label="Phil’s career">
                {CAREER.map(([year, text]) => (
                  <li key={year}>
                    <span className="timeline__year">{year}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="section ground-surface" aria-labelledby="facts-h">
          <div className="wrap">
            <div className="section-intro">
              <h2 id="facts-h">The facts</h2>
              <p>What you&rsquo;d want to check before you call anyone.</p>
            </div>
            <dl className="facts">
              <div>
                <dt>License</dt>
                <dd>
                  {licenseLine()}.{" "}
                  <a className="inline-link" href={l.lookupUrl} rel="noopener">
                    Look it up with the Florida Department of Financial Services
                  </a>
                  .
                </dd>
              </div>
              <div>
                <dt>What I offer</dt>
                <dd>
                  Insurance only. I don&rsquo;t sell securities or give
                  investment advice.
                </dd>
              </div>
              <div>
                <dt>Credential</dt>
                <dd>
                  {PHIL.credential}, through {PHIL.credentialIssuer}
                </dd>
              </div>
              <div>
                <dt>Experience</dt>
                <dd>
                  Advising since 2009, starting as a financial advisor at Edward
                  Jones. Twelve years before that building and running
                  businesses.
                </dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>
                  {SITE.city}, {SITE.regionName}. I meet clients by phone and
                  video.
                </dd>
              </div>
              <div>
                <dt>Contact</dt>
                <dd>
                  <a className="inline-link" href={TEL}>
                    {SITE.phone}
                  </a>{" "}
                  or{" "}
                  <a className="inline-link" href={`mailto:${SITE.email}`}>
                    {SITE.email}
                  </a>
                  . I answer every message myself.
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="section" aria-labelledby="paid-h">
          <div className="wrap prose">
            <h2 id="paid-h">How I get paid</h2>
            <p>
              Once, by the insurance company, when your policy is placed. You
              never write me a check, and there&rsquo;s no charge for the design
              work, the reviews or the meetings before that. You can walk away
              at any step and owe nothing.
            </p>
            <p>
              After the policy starts, I manage it with you: a review every
              year, the index allocation, the funding, and any loans. For 20, 30
              years or longer.
            </p>
          </div>
        </section>

        <section className="section" aria-label="Talk to Phil">
          <div className="wrap prose">
            <TalkToPhil heading="Let’s talk." />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={profileSchema()} />
      <JsonLd
        data={breadcrumbs([
          ["Home", "/"],
          ["About", "/about"],
        ])}
      />
    </>
  );
}
