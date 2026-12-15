import type { IconName } from "@/components/Visuals";

/* The Strategies and Compare pages (2026-12-14).

   Source: Phil's 2026-12-10 call. He wants what he likes on LASER Financial's
   site: an "Our strategies" menu and a "Compare your plan" menu, one page
   per idea, with numbered points you open one at a time ("Tax saving 1, 2,
   3"). The ideas come from the book he sent, The LASER Fund (Andrew, 2024),
   rewritten in his own plain voice. Nothing is quoted, and the book's
   trademarked name is not used.

   Compliance (PRODUCT.md): concepts only. No illustration figures, no
   historical IUL returns, no client results, no projections. General tax
   rules (59½, the 10% penalty, required withdrawals, the ten-year rule for
   inherited IRAs) are public facts and may appear. Phil is insurance-only,
   so nothing here advises on securities: the investment pages compare
   features, they don't tell anyone to sell anything.

   Phil to read and approve every page before launch. */

export type Topic = {
  slug: string;
  kind: "strategies" | "compare";
  /* the menu and card label */
  short: string;
  /* one line under the label on cards and in the menus */
  card: string;
  icon: IconName;
  /* the page's h1 */
  title: string;
  metaTitle: string;
  description: string;
  /* one or two sentences under the h1 */
  lead: string;
  /* compare pages: their plan against a max-funded IUL */
  table?: {
    them: string;
    intro: string;
    rows: [string, string, string][];
  };
  /* the numbered accordion ("Tax saving 1", "Tax saving 2"...) */
  points: {
    heading: string;
    intro: string;
    label: string;
    items: [string, string][];
  };
  faq: [string, string][];
  /* slugs from either list */
  related: string[];
};

export const KIND_LABEL: Record<Topic["kind"], string> = {
  strategies: "Strategies",
  compare: "Compare your plan",
};

/* A row that reads the same on most compare tables */
const OURS = {
  out: "Through policy loans, tax-free",
  limit: "No yearly IRS dollar limit; the policy’s design sets it",
  early: "Borrow anytime, no penalty",
  down: "Index credit can’t go below zero",
  death: "Passes to your family income-tax-free",
};

