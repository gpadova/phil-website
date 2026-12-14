import { FloorChart } from "@/components/Ledger";
import { Arrow, JsonLd, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { TopicCards } from "@/components/Topics";
import {
  AccessVisual,
  GrowthVisual,
  Icon,
  ProtectionVisual,
} from "@/components/Visuals";
import { COMPARE, STRATEGIES } from "@/content/library";
import { CAREER } from "@/content/phil";
import { faqSchema } from "@/lib/schema";
import { CTA, SITE, TEL } from "@/lib/site";

/* Harbor look (2026-12-03), restructured 2026-12-07 to a plain advisor page,
   and again after Phil's 2026-12-10 call: hero → three benefits → strategies
   → one chart → compare your plan → meet Phil → three steps → FAQ → contact.
   The strategy and compare cards lead to their own pages (Topics.tsx), so the
   home page stays short and the long reading lives one click away.
   Each section is a heading, one sentence and one visual or control; the longer
   explanations live in the FAQ, closed until asked for. Spacing: one 8px scale
   (globals.css, --sp-*). */

const EMAIL = SITE.email;
const PHONE = SITE.phone;
const MAIN = CTA;

/* The headline's words, each in a mask so it can rise into place */
function Words({ text, start = 0 }: { text: string; start?: number }) {
  return text.split(" ").map((word, i) => (
    <span key={`${start + i}-${word}`}>
      {i > 0 && " "}
      <span className="w">
        <span style={{ "--w": start + i } as React.CSSProperties}>{word}</span>
      </span>
    </span>
  ));
}

const TRUST = [
  { icon: "shieldCheck", text: "Certified IUL Specialist" },
  { icon: "dollar", text: "No fee to you, ever" },
  { icon: "clock", text: "Advising since 2009" },
  { icon: "pin", text: "Boca Raton, Florida" },
] as const;

const BENEFITS = [
  {
    title: "Growth",
    text: "It grows tax-advantaged, like a Roth. No cap on what you put in, and no income limit to qualify.",
    visual: <GrowthVisual />,
  },
  {
    title: "Access",
    text: "Need money for a building, a business or tuition? Borrow against it. The full balance keeps growing.",
    visual: <AccessVisual />,
  },
  {
    title: "Protection",
    text: "When the market has a bad year, your account doesn’t go backwards. Zero is the floor.",
    visual: <ProtectionVisual />,
  },
];

/* Phil (2026-12-10): three steps, and a 20-minute first call, because
   "everybody can spare 20 minutes". */
const STEPS: [string, string, string][] = [
  [
    "A 20-minute call",
    "You tell me what you have and what you want it to do. I tell you honestly if this fits.",
    "20 minutes",
  ],
  [
    "I design your plan",
    "I build it around your age, your health and your money, and run the numbers. That work is on me.",
    "No cost",
  ],
  [
    "We review it together",
    "Line by line, with your CPA if you like. Change anything, or walk away and owe nothing.",
    "About an hour",
  ],
];

const FAQ: [string, string][] = [
  [
    "I have assets. Why would I need life insurance?",
    "Fair question, and most people with assets ask it. You’re not buying this for when you die. You’re buying a place for serious money to grow, to borrow from and to stay protected. The death benefit comes along for the ride.",
  ],
  [
    "Doesn’t it get more expensive every year?",
    "The way it’s usually sold, yes. Built the other way, with as much money in and as little insurance as the tax code allows, the cost shrinks as a share of your account every year while the balance grows.",
  ],
  [
    "Can I get my money out?",
    "Yes, whenever you want. You borrow against it with no repayment schedule, and the full balance keeps earning while the loan is out. Anything you haven’t paid back is settled from the death benefit.",
  ],
  [
    "How is it taxed?",
    "You put in money you’ve already paid tax on. Pay tax on the seed, not the harvest. It grows, and you take it out as policy loans, so it comes out tax-free. No cap, no income limit, no waiting until 59½. That’s education, not tax advice, so bring your CPA in.",
  ],
  [
    "How do you get paid?",
    "Once, by the insurance company, when your policy starts. You never write me a check. And you can walk away at any step and owe nothing.",
  ],
  [
    "Who is this for?",
    "People with money they won’t need for a few years and want working harder, with less tax. Real estate investors who want to borrow their next down payment. Business owners who want their family covered and a growing account to use in the meantime.",
  ],
  [
    "Why aren’t there real numbers on this site?",
    "Because your numbers depend on you: your age, your health, how much you put in and when. I build a real illustration for every person, year by year, and we go through it together on a call.",
  ],
];

export default function Home() {
  return (
    <>
      <SiteHeader current="home" />

      <main id="top">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="section intro" aria-labelledby="hero-h">
          <div className="intro__stage">
            <picture className="intro__photo">
              <source
                media="(min-width: 1280px)"
                srcSet="/assets/img/sportfisher-wide-1440.webp 1440w, /assets/img/sportfisher-wide.webp 2300w"
                sizes="100vw"
              />
              <img
                src="/assets/img/sportfisher-hero.webp"
                srcSet="/assets/img/sportfisher-hero-1000.webp 1000w, /assets/img/sportfisher-hero.webp 1800w"
                sizes="100vw"
                width={1800}
                height={1566}
                alt="A large sport fishing yacht with a tuna tower and outriggers running along the Florida coast"
                fetchPriority="high"
                decoding="async"
                data-source="stand-in"
              />
            </picture>
            <div className="wrap intro__wrap">
              <div className="intro__copy intro__box">
                <h1 id="hero-h">
                  <Words text="Life insurance, built for" />{" "}
                  <span className="intro__accent">
                    <Words text="living." start={4} />
                  </span>
                </h1>
                <p className="intro__lead">
                  Your money grows tax-advantaged, you can borrow against it
                  anytime, and a bad market year can&rsquo;t take it backwards.
                </p>
                <div className="btn-row">
                  <a className="btn btn--primary" href="#contact">
                    {MAIN}
                    <Arrow />
                  </a>
                  <a className="btn btn--secondary" href="#process">
                    How it works
                  </a>
                </div>
                <div className="advisor">
                  {/* biome-ignore lint/performance/noImgElement: a small crop of the client's portrait */}
                  <img
                    src="/brand/phil-portrait.jpg"
                    alt=""
                    width={1000}
                    height={1600}
                    decoding="async"
                  />
                  <p>
                    <b>Phil Isan</b>
                    <span>I answer every message myself.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="wrap">
            <ul className="trust">
              {TRUST.map((t, i) => (
                <li key={t.text} style={{ "--i": i } as React.CSSProperties}>
                  <Icon name={t.icon} />
                  {t.text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Benefits ──────────────────────────────────────── */}
        <section className="section" id="benefits" aria-labelledby="benefits-h">
          <div className="wrap">
            <div className="section-intro" data-reveal="">
              <h2 id="benefits-h">Clarity, certainty and control.</h2>
              <p>What your money gets when the policy is built right.</p>
            </div>
            <ul className="cards" data-reveal="list">
              {BENEFITS.map((b, i) => (
                <li
                  key={b.title}
                  className="card-b"
                  style={{ "--i": i } as React.CSSProperties}
                >
                  {b.visual}
                  <div className="card-b__body">
                    <h3>{b.title}</h3>
                    <p>{b.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Strategies ────────────────────────────────────── */}
        <section
          className="section ground-surface"
          id="strategies"
          aria-labelledby="strategies-h"
        >
          <div className="wrap">
            <div className="section-intro" data-reveal="">
              <h2 id="strategies-h">What your money can do</h2>
              <p>One policy, several jobs. Pick the one you care about.</p>
            </div>
            <TopicCards topics={STRATEGIES} />
          </div>
        </section>

        {/* ── Protection: one chart ─────────────────────────── */}
        <section
          className="section"
          id="protection"
          aria-labelledby="protection-h"
        >
          <div className="wrap split">
            <div className="split__text" data-reveal="">
              <h2 id="protection-h">
                When the market falls, your money doesn&rsquo;t.
              </h2>
              <p>
                Take $100,000 through one bad year and one good one. The market
                drops 35%, then climbs 20%.
              </p>
              <p className="t-small muted">
                A made-up example to show the idea, not a policy illustration.
                Real policies also cap the good years.
              </p>
            </div>
            <FloorChart />
          </div>
        </section>

        {/* ── Compare your plan ─────────────────────────────── */}
        <section
          className="section ground-surface"
          id="compare"
          aria-labelledby="compare-h"
        >
          <div className="wrap">
            <div className="section-intro" data-reveal="">
              <h2 id="compare-h">Already have a plan?</h2>
              <p>See how it compares, side by side.</p>
            </div>
            <TopicCards topics={COMPARE} compact />
          </div>
        </section>

        {/* ── Meet Phil ─────────────────────────────────────── */}
        <section className="section" id="about" aria-labelledby="about-h">
          <div className="wrap split split--photo">
            <div className="portrait" data-reveal="photo">
              {/* biome-ignore lint/performance/noImgElement: the kit's plain markup */}
              <img
                src="/brand/phil-portrait.jpg"
                alt="Phil Isan, Certified IUL Specialist, President of Pinpoint Financial"
                width={1000}
                height={1600}
                loading="lazy"
                decoding="async"
                data-source="client"
                data-subject="Phil Isan"
              />
              <div className="portrait__card">
                <p>
                  <b>Phil Isan</b>
                  <span>President, Pinpoint Financial</span>
                </p>
                <span className="chip">
                  <Icon name="shieldCheck" />
                  Certified IUL Specialist
                </span>
              </div>
            </div>
            <div className="about__text" data-reveal="">
              <h2 id="about-h">Meet Phil Isan</h2>
              <blockquote className="about__quote">
                <p>
                  &ldquo;You don&rsquo;t want to buy what I&rsquo;m selling. You
                  want to buy what you need.&rdquo;
                </p>
              </blockquote>
              <p className="about__story">
                I ran businesses for twelve years before I started advising, so
                I look at money like an owner. Today I build life insurance
                policies that work for the people who own them, and I look after
                each one with you, every year.
              </p>
              <ol
                className="timeline"
                aria-label="Phil’s career"
                data-reveal="list"
              >
                {CAREER.map(([year, text], i) => (
                  <li key={year} style={{ "--i": i } as React.CSSProperties}>
                    <span className="timeline__year">{year}</span>
                    <span>{text}</span>
                  </li>
                ))}
              </ol>
              <div className="btn-row">
                <a className="btn btn--primary" href="#contact">
                  Talk to Phil
                  <Arrow />
                </a>
                <a className="about__call" href={TEL}>
                  <Icon name="phone" />
                  {PHONE}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ── How it works ──────────────────────────────────── */}
        <section
          className="section ground-surface"
          id="process"
          aria-labelledby="process-h"
        >
          <div className="wrap">
            <div className="section-intro" data-reveal="">
              <h2 id="process-h">How it works</h2>
              <p>Three steps. The first takes twenty minutes.</p>
            </div>
            <ol className="steps" data-reveal="list">
              {STEPS.map(([title, text, time], i) => (
                <li key={title} style={{ "--i": i } as React.CSSProperties}>
                  <div className="steps__top">
                    <span className="steps__num" aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className="chip">
                      <Icon name="clock" />
                      {time}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <p className="steps__after" data-reveal="">
              If you go ahead: a short application, then the insurer&rsquo;s
              review, usually one to two months. After that, I&rsquo;m with you
              every year.
            </p>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────── */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap split split--faq">
            <div className="split__text" data-reveal="">
              <h2 id="faq-h">Questions I hear every week</h2>
              <p>
                Something else on your mind? Call me at{" "}
                <a className="inline-link" href={TEL}>
                  {PHONE}
                </a>
                .
              </p>
            </div>
            <div className="qa" data-reveal="">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M3 6l5 5 5-5" />
                    </svg>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ───────────────────────────────────────── */}
        <section className="section" id="contact" aria-labelledby="contact-h">
          <div className="wrap">
            <div className="panel-cta" data-reveal="">
              {/* biome-ignore lint/performance/noImgElement: the kit's plain markup */}
              <img
                className="panel-cta__bg"
                src="/assets/img/sportfish-turquoise-1280.webp"
                srcSet="/assets/img/sportfish-turquoise-1280.webp 1280w, /assets/img/sportfish-turquoise.webp 2484w"
                sizes="100vw"
                width={2484}
                height={834}
                alt=""
                loading="lazy"
                decoding="async"
                data-source="client"
              />
              <div className="panel-cta__text">
                <h2 id="contact-h">Let&rsquo;s talk.</h2>
                <p>
                  Tell me a little about yourself. I read every message and
                  reply myself, usually within a business day.
                </p>
                <a className="panel-cta__phone" href={TEL}>
                  <Icon name="phone" />
                  Or call me at {PHONE}
                </a>
              </div>
              <form
                className="form contact__form"
                action={`mailto:${EMAIL}?subject=I%E2%80%99d%20like%20to%20learn%20more`}
                method="post"
                encType="text/plain"
                data-endpoint=""
                noValidate
              >
                <div className="field">
                  <label htmlFor="f-name">Name</label>
                  <input
                    id="f-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-describedby="f-name-err"
                  />
                  <p className="field__error" id="f-name-err" hidden>
                    Your name, so I know who I&rsquo;m writing back to.
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email</label>
                  <input
                    id="f-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    aria-describedby="f-email-err"
                  />
                  <p className="field__error" id="f-email-err" hidden>
                    An email address I can reply to, with an @ in it.
                  </p>
                </div>
                <div className="field">
                  <label htmlFor="f-phone">Phone (optional)</label>
                  <input
                    id="f-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                  />
                </div>
                {/* Phil (2026-12-10) worried a dollar-amount question would
                    turn people away; this sorts by interest instead. */}
                <div className="field">
                  <label htmlFor="f-topic">What interests you most?</label>
                  <select id="f-topic" name="topic" defaultValue="">
                    <option value="">Not sure yet</option>
                    {STRATEGIES.filter(
                      (t) => t.slug !== "what-can-go-wrong",
                    ).map((t) => (
                      <option key={t.slug}>{t.short}</option>
                    ))}
                    <option>Comparing it with my current plan</option>
                  </select>
                </div>
                <div className="btn-row field--wide">
                  <button className="btn btn--primary" type="submit">
                    {MAIN}
                  </button>
                </div>
                <output className="form__status" data-form-status="" />
              </form>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <JsonLd data={faqSchema(FAQ)} />
    </>
  );
}
