export const siteConfig = {
  name: "Azia Digital Solutions",
  shortName: "Azia",
  tagline: "Software, apps, design and cloud for ambitious businesses",
  description:
    "Azia Digital Solutions builds websites, apps and cloud systems and grows them with design and marketing. Based in Abuja, Nigeria, serving clients worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  // TODO(client): replace placeholders once confirmed
  contact: {
    email: "contact@aziadigitalsolutions.space",
    phone: "+234 000 000 0000",
    whatsapp: "2340000000000",
    address: "Abuja, Nigeria",
  },
  social: {
    linkedin: "#",
    instagram: "#",
    x: "#",
    facebook: "#",
  },
} as const;

export type SiteConfig = typeof siteConfig;
