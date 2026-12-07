import type { Metadata, Viewport } from "next";
import { KitScripts } from "@/components/KitScripts";
import { Motion } from "@/components/Motion";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://planwithpinpoint.com"),
  title: "Pinpoint Financial: properly built IUL for people with serious money",
  description:
    "Phil Isan designs properly structured, max-funded Indexed Universal Life policies for people with serious money: tax-advantaged growth, access to your money while it keeps growing, and a floor under every down year. No fee to you, ever.",
  openGraph: {
    title: "Pinpoint Financial",
    description:
      "Serious money, growing tax-advantaged, that you can still use, and that doesn't go down when the market does.",
    url: "https://planwithpinpoint.com",
    siteName: "Pinpoint Financial",
    locale: "en_US",
    type: "website",
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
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
   from Phil's own colours (navy #0b1a4a, royal blue #1338be). */
const PALETTE = `:root {
  --p-bg: #ffffff; --p-surface: #f2f4f8; --p-ink: #0b1a4a; --p-muted: #5c6c8d;
  --p-accent: #1338be; --p-accent-ink: #ffffff; --p-action: #1338be; --p-action-ink: #ffffff;
  --p-inv-bg: #0b1a4a; --p-inv-surface: #182956; --p-inv-ink: #ffffff; --p-inv-muted: #98a2b8;
  --p-inv-accent: #ffffff; --p-inv-accent-ink: #0b1a4a; --p-inv-action: #ffffff; --p-inv-action-ink: #0b1a4a;
  --font-display: "Newsreader", Georgia, serif;
  --font-text: "Hanken Grotesk", system-ui, sans-serif;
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
      data-type="service"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin=""
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..700&family=Hanken+Grotesk:wght@400..600&display=swap"
          rel="stylesheet"
        />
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
      </body>
    </html>
  );
}
