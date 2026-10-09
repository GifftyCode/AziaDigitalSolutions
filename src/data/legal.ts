import { siteConfig } from "@/config/site";

export type Block = string | { list: string[] };
export type LegalSection = { id: string; title: string; body: Block[] };
export type LegalDoc = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

const c = siteConfig.contact;
const name = siteConfig.name;

/**
 * DRAFT LEGAL TEXT. Written to reflect how this website works and to align with the Nigeria Data Protection
 * Act (NDPA) and GDPR principles. It is a starting point, not legal advice: the client's counsel must review
 * and approve every document, and the company's registered name and address must be confirmed, before launch.
 */
export const legalDocs: LegalDoc[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description: `How ${name} collects, uses and protects your personal information, and the rights you have over it.`,
    updated: "9 October 2026",
    intro: `${name} respects your privacy. This policy explains what personal information we collect through this website, why we collect it, how we protect it and the choices you have.`,
    sections: [
      {
        id: "who-we-are",
        title: "Who we are",
        body: [
          `${name} ("Azia", "we", "us") is a technology company based in ${c.address}. We are the controller of the personal information described in this policy.`,
          `You can reach us about privacy at ${c.email}.`,
        ],
      },
      {
        id: "information-we-collect",
        title: "Information we collect",
        body: [
          "We collect only what we need to respond to you and to run this website.",
          {
            list: [
              "Information you give us: your name, email address, phone number, company and the details of your enquiry when you use our quote, consultation, contact or newsletter forms.",
              "Files you choose to upload, such as a project brief.",
              "Technical information: your IP address, browser type, device, pages visited and how you reached us, collected through cookies and similar technologies (see our Cookie Policy).",
              "Mentorship applications: your background, goals and any information you include in an application.",
            ],
          },
        ],
      },
      {
        id: "how-we-use-it",
        title: "How we use your information",
        body: [
          {
            list: [
              "To reply to your enquiry, prepare a proposal and book consultations.",
              "To send the newsletter you asked for, with a clear way to unsubscribe.",
              "To process mentorship applications and, where applicable, payments.",
              "To keep the website secure, prevent spam and fraud, and fix problems.",
              "To understand how the website is used and improve it, but only with your consent for analytics cookies.",
            ],
          },
          "We do not sell your personal information.",
        ],
      },
      {
        id: "legal-basis",
        title: "Our legal basis",
        body: [
          "Under the Nigeria Data Protection Act and, where it applies, the GDPR, we rely on one or more of the following:",
          {
            list: [
              "Your consent, for example for newsletters and non-essential cookies. You can withdraw it at any time.",
              "Performing a contract or taking steps at your request before a contract, such as preparing a quote.",
              "Our legitimate interests in running and securing our business, balanced against your rights.",
              "Legal obligations, such as keeping financial records.",
            ],
          },
        ],
      },
      {
        id: "sharing",
        title: "Who we share it with",
        body: [
          "We share information only with trusted providers who help us operate, and only as much as they need:",
          {
            list: [
              "Email, scheduling and customer relationship management providers.",
              "Website hosting and security providers.",
              "Analytics and advertising providers, after you have given consent.",
              "Payment providers, which handle card details directly so they never reach our servers.",
              "Professional advisers, and authorities where the law requires it.",
            ],
          },
          "Each provider is bound by contract to protect your information and use it only on our instructions.",
        ],
      },
      {
        id: "transfers",
        title: "International transfers",
        body: [
          "Some of our providers operate outside Nigeria. When your information leaves Nigeria or the European Economic Area, we make sure appropriate safeguards are in place, such as standard contractual clauses or an adequacy decision.",
        ],
      },
      {
        id: "retention",
        title: "How long we keep it",
        body: [
          "We keep enquiries for as long as needed to respond and for a reasonable period afterwards in case you follow up, usually no more than two years. Client records are kept for the length of the relationship and the period the law requires. Newsletter details are kept until you unsubscribe.",
        ],
      },
      {
        id: "your-rights",
        title: "Your rights",
        body: [
          "You have the right to:",
          {
            list: [
              "Ask what personal information we hold about you and receive a copy.",
              "Have inaccurate information corrected.",
              "Ask us to delete your information, or restrict or object to how we use it.",
              "Receive your information in a portable format.",
              "Withdraw consent at any time.",
              "Complain to the Nigeria Data Protection Commission or your local data protection authority.",
            ],
          },
          `To use any of these rights, email ${c.email}. We will respond within the time the law allows.`,
        ],
      },
      {
        id: "security",
        title: "How we protect it",
        body: [
          "We use encryption in transit, access controls, secure hosting, regular backups and monitoring. No system is perfectly secure, but we work hard to protect your information and will tell you and the authorities promptly if a breach affects you.",
        ],
      },
      {
        id: "children",
        title: "Children",
        body: [
          "This website is not directed at children under 16, and we do not knowingly collect their information.",
        ],
      },
      {
        id: "changes",
        title: "Changes to this policy",
        body: [
          "We may update this policy from time to time. The date at the top shows when it last changed. For significant changes we will tell you in a clear way.",
        ],
      },
      {
        id: "contact",
        title: "Contact us",
        body: [`Questions about this policy? Email ${c.email} or write to ${name}, ${c.address}.`],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description: `The terms that apply when you use the ${name} website and enquire about our services.`,
    updated: "9 October 2026",
    intro: `These terms apply to your use of this website. Work we carry out for clients is governed by a separate written agreement, which takes priority over these terms if the two differ.`,
    sections: [
      {
        id: "acceptance",
        title: "Accepting these terms",
        body: ["By using this website you agree to these terms. If you do not agree, please do not use it."],
      },
      {
        id: "our-services",
        title: "Our services",
        body: [
          "Information on this website describes our services in general terms. It is not an offer. A proposal, statement of work or contract that we both sign sets out what we will deliver, the price and the timetable.",
          "Requests for quotes and consultations do not create a contract and carry no obligation on either side.",
        ],
      },
      {
        id: "use-of-site",
        title: "Using the website",
        body: [
          "You agree not to:",
          {
            list: [
              "Use the website unlawfully or to harm others.",
              "Attempt to break, probe or overload our systems or bypass security.",
              "Send spam, malware or misleading information through our forms.",
              "Copy, scrape or resell our content without permission.",
            ],
          },
        ],
      },
      {
        id: "intellectual-property",
        title: "Intellectual property",
        body: [
          `The website, its design, text, graphics and code are owned by ${name} or its licensors and are protected by copyright and other laws. You may view and share pages for personal, non-commercial purposes.`,
          "For client projects, ownership of the deliverables passes to the client as set out in the project agreement, once payment is made in full.",
        ],
      },
      {
        id: "mentorship",
        title: "Mentorship programme",
        body: [
          "Enrolment in the mentorship programme is subject to the programme terms shared at application, including fees, attendance expectations, refunds and conduct. We do not guarantee employment or any specific outcome from taking part.",
        ],
      },
      {
        id: "third-party",
        title: "Third-party links and services",
        body: [
          "This website may link to other sites and use third-party tools. We do not control them and are not responsible for their content or practices.",
        ],
      },
      {
        id: "disclaimer",
        title: "Disclaimer",
        body: [
          "We work to keep the website accurate and available, but it is provided as it is. We do not promise that it will be uninterrupted or free of errors, and nothing on it is professional, legal or financial advice.",
        ],
      },
      {
        id: "liability",
        title: "Limit of liability",
        body: [
          `To the fullest extent the law allows, ${name} is not liable for indirect or consequential loss arising from your use of this website. Nothing in these terms limits liability that cannot be limited by law, including for fraud or death or personal injury caused by negligence.`,
        ],
      },
      {
        id: "law",
        title: "Governing law",
        body: [
          "These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Nigeria have jurisdiction, unless the law of your country gives you mandatory rights that apply instead.",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        body: [
          "We may update these terms. The date at the top shows the latest version, and continued use of the website means you accept the changes.",
        ],
      },
      {
        id: "contact",
        title: "Contact us",
        body: [`Questions? Email ${c.email}.`],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    description: `How ${name} uses cookies and similar technologies, and how you can control them.`,
    updated: "9 October 2026",
    intro:
      "Cookies are small files that a website stores on your device. This policy explains which ones we use, why, and how you stay in control.",
    sections: [
      {
        id: "what-are-cookies",
        title: "What cookies are",
        body: [
          "Cookies and similar tools such as local storage help a website remember your device, keep it working properly and understand how it is used.",
        ],
      },
      {
        id: "types",
        title: "The types we use",
        body: [
          {
            list: [
              "Strictly necessary: needed for security, forms and core features. These do not need consent.",
              "Preferences: remember choices such as your theme or the time zone you selected.",
              "Analytics: help us understand which pages are useful so we can improve them. Used only with your consent.",
              "Marketing: help measure and improve our advertising, and show relevant ads elsewhere. Used only with your consent.",
            ],
          },
        ],
      },
      {
        id: "consent",
        title: "Your consent",
        body: [
          "Apart from strictly necessary cookies, we set cookies and load tracking tools only after you agree. You can accept all, reject all or choose categories in the cookie settings, and change your mind at any time.",
        ],
      },
      {
        id: "third-parties",
        title: "Third-party cookies",
        body: [
          "When you consent, some cookies come from partners such as Google (analytics and advertising), Meta, LinkedIn and TikTok (advertising measurement) and our live chat and scheduling providers. These partners have their own privacy policies.",
        ],
      },
      {
        id: "manage",
        title: "Managing cookies",
        body: [
          "Besides our cookie settings, you can block or delete cookies in your browser settings. Blocking strictly necessary cookies may stop parts of the website from working.",
        ],
      },
      {
        id: "changes",
        title: "Changes",
        body: [
          "We may update this policy as our website changes. The date at the top shows the latest version.",
        ],
      },
      {
        id: "contact",
        title: "Contact us",
        body: [`Questions about cookies? Email ${c.email}.`],
      },
    ],
  },
  {
    slug: "sla",
    title: "Hosting and SLA Terms",
    description: `Service levels, support and responsibilities for ${name} hosting, cloud and maintenance plans.`,
    updated: "9 October 2026",
    intro:
      "These terms describe the standard service levels for our hosting, cloud and maintenance plans. Your plan or contract may set different figures, and those take priority.",
    sections: [
      {
        id: "scope",
        title: "Scope",
        body: [
          "These terms apply to website hosting, cloud hosting and maintenance and support plans provided by Azia. They do not cover third-party services you buy separately.",
        ],
      },
      {
        id: "availability",
        title: "Availability target",
        body: [
          "We monitor all hosted services around the clock. For managed plans our target is 99.9% availability each month, measured at the hosting infrastructure, excluding planned maintenance and events outside our control. Shared hosting targets are stated on the plan.",
        ],
      },
      {
        id: "support",
        title: "Support and response times",
        body: [
          "Support is available by email, chat and WhatsApp during business hours (Monday to Friday, 9am to 6pm West Africa Time). Our standard response targets are:",
          {
            list: [
              "Critical, service down or security incident: within 1 hour, any time for managed plans.",
              "High, major feature affected: within 4 business hours.",
              "Normal, general fault or question: within 1 business day.",
              "Low, request or minor change: within 2 business days.",
            ],
          },
        ],
      },
      {
        id: "maintenance",
        title: "Maintenance and updates",
        body: [
          "We apply security patches and updates regularly. Planned maintenance happens outside peak hours where possible, and we give notice of anything that may cause downtime. Emergency security fixes may be applied without notice.",
        ],
      },
      {
        id: "backups",
        title: "Backups",
        body: [
          "Managed plans include automated daily backups kept for a defined period, and we test restores regularly. You remain responsible for keeping your own copy of critical data.",
        ],
      },
      {
        id: "responsibilities",
        title: "Your responsibilities",
        body: [
          {
            list: [
              "Keep your account details and passwords secure, and tell us promptly about any suspected misuse.",
              "Use the service lawfully and within the fair use limits of your plan.",
              "Make sure the content you publish does not infringe the rights of others.",
              "Pay fees on time, as set out in your plan.",
            ],
          },
        ],
      },
      {
        id: "exclusions",
        title: "Exclusions",
        body: [
          "Service levels do not apply to problems caused by your own changes or code, third-party services, denial-of-service attacks or other events beyond our reasonable control, or while an account is suspended for non-payment or breach.",
        ],
      },
      {
        id: "suspension",
        title: "Suspension and ending the service",
        body: [
          "We may suspend a service that threatens the security or stability of others, or for unpaid fees after notice. Either side can end a plan by written notice as set out in the plan. On request we will return your data and files in a standard format for a reasonable period after the service ends.",
        ],
      },
      {
        id: "contact",
        title: "Contact us",
        body: [`For support or questions about these terms, email ${c.email}.`],
      },
    ],
  },
];

export const getLegalDoc = (slug: string) => legalDocs.find((d) => d.slug === slug);
