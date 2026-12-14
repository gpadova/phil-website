import { TopicIndex } from "@/components/Topics";
import { STRATEGIES } from "@/content/library";
import { pageMeta } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const metadata = pageMeta({
  title: "Strategies: what a max-funded IUL can do",
  description: `Tax-free retirement income, growth with a floor, capital for real estate and business, and a tax-free legacy. How a properly structured IUL does each, explained by an IUL specialist in ${SITE.city}.`,
  path: "/strategies",
});

export default function Strategies() {
  return (
    <TopicIndex
      kind="strategies"
      title="What your money can do"
      lead="One policy, built right, can do several jobs at once. Pick the one you care about most."
      topics={STRATEGIES}
    />
  );
}
