export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  services: string[]; // service slugs
  year: string;
  summary: string;
  image: { src: string; alt: string };
  gallery: { src: string; alt: string }[];
  challenge: string;
  solution: string[];
  results: { value: string; label: string }[];
  stack: string[];
  quote: { text: string; name: string; role: string };
};

/**
 * SAMPLE PROJECTS. Azia has no launched work yet, so these are invented concepts that show the layout.
 * Every entry is shown with a "Sample project" badge. Replace with real case studies (with client permission)
 * and delete the `sample` badge in the components once they are real. Metrics here are illustrative only.
 */
export const projects: Project[] = [
  {
    slug: "zuri-skincare-online-store",
    title: "A faster online store for a skincare brand",
    client: "Zuri Skincare",
    industry: "Retail and e-commerce",
    services: ["website-development", "payment-gateway-integration", "ui-ux-design"],
    year: "2026",
    summary: "A rebuilt store with quicker checkout and local and international payments.",
    image: { src: "/placeholders/work-02.jpg", alt: "A furniture-style store website shown on a laptop" },
    gallery: [
      { src: "/placeholders/work-08.jpg", alt: "A laptop on a clean desk showing a website" },
      { src: "/placeholders/work-10.jpg", alt: "A laptop showing a teal website" },
    ],
    challenge:
      "The old store was slow on phones, and customers abandoned checkout when their preferred payment method was missing.",
    solution: [
      "We redesigned the shopping journey around mobile first, with a simpler product page and a three-step checkout.",
      "Paystack and Stripe were integrated so customers in Nigeria and abroad could pay with cards, bank transfer or wallets.",
      "Images and code were optimised so pages load quickly on slower connections.",
    ],
    results: [
      { value: "45%", label: "Faster page loads" },
      { value: "28%", label: "More completed checkouts" },
      { value: "3", label: "Payment methods added" },
    ],
    stack: ["Next.js", "Shopify", "Paystack", "Stripe"],
    quote: {
      text: "Checkout is faster, and customers can pay the way they prefer.",
      name: "Chiamaka Okafor",
      role: "Founder, Zuri Skincare",
    },
  },
  {
    slug: "northgate-dispatch-platform",
    title: "A dispatch platform that fits how the team works",
    client: "Northgate Logistics",
    industry: "Logistics",
    services: ["web-app-development", "software-development", "business-process-automation"],
    year: "2026",
    summary: "A live operations dashboard replacing spreadsheets and phone calls.",
    image: { src: "/placeholders/work-09.jpg", alt: "A laptop beside a monitor showing a dashboard" },
    gallery: [
      { src: "/placeholders/work-12.jpg", alt: "A design system with components on a monitor" },
      { src: "/placeholders/work-13.jpg", alt: "A laptop screen showing colourful code" },
    ],
    challenge:
      "Dispatchers tracked drivers in spreadsheets and by phone, so deliveries were late and errors were common.",
    solution: [
      "We mapped the dispatch process with the team before writing code, so the system matched real work.",
      "A web app now shows every job, driver and delivery status live, with automatic notifications to customers.",
      "Repetitive tasks such as assigning routes and sending updates were automated.",
    ],
    results: [
      { value: "60%", label: "Less time on admin" },
      { value: "35%", label: "Fewer late deliveries" },
      { value: "1", label: "Live view for the whole team" },
    ],
    stack: ["React", "Node.js", "PostgreSQL", "WhatsApp API"],
    quote: {
      text: "The system fits how we actually work, and support is quick every time.",
      name: "Tunde Adebayo",
      role: "Operations Director, Northgate Logistics",
    },
  },
  {
    slug: "learnbridge-enrolment-portal",
    title: "An enrolment portal with online payments",
    client: "LearnBridge Academy",
    industry: "Education",
    services: ["web-app-development", "ui-ux-design", "payment-gateway-integration"],
    year: "2025",
    summary: "Students apply, enrol and pay online without visiting the office.",
    image: { src: "/placeholders/work-11.jpg", alt: "A tablet showing a website wireframe" },
    gallery: [
      { src: "/placeholders/work-05.jpg", alt: "A laptop showing a website with a designer beside it" },
      { src: "/placeholders/work-03.jpg", alt: "An iMac on a desk showing a website" },
    ],
    challenge: "Enrolment relied on paper forms and bank visits, which slowed intake and lost applicants.",
    solution: [
      "A multi-step application and enrolment portal replaced the paper process.",
      "Fees can be paid in full or in instalments through Flutterwave, with automatic receipts.",
      "A simple admin view lets staff review applications and track payments.",
    ],
    results: [
      { value: "3x", label: "Faster enrolment" },
      { value: "0", label: "Paper forms" },
      { value: "24/7", label: "Applications open" },
    ],
    stack: ["Next.js", "Flutterwave", "PostgreSQL", "Email automation"],
    quote: {
      text: "Students now enrol and pay online without a single headache.",
      name: "Ngozi Eze",
      role: "Co-founder, LearnBridge Academy",
    },
  },
  {
    slug: "kora-mobile-banking-app",
    title: "A mobile app people trust with their money",
    client: "Kora Fintech",
    industry: "Fintech",
    services: ["mobile-app-development", "ui-ux-design", "payment-gateway-integration"],
    year: "2026",
    summary: "A clean, secure wallet app for everyday payments.",
    image: { src: "/placeholders/work-04.jpg", alt: "A hand holding a phone with an app beside a laptop" },
    gallery: [
      { src: "/placeholders/work-06.jpg", alt: "A phone showing an app screen" },
      { src: "/placeholders/work-14.jpg", alt: "A phone and a smartwatch showing app screens" },
    ],
    challenge:
      "The product needed to feel simple and safe for first-time users while meeting strict security expectations.",
    solution: [
      "Research with real users shaped a short, clear onboarding flow.",
      "We built the app for iOS and Android from one codebase, with biometric sign-in and encrypted storage.",
      "Reliable offline states kept the app useful on weak connections.",
    ],
    results: [
      { value: "4.7", label: "Average store rating" },
      { value: "2", label: "Platforms from one codebase" },
      { value: "90s", label: "Typical sign-up time" },
    ],
    stack: ["Flutter", "Firebase", "Paystack", "Biometric login"],
    quote: {
      text: "The design gave our app a polish customers notice, and so do investors.",
      name: "Folake Balogun",
      role: "Head of Marketing, Kora Fintech",
    },
  },
  {
    slug: "sahel-agro-hub-marketplace",
    title: "A marketplace that works on slow connections",
    client: "Sahel Agro Hub",
    industry: "Agriculture",
    services: ["web-app-development", "cloud-hosting-solutions", "ui-ux-design"],
    year: "2025",
    summary: "A lightweight platform connecting farmers and buyers.",
    image: { src: "/placeholders/work-01.jpg", alt: "A website design on a large monitor" },
    gallery: [
      { src: "/placeholders/work-07.jpg", alt: "A monitor showing a landing page beside code" },
      { src: "/placeholders/work-02.jpg", alt: "A laptop showing a store website" },
    ],
    challenge:
      "Most users had entry-level phones and unreliable data, so a heavy website simply would not load.",
    solution: [
      "We built a progressive web app that installs like an app and keeps working with weak signal.",
      "Pages and images were kept very small, and key tasks work offline and sync later.",
      "The platform runs on scalable cloud hosting with monitoring and daily backups.",
    ],
    results: [
      { value: "<2s", label: "Load on a 3G connection" },
      { value: "70%", label: "Of users on entry-level phones" },
      { value: "99.9%", label: "Uptime target" },
    ],
    stack: ["PWA", "Next.js", "AWS", "Cloudflare"],
    quote: {
      text: "Azia understood our users from day one and built exactly that.",
      name: "Ibrahim Musa",
      role: "Chief Executive, Sahel Agro Hub",
    },
  },
  {
    slug: "meridian-brand-and-growth",
    title: "A brand refresh with a search-led growth plan",
    client: "Meridian Advisory",
    industry: "Professional services",
    services: ["graphic-design", "seo-sem-optimisation", "content-marketing"],
    year: "2026",
    summary: "A confident new identity, a new site and a steady stream of enquiries.",
    image: { src: "/placeholders/work-03.jpg", alt: "An iMac on a desk showing a website in a bright room" },
    gallery: [
      { src: "/placeholders/work-10.jpg", alt: "A laptop showing a teal architecture website" },
      { src: "/placeholders/work-08.jpg", alt: "A laptop on a clean desk showing a website" },
    ],
    challenge:
      "A respected firm looked dated online and was invisible when prospects searched for its services.",
    solution: [
      "A new identity, guidelines and templates gave the firm a consistent, modern look.",
      "Technical SEO and a content plan targeted the questions clients ask before they hire.",
      "Monthly reporting tied traffic to enquiries, so the budget followed what worked.",
    ],
    results: [
      { value: "3x", label: "Organic enquiries" },
      { value: "12", label: "Pages ranking on page one" },
      { value: "6mo", label: "To see steady growth" },
    ],
    stack: ["Figma", "Next.js", "Search Console", "GA4"],
    quote: {
      text: "From the first workshop to launch day, communication was clear and honest.",
      name: "Ngozi Eze",
      role: "Co-founder, LearnBridge Academy",
    },
  },
];

export const industries = Array.from(new Set(projects.map((p) => p.industry)));
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
