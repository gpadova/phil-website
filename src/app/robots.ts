import type { MetadataRoute } from "next";
import { abs } from "@/lib/site";

/* Everyone may crawl everything. The AI crawlers are named so the choice is
   explicit: OAI-SearchBot puts the site in ChatGPT search, PerplexityBot in
   Perplexity, Claude-SearchBot in Claude, Google-Extended in Gemini; GPTBot
   and ClaudeBot are the training crawlers. Blocking a search bot removes the
   site from that tool's answers. */
const AI_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
  "Bingbot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_BOTS, allow: "/" },
    ],
    sitemap: abs("/sitemap.xml"),
  };
}
