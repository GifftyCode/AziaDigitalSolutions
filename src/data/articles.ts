export type Author = { id: string; name: string; role: string; image: string; bio: string };
export type ArticleSection = { id: string; heading: string; paragraphs: string[]; list?: string[] };
export type Article = { author: string; sections: ArticleSection[] };

/**
 * SAMPLE ARTICLES. Written as realistic first drafts to show the layout and tone. The client's team should
 * review, edit or replace them before launch. They contain advice only, no invented statistics.
 */
export const authors: Author[] = [
  {
    id: "tunde",
    name: "Tunde Bakare",
    role: "Lead Engineer",
    image: "/placeholders/about/member-1.jpg",
    bio: "Builds web and mobile products and writes about making technology choices that last.",
  },
  {
    id: "ifeoma",
    name: "Ifeoma Okoye",
    role: "Head of Design",
    image: "/placeholders/about/member-2.jpg",
    bio: "Leads product design and believes clear briefs make better work.",
  },
  {
    id: "chidi",
    name: "Chidi Obi",
    role: "Cloud and Security",
    image: "/placeholders/about/member-3.jpg",
    bio: "Designs secure, reliable infrastructure and explains it in plain language.",
  },
  {
    id: "emeka",
    name: "Emeka Eze",
    role: "Growth Strategist",
    image: "/placeholders/about/member-4.jpg",
    bio: "Helps businesses get found, with search, content and measured campaigns.",
  },
];

const s = (id: string, heading: string, paragraphs: string[], list?: string[]): ArticleSection => ({
  id,
  heading,
  paragraphs,
  list,
});

