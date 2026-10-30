import type { Metadata } from "next";
import { Channels } from "@/components/sections/support/channels";
import { SupportFaq } from "@/components/sections/support/faq";
import { SupportHero } from "@/components/sections/support/hero";
import { Request } from "@/components/sections/support/request";
import { siteConfig } from "@/config/site";
import { supportFaqs } from "@/data/support";

export const metadata: Metadata = {
  title: "Client Support",
  description:
    "Raise a support request as an existing Azia client. See our response times from one hour for critical issues, and reach us by email, WhatsApp or phone.",
  alternates: { canonical: "/support" },
  openGraph: { images: ["/opengraph-image"], url: "/support", title: `Client Support | ${siteConfig.name}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: supportFaqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "Client Support", item: `${siteConfig.url}/support` },
      ],
    },
  ],
};

export default function SupportPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SupportHero />
      <Channels />
      <Request />
      <SupportFaq />
    </>
  );
}
