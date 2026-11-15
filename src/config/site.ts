export const siteConfig = {
  name: "Azia Digital Solutions",
  shortName: "Azia",
  tagline: "Software, apps, design and cloud for ambitious businesses",
  description:
    "Azia Digital Solutions builds websites, apps and cloud systems and grows them with design and marketing. Based in Abuja, Nigeria, serving clients worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  // TODO(client): confirm the WhatsApp number (currently the same as the phone), the office address and the Instagram and Facebook pages
  contact: {
    email: "contact@azia.space",
    phone: "+234 806 704 8257",
    whatsapp: "2348067048257",
    address: "Abuja, Nigeria",
  },
  // A "#" means the account has not been confirmed yet; those icons are hidden until a real link is set.
  social: {
    linkedin: "https://www.linkedin.com/company/azia_space",
    instagram: "#",
    x: "https://x.com/azia_space",
    facebook: "#",
  },
} as const;

export type SiteConfig = typeof siteConfig;
