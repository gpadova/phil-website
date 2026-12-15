import { COMPARE, STRATEGIES } from "@/content/library";
import { BOOK, licenseLine, MESSAGE, SITE } from "@/lib/site";

/* The header and footer every page shares.
   Links between pages are plain <a> tags on purpose: each page is a full
   load, so the kit scripts (nav menu, hero entrance, scroll reveals) start
   fresh on every page. */

type Current =
  | "home"
  | "strategies"
  | "compare"
  | "process"
  | "about"
  | "legal";

type NavItem = {
  href: string;
  label: string;
  page?: Current;
  /* a dropdown: its links, under a one-line heading */
  menu?: {
    heading: string;
    links: { href: string; label: string; line: string }[];
  };
};

const NAV: NavItem[] = [
  {
    href: "/strategies",
    label: "Strategies",
    page: "strategies",
    menu: {
      heading: "What your money can do",
      links: STRATEGIES.map((t) => ({
        href: `/strategies/${t.slug}`,
        label: t.short,
        line: t.card,
      })),
    },
  },
  {
    href: "/compare",
    label: "Compare your plan",
    page: "compare",
    menu: {
      heading: "How it stacks up against what you have",
      links: COMPARE.map((t) => ({
        href: `/compare/${t.slug}`,
        label: t.short,
        line: t.card,
      })),
    },
  },
  { href: "/about", label: "About Phil", page: "about" },
  { href: "/#faq", label: "FAQ" },
];

function Chevron() {
  return (
    <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
      <path
        d="M3 4.5 6 7.5l3-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Arrow() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

export function SiteHeader({ current }: { current: Current }) {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">
          Skip to content
        </a>
        <a className="nav__logo" href="/" aria-label={`${SITE.name} home`}>
          {/* biome-ignore lint/performance/noImgElement: the kit's plain markup */}
          <img src={SITE.logo} alt="" width={1049} height={317} />
        </a>
        <nav className="nav__links" aria-label="Main">
          {NAV.map((n) => (
            <div className="nav__item" key={n.href}>
              <a
                className="nav__link"
                href={n.href}
                aria-current={n.page && n.page === current ? "page" : undefined}
              >
                {n.label}
                {n.menu && <Chevron />}
              </a>
              {n.menu && (
                <div className="nav__menu">
                  <div className="wrap menu-grid">
                    <p className="menu-grid__head">
                      {n.menu.heading}
                      <a className="inline-link" href={n.href}>
                        See all
                      </a>
                    </p>
                    {n.menu.links.map((l) => (
                      <a key={l.href} className="menu-link" href={l.href}>
                        {l.label}
                        <span>{l.line}</span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={SITE.booking} rel="noopener">
            Book a free call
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
  );
}

export function SiteFooter() {
  return (
    <footer className="footer footer--dark ground-inverse site-footer">
      <div className="wrap">
        <div className="site-footer__top">
          <a className="nav__logo" href="/" aria-label={`${SITE.name} home`}>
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
            <a href="/strategies">Strategies</a>
            <a href="/compare">Compare your plan</a>
            <a href="/process">How it works</a>
            <a href="/about">About Phil</a>
            <a href="/#faq">FAQ</a>
            <a href="/#contact">Contact</a>
          </nav>
          <div className="site-footer__contact">
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <a href={SITE.booking} rel="noopener">
              {BOOK}
            </a>
          </div>
        </div>
        <p className="footer__disclosure">
          Everything on this site is education, not a recommendation, and not
          tax or legal advice. Indexed universal life insurance is a life
          insurance contract; policy values depend on the funding, the crediting
          method, caps, participation rates, charges, and the carrier&rsquo;s
          terms, all of which are shown in a personalized illustration available
          on request. Loans and withdrawals reduce cash value and death benefit
          and may have tax consequences if a policy lapses or is surrendered.
          Guarantees are backed by the claims-paying ability of the issuing
          carrier. The examples on this site are hypothetical and are not a
          policy illustration. Phil Isan offers insurance only, not securities
          or investment advice. Talk to your own tax and legal advisors.
        </p>
        <div className="footer__legal">
          <span>
            &copy; {new Date().getFullYear()} {SITE.name}. {licenseLine()}.{" "}
            {SITE.city}, {SITE.regionName}.
          </span>
          <span className="footer__legal-links">
            <a href="/disclosures">Disclosures</a>
            <a href="/privacy">Privacy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}

/* A closing call to action for the inner pages (the form lives on the home page) */
export function TalkToPhil({ heading = "Want to see it with your numbers?" }) {
  return (
    <aside className="talk" aria-labelledby="talk-h">
      <h2 id="talk-h">{heading}</h2>
      <p>
        Every policy is built for one person. Tell me about yourself and
        I&rsquo;ll show you what yours could look like. No fee, no obligation.
      </p>
      <div className="btn-row">
        <a className="btn btn--primary" href={SITE.booking} rel="noopener">
          {BOOK}
          <Arrow />
        </a>
        <a className="talk__call" href="/#contact">
          {MESSAGE}
        </a>
      </div>
    </aside>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: structured data, escaped below
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
