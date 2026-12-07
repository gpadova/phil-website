import { FloorChart } from "@/components/Ledger";
import {
  AccessVisual,
  GrowthVisual,
  HeroCards,
  Icon,
  ProtectionVisual,
} from "@/components/Visuals";

/* Harbor look (2026-12-03), restructured 2026-12-07 to a plain advisor page:
   hero → three benefits → one chart → meet Phil → four steps → FAQ → contact.
   Each section is a heading, one sentence and one visual or control; the longer
   explanations live in the FAQ, closed until asked for. Spacing: one 8px scale
   (globals.css, --sp-*). */

const EMAIL = "phillip@planwithpinpoint.com";
const PHONE = "321-652-5057";
const TEL = `tel:+1${PHONE.replace(/-/g, "")}`;
const MAIN = "I’d like to learn more";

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

function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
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

/* From his LinkedIn; Phil to confirm before launch */
const CAREER: [string, string][] = [
  ["1997", "Runs restaurant franchises in Las Vegas"],
  ["2009", "Becomes a financial advisor at Edward Jones"],
  ["2016", "Opens his own planning practice"],
  ["2025", "Founds Pinpoint Financial"],
];

const STEPS: [string, string, string][] = [
  [
    "Talk",
    "We talk about what you have and what you want it to do.",
    "30 minutes",
  ],
  [
    "Design",
    "I build your plan and run the numbers. That part’s on me.",
    "On me",
  ],
  [
    "Review",
    "We go through it line by line. Change anything you like.",
    "1 hour",
  ],
  [
    "Start",
    "A short application, then the insurer’s review. After that, I’m with you every year.",
    "1–2 months",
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
    "People who’ve already made their money, usually a few hundred thousand dollars or more. Real estate investors who want to borrow their next down payment. Business owners who want their family covered and a growing account to use in the meantime.",
  ],
  [
    "Why aren’t there real numbers on this site?",
    "Because your numbers depend on you: your age, your health, how much you put in and when. I build a real illustration for every person, year by year, and we go through it together on a call.",
  ],
];

export default function Home() {
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top" aria-label="Pinpoint Financial">
            {/* biome-ignore lint/performance/noImgElement: the kit's plain markup */}
            <img
              src="/brand/pinpoint-financial-logo.png"
              alt=""
              width={1049}
              height={317}
            />
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#benefits">
                Benefits
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#process">
                How it works
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#faq">
                FAQ
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href="#contact">
              {MAIN}
            </a>
          </div>
          <button
            className="nav__toggle"
            type="button"
            aria-expanded="false"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ───────────────────────────────────────────── */}
        <section className="section intro" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="intro__grid">
              <div className="intro__copy">
                <h1 id="hero-h">
                  <Words text="Life insurance, built for" />{" "}
                  <span className="intro__accent">
                    <Words text="while you’re alive." start={4} />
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
              <div className="intro__visual">
                <div className="intro__photo">
                  {/* biome-ignore lint/performance/noImgElement: the kit's plain markup */}
                  <img
                    src="/assets/img/photo-f16283427-1280.webp"
                    srcSet="/assets/img/photo-f16283427-960.webp 960w, /assets/img/photo-f16283427-1280.webp 1280w, /assets/img/photo-f16283427.webp 1920w"
                    sizes="(max-width: 1023px) 100vw, 45vw"
                    width={1280}
                    height={842}
                    alt="A sport boat running across open green water off the Florida Keys"
                    fetchPriority="high"
                    decoding="async"
                    data-source="stand-in"
                  />
                </div>
                <HeroCards />
              </div>
            </div>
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

        {/* ── Protection: one chart ─────────────────────────── */}
        <section
          className="section ground-surface"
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
              <p>About three hours of your time. I do the rest.</p>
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
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────────── */}
        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap split split--faq">
            <div className="split__text" data-reveal="">
              <h2 id="faq-h">Questions I hear every week</h2>
              <p>
                Something else on your mind? Call me at{" "}
                <a className="link" href={TEL}>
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
                src="/assets/img/photo-f57019834-960.webp"
                srcSet="/assets/img/photo-f57019834-960.webp 960w, /assets/img/photo-f57019834.webp 1280w"
                sizes="100vw"
                width={1280}
                height={962}
                alt=""
                loading="lazy"
                decoding="async"
                data-source="stand-in"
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
                <div className="field">
                  <label htmlFor="f-range">
                    Amount you&rsquo;re considering
                  </label>
                  <select id="f-range" name="range" defaultValue="">
                    <option value="">Not sure yet</option>
                    <option>Under $250,000</option>
                    <option>$250,000 to $500,000</option>
                    <option>$500,000 to $1,000,000</option>
                    <option>Over $1,000,000</option>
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

      {/* ── Footer ─────────────────────────────────────────── */}
      <footer className="footer footer--dark ground-inverse site-footer">
        <div className="wrap">
          <div className="site-footer__top">
            <a
              className="nav__logo"
              href="#top"
              aria-label="Pinpoint Financial"
            >
              {/* biome-ignore lint/performance/noImgElement: the kit's plain markup */}
              <img
                className="brand-logo"
                src="/brand/pinpoint-financial-logo-white.png"
                alt=""
                width={1049}
                height={317}
              />
            </a>
            <nav className="site-footer__links" aria-label="Footer">
              <a href="#benefits">Benefits</a>
              <a href="#process">How it works</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="site-footer__contact">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={TEL}>{PHONE}</a>
            </div>
          </div>
          <p className="footer__disclosure">
            Everything on this page is education, not a recommendation, and not
            tax or legal advice. Indexed universal life insurance is a life
            insurance contract; policy values depend on the funding, the
            crediting method, caps, participation rates, charges, and the
            carrier&rsquo;s terms, all of which are shown in a personalized
            illustration available on request. Loans and withdrawals reduce cash
            value and death benefit and may have tax consequences if a policy
            lapses or is surrendered. Guarantees are backed by the claims-paying
            ability of the issuing carrier. The examples on this page are
            hypothetical and are not a policy illustration. Talk to your own tax
            and legal advisors.
          </p>
          <div className="footer__legal">
            <span>
              &copy; 2026 Pinpoint Financial. Licensed life insurance agent,
              Florida.
            </span>
            <span className="credits">
              Photographs via Wikimedia Commons: EdoDodo (CC BY-SA 3.0),
              cogdogblog (CC0)
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
