import { notFound } from "next/navigation";
import { TopicPage } from "@/components/Topics";
import { COMPARE } from "@/content/library";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPARE.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/compare/[slug]">) {
  const { slug } = await params;
  const t = COMPARE.find((s) => s.slug === slug);
  if (!t) return {};
  return pageMeta({
    title: t.metaTitle,
    description: t.description,
    path: `/compare/${t.slug}`,
    type: "article",
  });
}

export default async function Comparison({
  params,
}: PageProps<"/compare/[slug]">) {
  const { slug } = await params;
  const t = COMPARE.find((s) => s.slug === slug);
  if (!t) notFound();
  return <TopicPage topic={t} />;
}