export const STRATEGIES: Topic[] = [
  {
    slug: "tax-free-retirement",
    kind: "strategies",
    short: "Tax-free retirement income",
    card: "Pay tax on the seed, not the harvest.",
    icon: "percent",
    title: "Tax-free retirement income",
    metaTitle: "Tax-free retirement income with a max-funded IUL",
    description:
      "How a properly structured IUL can pay you retirement income you don’t pay income tax on. Four tax savings, explained plainly by Phil Isan, IUL specialist in Boca Raton, Florida.",
    lead: "Most retirement plans let you skip the tax today and pay it later, on a bigger pile, at whatever rates apply then. This works the other way around.",
    points: {
      heading: "Four tax savings",
      intro: "How the tax code treats a policy that’s built and funded right.",
      label: "Tax saving",
      items: [
        [
          "You pay tax on the seed, not the harvest",
          "The money you put in has already been taxed. That’s the small bill. A 401(k) skips it and hands you the big one later, on every dollar that grew.",
        ],
        [
          "You take income out tax-free",
          "In retirement you draw income as policy loans. Under current law a loan isn’t income, so it isn’t taxed, as long as the policy stays in force. It also doesn’t count toward the income that makes your Social Security taxable.",
        ],
        [
          "It grows without a yearly tax bill",
          "While the money is in the policy, the growth isn’t taxed. No 1099s, no capital gains. The whole balance keeps compounding.",
        ],
        [
          "What’s left passes on income-tax-free",
          "When you die, the death benefit goes to your family free of income tax. Any loans are paid off from it first. The rest is theirs.",
        ],
      ],
    },
    faq: [
      [
        "Is the income really tax-free?",
        "It comes out as policy loans, and the tax code doesn’t treat a loan as income while the policy stays in force and isn’t a modified endowment contract. That’s why the design matters: built wrong, the advantage goes away. Bring your CPA to the review.",
      ],
      [
        "Why might my taxes be higher in retirement?",
        "No one knows future rates. What’s certain is that the deductions you have today, the mortgage interest, the kids, the 401(k) contributions, are mostly gone by then. More of your income shows up as taxable just when you need it most.",
      ],
      [
        "Can’t I just use a Roth IRA?",
        "A Roth is a good tool with tight limits: small yearly contributions, income cutoffs, rules before 59½. A policy has none of those. Plenty of people use both.",
      ],
      [
        "When should I start?",
        "Early. A policy is funded over several years to stay inside the tax rules, and the growth needs time after that. The sooner it starts filling, the more it can do.",
      ],
      [
        "Why haven’t I heard of this before?",
        "Most advisors offer what their firm sells, and these policies take real design work plus years of yearly reviews. The tax rules behind them aren’t new; they date back to the 1980s.",
      ],
    ],
    related: ["iras-and-401ks", "roth-iras", "legacy"],
  },
  {
    slug: "growth-and-protection",
    kind: "strategies",
    short: "Growth with a floor",
    card: "Earn when the market rises. Lose nothing to it when it falls.",
    icon: "shield",
    title: "Growth with a floor under it",
    metaTitle: "How indexing works: growth with a floor of zero",
    description:
      "How an indexed universal life policy credits growth based on a market index, locks in gains every year and posts zero, not a loss, in down years. Explained by Phil Isan.",
    lead: "Your cash value is credited based on a market index, like the S&P 500. Good years count, up to a cap. Bad years count as zero.",
    points: {
      heading: "How indexing works",
      intro: "Five ideas, one at a time.",
      label: "Idea",
      items: [
        [
          "Zero is the floor",
          "When the index has a bad year, your credit for that year is zero. You don’t give back to the market what you’ve already earned.",
        ],
        [
          "Gains lock in every year",
          "Each year’s credit is added to your balance and locked in. Next year starts from the new, higher number. A crash can’t take back what’s been credited.",
        ],
        [
          "You trade the very top for the floor",
          "In exchange for the floor, the insurer caps how much of a great year you get, or credits a share of it. You give up the best years to skip the worst ones.",
        ],
        [
          "Your money isn’t in the market",
          "The insurer holds your cash value in its own account and uses part of what that account earns to buy options on the index. If the index falls, the options expire and you’re credited zero. Your balance isn’t touched.",
        ],
        [
          "Losses cost more than gains pay",
          "Lose 50% and you need a 100% gain just to get back to even. When the down years are zeros, there’s nothing to climb back from.",
        ],
      ],
    },
    faq: [
      [
        "Can my cash value ever go down?",
        "The index credit can’t be negative, but the policy’s charges come out every year whatever the index does. In a zero year, those charges can lower the value a little. A well-funded policy keeps them small next to the balance.",
      ],
      [
        "What are caps and participation rates?",
        "They’re the limits on the upside. A cap is the most you can be credited in a year; a participation rate is the share of the index’s gain you get. The insurer sets them and can change them. I show you the current ones for your policy.",
      ],
      [
        "Which index is it tied to?",
        "Most policies offer several, including the S&P 500 and some blended indexes, and you can split between them. I set the allocation with you and review it every year.",
      ],
      [
        "Is this an investment?",
        "No. It’s life insurance, and that’s exactly why the tax code treats it so well. Your credits are linked to an index; your money isn’t invested in one.",
      ],
      [
        "Wouldn’t I do better in the market?",
        "In the best years, yes. But averages hide losses, and losses near retirement hurt the most. This is for money you can’t afford to see cut in half.",
      ],
    ],
    related: [
      "stocks-and-mutual-funds",
      "savings-and-cds",
      "tax-free-retirement",
    ],
  },
  {
    slug: "be-your-own-bank",
    kind: "strategies",
    short: "Be your own bank",
    card: "Borrow your next down payment from yourself.",
    icon: "landmark",
    title: "Be your own bank",
    metaTitle: "Be your own bank: borrowing against a max-funded IUL",
    description:
      "Use your policy’s cash value for real estate, a business or a big purchase: no bank approval, no repayment schedule, and the full balance keeps earning. Explained by Phil Isan.",
    lead: "Need money for a property, a business or a big purchase? Borrow against your policy. No bank approval, no repayment schedule, and the full balance keeps earning.",
    points: {
      heading: "How it works",
      intro: "Why real estate investors and business owners use it.",
      label: "Point",
      items: [
        [
          "You borrow against it, not from it",
          "The insurer lends you money and uses your cash value as collateral. Your cash value stays in the policy and keeps being credited, as if you never touched it.",
        ],
        [
          "No application, no committee",
          "No credit check, no loan officer, no explaining what it’s for. You ask, and the money usually arrives within days.",
        ],
        [
          "You repay on your own schedule",
          "Pay it back monthly, all at once, or not at all. Repaying frees it up to borrow again. Whatever isn’t repaid is settled from the death benefit.",
        ],
        [
          "Two engines running at once",
          "Your money keeps growing inside the policy while the borrowed money works outside it, in a property, a business or an opportunity. That isn’t guaranteed: the loan charges interest, and a down year credits zero.",
        ],
      ],
    },
    faq: [
      [
        "What does the loan cost?",
        "Policy loans charge interest at a rate the insurer sets. Some loan types are fixed, others move with the index. I show you the options in your illustration and help you pick.",
      ],
      [
        "Do I have to pay it back?",
        "There’s no schedule. But interest adds up, and if a loan grows bigger than the policy can carry, the policy can lapse, and that can bring a tax bill. I watch the loans with you every year so it doesn’t get there.",
      ],
      [
        "How soon can I borrow?",
        "Once there’s cash value, though less is available in the early years. Investors usually plan their first big loan a few years in.",
      ],
      [
        "Does it work for a business?",
        "Yes. An emergency reserve, equipment, a buyout, an opportunity, without asking a bank. And the family is covered in the meantime.",
      ],
    ],
    related: ["paying-off-your-mortgage", "growth-and-protection", "legacy"],
  },
  {
    slug: "legacy",
    kind: "strategies",
    short: "A tax-free legacy",
    card: "What you leave goes to your family, not the IRS.",
    icon: "heart",
    title: "Leave more to the people you love",
    metaTitle: "A tax-free legacy with life insurance",
    description:
      "How a max-funded IUL passes to your family income-tax-free, usually without probate, while you use the money during your life. Explained by Phil Isan, IUL specialist in Boca Raton.",
    lead: "The death benefit passes to your family free of income tax, usually without probate. It covers the people who depend on you, and unlike most life insurance, you get to use the money while you’re alive.",
    points: {
      heading: "What your family gets",
      intro: "And what you get along the way.",
      label: "Point",
      items: [
        [
          "Money free of income tax",
          "Beneficiaries receive the death benefit free of federal income tax. An inherited IRA is the opposite: your children pay income tax on it, and most have to empty it within ten years.",
        ],
        [
          "No wait for probate",
          "The money goes straight to the people you name, usually within weeks, without going through the courts.",
        ],
        [
          "More than you put in",
          "From the first day, the death benefit is larger than what you’ve paid in. It’s the one asset that’s worth the most exactly when your family needs it.",
        ],
        [
          "Help if you get sick",
          "Many policies let you draw part of the death benefit early if you become chronically or terminally ill. Ask what yours includes; it varies by insurer.",
        ],
        [
          "A generator, not a battery",
          "Most retirement accounts run down like a battery. A policy can keep powering a family: some families lend to their children from it, under written rules, and the repayments go back in.",
        ],
      ],
    },
    faq: [
      [
        "Should a trust own the policy?",
        "Sometimes. For larger estates, an irrevocable life insurance trust can keep the death benefit out of your taxable estate. That’s a question for your estate attorney, and I’m glad to work with them.",
      ],
      [
        "What happens to loans when I die?",
        "They’re paid off from the death benefit. Your family receives the rest.",
      ],
      [
        "Do I need a medical exam?",
        "Usually. Life insurance is underwritten: the insurer looks at your health and finances. Better health means lower costs, which is one more reason to start early.",
      ],
    ],
    related: [
      "buy-term-invest-the-difference",
      "tax-free-retirement",
      "be-your-own-bank",
    ],
  },
  {
    slug: "what-can-go-wrong",
    kind: "strategies",
    short: "What can go wrong",
    card: "How policies fail, and how to keep yours from it.",
    icon: "shieldCheck",
    title: "What can go wrong, and how to prevent it",
    metaTitle: "What can go wrong with an IUL, and how to prevent it",
    description:
      "The ways an indexed universal life policy goes wrong: a bad design, underfunding, overfunding, overborrowing, the wrong insurer, and the safeguards for each. From Phil Isan, IUL specialist in Boca Raton.",
    lead: "These policies don’t fail on their own. They fail when they’re designed wrong, funded wrong or left alone. Here’s what to watch for.",
    points: {
      heading: "Five ways a policy goes wrong",
      intro: "And what prevents each one.",
      label: "Risk",
      items: [
        [
          "Too much insurance, too little money",
          "Built with a big death benefit and a small premium, most of your money goes to insurance costs. The fix is the opposite design: as much money in, and as little insurance, as the tax code allows.",
        ],
        [
          "Leaving it half empty",
          "A policy designed for a certain amount needs that amount. Underfund it and the costs eat into the value. If your life changes, we change the design instead of letting it drift.",
        ],
        [
          "Funding it too fast",
          "Put in more than the tax rules allow and it becomes a modified endowment contract, and money you take out gets taxed. I track the limits with you, and an accidental overpayment can usually be refunded in time.",
        ],
        [
          "Borrowing too much",
          "Loans that outgrow the policy can make it lapse, and a lapse with a loan can bring a large tax bill. We set a safe borrowing level and adjust it as rates change. Some policies also offer a rider that keeps a heavily borrowed policy in force.",
        ],
        [
          "The wrong insurer, or walking away early",
          "Some insurers raise costs or cut caps on existing policies, so their track record matters. And canceling in the early years costs surrender charges. This is long-term money.",
        ],
      ],
    },
    faq: [
      [
        "What should I ask any agent who designs one?",
        "How many insurers they work with. Whether IUL design is their full-time work. How they keep a policy from becoming a modified endowment contract. And who reviews it with you every year, and for how long.",
      ],
      [
        "What does the yearly review cover?",
        "Your cash value against the plan, the index allocation, the funding, any loans, and whether the death benefit still fits your life. Then we adjust.",
      ],
      [
        "Can I change the policy later?",
        "Within limits, yes. You can usually lower the death benefit, pause or catch up on funding, and switch how your loans work. That flexibility is why I work with IUL.",
      ],
    ],
    related: [
      "growth-and-protection",
      "be-your-own-bank",
      "buy-term-invest-the-difference",
    ],
  },
];