export const articles: Record<string, Article> = {
  "signs-your-business-has-outgrown-its-website": {
    author: "tunde",
    sections: [
      s("why-it-matters", "Why this matters", [
        "A website is rarely finished. It is a working tool, and tools wear out as a business grows. The trouble is that the signs are easy to explain away, so many companies carry a struggling site for years.",
      ]),
      s(
        "the-signs",
        "Five signs it is time",
        [
          "If you recognise two or three of these, a rebuild is probably cheaper than another year of workarounds.",
        ],
        [
          "Pages load slowly on a phone, and visitors leave before they see anything.",
          "Updating a simple page needs a developer, so the content goes stale.",
          "Enquiries have dropped even though your business is busier than ever.",
          "The site looks dated next to competitors, or no longer matches your brand.",
          "You cannot connect it to the tools you now use, such as payments, a CRM or booking.",
        ],
      ),
      s("what-to-do", "What to do about it", [
        "Start by writing down what the website should do for the business today: generate enquiries, take orders, support customers. Then compare that with what it does now. The gap is your brief.",
        "A good rebuild keeps what works, such as content that ranks, and fixes what does not. It should also be fast on an entry-level phone, because that is how many of your customers will see it.",
      ]),
      s("next-step", "A sensible next step", [
        "Ask for an honest audit before committing to a rebuild. A reputable team will tell you what to keep, what to change and what it will cost, in plain language.",
      ]),
    ],
  },
  "accepting-online-payments-in-nigeria": {
    author: "tunde",
    sections: [
      s("the-choice", "Choosing a payment gateway", [
        "Paystack, Flutterwave and Stripe are the names most businesses compare. All three are well established, and the right one depends on who your customers are and where they pay from.",
      ]),
      s(
        "what-to-compare",
        "What to compare",
        [
          "Look past the headline fee. Fees, payout speed and the payment methods your customers actually use all affect the real cost.",
          "Always check each provider's current pricing and supported countries on its own website, because they change.",
        ],
        [
          "Fees for local cards, international cards and bank transfers.",
          "How quickly money reaches your account, and any settlement limits.",
          "Support for the methods your customers prefer, such as transfer, USSD or wallets.",
          "Quality of documentation, support and the dashboard your finance team will use.",
          "Whether it supports the currencies you invoice in.",
        ],
      ),
      s("local-or-global", "Local customers or global ones", [
        "If most customers pay in naira, a local-first gateway usually gives the smoothest experience. If you sell to people abroad, Stripe or a gateway with strong international card support may suit better. Many businesses offer two, so customers always have a way to pay.",
      ]),
      s("security", "Keeping payments secure", [
        "Use hosted checkout or the gateway's own components, so card details never touch your servers. That keeps you far closer to PCI-DSS expectations with much less effort, and it builds customer trust.",
      ]),
      s("testing", "Test before you launch", [
        "Run every payment method in the gateway's test mode, including failed payments and refunds. Make sure customers receive receipts and your team can reconcile each payment.",
      ]),
    ],
  },
  "mobile-app-or-web-app": {
    author: "tunde",
    sections: [
      s("the-question", "Start with the user, not the technology", [
        "People often ask whether they need an app, when the real question is where their customers will use the product and how often.",
      ]),
      s("web-app", "When a web app is enough", [
        "A web app works in any browser with nothing to install. It is quicker and cheaper to launch, easy to update and well suited to tools people use at a desk or occasionally. A progressive web app can also be installed and work with weak signal.",
      ]),
      s("mobile-app", "When a mobile app earns its place", [
        "Choose a mobile app when you need deep phone features such as the camera, notifications or offline use, or when customers will open the product every day. It costs more and needs store approval, but the experience can feel much better.",
      ]),
      s(
        "how-to-choose",
        "A simple way to decide",
        ["Answer these honestly before you spend anything."],
        [
          "Will people use it daily, or a few times a year?",
          "Do you need phone hardware or reliable offline access?",
          "Can you launch faster with a web version and learn from real users?",
          "Is your budget enough to build and maintain two platforms?",
        ],
      ),
      s("cross-platform", "Cross-platform as the middle path", [
        "Tools such as Flutter let one team build for both iOS and Android from a single codebase. For many first releases this gives the reach of a mobile app at a lower cost.",
      ]),
    ],
  },
  "what-a-good-website-brief-looks-like": {
    author: "ifeoma",
    sections: [
      s("why-brief", "Why a brief saves money", [
        "Most overruns come from unclear goals, not slow work. A short, honest brief lets a team quote accurately and build the right thing the first time.",
      ]),
      s(
        "structure",
        "A simple structure",
        ["You do not need a long document. Cover these points in a page or two."],
        [
          "Your business in two sentences, and who your customers are.",
          "The main goal of the website, such as more enquiries or online sales.",
          "Examples of sites you like and dislike, and why.",
          "Pages and features you expect, split into must-have and nice-to-have.",
          "Content: who writes it, and what you already have.",
          "Timeline, budget range and who approves decisions.",
        ],
      ),
      s("goals", "Write goals, not solutions", [
        "Say what you want to achieve rather than how. 'Get more qualified enquiries' gives a team room to suggest options. 'Add a popup' does not.",
      ]),
      s("decisions", "Name one decision-maker", [
        "Projects slow down when feedback arrives from five people with different views. Choose one person to collect comments and make the call.",
      ]),
      s("share", "Share what you have", [
        "Logos, brand colours, photos and existing content all help. Even rough notes are useful, and a good team will ask the right questions to fill the gaps.",
      ]),
    ],
  },
  "seo-basics-for-small-businesses": {
    author: "emeka",
    sections: [
      s("start-here", "Start with how people search", [
        "Search engine optimisation sounds technical, but it begins with a simple idea: help the people searching for what you offer find you, and give them a good experience when they arrive.",
      ]),
      s(
        "five-basics",
        "Five fundamentals",
        ["These move the needle without a large budget."],
        [
          "Speed: pages that load quickly on a phone rank and convert better.",
          "Clear pages: one main topic per page, with a descriptive title and heading.",
          "Useful content: answer the questions customers ask before they buy.",
          "Local signals: a complete Google Business Profile and consistent name, address and phone details.",
          "Trust: genuine reviews, clear contact details and a secure site.",
        ],
      ),
      s("keywords", "Choose realistic keywords", [
        "Aim for specific phrases people use when they are ready to act, such as 'website developer in Abuja', rather than broad terms dominated by large companies.",
      ]),
      s("measure", "Measure what matters", [
        "Use Google Search Console and Analytics to see which searches bring visitors and which pages lead to enquiries. Improve those first.",
      ]),
      s("patience", "Be patient", [
        "SEO is a steady investment. Expect early improvements in a few months and stronger results over a year. Be wary of anyone who promises first place overnight.",
      ]),
    ],
  },
  "cloud-hosting-explained": {
    author: "chidi",
    sections: [
      s("what-it-is", "What cloud hosting actually is", [
        "Instead of one physical server, cloud hosting spreads your website or app across a pool of resources. If demand grows, it can grow with it. If a machine fails, another takes over.",
      ]),
      s("what-you-pay", "What you are really paying for", [
        "You pay for computing power, storage, data transfer and often support. Costs can rise when traffic does, which is the point, but it is also why unmanaged cloud bills surprise people.",
      ]),
      s(
        "avoid-surprises",
        "How to avoid surprise bills",
        ["A little planning keeps costs predictable."],
        [
          "Set budgets and alerts so you hear about spikes early.",
          "Right-size resources instead of buying the largest option.",
          "Switch off test environments you are not using.",
          "Review the bill monthly with someone who understands it.",
        ],
      ),
      s("when-shared-stops", "When shared hosting stops being enough", [
        "Shared hosting is fine for a simple brochure site. Consider moving when the site slows during busy periods, when you need stronger security or backups, or when an app needs more control.",
      ]),
      s("support", "Do not forget the people", [
        "The best infrastructure still needs monitoring, updates and someone to call. A managed plan with clear response times is often worth more than the cheapest option.",
      ]),
    ],
  },
};

export const getArticle = (slug: string) => articles[slug];
export const getAuthor = (id: string) => authors.find((a) => a.id === id)!;

/** Reading time at roughly 200 words a minute. */
export function readingTime(slug: string) {
  const a = articles[slug];
  if (!a) return 1;
  const words = a.sections
    .flatMap((x) => [x.heading, ...x.paragraphs, ...(x.list ?? [])])
    .join(" ")
    .split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
}

export const resources = [
  {
    id: "website-brief-template",
    title: "The Website Brief Template",
    text: "A one-page template for briefing any website or app project, with prompts for every section.",
    tag: "Template",
  },
  {
    id: "payment-gateway-checklist",
    title: "Payment Gateway Checklist",
    text: "Twenty questions to ask before choosing Paystack, Flutterwave, Stripe or another provider.",
    tag: "Checklist",
  },
  {
    id: "seo-starter-guide",
    title: "SEO Starter Guide",
    text: "A plain-language walkthrough of the fundamentals, with a monthly routine you can follow.",
    tag: "Guide",
  },
];
