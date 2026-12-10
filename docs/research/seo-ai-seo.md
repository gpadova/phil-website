# SEO and AI SEO plan: Pinpoint Financial (Phil Isan)

Researched 2026-12-07. Part 1 is what matters most for search and AI-answer visibility for a life insurance / IUL advisor, in priority order, checked against the current site. Part 2 is the gaps only Phil can close, phrased as email questions.

Most AI-search numbers below come from SEO vendor studies (Ahrefs, BrightEdge, Profound, Whitespark). They disagree with each other on exact figures, so read them as direction, not fact. Sources are at the bottom.

---

## The situation in one paragraph

Life insurance is a "Your Money or Your Life" (YMYL) topic, so Google holds it to its strictest trust bar, and AI answers on finance lean on institutions (NerdWallet, Investopedia, carriers, regulators) and video. IUL is also a contested topic right now: lawsuits over rosy illustrations (Kyle Busch v. Pacific Life, cost-of-insurance suits) and NAIC debate over illustration rules mean AI answers tend to frame IUL with warnings. A one-page site from an unknown agent will not out-rank NerdWallet on "what is IUL". Phil can win three things: **his own name and brand**, **local intent** ("IUL advisor Boca Raton", "life insurance agent near me"), and **specific long-tail questions** his audience asks (IUL for real estate investors, max-funded IUL, policy loans, reviewing an old policy). AI SEO adds a fourth: being the advisor ChatGPT, Gemini and Perplexity name when asked "who in South Florida designs IULs", which depends mostly on consistent identity, reviews and mentions on other sites.

## Where the site stands today

| Item | Status |
|---|---|
| Server-rendered HTML (Next.js) | Good: crawlers and AI bots can read everything |
| `<title>` and meta description | Present, mention IUL |
| H1 | "Life insurance, built for while you're alive": no IUL, no place |
| Headings, alt text, FAQ in HTML | Good |
| Open Graph image | **Broken**: `layout.tsx` points to `/share.jpg`, which does not exist |
| `robots.txt`, `sitemap.xml`, canonical | Missing |
| Structured data (JSON-LD) | None |
| Pages | One. No About, no articles, no privacy or terms pages |
| License number, NPN, licensed states | Not shown (footer says "Licensed life insurance agent, Florida") |
| Google Search Console, Bing Webmaster Tools, analytics | Not set up |
| Fonts | Loaded from Google Fonts at runtime (`next/font` would be faster) |
| Live domain | planwithpinpoint.com still serves the old white-label site under the legacy name |

---

## Part 1: what to do, in priority order

### 1. One identity everywhere (biggest lever for AI SEO)

AI systems build a picture of "who is Phil Isan / Pinpoint Financial" from every mention they find. Today they find two brands (Pinpoint Planning & Strategic Consulting vs PinPoint Financial), two domains (planwithpinpoint.com, pinpointfinancial.us), four job titles, three emails, and a LinkedIn company page that still pitches CPAs. Conflicting signals get a business left out of AI recommendations or described wrongly.

Actions:
- Pick **one domain**. 301-redirect the other domain (and every old URL) to it.
- One name ("Pinpoint Financial" or "PinPoint Financial": pick the casing), one title ("President, Pinpoint Financial"), one phone, one email, one service area.
- Update LinkedIn (headline, company overview, experience entry), Facebook, Instagram, Calendly, the GoHighLevel funnel `<title>`, and the Florida DFS licensee record so they all match the site word for word.
- Retire or rebrand the old legacy pages (pinpointfinancial.us/site mirror, legal pages with placeholders).

### 2. Trust signals Google and AI look for on YMYL pages (E-E-A-T)

- **A real "About Phil" page**: photo, career (Edward Jones 2009, own practice 2016, Pinpoint 2025), Florida license number and NPN with a link to the DFS Licensee Search (licenseesearch.fldfs.com), licensed states, credentials and who issued them, education, how he is paid.
- **Byline on every article** ("By Phil Isan, licensed life agent, FL #…") with "Last reviewed" dates.
- **Proper legal pages**: privacy policy (the contact form collects personal data), terms, full disclosures page.
- **Balanced content.** Google's rater guidelines and AI models both reward content that states the risks. A page on "When IUL is the wrong choice" (caps, participation rates, cost of insurance, lapse risk, loan risk, why illustrations aren't guarantees) is the single most credible page Phil could publish, and it fits his own line: "you don't want to buy what I'm selling".

