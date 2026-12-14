import { TopicIndex } from "@/components/Topics";
import { COMPARE } from "@/content/library";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Compare your plan: 401(k), Roth, term, the market and more",
  description:
    "How a properly structured, max-funded IUL compares with a 401(k) or IRA, a Roth IRA, buying term and investing the difference, the stock market, savings and CDs, and paying off your mortgage.",
  path: "/compare",
});

/* The four things any home for serious money should be scored on (the
   book's framework, in Phil's words). Every table below follows them. */
const TESTS = [
  {
    icon: "lockOpen",
    title: "Can you reach it?",
    text: "When you need it, without a penalty.",
  },
  {
    icon: "shield",
    title: "Is it safe?",
    text: "From market losses and from the institution failing.",
  },
  {
    icon: "trendUp",
    title: "Does it grow?",
    text: "Enough to stay ahead of inflation.",
  },
  {
    icon: "percent",
    title: "How is it taxed?",
    text: "Going in, while it grows, and coming out.",
  },
] as const;

export default function Compare() {
  return (
    <TopicIndex
      kind="compare"
      title="Compare your plan"
      lead="You already have a plan. Here’s how it stacks up, side by side, on taxes, access and risk."
      topics={COMPARE}
      tests={TESTS}
    />
  );
}
