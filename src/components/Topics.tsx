import {
  Arrow,
  JsonLd,
  SiteFooter,
  SiteHeader,
  TalkToPhil,
} from "@/components/SiteChrome";
import { Icon, type IconName } from "@/components/Visuals";
import { KIND_LABEL, type Topic, topicBySlug } from "@/content/library";
import { breadcrumbs, faqSchema } from "@/lib/schema";
import { BOOK, MESSAGE, SITE } from "@/lib/site";

/* The Strategies and Compare pages (added 2026-12-14, after Phil's
   2026-12-10 call). Phil liked how LASER Financial lays these out: one page
   per idea, numbered points you open one at a time. The ideas follow the
   book he sent (The LASER Fund), rewritten in his voice; nothing is copied
   and no illustration figures appear. Each page: heading and one line →
   side-by-side table (compare pages) → numbered points, closed → FAQ,
   closed → related pages → the closing call. */

export const href = (t: Topic) => `/${t.kind}/${t.slug}`;

/* A plain accordion row with the chevron the home FAQ uses */
function Chevron() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 6l5 5 5-5" />
    </svg>
  );
}

export function Accordion({
  items,
  numbered,
}: {
  items: readonly (readonly [string, string])[];
  /* e.g. "Tax saving": each row gets "Tax saving 1", "Tax saving 2"... */
  numbered?: string;
}) {
  return (
    <div className={`qa${numbered ? " qa--num" : ""}`}>
      {items.map(([q, a], i) => (
        <details key={q}>
          <summary>
            {numbered ? (
              <span className="qa__q">
                <span className="qa__label">
                  {numbered} {i + 1}
                </span>
                {q}
              </span>
            ) : (
              q
            )}
            <Chevron />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}

/* Cards that lead to the topic pages (home page, index pages, related) */
export function TopicCards({
  topics,
  compact,
}: {
  topics: readonly Topic[];
  compact?: boolean;
}) {
  return (
    <ul
      className={`topic-cards${compact ? " topic-cards--compact" : ""}`}
      data-reveal="list"
    >
      {topics.map((t, i) => (
        <li key={t.slug} style={{ "--i": i } as React.CSSProperties}>
          <a className="topic-card" href={href(t)}>
            <span className="topic-card__icon">
              <Icon name={t.icon} />
            </span>
            <span className="topic-card__body">
              <b>{t.short}</b>
              <span>{t.card}</span>
            </span>
            <Arrow />
          </a>
        </li>
      ))}
    </ul>
  );
}

/* The two-column comparison: their plan against a max-funded IUL.
   Qualitative words only; no rates, returns or illustration figures. */
function CompareTable({ table }: { table: NonNullable<Topic["table"]> }) {
  return (
    <div className="compare" data-reveal="">
      <table>
        <thead>
          <tr>
            <th scope="col">
              <span className="sr-only">Feature</span>
            </th>
            <th scope="col">{table.them}</th>
            <th scope="col" className="compare__ours">
              Max-funded IUL
            </th>
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([label, them, ours]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td data-label={table.them}>{them}</td>
              <td className="compare__ours" data-label="Max-funded IUL">
                {ours}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TopicPage({ topic }: { topic: Topic }) {
  const kindLabel = KIND_LABEL[topic.kind];
  const related = topic.related
    .map((r) => topicBySlug(r))
    .filter((t): t is Topic => Boolean(t));

  return (
    <>
      <SiteHeader current={topic.kind} />
      <main id="top" className="page">
        {/* ── Heading ─────────────────────────────────────── */}
        <section className="section topic-head" aria-labelledby="topic-h">
          <div className="wrap">
            <p className="crumbs">
              <a href="/">Home</a> / <a href={`/${topic.kind}`}>{kindLabel}</a>{" "}
              / {topic.short}
            </p>
            <div className="topic-head__body">
              <span className="topic-head__icon">
                <Icon name={topic.icon} />
              </span>
              <h1 id="topic-h">{topic.title}</h1>
              <p className="topic-head__lead">{topic.lead}</p>
              <div className="btn-row">
                <a
                  className="btn btn--primary"
                  href={SITE.booking}
                  rel="noopener"
                >
                  {BOOK}
                  <Arrow />
                </a>
                <a className="btn btn--secondary" href="/#contact">
                  {MESSAGE}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Side by side (compare pages) ─────────────────── */}
        {topic.table && (
          <section className="section ground-surface" aria-labelledby="table-h">
            <div className="wrap">
              <div className="section-intro" data-reveal="">
                <h2 id="table-h">Side by side</h2>
                <p>{topic.table.intro}</p>
              </div>
              <CompareTable table={topic.table} />
              <p className="t-small muted compare__note">
                General features, simplified. How any one policy behaves depends
                on its design, its funding and the insurer&rsquo;s terms.
              </p>
            </div>
          </section>
        )}

        {/* ── The numbered points ──────────────────────────── */}
        <section
          className={`section${topic.table ? "" : " ground-surface"}`}
          aria-labelledby="points-h"
        >
          <div className="wrap split split--faq">
            <div className="split__text" data-reveal="">
              <h2 id="points-h">{topic.points.heading}</h2>
              <p>{topic.points.intro}</p>
            </div>
            <div data-reveal="">
              <Accordion
                items={topic.points.items}
                numbered={topic.points.label}
              />
            </div>
          </div>
        </section>

        {/* ── Questions ────────────────────────────────────── */}
        <section
          className={`section${topic.table ? " ground-surface" : ""}`}
          aria-labelledby="topic-faq-h"
        >
          <div className="wrap split split--faq">
            <div className="split__text" data-reveal="">
              <h2 id="topic-faq-h">Fair questions</h2>
              <p>
                Something else?{" "}
                <a className="inline-link" href={SITE.booking} rel="noopener">
                  {BOOK}
                </a>
                .
              </p>
            </div>
            <div data-reveal="">
              <Accordion items={topic.faq} />
            </div>
          </div>
        </section>

        {/* ── Related ──────────────────────────────────────── */}
        {related.length > 0 && (
          <section className="section" aria-labelledby="related-h">
            <div className="wrap">
              <div className="section-intro" data-reveal="">
                <h2 id="related-h">Keep reading</h2>
              </div>
              <TopicCards topics={related} compact />
            </div>
          </section>
        )}

        <section className="section" aria-label="Talk to Phil">
          <div className="wrap prose">
            <TalkToPhil />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd data={faqSchema(topic.faq)} />
      <JsonLd
        data={breadcrumbs([
          ["Home", "/"],
          [kindLabel, `/${topic.kind}`],
          [topic.short, href(topic)],
        ])}
      />
    </>
  );
}

/* /strategies and /compare: a heading and the cards */
export function TopicIndex({
  kind,
  title,
  lead,
  topics,
  tests,
}: {
  kind: Topic["kind"];
  title: string;
  lead: string;
  topics: readonly Topic[];
  /* a strip of short checks under the heading (the Compare page) */
  tests?: readonly { icon: IconName; title: string; text: string }[];
}) {
  const kindLabel = KIND_LABEL[kind];
  return (
    <>
      <SiteHeader current={kind} />
      <main id="top" className="page">
        <section className="section" aria-labelledby="index-h">
          <div className="wrap">
            <div className="section-intro">
              <p className="crumbs">
                <a href="/">Home</a> / {kindLabel}
              </p>
              <h1 id="index-h">{title}</h1>
              <p>{lead}</p>
            </div>
            {tests && (
              <ul className="tests">
                {tests.map((t) => (
                  <li key={t.title}>
                    <Icon name={t.icon} />
                    <span>
                      <b>{t.title}</b>
                      {t.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <TopicCards topics={topics} />
          </div>
        </section>
        <section className="section" aria-label="Talk to Phil">
          <div className="wrap prose">
            <TalkToPhil heading="Not sure which one fits you?" />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbs([
          ["Home", "/"],
          [kindLabel, `/${kind}`],
        ])}
      />
    </>
  );
}
