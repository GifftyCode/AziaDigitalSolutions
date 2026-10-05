export type IconKey =
  | "database"
  | "layout"
  | "code"
  | "smartphone"
  | "cloud"
  | "shield"
  | "chart"
  | "search"
  | "mail"
  | "share"
  | "pen"
  | "palette"
  | "workflow"
  | "card"
  | "users"
  | "server"
  | "life"
  | "compass"
  | "building"
  | "gauge"
  | "file"
  | "globe"
  | "rocket"
  | "lock"
  | "puzzle";

export type ServiceContent = {
  slug: string;
  icon: IconKey;
  /** Headline: plain part + gradient part. */
  headline: [string, string];
  promise: string;
  overview: string[];
  capabilities: { title: string; text: string; icon: IconKey }[];
  audience: string[];
  tools: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const c = (title: string, text: string, icon: IconKey) => ({ title, text, icon });
const f = (q: string, a: string) => ({ q, a });

/**
 * Service page content. Copy is a first draft for the client to review and refine.
 * Add a service here and its page, metadata, FAQ markup and sitemap entry all follow.
 */
export const serviceContent: ServiceContent[] = [
  {
    slug: "software-development",
    icon: "code",
    headline: ["Software built around", "how you work."],
    promise: "Custom software and enterprise systems, engineered on solid architecture and ready to scale.",
    overview: [
      "Off-the-shelf tools rarely fit a growing business for long. We design and build software around your processes, your data and your customers, so your team spends less time working around the system.",
      "Every project starts with architecture, security and testing, not just screens. That is what keeps software fast, safe and affordable to change two years from now.",
    ],
    capabilities: [
      c(
        "Custom business software",
        "Internal tools, portals and platforms shaped to your real workflows.",
        "code",
      ),
      c(
        "Architecture and scalability",
        "Clean, documented foundations that grow with your users and data.",
        "server",
      ),
      c(
        "Quality assurance",
        "Automated and manual testing on every release, including slow networks.",
        "shield",
      ),
      c(
        "Security by design",
        "Access control, encryption and secure development practices from day one.",
        "lock",
      ),
    ],
    audience: [
      "Growing companies outgrowing spreadsheets",
      "Enterprises replacing legacy systems",
      "Startups building a first product",
    ],
    tools: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "REST and GraphQL"],
    faqs: [
      f(
        "Can you take over software another team started?",
        "Often yes. We begin with a code and architecture review, then tell you honestly whether to improve it or rebuild parts of it.",
      ),
      f(
        "How do you keep the cost under control?",
        "We scope in phases with fixed deliverables, so you can see progress and decide what to build next.",
      ),
      f(
        "Who owns the source code?",
        "You do. Once the project is paid for, you own the code and receive full documentation.",
      ),
    ],
    related: ["web-app-development", "enterprise-solutions", "business-process-automation"],
  },
  {
    slug: "website-development",
    icon: "layout",
    headline: ["Websites that look premium", "and load fast."],
    promise: "Corporate sites, online stores and CMS builds that are quick, secure and ready for search.",
    overview: [
      "Your website is often the first impression a customer gets. We build sites that load quickly on any phone, read clearly and make the next step obvious.",
      "Search visibility is built in from the start: clean structure, fast pages and the technical details that help you get found on Google.",
    ],
    capabilities: [
      c("Corporate websites", "Clear, confident sites that explain what you do and build trust.", "globe"),
      c("E-commerce", "Online stores with local and international payment options.", "card"),
      c("CMS builds", "Easy editing so your team can publish without a developer.", "database"),
      c("Speed and SEO readiness", "Optimised images, clean code and structured data for search.", "gauge"),
    ],
    audience: [
      "Businesses launching or relaunching online",
      "Retailers selling to customers across Nigeria and abroad",
      "Organisations that publish content regularly",
    ],
    tools: ["Next.js", "WordPress", "Shopify", "Tailwind CSS", "Sanity", "Vercel"],
    faqs: [
      f(
        "How long does a website take?",
        "A typical business website takes four to eight weeks, depending on pages, content and integrations.",
      ),
      f(
        "Will I be able to edit it myself?",
        "Yes. We set up a simple content system and train your team to use it.",
      ),
      f(
        "Will it work well on mobile and slow connections?",
        "Yes. We design mobile first and test on entry-level phones and slower networks.",
      ),
    ],
    related: ["ui-ux-design", "seo-sem-optimisation", "website-hosting"],
  },
  {
    slug: "mobile-app-development",
    icon: "smartphone",
    headline: ["Mobile apps people", "keep on their phones."],
    promise:
      "iOS, Android and cross-platform apps, designed, launched in the stores and supported after release.",
    overview: [
      "A good app feels effortless. We shape the experience first, then build it for iOS, Android or both from a shared codebase when that makes sense.",
      "We handle the store submissions, analytics and crash reporting, and we stay on after launch to fix, improve and add features.",
    ],
    capabilities: [
      c("iOS and Android", "Native-quality apps that feel right on each platform.", "smartphone"),
      c(
        "Cross-platform builds",
        "One codebase for both stores, which lowers cost and speeds delivery.",
        "puzzle",
      ),
      c("App store launch", "Submission, review and release handled for you.", "rocket"),
      c("Post-launch support", "Monitoring, updates and new features as your users grow.", "life"),
    ],
    audience: [
      "Startups launching a first app",
      "Businesses taking services mobile",
      "Companies needing an internal field or staff app",
    ],
    tools: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Push notifications"],
    faqs: [
      f(
        "Should I build for iOS, Android or both?",
        "We look at your customers and budget. Many projects start cross-platform to reach everyone quickly.",
      ),
      f(
        "Do you handle the App Store and Google Play?",
        "Yes. We prepare listings, manage submissions and respond to review feedback.",
      ),
      f(
        "Can the app work offline?",
        "Yes. We design offline-friendly behaviour where your users need it, which matters on unreliable networks.",
      ),
    ],
    related: ["ui-ux-design", "web-app-development", "payment-gateway-integration"],
  },
  {
    slug: "web-app-development",
    icon: "workflow",
    headline: ["Web apps that run", "your business online."],
    promise: "SaaS platforms, dashboards, portals and progressive web apps with clean APIs behind them.",
    overview: [
      "Web apps let customers and staff do real work from any browser, with nothing to install. We build them to be fast, secure and easy to extend.",
      "From a customer portal to a full SaaS product, we design the data, the interface and the API together, so each part supports the others.",
    ],
    capabilities: [
      c("SaaS platforms", "Multi-user products with accounts, roles and billing.", "cloud"),
      c("Dashboards and portals", "Clear views of the numbers and tasks that matter.", "chart"),
      c("Progressive web apps", "App-like experiences that install and work with weak signal.", "smartphone"),
      c("API development", "Documented, secure APIs that connect your systems.", "code"),
    ],
    audience: [
      "Founders building a software product",
      "Businesses giving customers a self-service portal",
      "Teams that need a live operations dashboard",
    ],
    tools: ["React", "Next.js", "Node.js", "PostgreSQL", "Redis", "OpenAPI"],
    faqs: [
      f(
        "What is a progressive web app?",
        "A website that behaves like an app: it can be installed, send notifications and keep working on poor connections.",
      ),
      f(
        "Can you connect the app to our existing systems?",
        "Yes. We build integrations with your CRM, accounting, payment and messaging tools.",
      ),
      f(
        "How do you handle user data?",
        "With encryption, access control and a privacy-first approach aligned with NDPA and GDPR principles.",
      ),
    ],
    related: ["software-development", "payment-gateway-integration", "cloud-hosting-solutions"],
  },
  {
    slug: "payment-gateway-integration",
    icon: "card",
    headline: ["Get paid easily,", "anywhere in the world."],
    promise:
      "Secure integration with Paystack, Flutterwave, Stripe, PayPal and more, for local and international payments.",
    overview: [
      "Customers abandon checkouts that feel clumsy or unsafe. We connect the gateways your customers trust and make paying simple on any phone.",
      "Card data goes straight to certified providers and never touches your own servers, which keeps you aligned with PCI-DSS expectations.",
    ],
    capabilities: [
      c("Gateway integration", "Paystack, Flutterwave, Stripe, PayPal and other providers.", "card"),
      c("Local and global methods", "Cards, bank transfer, USSD and wallets in one smooth flow.", "globe"),
      c("Security and compliance", "Certified gateways, tokenisation and secure webhooks.", "shield"),
      c(
        "Receipts and reconciliation",
        "Automatic confirmations and clean records for your finance team.",
        "file",
      ),
    ],
    audience: [
      "Online stores and marketplaces",
      "Schools, clinics and service businesses taking deposits",
      "Apps that charge subscriptions",
    ],
    tools: ["Paystack", "Flutterwave", "Stripe", "PayPal", "Webhooks", "3-D Secure"],
    faqs: [
      f(
        "Which gateway should I choose?",
        "It depends on your customers, fees and payout needs. We compare options with you and can support more than one.",
      ),
      f(
        "Are card details stored on my server?",
        "No. Card details are handled by the certified gateway and never stored on your servers.",
      ),
      f(
        "Can customers pay in different currencies?",
        "Yes, where the chosen gateway supports it. We configure currencies and settlement with you.",
      ),
    ],
    related: ["web-app-development", "website-development", "software-development"],
  },
  {
    slug: "ui-ux-design",
    icon: "pen",
    headline: ["Design that people", "enjoy using."],
    promise:
      "Research-led interface design, prototypes and design systems that make products clear and a pleasure to use.",
    overview: [
      "Good design removes friction. We start by understanding your users, then shape flows and interfaces that help them get things done quickly.",
      "You see and test clickable prototypes before development begins, which saves time, money and rework.",
    ],
    capabilities: [
      c("User research", "Interviews and analysis that reveal what your users really need.", "users"),
      c("Wireframes and prototypes", "Clickable concepts you can test before a line of code.", "layout"),
      c("Design systems", "Reusable components that keep every screen consistent.", "puzzle"),
      c("Usability testing", "Real people trying real tasks, with clear recommendations.", "compass"),
    ],
    audience: [
      "Teams building a new product",
      "Businesses whose app or site feels dated",
      "Founders validating an idea before building",
    ],
    tools: ["Figma", "FigJam", "Prototyping", "Design tokens", "Accessibility audits", "User testing"],
    faqs: [
      f(
        "Do I get the design files?",
        "Yes. You own the Figma files, assets and the design system we create.",
      ),
      f(
        "Can you redesign an existing product?",
        "Yes. We review what works, fix what does not and improve the experience step by step.",
      ),
      f(
        "Do you design for accessibility?",
        "Yes. We design for readable contrast, keyboard use and clear structure from the start.",
      ),
    ],
    related: ["website-development", "mobile-app-development", "graphic-design"],
  },
  {
    slug: "graphic-design",
    icon: "palette",
    headline: ["A brand that looks", "as good as your work."],
    promise:
      "Logos, brand identity, marketing materials and social creatives with a polished, consistent look.",
    overview: [
      "People judge a business in seconds, and design shapes that judgement. We create identities and materials that look professional everywhere they appear.",
      "From a logo and colour palette to brochures and social posts, we keep everything consistent so your brand is instantly recognisable.",
    ],
    capabilities: [
      c("Logo and identity", "A distinctive mark, palette and typography for your brand.", "palette"),
      c("Marketing collateral", "Brochures, flyers, decks and presentations that sell.", "file"),
      c("Social creatives", "Scroll-stopping posts, covers and campaign visuals.", "share"),
      c("Brand guidelines", "Simple rules so every team member uses the brand correctly.", "compass"),
    ],
    audience: [
      "New businesses needing an identity",
      "Established brands refreshing their look",
      "Marketing teams needing a steady flow of creatives",
    ],
    tools: [
      "Adobe Illustrator",
      "Photoshop",
      "Figma",
      "Canva templates",
      "Brand guidelines",
      "Print-ready files",
    ],
    faqs: [
      f(
        "How many logo concepts will I see?",
        "We present a small number of well-developed directions, then refine your favourite with you.",
      ),
      f(
        "Do I get editable files?",
        "Yes. You receive source files and export-ready versions for print and screen.",
      ),
      f(
        "Can you design for print as well?",
        "Yes. We prepare print-ready files and can coordinate with your printer.",
      ),
    ],
    related: ["ui-ux-design", "social-media-management", "content-marketing"],
  },
  {
    slug: "digital-marketing",
    icon: "chart",
    headline: ["Marketing that brings", "customers, not just clicks."],
    promise: "Full-funnel strategy, paid media and analytics focused on measurable growth.",
    overview: [
      "We build marketing around your goals: more enquiries, more sales or more bookings. Every channel has a purpose and every number has a meaning.",
      "Clear reporting shows what is working, what is not and where the next naira is best spent.",
    ],
    capabilities: [
      c("Strategy and funnels", "A plan that connects awareness to enquiry to sale.", "compass"),
      c("Paid media", "Search and social campaigns managed for return, not vanity metrics.", "chart"),
      c("Analytics and tracking", "Accurate measurement from first click to conversion.", "gauge"),
      c("Monthly reporting", "Plain-language reports with clear next steps.", "file"),
    ],
    audience: [
      "Businesses ready to grow demand",
      "Teams with traffic but few conversions",
      "Brands entering new markets",
    ],
    tools: ["Google Ads", "Meta Ads", "Google Analytics 4", "Tag Manager", "CRM tracking", "Looker Studio"],
    faqs: [
      f(
        "What budget do I need for ads?",
        "It depends on your market and goals. We recommend a sensible starting budget and scale what works.",
      ),
      f(
        "How soon will I see results?",
        "Paid campaigns can bring early signals within weeks. Organic growth takes longer and compounds over time.",
      ),
      f(
        "Will I see how my money is spent?",
        "Yes. Reporting is transparent and ad accounts stay in your name.",
      ),
    ],
    related: ["seo-sem-optimisation", "content-marketing", "email-marketing"],
  },
  {
    slug: "seo-sem-optimisation",
    icon: "search",
    headline: ["Be found when customers", "search for you."],
    promise: "Technical SEO, content strategy and paid search that put you in front of people ready to buy.",
    overview: [
      "Most buying journeys start with a search. We improve the technical health of your site, the content that answers customer questions and the authority that search engines look for.",
      "Where speed matters we add paid search, so you are visible now while organic rankings build.",
    ],
    capabilities: [
      c("SEO audits", "A clear picture of what holds your site back in search.", "search"),
      c(
        "Keyword and content strategy",
        "Pages and articles built around what customers really search.",
        "file",
      ),
      c("Technical SEO", "Speed, structure, schema and crawlability done properly.", "gauge"),
      c("Paid search (SEM)", "Google Ads managed for quality traffic and return.", "chart"),
    ],
    audience: [
      "Businesses invisible on Google",
      "Sites that lost rankings after a redesign",
      "Companies competing in crowded markets",
    ],
    tools: [
      "Google Search Console",
      "Google Analytics 4",
      "Schema markup",
      "Core Web Vitals",
      "Keyword research",
      "Google Ads",
    ],
    faqs: [
      f(
        "How long does SEO take?",
        "Expect early improvements in two to three months and stronger results over six to twelve.",
      ),
      f(
        "Can you guarantee first place on Google?",
        "No honest agency can. We focus on steady, measurable growth in the traffic and enquiries that matter.",
      ),
      f(
        "Do you do local SEO?",
        "Yes. We optimise Google Business Profiles and location signals for local searches.",
      ),
    ],
    related: ["content-marketing", "website-development", "digital-marketing"],
  },
  {
    slug: "content-marketing",
    icon: "file",
    headline: ["Content that earns", "attention and trust."],
    promise: "Editorial strategy, blog writing, whitepapers and video that position you as the expert.",
    overview: [
      "Useful content answers questions before customers ask them. We plan, write and publish material that builds trust and brings the right visitors to you.",
      "Each piece supports a goal, from search traffic to lead generation, and we measure what it delivers.",
    ],
    capabilities: [
      c("Content strategy", "Topics, formats and calendars tied to your goals.", "compass"),
      c("Blog and article writing", "Clear, human writing from people who do their research.", "pen"),
      c("Whitepapers and guides", "Gated resources that turn readers into leads.", "file"),
      c("Video and repurposing", "One idea, many formats across your channels.", "share"),
    ],
    audience: [
      "Brands building authority",
      "Teams without time to write",
      "Companies supporting an SEO plan",
    ],
    tools: [
      "Editorial calendars",
      "SEO briefs",
      "Copy editing",
      "Video scripts",
      "Newsletter tools",
      "Analytics",
    ],
    faqs: [
      f(
        "Who writes the content?",
        "Experienced writers with input from your team, so it sounds like you and stays accurate.",
      ),
      f(
        "How often should we publish?",
        "Consistency beats volume. We agree a realistic rhythm, often two to four pieces a month.",
      ),
      f(
        "Can you work from our expertise?",
        "Yes. We interview your experts and turn their knowledge into polished content.",
      ),
    ],
    related: ["seo-sem-optimisation", "email-marketing", "social-media-management"],
  },
  {
    slug: "email-marketing",
    icon: "mail",
    headline: ["Email that customers", "actually open."],
    promise:
      "Campaigns, automation flows, segmentation and deliverability that turn subscribers into buyers.",
    overview: [
      "Email remains one of the highest-return channels when it is done with care. We build lists responsibly and send messages people are glad to receive.",
      "Automation handles welcome series, reminders and follow-ups, so every lead gets a timely, relevant reply.",
    ],
    capabilities: [
      c("Campaign strategy", "Newsletters and promotions with a clear purpose.", "mail"),
      c("Automation flows", "Welcome, abandoned cart and re-engagement sequences.", "workflow"),
      c("List and segmentation", "The right message to the right group of people.", "users"),
      c("Deliverability", "Authentication and hygiene so mail reaches the inbox.", "shield"),
    ],
    audience: [
      "Stores wanting repeat purchases",
      "Service businesses nurturing leads",
      "Organisations with a newsletter to grow",
    ],
    tools: ["Mailchimp", "Brevo", "HubSpot", "SPF, DKIM and DMARC", "A/B testing", "Segmentation"],
    faqs: [
      f(
        "Is it fine to email people who did not subscribe?",
        "No. We use consent-based lists and double opt-in, in line with data protection rules.",
      ),
      f(
        "Which email platform should I use?",
        "We recommend one that fits your size and tools, and migrate you if needed.",
      ),
      f(
        "How do you measure success?",
        "By opens, clicks and, more importantly, revenue and enquiries that email brings.",
      ),
    ],
    related: ["digital-marketing", "content-marketing", "social-media-management"],
  },
  {
    slug: "social-media-management",
    icon: "share",
    headline: ["Social media with", "a clear point of view."],
    promise: "Platform strategy, content calendars and community management that grow a loyal audience.",
    overview: [
      "Social media works when it is consistent and personal. We plan what to say, create the content and look after the conversation.",
      "You get regular reports showing reach, engagement and the enquiries social is sending your way.",
    ],
    capabilities: [
      c("Platform strategy", "The right channels and tone for your audience.", "compass"),
      c("Content calendars", "Planned, on-brand posts published on schedule.", "file"),
      c("Community management", "Prompt, friendly replies to comments and messages.", "users"),
      c("Reporting", "Simple monthly insight into what resonates.", "chart"),
    ],
    audience: [
      "Brands without time to post consistently",
      "Businesses launching new social channels",
      "Companies handling high message volume",
    ],
    tools: ["Instagram", "LinkedIn", "Facebook", "X", "TikTok", "Scheduling tools"],
    faqs: [
      f(
        "Which platforms should we be on?",
        "Only the ones your customers use. We would rather do two channels well than five poorly.",
      ),
      f(
        "Do you create the graphics and videos?",
        "Yes. Our designers produce on-brand visuals, and we can plan short video too.",
      ),
      f(
        "Will you reply to customers for us?",
        "Yes, within agreed guidelines, and we escalate anything sensitive to you.",
      ),
    ],
    related: ["graphic-design", "content-marketing", "digital-marketing"],
  },
  {
    slug: "website-hosting",
    icon: "server",
    headline: ["Hosting you can", "forget about."],
    promise: "Shared, VPS and managed hosting with SSL, backups and real people on call.",
    overview: [
      "A fast site that stays online earns trust. We host websites on reliable infrastructure with security, backups and monitoring handled for you.",
      "If something goes wrong, you reach a person who knows your setup, not a ticket queue.",
    ],
    capabilities: [
      c("Shared, VPS and managed plans", "Options that fit a brochure site or a busy store.", "server"),
      c("SSL and security", "Certificates, firewalls and malware scanning included.", "lock"),
      c("Daily backups", "Restorable copies, tested regularly.", "database"),
      c("Uptime monitoring", "We know about problems before you do.", "gauge"),
    ],
    audience: [
      "Businesses tired of slow or unreliable hosting",
      "Owners who want one team for site and hosting",
      "Sites moving from a failing provider",
    ],
    tools: [
      "Cloudflare CDN",
      "Linux servers",
      "SSL certificates",
      "Automated backups",
      "Uptime monitoring",
      "Email hosting",
    ],
    faqs: [
      f("Can you move my existing website?", "Yes. We migrate your site and email with minimal downtime."),
      f(
        "What happens if the site goes down?",
        "Monitoring alerts us immediately and we restore service, then explain what happened.",
      ),
      f("Is there a long contract?", "Plans are flexible, and we explain terms plainly before you sign."),
    ],
    related: ["cloud-hosting-solutions", "maintenance-support", "website-development"],
  },
  {
    slug: "cloud-hosting-solutions",
    icon: "cloud",
    headline: ["Cloud infrastructure", "that scales with you."],
    promise: "Cloud architecture, migration and cost optimisation on the major cloud platforms.",
    overview: [
      "The cloud should make your business more flexible, not more expensive. We design infrastructure that grows with demand and keeps costs visible.",
      "We plan migrations carefully so your services stay available while we move, and we secure everything from the start.",
    ],
    capabilities: [
      c("Cloud architecture", "Resilient designs on AWS, Google Cloud or Azure.", "cloud"),
      c("Migration", "Planned moves with rollback options and minimal downtime.", "rocket"),
      c("Cost optimisation", "Right-sized resources and clear spending reports.", "gauge"),
      c("Security and compliance", "Network controls, encryption and audit-ready setups.", "shield"),
    ],
    audience: [
      "Companies outgrowing their servers",
      "Teams with unpredictable cloud bills",
      "Organisations with compliance requirements",
    ],
    tools: ["AWS", "Google Cloud", "Microsoft Azure", "Docker", "Terraform", "Monitoring"],
    faqs: [
      f(
        "Which cloud provider is best?",
        "It depends on your workloads, team and budget. We recommend based on fit, not preference.",
      ),
      f(
        "Will migration interrupt my business?",
        "We plan around your peak times and use staged moves so disruption is minimal.",
      ),
      f(
        "Can you reduce our current cloud bill?",
        "Often yes. A review usually finds oversized or unused resources.",
      ),
    ],
    related: ["website-hosting", "maintenance-support", "it-consultancy"],
  },
  {
    slug: "maintenance-support",
    icon: "life",
    headline: ["Support that keeps", "everything running."],
    promise: "Monitoring, updates, security patching and fast help, backed by clear service levels.",
    overview: [
      "Software and websites need care after launch. We keep yours updated, secure and quick, so problems are prevented, not just fixed.",
      "Plans include agreed response times, so you always know how fast you will hear back.",
    ],
    capabilities: [
      c("Monitoring", "Round-the-clock checks on uptime and performance.", "gauge"),
      c("Updates and patching", "Security fixes and version upgrades applied safely.", "shield"),
      c("Helpdesk", "Email, chat and WhatsApp support from people who know your system.", "life"),
      c("Service levels", "Defined response and resolution targets.", "file"),
    ],
    audience: [
      "Businesses without an in-house developer",
      "Sites that have gone stale since launch",
      "Teams that need guaranteed response times",
    ],
    tools: [
      "Uptime monitoring",
      "Error tracking",
      "Automated backups",
      "Security scanning",
      "Ticketing",
      "WhatsApp support",
    ],
    faqs: [
      f(
        "What does a support plan include?",
        "Monitoring, updates, backups, security checks and a set number of support hours, depending on the plan.",
      ),
      f("Can you support a site you did not build?", "Yes, after a short audit of its condition."),
      f(
        "What if something urgent breaks?",
        "Plans include priority channels and defined response times for urgent issues.",
      ),
    ],
    related: ["website-hosting", "cloud-hosting-solutions", "web-app-development"],
  },
  {
    slug: "it-consultancy",
    icon: "compass",
    headline: ["Technology advice", "you can act on."],
    promise:
      "Assessments, roadmaps and digital transformation guidance from people who build what they recommend.",
    overview: [
      "Technology choices are expensive to get wrong. We assess where you are, where you want to be and the most sensible route between the two.",
      "You receive a practical roadmap with priorities, costs and risks, not a binder that sits on a shelf.",
    ],
    capabilities: [
      c("Technology assessments", "An honest review of systems, risks and opportunities.", "search"),
      c("Digital transformation", "A staged plan to modernise without disruption.", "rocket"),
      c("Vendor selection", "Independent help choosing the right tools and partners.", "puzzle"),
      c("Roadmapping", "Clear priorities, timelines and budgets.", "compass"),
    ],
    audience: [
      "Leaders planning a digital change",
      "Companies choosing between software options",
      "Organisations with ageing systems",
    ],
    tools: [
      "Discovery workshops",
      "Architecture reviews",
      "Risk assessment",
      "Vendor scorecards",
      "Roadmaps",
      "Cost models",
    ],
    faqs: [
      f(
        "What do I get at the end?",
        "A written assessment and a prioritised roadmap, plus a walkthrough with your team.",
      ),
      f(
        "Are you tied to particular vendors?",
        "No. We recommend what fits, and we say so when the answer is to do less.",
      ),
      f(
        "Can you help us carry out the plan?",
        "Yes, if you want. Our engineers and designers can deliver the roadmap.",
      ),
    ],
    related: ["enterprise-solutions", "business-process-automation", "cloud-hosting-solutions"],
  },
  {
    slug: "enterprise-solutions",
    icon: "building",
    headline: ["Enterprise systems", "that work as one."],
    promise:
      "ERP and CRM integration, custom enterprise platforms and system integration built for security and compliance.",
    overview: [
      "Large organisations run on many systems that rarely talk to each other. We connect them, so information flows and teams stop re-entering data.",
      "We build to enterprise standards for security, auditability and reliability, and we document everything.",
    ],
    capabilities: [
      c("ERP and CRM integration", "Connect finance, sales, operations and support.", "puzzle"),
      c("Custom enterprise platforms", "Purpose-built systems for complex processes.", "building"),
      c("System integration", "Reliable APIs and data pipelines between tools.", "workflow"),
      c("Security and compliance", "Access control, audit trails and policy alignment.", "lock"),
    ],
    audience: [
      "Corporations consolidating systems",
      "Regulated organisations needing audit trails",
      "Groups with multiple branches or subsidiaries",
    ],
    tools: [
      "REST and SOAP APIs",
      "SAP and Odoo integration",
      "Salesforce and HubSpot",
      "Single sign-on",
      "Data pipelines",
      "Audit logging",
    ],
    faqs: [
      f(
        "Can you integrate with our current ERP?",
        "In most cases yes. We review its integration options and design a safe approach.",
      ),
      f(
        "How do you handle security and compliance?",
        "Through access control, encryption, logging and documented processes that your auditors can follow.",
      ),
      f(
        "Do you work with our internal IT team?",
        "Yes. We prefer working alongside your team and transferring knowledge as we go.",
      ),
    ],
    related: ["it-consultancy", "software-development", "business-process-automation"],
  },
  {
    slug: "business-process-automation",
    icon: "workflow",
    headline: ["Automate the work", "that slows you down."],
    promise:
      "Workflow audits, automation tooling and integrations with a clear view of the time and cost saved.",
    overview: [
      "Repetitive manual work costs more than it appears. We map your processes, find what can be automated and build it, so people can focus on work that needs judgement.",
      "Every project includes a simple return-on-investment view, so you can see the benefit.",
    ],
    capabilities: [
      c("Workflow audits", "A map of where time and money leak today.", "search"),
      c("Automation tooling", "Approvals, notifications and data entry done by software.", "workflow"),
      c("Integrations", "Your tools sharing data without copy and paste.", "puzzle"),
      c("ROI framing", "Clear estimates of hours and cost saved.", "gauge"),
    ],
    audience: [
      "Teams buried in manual admin",
      "Operations managers wanting fewer errors",
      "Growing companies whose processes no longer scale",
    ],
    tools: [
      "Zapier and Make",
      "Custom scripts",
      "Workflow engines",
      "Forms and approvals",
      "API integrations",
      "Reporting",
    ],
    faqs: [
      f(
        "Which processes are worth automating?",
        "Frequent, rule-based tasks with many steps or handoffs usually give the best return.",
      ),
      f(
        "Will automation replace my staff?",
        "The goal is to remove tedious work so your team can do more valuable work.",
      ),
      f(
        "How quickly will we see savings?",
        "Simple automations pay back within weeks. Larger projects are phased so benefits arrive early.",
      ),
    ],
    related: ["enterprise-solutions", "software-development", "it-consultancy"],
  },
  {
    slug: "mentorship-programme",
    icon: "users",
    headline: ["Learn from people", "who build for a living."],
    promise:
      "A cohort-based programme in web development, mobile, UI/UX and digital marketing, with real mentors and real projects.",
    overview: [
      "Courses teach theory, but careers are built on practice. Our mentors are working professionals who guide you through real projects and honest feedback.",
      "Learners finish with a portfolio, a network and a clear idea of the next step in their careers.",
    ],
    capabilities: [
      c("Live cohort sessions", "Small groups, taught live with time for questions.", "users"),
      c("One-to-one mentoring", "Personal guidance and code or design reviews.", "compass"),
      c("Real project work", "Build portfolio pieces that employers can see.", "code"),
      c("Career support", "Portfolio review, interview practice and introductions.", "rocket"),
    ],
    audience: [
      "Aspiring developers and designers",
      "Graduates preparing for tech careers",
      "Professionals changing direction",
    ],
    tools: [
      "Web development",
      "Mobile development",
      "UI/UX design",
      "Digital marketing",
      "Git and collaboration",
      "Portfolio building",
    ],
    faqs: [
      f(
        "Do I need experience to join?",
        "No. Tracks are designed for different levels, and we help you choose one.",
      ),
      f(
        "How long is the programme?",
        "Cohorts run for a set number of weeks. Dates and duration are published for each intake.",
      ),
      f(
        "Can employers sponsor staff?",
        "Yes. We offer team enrolments for organisations upskilling their people.",
      ),
    ],
    related: ["it-consultancy", "ui-ux-design", "web-app-development"],
  },
];

export const getServiceContent = (slug: string) => serviceContent.find((s) => s.slug === slug);
