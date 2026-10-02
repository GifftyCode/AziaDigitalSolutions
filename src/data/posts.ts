export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date (YYYY-MM-DD). */
  date: string;
  category: string;
  image: { src: string; alt: string };
};

/**
 * PLACEHOLDER ARTICLES. Titles, dates and covers are samples to show the layout.
 * Replace with real posts (ideally from the CMS) before launch. Newest first.
 */
export const posts: Post[] = [
  {
    slug: "signs-your-business-has-outgrown-its-website",
    title: "Five signs your business has outgrown its website",
    excerpt:
      "Slow pages, clumsy updates and lost enquiries are clues. Here is how to tell it is time for a rebuild.",
    date: "2026-09-30",
    category: "Websites",
    image: {
      src: "/placeholders/blog-1.jpg",
      alt: "A business owner working at a laptop in a bright office",
    },
  },
  {
    slug: "accepting-online-payments-in-nigeria",
    title: "Accepting online payments in Nigeria: Paystack, Flutterwave and Stripe compared",
    excerpt: "Fees, payout speed and international cards: what to weigh before you choose a payment gateway.",
    date: "2026-09-22",
    category: "Payments",
    image: { src: "/placeholders/blog-2.jpg", alt: "A customer paying by card on a contactless terminal" },
  },
  {
    slug: "mobile-app-or-web-app",
    title: "Mobile app or web app? Choosing the right path for your idea",
    excerpt:
      "A practical way to decide between native, cross-platform and progressive web apps for your first release.",
    date: "2026-09-15",
    category: "Apps",
    image: { src: "/placeholders/blog-3.jpg", alt: "A woman using her phone beside a laptop at her desk" },
  },
  {
    slug: "what-a-good-website-brief-looks-like",
    title: "What a good website brief looks like, and why it saves you money",
    excerpt:
      "Clear goals up front mean fewer revisions later. Use this simple structure for your next project.",
    date: "2026-09-08",
    category: "Strategy",
    image: {
      src: "/placeholders/blog-4.jpg",
      alt: "A team discussing a project around a table with laptops",
    },
  },
  {
    slug: "seo-basics-for-small-businesses",
    title: "SEO basics for small businesses that want to be found",
    excerpt: "Five fundamentals that move the needle without a big budget, from page speed to local search.",
    date: "2026-08-26",
    category: "Marketing",
    image: { src: "/placeholders/blog-5.jpg", alt: "An analytics dashboard open on a laptop" },
  },
  {
    slug: "cloud-hosting-explained",
    title: "Cloud hosting explained for non-technical founders",
    excerpt:
      "What you are really paying for, how to avoid surprise bills and when shared hosting stops being enough.",
    date: "2026-08-18",
    category: "Infrastructure",
    image: { src: "/placeholders/blog-6.jpg", alt: "Network cables connected in a server rack" },
  },
];