### 3. More than one page

A single page can rank for his name and maybe one phrase. Every other query needs its own page. Build a "Learn" section from his own content pillars, the three objections and the FAQ. Suggested first pages, each answering one question:

| Page | Search intent it targets |
|---|---|
| IUL advisor in Boca Raton (the home page, retitled) | local, brand |
| What a max-funded IUL is and how it's built | "max funded IUL", "overfunded IUL" |
| How policy loans work (and their risks) | "IUL loans", "borrow from life insurance" |
| IUL for real estate investors | his best case-study profile |
| IUL for business owners (key person, succession) | his second profile |
| IUL vs 401(k) / Roth IRA | very high-volume comparison |
| IUL vs whole life (and "infinite banking") | contested, high-interest |
| When IUL is the wrong choice | trust, AI citations |
| Get a second opinion on a policy you already own | his LinkedIn "policy audit" offer; strong local intent |
| How I get paid | trust |

How to write each page for both Google and AI answers:
- Answer the question in the first 40-60 words, plainly, then go deeper.
- Question-shaped headings (H2/H3) that match how people ask.
- Concrete, sourced facts (IRS contribution limits, IRC §7702, §72(e), §101(a)). The Princeton GEO study found adding citations, statistics and expert quotes raised visibility in AI answers by up to ~40%.
- A short video of Phil answering the same question, with the transcript on the page.
- No carrier illustration numbers (compliance rule already in PRODUCT.md).

This fits the "less text" rule for the home page: the home page stays short; depth lives on the Learn pages.

### 4. Technical basics (all things we can do in code)

