import type { IconKey } from "./service-content";

/** Extra copy for the six practice-area pages. Services, titles and summaries come from services.ts. */
export const groupContent: Record<string, { icon: IconKey; headline: [string, string]; intro: string[] }> = {
  "software-product-engineering": {
    icon: "code",
    headline: ["Software and products", "engineered to scale."],
    intro: [
      "From a first website to a full platform, our engineers build digital products on foundations that stay fast, secure and affordable to change.",
      "Choose a single service or combine them. Design, build, payments and support all come from one accountable team.",
    ],
  },
  "design-creative": {
    icon: "palette",
    headline: ["Design that earns", "attention and trust."],
    intro: [
      "Interfaces and brands shape how customers feel about you. We design products people enjoy using and identities they remember.",
      "Our designers and engineers work side by side, so what is designed is exactly what gets built.",
    ],
  },
  "digital-marketing-growth": {
    icon: "chart",
    headline: ["Marketing built for", "measurable growth."],
    intro: [
      "Search, content, email and social work best as one system. We plan them together and report on what they deliver in enquiries and sales.",
      "You always see where the budget goes and what it brings back.",
    ],
  },
  "infrastructure-hosting": {
    icon: "server",
    headline: ["Reliable hosting and", "support behind it."],
    intro: [
      "Fast, secure infrastructure with real people watching over it. From shared hosting to cloud architecture, we keep your services online and your costs clear.",
      "Plans come with monitoring, backups and agreed response times.",
    ],
  },
  "consulting-enterprise": {
    icon: "building",
    headline: ["Strategy and systems", "for organisations at scale."],
    intro: [
      "Larger organisations need advice they can act on and systems that work together. We assess, plan and deliver, with security and compliance built in.",
      "Our consultants build what they recommend, so the plan never stays on paper.",
    ],
  },
  education: {
    icon: "users",
    headline: ["Mentorship that builds", "careers in tech."],
    intro: [
      "Learn from working professionals through live cohorts, one-to-one mentoring and real projects that become your portfolio.",
      "Organisations can enrol teams to grow their own talent.",
    ],
  },
};
