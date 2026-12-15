import {
  JsonLd,
  SiteFooter,
  SiteHeader,
  TalkToPhil,
} from "@/components/SiteChrome";
import { Icon } from "@/components/Visuals";
import { pageMeta } from "@/lib/meta";
import { breadcrumbs } from "@/lib/schema";

/* The full process, for prospects who want every step (Phil, 2026-12-15).
   The names and the wording are our own: keep it that way. Phil still has to
   check the wording. The home page keeps its three-step version. */

export const metadata = pageMeta({
  title: "How it works: the 8 steps, from first call to yearly review",
  description:
    "What happens when you work with Phil Isan on an Indexed Universal Life policy, step by step: the first 20-minute call, the design, the application, and a review every year.",
  path: "/process",
});

const STEPS: [title: string, text: string, time: string][] = [
  [
    "See if it fits",
    "A short call. You ask what you want to ask, and I tell you honestly if this is for you.",
    "20 minutes",
  ],
  [
    "Your full picture",
    "Our first real meeting. What you have today, what you owe in tax, and what you want it all to do.",
    "Meeting 1",
  ],
  [
    "I design your options",
    "I build them around your age, your health and your money. This part is my work, not yours.",
    "No cost",
  ],
  [
    "We go through the numbers",
    "Your own illustration, year by year, in plain English. Bring your CPA if you like.",
    "About an hour",
  ],
  [
    "We adjust it",
    "Change the funding, the timing or the design until it’s right. Or walk away and owe nothing.",
    "Your pace",
  ],
  [
    "You apply",
    "I prepare the paperwork and you sign. Then the insurance company reviews your application.",
    "1 to 2 months",
  ],
  [
    "Your policy starts",
    "Your money goes straight to the insurance company. You never write me a check.",
    "Once approved",
  ],
  [
    "We review it every year",
    "We check how it’s doing against the plan and change what needs changing, for as long as you own it.",
    "Every year",
  ],
];

export default function Process() {
  return (
    <>
      <SiteHeader current="process" />
      <main id="top" className="page">
        <section className="section" aria-labelledby="process-h">
          <div className="wrap">
            <div className="section-intro">
              <p className="crumbs">
                <a href="/">Home</a> / How it works
              </p>
              <h1 id="process-h">Eight steps, start to finish</h1>
              <p>You can stop at any step before your policy starts.</p>
            </div>
            <ol className="steps steps--eight" data-reveal="list">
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
                  <h2>{title}</h2>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="section" aria-label="Talk to Phil">
          <div className="wrap prose">
            <TalkToPhil heading="Step one takes twenty minutes." />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd
        data={breadcrumbs([
          ["Home", "/"],
          ["How it works", "/process"],
        ])}
      />
    </>
  );
}