- `robots.txt` that allows Googlebot, Bingbot, **OAI-SearchBot** (ChatGPT search: blocking it removes the site from ChatGPT answers), PerplexityBot, ClaudeBot and Google-Extended. Blocking GPTBot (training) is optional and does not affect ChatGPT search.
- `sitemap.xml`, canonical URLs, fix the missing Open Graph image.
- **JSON-LD**: `Organization`/`InsuranceAgency` (name, logo, phone, area served, `sameAs` to LinkedIn, Facebook, Instagram, YouTube), `Person` for Phil (`jobTitle`, `hasCredential` for the license, `worksFor`, `sameAs`), `WebSite`, and `FAQPage`. Note: Google stopped showing FAQ rich results on May 7, 2026, but the markup is still valid and still helps machines read the page.
- Core Web Vitals on mobile: self-host fonts with `next/font`, check the hero image weight and the number of kit stylesheets.
- `llms.txt`: optional. Ahrefs found 97% of these files are never requested, and Google says it has no effect on rankings. Ten minutes of work, low priority.
- Register the site in **Google Search Console** and **Bing Webmaster Tools** (ChatGPT search draws heavily on Bing's index), submit the sitemap, and use IndexNow for Bing.

### 5. Local search: Google Business Profile and reviews

For "life insurance agent near me" and "IUL Boca Raton", the map pack and the Google Business Profile do most of the work, and AI assistants use the same profile data and reviews when recommending local advisors.

- Claim or create the profile. If Phil works from home and meets clients at theirs or online, it must be a **service-area business** with the address hidden (Google does not allow virtual offices unless staffed). Service area: up to 20 cities, within about 2 hours' drive.
- Categories such as "Life insurance agency" or "Insurance agency" (choose the closest match in the profile editor), services list, photos of Phil, Q&A, a weekly post.
- Same profile on Bing Places and Apple Business Connect.
- **Reviews**: Whitespark's 2026 survey ranks reviews among the top factors for both map rankings and AI recommendations. Florida's advertising rule (69O-150.110) requires testimonials used in advertising to be genuine, current and accurately reproduced, so showing reviews on the site needs a compliance check (see questions).

### 6. Mentions on other sites (what AI actually cites)

AI answers often cite pages that don't rank in Google's top 10 (Ahrefs: only 38% of AI Overview citations were top-10 pages in March 2026). The most-cited sources are YouTube, Reddit, Wikipedia and trusted publishers.

- **YouTube**: the most-cited domain in Google AI Overviews and AI Mode (much less so in ChatGPT). Cited videos are often recent and low-view; long-form educational videos with chapters, captions and clear titles do best. Phil's planned long-form video is the right raw material: publish the long version on YouTube, cut the shorts from it, embed each video on its matching Learn page.
- Local press, podcasts, guest articles, association listings (NAIFA, Boca Chamber), interviews: each consistent mention strengthens the entity.
- LinkedIn articles under his name, republishing his Learn pages in short form.

### 7. Measure it

- Search Console and Bing Webmaster Tools: queries, clicks, indexing errors.
- Analytics with referrers from chatgpt.com, perplexity.ai, gemini.google.com, copilot.microsoft.com.
- A monthly manual check: ask ChatGPT, Gemini, Perplexity and Google AI Mode 10 fixed questions ("who designs max-funded IULs in Boca Raton", "is IUL a good idea for a real estate investor", "Phil Isan Pinpoint Financial") and log whether Phil appears and what is said.

### Compliance runs through all of it

Florida rule 69O-150 governs life insurance advertising, including websites: content must be complete and clear enough not to mislead (69O-150.105), indexed and other non-guaranteed products have extra requirements (69O-150.106 for indeterminate-value contracts; to be confirmed for IUL), and testimonials must be genuine and current (69O-150.110). Carriers and IMOs often require pre-approval of anything that names their product. Every new page and video should have one approval path before it goes live. Check the current rule text on flrules.org before relying on it.

---

## Part 2: gaps to close with Phil

These are the facts we can't find or decide ourselves. The email version is shorter; this is the full list with why each matters.

| # | Question | Why it matters |
|---|---|---|
| 1 | Florida license number, NPN, license types, and every state he's licensed in | Trust signals, footer, schema, About page |
| 2 | Is he still securities-registered (IAR, Series 65/7) or insurance-only? Any broker-dealer or RIA affiliation? | Changes which advertising rules apply (FINRA/SEC marketing rule vs insurance only) and the required disclosures |
| 3 | Who issued "Certified IUL Specialist"? Any other designations? OK to show University of Florida? | Credentials must be verifiable |
| 4 | Exact legal business name and casing (PinPoint Financial LLC?) | One identity everywhere |
| 5 | Which domain to keep: planwithpinpoint.com or pinpointfinancial.us? Logins for Hostinger (DNS) and the GoHighLevel funnel | Redirects, launch |
| 6 | Does he see clients at an office (address, staffed hours) or from home/online? Which cities and states does he serve? | Google Business Profile type, service area, local pages |
| 7 | Does a Google Business Profile already exist? Who has access? | Claim vs create |
| 8 | Does he work through an IMO/BGA with an advertising compliance team? Which carriers is he appointed with, and do they require pre-approval of web pages, videos or posts? | Approval path for every new page |
| 9 | Can we publish hypothetical worked examples (clearly labelled, not illustrations)? | Shapes the Learn pages |
| 10 | Can we ask clients for Google reviews and show them on the site? | Reviews are a top local and AI factor; testimonial rules |
| 11 | Any complaints or disciplinary history on his record? | AI and prospects will find it; better to know first |
| 12 | Will he review and approve articles written for him under his name? Turnaround? | Bylined content is the core of E-E-A-T |
| 13 | Video plan: how often can he record long-form, and is there a YouTube channel? | YouTube is the most-cited source in Google's AI answers |
| 14 | Press, podcasts, talks, associations, awards, client seminars? | Third-party mentions feed AI answers |
| 15 | The questions prospects ask him most, in their words | Page topics and headings |
| 16 | Which niches to lead with: real estate investors, business owners, retirees, policy reviews? Spanish or Portuguese speakers? | Page priorities, language versions |
| 17 | OK to update LinkedIn (headline, company overview, old experience entry) and the other social bios to match? Who has the logins? | Removes the legacy name from the web |
| 18 | Does he want a "second opinion on your existing policy" offer on the site? | Strong local search intent, his LinkedIn already offers it |

Already open before this research (still needed): legacy social post removal, licence for the hero video still, his own video footage, Calendly confirmation, OK on "Advising since 2009" and the quote.

---

## Sources

- AI Overviews citation behaviour: [Keywords Everywhere AI Overviews tracker](https://keywordseverywhere.com/news/ai-overviews/), [Wikipedia: AI Overviews](https://en.wikipedia.org/wiki/AI_Overviews), [Series X: how to get cited in Google AI search](https://www.seriesxmarketing.com/blog/how-to-get-cited-in-google-ai-search/)
- Finance and YMYL in AI answers: [BrightEdge: Google YMYL finance AI Overviews](https://help.brightedge.com/resources/weekly-ai-search-insights/google-ymyl-finance-ai-overviews), [SE Ranking: AI Overviews and YMYL](https://seranking.com/blog/ai-overviews-and-ymyl-topics-research/), [iPullRank: E-E-A-T and YMYL in AI search](https://ipullrank.com/eeat-ymyl-ai-search), [Search Engine Land: YMYL guide](https://searchengineland.com/guides/ymyl), [InsuranceNewsNet: E-E-A-T basics](https://insurancenewsnet.com/innarticle/seo-basics-what-is-google-e-e-a-t-and-how-to-use-it)
- LLM citation sources: [cloro: LLM citations study](https://cloro.dev/blog/llm-citations/), [LLM Authority Index: Perplexity high-stakes decisions](https://llmauthorityindex.com/resources/research/top-100-most-cited-websites-perplexity-high-stakes-consumer-decisions), [LLM Authority Index: Reddit in ChatGPT finance](https://llmauthorityindex.com/resources/research/reddit-citation-trends-chatgpt-investing-retirement-mortgage-financial-high-stakes-consumer-decisions)
- YouTube in AI answers: [Profound](https://www.tryprofound.com/blog/youtube-is-the-most-cited-domain-in-google-ai-overviews-and-ai-mode), [WebFX](https://www.webfx.com/blog/ai/youtube-ai-citations/), [MediaPost](https://www.mediapost.com/publications/article/409545/youtube-dominates-ai-search-cited-200x-more-than.html)
- ChatGPT search and crawlers: [OpenAI bots documentation](https://developers.openai.com/docs/gptbot), [HubSpot: getting indexed by ChatGPT](https://blog.hubspot.com/marketing/how-to-get-indexed-by-chatgpt)
- llms.txt: [Ahrefs: 97% of llms.txt files never read](https://ahrefs.com/blog/llmstxt-study/)
- FAQ rich results ended: [Search Engine Land](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957), [SE Roundtable](https://www.seroundtable.com/google-drops-faq-rich-results-41298.html)
- Structured data: [schema.org hasCredential](https://www.schema.org/hasCredential), [schema.org Organization](https://schema.org/Organization)
- Local: [Google Business Profile guidelines](https://support.google.com/business/answer/3038177), [Google: service areas](https://support.google.com/business/answer/9157481), [Whitespark Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/), [FMG: GBP for financial advisors](https://fmgsuite.com/insights/your-google-business-profile-is-now-your-marketing-infrastructure-a-guide-for-financial-advisors/)
- Florida advertising rules: [69O-150.105](https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-69O-150-105), [69O-150.106](https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-69O-150-106), [69O-150.110](https://www.law.cornell.edu/regulations/florida/Fla-Admin-Code-Ann-R-69O-150-110), [DFS licensee search FAQ](https://myfloridacfo.com/division/agents/licensee-search-faq)
- IUL controversy and competition: [InsuranceNewsNet: IUL lawsuits 2025](https://insurancenewsnet.com/innarticle/top-5-life-insurance-stories-iul-takes-center-stage-as-lawsuits-pile-up), [Financial Planning: Busch case](https://www.financial-planning.com/news/nascar-champ-kyle-buschs-case-slams-iul-insurance), [InsuranceNewsNet: NAIC illustrations](https://insurancenewsnet.com/innarticle/industry-experts-warn-naic-fix-flawed-iul-illustrations-now), [NerdWallet IUL guide](https://www.nerdwallet.com/article/insurance/indexed-universal-life-insurance)
