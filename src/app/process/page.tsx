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
   The Transformer step names and wording are used with permission, lightly
   edited into Phil's voice; keep the trademark line under the cards. The
   home page keeps its three-step version. */

export const metadata = pageMeta({
  title: "How it works: the 8 steps, from first call to yearly review",
  description:
    "What happens when you work with Phil Isan on an Indexed Universal Life policy, step by step: the first 30-minute call, the design, the application, and a review every year.",
  path: "/process",
});

const STEPS: [name: string, text: string, time: string][] = [
  [
    "The Enlightenment Experience",
    "Explore how to maximize your assets, reduce your taxes and increase your net spendable income during retirement.",
    "30-minute call",
  ],
  [
    "The True Wealth Discovery",
    "What is your ideal financial future? In our first session we look at where you are today and where you want to be.",
    "Meeting 1",
  ],
  [
    "The Strategic Design",
    "I prepare several strategic options to help you reach your own retirement goals.",
    "No cost",
  ],
  [
    "The Success Formula",
    "We go through proposals and personalized illustrations, built around your objectives and goals.",
    "About an hour",
  ],
  [
    "The Refinement Process",
    "We work together to explore and finalize the strategies, the products and the vision.",
    "Your pace",
  ],
  [
    "The Action Blueprint",
    "We start the paperwork and the underwriting, and I coordinate with the insurance companies recommended for your strategy.",
    "1 to 2 months",
  ],
  [
    "The Implementation Experience",
    "Once you’re approved, your funds go directly to the insurance company. No check or payment is ever made to me.",
    "Once approved",
  ],
  [
    "The Accountability Factor",
    "On each anniversary of your plan we meet to see how your Action Blueprint is doing, and make any adjustments it needs.",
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
              <h1 id="process-h">The Transformer&trade; process</h1>
              <p>
                Eight steps, start to finish. You can stop at any point before
                your policy starts.
              </p>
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
                  <h2>
                    {title}
                    <sup>&trade;</sup>
                  </h2>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
            <p className="steps__after t-small">
              Transformer and the step names are trademarks of their owner, used
              with permission.
            </p>
          </div>
        </section>
        <section className="section" aria-label="Talk to Phil">
          <div className="wrap prose">
            <TalkToPhil heading="Step one takes thirty minutes." />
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