export const COMPARE: Topic[] = [
  {
    slug: "iras-and-401ks",
    kind: "compare",
    short: "401(k)s and IRAs",
    card: "Tax later, on a bigger pile, at tomorrow’s rates.",
    icon: "landmark",
    title: "401(k)s and IRAs vs. a max-funded IUL",
    metaTitle: "401(k) and IRA vs. IUL: taxes, access and risk compared",
    description:
      "A 401(k) or traditional IRA side by side with a properly structured, max-funded IUL: taxes going in and coming out, contribution limits, the 59½ rule, market losses and required withdrawals.",
    lead: "A 401(k) is a tax deferral, not a tax break. You skip the tax on the seed and pay it on the harvest, at whatever rates apply when you retire.",
    table: {
      them: "401(k) or traditional IRA",
      intro: "Same money, different rules.",
      rows: [
        [
          "Going in",
          "Pre-tax: you skip the tax now",
          "After-tax: you pay the small bill now",
        ],
        ["While it grows", "Tax-deferred", "Tax-deferred"],
        ["Coming out", "Taxed as ordinary income, every dollar", OURS.out],
        ["How much you can put in", "Yearly limits set by the IRS", OURS.limit],
        ["Before 59½", "10% penalty plus tax, with few exceptions", OURS.early],
        [
          "Borrowing",
          "401(k) loans are capped and due within five years",
          "Repay when you like, or never",
        ],
        ["When the market falls", "Your balance falls with it", OURS.down],
        ["Required withdrawals", "Yes, starting in your 70s", "None"],
        ["When you die", "Your heirs pay income tax on it", OURS.death],
      ],
    },
    points: {
      heading: "Three things to do before you retire",
      intro:
        "The earlier you do them, the more room you have to change course.",
      label: "Step",
      items: [
        [
          "Count the deductions you’ll lose",
          "The mortgage gets paid off, the kids move out, the 401(k) contributions stop. Each of those lowers your taxes today. In retirement they’re gone.",
        ],
        [
          "Add up what will be taxed",
          "Every dollar out of a 401(k) or IRA is taxed as income. So is part of your Social Security once your income passes certain lines. Add it up and you’ll see your real tax picture.",
        ],
        [
          "Start a bucket that isn’t taxed",
          "A policy takes years to fill, so start now. In retirement you choose, year by year, how much comes from the taxed bucket and how much from the tax-free one.",
        ],
      ],
    },
    faq: [
      [
        "Should I stop putting money in my 401(k)?",
        "Not necessarily. If your employer matches, take the match. The real question is where your next dollar goes after that.",
      ],
      [
        "Can I move my IRA into a policy?",
        "You can, but money taken out of an IRA is taxed, and before 59½ it can be penalized too. Some people do it a little at a time, in lower-tax years. Talk to your CPA first; I’ll bring the numbers.",
      ],
      [
        "Isn’t the tax deduction worth it?",
        "It’s worth your tax rate today. If your rate in retirement is the same or higher, you’ve only postponed the bill and let it grow.",
      ],
    ],
    related: ["tax-free-retirement", "roth-iras", "stocks-and-mutual-funds"],
  },
  {
    slug: "roth-iras",
    kind: "compare",
    short: "Roth IRAs",
    card: "The same tax-free idea, without the limits.",
    icon: "percent",
    title: "Roth IRAs vs. a max-funded IUL",
    metaTitle: "Roth IRA vs. IUL: limits, access and risk compared",
    description:
      "A Roth IRA side by side with a properly structured, max-funded IUL: contribution and income limits, access before 59½, market losses and what your heirs receive.",
    lead: "A Roth has the right idea: pay tax on the seed, not the harvest. The trouble is the rules around it.",
    table: {
      them: "Roth IRA",
      intro: "Both are after-tax money. The difference is everything else.",
      rows: [
        ["Going in", "After-tax", "After-tax"],
        ["While it grows", "Tax-free", "Tax-deferred"],
        ["Coming out", "Tax-free, once you meet the rules", OURS.out],
        ["How much you can put in", "A small yearly limit", OURS.limit],
        ["Income limits", "High earners can’t contribute directly", "None"],
        ["Before 59½", "Growth can be taxed and penalized", OURS.early],
        ["When the market falls", "Your balance falls with it", OURS.down],
        [
          "When you die",
          "Heirs must empty it within ten years",
          "A death benefit larger than what you paid in, income-tax-free",
        ],
      ],
    },
    points: {
      heading: "Where the Roth runs out",
      intro: "A good tool with a short reach.",
      label: "Point",
      items: [
        [
          "The limit is small",
          "The yearly Roth limit is a few thousand dollars. If you have serious money to place, a Roth can’t hold it.",
        ],
        [
          "Earn too much and you’re out",
          "Above certain incomes you can’t contribute directly at all. A policy has no income test.",
        ],
        [
          "It’s still in the market",
          "A Roth holds whatever it’s invested in. A bad year close to retirement hits it at full force.",
        ],
        [
          "Use both",
          "If you qualify, a Roth and a policy work well side by side: two buckets you don’t pay income tax on.",
        ],
      ],
    },
    faq: [
      [
        "What about a backdoor Roth?",
        "It gets around the income limit, but the yearly cap still applies. It doesn’t solve the size problem.",
      ],
      [
        "Is a policy loan really like a Roth withdrawal?",
        "It does the same job: money out without income tax. The mechanics differ. It’s a loan against your cash value, with interest, settled from the death benefit, so the policy has to be designed and managed to stay in force.",
      ],
      [
        "Which should I fund first?",
        "It depends on your income, your age and how much you have to place. That’s what the first 30-minute call is for.",
      ],
    ],
    related: ["tax-free-retirement", "iras-and-401ks", "growth-and-protection"],
  },
  {
    slug: "buy-term-invest-the-difference",
    kind: "compare",
    short: "Term insurance",
    card: "Buy term and invest the difference? Here’s the catch.",
    icon: "umbrella",
    title: "Buy term and invest the difference?",
    metaTitle: "Buy term and invest the difference vs. a max-funded IUL",
    description:
      "The most repeated advice in personal finance, side by side with a properly structured, max-funded IUL: what you’re covered for, what you get back, taxes and cost later in life.",
    lead: "It’s the most repeated advice in personal finance, and it works on a spreadsheet. In real life most term policies expire before they pay, and the difference rarely gets invested.",
    table: {
      them: "Term, plus investing the difference",
      intro: "Two ways to spend the same premium.",
      rows: [
        [
          "How long you’re covered",
          "A set number of years",
          "Your whole life, if it stays funded",
        ],
        [
          "What you get back",
          "Nothing, if you outlive the term",
          "Cash value you can use",
        ],
        [
          "Where the difference goes",
          "A taxable account or a retirement plan",
          "Inside the policy, growing tax-deferred",
        ],
        ["When the market falls", "The investments fall with it", OURS.down],
        [
          "Getting money out",
          "Tax on gains, or penalties before 59½",
          OURS.out,
        ],
        [
          "Coverage later in life",
          "Renewing gets very expensive, or impossible",
          "Built so insurance costs shrink as a share of the account",
        ],
        ["When you die", "Pays only if you die during the term", OURS.death],
      ],
    },
    points: {
      heading: "Where the theory breaks",
      intro: "Term has its place. Here’s where it stops working.",
      label: "Point",
      items: [
        [
          "Most term policies never pay",
          "Term is built to expire. Most people outlive it and the premiums are gone. That’s why it’s cheap.",
        ],
        [
          "The difference rarely gets invested",
          "It sounds disciplined. In practice the money gets spent. And when it is invested, it’s taxed and exposed to every market drop.",
        ],
        [
          "You need coverage most when term ends",
          "At 70, renewing term costs a fortune, if you still qualify. That’s exactly when your family and your estate still need it.",
        ],
        [
          "Term is fine for pure protection",
          "For cheap coverage over a set period, like a young family’s mortgage, term does the job. Many of my clients have both.",
        ],
      ],
    },
    faq: [
      [
        "Isn’t permanent insurance a rip-off?",
        "Sold the usual way, with lots of insurance and little money in, it can be. Built the other way, max-funded with as little insurance as the tax code allows, the costs are small next to the cash value.",
      ],
      [
        "Can I convert my term policy?",
        "Many term policies can be converted to a permanent policy without a new medical exam. If your health has changed, that can be worth a lot. Send me your policy and I’ll check.",
      ],
      [
        "What’s the difference between whole life and IUL?",
        "Whole life has fixed premiums and a declared dividend. IUL is flexible: you decide how much to put in and when, and growth is tied to an index with a floor. I work with IUL for that flexibility.",
      ],
    ],
    related: ["legacy", "growth-and-protection", "stocks-and-mutual-funds"],
  },
  {
    slug: "stocks-and-mutual-funds",
    kind: "compare",
    short: "Stocks and mutual funds",
    card: "Keep the upside. Skip the losses and the yearly tax bill.",
    icon: "trendUp",
    title: "Stocks and mutual funds vs. a max-funded IUL",
    metaTitle: "Stocks and mutual funds vs. IUL: losses, taxes and fees",
    description:
      "The stock market side by side with a properly structured, max-funded IUL: up years, down years, yearly taxes, getting money out and what your family receives.",
    lead: "The market has done well over time. But averages hide losses, and one bad year right before or after you retire can set you back a decade.",
    table: {
      them: "Stocks and mutual funds",
      intro: "Not better or worse. Built for different jobs.",
      rows: [
        ["Up years", "You get all of it", "Credited up to a cap"],
        [
          "Down years",
          "You take all of it",
          "Credited zero, nothing lost to the index",
        ],
        [
          "Taxes each year",
          "Dividends and gains, in a taxable account",
          "None while it grows",
        ],
        ["Getting money out", "Sell, and pay tax on the gain", OURS.out],
        [
          "Ongoing costs",
          "Fund expenses and advisory fees, every year",
          "Policy charges, highest in the early years",
        ],
        [
          "When you die",
          "Passes to heirs, often through probate",
          "Income-tax-free, usually without probate",
        ],
      ],
    },
    points: {
      heading: "Why losses matter more than gains",
      intro: "The math the averages leave out.",
      label: "Point",
      items: [
        [
          "Losses take more to recover",
          "Lose 50% and you need a 100% gain just to get back to even. With a floor of zero there’s nothing to climb back from.",
        ],
        [
          "Timing matters near retirement",
          "A bad year while you’re drawing income forces you to sell low. It’s called sequence-of-returns risk, and it can drain an account years early.",
        ],
        [
          "An average return isn’t a real return",
          "Gain 100% one year and lose 50% the next. The average says 25%. Your account is right back where it started.",
        ],
        [
          "Small fees add up",
          "A 1% yearly fee sounds like nothing. Charged on a growing balance for 30 years, it takes a large share of what you earned.",
        ],
      ],
    },
    faq: [
      [
        "Will I earn less than the market?",
        "In the best years, yes; caps limit the upside. Over a full cycle, skipping the down years closes much of that gap. I can’t promise returns. I can show you exactly how it’s built.",
      ],
      [
        "Should I sell my investments?",
        "That’s not my call to make. I’m licensed for insurance, not securities. Many clients keep their investments and use a policy for the part of their money they want protected from losses and taxes.",
      ],
      [
        "Is my money in the stock market?",
        "No. The insurer uses the index only to calculate what to credit you. Your cash value isn’t invested in stocks.",
      ],
    ],
    related: ["growth-and-protection", "iras-and-401ks", "savings-and-cds"],
  },
  {
    slug: "savings-and-cds",
    kind: "compare",
    short: "Savings and CDs",
    card: "Safe, yes. But taxed every year and losing to inflation.",
    icon: "wallet",
    title: "Savings accounts and CDs vs. a max-funded IUL",
    metaTitle: "Savings accounts and CDs vs. IUL for safe money",
    description:
      "Savings accounts and CDs side by side with a properly structured, max-funded IUL: safety, growth, taxes on interest, access and inflation.",
    lead: "Savings and CDs are safe, and you should keep an emergency fund. But for long-term money the interest is taxed every year, and after inflation it often goes backwards.",
    table: {
      them: "Savings and CDs",
      intro: "Two kinds of safe.",
      rows: [
        [
          "What backs it",
          "FDIC insurance, up to the limit",
          "The insurer’s claims-paying ability",
        ],
        [
          "Growth",
          "A fixed rate, usually low",
          "Tied to an index, with a floor and a cap",
        ],
        ["Taxes on growth", "Taxed every year", "None while it grows"],
        [
          "Getting money out",
          "Anytime, or a penalty to break a CD",
          "Policy loans, once there’s cash value",
        ],
        [
          "In the first years",
          "No cost to leave",
          "Surrender charges if you cancel; this is long-term money",
        ],
        [
          "When you die",
          "The balance passes to heirs",
          "A larger death benefit, income-tax-free",
        ],
      ],
    },
    points: {
      heading: "Safe money that does more",
      intro: "Keep the bank for emergencies. Use this for the rest.",
      label: "Point",
      items: [
        [
          "Keep your emergency fund",
          "A few months of expenses belongs in the bank. This is for the money beyond that.",
        ],
        [
          "Taxes shrink the interest",
          "Interest on savings and CDs is taxed as income every year, even if you never touch it.",
        ],
        [
          "Inflation does the rest",
          "If the rate after tax is lower than inflation, your money buys a little less every year. Safely.",
        ],
        [
          "Liquid, once it’s built",
          "After the early years a policy works like a reserve: borrow when you need to, and the full balance keeps earning.",
        ],
      ],
    },
    faq: [
      [
        "Is it as safe as a bank?",
        "It’s a different kind of safety. Banks have FDIC insurance. Insurers are backed by their own reserves, and states run guaranty associations with limits. I work with highly rated insurers and show you their ratings.",
      ],
      [
        "Can I get to my money in an emergency?",
        "Yes, once there’s cash value, through a policy loan, usually within days. In the first years less is available, and canceling early costs surrender charges.",
      ],
    ],
    related: [
      "growth-and-protection",
      "be-your-own-bank",
      "stocks-and-mutual-funds",
    ],
  },
  {
    slug: "paying-off-your-mortgage",
    kind: "compare",
    short: "Paying off your mortgage",
    card: "Equity in your walls earns nothing and is hard to reach.",
    icon: "house",
    title: "Paying off your mortgage early?",
    metaTitle: "Paying off your mortgage early vs. building cash value",
    description:
      "Extra mortgage payments side by side with a properly structured, max-funded IUL: what the money earns, how you get it back, and what happens in a downturn.",
    lead: "A paid-off house feels safe. But every extra payment gets locked in your walls, where it earns nothing and is hard to get back when you need it.",
    table: {
      them: "Extra mortgage payments",
      intro: "Where the extra money goes, and how you get it back.",
      rows: [
        [
          "What the money earns",
          "Nothing: equity has no rate of return",
          "Credited based on an index, with a floor",
        ],
        [
          "Getting it back",
          "Sell, or ask a bank to lend it to you",
          "Policy loans, no approval needed",
        ],
        [
          "In a housing downturn",
          "Your equity shrinks and banks lend less",
          "Your cash value isn’t tied to your house",
        ],
        [
          "If your income stops",
          "The payment is still due",
          "You can borrow to make it",
        ],
        [
          "When you die",
          "The house passes to your heirs",
          "Income-tax-free cash for your family",
        ],
      ],
    },
    points: {
      heading: "Why equity isn’t safety",
      intro: "Keep paying your mortgage. This is about the extra.",
      label: "Point",
      items: [
        [
          "Equity earns nothing",
          "Your house rises or falls in value whether it’s paid off or not. The equity itself earns zero.",
        ],
        [
          "It’s hard to reach",
          "To get it out you sell or you ask a bank. Banks lend easily when you don’t need it, and least when you do.",
        ],
        [
          "It doesn’t protect you",
          "If you can’t make the payment, lots of equity won’t stop the bank. Money you can reach will.",
        ],
        [
          "Keep the money where you can reach it",
          "Put the extra payments in a policy instead. It grows, you can borrow it, and if you still want to, you can pay off the house in one check later.",
        ],
      ],
    },
    faq: [
      [
        "Isn’t being debt-free the goal?",
        "Being able to pay off your house is the goal. Having that money on hand gives you the same safety, plus options.",
      ],
      [
        "So should I stop paying my mortgage?",
        "No. Make your regular payments. This is only about the extra money you’d send on top.",
      ],
    ],
    related: ["be-your-own-bank", "savings-and-cds", "legacy"],
  },
];

const ALL = [...STRATEGIES, ...COMPARE];

export function topicBySlug(slug: string): Topic | undefined {
  return ALL.find((t) => t.slug === slug);
}
