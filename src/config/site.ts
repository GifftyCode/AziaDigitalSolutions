export const siteConfig = {
  name: "Azia Digital Solutions",
  shortName: "Azia",
  tagline: "Software, growth and cloud for businesses that mean to lead.",
  description:
    "Azia Digital Solutions is a technology partner delivering software, web and mobile apps, design, digital marketing, cloud hosting and enterprise consulting for businesses in Nigeria and worldwide.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en",
  // TODO(client): replace placeholders once confirmed
  contact: {
    email: "hello@aziadigital.com",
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
