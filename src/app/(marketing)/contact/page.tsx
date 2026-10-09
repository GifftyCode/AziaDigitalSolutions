import type { Metadata } from "next";
import { Channels } from "@/components/sections/contact/channels";
import { ContactFaq, contactFaqs } from "@/components/sections/contact/faq";
import { FormsSection } from "@/components/sections/contact/forms-section";
import { ContactHero } from "@/components/sections/contact/hero";
import { Location } from "@/components/sections/contact/location";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact and Free Quote",
  description:
    "Request a quote, book a free 30-minute consultation or message Azia Digital Solutions on WhatsApp. Based in Abuja, Nigeria, working with clients worldwide.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: `Contact | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      url: `${siteConfig.url}/contact`,
      name: `Contact ${siteConfig.name}`,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: { "@id": `${siteConfig.url}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: contactFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${siteConfig.url}/contact` },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ContactHero />
      <Channels />
      <FormsSection />
      <Location />
      <ContactFaq />
    </>
  );
}
