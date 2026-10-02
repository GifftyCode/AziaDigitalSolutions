/**
 * Single source of truth for the service portfolio (PRD §1.3 / §6.1).
 * Drives the mega menu, services hub, service pages, sitemap and footer.
 * adding a service means adding one entry here.
 */

export type Service = {
  slug: string;
  title: string;
  summary: string;
};

export type ServiceGroup = {
  slug: string;
  title: string;
  /** Compact label for maps, tabs and tight spaces. */
  shortTitle: string;
  summary: string;
  services: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    slug: "software-product-engineering",
    title: "Software & Product Engineering",
    shortTitle: "Software",
    summary: "Custom software, websites, apps and payments, engineered to scale.",
    services: [
      {
        slug: "software-development",
        title: "Software Development",
        summary: "Custom and enterprise software built on solid architecture.",
      },
      {
        slug: "website-development",
        title: "Website Development",
        summary: "Fast, SEO-ready corporate and e-commerce websites.",
      },
      {
        slug: "mobile-app-development",
        title: "Mobile App Development",
        summary: "iOS, Android and cross-platform apps, launched and supported.",
      },
      {
        slug: "web-app-development",
        title: "Web App Development",
        summary: "SaaS platforms, dashboards, portals and PWAs.",
      },
      {
        slug: "payment-gateway-integration",
        title: "Payment Gateway Integration",
        summary: "Paystack, Flutterwave, Stripe and more, secure and compliant.",
      },
    ],
  },
  {
    slug: "design-creative",
    title: "Design & Creative",
    shortTitle: "Design",
    summary: "Interfaces and brands people remember and trust.",
    services: [
      {
        slug: "ui-ux-design",
        title: "UI/UX Design",
        summary: "Research-led product design, prototypes and design systems.",
      },
      {
        slug: "graphic-design",
        title: "Graphic Design",
        summary: "Branding, collateral and social creatives with impact.",
      },
    ],
  },
  {
    slug: "digital-marketing-growth",
    title: "Digital Marketing & Growth",
    shortTitle: "Marketing",
    summary: "Measurable growth across search, content, email and social.",
    services: [
      {
        slug: "digital-marketing",
        title: "Digital Marketing",
        summary: "Full-funnel strategy, paid media and analytics.",
      },
      {
        slug: "seo-sem-optimisation",
        title: "SEO & SEM Optimisation",
        summary: "Rank higher and convert more with technical and paid search.",
      },
      {
        slug: "content-marketing",
        title: "Content Marketing",
        summary: "Editorial strategy, copywriting and thought leadership.",
      },
      {
        slug: "email-marketing",
        title: "Email Marketing",
        summary: "Automation flows, segmentation and deliverability.",
      },
      {
        slug: "social-media-management",
        title: "Social Media Management",
        summary: "Platform strategy, calendars and community management.",
      },
    ],
  },
  {
    slug: "infrastructure-hosting",
    title: "Infrastructure & Hosting",
    shortTitle: "Infrastructure",
    summary: "Reliable hosting, cloud and round-the-clock support.",
    services: [
      {
        slug: "website-hosting",
        title: "Website Hosting",
        summary: "Shared, VPS and managed hosting with uptime guarantees.",
      },
      {
        slug: "cloud-hosting-solutions",
        title: "Cloud Hosting Solutions",
        summary: "Cloud architecture, migration and cost optimisation.",
      },
      {
        slug: "maintenance-support",
        title: "Maintenance & Support",
        summary: "Monitoring, updates, security patching and SLAs.",
      },
    ],
  },
  {
    slug: "consulting-enterprise",
    title: "Consulting & Enterprise",
    shortTitle: "Consulting",
    summary: "Strategy and systems for organisations at scale.",
    services: [
      {
        slug: "it-consultancy",
        title: "IT Consultancy",
        summary: "Assessments, roadmaps and digital transformation.",
      },
      {
        slug: "enterprise-solutions",
        title: "Enterprise Solutions",
        summary: "ERP/CRM integration and custom enterprise platforms.",
      },
      {
        slug: "business-process-automation",
        title: "Business Process Automation",
        summary: "Workflow audits and automation with measurable ROI.",
      },
    ],
  },
  {
    slug: "education",
    title: "Education",
    shortTitle: "Education",
    summary: "Mentorship that turns learners into job-ready professionals.",
    services: [
      {
        slug: "mentorship-programme",
        title: "Mentorship Programme",
        summary: "Cohort-based mentorship across tech and digital skills.",
      },
    ],
  },
];

export const allServices: Service[] = serviceGroups.flatMap((g) => g.services);
