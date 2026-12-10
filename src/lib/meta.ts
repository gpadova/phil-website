import type { Metadata } from "next";
import { SITE } from "@/lib/site";

/* Metadata for an inner page. Child pages replace the layout's openGraph
   and alternates objects whole, so each page sets its own canonical URL and
   share card here. `index: false` keeps a draft out of search. */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
  index = true,
  published,
  updated,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
  index?: boolean;
  published?: string;
  updated?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: "en_US",
      type,
      images: [
        {
          url: "/opengraph-image.jpg",
          width: 1200,
          height: 630,
          alt: `${SITE.name}: a sport fishing yacht running off the Florida coast`,
        },
      ],
      ...(type === "article"
        ? {
            publishedTime: published,
            modifiedTime: updated,
            authors: ["/about"],
          }
        : {}),
    },
    robots: index
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}
