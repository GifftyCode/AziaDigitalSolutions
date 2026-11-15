export type Shot = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  client: string;
  industry: string;
  services: string[]; // service slugs
  year: string;
  summary: string;
  /** Lead image: a wide desktop screenshot. */
  image: Shot;
  /** More desktop screens, shown full width. */
  gallery: Shot[];
  /** Phone screens, shown in phone frames. */
  mobile: Shot[];
  brief: string;
  built: string[];
  highlights: { title: string; text: string }[];
  stack: string[];
  /** Only for products that are live and open to visit. */
  live?: { url: string; label: string };
};

const shot = (slug: string, file: string, alt: string): Shot => ({
  src: `/portfolio/${slug}/${file}.webp`,
  alt,
});

/** Real client work. Facts come from each project's own documentation; no figures or quotes are invented. */
export const projects: Project[] = [
  {
    slug: "urban-claris-housing-website",
    title: "A premium property website with its own admin CRM",
    client: "Urban Claris Housing",
    industry: "Real estate",
    services: ["website-development", "web-app-development", "ui-ux-design"],
    year: "2026",
    summary:
      "A refined property site for homes and developments across Nigeria, with a staff console behind it.",
    image: shot(
      "urban-claris-housing-website",
      "home",
      "Urban Claris Housing home page with an aerial view of Lagos",
    ),
    gallery: [
      shot(
        "urban-claris-housing-website",
        "properties",
        "Property search with filters for price, type and location",
      ),
      shot("urban-claris-housing-website", "projects", "The developments and estates page"),
    ],
    mobile: [shot("urban-claris-housing-website", "home-mobile", "The home page on a phone")],
    brief:
      "A real-estate brand wanted a website that feels as premium as the homes it sells, and a way for its own team to keep listings, advisors and articles up to date without calling a developer.",
    built: [
      "We designed a calm, image-led site with smooth motion, a soft interface and a serif and sans pairing that suits luxury property.",
      "Buyers can search and filter listings, explore developments and localities, use a mortgage calculator and book an inspection in a few taps.",
      "Behind the site sits an admin console where staff manage content and follow enquiries, backed by a PostgreSQL database.",
    ],
    highlights: [
      {
        title: "Property search",
        text: "Filters for price, type, bedrooms and status, with detail pages for every listing.",
      },
      {
        title: "Developments and localities",
        text: "Dedicated pages for estates, neighbourhoods and the developers behind them.",
      },
      {
        title: "Mortgage calculator",
        text: "Helps buyers understand repayments before they speak to an advisor.",
      },
      {
        title: "Book an inspection",
        text: "A short form that sends the request straight to the sales team.",
      },
      {
        title: "Editable content",
        text: "Listings, advisors and articles can be edited from the admin console.",
      },
      {
        title: "Search friendly",
        text: "Structured data, a sitemap and fast pages help the site get found.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion", "PostgreSQL", "Drizzle ORM"],
  },
  {
    slug: "ivory-hall-school-platform",
    title: "A school website and portal in one platform",
    client: "Ivory Hall International School",
    industry: "Education",
    services: ["web-app-development", "website-development", "software-development"],
    year: "2026",
    summary: "Admissions, attendance, results and fees for the whole school, with a public website on top.",
    image: shot(
      "ivory-hall-school-platform",
      "portal-dashboard",
      "The school portal dashboard with attendance, fees and admissions",
    ),
    gallery: [
      shot("ivory-hall-school-platform", "website-home", "The public school website home page"),
      shot(
        "ivory-hall-school-platform",
        "portal-insights",
        "School insights with attendance and students by year group",
      ),
      shot("ivory-hall-school-platform", "portal-students", "The student register"),
      shot("ivory-hall-school-platform", "portal-finance", "Fees, invoices and payments"),
      shot("ivory-hall-school-platform", "portal-admissions", "The admissions pipeline"),
    ],
    mobile: [
      shot("ivory-hall-school-platform", "portal-dashboard-mobile", "The portal dashboard on a phone"),
    ],
    brief:
      "A growing school ran admissions, registers, fees and results across separate tools and spreadsheets. It needed one secure system that staff, parents and students could all use, and a public website that tells the school's story.",
    built: [
      "We built a role-based portal where each person sees only what they need, from the head teacher to parents and students.",
      "Admissions follow a clear pipeline from application and documents to interview, decision and enrolment.",
      "Attendance, assessments, report cards, fees and online payments share one student record, so nothing has to be typed twice.",
    ],
    highlights: [
      {
        title: "Admissions pipeline",
        text: "Applications, documents, interviews and offers tracked in one place.",
      },
      {
        title: "Attendance and results",
        text: "Daily and subject registers, configurable grading and report cards.",
      },
      {
        title: "Fees and payments",
        text: "Fee structures, invoices, receipts, scholarships and online payments.",
      },
      {
        title: "Whole-school modules",
        text: "Timetable, library, boarding, clinic, transport, visitors and payroll.",
      },
      { title: "Secure by design", text: "Role-based access, two-factor sign-in and a full audit trail." },
      { title: "English and French", text: "A language switch built in for families who prefer French." },
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB"],
  },
  {
    slug: "nidians-business-platform",
    title: "One platform for stores, stock and accounts",
    client: "Nidians",
    industry: "Retail and distribution",
    services: ["software-development", "web-app-development", "business-process-automation"],
    year: "2026",
    summary:
      "A business system that links tills, warehouse stock, suppliers, accounting and payroll across several stores.",
    image: shot(
      "nidians-business-platform",
      "overview",
      "The Nidians overview with sales, best sellers and store performance",
    ),
    gallery: [
      shot("nidians-business-platform", "sales", "The sales list across stores"),
      shot("nidians-business-platform", "accounting", "Accounting reports including profit and loss"),
      shot("nidians-business-platform", "reports", "Reports for sales, stock and receivables"),
      shot("nidians-business-platform", "customers", "Customers with credit limits and balances"),
    ],
    mobile: [shot("nidians-business-platform", "overview-mobile", "The overview on a phone")],
    brief:
      "A trading business with a warehouse and several stores needed to see sales, stock and money in one place, instead of reconciling tills, notebooks and spreadsheets at the end of each week.",
    built: [
      "Every sale at the till updates stock and posts to the accounts at the same moment, so the numbers always agree.",
      "Procurement, supplier credit, customer credit, expenses, attendance and payroll sit in the same system, with the right people approving the right things.",
      "Sensitive roles such as finance and audit are protected with two-factor sign-in, and every action leaves a trail.",
    ],
    highlights: [
      {
        title: "Multi-store sales",
        text: "Tills, returns and bank-transfer confirmations across a warehouse and several stores.",
      },
      {
        title: "Live stock",
        text: "Stock moves with every sale, purchase and transfer, with reorder levels per product.",
      },
      {
        title: "Built-in accounting",
        text: "Profit and loss, balance sheet, receivables and payables ageing and VAT.",
      },
      { title: "Credit control", text: "Customer credit limits, overdue balances and follow-ups." },
      { title: "People and pay", text: "Attendance, leave and payroll for every role." },
      {
        title: "Roles and approvals",
        text: "Clear permissions, approval rules and two-factor for sensitive roles.",
      },
    ],
    stack: ["React", "Vite", "Node.js", "Express", "Prisma", "PostgreSQL"],
  },
  {
    slug: "anchorline-foundation-website",
    title: "A foundation website built on trust and transparency",
    client: "Anchorline Foundation",
    industry: "Non-profit",
    services: ["website-development", "ui-ux-design", "payment-gateway-integration"],
    year: "2026",
    summary: "A serious, elegant home for a foundation's programmes, reporting and giving.",
    image: shot("anchorline-foundation-website", "home", "The Anchorline Foundation home page"),
    gallery: [
      shot("anchorline-foundation-website", "programmes", "The programmes page"),
      shot("anchorline-foundation-website", "impact", "The impact and evidence page"),
      shot("anchorline-foundation-website", "donate", "The donation page"),
    ],
    mobile: [shot("anchorline-foundation-website", "home-mobile", "The home page on a phone")],
    brief:
      "Donors and institutional partners judge a foundation by how clearly it shows what it does and where the money goes. The site had to feel credible, be easy to give through, and stand up to scrutiny.",
    built: [
      "We gave the foundation an editorial look with a refined serif voice, restrained colour and plenty of space to read.",
      "Programmes, projects, impact, governance and leadership each have their own page, so evidence is easy to find.",
      "The giving flow is verified on the server, so a gift is only recorded once the payment provider confirms it.",
    ],
    highlights: [
      {
        title: "Giving flow",
        text: "One-time gifts through Paystack, verified on the server before they are recorded.",
      },
      { title: "Programmes and projects", text: "Detailed pages for each programme and funding campaign." },
      {
        title: "Impact and governance",
        text: "Plain reporting on results, accountability and how decisions are made.",
      },
      {
        title: "News and events",
        text: "Stories, an RSS feed and events with calendar export and registration.",
      },
      {
        title: "Volunteer and partner forms",
        text: "Hardened application forms with protection against abuse.",
      },
      { title: "Tested for quality", text: "Automated checks for security headers, SEO and donation logic." },
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Paystack"],
  },
  {
    slug: "azia-lenders-cooperative-app",
    title: "A lending and cooperative app with a staff console",
    client: "Azia Lenders and Cooperative",
    industry: "Finance",
    services: ["mobile-app-development", "software-development", "ui-ux-design"],
    year: "2026",
    summary:
      "Members apply for loans and build savings from their phones, while staff run approvals from a secure console.",
    image: shot(
      "azia-lenders-cooperative-app",
      "admin-dashboard",
      "The staff console dashboard with cooperative and lending figures",
    ),
    gallery: [shot("azia-lenders-cooperative-app", "admin-login", "The staff console sign-in")],
    mobile: [
      shot("azia-lenders-cooperative-app", "app-welcome", "The welcome screen of the mobile app"),
      shot("azia-lenders-cooperative-app", "app-home", "The member home screen with the loan limit"),
      shot("azia-lenders-cooperative-app", "app-savings", "The savings screen with plans and tiers"),
    ],
    brief:
      "A lender and cooperative society wanted members to apply for loans and save together from a phone, with every approval, payment and dividend handled carefully and leaving a clear record.",
    built: [
      "Members sign up, verify their identity, apply for a loan with a live interest preview, e-sign the agreement and track repayments in the app.",
      "Savings tiers, a digital member card, statements and receipts keep the cooperative side simple and transparent.",
      "Staff work from a console with approval queues, reports, rules and rates, and a dividend process that needs two different administrators to approve.",
    ],
    highlights: [
      {
        title: "Loans from the phone",
        text: "Verification, live interest preview, e-signed agreement and repayment tracking.",
      },
      {
        title: "Cooperative savings",
        text: "Savings tiers, contributions, withdrawals and a savings-backed loan limit.",
      },
      {
        title: "Statements and receipts",
        text: "A reference and a shareable receipt for every transaction.",
      },
      {
        title: "Repayment reminders",
        text: "Gentle reminders before and after the due date, in the app and by email.",
      },
      {
        title: "Controlled dividends",
        text: "Versioned policies and two-person approval before anything is paid.",
      },
      { title: "Audit trail", text: "Roles, an audit log, and accounts that are closed, never deleted." },
    ],
    stack: ["React Native", "Expo", "Node.js", "Express", "PostgreSQL"],
  },
  {
    slug: "moba-alumni-community",
    title: "An alumni network that keeps old boys close",
    client: "Makurdi Old Boys Association",
    industry: "Community and alumni",
    services: ["web-app-development", "ui-ux-design", "payment-gateway-integration"],
    year: "2026",
    summary: "A private network for graduates to reconnect, share news, find jobs, mentor and give back.",
    image: shot("moba-alumni-community", "home", "The MOBA home page with the alumni network visual"),
    gallery: [
      shot("moba-alumni-community", "alumni-directory", "The alumni directory"),
      shot("moba-alumni-community", "news", "News and stories from the community"),
      shot("moba-alumni-community", "login", "The member sign-in"),
    ],
    mobile: [shot("moba-alumni-community", "home-mobile", "The home page on a phone")],
    brief:
      "An old boys' association with members across Nigeria and abroad needed one trusted place to find each other, share news, organise events and raise money for causes, without strangers getting in.",
    built: [
      "Every registration is reviewed by an administrator, so the directory stays verified and private.",
      "Members read and post news, register for events, find and post jobs, request mentors and donate to campaigns through Paystack.",
      "Posts, events, jobs and campaigns go through admin review, and a real-time notification bell keeps everyone informed.",
    ],
    highlights: [
      {
        title: "Verified directory",
        text: "Approved members only, with full profiles for signed-in alumni.",
      },
      { title: "News and stories", text: "News, gists and community posts, moderated before they appear." },
      { title: "Events", text: "Reunions, webinars and networking nights with registration." },
      { title: "Careers board", text: "Alumni share and find job opportunities." },
      { title: "Giving campaigns", text: "Fundraising campaigns with donations through Paystack." },
      { title: "Mentorship", text: "Members register as mentors and request guidance from them." },
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Paystack", "Cloudinary"],
    live: { url: "https://moba-alumni-community.vercel.app", label: "Visit the live site" },
  },
  {
    slug: "lisam-invoice-system",
    title: "An invoicing system for a medical supplies business",
    client: "Lisam Biomedicals",
    industry: "Healthcare supply",
    services: ["web-app-development", "software-development", "business-process-automation"],
    year: "2026",
    summary:
      "Invoices, receipts and proformas created in minutes, with a clear view of revenue and who still owes.",
    image: shot(
      "lisam-invoice-system",
      "dashboard",
      "The invoicing dashboard with revenue, payment status and top clients",
    ),
    gallery: [
      shot("lisam-invoice-system", "invoices", "The invoice list with status and amounts"),
      shot("lisam-invoice-system", "login", "The sign-in screen"),
    ],
    mobile: [shot("lisam-invoice-system", "dashboard-mobile", "The dashboard on a phone")],
    brief:
      "A medical equipment supplier raised invoices by hand, so it was hard to see what had been paid, what was overdue and which clients mattered most.",
    built: [
      "We built a simple web app to create invoices, receipts and proforma invoices that download as clean, branded PDFs.",
      "A dashboard shows revenue by month, paid and unpaid value, overdue invoices and top clients at a glance.",
      "Staff have their own accounts with admin and user roles, and passwords can be reset by email.",
    ],
    highlights: [
      { title: "Three document types", text: "Invoices, receipts and proformas from the same quick form." },
      {
        title: "PDF download and print",
        text: "Branded documents that look the same on screen and on paper.",
      },
      { title: "Revenue dashboard", text: "Monthly revenue, payment status, overdue value and top clients." },
      { title: "Multiple currencies", text: "Naira, dollars, pounds and euros." },
      { title: "Staff accounts", text: "Admin and user roles with email password reset." },
      { title: "Works on a phone", text: "A responsive layout for checking figures on the move." },
    ],
    stack: ["Next.js", "TypeScript", "Express", "MongoDB", "pdfmake", "Resend"],
    live: { url: "https://invoice.lisambiomedicals.com", label: "Open the live system" },
  },
];

export const industries = Array.from(new Set(projects.map((p) => p.industry)));
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
