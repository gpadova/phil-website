import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Newsreader } from "next/font/google";
import { KitScripts } from "@/components/KitScripts";
import { Motion } from "@/components/Motion";
import { JsonLd } from "@/components/SiteChrome";
import { siteGraph } from "@/lib/schema";
import { PHIL, SITE } from "@/lib/site";
import "./globals.css";

const display = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-newsreader",
  display: "swap",
});
const text = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

/* Search Console and Bing Webmaster Tools verification: set these in the
   host's environment once the accounts exist. */
const verification: Metadata["verification"] = {
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : {}),
  ...(process.env.BING_SITE_VERIFICATION
    ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `IUL specialist in ${SITE.city}, ${SITE.regionName} | ${SITE.name}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: PHIL.name, url: "/about" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: SITE.name,
    description:
      "Serious money, growing tax-advantaged, that you can still use, and that doesn't go down when the market does.",
    url: "/",
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  verification,
  other: {
    "site-kind": "other",
    "page-type": "service",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

/* The page system (public/assets, from the design-taste-frontend kit):
   its stylesheets in the kit's order, then the palette start.mjs printed
   from Phil's own colours (navy #0b1a4a, royal blue #1338be). The fonts
   are self-hosted by next/font and reach the kit through these variables. */
const PALETTE = `:root {
  --p-bg: #ffffff; --p-surface: #f2f4f8; --p-ink: #0b1a4a; --p-muted: #5c6c8d;
  --p-accent: #1338be; --p-accent-ink: #ffffff; --p-action: #1338be; --p-action-ink: #ffffff;
  --p-inv-bg: #0b1a4a; --p-inv-surface: #182956; --p-inv-ink: #ffffff; --p-inv-muted: #98a2b8;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #0b1a4a; --p-inv-action: #ffffff; --p-inv-action-ink: #0b1a4a;
  --font-display: var(--font-newsreader), Georgia, serif;
  --font-text: var(--font-hanken), system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.018em;
  --display-tracking-xl: -0.025em;
  --ly-scale: 1.06;
}`;

const ENTER =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);" +
  /* the page's own motion: [data-reveal] hides only under this class */
  "document.documentElement.classList.add('has-motion');" +
  /* if Motion.tsx never runs, show everything */
  "setTimeout(()=>{const h=document.documentElement;if(!h.classList.contains('motion-ready'))h.classList.remove('has-motion')},8000)";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${text.variable}`}
      data-type="service"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/backgrounds/backgrounds.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static palette */}
        <style dangerouslySetInnerHTML={{ __html: PALETTE }} />
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: the kit's entrance guard, before first paint */}
        <script dangerouslySetInnerHTML={{ __html: ENTER }} />
      </head>
      <body>
        {children}
        <KitScripts />
        <Motion />
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
