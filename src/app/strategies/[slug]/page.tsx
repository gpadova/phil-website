import { notFound } from "next/navigation";
import { TopicPage } from "@/components/Topics";
import { STRATEGIES } from "@/content/library";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return STRATEGIES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/strategies/[slug]">) {
  const { slug } = await params;
  const t = STRATEGIES.find((s) => s.slug === slug);
  if (!t) return {};
  return pageMeta({
    title: t.metaTitle,
    description: t.description,
    path: `/strategies/${t.slug}`,
    type: "article",
  });
}

export default async function Strategy({
  params,
}: PageProps<"/strategies/[slug]">) {
  const { slug } = await params;
  const t = STRATEGIES.find((s) => s.slug === slug);
  if (!t) notFound();
  return <TopicPage topic={t} />;
}
