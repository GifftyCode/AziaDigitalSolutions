/** Content for the Services hub page. Goals drive the "find the right service" guide. */

export const groupImages: Record<string, { src: string; alt: string }> = {
  "software-product-engineering": {
    src: "/placeholders/services/software.jpg",
    alt: "A laptop in a dark room showing code",
  },
  "design-creative": {
    src: "/placeholders/services/design.jpg",
    alt: "A design system with colours and components on a monitor",
  },
  "digital-marketing-growth": {
    src: "/placeholders/services/marketing.jpg",
    alt: "A laptop showing analytics charts",
  },
  "infrastructure-hosting": {
    src: "/placeholders/services/infrastructure.jpg",
    alt: "Network cables connected in a server rack",
  },
  "consulting-enterprise": {
    src: "/placeholders/services/consulting.jpg",
    alt: "A team in a planning meeting around a boardroom table",
  },
  education: { src: "/placeholders/services/education.jpg", alt: "Three women learning together at a table" },
};

export const hubValues = [
  {
    title: "Innovation",
    icon: "/template/icons/bulb.svg",
    text: "We choose modern tools that solve your problem, not tools that only look impressive in a pitch.",
  },
  {
    title: "Growth",
    icon: "/template/icons/growth.svg",
    text: "Everything we build is measured against the results it brings to your business.",
  },
  {
    title: "Ownership",
    icon: "/template/icons/gear.svg",
    text: "You own the code, designs and content. We hand over everything with full documentation.",
  },
  {
    title: "Teamwork",
    icon: "/template/icons/person.svg",
    text: "One accountable team across design, engineering, hosting and marketing, so nothing falls between suppliers.",
  },
  {
    title: "Commitment",
    icon: "/template/icons/network.svg",
    text: "We stay after launch with hosting, updates and fast support, backed by clear service levels.",
  },
  {
    title: "Positivity",
    icon: "/template/icons/smile.svg",
    text: "Honest advice, plain language and a team that is genuinely pleasant to work with.",
  },
];

export const goals = [
  {
    id: "website",
    label: "Launch a website",
    picks: ["website-development", "ui-ux-design", "website-hosting"],
  },
  {
    id: "app",
    label: "Build an app",
    picks: ["mobile-app-development", "web-app-development", "ui-ux-design"],
  },
  {
    id: "payments",
    label: "Accept online payments",
    picks: ["payment-gateway-integration", "web-app-development", "website-development"],
  },
  {
    id: "found",
    label: "Get found on Google",
    picks: ["seo-sem-optimisation", "content-marketing", "digital-marketing"],
  },
  {
    id: "brand",
    label: "Look more professional",
    picks: ["graphic-design", "ui-ux-design", "social-media-management"],
  },
  {
    id: "cloud",
    label: "Move to the cloud",
    picks: ["cloud-hosting-solutions", "maintenance-support", "it-consultancy"],
  },
  {
    id: "ops",
    label: "Automate how we work",
    picks: ["business-process-automation", "enterprise-solutions", "software-development"],
  },
  { id: "team", label: "Train my team", picks: ["mentorship-programme", "it-consultancy"] },
];
